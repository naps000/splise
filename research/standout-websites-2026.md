# Standout B2B websites, late 2026: what Splise needs so a scan closes the deal

> Written 2026-11-28. This extends `website-direction-2026.md` and does not repeat its anti-slop rules, three.js concepts, stack or agentic-SEO notes. Brand values come from `brand/BRAND.md`.
>
> **Scope:** the coordinator narrowed it to (1) the best modern website craft of 2025–2026, especially for premium B2B services and ops/fintech software, and (2) what Splise's site needs so that a buyer who only scans it is already close to yes. AI chat widgets and AI gimmicks are out unless they clearly convert. None did.
>
> **Labels:** **[unverified]** means I could not confirm the claim at its primary source. **[my read]** is my own judgement. Visual notes on reference sites come from my knowledge of those sites, because the fetch tool returns text only. Treat layout and type remarks as **[my read]** unless a quote is given.

---

## TL;DR

1. **The website is the sales call now.**
   - Gartner, Mar 2026: 67% of B2B buyers prefer a rep-free experience (61% in 2025).
   - 6sense 2025: first contact happens 61% of the way into the journey, and the winner is on the day-one shortlist 95% of the time.
   - So the page has to answer what, for whom, how much, what if it fails and what next before anyone talks to Splise.
2. **Write the H2s so they make the whole pitch.**
   - NN/g's "layer-cake" scan (eyes land on headings and skip the body) is the most effective way people scan.
   - Someone who reads only the H1, the H2s and the bold lead-ins should come away with the full offer, the price shape, the control promise and the next step.
3. **Above the fold, put five things:**
   - the outcome in the buyer's own nouns ("emailed POs → draft sales orders in your ERP");
   - the control promise ("a person approves each one");
   - the ERPs supported;
   - a price or "fixed-price pilot" anchor;
   - one CTA.
   - Let the top edge of the demo show below them. NN/g: 57% of viewing time is above the fold and 74% in the first two screens.
4. **The live demo is the proof, and it doubles as the logo bar you don't have.**
   - No direct competitor I checked has one. Comena, Choco OrderAgent, Conexiom and Rossum's homepage all send you to "Book a demo".
   - An ungated, in-page PO → draft sales order demo is Splise's clearest point of difference.
