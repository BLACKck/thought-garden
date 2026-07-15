/**
 * 管理后台 — API 路由
 *
 * 提供以下端点：
 *   GET    /admin/api/philosophers    — 获取所有哲学家配置
 *   PUT    /admin/api/philosophers/:id — 更新哲学家配置（模型 + prompt）
 *   POST   /admin/api/philosophers/:id/model — 快速修改模型
 *   GET    /admin/api/providers       — 获取可用模型提供商列表
 *   POST   /admin/api/providers       — 新增/编辑模型提供商
 *   DELETE /admin/api/providers/:id   — 删除提供商
 *   GET    /admin/api/skills          — 获取 skills 列表
 *   POST   /admin/api/skills/upload   — 上传 skill 文件
 *   GET    /admin/api/skills/:id      — 获取 skill 详情
 *   DELETE /admin/api/skills/:id      — 删除 skill
 *   GET    /admin/api/branches        — 获取分支索引
 *   PUT    /admin/api/branches        — 更新分支索引
 *   GET    /admin/api/config          — 获取全局配置
 *   PUT    /admin/api/config          — 更新全局配置
 */

import type { IncomingMessage, ServerResponse } from 'node:http';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { config } from '../config.js';
import { PHILOSOPHERS, BRANCH_INDEX, ALL_DELIBERATORS } from '../council/registry.js';
import { logger } from '../logger.js';
import { requireAuth } from './auth.js';
import * as personas from '../council/personas/_shared.js';
import { socrates } from '../council/personas/socrates.js';
import { plato } from '../council/personas/plato.js';
import { aristotle } from '../council/personas/aristotle.js';
import { confucius } from '../council/personas/confucius.js';
import { laotzu } from '../council/personas/laotzu.js';
import { avicenna } from '../council/personas/avicenna.js';
import { alghazali } from '../council/personas/alghazali.js';
import { ibnrushd } from '../council/personas/ibnrushd.js';
import { descartes } from '../council/personas/descartes.js';
import { kant } from '../council/personas/kant.js';
import { ibnarabi } from '../council/personas/ibnarabi.js';

// ── 数据目录 ────────────────────────────────────────────────────
const ADMIN_DATA_DIR = join(config.dataDir, 'admin');
const CONFIG_FILE = join(ADMIN_DATA_DIR, 'config.json');
const PROVIDERS_FILE = join(ADMIN_DATA_DIR, 'providers.json');
const SKILLS_DIR = join(ADMIN_DATA_DIR, 'skills');
const PERSONA_OVERRIDES_DIR = join(ADMIN_DATA_DIR, 'personas');

// 确保目录存在
function ensureDirs() {
  const dirs = [ADMIN_DATA_DIR, SKILLS_DIR, PERSONA_OVERRIDES_DIR];
  for (const d of dirs) {
    if (!existsSync(d)) mkdirSync(d, { recursive: true });
  }
}

// ── 工具函数 ────────────────────────────────────────────────────

function readJson<T>(filePath: string, fallback: T): T {
  try {
    if (existsSync(filePath)) {
      return JSON.parse(readFileSync(filePath, 'utf-8')) as T;
    }
  } catch { /* ignore */ }
  return fallback;
}

function writeJson(filePath: string, data: unknown) {
  ensureDirs();
  writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

function getOrigin(req: IncomingMessage): string {
  return req.headers.origin || '*';
}

function json(res: ServerResponse, status: number, body: unknown) {
  const payload = JSON.stringify(body);
  const origin = getOrigin(res.req as IncomingMessage);
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'access-control-allow-origin': origin,
  });
  res.end(payload);
}

function cors(req: IncomingMessage, res: ServerResponse): boolean {
  if (res.headersSent) return false;
  const origin = getOrigin(req);
  res.setHeader('access-control-allow-origin', origin);
  res.setHeader('access-control-allow-methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('access-control-allow-headers', 'content-type, authorization');
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return true;
  }
  return false;
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: string[] = [];
    req.on('data', (c: string) => chunks.push(c));
    req.on('end', () => resolve(chunks.join('')));
    req.on('error', reject);
  });
}

// ── 预设模型列表 ────────────────────────────────────────────────

