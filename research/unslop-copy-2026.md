# Unslop the Splise copy (Nov 2026)

Research on how editors and copywriters spot AI-written text in late 2026, then a line-by-line audit of `site/index.html` and the user-facing strings in `site/demo.js`, with rewrites.

Date: 2026-11-28.

## Why the founder is right, in one paragraph

The site has **zero em dashes, zero parentheses, zero semicolons and one colon** in about 1,200 visible words. It has 92 periods. The average sentence is 12 words (median 10), and 91% of sentences are 20 words or shorter. That is close to the 2026 fingerprint that Wikipedia's AI-signs guide now describes. Models built from mid-2026 on (GPT-6 is the example) write with "much more period and comma usage and shorter sentences around a strict 8–20 word limit". Since September 2026, newer models seem to be hard-coded to avoid em dashes, so "commas and periods are more likely now than even human text". Getting rid of em dashes doesn't make text sound human any more. What gives this copy away is its shape: two-beat aphorisms in the headlines, stacked fragments, a triplet in nearly every section, sections that end on a punchline, and the same safety promise ("a person approves") said about ten times. The facts underneath are good, and better than most competitors'. The demo's fake customer note ("Same as last time on the gloves. Call Dana with questions.") is the most human line on the site. The rest of the site should sound like that.

---

## TL;DR rules (14)

