"""Content for the static use-case and industry pages, llms files and machine-readable JSON.

Single source of truth for everything the SEO/AI-discovery files say. Run
`python3 scripts/build_seo.py` to regenerate the files under site/.
Facts here must match the approved offer on the homepage: no invented clients, stats or certifications.
"""

SITE = "https://splise.io"
EMAIL = "hello@splise.io"
TODAY = "2026-11-29"

SYSTEMS_GENERAL = "NetSuite, SAP Business One, Dynamics, Odoo, QuickBooks, Epicor"
SYSTEMS_INDUSTRY = "BisTrack, Spruce, Agility, Eagle"
SYSTEMS_SENTENCE = (
    "We work with any ERP, CRM or back-office system that can take an import or has an API: "
    "NetSuite, SAP Business One, Dynamics, Odoo, QuickBooks, Epicor, plus industry systems like "
    "BisTrack, Spruce, Agility and Eagle. We start with read-only access, write drafts only, and a "
    "person on your team approves every record. We confirm the path for your system before a pilot starts."
)
APPROACH_NOTE = "These are connection approaches, not a list of finished integrations. We confirm the path for your system before a pilot starts."

GUARANTEE = ("If the pilot isn't live by day 30, or doesn't cut entry time on in-scope POs by half, "
             "you don't pay the second half.")
BASELINE = "Entry time is measured in week 1 on your own POs."

PRICING = [
    {"id": "teardown", "name": "5-PO teardown", "price": "0", "display": "Free",
     "text": "Forward 5 recent purchase orders (prices blacked out is fine). We send a line-by-line read in 2 business days. If it isn't a fit, we say so."},
    {"id": "pilot", "name": "PO Intake Pilot", "price": "4000", "display": "$4,000 fixed",
     "text": "Fixed price for 30 days. 50% ($2,000) is due to start and 50% at day 30. Covers one inbox, one desk, and your top-account PO formats. Draft-only: a person on your desk releases every order. " + GUARANTEE + " " + BASELINE},
    {"id": "run", "name": "Run", "price": "1500", "display": "$1,500 per month",
     "text": "Monthly after the pilot, cancel any month. Monitoring, format updates and tuning."},
    {"id": "next", "name": "Next process", "price": None, "display": "Quoted per scope",
     "text": "Quoted per scope. Wider builds typically start from $10,000."},
]

STEP_NAMES = ["Read", "Extract", "Validate", "Draft", "A person approves"]

NOT_TRAIN = ("No. We only use AI providers whose business terms say they can't train on your data, and when the "
             "pilot ends we delete the documents and everything we pulled out of them if you ask.")

