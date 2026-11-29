// POST /api/read — the server code behind the invoice, logistics, quote, customer email and report demos.
// For each run it 1) checks size and rate limits, 2) makes one call to a small AI model to read (or draft),
// 3) runs that demo's plain-code checks against fictional records, 4) returns both.
// Nothing is stored. Nothing is sent anywhere except the one model call.
// The PO intake demo has its own route, /api/extract.

import { generateText, Output } from 'ai';
import * as invoice from './_lib/invoice.js';
import * as logistics from './_lib/logistics.js';
import * as quote from './_lib/quote.js';
import * as email from './_lib/email.js';
import * as report from './_lib/report.js';

const DEMOS = { invoice, logistics, quote, email, report };

const MODEL = process.env.DEMO_MODEL || 'google/gemini-2.5-flash';
const MAX_BYTES = 3 * 1024 * 1024; // 3 MB per file (base64 body stays under Vercel's 4.5 MB limit)
const MAX_PDF_PAGES = 3;
const MAX_TEXT = 12000;
const PER_IP = { limit: 12, windowMs: 10 * 60 * 1000 };
const DAILY_CAP = Number(process.env.DEMO_DAILY_CAP || 300);

// In-memory limits. They hold per running function instance, which is enough for a demo;
// the AI Gateway credit balance is the hard ceiling behind them.
const hits = new Map();
let day = '';
let dayCount = 0;

function clientIp(req) {
  const h = req.headers;
  return (h.get('x-real-ip') || h.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
}

function rateLimit(ip) {
  const now = Date.now();
  const today = new Date().toISOString().slice(0, 10);
  if (today !== day) { day = today; dayCount = 0; }
  if (dayCount >= DAILY_CAP) return { ok: false, reason: 'The demos have hit their daily limit. Try again tomorrow.' };
  const list = (hits.get(ip) || []).filter((t) => now - t < PER_IP.windowMs);
  if (list.length >= PER_IP.limit) {
    const wait = Math.ceil((PER_IP.windowMs - (now - list[0])) / 60000);
    return { ok: false, reason: `That's ${PER_IP.limit} runs in 10 minutes from your connection. Try again in about ${wait} min.` };
  }
  list.push(now);
  hits.set(ip, list);
  dayCount += 1;
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < PER_IP.windowMs)) hits.delete(k);
  return { ok: true, remaining: PER_IP.limit - list.length };
}

function aiConfigured(req) {
  return Boolean(process.env.AI_GATEWAY_API_KEY || req.headers.get('x-vercel-oidc-token') || process.env.VERCEL_OIDC_TOKEN);
}

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

function countPdfPages(buf) {
  const m = buf.toString('latin1').match(/\/Type\s*\/Page(?!s)\b/g);
  return m ? m.length : 0;
}

export async function GET(req) {
  return json(200, { configured: aiConfigured(req), model: MODEL, demos: Object.keys(DEMOS), limits: { perIp: `${PER_IP.limit} per 10 min`, maxFileMB: MAX_BYTES / 1048576, maxPdfPages: MAX_PDF_PAGES } });
}