1. **No fragment stacks.** "One inbox. Thirty days. A number at the end." becomes one sentence with the facts in it. Use at most one deliberate fragment per page.
2. **No contrast formulas.** Drop "X, not Y", "not X, it's Y", "Y rather than X", "minus the…", "a faceless brand, not a faceless company". Say the positive fact once.
3. **No mirrored two-beat lines.** "Send us one PO. We'll send back the draft." / "Splise does the first five. Your team keeps the decision." / "decide what's valid… decide what's right." These symmetric pairs read as generated.
4. **Count by facts, not by rhythm.** Use two or four items when that's what's true. Allow one triplet per section at most. The page currently runs "one inbox, one PO format, one destination" three times.
5. **End sections on a fact or a next step, not a closer.** Cut "Nothing more." "Then you decide." "You can audit any order." "You don't maintain scripts." "Nothing is saved until a person says so."
6. **Name the thing.** Replace "the systems you already run", "your tools", "your system" and "the work you already do" with "your ERP's sales order import", "the CSV", "the item master", "the customer's part number", "orders@".
7. **Talk like the order desk.** Use PO, CSR, key in / keying, item master, customer part number, cross-reference, UOM, eaches/cases/boxes, ship-to, "chase the customer", "the ERP", "next truck to Reno".
8. **Say each promise properly twice, not as a slogan ten times.** "A person approves every order" should get one full explanation (how, where, what they see) and one mention in the pricing or trust section.
9. **Write from "we", with an opinion and a limit.** "We won't quote you an accuracy number before we've run your own POs" is good. Add one or two honest limits (for example what you don't handle well, or when the pilot isn't worth it) if they are true.
10. **Vary the rhythm on purpose.** Let some sentences run past 25 words with a "so" or "which" clause. Use contractions, the odd parenthesis and a plain question. Read it aloud. If every sentence lands on the same beat, rewrite one into a longer one.
11. **Headlines must be falsifiable and specific to you** (Harry Dry's tests: can I picture it, can I prove it wrong, could a competitor say it?). "Your order desk, minus the retyping" fits any order-automation vendor.
12. **Colons only for labels and lists. No colon reveals, no em dashes in short copy.** In this voice commas, parentheses and the occasional semicolon are fine.
13. **Avoid the 2026 word list unless the fact needs it:** quietly, seamless, effortless, leverage, unlock, streamline, elevate, robust, empower, transform, "nothing more", "speaks for itself", "clean", "lands", "owns". Don't swap in a synonym. Replace the word with the fact it stood for.
14. **Prefer a number or a name to an adjective.** "$1,500 to start, $1,500 if it works" beats "small on purpose". "12 cases of gloves you sell by the box" beats "the kind of problems your order desk sees every day".

---

## Tell checklist with examples

| Tell | What it looks like | Where it shows up on Splise | Fix |
|---|---|---|---|
| Stacked fragment triplet | "Fast. Simple. Done." Three verbless beats for fake punch (stop-slop "dramatic fragmentation", tropes.fyi "short punchy fragments", Corey Haines "fragment drumbeat") | "One inbox. Thirty days. A number at the end." | Merge into one sentence that carries the facts |
| Negative parallelism / contrast reveal | "It's not X, it's Y", "X, not Y", "Y rather than X", "not only… but also" (Wikipedia; Slop-Score gives it 25% of the score; tropes.fyi calls it the single most flagged tell) | "faceless brand, not a faceless company", "Run, not handed off", "by meaning, not by fixed positions", "rather than guess" | State Y. Keep a negation only when the absence is the selling point |
| "Minus the…" / "without the…" headline | Product = job minus pain. A stock SaaS hero formula | H1 and og:title "Your order desk, minus the retyping" | Say what happens to a PO, in a sentence |
| Aphoristic closer | A tidy, quotable line at the end of every block (humanizer "one-line closers") | "Nothing more." "Your team keeps the decision." "Then you decide." "You can audit any order." | End on a concrete fact or the CTA |
| Symmetric parallel headline | Two halves that mirror each other in grammar | "Send us one PO. We'll send back the draft." "Five steps. A person owns the fourth." | One sentence, one claim |
| Rule of three everywhere | Lists of three by reflex (Wikipedia "rule of three", humanizer "forced triads") | Hero verbs, hero facts, "emails, PDFs, sheets", "valid/right", three rule cards, "checks, fixes or asks" | Use the true count. Two or four is fine |
| Anaphora | Repeated openers: "One…, one…, one…", "What was…, what was…", "Your…. Your…." | Pilot scope, audit log, "How it works" subhead | Rewrite as one normal sentence |
| Colon reveal | "The best part: it learns." | "The pilot is small on purpose: one inbox…", catalog note "…is what decides…: item, unit…" | Normal sentence. Keep colons for labels |
| Abstract nouns for concrete things | "the decision", "the systems you already run", "your tools", "the work" | Hero, rules, footer slogan | Name it: ERP import, CSV, item master, UOM |
| Repeated promise | One reassurance restated in every section (tropes.fyi "one-point dilution") | "A person approves" or "approve" about 20 times in the HTML | Explain it properly once, mention it once more |
| False agency / cute verbs | Things that "land", "own", "keep the decision", "speak for themselves" (stop-slop) | "The draft lands", "A person owns the fourth", "the work speaks for itself" | Give the verb to a person, or use "goes", "is" |
| 2026 period-heavy cadence | No em dashes, few commas, 8–20 word sentences, one beat per sentence (Wikipedia, mid-2026 entry) | Whole page: median 10 words, 0 parens/semicolons | Mix lengths. Use a long sentence with a clause, a parenthesis, a question |
| Title-case / bold-first labels | Every tile opens with a bold two-word label (Wikipedia style, tropes.fyi "bold-first bullets") | Trust grid: "Least access", "Your data, deleted", "A real contract" | Plain sentence-case labels that say the fact, or no label |
| Hedges / telling not showing | "plainly", "exactly", "actually" (stop-slop adverbs) | "we tell you plainly", "exactly who is accountable", "actually entered" | Delete the adverb or show the thing |
| Stock 2026 vocabulary | quietly, seamless, leverage, unlock, streamline, robust, elevate, effortless (Wikipedia mid-2026 list; Tracy Sheen 2026; Corey Haines blacklist) | Mostly absent. Good. "clean" and "Nothing more" are the near-misses | Keep it that way |
| "Whether you're…" / false range | "Whether you're a startup or an enterprise…", "from X to Y" | Absent | Keep it that way |
| Pun slogan | Brand-name wordplay as tagline | "AI, spliced into the work you already do." | Drop it, or say what you do in plain words |
| Overclaim label | Calling prepared content "live" | "Live demo" on a demo that "runs in your browser with prepared results" | "Demo" or "Try it on two sample POs" |

**Note on curly quotes.** Wikipedia flags curly quotes in wikitext, but on a typeset website they are normal typography. Leave them.

**Note on detection.** Wikipedia warns that "detecting LLM texts on the basis of style alone is *not* as easy as it seems", and several sources say any single tell proves nothing. Readers judge density: several tells in one block. Plausible and Basecamp both use a "No X, just Y" line ("No cookies, just insights." / "No slides, no sales pitch. Just a real project…"). It works for them because the rest of the page is specific.

---

## What human B2B copy does

**1. It's specific enough to be wrong.** Harry Dry's three tests are: can you visualise it, can you falsify it, and could nobody else say it. "Our script is 54 times smaller than Google Analytics" (Plausible) passes all three. "Your order desk, minus the retyping" fails the third.

**2. It admits limits and edges.** Tuple's pricing page says "The Tuple app runs on macOS and Windows, and Linux is in alpha." It also says "To pair with Tuple, only one of the users in the session must be a paid user." Saying what doesn't work yet is the strongest trust signal there is, and AI copy almost never does it unprompted. Splise already has one good one ("We don't quote a number before we've seen your orders"). It needs one or two more, and only true ones.

**3. It has a point of view in first-person plural.** Plausible: "Google Analytics is overkill for most site owners." "We choose the subscription business model rather than surveillance capitalism." Tuple: "We're not in the business of making money from unhappy users." Basecamp: "Nothing fit. So we invented Basecamp, and have been improving it ever since." These are opinions a person would defend in a meeting.

**4. The rhythm is uneven.** Some lines run long with a "which" or "so". Some are four words. Paragraphs don't all end on a beat. Human copy also repeats the customer's own word instead of rotating synonyms (Corey Haines' "synonym cycling" cap).

**5. It uses the buyer's nouns.** Distribution ops people talk about:
- **POs** that come in to **orders@** as a **PDF**, an **Excel sheet**, a photo or a **fax** (one NetSuite forum poster keys about 200 faxed orders a day into NetSuite by hand)
- **keying in / re-keying** orders, **order entry**, **the order desk**, **CSRs** or **inside sales**
- **the ERP**, the **item master**, **customer part number** / **customer item cross-reference** (Infor, IFS and Deacom all store a customer part number with a **customer U/M**)
- **UOM**: cases vs boxes vs **eaches**, pack size, "bags vs pounds". PlasticsToday quotes the failure mode exactly: "The order posts fine, and the price is still wrong."
- **ship-to**, **requested date**, "ASAP", the **next truck/run** to a town
- **chasing the customer** / "calling Dana" for a missing date, **duplicates** when a buyer resends the same PO, **EDI customers** vs "everyone else"

**6. It shows a real situation instead of describing a category.** "Gloves ordered as 12 cases when you sell them by the box" is a situation. "The kind of problems your order desk sees every day" is a category. The demo already has the situations, so the page copy should borrow them.

**7. It sounds like a sharp colleague, not a brochure.** A good test: would an order-desk lead at a 120-person packaging distributor say this sentence out loud to another order-desk lead? "We run last month's POs through it and check every draft against what your team keyed in" passes. "Your team keeps the decision" doesn't.

**A note on competitor contrast.** The incumbents (Conexiom, Esker, Proton and similar) write in the generic register: "fulfillment-ready sales order", "unlock", "touchless". Plain, specific, slightly rough copy is how a small agency stands apart from them.

---

## Line-by-line audit

Facts kept unchanged: 30-day pilot; $3,000 pilot, half up front and half only if review time beats entry time; from $500/month; a person approves every order; CSV import or API; no model training; delete on request; week 3 goes live. `[NEED: …]` marks places where a real detail would help but I don't know it. Fill these in or cut them. Don't invent.

### Head / meta / schema

| # | Original | Tell(s) | Rewrite |
|---|---|---|---|
| M1 | meta description: "Splise turns the purchase orders your customers email you into draft sales orders, matched to your catalog and checked by a person. Live in 30 days, inside the systems you already run." | Trailing participle pile-on ("matched…, checked…"); fragment closer; abstract "systems you already run" | "Splise reads the POs your customers email in and builds draft sales orders against your item master. Someone on your order desk approves each one before it goes into your ERP. 30-day pilot, $3,000." |
| M2 | og:title "Splise: your order desk, minus the retyping" | "minus the" formula; brand-colon template | "Splise: emailed POs turned into draft sales orders for your desk to approve" |
| M3 | og:description "Emailed purchase orders become draft sales orders, matched to your catalog. A person approves every one. Live in 30 days." | Three stacked short sentences; same cadence as hero | "We read the PO PDFs your customers email and draft the sales order in your ERP's import format. Your desk checks each one against the original and approves it." |
| M4 | schema `slogan` "AI, spliced into the work you already do." | Pun slogan; abstract "the work" | Remove `slogan`, or "Order entry help for distributors." |
| M5 | schema Offer: "One inbox, one purchase order format, one destination system, measured against your current time per order." | Anaphoric triplet (3rd copy of it) | "Covers one inbox and one customer's PO layout going into one system. We time your current order entry first and compare." |
| M6 | schema FAQ answers | Duplicate the visible FAQ | Update them to match whatever FAQ text you ship, so Google doesn't show the old wording |

### Header / nav

| # | Original | Tell(s) | Rewrite |
|---|---|---|---|
| N1 | "Demo / How it works / Pilot and pricing / Questions / Send us a PO" | None. "Send us a PO" is good, specific CTA | Keep. Optional: "Pricing" instead of "Pilot and pricing" |

### Hero

| # | Original | Tell(s) | Rewrite |
|---|---|---|---|
| H1 | "Your order desk, minus the retyping." | "minus the…" formula; verbless fragment; aphorism; any competitor could say it | See Hero alternatives. Default: "We turn the POs your customers email in into draft sales orders." |
| H2 | "Splise reads the purchase orders your customers email you, matches every line to your catalog, and puts a draft sales order in front of your team." | Reflex verb triplet; "in front of your team" is vague | "Splise opens the PO attachment, finds the customer account and ship-to, and matches each line to your item master, including the customer's own part numbers and their units." |
| H3 | "A person checks it and approves." | Short beat; promise #1 of ~10 | "Then someone on your desk looks at the draft next to the PDF and approves it, and nothing goes into the ERP before that." |
| H4 | "Live in 30 days, inside the systems you already run." | Fragment closer; abstract noun | "The pilot takes 30 days and goes in through your ERP's CSV import or API, so the ERP itself doesn't change." |
| H5 | Buttons "Try the demo" / "Send us a PO" | None | Keep |
| H6 | Facts: "Works from your order inbox" / "Your ERP stays" / "A person approves every order" | Reflex trio of trust chips; "Your ERP stays" is a clipped slogan; promise #2 | Cut to two that carry facts: "Reads from orders@ (or whichever inbox POs go to)" · "Orders go in by CSV import or API, after your desk approves them" |
| H7 | Visual caption (two labels): "emails, PDFs, sheets" and "one clean order" | Triplet; "clean" is a 2026-list word; before/after transformation cliché | Left label "PDF, Excel or email body", right label "draft sales order, waiting for approval" |

### "The job today"

| # | Original | Tell(s) | Rewrite |
|---|---|---|---|
| T1 | Label "The job today" | Mild; fine as a label | "How orders get entered now" |
| T2 | "Every emailed PO gets opened, read and typed in again." | Verb triplet; "every" extreme; passive | "Right now someone opens each emailed PO and keys it into the ERP, line by line." |
| T3 | Steps 1–6 ("Open the email and the PDF" … "Decide what's unclear and approve") | Mostly good and concrete. Step 4 is slightly generic | Keep 1–3, 5, 6. Step 4: "Convert their units to yours (they order cases, you sell boxes or eaches)" |
| T4 | "Splise does the first five. Your team keeps the decision." | Symmetric two-beat antithesis; aphorism; "the decision" abstract | "Splise does steps 1 to 5. Step 6 stays with whoever runs your order desk now." |
| T5 | "The draft lands next to the original document, with anything unclear already flagged." | "lands" false agency; trailing clause | "The draft shows up next to the customer's PDF, and anything Splise wasn't sure about is already marked." |
| T6 | "Your order desk checks, fixes or asks the customer, then approves." | Verb triplet | "Your CSR fixes what needs fixing (or emails the buyer), then approves it." |
| T7 | "Nothing is saved until a person says so." | Aphoristic closer; promise #3 | Cut. T6 already says it |
| T8 | "See it on two sample orders" | None | Keep |

### Demo section (index.html)

| # | Original | Tell(s) | Rewrite |
|---|---|---|---|
| D1 | Label "Live demo" | Overclaim (it runs on prepared results) | "Demo" |
| D2 | "Two orders came in. Review them the way your team would." | Two-beat setup | "Two POs came in this morning. Work through them the way you would at the desk." |
| D3 | "The first one is clean. The second has the kind of problems your order desk sees every day. Pick an email to start." | Clean/problems contrast; "every day" generic category | "Harbor Street's is straightforward. Northgate's has gloves ordered by the case when you sell them by the box, lids that could be two different items, and "ASAP" where the date should be. Pick an email to start." |
| D4 | Pipeline "Receive / Read / Check / Review / Save" | Fine as UI | Keep |
| D5 | "Splise's draft will appear here, matched to your catalog." | Trailing participle | "Open an email and the draft sales order shows up here." |
| D6 | "The demo runs in your browser with prepared results. In a pilot, Splise reads your real documents." | Mild parallel pair | "The results here are canned. In a pilot it reads your actual POs." |
| D7 | "All companies, products and numbers in this demo are fictional." / "Pick an email to open its purchase order." / tabs / "View your catalog" / "Reset demo" / "orders@ inbox" | None | Keep |

### How it works

| # | Original | Tell(s) | Rewrite |
|---|---|---|---|
| W1 | "Five steps. A person owns the fourth." | Fragment + numeric teaser; "owns" false agency; promise #4 | "What happens to a PO between your inbox and your ERP" |
| W2 | "AI reads the documents. Your catalog and rules decide what's valid. Your team decides what's right." | Tricolon with anaphora; valid/right wordplay; aphorism | "The AI part is reading the PDF. Whether a line matches comes from your item master, your units and your customer part numbers, and whether the order goes in is up to your desk." |
| W3 | Step 1: "Splise watches the inbox or folder where POs arrive and keeps the original attachment." | Fine | Keep. Optional: "…keeps the original attachment with the order." |
| W4 | Step 2: "It pulls the PO number, dates, ship-to, items and quantities. Anything missing stays blank." | Mild punchy closer | "It pulls the PO number, dates, ship-to, items and quantities. If something isn't on the PO, the field is left empty for you to fill." |
| W5 | Step 3: "Every line is matched to your catalog, units and customer codes. Mismatches are flagged with the reason." | Passive; triplet | "Each line gets checked against your item master and any customer part numbers you've cross-referenced. If it doesn't fit, it tells you why, for example "ordered in CS, sold by BX"." |
| W6 | Step 4: "Draft and source side by side. Approve, correct, or send the customer a question." | Verbless fragment; verb triplet | "You see the draft next to the PDF. Approve it, fix a line, or send the buyer a question from your own mailbox." |
| W7 | Step 5: "The approved order goes into your system. The PO number is recorded so a resend never creates a duplicate." | "your system" vague; passive | "Approved orders go into your ERP by CSV import or API. We store the customer's PO number, so when they email the same PO twice you don't end up with two orders." |
| W8 | Card titles "Inside your tools / Measured from day one / Run, not handed off" | Symmetric trio; "X, not Y" | "It works through your ERP's import" / "We time it before and after" / "We maintain it after the pilot" |
| W9 | "Orders still land in your ERP, through its import or API. Your team keeps working where it works today." | "land"; tautological closer | "Orders go into your ERP through its import or API. Your desk keeps using the same screens it uses today." |
| W10 | "We time your real order entry before the pilot, then the review time after. You see both numbers." | Closer beat (mild) | "Before the pilot we time how long your team takes to key in a real order. After, we time how long review takes, and you get both numbers in writing." |
| W11 | "When a customer changes their PO layout, we adjust it. You don't maintain scripts." | Punchline closer | "Customers change their PO layouts without telling anyone. When that happens we fix it, and nobody on your side has to touch a template or a script." |

### Pilot and pricing

| # | Original | Tell(s) | Rewrite |
|---|---|---|---|
| P1 | "One inbox. Thirty days. A number at the end." | Fragment triplet (the founder's example) | "Try it for 30 days on one inbox, and at the end you'll know your time per order before and after." |
| P2 | "The pilot is small on purpose: one inbox, one PO format, one destination." | Colon reveal; anaphoric triplet (2nd copy) | "We keep the pilot narrow, with one inbox and one customer's PO layout going into one place (usually your ERP's sales order import)." |
| P3 | "If it doesn't save your team time, you'll know, and you won't have committed to anything else." | Mildly smooth; OK | "If it doesn't save your desk time, the numbers will show it and you can stop there." |
| P4 | Week labels "Watch and measure / Build on past orders / Live, with review / Results and decision" | Parallel "X and Y" headers | "Week 1: We time your team" / "Week 2: We test on last month's POs" / "Week 3: It goes live, you approve each order" / "Week 4: You get the numbers" |
| P5 | Week 1: "We watch your team enter real orders and time it. We map your catalog, units and customer codes." | Triplet; "map" jargon | "We sit with whoever keys in orders and time a normal batch. We also pull your item master, units and customer part numbers." |
| P6 | Week 2: "We run last month's processed POs through Splise and compare every draft with what your team actually entered." | "actually" adverb (minor) | "We run last month's POs through Splise and check every draft against what your team keyed in." |
| P7 | Week 3: "New orders get drafted as they arrive. Your team reviews and approves each one." | Promise #5; fine | "New POs get drafted as they come in, and your team approves each one before it goes in." |
| P8 | Week 4: "Time per order before and after, corrections, and the exceptions we saw. Then you decide." | Fragment list; "Then you decide." closer | "We show you time per order before and after, how many drafts needed a correction, and the odd orders we saw. You decide whether to keep going." |
| P9 | Pilot card: "One inbox, one PO format, one destination" | Triplet (3rd copy) | "One inbox and one PO layout, into one system" |
| P10 | "Tested on your past orders before going live" / "Before and after time per order, in writing" | Fine | Keep |
| P11 | "Run and improve" | Mildly generic "X and Y" product name | "Monthly service" (keep "Run and improve" if it's in contracts) |
| P12 | "Monitoring and fixes when a document format changes" / "New customer layouts added as they show up" / "Monthly report on volume, time and exceptions" | Fine, a bit list-y | "We fix it when a customer changes their PO" / "New customers' layouts added as they start sending" / "A monthly report: orders, time per order, what got flagged" |
| P13 | "Next process · quoted after the first one works" / "Delivery notes, invoices, customer follow-ups" | "customer follow-ups" vague | "Next process · quoted once order entry is working" / "Delivery notes, supplier invoices, chasing customers for missing info" `[NEED: confirm these are the real next offers]` |
| P14 | "If the pilot doesn't cut your time per order, you don't pay for the second half." | Good: specific and falsifiable | Keep, and add the numbers: "If the pilot doesn't cut your time per order, you don't pay the second $1,500." |
| P15 | "Half the pilot fee is due to start. The other half is due only if the measured review time beats your current entry time." | Fine | "$1,500 is due when we start. The other $1,500 is due only if the measured review time beats the entry time we clocked in week 1." |

### Data and trust

| # | Original | Tell(s) | Rewrite |
|---|---|---|---|
| R1 | Label "How we handle your data" | Fine | Keep |
| R2 | "Read access where we need it. Nothing more." | Fragment + "Nothing more." closer | "We need read access to one inbox and write access to draft orders or the import file, and that's all we ask for." |
| R3 | "A person approves" / "Nothing reaches your ERP or your customer without someone on your team approving it." | Promise #6; bold-first tile | Merge into R2 or cut. If kept: "Approval" / "No order goes into the ERP, and no email goes to a customer, until someone on your team approves it." |
| R4 | "Least access" / "Read access to one inbox or folder. Write access only to draft orders or the import file." | Security jargon label; parallel fragment pair | Fold into R2 (it is the same fact) |
| R5 | "No model training" / "We use AI providers whose terms exclude your data from training their models." | Fine | "Model training" / "We only use AI providers whose terms say they can't train on your data." `[NEED: name the providers if you can]` |
| R6 | "Your data, deleted" / "Pilot documents and extracted data are deleted on request when the pilot ends." | Comma slogan label; passive | "Deleting your data" / "When the pilot ends, ask and we delete the POs and everything we pulled out of them." |
| R7 | "Every decision logged" / "What was read, what was matched, who approved, and when. You can audit any order." | Anaphoric fragment list; closer | "Order history" / "For every order we log what Splise read off the PO, what it matched each line to, and who approved it and when, so you can trace any order back later." |
| R8 | "A real contract" / "Splise is a faceless brand, not a faceless company. Agreements are signed by a named legal entity." | "X, not Y" chiasmus; "faceless" twice | "Who you're contracting with" / "The brand is anonymous, but the contract is with a registered company and its name is on the agreement." |

### FAQ

| # | Original | Tell(s) | Rewrite |
|---|---|---|---|
| F1 | "What order desks ask us first." | Implies history a new agency may not have | "Questions order desks usually ask" |
| F2 | ERP answer: "…We confirm the exact path for your system before the pilot begins, and we tell you plainly if we can't." | "plainly" telling-not-showing adverb | "Anything that takes sales orders by file import or API. Most distribution ERPs have a CSV sales order import, and that's usually where a pilot starts. We check the import for your ERP before the pilot begins, and if we can't get orders in, we'll tell you then. `[NEED: list ERPs you've actually done, e.g. "So far: …"]`" |
| F3 | Layout answer: "Splise reads documents by meaning, not by fixed positions, so most new layouts work. When one doesn't, it's flagged for review instead of guessed, and we tune it as part of the monthly run." | "by meaning, not by fixed positions"; "instead of guessed"; vague "by meaning" | "There's no template per customer. It looks for the PO number, ship-to and item lines wherever they are on the page, so a new layout usually reads fine the first time. When one doesn't, the order gets flagged for your desk to check, and we fix it as part of the monthly service." |
| F4 | Accuracy answer | Best answer on the site. "actually" is minor | Keep. Change "actually entered" to "keyed in" |
| F5 | EDI answer: "No. EDI keeps doing its job. Splise handles the orders that arrive as emails, PDFs and spreadsheets, which EDI doesn't cover." | Short beat; triplet; fine overall | "No. Keep your EDI customers on EDI. Splise is for everyone else, the ones who email you a PDF or an Excel sheet." |
| F6 | Anonymous answer: "The brand is faceless so the work speaks for itself. When you sign, you sign with a named legal entity, and you'll know exactly who is accountable." | "speaks for itself" cliché; "exactly" | "We'd rather you judge us on your pilot numbers than on our LinkedIn profiles. The contract is with a named company, so you know who you're dealing with and who's on the hook." |
| F7 | Start answer: "One sample PO, a catalog export, and an hour with someone from the order desk. We'll come back with a fixed pilot scope and price." | Triplet, but true. Fine | "One sample PO, an export of your item master (a CSV is fine), and an hour with someone who keys in orders. We'll come back with a fixed pilot scope and price." |

### Contact and footer

| # | Original | Tell(s) | Rewrite |
|---|---|---|---|
| C1 | "Send us one PO. We'll send back the draft." | Mirrored two-beat (send/send) | "Email us a real PO and we'll send back the draft Splise makes from it." |
| C2 | "Remove anything sensitive if you like. We'll show you what Splise reads from it, what it would flag, and what the pilot would cost." | "what… what… what" anaphoric triplet | "Black out prices or names if you'd rather. You'll get the draft back with the flagged lines marked, plus a price for a pilot." |
| C3 | Form labels, "Emailed POs per day", "Anything we should know", "Send", "We reply within one business day." | None. Good | Keep |
| C4 | Footer "AI, spliced into the work you already do." | Pun slogan; abstract | "Order entry for distributors, done by AI and checked by your desk." Or drop it |

### demo.js strings

Most demo strings are already the best writing on the site: customer codes, "seen on 3 past orders", "2 in = 48 mm", "Call Dana with questions". Only these need changes.

| # | Original | Tell(s) | Rewrite |
|---|---|---|---|
| J1 | Issue why: "Splise leaves dates blank rather than guess." | "Y rather than X" | "Splise won't make up a date. Your next run to Reno is Monday, Dec 1." |
| J2 | Ask text: "What delivery date do you need for PO 7781? It says ASAP; our next run to Reno is Monday, Dec 1." | Semicolon is fine; slightly stiff | "What date do you need PO 7781 by? It says ASAP, and our next truck to Reno is Monday, Dec 1. Does that work?" |
| J3 | Chip "Needs you" | Cute | "Needs a decision" |
| J4 | Log: "N things need a person." | Cute; promise again | "N items need a decision." (matches the approve-button hint) |
| J5 | Held h3: "Held. A question for the customer is drafted." | Fragment + passive | "On hold. We drafted a question for Northgate." |
| J6 | Held body: "The order waits as a draft. When Northgate answers, the reply is matched to this PO and the open lines are filled in for you to approve." | Passive chain | "It stays a draft for now. When Dana replies, Splise matches the reply to PO 7781 and fills in the open lines, and you approve it then." |
| J7 | Duplicate log: "PO X is already saved as SO. Skipped. No duplicate order created." | Stacked fragments | "PO NGF-7781 is already on SO-10482, so this copy was skipped." |
| J8 | Saved-state reopen: "Held. Waiting for the customer's answer." | Fragment pair | "On hold until the customer answers. Reset the demo to try it again." |
| J9 | Catalog note: "Your catalog is what decides whether a line is valid: item, unit of measure and pack size." | Cleft "is what decides" + colon reveal | "Splise checks each PO line against this list, which means the item, the unit you sell it in and the pack size." |
| J10 | Email to Dana ("Thanks for PO 7781. Before we ship, a quick check:"), "Approve and save", "Hold and draft question", "Send this PO again", "Copy import file", "Not on the PO", "matched by email domain", "Their past 3 orders used the case item…", "Both 90 mm lids fit 16 oz cups. Northgate has bought neither before.", form messages | None. These sound like a real order desk | Keep |

### Page-level fixes, not tied to one line

1. **Approval promise.** "A person approves" or "approve" appears about 20 times in the HTML (including schema). Keep it in the hero subhead, in How it works step 4, and in the trust section. Cut the rest.
2. **Section pattern.** Every section is label, then a two-beat aphoristic H2, then three things. Break it. Make at least two H2s plain descriptive sentences, and give one section only a paragraph with no list.
3. **Rhythm.** After the rewrites, run the same check again. Aim for a median sentence length of about 14 to 16 words, at least a few sentences over 25 words, and some parentheses and commas.
4. **One honest limit.** Add one true sentence about what Splise is bad at or when it isn't worth it. Examples, if true: "If you get fewer than 10 emailed POs a day, the pilot probably won't pay for itself." or "Handwritten faxes are hit and miss." `[NEED: confirm]`
5. **One real person.** The site is anonymous, but the voice can still be someone's. "We've sat at order desks" (only if true) or a short line in the FAQ in first person plural.

---

## Hero alternatives

Each pair keeps the facts: 30-day pilot, $3,000, person approves every order, CSV import or API.

**A. Plain description**
- **H1:** We turn the POs your customers email in into draft sales orders.
- **Subhead:** Splise reads the PDF or spreadsheet, finds the account and ship-to, and matches each line to your item master, including the customer's own part numbers and units. Someone on your desk checks the draft against the original and approves it before anything goes into the ERP. The pilot runs 30 days on one inbox and costs $3,000.

**B. The job, said the way the desk says it**
- **H1:** Stop keying customer POs into the ERP by hand.
- **Subhead:** If your CSRs spend the morning opening attachments, looking up customer item codes and turning cases into boxes, Splise can do that part and hand them a draft to approve. It goes in through your ERP's CSV import or API, so nothing about the ERP changes. Try it for 30 days on one inbox for $3,000.

**C. Lead with a real situation from the demo**
- **H1:** Customer orders 12 cases of gloves you sell by the box. Splise catches it before it hits the ERP.
- **Subhead:** It reads the POs that come into your order inbox, builds the sales order, and marks anything off (wrong units, two items that could fit, "ASAP" where a date should be) so your desk can fix it or ask the customer. Every order still gets approved by a person. 30-day pilot on one inbox, $3,000.

Pick A if the founder wants calm and clear. Pick C if the page needs to stand apart from the incumbents; it is the only one a competitor couldn't paste onto their own site. B is the most direct, and starting with "Stop" is a common opener, so test it against A.

---

## Sources

**AI-writing tell lists and editor guides**
- Wikipedia, "Signs of AI writing" (WP:AISIGNS). See the vocabulary-by-era list (mid-2026: "leverage", "quietly", "steady", 8–20-word sentences, more periods and commas), negative parallelisms, rule of three, title case, curly quotes, the em dash entry (now "historical", 2022–Sept 2026) and the ineffective-indicators section: https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing
- Hardik Pandya, stop-slop (Claude skill: binary contrasts, negative listing, dramatic fragmentation, rhetorical setups, false agency, banned phrases): https://github.com/hardikpandya/stop-slop ; structures: https://raw.githubusercontent.com/hardikpandya/stop-slop/main/references/structures.md ; phrases: https://raw.githubusercontent.com/hardikpandya/stop-slop/main/references/phrases.md
- blader/humanizer (26 patterns derived from WP:AISIGNS, including one-line closers, forced triads, "serves as"): https://cdn.jsdelivr.net/gh/blader/humanizer@main/SKILL.md
- Ossama, tropes.fyi "AI Writing Tropes to Avoid" ("quietly" and magic adverbs, short punchy fragments, tricolon abuse, "Not X. Not Y. Just Z.", one-point dilution): https://gist.github.com/ossa-ma/f3baa9d25154c33095e22272c631f5a1
- Corey Haines, marketingskills "AI tells" for marketing copy (contrast reveal, negation list, colon reveal, fragment and triplet caps, em-dash rule for short copy, word blacklist, "would it work on a competitor's site" test): https://github.com/coreyhaines31/marketingskills/blob/main/skills/copywriting/references/ai-tells.md
- Sam Paech, Slop-Score (60% slop words, 25% not-X-but-Y, 15% slop trigrams): https://github.com/sam-paech/slop-score ; paper "Measuring AI 'Slop' in Text": https://arxiv.org/abs/2509.19163
- Other unslop and anti-slop skills, from search listings rather than full reads: https://github.com/theclaymethod/unslop , https://github.com/MohamedAbdallah-14/unslop , https://github.com/petergyang/no-ai-slop , https://github.com/gabelul/slopbuster , https://github.com/jalaalrd/anti-ai-slop-writing , https://github.com/jlwin/unslop_ai

**2026 copywriter and marketing write-ups**
- Adrian Tan, "Stop Blaming AI for Your Bad Content" (six B2B tells, Sept 17 2026): https://marketingsumo.co/blog/stop-blaming-ai-for-your-bad-content/
- Tracy Sheen, "AI words to avoid (2026 list)" (adds "quietly", "steady", "clearer", "core", "modern"; "Whether you're…"; "From X to Y"), updated Nov 2026: https://tracysheen.com/resources/ai-words-to-avoid
- Greg Beaubien, PRSA Strategies & Tactics, "Which Signs of AI Writing Disengage People Most?" (April 2026, reporting a Search Engine Land tic-counter analysis): https://www.prsa.org/article/which-signs-of-ai-writing-disengage-people-most-APRIL26 . Original, which returned 403 and was not read directly: https://searchengineland.com/ai-writing-tics-engagement-study-470051
- Marketing Week, "Marketers need to bin AI-speak before we all sound the same". It cites a Sept 2026 analysis finding AI-sounding posts got 21% less engagement. Returned 403; seen in search results only: https://marketingweek.com/marketers-bin-ai-speak
- I searched for Lenny's Newsletter, Every and Ahrefs posts on this topic and didn't find a specific one, so none are cited.

**What good copy does**
- Harry Dry's three copy rules (visualise it, falsify it, nobody else can say it), via Demand Curve: https://www.demandcurve.com/lessons/fundamental-rules-of-good-copy
- Plausible homepage ("Google Analytics is overkill for most site owners.", "Our script is 54 times smaller than Google Analytics."): https://plausible.io/
- Tuple pricing ("The Tuple app runs on macOS and Windows, and Linux is in alpha.", "We're not in the business of making money from unhappy users."): https://tuple.app/pricing
- Basecamp homepage ("Nothing fit. So we invented Basecamp, and have been improving it ever since."): https://basecamp.com/

**How distribution order desks talk**
- PlasticsToday on UOM and cross-reference errors ("The order posts fine, and the price is still wrong."): https://www.plasticstoday.com/automation/ai-order-automation-moves-beyond-basic-table-stakes
- Infor customer item cross-reference (customer item, customer U/M): https://docs.infor.com/ism/2026.x/en-us/ismolh/back_office_user_cl_servicemanagement/mhz1464154234308.html
- Deacom customer part cross references: https://help.deacom.com/Content/Topics/Inventory%20Warehousing/Inventory%20Field%20&%20Form%20Guides/Customer%20Part%20Cross%20References.htm
- NetSuite community thread on keying about 200 faxed orders a day: https://community.oracle.com/netsuite/english/discussion/comment/15271556
- Conexiom, on CSRs re-keying POs. This is incumbent marketing, cited as a contrast in register: https://conexiom.com/blog/the-real-cost-of-manual-order-entry-in-b2b-operations
