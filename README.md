# Splise

Splise is a global AI implementation firm. We connect AI to the tools a business already uses so manual document entry (POs, invoices, orders, intake) becomes a draft a person approves. The flagship offer is a PO intake pilot: emailed purchase orders become draft sales orders for the order desk to release.

Live site: https://splise.io (Vercel project `splise` on team `meowdotfun`, root directory `site/`, production deploys from `main`). Contact: hello@splise.io.

## What's where

| Path | What it is |
| --- | --- |
| `site/` | The website: plain HTML, CSS and JS, no build step. `index.html` is the page, `styles.css`, `demo.js` (the in-page sample walkthrough), `hero.js` (one-shot three.js intro), `404.html`, `favicon.ico`, `robots.txt`, `sitemap.xml`, `vercel.json`, `index.md` (plain-text version for agents). |
| `site/assets/` | Favicon, apple touch icon, lockups, mark and the social image used by the live site. |
| `brand/BRAND.md` | Brand guidelines in text: logo rules, colours, type, voice. Start here. |
| `brand/tokens.json` | Colours, fonts, type scale and logo specs as data. `site/styles.css` reads from these values (see the comment at the top of the stylesheet). |
| `brand/logo/` | Logo SVGs (lockups, mark, wordmark, app icon, favicon) and `png/` exports. The only logo files to use. |
| `brand/guidelines-deck/` | Source of the 20-slide brand guidelines deck. |
| `brand/figures/` | Construction, clear-space and misuse figures used in the guidelines. |
| `brand/tools/` | Python scripts that generate the logo files and figures. |
| `research/` | Market, website-design and copywriting research behind the site. Internal notes, not published. |

The Vercel project root is `site/`, so files at the repo root are not served. Don't add a placeholder `index.html` at the repo root.

## Current identity

Spliced-square mark (a square cut into two identical pieces by an S-shaped seam), Midnight `#0B1A2E`, Cobalt `#3D6BFF`, Ice `#F3F5F8`, Schibsted Grotesk and JetBrains Mono. Lockups must be at least 120 px wide (`BRAND.md`). The earlier cream-and-copper identity is retired; don't bring it back.

## Writing for the site

Read `research/unslop-copy-2026.md` before changing any copy. Short version: no stacked fragments, no "X, not Y", name real things (PO, item master, UOM, the ERP's import), vary sentence length, and say each promise once or twice, not ten times. Don't invent stats, client logos or certifications. Label sample documents "Sample, not a client job."

Pricing and the guarantee live in `site/index.html` (visible page, FAQ and JSON-LD) and should stay in agreement: PO Intake Pilot $4,000 fixed (50% to start, 50% at day 30); Run $1,500/mo, cancel any month; next process quoted, wider builds typically from $10k; free 5-PO teardown in 2 business days. The guarantee wording is fixed: "If the pilot isn't live by day 30, or doesn't cut entry time on in-scope POs by half, you don't pay the second half." Entry time is measured in week 1 on the customer's own POs.

## Local preview

```bash
cd site
python3 -m http.server 4173
```

Then open http://127.0.0.1:4173/. Preview deployments are built from branches other than `main`; production is `main` only.
