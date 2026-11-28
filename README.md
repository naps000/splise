# Splise

Splise turns the purchase orders customers email to distributors into draft sales orders. Someone on the distributor's order desk approves each one before it goes into the ERP.

Live site: https://splise.io (Vercel project `splise`, root directory `site/`, deploys from `main`).

## What's where

| Path | What it is |
| --- | --- |
| `site/` | The website: plain HTML, CSS and JS, no build step. `index.html`, `styles.css`, `demo.js` (the PO-to-draft-order demo), `hero.js` (three.js hero), `robots.txt`, `sitemap.xml`, `vercel.json`. |
| `brand/BRAND.md` | Brand guidelines in text: logo rules, colours, type, voice. Start here. |
| `brand/tokens.json` | Colours, fonts, type scale and logo specs as data, for code to read. |
| `brand/logo/` | Logo SVGs (lockups, mark, wordmark, app icon, favicon) and `png/` exports. The only logo files to use. |
| `brand/guidelines-deck/` | Source of the 20-slide brand guidelines deck. |
| `brand/figures/` | Construction, clear-space and misuse figures used in the guidelines. |
| `brand/tools/` | Python scripts that generate the logo files and figures. |
| `research/` | Market, website-design and copywriting research behind the site. Internal notes, not published. |

## Current identity

Spliced-square mark (a square cut into two identical pieces by an S-shaped seam), Midnight `#0B1A2E`, Cobalt `#3D6BFF`, Ice `#F3F5F8`, Schibsted Grotesk and JetBrains Mono. The earlier cream-and-copper identity is retired and its files are gone; don't bring it back.

## Writing for the site

Read `research/unslop-copy-2026.md` before changing any copy. Short version: no stacked fragments, no "X, not Y", name real things (PO, item master, UOM, the ERP's import), vary sentence length, and say each promise once or twice, not ten times.
