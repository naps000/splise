# Splise

<p align="center">
  <a href="https://splise.io">
    <img src="brand/logo/png/lockup-horizontal.png" alt="Splise" width="280">
  </a>
</p>

**An autonomous AI implementation firm. We connect AI to the tools a business already uses, so a manual process becomes a draft a person approves.**

Website: [splise.io](https://splise.io) · Contact: [hello@splise.io](mailto:hello@splise.io)

## Live demo

Try it at **[splise.io/demo](https://splise.io/demo)**. Pick a sample purchase order (or upload your own). A small AI model reads it, code matches each line to a made-up lumber yard's item master, and you release the draft. Sandbox only: nothing is sent to any real system. The sample documents are fictional, labeled "Sample, not a client job."

<p align="center">
  <a href="https://splise.io/demo">
    <img src="site/assets/demo-screenshot.png" alt="The Splise PO intake demo after a live run: a sample Hollow Oak Builders purchase order next to a draft sales order in a mock ERP screen, with every line matched and ready to release." width="900">
  </a>
</p>

The screenshot above is from a real run of the public demo (Hollow Oak Builders, PO 24-1187), not a mockup.

There are five more working demos, each set in the kind of company that does that work. They follow the same pattern: one real AI read, then plain-code checks against made-up records, then a person decides every flag before releasing.

| Demo | Set in | What happens |
| --- | --- | --- |
| [Invoices and AP](https://splise.io/demo/invoices) | A metal fabrication shop | A supplier invoice becomes an unposted draft bill. Code checks the vendor, duplicates, the PO and receipt, the arithmetic and extra charges. |
| [Logistics paperwork](https://splise.io/demo/logistics) | A 3PL warehouse | A bill of lading, delivery note or packing slip becomes a draft receipt against the expected load. Shortages, extras, damage notes and missing signatures are flagged. |
| [Quotes and RFQs](https://splise.io/demo/quotes) | A lumber yard | A material list or bid request becomes a priced draft quote. Lines the yard can't place go to the estimator. |
| [Customer email](https://splise.io/demo/email) | A packaging distributor | Code looks up the order records, the model drafts a reply from them, and code checks every figure and flags any promise. |
| [Weekly report](https://splise.io/demo/reports) | A packaging distributor | Code counts a week of delivery-log rows, the model sorts the drivers' notes and writes the summary, and code checks every number in it. |

## What Splise does

We join AI to the email, spreadsheets, ERP, CRM and back-office systems a company already runs, one process at a time. The flagship offer is a 30-day PO intake pilot: purchase orders customers email in (PDF, spreadsheet or plain text) become draft sales orders. That offer, including the sample walkthrough, lives at [splise.io/po-intake](https://splise.io/po-intake). Other one-process pilots (invoices, logistics paperwork, quoting, customer email drafts, reports and internal tools) use the same draft-and-approve method.

## Use cases and industries

- Flagship: [PO intake](https://splise.io/po-intake) · [PO intake demo](https://splise.io/demo)
- Use cases: [PO entry](https://splise.io/use-cases/po-entry) · [Invoice and AP entry](https://splise.io/use-cases/invoice-ap-entry) · [Order intake](https://splise.io/use-cases/order-intake)
- Industries: [Distributors](https://splise.io/industries/distributors) · [3PLs](https://splise.io/industries/3pl) · [Manufacturers](https://splise.io/industries/manufacturers) · [Lumber and building materials](https://splise.io/industries/lumber-building-materials)
- Company: [About](https://splise.io/about) · [Privacy](https://splise.io/privacy)

## How we work

We start with read-only access, write drafts only, and a person on your team approves every record. We confirm the path for your system before a pilot starts.

We work with any ERP, CRM or back-office system that can take an import or has an API: NetSuite, SAP Business One, Dynamics, Odoo, QuickBooks, Epicor, plus industry systems such as BisTrack, Spruce, Agility and Eagle. These are connection approaches, not a list of finished integrations.

## The offer

| | |
| --- | --- |
| **Free 5-PO teardown** | Forward 5 recent POs (prices blacked out is fine). A line-by-line read in 2 business days. If it isn't a fit, we say so. |
| **PO Intake Pilot, $4,000 fixed** | 50% to start, 50% at day 30. One inbox, one desk, your top-account PO formats, draft-only. |
| **Run, $1,500 / month** | After the pilot, cancel any month. Monitoring, format updates and tuning. |
| **Other one-process pilots** | Same $4,000 / $1,500 shape; the time-saving target is agreed in week 1. |
| **Wider builds** | Quoted per scope. Typically start from $10,000. |

Guarantee: *"If the pilot isn't live by day 30, or doesn't cut entry time on in-scope POs by half, you don't pay the second half."* Entry time is measured in week 1 on your own POs.

## Contact

Write to [hello@splise.io](mailto:hello@splise.io), or use the form at [splise.io](https://splise.io/#contact). For a 5-PO teardown, use [splise.io/po-intake](https://splise.io/po-intake#contact). Human contact is [x.com/naps000](https://x.com/naps000). The brand does not publish a personal name on the site. The contract carries the legal name of whoever you are paying.

## What's in this repository

The website source and brand files. The site is plain HTML, CSS and JS with no build step, served from `site/` on Vercel (production deploys from `main`).

| Path | What it is |
| --- | --- |
| `site/` | The website: firm home page, flagship PO intake page at `/po-intake`, `/about`, `/privacy`, use-case and industry pages, the PO intake demo at `/demo` and five more demos under `/demo/` (see `site/demo/README.md`), the demo API routes in `site/api/`, `llms.txt`, `sitemap.xml`, `.well-known/splise.json`, `site.webmanifest`, `vercel.json`. |
| `site/assets/` | Favicon, app icon, logo files, social image and the demo screenshot. |
| `scripts/` | `build_seo.py` and `pages_data.py` generate the use-case and industry pages, `llms*.txt`, the sitemap and the services JSON. Edit `pages_data.py`, run `python3 scripts/build_seo.py`, commit the output. |
| `brand/` | Brand guidelines (`BRAND.md`), design tokens, logo files, the guidelines deck source, and `social-preview.png` (1280×640, for the GitHub repo social image). |

Preview locally: `cd site && python3 -m http.server 4173`, then open http://127.0.0.1:4173/ (extensionless URLs like `/use-cases/po-entry` need the `.html` suffix locally; Vercel serves them clean). The `/demo` read needs the demo API, which is configured on the live site.

Pricing, the guarantee and the system list appear in several places (the homepage, `/po-intake`, FAQ, JSON-LD, `scripts/pages_data.py`, this README). Change them together. Don't invent clients, logos, statistics or certifications. Label sample documents "Sample, not a client job."