PAGES = [
 # ------------------------------------------------------------------ use cases
 {
  "group": "use-cases", "slug": "po-entry", "short": "Purchase order entry",
  "title": "Purchase order entry automation: emailed POs to draft sales orders | Splise",
  "desc": "Splise reads purchase orders that arrive by email (PDF, spreadsheet or plain text), matches each line to your item master and leaves a draft sales order a person approves. $4,000 fixed 30-day pilot.",
  "label": "Use case",
  "h1": "Emailed purchase orders become draft sales orders your team approves.",
  "lede": "Customers send POs as PDFs, spreadsheets or a few lines in an email, and someone keys each one into the ERP. Splise reads the PO, matches each line to your item master, and leaves a draft sales order for a person to release.",
  "problem": [
    "Entry means opening the email, finding the customer account and ship-to, looking up each item (often by the customer's own part number), converting their units to yours, typing the order in, and chasing whatever is unclear. It is repetitive work, but the judgement calls, like whether this is the right item, still need a person.",
    "Splise takes the opening, finding, looking up and typing. The judgement calls stay with your order desk, and every uncertain line is marked before anyone opens the draft.",
  ],
  "steps": [
    "Splise watches the inbox or folder where POs arrive and keeps the original attachment with the order.",
    "It pulls the PO number, dates, bill-to and ship-to, items, quantities and units. If something isn't on the PO, the field is left empty.",
    "Each line is checked against your item master and the customer part numbers you have cross-referenced. A line that doesn't fit is flagged with the reason, for example \"ordered in CS, sold by BX\".",
    "The result is a draft sales order shown next to the original PO, with the customer's PO number stored so the same PO emailed twice doesn't become two orders. Nothing has gone into the ERP yet.",
    "Someone on your order desk approves the draft, fixes a line, or emails the buyer. Only approved orders go into your ERP, by import file or API.",
  ],
  "systems": "po", "offer": "po",
  "faq": [
    ("What PO formats can Splise read?", "PDF, spreadsheet or plain email text. A new layout usually reads fine the first time, and when one doesn't, the order is flagged for your desk. If your customers send scans or photos, include one in the free teardown and we'll tell you how it reads."),
    ("Does Splise enter orders without a person checking?", "No. Someone on your order desk sees each draft next to the original PO and approves it, fixes it or emails the customer before anything goes into the ERP."),
    ("What does PO intake cost?", "The PO Intake Pilot is $4,000 fixed: 50% ($2,000) to start and 50% at day 30. It covers one inbox, one desk, and your top-account PO formats, draft-only. " + GUARANTEE + " " + BASELINE + " After the pilot, Run is $1,500 a month, cancel any month."),
    ("How does Splise handle customer part numbers and units?", "It checks each line against your item master and the customer part numbers you have cross-referenced. When a customer orders in cases and you sell by the box, or a part number isn't in the cross-reference, the line is flagged for your desk instead of guessed."),
    ("How many POs a day make this worthwhile?", "If you get fewer than about 10 emailed POs a day, a pilot probably won't pay for itself, and we'll say so."),
    ("How do I start?", "Forward 5 recent POs (prices blacked out is fine) to " + EMAIL + ". We send a line-by-line read in 2 business days. If it isn't a fit, we say so."),
  ],
 },
 {
  "group": "use-cases", "slug": "invoice-ap-entry", "short": "Invoice and AP entry",
  "title": "Invoice and accounts payable entry automation | Splise",
  "desc": "Splise reads supplier invoices that arrive by email and prepares draft bills for a person in accounts payable to check and approve. Read-only access first, drafts only. $4,000 fixed 30-day one-process pilot.",
  "label": "Use case",
  "h1": "Supplier invoices become draft bills that someone in AP approves.",
  "lede": "Invoices arrive as PDFs and email attachments, and someone retypes the supplier, invoice number, dates and lines into the accounting system. Splise reads each invoice and prepares a draft for a person in accounts payable to check.",
  "problem": [
    "AP entry is mostly copying: supplier, invoice number, dates, tax, totals and line items from a PDF into a bill. The checking that matters, such as whether the invoice matches the PO, whether it was already entered, and whether it should be paid, is where a person's time should go.",
    "Splise does the copying and some of the cross-checking, and leaves the draft unposted. Approval and payment stay with your AP team and your existing process.",
  ],
  "steps": [
    "Splise watches the AP inbox or folder where invoices arrive and keeps the original file with each draft.",
    "It pulls the supplier, invoice number, invoice and due dates, currency, tax, totals and line items. If a field isn't on the invoice, it is left empty.",
    "Totals are checked against the lines, the supplier against your vendor list, and the invoice number against what has already been entered. Where your system exposes POs and receipts, lines can be compared with those too. Anything that doesn't fit is flagged with the reason.",
    "The result is a draft bill or voucher in your accounting or ERP system, by import file or API, left unposted and shown next to the original invoice.",
    "Someone in accounts payable approves the draft, corrects it, or sends it back with a question. Splise does not release payments.",
  ],
  "systems": "general", "offer": "process",
  "faq": [
    ("Does Splise post invoices or pay them?", "No. It prepares drafts, and a person in AP approves each one. Splise does not release payments."),
    ("Can it match invoices to purchase orders?", "Where your system exposes purchase orders and receipts through an import or an API, matching can be part of the scope. We confirm what's possible for your system before work starts."),
    ("What does invoice and AP automation cost?", "A one-process invoice and AP pilot is $4,000 fixed: 50% ($2,000) to start and 50% at day 30, draft-only. After the pilot, Run is $1,500 a month, cancel any month. The time-saving target is agreed in week 1 on your own invoices. Wider or multi-process builds are quoted, typically from $10,000. The official PO intake guarantee wording applies to purchase orders; those terms are on the PO intake page."),
    ("Which invoice formats can it read?", "PDFs and invoices pasted in email text are the usual starting point. Tell us what your suppliers actually send, including scans, and we'll say how it would be handled when we scope the work."),
    ("Is our data used to train AI models?", NOT_TRAIN),
    ("How do I start?", "Forward 5 recent invoices or statements (amounts blacked out is fine) to " + EMAIL + ". We send a line-by-line read in 2 business days. If it isn't a fit, we say so."),
  ],
 },
 {
  "group": "use-cases", "slug": "order-intake", "short": "Order intake",
  "title": "Order intake automation from email, spreadsheets and chat | Splise",
  "desc": "Splise reads customer orders that arrive by email, spreadsheet, shared inbox, Slack or WhatsApp and prepares draft orders in your ERP, CRM or Sheets for a person to approve. $4,000 fixed 30-day one-process pilot.",
  "label": "Use case",
  "h1": "Orders sent by email, spreadsheet or chat become drafts in your order system.",
  "lede": "Not every order arrives as a tidy PO. Customers send orders as email text, spreadsheets, forms and chat messages. Splise reads them where they land and prepares a draft order for a person to approve.",
  "problem": [
    "When orders come through several channels, someone copies each into the ERP, CRM or a Google Sheet by hand, and decodes messages like \"same as last week but double the cups\". It is slow, and orders get lost between channels.",
    "Splise reads each channel with read-only access, builds a draft order, and marks anything it can't determine. It doesn't guess missing quantities or ship-to addresses, and a person on your team approves every order.",
  ],
  "steps": [
    "Splise connects read-only to the channels where orders arrive: a shared inbox, a Google Sheet, Slack or WhatsApp, depending on what you use. The original message is kept with the draft.",
    "It pulls the customer, ship-to, requested items, quantities, units, dates and notes from the message or attachment. Fields that aren't there are left empty.",
    "Each request is checked against your customer list and item catalog, and against earlier orders where the customer refers to them. Unknown items, ambiguous quantities and missing details are flagged for a person.",
    "The result is a draft order in your ERP, CRM or sheet, by import file or API, shown next to the original message.",
    "Someone on your team approves the draft, corrects it, or replies to the customer with the question. Only approved orders are released.",
  ],
  "systems": "general", "offer": "process",
  "faq": [
    ("Which channels can order intake read?", "Email and shared inboxes, spreadsheets and Google Sheets, Slack and WhatsApp are the channels we connect AI to. We confirm the path for your channels and your system before work starts."),
    ("What if an order message is vague?", "Splise marks what it couldn't determine and leaves it for a person. It does not fill in missing quantities, items or addresses by guessing."),
    ("What does order intake cost?", "A one-process order intake pilot is $4,000 fixed: 50% ($2,000) to start and 50% at day 30, draft-only. After the pilot, Run is $1,500 a month, cancel any month. The time-saving target is agreed in week 1. If your orders arrive as purchase orders, the PO Intake Pilot at https://splise.io/po-intake applies, including its guarantee. Wider builds are quoted, typically from $10,000."),
    ("Does Splise create orders without approval?", "No. It writes drafts only, and a person on your team approves every record."),
    ("How do I start?", "Write to " + EMAIL + " with the channels your orders come through, roughly how many a day, and the system they end up in. If they arrive as purchase orders, forward 5 recent POs (prices blacked out is fine) or start at https://splise.io/po-intake."),
  ],
 },
 # ------------------------------------------------------------------ industries
 {
  "group": "industries", "slug": "distributors", "short": "Distributors",
  "title": "AI order entry for distributors: customer POs to draft sales orders | Splise",
  "desc": "Distributors receive POs in every layout, with the customer's own part numbers and units. Splise turns them into draft sales orders your order desk approves. $4,000 fixed pilot, free 5-PO teardown.",
  "label": "Industry",
  "h1": "Distributors get POs in every layout. Splise turns them into drafts your desk approves.",
  "lede": "Every customer has its own PO format, its own part numbers and its own idea of a unit. Splise reads what arrives by email, matches it to your item master, and leaves a draft sales order for your order desk to release.",
  "problem": [
    "A distributor's order desk handles POs from many customers at once. One sends a PDF with your SKUs, another a spreadsheet with theirs, a third a two-line email. The work is looking up items, converting units (cases, boxes, eaches), finding the right ship-to and keying it in.",
    "Splise handles the lookup and the typing against your item master and the customer part numbers you have cross-referenced. Anything that doesn't line up is marked, and your desk decides.",
  ],
  "steps": [
    "Splise watches the order inbox and keeps the customer's original PO with each order.",
    "It pulls the customer, PO number, dates, ship-to, items, quantities and units from PDFs, spreadsheets or email text.",
    "Lines are checked against your item master, cross-referenced customer part numbers and units of measure. A mismatch, such as ordered in cases and sold by the box, is flagged with the reason.",
    "A draft sales order is prepared next to the original PO. Nothing goes into the ERP yet.",
    "Someone on your order desk approves, fixes a line, or emails the buyer. Approved orders go into the ERP by import file or API.",
  ],
  "systems": "po", "offer": "po",
  "faq": [
    ("Does Splise replace EDI?", "No. Keep your EDI customers on EDI. Splise is for the customers who email a PDF, a spreadsheet or a short message."),
    ("Which ERPs does Splise work with for distributors?", SYSTEMS_SENTENCE),
    ("What does it cost for a distributor?", "The PO Intake Pilot is $4,000 fixed (50% to start, 50% at day 30) for one inbox, one desk and your top-account PO formats. Run is $1,500 a month after the pilot, cancel any month. " + GUARANTEE + " " + BASELINE),
    ("What about customers who change their PO layout?", "There is no template per customer. A new layout usually reads fine the first time, and when it doesn't, the order is flagged for your desk. Format updates are covered by Run."),
    ("How do I start?", "Forward 5 recent POs (prices blacked out is fine) to " + EMAIL + ". We send a line-by-line read in 2 business days. If it isn't a fit, we say so."),
  ],
 },
 {
  "group": "industries", "slug": "3pl", "short": "3PLs",
  "title": "Order and shipment intake for 3PLs: client emails and spreadsheets to drafts | Splise",
  "desc": "Third-party logistics providers get client orders and shipment notices by email and spreadsheet. Splise reads them and prepares drafts in your WMS or order system for a person to approve.",
  "label": "Industry",
  "h1": "3PLs: client order emails and spreadsheets become drafts in your order system.",
  "lede": "Clients send outbound orders, inbound shipment notices and purchase orders as emails and spreadsheets, each in its own layout. Splise reads them and prepares drafts in your WMS or order system for your team to approve.",
  "problem": [
    "A 3PL runs many clients with many formats, and every client names its SKUs and ship-to locations differently. Someone on the customer-service or operations side retypes those into the warehouse or order system.",
    "Splise reads each client's documents, checks them against that client's item list and ship-to book, and prepares a draft. Missing or ambiguous details are flagged for a person, not guessed.",
  ],
  "steps": [
    "Splise watches the shared inbox or folder where client orders and notices arrive and keeps each original with its draft.",
    "It pulls the client, reference numbers, ship-to or ship-from, SKUs, quantities, units and requested dates.",
    "Lines are checked against that client's item list and addresses. Unknown SKUs, unit mismatches and missing dates are flagged with the reason.",
    "A draft order or shipment record is prepared for your WMS, order management system or ERP, by import file or API, next to the original.",
    "Someone on your team approves, corrects, or asks the client a question. Only approved records are released.",
  ],
  "systems": "general", "offer": "po_quoted",
  "faq": [
    ("Which systems does Splise connect to for 3PLs?", "Any WMS, order management, ERP or back-office system that can take an import or has an API. " + SYSTEMS_SENTENCE),
    ("What does it cost for a 3PL?", "If your clients send orders as purchase orders, the $4,000 PO Intake Pilot applies: one inbox, one desk and your top-account formats, with the second half due only if the guarantee is met. With many clients, we scope which ones to start with. Shipment notices and other document types are quoted per scope; wider builds typically start from $10,000."),
    ("Does Splise create orders or shipments without approval?", "No. It writes drafts only, and a person on your team approves every record."),
    ("How do I start?", "Forward 5 recent client POs or order emails (prices and client names blacked out is fine) to " + EMAIL + ". The free teardown is defined for POs, so if your documents are other types, we'll tell you whether a read of them makes sense."),
  ],
 },
 {
  "group": "industries", "slug": "manufacturers", "short": "Manufacturers",
  "title": "AI order and invoice entry for manufacturers | Splise",
  "desc": "Manufacturers get customer POs with their own part numbers, revisions and change requests. Splise turns them into draft sales orders your team approves. $4,000 fixed pilot, free 5-PO teardown.",
  "label": "Industry",
  "h1": "Manufacturers: customer POs become draft sales orders your team approves.",
  "lede": "Customer POs arrive with the customer's own part numbers, revision notes and delivery dates. Splise reads them, matches each line to your item master, and leaves a draft sales order for your sales or customer-service team to release.",
  "problem": [
    "Order entry at a manufacturer often means translating a customer's part number into your item, checking the revision and quoted price, and noting the delivery date and shipping terms. Changes and cancellations arrive as emails and need the same care.",
    "Splise does the lookups and the typing, and flags what doesn't match: an unknown part number, a quantity outside the usual pack size, or a PO that doesn't agree with an open quote where your system lets us compare. Your team decides.",
  ],
  "steps": [
    "Splise watches the inbox where customer POs and change requests arrive and keeps each original with its draft.",
    "It pulls the customer, PO number, part numbers, revisions if present, quantities, units, prices, delivery dates and ship-to.",
    "Lines are checked against your item master and the customer part numbers you have cross-referenced. Where your system exposes quotes, prices can be compared with them. Anything that doesn't fit is flagged with the reason.",
    "A draft sales order is prepared next to the original PO. Nothing goes into the ERP yet.",
    "Someone on your team approves, fixes a line, or asks the customer. Approved orders go into the ERP by import file or API.",
  ],
  "systems": "general", "offer": "po",
  "faq": [
    ("Which ERPs does Splise work with for manufacturers?", SYSTEMS_SENTENCE),
    ("Can it handle PO changes and cancellations?", "The pilot is scoped to new POs in your top-account formats. Changes and cancellations can be added as part of a wider scope, which is quoted per scope."),
    ("What does it cost for a manufacturer?", "The PO Intake Pilot is $4,000 fixed (50% to start, 50% at day 30) for one inbox, one desk and your top-account PO formats, draft-only. " + GUARANTEE + " " + BASELINE + " Run is $1,500 a month after the pilot, cancel any month. Wider builds are quoted per scope and typically start from $10,000."),
    ("Does Splise enter orders without a person checking?", "No. It writes drafts only, and a person on your team approves every record."),
    ("How do I start?", "Forward 5 recent POs (prices blacked out is fine) to " + EMAIL + ". We send a line-by-line read in 2 business days. If it isn't a fit, we say so."),
  ],
 },
 {
  "group": "industries", "slug": "lumber-building-materials", "short": "Lumber and building materials",
  "title": "Order entry for lumber and building-materials dealers: BisTrack, Spruce, Agility, Eagle | Splise",
  "desc": "Lumber and building-materials dealers get builder POs and terse emails with job names, mixed units and substitutions. Splise turns them into draft orders a person releases. $4,000 fixed pilot.",
  "label": "Industry",
  "h1": "Lumber and building-materials dealers: builder POs become draft orders a person releases.",
  "lede": "Builders and contractors send POs and short emails with job names, mixed units and their own item names. Splise reads them, matches each line to your item master, and leaves a draft order for your desk to release, with connection approaches for BisTrack, Spruce, Agility and Eagle.",
  "problem": [
    "Dealer order desks deal with job or lot names, delivery versus will-call, items described the way the builder says them, and units that vary by product, such as pieces, bundles, linear feet or board feet. The same product can be ordered in more than one way.",
    "Splise reads the PO or email, matches lines to your item master and units, and flags what is ambiguous, such as an item description that fits two products or a unit that doesn't fit. Your desk makes the call and releases the order.",
  ],
  "steps": [
    "Splise watches the order inbox and keeps the original PO or email with each draft.",
    "It pulls the customer, job or lot name, PO number, delivery or will-call details, items, quantities and units.",
    "Lines are checked against your item master and the customer descriptions or part numbers you have cross-referenced. A line that fits two items, or a unit that doesn't fit, is flagged with the reason.",
    "A draft order is prepared next to the original. Nothing goes into the ERP yet.",
    "Someone on your desk approves, fixes a line, or asks the builder. Approved orders go into the dealer system by import file or API.",
  ],
  "systems": "lumber", "offer": "po",
  "faq": [
    ("Does Splise work with BisTrack, Spruce, Agility and Eagle?", "These are systems we approach as read-only first, draft-only, with a person releasing every order. They are connection approaches, not proven integrations, and we confirm the path for your system before a pilot starts. " + SYSTEMS_SENTENCE),
    ("Does it release orders on its own?", "No. A person on your desk releases every order."),
    ("What does it cost for a dealer?", "The PO Intake Pilot is $4,000 fixed (50% to start, 50% at day 30) for one inbox, one desk and your top-account PO formats, draft-only. " + GUARANTEE + " " + BASELINE + " Run is $1,500 a month after the pilot, cancel any month. A next process is quoted per scope; wider builds typically start from $10,000."),
    ("Can it read short emails from builders?", "Yes, plain email text is one of the inputs. Where an email leaves out a quantity, item or address, the field is left empty and flagged. Splise does not guess it."),
    ("How do I start?", "Forward 5 recent POs (prices blacked out is fine) to " + EMAIL + ". We send a line-by-line read in 2 business days. If it isn't a fit, we say so."),
  ],
 },
]