const KNOWN_PROVIDERS = [
  { id: 'anthropic', name: 'Anthropic', keyEnv: 'ANTHROPIC_API_KEY', baseUrl: '', models: [
    'claude-sonnet-4-5', 'claude-opus-4-0', 'claude-haiku-4-5-20251001', 'claude-sonnet-4-20250514',
  ]},
  { id: 'openai', name: 'OpenAI', keyEnv: 'OPENAI_API_KEY', baseUrl: 'https://api.openai.com/v1', models: [
    'gpt-4o', 'gpt-4o-mini', 'gpt-4-turbo', 'o1', 'o1-mini',
  ]},
  { id: 'gemini', name: 'Google Gemini', keyEnv: 'GEMINI_API_KEY', baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai', models: [
    'gemini-2.5-pro', 'gemini-2.0-flash', 'gemini-2.0-flash-lite',
  ]},
  { id: 'ollama', name: 'Ollama (本地)', keyEnv: '', baseUrl: 'http://localhost:11434', models: [
    'llama3.1', 'llama3.2', 'mistral-nemo', 'qwen2.5', 'codellama',
  ]},
  { id: 'openrouter', name: 'OpenRouter', keyEnv: 'OPENROUTER_API_KEY', baseUrl: 'https://openrouter.ai/api/v1', models: [
    'anthropic/claude-sonnet-4-5', 'anthropic/claude-opus-4-0', 'openai/gpt-4o', 'google/gemini-2.5-pro',
  ]},
];

// ── 路由处理 ────────────────────────────────────────────────────

export async function handleAdminApi(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  if (cors(req, res)) return;

  // 认证检查（API 请求返回 401，不重定向）
  if (!requireAuth(req, res, false)) return;

  const url = new URL(req.url ?? '/', `http://localhost:4173`);
  const pathname = url.pathname;

  // GET /admin/api/philosophers
  if (pathname === '/admin/api/philosophers' && req.method === 'GET') {
    return getPhilosophers(res);
  }

  // PUT /admin/api/philosophers/:id
  if (pathname.startsWith('/admin/api/philosophers/') && pathname.split('/').length === 5 && req.method === 'PUT') {
    const id = pathname.split('/')[4]!;
    return updatePhilosopher(id, req, res);
  }

  // POST /admin/api/philosophers/:id/model
  if (pathname.startsWith('/admin/api/philosophers/') && pathname.endsWith('/model') && req.method === 'POST') {
    const id = pathname.split('/')[4]!;
    return updatePhilosopherModel(id, req, res);
  }

  // GET /admin/api/providers
  if (pathname === '/admin/api/providers' && req.method === 'GET') {
    return getProviders(res);
  }

  // POST /admin/api/providers
  if (pathname === '/admin/api/providers' && req.method === 'POST') {
    return saveProvider(req, res);
  }

  // DELETE /admin/api/providers/:id
  if (pathname.startsWith('/admin/api/providers/') && pathname.split('/').length === 5 && req.method === 'DELETE') {
    const id = pathname.split('/')[4]!;
    return deleteProvider(id, res);
  }

  // GET /admin/api/skills
  if (pathname === '/admin/api/skills' && req.method === 'GET') {
    return getSkills(res);
  }

  // POST /admin/api/skills/upload
  if (pathname === '/admin/api/skills/upload' && req.method === 'POST') {
    return uploadSkill(req, res);
  }

  // DELETE /admin/api/skills/:id
  if (pathname.startsWith('/admin/api/skills/') && pathname.split('/').length === 5 && req.method === 'DELETE') {
    const id = pathname.split('/')[4]!;
    return deleteSkill(id, res);
  }

  // GET /admin/api/branches
  if (pathname === '/admin/api/branches' && req.method === 'GET') {
    return getBranches(res);
  }

  // PUT /admin/api/branches
  if (pathname === '/admin/api/branches' && req.method === 'PUT') {
    return updateBranches(req, res);
  }

  // GET /admin/api/config
  if (pathname === '/admin/api/config' && req.method === 'GET') {
    return getConfig(res);
  }

  // PUT /admin/api/config
  if (pathname === '/admin/api/config' && req.method === 'PUT') {
    return saveConfig(req, res);
  }

  json(res, 404, { error: 'not found' });
}

// ── 哲学家管理 ──────────────────────────────────────────────────

// 默认 prompt 映射表 — 从 personas 模块提取 system 字段
const DEFAULT_PROMPTS: Record<string, string> = {
  socrates: socrates.system,
  plato: plato.system,
  aristotle: aristotle.system,
  confucius: confucius.system,
  laotzu: laotzu.system,
  avicenna: avicenna.system,
  alghazali: alghazali.system,
  ibnrushd: ibnrushd.system,
  descartes: descartes.system,
  kant: kant.system,
  ibnarabi: ibnarabi.system,
};

