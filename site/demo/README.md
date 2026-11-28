# PO intake demo (/demo)

A working, sandbox-only demo: a visitor picks a sample PO (or uploads one), a small vision model reads it,
deterministic code matches the lines against a fictional yard's item master, and the visitor checks and
releases a draft in a mock ERP screen. Release only changes the page; nothing is sent anywhere.

| File | What it is |
| --- | --- |
| `index.html`, `demo.css`, `app.js` | The page. Plain HTML/CSS/ES modules, no build step. |
| `catalog.js` | Fictional item master (~95 items, with UOM conversions) and customer list. Shared by browser and API. |
| `match.js` | Deterministic matcher: sizes, lengths, panel thickness, grade/species words, SKUs and aliases, UOM conversion. Shared by browser and API. |
| `samples/` | Four fictional sample POs (typed PDF, email text, scanned image, PDF with exceptions). |
| `tools/make_samples.py` | Regenerates the samples (reportlab + pillow). Not deployed. |
| `test-match.mjs` | Quick matcher check: `npm run test:match` from `site/`. Not deployed. |
| `../api/extract.js` | The only server code: size checks, per-IP rate limit, one model call through Vercel AI Gateway, then matching. |

Cost guardrails: user-triggered only (no cron or background work), `google/gemini-2.5-flash` with thinking off by
default (override with `DEMO_MODEL`; `gemini-2.5-flash-lite` was tried first but put quantities in the wrong place on
shorthand email lines), about $0.002-0.003 per read at list prices, 5 reads per IP per 10 minutes and a daily cap
(`DEMO_DAILY_CAP`, default 300), files up to 3 MB, PDFs up to 3 pages, pasted text up to 12,000 characters.
The limits live in function memory, so they are per running instance and reset when it recycles: best effort, not a
hard guarantee. For a hard per-IP limit, add the Hobby-included WAF rate-limit rule (Firewall → New rule: path equals
`/api/extract` and method equals `POST`, Rate limit, fixed window 600 s, 5 requests, key IP, action 429). The AI
Gateway credit balance (or a Gateway budget) is the spend ceiling behind both.
Auth is the deployment's Vercel OIDC token (no API key in the repo). If neither OIDC nor `AI_GATEWAY_API_KEY`
is available, the page says "AI extraction is not configured" and reads nothing.