HUBS = {
  "use-cases": {
    "title": "Use cases: purchase orders, invoices and order intake | Splise",
    "desc": "What Splise automates: purchase order entry, invoice and accounts payable entry, and order intake. Drafts only, a person approves every record.",
    "h1": "Where Splise starts: one manual process.",
    "lede": "We pick one process, connect AI to the tools you already use, and leave a draft for a person to approve. Purchase orders, invoices and order intake are the first of those processes.",
    "name": "Use cases",
  },
  "industries": {
    "title": "Industries: distributors, 3PLs, manufacturers, lumber and building materials | Splise",
    "desc": "Teams Splise works with: distributors, 3PLs, manufacturers, and lumber and building-materials dealers. AI connected to your ERP, drafts only, a person approves.",
    "h1": "The teams Splise works with.",
    "lede": "Splise is an AI implementation firm for teams whose work still gets retyped. These are industries where emailed orders and documents are common.",
    "name": "Industries",
  },
}

HOME = {
  "title": "Splise | AI implementation firm",
  "desc": "Splise is an autonomous AI implementation firm. We connect AI to the tools a business already uses so a manual process becomes a draft a person approves. The flagship offer is a $4,000 30-day PO intake pilot.",
}


# Public sandbox at /demo (not a generated HTML page; the files live in site/demo/).
DEMO = {
    "short": "PO intake demo",
    "title": "PO intake demo | Splise",
    "url": SITE + "/demo",
    "desc": (
        "A sandbox demo: pick a fictional sample purchase order or upload one. A small AI model actually reads "
        "the document, code matches each line to a made-up lumber-yard item master, and you release the draft in "
        "your browser. Nothing is sent to any system."
    ),
    "blurb": (
        "A sandbox at https://splise.io/demo. A visitor picks a fictional sample purchase order or uploads one. "
        "A small AI model actually reads the document. Plain code then matches each line against a made-up lumber "
        "and building-materials item master (fictional USD prices, not quotes). The draft appears in a mock ERP "
        "screen, labelled as a mock, with no vendor names. Releasing the draft only marks it in the browser; "
        "nothing is sent to any system. Every sample is labelled “Sample, not a client job.”"
    ),
}


