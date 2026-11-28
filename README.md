# Splise

**Splise is a global AI implementation firm.** We connect AI to the tools a business already uses (email, Google Sheets, ERP, CRM, Slack, WhatsApp) so manual document and data entry becomes a draft that a person approves. We start with read-only access, write drafts only, and a person on your team approves every record.

Website: **https://splise.io** · Contact: **hello@splise.io**

## What we do

The flagship offer is **PO intake**: purchase orders that customers email in (PDF, spreadsheet or plain text) become draft sales orders. Splise finds the customer account and ship-to, matches each line to your item master and units, flags anything it is unsure about, and leaves the draft next to the original PO for your order desk to release. The same approach covers supplier invoices and other orders, quoted per scope.

We work with any ERP, CRM or back-office system that can take an import or has an API: NetSuite, SAP Business One, Dynamics, Odoo, QuickBooks, Epicor, plus industry systems such as BisTrack, Spruce, Agility and Eagle. These are connection approaches, not a list of finished integrations; we confirm the path for your system before a pilot starts.

## Offer

| | |
| --- | --- |
| **Free 5-PO teardown** | Forward 5 recent POs (prices blacked out is fine). A line-by-line read in 2 business days. If it isn't a fit, we say so. |
| **PO Intake Pilot, $4,000 fixed** | 50% to start, 50% at day 30. One inbox, one desk, your top-account PO formats, draft-only. |
| **Run, $1,500 / month** | After the pilot, cancel any month. Monitoring, format updates and tuning. |
| **Next process** | Quoted per scope. Wider builds typically start from $10,000. |

Guarantee: *"If the pilot isn't live by day 30, or doesn't cut entry time on in-scope POs by half, you don't pay the second half."* Entry time is measured in week 1 on your own POs.

## Pages

- Use cases: [PO entry](https://splise.io/use-cases/po-entry) · [Invoice and AP entry](https://splise.io/use-cases/invoice-ap-entry) · [Order intake](https://splise.io/use-cases/order-intake)
- Industries: [Distributors](https://splise.io/industries/distributors) · [3PLs](https://splise.io/industries/3pl) · [Manufacturers](https://splise.io/industries/manufacturers) · [Lumber and building materials](https://splise.io/industries/lumber-building-materials)
- Company: [About](https://splise.io/about) · [Privacy](https://splise.io/privacy)
- For AI assistants and crawlers: [llms.txt](https://splise.io/llms.txt) · [llms-full.txt](https://splise.io/llms-full.txt) · [services JSON](https://splise.io/.well-known/splise.json) · [sitemap](https://splise.io/sitemap.xml)

## About this repository

This repository holds the website source and the brand files. The site is plain HTML, CSS and JS with no build step, served from `site/` on Vercel (production deploys from `main`).

| Path | What it is |
| --- | --- |
| `site/` | The website: `index.html`, `styles.css`, `pages.css`, the sample walkthrough (`demo.js`), static use-case and industry pages, `llms.txt`, `llms-full.txt`, `robots.txt`, `sitemap.xml`, `.well-known/splise.json`, `vercel.json`. |
| `site/assets/` | Favicon, app icon, logo lockups, mark and social image. |
| `scripts/` | `build_seo.py` and `pages_data.py` generate the use-case and industry pages, `llms*.txt`, the sitemap and the services JSON. Edit `pages_data.py`, run `python3 scripts/build_seo.py`, commit the output. |
| `brand/` | Brand guidelines (`BRAND.md`), design tokens, logo files and the guidelines deck source. |

Preview locally: `cd site && python3 -m http.server 4173`, then open http://127.0.0.1:4173/ (extensionless URLs like `/use-cases/po-entry` need the `.html` suffix locally; Vercel serves them clean).

## Facts to keep consistent

Pricing, the guarantee and the system list appear in several places (homepage, FAQ, JSON-LD, `scripts/pages_data.py`, this README). Change them together. Don't invent clients, logos, statistics or certifications. Label sample documents "Sample, not a client job."