function getPhilosophers(res: ServerResponse) {
  ensureDirs();

  const result = ALL_DELIBERATORS.map((id) => {
    const meta = PHILOSOPHERS[id];
    const overrideFile = join(PERSONA_OVERRIDES_DIR, `${id}.json`);
    const override = existsSync(overrideFile) ? readJson<Record<string, unknown> | null>(overrideFile, null) : null;
    const defaultPrompt = DEFAULT_PROMPTS[id] ?? '';

    return {
      id,
      displayName: meta.displayName,
      tradition: meta.tradition,
      primaryBranch: meta.primaryBranch,
      secondaryBranch: meta.secondaryBranch,
      model: (override as any)?.model ?? config.defaultModel,
      systemPrompt: (override as any)?.systemPrompt ?? defaultPrompt,
      maxTokens: (override as any)?.maxTokens ?? 700,
      hasCustomPrompt: !!(override as any)?.systemPrompt,
    };
  });

  // 添加 synthesizer
  const synthOverrideFile = join(PERSONA_OVERRIDES_DIR, 'ibnarabi.json');
  const synthOverride = existsSync(synthOverrideFile) ? readJson<Record<string, unknown> | null>(synthOverrideFile, null) : null;
  const synthDefaultPrompt = DEFAULT_PROMPTS['ibnarabi'] ?? '';
  result.push({
    id: 'ibnarabi',
    displayName: 'Ibn ʿArabī',
    tradition: 'Andalusian / Sufi',
    primaryBranch: 'synthesis',
    secondaryBranch: 'metaphysics',
    model: (synthOverride as any)?.model ?? config.defaultModel,
    systemPrompt: (synthOverride as any)?.systemPrompt ?? synthDefaultPrompt,
    maxTokens: (synthOverride as any)?.maxTokens ?? 800,
    hasCustomPrompt: !!(synthOverride as any)?.systemPrompt,
  });

  json(res, 200, { philosophers: result });
}

function updatePhilosopher(id: string, req: IncomingMessage, res: ServerResponse) {
  ensureDirs();
  readBody(req).then(async (raw) => {
    let body: any;
    try { body = JSON.parse(raw); } catch {
      json(res, 400, { error: 'invalid JSON' });
      return;
    }

    const overrideFile = join(PERSONA_OVERRIDES_DIR, `${id}.json`);
    const existing = existsSync(overrideFile) ? readJson(overrideFile, {}) : {};

    const updated = {
      ...existing,
      ...(body.model && { model: body.model }),
      ...(body.systemPrompt && { systemPrompt: body.systemPrompt }),
      ...(body.maxTokens && { maxTokens: body.maxTokens }),
    };

    writeJson(overrideFile, updated);
    logger.info({ id }, 'philosopher config updated');
    json(res, 200, { success: true, data: updated });
  }).catch((err) => {
    json(res, 500, { error: String(err) });
  });
}

function updatePhilosopherModel(id: string, req: IncomingMessage, res: ServerResponse) {
  ensureDirs();
  readBody(req).then(async (raw) => {
    let body: any;
    try { body = JSON.parse(raw); } catch {
      json(res, 400, { error: 'invalid JSON' });
      return;
    }

    const overrideFile = join(PERSONA_OVERRIDES_DIR, `${id}.json`);
    const existing = existsSync(overrideFile) ? readJson(overrideFile, {}) : {};
    const updated = { ...existing, model: body.model };
    writeJson(overrideFile, updated);
    logger.info({ id, model: body.model }, 'philosopher model updated');
    json(res, 200, { success: true });
  }).catch((err) => {
    json(res, 500, { error: String(err) });
  });
}

// ── 提供商管理 ──────────────────────────────────────────────────

function getProviders(res: ServerResponse) {
  const customProviders = readJson<Array<any>>(PROVIDERS_FILE, []);
  const merged = [...KNOWN_PROVIDERS.map(p => ({ ...p, custom: false })), ...customProviders];
  json(res, 200, { providers: merged });
}

function saveProvider(req: IncomingMessage, res: ServerResponse) {
  readBody(req).then(async (raw) => {
    let body: any;
    try { body = JSON.parse(raw); } catch {
      json(res, 400, { error: 'invalid JSON' });
      return;
    }

    const existing = readJson<Array<any>>(PROVIDERS_FILE, []);
    if (body.id) {
      // 编辑
      const idx = existing.findIndex((p: any) => p.id === body.id);
      if (idx >= 0) existing[idx] = { ...existing[idx], ...body };
    } else {
      // 新增
      existing.push({ ...body, custom: true });
    }
    writeJson(PROVIDERS_FILE, existing);
    json(res, 200, { success: true });
  }).catch((err) => {
    json(res, 500, { error: String(err) });
  });
}