5. **Demo shape** (from Navattic's 2026 data on 40k demos):
   - 3 sample flows the buyer picks from (multi-flow: 57% completion vs 35%);
   - 5–7 steps per flow, 25–30 words per step;
   - under 90 seconds, ungated;
   - one CTA at the end.
   - Show an exception honestly in at least one flow.
6. **Publish the price.**
   - 62% of B2B SaaS hides pricing (Wynter, Apr 2026), and none of the order-automation competitors I checked shows one.
   - A fixed pilot price and a monthly running price on the homepage is a trust signal an anonymous vendor can afford, and competitors can't easily copy it.
7. **Reverse the risk with something you can measure, not a slogan.**
   - Free "PO sample test": they send 20 real POs and get draft orders plus an accuracy report.
   - Then a fixed-fee pilot with an acceptance threshold agreed upfront.
   - Then month-to-month, and they own their rules and configuration.
   - Pure outcome pricing is rare (about 3.8% of AI agent companies) and creates disputes over measurement. A hybrid of fixed fee plus acceptance criterion is credible.
8. **Trust for a faceless vendor comes from verifiable specifics, not faces.**
   - Legal entity and registration number, contract terms, DPA and sub-processor list, where data lives.
   - What Splise can and can't touch in the ERP (drafts only).
   - A dated, anonymized case ledger with how each figure was measured.
   - A response-time promise.
9. **One CTA, everywhere: "Start with 20 of your own orders."**
   - It goes to a 3–4 field form that posts without JS.
   - The confirmation page offers an instant 20-minute booking, because booking on the confirmation step closes the form-to-meeting gap best (Chili Piper/Storylane).
   - No second competing CTA. "See it work" is just an anchor to the demo.
10. **Craft bar for 2026:**
    - Product UI rebuilt in HTML as the illustration (Attio, Plain, Granola, Cursor).
    - Static numbers, not animated counters. Rossum's counters read "0%" to non-JS fetchers.
    - Skip kinetic type, saturated retro colour, video heroes, carousels and chat bubbles.
    - Keep LCP ≤ 2.0 s, INP ≤ 100 ms on demo interactions and CLS ≤ 0.05.
    - WCAG 2.2 AA, with a keyboard-complete demo and a "read this demo as text" fallback.

---

## 1. What a scanning buyer must see, section by section

### 1.1 Why scanning has to close

- **Buyers decide before contact.**
  - 6sense 2025 Buyer Experience Report: first contact comes at 61% of the journey (down from 69%), and 79% of buyers initiate it.
  - The day-one shortlist includes the winner 95% of the time. In 2026 the pre-contact favourite wins 82% of the time.
  - The page's job is to get Splise onto the shortlist and into first place without a meeting.
- **They want to buy without a rep but still check fit with a human.**
  - Gartner, Jun 2025: 61% prefer rep-free. Gartner, Mar 2026: 67%. May 2026: 70% prefer a fully digital buying experience.
  - Buyers still want seller input on contextual fit, and 69% saw inconsistencies between a vendor's website and its sellers.
  - So the website must hold the real answers, and the call is for fit only.
- **Every CMO in Wynter's 2025 research visits the vendor site before deciding.** They look for "does it solve my problem" and "is it different from the others on my list".
- **Attention is front-loaded.**
  - NN/g 2018: 57% of viewing time is above the fold and 74% in the first two screens (2160px).
  - Later NN/g work: 81% within the first three screens.
  - The page can be long, but the first three screens must carry the whole decision.
- **How people scan.**
  - NN/g names four patterns: F, spotted, layer-cake and commitment.
  - Layer-cake (headings, plus the odd dip into body text) is "by far the most effective". It only works when headings are descriptive and stand out visually.
  - Design for it: headings as claims, a bold lead-in on each paragraph, numbers in `tabular-nums`.

### 1.2 The "scan test" for every screen

At any scroll stop, the buyer should be able to answer one of these within about 5 seconds **[my read]**:

| Screen | Question the scanner has | What must be visible |
|---|---|---|
| 1 (above fold) | What is it, is it for me, can I control it, what next? | H1 as outcome; a subline naming ICP + ERPs; control promise; price/pilot anchor; one CTA; top of demo peeking |
| 2 | Does it actually work on orders like mine? | Demo with three sample tabs, one of them messy and one an exception |
| 3 | What changes for my team on Monday? | Before/after of the order desk's day, in minutes and steps, labelled "example" |
| 4 | What does it cost? | Pilot price, running price, what's included, what isn't |
| 5 | What if it goes wrong? | Exception handling, drafts-only ERP access, audit log, rollback, data handling |
| 6 | Has this worked for anyone? | Anonymized case ledger with method and date for every number |
| 7 | Who are these people? | Legal entity, terms, DPA, security page, response time, how a pilot is staffed |
| 8 | My specific worry | Objection FAQ in `<details>`, headed by the buyer's own question |
| 9 | OK, how do I start? | The same single CTA, a 3–4 field form, what happens in the next 48 hours |

### 1.3 Above the fold, concretely

- **H1 (outcome, buyer nouns, 2–3 lines at desktop display size):**
  - "Purchase orders from email, entered as draft sales orders. Your team approves each one." (Example copy. The brand tagline can sit in the meta title or the footer instead.)
- **Subline (1 sentence):**
  - Name the customer and the systems: "For distributors on Exact, AFAS, SAP Business One, Business Central and NetSuite."
  - Replace this with the real supported list. Naming tools is the brand's substitute for icons.
- **Three facts as a quiet inline row, not icon cards:**
  - "Drafts only: nothing posts without approval"
  - "Fixed-price pilot: €[set]"
  - "Live in [set] weeks"
- **One primary button and one text anchor.**
  - Button: "Start with 20 of your own orders". Anchor: "See one order go through ↓".
  - Cursor, Attio and Tines each show 2–3 equal CTAs in the hero. That suits self-serve SaaS. A service needs one **[my read]**.
- **Demo peek.**
  - The demo's top border, tab labels and the first email line sit at about 85–95% of viewport height, at 1440×900 and at 390×844.
  - It pulls the scroll without a "scroll down" cue.
- **Not above the fold:**
  - logo bar or "Trusted by leading companies" line (Comena's version shows the empty claim with no logos behind it);
  - funding or announcement banners;
  - video;
  - stat counters.

### 1.4 Patterns that help the scanner (seen on 2026 sites)

- **Self-segmentation in one question.**
  - Ramp's homepage asks "what do you want to spend less time on" (receipts, approvals, bills…), then shows "Get my recommendations".
  - Splise version: "How do orders reach you?" with the options PDF attached, typed in the email body, Excel, or WhatsApp/photo. The answer selects the matching demo sample.
  - It works without JS: the answers are anchor links to `#demo-pdf` and so on.
- **Named-number pairs instead of adjectives.**
  - Plain's homepage gives each customer a metric pair, e.g. Vercel "50% faster issue resolution, 38% more threads per support engineer".
  - Splise's anonymized version: "Building-materials wholesaler, 3 branches: 1,900 email orders/month → 82% drafted without edits (measured over 6 weeks, Mar 2026)". Example format only, not a real figure.
- **Numbered steps only where order matters.**
  - Fin numbers 22 homepage sections (01–22), which is too long for a service page.
  - Use numbers only for the pilot timeline (week 1–4) **[my read]**.
- **Plain-language rules.**
  - Conexiom's "Playbook" stores what the system learned per customer as plain-English rules that teams can read, edit and lock.
  - Showing one such rule answers "how does it decide?" faster than any explainer.

---

## 2. Proof and trust without logos

### 2.1 Proof ranked by strength for an anonymous agency **[my read]**

1. **The buyer's own data: the PO sample test.**
   - "Send 20 real POs (redact prices if you like). In [5] working days you get the draft orders and a line-by-line accuracy report."
   - This is the offline form of "try it with your own document". It is stronger than any live upload widget, because the result is on *their* orders with *their* catalogue.
   - Document-AI products gate own-document upload behind sign-up: Reducto Studio, and Extend's demo (samples public, own files after login). A service can make it a deliverable instead.
2. **The live demo on sample data**, including a visible exception. See §3.
3. **An anonymized case ledger.** A real table with these columns:
   - sector, size, systems, monthly order volume, what was automated;
   - result, measured how, over what period, date.
   - Every number needs a method and a date ("measured before they are claimed", BRAND.md voice).
4. **Published method.**
   - The week-by-week pilot plan, the acceptance criterion and the exit points.
   - Modern Treasury does this for software: one lifecycle in four steps (onboard → accounts → move money → operate).
5. **Specificity as credibility.**
   - Increase.com's homepage carries almost no social proof. Its trust comes from naming every payment rail and linking docs and API reference.
   - Splise equivalent: name the ERPs, the document types (PDF, Excel, email body, scans), the fields extracted, the median turnaround of a draft, and what Splise cannot do.
6. **Vendor-reported industry figures, labelled as such.** For example, Choco says a 40-line order takes about 8 minutes by hand and under 30 seconds with its agent. Useful as context only if attributed, never as Splise's own claim.

### 2.2 Trust kit for a faceless vendor

Anonymity reads as "who's liable?" Answer that directly:

- **Who you contract with:**
  - legal entity, registration number, VAT ID and registered address in the footer and on the contact page;
  - governing law;
  - signed MSA and DPA templates downloadable as PDF.
- **What Splise touches:**
  - a plain diagram: inbox (read) → Splise → ERP (create draft sales order only; read catalogue, customers and prices);
  - "no access to posted orders, invoices or payments";
  - this belongs in the hero facts row and again in §5 of the page.
- **Data:**
  - where it is processed and stored;
  - the sub-processor list, including model providers;
  - retention ("source emails deleted after [n] days");
  - "your data is not used to train models". Only if contractually true.
- **Humans without faces:**
  - roles, not names: "Each pilot has one engagement lead and one engineer. You get their direct email on day one."
  - a response-time promise ("reply within one working day") on the contact section.
- **Ownership and exit:**
  - "Rules, prompts and integration config are yours. If you leave, we hand them over with documentation."
  - This answers the "what if this small agency disappears?" objection.
- **Liveness:**
  - a dated log of anonymized pilots, or method notes ("Nov 2026: pilot 4, plumbing wholesaler, AFAS").
  - Cursor and Attio show changelogs and recent highlights on the homepage. For an agency, a dated work log does the same job **[my read]**.
- **References under NDA:** "After the first call we can introduce you to a past pilot client." Publish this only when it's true.

### 2.3 Risk reversal and pricing

- **Pricing transparency wins in this niche because nobody does it.**
  - Comena (pricing on a separate page, not the homepage), Choco, Conexiom, Endeavor and Rossum show no price on the homepage.
  - Buyer surveys:
    - 45% of tech buyers name pricing transparency as the top change they want (TrustRadius, Jan 2025);
    - 74% want "clear, detailed pricing upfront" (Mixology via DesignRush, secondary source) **[unverified at primary]**;
    - 62% of B2B SaaS still hides it (Wynter, Apr 2026).
- **Productized-service reference: Designjoy.**
  - One plan, price on the homepage ($4,995/mo), "Pause or cancel anytime".
  - A 15-minute intro call, and an FAQ that lists what it does *not* do (3D, video, complex print).
  - Steal the format. Avoid its contradiction: the pricing block says "Not loving it after a week? Get 75% back, no questions asked", while the FAQ says no refunds after the first week. Guarantee wording must match the terms.
- **What to publish for Splise (structure; the numbers are Splise's call):**
  - **PO sample test:** free (or €[set], credited to the pilot). 20 POs, [5] working days, accuracy report.
  - **Pilot:** fixed €[set], [4] weeks, one order channel, one ERP. Acceptance criterion agreed in week 1, e.g. "≥ [x]% of order lines drafted with no edit, on the agreed sample".
    - If it isn't met: "you don't pay the second half", or "we keep working at no cost until it is". Choose one and put it in the contract.
  - **Running:** €[set]/month, including up to [n] orders, then €[set] per 100. Cancel with 30 days' notice.
  - **Not included:** ERP licence changes, EDI, new customer onboarding in the ERP, and so on.
  - Context: one competitor listing shows OrderSync at "$1,000/month plus per-order fees" **[unverified]**.
- **Why hybrid, not pure outcome pricing:**
  - A 2026 study of 80 AI agent companies found 95% use hybrid pricing and 3.8% outcome-based.
  - Commentators warn that outcome deals need a defined completion event, quality gate and measurement window, and that vendors bake risk premiums into them.
  - A fixed fee plus an acceptance criterion is easy to read and still shifts the risk to Splise.

### 2.4 Objection FAQ (headings as the buyer's own words)

Use native `<details>` so it works without JS and the answers stay in the HTML for crawlers:

- "Will this mess up our ERP?" → drafts only; access scope; how to turn it off.
- "What happens when it reads an order wrong?" → every draft is approved by a person; exceptions are flagged with a reason; an audit trail exists.
- "Our customers send chaos: photos, half-sentences, 'same as last week'." → point to demo sample 2.
- "Where does our data go?" → region, sub-processors, retention, no training.
- "How much of our IT team's time does it take?" → hours per week, given as a number.
- "What if you stop existing?" → ownership and handover.
- "What does it cost after the pilot?" → link to the pricing block.
- "Why should we trust a company without names on its site?" → answer head-on with §2.2. Dodging it is worse **[my read]**.

---

## 3. Demo patterns (kept from the original brief)

### 3.1 What the data says about embedded demos

All figures are vendor-measured on Navattic's own platform, 2026 report, more than 40,000 demos.

| Lever | Benchmark |
|---|---|
| Completion | Top 1%: 48% completion, 71% CTR, 2.2 min average time |
| Flow length | Most flows have 5–13 steps. Highest completion: **1–6 steps** |
| Words per step | 25–30. First step: 10–20 words (average 27) |
| Multi-flow (visitor picks a path) | **57% vs 35%** completion (+48%). Engagement and CTR similar |
| Device | Desktop 2.7 min, mobile 1.2 min. Keep mobile shorter. 52% of top demos have a mobile strategy (scaled view 37%, swipe 15%) |
| Gating | About 65–66% of top demos are ungated. Ungated: 58% engagement and 49% completion vs gated 52% and 42%. If gated, use one field |
| Placement | 80% of top demos are promoted above the fold or in the nav. CTR: nav/above fold 68%, bottom 59% (the report's own numbers are inconsistent for mid-page) |
| End CTA | Most common: "Try for free" (21%) and "Book a demo" (18%). Zenhub ends with "Keep exploring" / "Contact sales" |
| Context | 18% of about 5,000 B2B SaaS sites have an interactive demo, up 40% year on year (Navattic blog). HockeyStack reports 5.5% on-page conversion on demo pages vs 1.1% for site forms **[vendor data]** |

### 3.2 Who does what (and the gap Splise can take)

- **Cursor:**
  - The interactive product simulation sits directly under the hero: a desktop app plus CLI with agent tasks and a localhost preview.
  - It is labelled in the markup as an "interactive demo for sighted users". That's honest, but it means screen-reader users get nothing equivalent.
  - Steal: the demo as screen 2. Do better: a full text alternative.
- **Attio:**
  - Every homepage section has a real UI fragment (table with ICP scores, deal board, workflow builder, Ask-Attio panel). The hero pairs the product with a chat answering a pipeline question.
  - Steal: one real fragment per section, no abstract illustrations.
- **Granola:**
  - A mock note turns raw jottings into structured sections with owners. A second mock shows a pre-meeting brief.
  - Steal: raw → structured as *the* visual. That is exactly email → sales order.
- **Plain:**
  - UI fragments carry real-looking IDs and states (thread "T-2088", "Working…"), and an example customer question sits next to the agent.
  - Steal: IDs, states and timestamps make a fragment feel operational.
- **Modern Treasury:**
  - A before/after artifact: "bank portals and CSV uploads replaced by an automated payment order", plus a code panel with a real request and its `201` response.
  - Steal: show the request and response, i.e. the draft order the ERP receives.
- **Document-AI tools:**
  - **Reducto Studio:** demo pipelines with no account; own PDFs after sign-up; schema extraction that updates live; side-by-side config comparison.
  - **Extend:** a public demo with samples; own files after login. The homepage interactivity is benchmark toggles; bounding-box citations and confidence scores are described, not shown.
  - **Mindee:** "Upload an invoice", with a "Polygons" add-on to highlight values. Whether sign-up is needed is **[unverified]**.
  - **Affinda:** "upload an invoice and watch as Affinda instantly predicts the data fields" **[unverified whether gated]**.
  - **LlamaParse:** citations and provenance with page coordinates per value; a playground UI exists. Whether clicking a value highlights its source is **[unverified]**.
  - **Google Document AI:** a drag-and-drop try-it in its docs **[not re-checked; redirect only]**.
- **Order-entry competitors:**
  - **Choco OrderAgent:**
    - describes a "side by side" review interface, "Autopilot" for verified orders with exceptions flagged, per-customer choice of what is automated, and correcting early outputs until accuracy reaches 97%;
    - all in text, no visual.
  - **Conexiom:** "Without Relay / With Relay" comparison, Playbook rules, "30-day average implementation, no ERP changes".
  - **Comena:** problem cards, testimonials with % savings ("80 % laufen dunkel durch"), "Demo buchen". No demo, and no pricing on the homepage.
  - **The gap:** nobody in this niche lets a distributor *watch their kind of order become a draft and see what happens when it's wrong*.

### 3.3 Patterns that convert, applied to PO → draft sales order

1. **Sample tabs = multi-flow.** Three samples the buyer picks from:
   - (a) clean PDF PO from a known customer;
   - (b) messy email body ("same as last week + 2 pallets of the grey ones, deliver Thursday");
   - (c) exception (unknown SKU, a price that differs from the price list, or a delivery date the branch can't meet).
   - Link the Ramp-style "How do orders reach you?" question to these tabs.
2. **Side-by-side with linked highlighting.**
   - Left: the source (email header and body, plus the rendered attachment). Right: the draft sales order as ERP-style fields and lines, in JetBrains Mono.
   - Hover *or focus* on a field (customer, delivery date, line 3 quantity) and the source span highlights, with one cobalt seam line connecting them. This is the brand's single seam per layout.
   - Clicking a source span does the reverse.
3. **Step-through, not autoplay.**
   - 5–7 steps per sample, each a short caption of 25 words or fewer: read the email → identify customer → match lines to SKUs → apply customer rules → check price and stock → draft → approval.
   - "Next" is the main control. Autoplay is allowed only with a visible pause button and never under reduced motion (WCAG 2.2.2).
4. **Show how it decides, in plain words.**
   - Each matched line carries a reason: "Matched to SKU 20417 — same description on this customer's last 6 orders", or "Rule: Customer 1043 writes 'pallet' = 40 bags".
   - Conexiom-style rules, shown as text, not as confidence percentages **[my read: percentages invite argument; reasons invite trust]**.
5. **Exceptions shown honestly.**
   - In sample (c) the draft stops at a Flag line (`#9A6412` plus the word "Needs review") with the exact reason and the suggested fix.
   - The visitor plays the planner: pick the suggested SKU or edit, then "Approve draft".
   - The control promise in the H1 becomes something the visitor does.
6. **A before/after timer, labelled honestly.**
   - A quiet line, not a countdown: "This sample: 23 lines. Typed by hand: about [x] min (Splise measurement on pilot data, or a cited industry figure). Draft ready: [y] s."
   - Never invent the manual figure. If there's no own measurement yet, attribute it ("Choco reports ~8 min for a 40-line order").
7. **The output artifact.**
   - The last step shows what the ERP receives: "Draft sales order SO-D-10482 created. Status: Draft. Waiting for approval by: Order desk."
   - Optionally add a collapsible "what we send" JSON or XML view (Modern Treasury's request/response idea). That serves the IT stakeholder.
8. **How to end it: one CTA, tied to what the visitor just did.**
   - "That was our sample. Want to see your orders? Send us 20 — we'll return them as drafts with an accuracy report." The button is the site CTA.
   - Secondary: "Try another sample" (keeps them exploring, as Zenhub does).
   - Don't put a form inside the demo. It stays ungated.

### 3.4 Duration, order and first screen

- **Duration:** under 60 s per sample on desktop, under 40 s on mobile. All three samples in under 2.5 min. That sits within Navattic's top-1% average of 2.2 min, and mobile users spend half as long.
- **Show first:**
  - Lead with the *result*, not the first step: the finished draft beside the source, with the step controls below. "Read how it got here: step 1 of 6".
  - This also means the no-JS / server-rendered state is the complete, useful after state.
  - Navattic finds 72% of top demos open with an intro modal. For an in-page demo, a modal is friction **[my read]**. The 10–20-word caption at the top does that job.
- **Default tab:** sample (b), messy email, because it's the one that feels like their inbox **[my read]**. Or whichever sample the self-segmentation answer picked.
- **Mobile:** stack as two tabs, "Email" and "Draft order". Tapping a field flips to the source with the span highlighted. Don't scale a desktop layout down.

### 3.5 What not to build for v1

- **A live public "upload your PO" box:**
  - real customer PII lands on a marketing page;
  - it needs a backend, an abuse budget and a model bill;
  - a wrong result on a stranger's catalogue-less PO is anti-proof.
  - The emailed PO sample test gives the same "your own document" payoff with context (their catalogue) and a person in the loop **[my read]**.
- **A chat assistant on the page.** Even Fin, which sells AI support, has no on-site chat demo on its homepage, only a "Start voice demo" link. Out of scope per coordinator.
- **An ROI calculator for v1.** Ramp keeps its savings calculator off the homepage (nav and footer only). One honest line in the demo ("this sample: x min by hand → y s") is enough.
  - A later version could have a 3-input estimator (orders/month, lines/order, minutes/line) that outputs hours/month *with the formula shown*. Optional.

---

## 4. Reference sites (2025–2026) and what to steal

The galleries couldn't be read from this session: land-book.com returned 403, saaspo.com 429, and recent.design (formerly godly.website) didn't resolve on this network. Browse them by hand (filters: Land-book "SaaS / Agency", SaaSpo "AI / Fintech", Awwwards "Business & Corporate").

**Award context:**
- Awwwards 2025 annual winners:
  - Site of the Year: Lando Norris (OFF+BRAND, attributed from listing badges);
  - Developer: Messenger;
  - E-commerce: Scout Motors;
  - Agency: Immersive Garden;
  - Studio: Malvah.
  - These are useful for motion craft and wrong for Splise's tone.
- Webby 2026, Financial Services & Banking: Cash App Brand Guidelines.
- Webby 2026, Business Blog/Website: Antigravity (agency DEPT®).

Stripe, Linear, Mercury, Oxide and the AI-services comparables are already in `website-direction-2026.md` §3.3. The list below is new.

| # | Site | Why it stands out | Steal for Splise |
|---|---|---|---|
| 1 | **increase.com** (bank infrastructure) | Almost document-plain. Proof is specificity: every rail named (ACH, wires, RTP, FedNow…) plus "documentation" and "API reference" as top-level CTAs. No logo wall | The register of a technical spec. Name ERPs, document types, fields, limits. A "How it connects" page that reads like documentation |
| 2 | **plain.com** (B2B support) | UI fragments with IDs and states ("T-2088", "Working…"). Per-customer metric pairs. Migration proof ("99% of tickets moved, completed in 2 days") | The metric-pair format for anonymized cases. Order IDs, timestamps and statuses in demo fragments. A "switching takes X days" fact |
| 3 | **moderntreasury.com** (payments ops) | One lifecycle in 4 steps with a real request/`201` response. Before/after artifact (portals and CSVs → payment order) | The pilot as a 4-step lifecycle. Show the actual draft order payload for the IT reader |
| 4 | **attio.com** (CRM) | Each section is carried by a real product fragment (tables, board, workflow, Q&A). Strict, quiet type **[my read]** | One rebuilt fragment per section: the order desk inbox, the draft order, the exception queue, the audit log |
| 5 | **cursor.com** (devtools) | Interactive product simulation as screen 2, directly under a short hero | Demo placement. Plus the accessible text alternative Cursor lacks |
| 6 | **granola.ai** (notes) | Calm, warm craft. One CTA repeated ("Download for free"). Raw → structured mock as the hero idea. Proof as one specific number (4.96/5 from 14,764 ratings) | Single-CTA discipline. Raw → structured as the visual. One specific number beats a wall of adjectives |
| 7 | **ramp.com** (spend) | Email field plus CTA in the hero. A one-question self-segmentation ("what do you want to spend less time on?") → recommendations. Concrete scale claim ("~1% of US corporate payments") | "How do orders reach you?" → selects the demo sample. One scale fact once Splise has one |
| 8 | **designjoy.co** (productized design service) | Price on the homepage, one plan, pause/cancel, 15-min call, FAQ with exclusions | Productized-service anatomy: price, inclusions, exclusions, cancellation. Keep the guarantee wording identical in the pricing block and the FAQ |
| 9 | **conexiom.com** (order automation, direct comparable) | "Playbook": rules in plain English that teams read, edit, lock. "Without / With" comparison. "30-day average implementation, no ERP changes" | Show learned rules in the demo. One implementation-time fact plus "no ERP changes" near the top |
| 10 | **choco.com / OrderAgent** (food distribution, direct comparable) | Staged autonomy: choose which customers and order types run on autopilot. Corrections improve the system until accuracy reaches 97%. But no visual at all | The staged-autonomy story ("start with your 10 cleanest customers"). Beat them by *showing* it |
| 11 | **comena.ai** (DACH order processing, direct comparable) | Strong buyer-language problem cards ("Qualifizierte Mitarbeiter verschwenden Zeit mit Eintippen") and testimonials with %. But "Bewährt bei führenden Unternehmen" shows no logos, there's no demo, and there's no homepage price | Write problems in the order desk's words. Avoid empty trust lines. Take the demo and price gap |
| 12 | **reducto.ai / resend.com** (devtools) | Both returned an agent-oriented Markdown index to my fetcher instead of the HTML: "Setup for agents", MCP, OpenAPI and llms.txt links. Content negotiation in practice | Serve a Markdown version of each page (`Accept: text/markdown` or `.md` route) with the offer, the pricing and the pilot terms. Cheap; see §5 |

**What to steal, by dimension:**
- **Layout:** Increase/Attio (spec-like, fragment per section).
- **Typography scale:** Granola/Attio. A large display H1 against a small, quiet UI type step. With Schibsted Grotesk: display 56–72px at weight 600 with −2% tracking, body 17–18px, UI fragments 13–14px mono **[my read]**.
- **Motion moment:** Cursor (the demo *is* the motion).
- **Demo:** Granola raw → structured, plus Modern Treasury's output payload.
- **Commercial anatomy:** Designjoy.

---

## 5. Design craft trends: worth using / skip

### Worth using (2025–2026)

- **Product UI rebuilt in HTML as the illustration** (Attio, Plain, Granola, Cursor, Modern Treasury).
  - It's crisp at every DPI, translatable, indexable, accessible and themeable.
  - For Splise: email client fragment, ERP draft form, exception queue, audit log.
- **Headline-as-argument:** sentence case, descriptive H2s that survive a layer-cake scan, bold lead-ins. This is the cheapest conversion lever there is.
- **Self-segmentation entry** (Ramp): one question that routes to the relevant proof.
- **Published, productized pricing for services** (Designjoy). It stands out *because* B2B still hides prices.
- **Plain-language "how it decides"** (Conexiom Playbook): rules as readable text.
- **Static numbers in the HTML.**
  - Rossum's homepage stat counters came through as "0% average time saved, 0% median customer ROI" to a non-JS fetcher. Animated counters tell crawlers, AI answer engines and reduced-motion users that the result is zero.
  - Render the final number. Animate, if at all, only after it's already present.
- **Agent-readable pages (content negotiation).**
  - Cloudflare shipped "Markdown for Agents" (Feb 2026, edge HTML→Markdown, about 80% fewer tokens).
  - Vercel documents `Accept: text/markdown` → Markdown with `Vary: Accept`, plus `<link rel="alternate" type="text/markdown">`.
  - Claude Code and Cursor fetchers request Markdown (Checkly, Feb 2026).
  - Reducto and Resend already serve it. For a static site this is a build-time `.md` per page. This goes beyond the llms.txt note in the earlier doc, and the conversion effect is **[unverified]**.
- **A dated work log or changelog** as a liveness signal (Cursor and Attio show changelogs on the homepage). For an anonymous agency it answers "are they real and active?" **[my read]**.
- **Dark mode** that respects `prefers-color-scheme`. Midnight is already a brand ground, so it's nearly free.

### Skip

- **Kinetic or oversized retro typography, saturated colour, retrofuturism.** These lead the 2026 vendor trend lists (Figma, Webflow, Hostinger, Elementor) and are wrong for "calm operator".
- **Logo bars and "Trusted by…" without logos** (Comena). Leave the space empty rather than make an unbacked claim.
- **Testimonial carousels.** Comena's carousel repeats the same quotes and hides most of them. Use a static ledger.
- **Video heroes and 2-minute product films** (Tines: "Your workspace", 2:23). Scanners don't press play, and they hurt LCP.
- **Three equal hero CTAs** (Cursor, Attio, Tines). That suits self-serve SaaS, not a service.
- **Decorative abstract illustrations** (Tines' "cosmic-clipboard", "portal-orb" SVGs) in place of product truth.
- **Chat widgets, "Ask our AI" bubbles, AI-written personalization.** Out of scope, and no evidence in this niche that they convert.
- **Very long numbered homepages** (Fin's 22 sections). For a single offer, 9 sections is plenty.

---

## 6. Perf and a11y bar (2026)

### 6.1 Performance targets

| Metric | Google "good" (p75) | Splise target | Notes |
|---|---|---|---|
| LCP | ≤ 2.5 s | **≤ 2.0 s** mobile 4G mid-range | LCP element = the H1 text. Fonts preloaded with size-adjusted fallback (see earlier doc) |
| INP | ≤ 200 ms | **≤ 100 ms** on every demo interaction | Handlers under 50 ms. Do highlight work in `requestAnimationFrame`. Yield long work with `scheduler.yield()` where supported, otherwise fall back to `setTimeout` |
| CLS | ≤ 0.1 | **≤ 0.05** | Reserve the demo's full height in CSS before JS boots. No late banners |
| JS | — | Demo island **≤ 30 KB gz**; page total ≤ 90 KB gz (earlier doc) | Vanilla JS or a web component is enough. No framework runtime needed for the demo |

- **The thresholds didn't change in 2026.** web.dev still lists 2.5 s / 200 ms / 0.1. Blog claims of a "2.0 s LCP threshold" conflict with Google's docs.
- **LCP and INP are now measurable in every major browser.** They became Baseline when Safari 26.2 shipped (12 Dec 2025).
  - CrUX is still Chrome-only, so use `web-vitals` RUM for Safari/iOS buyers.
  - CLS is still Chromium-only.
  - Chrome reports LCP with presentation time; Firefox and Safari report paint time. Expect a few ms of difference.
- **Demo rendering:**
  - Server-render the finished state (source + draft + reasons) as real HTML. JS only adds stepping and linked highlighting.
  - With JS off, the demo is a readable worked example. That also covers non-JS AI crawlers (earlier doc §5).

### 6.2 Accessibility (WCAG 2.2 AA), with the demo in mind

- **Legal context:**
  - The European Accessibility Act has been enforceable since 28 Jun 2025.
  - It's framed around consumer-facing products and services. Purely B2B sites are likely out of scope, and microenterprises (<10 staff, ≤ €2M) are exempt from the services rules **[unverified for B2B; sources disagree on reach]**.
  - Build to WCAG 2.2 AA anyway: procurement teams ask, and it's the brand's "quality floor".
- **Criteria that bite on this page:**
  - **2.5.8 Target size (min) 24×24 px.** Line-item fields in the draft order and the sample tabs are small. Pad them (44 px on touch).
  - **2.4.11 Focus not obscured.** A sticky header must not cover focused demo fields. Use `scroll-padding-top`.
  - **2.2.2 Pause, stop, hide.** No auto-advancing demo without a pause control, and none under `prefers-reduced-motion`.
  - **1.4.1 Use of colour / 1.4.11 Non-text contrast 3:1.** Highlight states and Approve/Flag must carry a word and an outline or underline, not just a cobalt tint.
    - Brand note: Cobalt on Ice is 4.1:1. That's fine for a 2 px+ outline or underline at 3:1, but not for small text.
  - **2.5.7 Dragging.** If anything is draggable (e.g. a future upload), give a button alternative.
  - **1.4.10 Reflow at 320 px.** No horizontal scroll inside the draft-order table. Stack fields.
- **Keyboard flow for the demo** (APG patterns):
  1. A skip link before the demo: "Skip the demo".
  2. Sample selector = **APG Tabs** with manual activation (arrow keys move, Enter/Space activates, Home/End). One tab stop into the tablist.
  3. Inside the panel, in Tab order:
     - step controls ("Previous", "Next: match lines to SKUs");
     - the draft-order fields as a list of focusable buttons. Focusing one highlights its source span. `aria-describedby` points to the source span's text ("From the email, line 3: '40 zakken Knauf MP75'") and to the reason ("Matched: same as last 6 orders").
  4. Exception step: the suggested fix is a radio group, then the "Approve draft" button. After approval, move focus to the result heading.
  5. A polite live region announces step changes ("Step 4 of 6: customer rule applied").
     - Don't announce every hover.
     - Never trap focus. Escape does nothing special.
  6. **"Read this demo as text"**: a `<details>` with the full transcript of each sample (source → each step → result). This is the equivalent Cursor's "for sighted users" demo lacks, and it doubles as crawler text.
- **Reduced motion:** steps swap instantly. The seam line between field and source is drawn without a transition. The timer shows final values.
- **Forms:**
  - Visible labels, `autocomplete` (`name`, `email`, `organization`), errors in text tied with `aria-describedby`.
  - Works fully without JS (server-side validation, re-render with errors).
  - No CAPTCHA puzzle (3.3.8). Use a honeypot field plus a server-side rate limit.

---

## 7. Specific recommendations for Splise's prototype

### 7.1 Homepage outline: the H2s alone make the pitch

The copy is an example. Bracketed values are for Splise to set.

0. **Hero (H1):**
   - H1: "Purchase orders from email, entered as draft sales orders. Your team approves each one."
   - Sub: "For distributors on [Exact Online, AFAS, SAP Business One, Business Central]. We build it, run it and hand you the keys."
   - Facts row: "Drafts only: nothing posts without approval · Fixed-price pilot €[x] · Live in [4] weeks".
   - Button: **Start with 20 of your own orders**. Anchor: "See one order go through ↓".
   - Demo top edge visible.
1. **"See one order go through"**
   - The demo (§7.2), with "How do orders reach you?" as its tab labels.
2. **"What your order desk stops doing"**
   - Before/after of one planner's morning as two short columns of steps with minutes, labelled "Example".
   - No icons. Rebuild the inbox-vs-draft-queue fragments.
3. **"What it costs"**
   - Three rows (sample test / pilot / running), inclusions and exclusions, cancellation terms.
   - Prices in `tabular-nums`. A plain table, not a 3-tier card set.
4. **"How the first four weeks run"**
   - Week 1: access and baseline; acceptance criterion signed.
   - Week 2: first drafts on live mail, shadow mode.
   - Week 3: approvals on the order desk; rules tuned.
   - Week 4: acceptance check, then go / no-go.
   - State the exit point: "If we miss the criterion, [term]".
5. **"When it isn't sure, a person decides"**
   - Exception types with real examples: unknown SKU, price deviation, date conflict, new customer.
   - Access-scope diagram (one cobalt seam where Splise joins inbox to ERP).
   - Audit log fragment. Data handling in four lines with a link to /security.
6. **"Results, measured"**
   - Case ledger table (anonymized; method and date per row).
   - Until real pilots exist, show the PO sample test method and say plainly: "First published results: [month]". No invented rows.
7. **"Who you're working with"**
   - Entity, registration, jurisdiction, contract and DPA downloads, roles per pilot, reply-time promise, ownership and exit.
   - The dated work log.
8. **"Questions before you sign"**
   - `<details>` FAQ from §2.4.
9. **"Start with 20 of your own orders"**
   - What happens next: "Within one working day we reply with a secure upload link. In [5] working days you get drafts and an accuracy report. Then a 20-minute call, if you want one."
   - Form: work email, company, ERP (select), orders per month (optional). Plain `POST` → `/thanks`.
   - `/thanks` shows the booking widget (Cal.com or similar) with a plain link fallback, plus the upload instructions.

Mobile: hero H1 at about 34–36px, 3–4 lines; the facts row wraps to three short lines; the CTA is full width; the demo tab labels must peek on a 390×844 first screen.

### 7.2 The demo spec

- **Samples (tabs):**
  1. "PDF attached": a clean, known customer, 12 lines, all matched.
  2. "Typed in the email": messy, references "same as last time", 2 lines resolved from order history, one unit conversion by rule.
  3. "Something's off": one unknown SKU with a suggested match, and one price 8% off the price list. Flagged; the visitor resolves it and approves.
  - All data is fictional and labelled "Example order. Fictional customer." (BRAND.md: examples are labelled).
- **Layout:** desktop is two columns (source | draft), with one cobalt seam line between the focused field and its source span. On mobile, the two columns become two tabs.
- **Steps (6), 25 words or fewer each:**
  1. Read: "Email from inkoop@… arrives 07:42."
  2. Customer: "Recognised from sender and PO header."
  3. Lines: "Each line matched to your catalogue."
  4. Rules: "Customer rule applied: 'pallet' = 40 bags."
  5. Checks: "Price list and delivery calendar checked."
  6. Draft: "Draft SO-D-10482 waits for approval."
  - Sample 3 inserts "Needs review" before step 6, and the visitor approves.
- **First paint:** the finished state of the default sample, then "Read how it got here, step 1 of 6".
- **Reasons on every line** in plain words. No % confidence.
- **The timer line:** shown only with a real measurement or a cited figure.
- **End:** "Want to see your orders? Send us 20." The button is the site CTA, plus "Try another sample".
- **Instrumentation** (cookieless):
  - demo viewed, sample chosen, step reached, exception resolved, end CTA clicked;
  - so the prototype can be tuned toward Navattic's top-1% numbers (48% completion, 71% CTR).
- **Build:**
  - server-rendered HTML;
  - one small web component for stepping and highlighting (≤ 30 KB gz);
  - data in a JSON file per sample, also published at `/demo/samples/*.json` for the IT reader;
  - a `<details>` text transcript.

### 7.3 Build order for the prototype

1. Static homepage with all copy and H2s. Pass the "headings only" scan test with three people outside the project.
2. The demo, server-rendered finished state, three samples, no JS.
3. Stepping and linked highlighting, keyboard flow and live region.
4. Pricing, pilot, trust and FAQ sections. `/security` and `/terms` stubs with entity details.
5. Form → `/thanks` with booking, working without JS.
6. Markdown alternates per page (`/index.md`, `<link rel="alternate" type="text/markdown">`) and JSON-LD (earlier doc).
7. Lighthouse CI and axe against the budgets in §6. Manual keyboard and VoiceOver pass on the demo.

### 7.4 Decisions Splise must make before launch

These can't be researched; they're business choices:

- pilot price;
- running price and order allowance;
- the acceptance criterion and what happens if it's missed;
- the supported ERP list;
- data region and sub-processors;
- whether the PO sample test is free;
- which legal entity is shown;
- the reply-time promise.

Each appears in at least two places on the page, so they must be consistent (Designjoy's refund mismatch is the warning).

---

## 8. Sources

All accessed 2026-11-28 unless noted.

**Buyer behaviour and scanning**
- Gartner, 61% prefer rep-free (Jun 2025): https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience
- Gartner, 67% prefer rep-free (Mar 2026): https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience
- Gartner, 69% use reps to validate AI-generated insights (May 2026): https://www.gartner.com/en/newsroom/press-releases/2026-05-20-gartner-survey-finds-sixty-nine-percent-of-b-two-b-buyers-turn-to-sales-reps-to-validate-ai-generated-insights
- 6sense 2025 B2B Buyer Experience Report: https://6sense.com/report/buyer-experience/ · Demand Gen Report summary: https://demandgenreport.com/industry-news/80-of-b2b-buyers-initiate-first-contact-once-theyre-70-through-their-buying-journey/48394
- NN/g, layer-cake scanning: https://www.nngroup.com/articles/layer-cake-pattern-scanning/
- NN/g, scrolling and attention (57% / 74%): https://www.nngroup.com/articles/scrolling-and-attention/
- NN/g, text scanning patterns: https://nngroup.com/articles/text-scanning-patterns-eyetracking/
- Wynter, "Why your website is the dealbreaker": https://wynter.com/post/why-your-website-is-the-dealbreaker · B2B SaaS pricing study: https://wynter.com/research/b2b-saas-pricing-study
- Pricing transparency (TrustRadius via eMarketer): https://www.emarketer.com/content/b2b-tech-buyers-crave-pricing-transparency · Mixology 74% (secondary): https://news.designrush.com/b2b-pricing-transparency

**Demos and forms**
- Navattic, State of the Interactive Product Demo 2026: https://navattic.com/report/state-of-the-interactive-product-demo-2026
- Navattic, best practices 2026: https://www.navattic.com/blog/best-practices-building-interactive-demos · adoption figures: https://navattic.com/blog/interactive-demos
- HockeyStack, do interactive demos work: https://hockeystack.com/lab-blog-posts/do-interactive-demos-work
- Factors.ai on demo form fields: https://www.factors.ai/labs/whats-the-right-number-of-demo-form-fields · Clearbit form tests: https://clearbit.com/blog/optimize-lead-form-conversions
- Storylane, "static forms kill pipeline": https://www.storylane.io/blog/static-forms-kill-pipeline · Chili Piper form benchmark: https://chilipiper.com/post/form-conversion-rate-benchmark-report
- Reducto Studio: https://reducto.ai/studio · https://docs.reducto.ai/playground · Reducto homepage (agent index): https://reducto.ai/
- Extend Launch HN (demo page, login for own files): https://hn.svelte.dev/item/45529628 · https://www.extend.ai/
- Mindee invoice OCR: https://www.mindee.com/lps/invoice-ocr · Affinda: https://affinda.com/invoice-extractor · LlamaIndex extraction: https://www.llamaindex.ai/services/ai-document-processing · Google Document AI try-it: https://docs.cloud.google.com/document-ai/docs/drag-and-drop

**Order-automation comparables**
- Comena: https://www.comena.ai/ · YC launch: https://www.ycombinator.com/launches/O3U-comena-ai-agents-that-automate-order-processing-for-distributors-and-manufacturers
- Choco OrderAgent: https://choco.com/us/stories/suppliers/choco-ai
- Conexiom: https://conexiom.com/
- Rossum: https://rossum.ai/
- Others named in search (not reviewed): Burnt, Ventura, Avent, Arzana, Seals AI, Stockline (YC pages), OrderSync pricing listing https://sourceforge.net/software/product/OrderSync/ **[unverified]**

**Reference sites**
- https://increase.com/ · https://www.plain.com/ · https://www.moderntreasury.com/ · https://attio.com/ · https://www.cursor.com/ · https://www.granola.ai/ · https://ramp.com/ · https://www.designjoy.co/ · https://resend.com/ · https://www.tines.com/ · https://fin.ai/ · https://www.metalab.com/
- Awwwards 2025 annual winners: https://www.awwwards.com/annual-awards/winners
- Webby 2026 winners, Financial Services & Banking: https://winners.webbyawards.com/winners/websites-and-mobile-sites/general-desktop-mobile-sites/financial-services-banking · Business Blog/Website: https://winners.webbyawards.com/winners/websites-and-mobile-sites/general-desktop-mobile-sites/business-blogwebsite
- 2026 trend roundups (vendor-authored, used for the "skip" list): https://www.figma.com/resource-library/web-design-trends/ · https://webflow.com/blog/web-design-trends-2026 · https://www.hostinger.com/my/tutorials/web-design-trends

**Pricing and risk**
- Stanford Digital Economy Lab, AI agents and consulting pricing (Aug 2026): https://digitaleconomy.stanford.edu/app/uploads/2026/08/AI_Agents_and_Consulting_Service_Pricing.pdf
- CIO Dive, agentic AI outcome pricing: https://www.ciodive.com/news/agentic-ai-outcome-pricing-models/829023/ · TechTarget, outcome pricing in practice: https://www.techtarget.com/it-strategy/news/366651390/Outcomes-based-AI-pricing-works-in-theory-but-in-practice

**Agent-readable pages**
- Cloudflare, Markdown for Agents (Feb 2026): https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents · https://www.blog.cloudflare.com/markdown-for-agents/
- Vercel, agent-friendly pages with content negotiation: https://vercel.com/blog/making-agent-friendly-pages-with-content-negotiation
- Checkly, state of content negotiation for agents (Feb 2026): https://www.checklyhq.com/blog/state-of-ai-agent-content-negotation/

**Performance and accessibility**
- web.dev, LCP and INP Baseline (17 Dec 2025): https://web.dev/blog/lcp-and-inp-are-now-baseline-newly-available
- web.dev, Core Web Vitals thresholds: https://web.dev/articles/defining-core-web-vitals-thresholds
- W3C APG Tabs pattern: https://www.w3.org/WAI/ARIA/apg/patterns/tabs/ · manual activation example: https://www.w3.org/WAI/ARIA/apg/patterns/tabs/examples/tabs-manual/
- WCAG 2.2 (2.5.8, 2.4.11, 2.2.2, 2.5.7, 3.3.8): https://www.w3.org/TR/WCAG22/
- EAA scope and exemptions: https://www.taylorwessing.com/en/interface/2025/accessibility/key-eu-accessibility-act-exemptions-and-the-challenges-they-pose · https://www.gtlaw.com/en/insights/2025/7/european-accessibility-act-compliance-what-businesses-in-the-eu-market-need-to-know · https://siteimprove.com/en/blog/the-european-accessibility-act-frequently-asked-questions/

### Unverified or caveats

- The Navattic, HockeyStack, Storylane, Chili Piper and RevenueHero figures are vendors measuring their own platforms. Navattic's report is partly inconsistent on mid-page CTR.
- Every competitor metric quoted (Choco 97% and 8 min → 30 s; Comena, Conexiom and Rossum case numbers) is vendor-reported, with no method given.
- WebFetch returns text, not rendering. Notes on visual layout, typography and motion for the reference sites are my reading from prior knowledge, not re-verified today. Cursor's demo may be partly video; the page text calls it "interactive".
- The Awwwards 2025 Site of the Year studio (OFF+BRAND) comes from listing badges. The winners page names only the sites.
- Galleries (land-book 403, saaspo 429, recent.design not resolvable from this session) couldn't be browsed. To fetch recent.design, allow it in the session's network settings.
- EAA applicability to purely B2B websites is unconfirmed.
- The conversion effect of agent-readable Markdown is unmeasured.
- The order-entry startups listed from YC search weren't reviewed, and their batch years are unverified.
