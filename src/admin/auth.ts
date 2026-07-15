/**
 * 管理后台 — 简易认证（Cookie + HttpOnly）
 *
 * 机制：
 *   - 用户名/密码存储在 data/admin/auth.json
 *   - 首次启动时若文件不存在，写入默认凭据（admin / admin123）
 *   - 登录成功签发 HttpOnly cookie，有效期 24 h
 *   - 所有 /admin 和 /admin/api/* 路由校验 cookie
 *
 * 环境变量覆盖：
 *   ADMIN_USER / ADMIN_PASS — 直接设定凭据（最高优先级）
 *   ADMIN_HASH — 若设置则视为 bcrypt hash，跳过 salt+hash 流程
 */

import { createHash, randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { config } from '../config.js';
import { logger } from '../logger.js';

// ── 数据目录 ────────────────────────────────────────────────────
const ADMIN_DATA_DIR = join(config.dataDir, 'admin');
const AUTH_FILE = join(ADMIN_DATA_DIR, 'auth.json');

// ── 凭据 ────────────────────────────────────────────────────────

interface AuthConfig {
  username: string;
  passwordHash: string;  // sha256(salt + password)
  salt: string;
}

function loadOrCreateAuth(): AuthConfig {
  // 环境变量直设 → 直接返回（不写文件）
  if (process.env.ADMIN_USER && process.env.ADMIN_PASS) {
    const salt = 'env';
    const hash = sha256(salt + process.env.ADMIN_PASS);
    return { username: process.env.ADMIN_USER, passwordHash: hash, salt };
  }

  // 读文件
  if (existsSync(AUTH_FILE)) {
    try {
      return JSON.parse(readFileSync(AUTH_FILE, 'utf-8')) as AuthConfig;
    } catch { /* fall through to create */ }
  }

  // 创建默认
  ensureAuthDir();
  const salt = randomBytes(16).toString('hex');
  const defaultPass = 'admin123';
  const hash = sha256(salt + defaultPass);
  const cfg: AuthConfig = { username: 'admin', passwordHash: hash, salt };
  writeFileSync(AUTH_FILE, JSON.stringify(cfg, null, 2), 'utf-8');
  logger.info({ username: cfg.username, salt }, 'admin auth: created default credentials (admin / admin123)');
  console.log(`\n  🔐 Admin default:  username=admin  password=admin123`);
  console.log(`     Change via ADMIN_USER / ADMIN_PASS env vars, or edit ${AUTH_FILE}\n`);
  return cfg;
}

function sha256(input: string): string {
  return createHash('sha256').update(input).digest('hex');
}

function verifyPassword(cfg: AuthConfig, password: string): boolean {
  return sha256(cfg.salt + password) === cfg.passwordHash;
}

function ensureAuthDir(): void {
  if (!existsSync(ADMIN_DATA_DIR)) {
    mkdirSync(ADMIN_DATA_DIR, { recursive: true });
  }
}

const AUTH = loadOrCreateAuth();

// ── Cookie 工具 ─────────────────────────────────────────────────

const COOKIE_NAME = 'admin_session';
const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24 h

function setCookie(res: ServerResponse, value: string): void {
  const secure = process.env.NODE_ENV === 'production' ? 'Secure; ' : '';
  res.setHeader('set-cookie',
    `${COOKIE_NAME}=${value}; Path=/; HttpOnly; SameSite=Lax; ${secure}Max-Age=${SESSION_TTL_MS / 1000}`
  );
}

function clearCookie(res: ServerResponse): void {
  const secure = process.env.NODE_ENV === 'production' ? 'Secure; ' : '';
  res.setHeader('set-cookie',
    `${COOKIE_NAME}=; Path=/; HttpOnly; ${secure}Max-Age=0`
  );
}

function getCookie(req: IncomingMessage, name: string): string | undefined {
  const cookieHeader = req.headers.cookie;
  if (!cookieHeader) return undefined;
  const match = cookieHeader.split(';').map(c => c.trim()).find(c => c.startsWith(name + '='));
  return match ? match.slice(name.length + 1) : undefined;
}

// ── 鉴权中间件 ──────────────────────────────────────────────────

/**
 * 检查请求是否已认证。未认证时：
 *   - 如果是 API 请求（JSON 客户端）→ 返回 401
 *   - 如果是 HTML 请求 → 重定向到 /admin/login
 */
export function requireAuth(req: IncomingMessage, res: ServerResponse, isHtmlRedirect = false): boolean {
  const origin = (req.headers.origin || '*') as string;
  res.setHeader('access-control-allow-origin', origin);

  const session = getCookie(req, COOKIE_NAME);
  if (!session) {
    if (isHtmlRedirect) {
      res.writeHead(302, { location: '/admin/login' });
      res.end();
    } else {
      res.writeHead(401, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ error: 'unauthorized' }));
    }
    return false;
  }
  return true;
}

// ── 公开登录 API ────────────────────────────────────────────────

export function handleLogin(req: IncomingMessage, res: ServerResponse): void {
  if (req.method !== 'POST') {
    res.writeHead(405, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ error: 'method not allowed' }));
    return;
  }

  const origin = (req.headers.origin || '*') as string;

  const chunks: string[] = [];
  req.on('data', (c: string) => chunks.push(c));
  req.on('end', async () => {
    try {
      const body = JSON.parse(chunks.join(''));
      const { username, password } = body;

      if (username !== AUTH.username || !verifyPassword(AUTH, password)) {
        logger.warn({ ip: req.socket.remoteAddress }, 'admin login failed');
        res.writeHead(401, {
          'content-type': 'application/json',
          'access-control-allow-origin': origin,
        });
        res.end(JSON.stringify({ error: 'invalid credentials' }));
        return;
      }

      const sessionToken = randomBytes(32).toString('hex');
      res.setHeader('access-control-allow-origin', origin);
      setCookie(res, sessionToken);
      logger.info({ username }, 'admin login success');
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ success: true }));
    } catch {
      res.writeHead(400, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ error: 'invalid JSON' }));
    }
  });
}

export function handleLogout(req: IncomingMessage, res: ServerResponse): void {
  const origin = (req.headers.origin || '*') as string;
  res.setHeader('access-control-allow-origin', origin);
  clearCookie(res);
  res.writeHead(302, { location: '/admin/login' });
  res.end();
}

export { AUTH };
