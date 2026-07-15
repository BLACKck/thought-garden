/**
 * REST API v1 — Miniprogram integration layer.
 *
 * Exposes `/api/v1/deliberate` as a synchronous JSON endpoint.
 * The deliberation runs the same pipeline as the SSE UI but waits
 * for completion before returning the full result.
 *
 * Usage from WeChat miniprogram (wx.request):
 *   POST /api/v1/deliberate
 *   Body: { question, context?, fullCouncil?, mode? }
 *   Response: { success, verdict, answer, opinions, synthesis, error? }
 */

import type { IncomingMessage, ServerResponse } from 'node:http';
import { config } from '../config.js';
import { runAsk, type AskResult } from '../pipeline/ask.js';
import { logger } from '../logger.js';
import type { DebateModeId } from '../council/modes.js';
import { DEBATE_MODES, adviseMode } from '../council/modes.js';
import type { CouncilVerdict } from '../types.js';

const MAX_QUESTION_LEN = 4000;

// ── helpers ──────────────────────────────────────────────────────────

function json(res: ServerResponse, status: number, body: unknown): void {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'access-control-allow-origin': '*',
    'content-length': Buffer.byteLength(payload),
  });
  res.end(payload);
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: string[] = [];
    req.on('data', (c: string) => {
      const bufLen = Buffer.byteLength(c);
      if (bufLen > 64 * 1024) {
        reject(new Error('payload too large'));
        req.destroy();
      }
      chunks.push(c);
    });
    req.on('end', () => resolve(chunks.join('')));
    req.on('error', reject);
  });
}

// ── CORS preflight ───────────────────────────────────────────────────

function handleCors(req: IncomingMessage, res: ServerResponse): boolean {
  if (req.method === 'OPTIONS') {
    res.setHeader('access-control-allow-origin', '*');
    res.setHeader('access-control-allow-methods', 'POST, OPTIONS');
    res.setHeader('access-control-allow-headers', 'content-type');
    res.writeHead(204);
    res.end();
    return true;
  }
  return false;
}

// ── main handler ─────────────────────────────────────────────────────

export async function handleApiV1(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  // CORS
  if (handleCors(req, res)) return;

  // Route matching
  const url = new URL(req.url ?? '/', `http://localhost:${config.councilConcurrency || 4173}`);
  // We don't control the port here; the caller attaches this router.
  // The actual path check happens in the caller.

  if (url.pathname !== '/api/v1/deliberate') return;

  if (req.method !== 'POST') {
    json(res, 405, { error: 'method not allowed, use POST' });
    return;
  }

  // Parse body
  let body: unknown;
  try {
    const raw = await readBody(req);
    body = JSON.parse(raw);
  } catch {
    json(res, 400, { error: 'invalid JSON body' });
    return;
  }

  // Validate
  if (!body || typeof body !== 'object' || !('question' in body)) {
    json(res, 400, { error: 'missing required field: question' });
    return;
  }

  const q = (body as Record<string, unknown>).question;
  if (typeof q !== 'string' || !q.trim()) {
    json(res, 400, { error: 'question must be a non-empty string' });
    return;
  }

  const question = q.trim();
  if (question.length > MAX_QUESTION_LEN) {
    json(res, 413, { error: `question exceeds ${MAX_QUESTION_LEN} characters` });
    return;
  }

  const context = typeof (body as Record<string, unknown>).context === 'string'
    ? (body as Record<string, unknown>).context as string
    : undefined;
  const fullCouncil = (body as Record<string, unknown>).fullCouncil === true;
  const modeParam = (body as Record<string, unknown>).mode as string | undefined;

  // Resolve debate mode
  let debateMode: DebateModeId = 'deliberation';
  if (modeParam) {
    if (modeParam === 'auto') {
      try {
        const advice = await adviseMode(question);
        debateMode = advice.mode as DebateModeId;
      } catch {
        debateMode = 'deliberation';
      }
    } else if (modeParam in DEBATE_MODES) {
      debateMode = modeParam as DebateModeId;
    }
  }

  // ── Run deliberation (blocks until complete) ──────────────────────
  logger.info({ question: question.slice(0, 60), fullCouncil, debateMode }, 'api v1 deliberate start');

  try {
    const result = await runAsk({
      question,
      context,
      fullCouncil,
      debateMode,
      noClerk: (body as Record<string, unknown>).noClerk === true,
    });

    // Build a miniprogram-friendly response
    const vp = result.verdict as CouncilVerdict;

    json(res, 200, {
      success: true,
      data: {
        // Direct answer (what the user sees as the "response")
        answer: vp.answer ?? null,

        // Structured opinions for master-card display
        opinions: vp.opinions.map((o) => ({
          philosopher: o.philosopher,
          displayName: o.displayName,
          branch: o.branch,
          verdictScore: Math.round(o.verdictScore * 100) / 100,
          oneLiner: o.oneLiner,
          reasoning: o.reasoning.slice(0, 500), // truncate for mobile
          virtueScores: o.virtueScores,
          concerns: o.concerns.slice(0, 4),
        })),

        // Synthesis
        synthesis: {
          unifyingReading: vp.synthesis.unifyingReading,
          hiddenContinuity: vp.synthesis.hiddenContinuity,
          mysticalCaution: vp.synthesis.mysticalCaution,
          unifiedScore: Math.round(vp.synthesis.unifiedScore * 100) / 100,
        },

        // Final verdict
        finalScore: Math.round(vp.finalScore * 100) / 100,
        finalRecommendation: vp.finalRecommendation,
        mode: vp.mode,
        debateMode: vp.debateMode,
        model: vp.model,
        generatedAt: vp.generatedAt,

        // Minority report
        minority: vp.minority.dissenter
          ? {
              dissenter: {
                id: vp.minority.dissenter.philosopher,
                displayName: vp.minority.dissenter.displayName,
                verdictScore: Math.round(vp.minority.dissenter.verdictScore * 100) / 100,
                oneLiner: vp.minority.dissenter.oneLiner,
              },
              disagreement: Math.round(vp.minority.disagreement * 100) / 100,
            }
          : null,

        // Metadata
        transcriptFile: result.file,
        precedents: result.precedents.map((p) => ({
          question: p.question,
          date: p.date,
          finalScore: Math.round(p.finalScore * 100) / 100,
        })),
      },
    });

    logger.info(
      { question: question.slice(0, 60), score: vp.finalScore, seats: vp.opinions.length },
      'api v1 deliberate done',
    );
  } catch (err) {
    logger.warn({ err: String(err), question: question.slice(0, 60) }, 'api v1 deliberate failed');
    json(res, 500, {
      success: false,
      error: {
        message: String(err),
        hint: 'deliberation failed — check logs or try again',
      },
    });
  }
}