export async function POST(req) {
  const t0 = Date.now();
  let body;
  try { body = await req.json(); } catch { return json(400, { error: 'bad_request', message: 'Send JSON.' }); }
  const demo = DEMOS[body?.demo];
  if (!demo) return json(400, { error: 'bad_request', message: 'Unknown demo.' });
  const kind = body?.kind;
  if (!demo.kinds.includes(kind)) return json(400, { error: 'bad_request', message: `This demo takes ${demo.kinds.join(', ')}.` });

  const input = { kind };
  let part;
  if (kind === 'text') {
    const text = String(body.text || '').trim();
    if (!text) return json(400, { error: 'bad_request', message: 'The text is empty.' });
    if (text.length > MAX_TEXT) return json(413, { error: 'too_large', message: `Paste up to ${MAX_TEXT.toLocaleString()} characters.` });
    input.text = text;
    part = { type: 'text', text: `DOCUMENT TEXT:\n\n${text}` };
  } else {
    const buf = Buffer.from(String(body.data || ''), 'base64');
    if (!buf.length) return json(400, { error: 'bad_request', message: 'The file is empty.' });
    if (buf.length > MAX_BYTES) return json(413, { error: 'too_large', message: 'Files up to 3 MB, please.' });
    if (kind === 'pdf') {
      if (buf.subarray(0, 5).toString() !== '%PDF-') return json(400, { error: 'bad_file', message: "That doesn't look like a PDF." });
      const pages = countPdfPages(buf);
      if (pages > MAX_PDF_PAGES) return json(413, { error: 'too_many_pages', message: `PDFs up to ${MAX_PDF_PAGES} pages, please (this one has ${pages}).` });
      part = { type: 'file', mediaType: 'application/pdf', data: buf };
    } else {
      const mt = String(body.mediaType || '');
      if (!/^image\/(png|jpeg|webp)$/.test(mt)) return json(400, { error: 'bad_file', message: 'Images must be PNG, JPEG or WebP.' });
      part = { type: 'file', mediaType: mt, data: buf };
    }
  }

  // Some demos look things up or count in code before the model is called.
  let prep = { ctx: null, extraText: '' };
  if (demo.prepare) {
    try { prep = demo.prepare(input); } catch (err) {
      if (err?.userError) return json(400, { error: 'bad_input', message: err.message });
      console.error('prepare failed', demo.id, String(err?.message || err).slice(0, 300));
      return json(500, { error: 'server_error', message: 'Something went wrong before the model was called. Nothing was read.' });
    }
  }

  if (!aiConfigured(req)) return json(503, { error: 'not_configured', message: 'AI is not configured on this deployment, so nothing was read.' });

  const rl = rateLimit(clientIp(req));
  if (!rl.ok) return json(429, { error: 'rate_limited', message: rl.reason });

  const content = [{ type: 'text', text: demo.ask }];
  if (!prep.replaceInput) content.push(part);
  if (prep.extraText) content.push({ type: 'text', text: prep.extraText });

  const tModel = Date.now();
  let result;
  try {
    result = await generateText({
      model: MODEL,
      system: demo.instructions,
      output: Output.object({ schema: demo.schema }),
      messages: [{ role: 'user', content }],
      temperature: 0,
      // No hidden reasoning: keeps each run fast and cheap.
      providerOptions: { google: { thinkingConfig: { thinkingBudget: 0 } } },
      maxOutputTokens: demo.maxOutputTokens || 3000,
      maxRetries: 1,
      abortSignal: AbortSignal.timeout(45000),
    });
  } catch (err) {
    const msg = String(err?.message || err);
    console.error('read failed', demo.id, err?.name, msg.slice(0, 300));
    const auth = /auth|oidc|api key|unauthor|forbidden|credit|insufficient|payment|billing|quota/i.test(msg);
    return json(auth ? 503 : 502, {
      error: auth ? 'model_unavailable' : 'model_error',
      message: auth ? 'The AI model could not be called on this deployment (no credit or access). Nothing was read.' : 'The model call failed. Nothing was read; try again.',
      detail: msg.slice(0, 200),
    });
  }
  const modelMs = Date.now() - tModel;
  const extracted = result.output;

  const tCheck = Date.now();
  let view;
  try { view = demo.build(extracted, input, prep.ctx); } catch (err) {
    console.error('build failed', demo.id, String(err?.stack || err).slice(0, 500));
    return json(500, { error: 'server_error', message: 'The model answered, but the checks failed to run. Try again.' });
  }

  return json(200, {
    demo: demo.id,
    extracted,
    view,
    timing: { modelMs, checkMs: Date.now() - tCheck, serverMs: Date.now() - t0 },
    model: MODEL,
    usage: { inputTokens: result.usage?.inputTokens ?? null, outputTokens: result.usage?.outputTokens ?? null },
    remaining: rl.remaining,
  });
}