function deleteProvider(id: string, res: ServerResponse) {
  const existing = readJson<Array<any>>(PROVIDERS_FILE, []);
  const filtered = existing.filter((p: any) => p.id !== id);
  if (filtered.length === existing.length) {
    json(res, 403, { error: 'preset providers cannot be deleted' });
    return;
  }
  writeJson(PROVIDERS_FILE, filtered);
  json(res, 200, { success: true });
}

// ── Skills 管理 ─────────────────────────────────────────────────

function getSkills(res: ServerResponse) {
  ensureDirs();
  const files = existsSync(SKILLS_DIR) ? readdirSync(SKILLS_DIR) : [];
  const skills = files
    .filter((f) => f.endsWith('.md') || f.endsWith('.txt') || f.endsWith('.yaml') || f.endsWith('.json'))
    .map((f) => {
      const stat = statSync(join(SKILLS_DIR, f));
      const id = f.replace(/\.(md|txt|yaml|json)$/, '');
      return {
        id,
        name: f,
        type: f.split('.').pop() || 'file',
        size: stat.size,
        modifiedAt: stat.mtime.toISOString(),
      };
    });
  json(res, 200, { skills });
}

function uploadSkill(req: IncomingMessage, res: ServerResponse) {
  readBody(req).then(async (raw) => {
    let body: any;
    try { body = JSON.parse(raw); } catch {
      json(res, 400, { error: 'invalid JSON' });
      return;
    }

    ensureDirs();
    const { name, content, type } = body;
    if (!name || !content) {
      json(res, 400, { error: 'missing name or content' });
      return;
    }

    // 清理文件名
    const safeName = name.replace(/[^a-zA-Z0-9_-]/g, '_');
    const ext = type || 'md';
    const fileName = `${safeName}.${ext}`;
    const filePath = join(SKILLS_DIR, fileName);

    writeFileSync(filePath, content, 'utf-8');
    logger.info({ name: fileName }, 'skill uploaded');
    json(res, 200, { success: true, file: fileName });
  }).catch((err) => {
    json(res, 500, { error: String(err) });
  });
}

function deleteSkill(id: string, res: ServerResponse) {
  ensureDirs();
  const files = readdirSync(SKILLS_DIR);
  const match = files.find((f) => f.replace(/\.[^.]+$/, '') === id);
  if (!match) {
    json(res, 404, { error: 'skill not found' });
    return;
  }
  unlinkSync(join(SKILLS_DIR, match));
  logger.info({ name: match }, 'skill deleted');
  json(res, 200, { success: true });
}

// ── 分支索引管理 ────────────────────────────────────────────────

function getBranches(res: ServerResponse) {
  json(res, 200, { branches: BRANCH_INDEX });
}

function updateBranches(req: IncomingMessage, res: ServerResponse) {
  readBody(req).then(async (raw) => {
    let body: any;
    try { body = JSON.parse(raw); } catch {
      json(res, 400, { error: 'invalid JSON' });
      return;
    }
    // 分支索引更新写入 override 文件
    const overrideFile = join(PERSONA_OVERRIDES_DIR, 'branches.json');
    writeJson(overrideFile, body);
    logger.info({ branches: Object.keys(body) }, 'branches updated');
    json(res, 200, { success: true });
  }).catch((err) => {
    json(res, 500, { error: String(err) });
  });
}

// ── 全局配置 ────────────────────────────────────────────────────

function getConfig(res: ServerResponse) {
  json(res, 200, {
    defaultModel: config.defaultModel,
    councilModels: config.councilModels,
    councilConcurrency: config.councilConcurrency,
    dryRun: config.dryRun,
    dataDir: config.dataDir,
    logLevel: config.logLevel,
  });
}

function saveConfig(req: IncomingMessage, res: ServerResponse) {
  readBody(req).then(async (raw) => {
    let body: any;
    try { body = JSON.parse(raw); } catch {
      json(res, 400, { error: 'invalid JSON' });
      return;
    }
    const overrideFile = join(PERSONA_OVERRIDES_DIR, 'global-config.json');
    writeJson(overrideFile, body);
    logger.info({}, 'global config updated');
    json(res, 200, { success: true });
  }).catch((err) => {
    json(res, 500, { error: String(err) });
  });
}