# The other working demos, built on site/demo/shared/kit.js and /api/read. Same pattern as the PO intake demo:
# one real model call, then plain-code checks against fictional records, then a person decides every flag.
MORE_DEMOS = [
    {"short": "Invoice and AP entry demo", "url": SITE + "/demo/invoices",
     "desc": "A sandbox demo set in a made-up metal fabrication shop: a small AI model reads a supplier invoice, then code checks the vendor, duplicates, the purchase order and receipt, the arithmetic and extra charges. A person approves the unposted draft bill. Nothing is posted or paid."},
    {"short": "Logistics paperwork demo", "url": SITE + "/demo/logistics",
     "desc": "A sandbox demo set in a made-up 3PL warehouse: a small AI model reads a bill of lading, delivery note or packing slip, including handwriting, then code matches it to the expected load and flags shortages, extras, damage notes and missing signatures. A person posts the draft receipt. No stock moves."},
    {"short": "Quotes and RFQs demo", "url": SITE + "/demo/quotes",
     "desc": "A sandbox demo set in a made-up lumber yard: a small AI model reads an emailed material list, bid request or takeoff sheet, then code prices each line from a fictional item master and marks the lines it can't place for the estimator. A person approves the draft quote. Nothing is sent to a customer."},
    {"short": "Customer email demo", "url": SITE + "/demo/email",
     "desc": "A sandbox demo set in a made-up packaging distributor: code looks up the sender's account and orders, a small AI model drafts a reply from those records only, and code checks that every figure in the draft comes from the records and flags any promise of a credit, price or change. A person approves the reply. No email is sent."},
    {"short": "Weekly report demo", "url": SITE + "/demo/reports",
     "desc": "A sandbox demo set in a made-up packaging distributor: code counts a week of delivery-log rows, a small AI model sorts the drivers' notes by cause and writes the summary, and code checks every number in it against what it counted. A person approves the draft report. Nothing is emailed."},
]
