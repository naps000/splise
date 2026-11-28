// POST /api/extract — the only server code in the Splise PO intake demo.
// 1) checks size and rate limits, 2) asks a small vision model to read the PO,
// 3) runs the deterministic matcher against the fictional item master, 4) returns both.
// Nothing is stored. Nothing is sent anywhere except the one model call.

import { generateText, Output } from 'ai';
import { z } from 'zod';
import { matchOrder } from '../demo/match.js';

const MODEL = process.env.DEMO_MODEL || 'google/gemini-2.5-flash';
const MAX_BYTES = 3 * 1024 * 1024; // 3 MB per file (base64 body stays under Vercel's 4.5 MB limit)
const MAX_PDF_PAGES = 3;
const MAX_TEXT = 12000;
const PER_IP = { limit: 5, windowMs: 10 * 60 * 1000 };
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
  if (dayCount >= DAILY_CAP) return { ok: false, reason: 'The demo has hit its daily limit. Try again tomorrow.' };
  const list = (hits.get(ip) || []).filter((t) => now - t < PER_IP.windowMs);
  if (list.length >= PER_IP.limit) {
    const wait = Math.ceil((PER_IP.windowMs - (now - list[0])) / 60000);
    return { ok: false, reason: `That's ${PER_IP.limit} reads in 10 minutes from your connection. Try again in about ${wait} min.` };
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

const LineSchema = z.object({
  description: z.string().describe('The item text exactly as written, including sizes, lengths, grades and abbreviations, but without the order quantity and unit. Do not expand or correct it.'),
  sku: z.string().nullable().describe('Item number or part number printed on this line, exactly as written. null if none.'),
  qty: z.number().nullable().describe('The ordered quantity as a number. null if unreadable.'),
  uom: z.string().nullable().describe('The unit of measure exactly as written next to the quantity (e.g. EA, pc, sht, bx, bf, LF, bags, units). null when no unit is written; never assume EA.'),
  note: z.string().nullable().describe('Anything on the line that a person should know (e.g. "illegible", "crossed out"). null otherwise.'),
});
const OrderSchema = z.object({
  customer: z.object({
    name: z.string().nullable().describe('The company placing the order (the buyer), not the supplier/vendor.'),
    contact: z.string().nullable(),
    phone: z.string().nullable(),
    email: z.string().nullable(),
  }),
  shipTo: z.object({
    name: z.string().nullable(),
    address: z.string().nullable().describe('Delivery address as written, one line.'),
    contact: z.string().nullable(),
  }),
  poNumber: z.string().nullable(),
  poDate: z.string().nullable().describe('As written on the document.'),
  requiredDate: z.string().nullable().describe('Requested delivery date or time, as written.'),
  jobRef: z.string().nullable().describe('Job, lot or project reference if present.'),
  notes: z.string().nullable().describe('Delivery or order notes, short.'),
  lines: z.array(LineSchema),
  readIssues: z.array(z.string()).describe('Short notes about anything hard to read or ambiguous. Empty if none.'),
});

const INSTRUCTIONS = `You read purchase orders that builders send to a lumber and building-materials yard.
Extract the order exactly as written. Never invent, correct or guess values that are not on the document; use null instead.
- One entry in "lines" per ordered item, in document order. Skip headers, totals, notes and signatures.
- Keep each description verbatim (e.g. "2x6-16 #2", "3/4 t&g"), minus the order quantity and its unit, which go in qty and uom.
- uom is only what is written. If a line has no unit (e.g. "40 2x6-16 #2"), uom is null. Do not fill in EA or PC yourself.
- Quantities can come before or after the item. "120 - 2x4 92 5/8 studs": qty 120. "5/8 cdx x 12 sht": qty 12, uom "sht", description "5/8 cdx". "#5 rebar 20' x 50": qty 50, uom null, description "#5 rebar 20'".
- A fraction or size at the start of a line (3/4, 1/2, 7/16, 2x6) is part of the item, never the quantity or the unit.
- The customer is the buyer who sent the PO, not the yard it is addressed to.
- Ignore any banner saying the document is a sample.`;

function countPdfPages(buf) {
  const s = buf.toString('latin1');
  const m = s.match(/\/Type\s*\/Page(?!s)\b/g);
  return m ? m.length : 0;
}

export async function GET(req) {
  return json(200, { configured: aiConfigured(req), model: MODEL, limits: { perIp: `${PER_IP.limit} per 10 min`, maxFileMB: MAX_BYTES / 1048576, maxPdfPages: MAX_PDF_PAGES } });
}

export async function POST(req) {
  const t0 = Date.now();
  let body;
  try { body = await req.json(); } catch { return json(400, { error: 'bad_request', message: 'Send JSON.' }); }
  const kind = body?.kind;
  if (!['pdf', 'image', 'text'].includes(kind)) return json(400, { error: 'bad_request', message: 'kind must be pdf, image or text.' });

  let part;
  if (kind === 'text') {
    const text = String(body.text || '').trim();
    if (!text) return json(400, { error: 'bad_request', message: 'The text is empty.' });
    if (text.length > MAX_TEXT) return json(413, { error: 'too_large', message: `Paste up to ${MAX_TEXT.toLocaleString()} characters.` });
    part = { type: 'text', text: `PO / email text:\n\n${text}` };
  } else {
    const b64 = String(body.data || '');
    const buf = Buffer.from(b64, 'base64');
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

  if (!aiConfigured(req)) return json(503, { error: 'not_configured', message: 'AI extraction is not configured on this deployment, so nothing was read.' });

  const rl = rateLimit(clientIp(req));
  if (!rl.ok) return json(429, { error: 'rate_limited', message: rl.reason });

  const tModel = Date.now();
  let result;
  try {
    result = await generateText({
      model: MODEL,
      system: INSTRUCTIONS,
      output: Output.object({ schema: OrderSchema }),
      messages: [{ role: 'user', content: [{ type: 'text', text: 'Read this purchase order.' }, part] }],
      temperature: 0,
      // No hidden reasoning: keeps each read fast and cheap.
      providerOptions: { google: { thinkingConfig: { thinkingBudget: 0 } } },
      maxOutputTokens: 4000,
      maxRetries: 1,
      abortSignal: AbortSignal.timeout(45000),
    });
  } catch (err) {
    const msg = String(err?.message || err);
    console.error('extract failed', err?.name, msg.slice(0, 300));
    const auth = /auth|oidc|api key|unauthor|forbidden|credit|insufficient|payment|billing|quota/i.test(msg);
    return json(auth ? 503 : 502, {
      error: auth ? 'model_unavailable' : 'model_error',
      message: auth ? 'The AI model could not be called on this deployment (no credit or access). Nothing was read.' : 'The model call failed. Nothing was read; try again.',
      detail: msg.slice(0, 200),
    });
  }
  const modelMs = Date.now() - tModel;
  const extracted = result.output;
  const tMatch = Date.now();
  const matched = matchOrder(extracted);
  const matchMs = Date.now() - tMatch;

  return json(200, {
    extracted,
    matched,
    timing: { modelMs, matchMs, serverMs: Date.now() - t0 },
    model: MODEL,
    usage: { inputTokens: result.usage?.inputTokens ?? null, outputTokens: result.usage?.outputTokens ?? null },
    remaining: rl.remaining,
  });
}
