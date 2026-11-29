"""Writes the HTML pages for the demos built on demo/shared/kit.js:
/demo/invoices, /demo/logistics, /demo/quotes, /demo/email and /demo/reports.
Edit the copy in DEMOS below, run `python build_pages.py`, and commit the output.
The PO intake demo at /demo is hand-written and is not touched here.
"""
import json, os, html

HERE = os.path.dirname(os.path.abspath(__file__))
DEMO = os.path.join(HERE, '..')

ALL = [
    ('/demo', 'PO intake', 'Emailed purchase orders into draft sales orders. A lumber yard.'),
    ('/demo/invoices', 'Invoices and AP', 'Supplier invoices into unposted draft bills. A fabrication shop.'),
    ('/demo/logistics', 'Logistics paperwork', 'BOLs and delivery notes into draft receipts. A 3PL warehouse.'),
    ('/demo/quotes', 'Quotes and RFQs', 'Material lists into priced draft quotes. A lumber yard.'),
    ('/demo/email', 'Customer email', 'Inbound email into a drafted reply. A packaging distributor.'),
    ('/demo/reports', 'Weekly report', 'A delivery log into a draft weekly report. A packaging distributor.'),
]

DEMOS = [
    {
        'slug': 'invoices', 'name': 'Invoice and AP entry demo',
        'title': 'Invoice and AP entry demo · Splise',
        'desc': 'Pick a sample supplier invoice or upload one. A small AI model reads it, then code checks the vendor, the PO, the arithmetic and duplicates, and you approve the draft bill. Sandbox only: nothing is posted or paid.',
        'h1': 'Read a supplier invoice into a draft bill.',
        'lede': 'Pick a sample or upload your own. A small AI model reads the invoice. Plain code then checks it against the records of a made-up metal fabrication shop: is the vendor on file, is it a duplicate, does it match the purchase order and what was received, and does the arithmetic hold. Anything off is marked for you. When you’ve decided each one, you approve the draft. Nothing is posted and nothing is paid.',
        'cta': ('Send us 5 invoices', '/#contact'),
        'real': ['The read. Each run sends the document to a small AI model and shows what it returned. Nothing is pre-filled for the samples.',
                 'The checks. Code compares the read with the vendor list, the purchase order, what receiving booked in, and bills already entered, and redoes the arithmetic.',
                 'The timing. “Done in” is measured on your run, start to finish.'],
        'fake': ['The fabrication shop, its vendors, purchase orders, receipts and prices.',
                 'The bill entry screen. It’s a mock in your browser, not a real accounting system or any vendor’s product.',
                 'Approval. It marks the draft approved on this page. Nothing posts to a ledger and no payment is created.',
                 'The sample invoices. Every company, person and bank detail is fictional. Sample, not a client job.'],
        'pilot': 'In a real pilot we connect read-only first, bills stay unposted drafts, and paying them stays with your AP team.',
        'cfg': {
            'demo': 'invoice', 'pickTitle': 'Pick an invoice', 'runTitle': 'Read it', 'runButton': 'Read this invoice',
            'checkTitle': 'Check the draft bill and approve it',
            'checkNote': 'The invoice is on the left. The draft bill is on the right, in a mock bill entry screen. Green means it matched the shop’s records. Amber needs a person: pick what to do with each one, then approve.',
            'own': {'file': True, 'paste': True, 'pasteTitle': 'Paste an emailed invoice', 'pastePlaceholder': 'Paste the body of an invoice email…', 'pasteName': 'Pasted invoice text'},
            'samples': [
                {'id': 'cascade', 'file': '/demo/invoices/samples/cascade-ridge-cr-60418.pdf', 'kind': 'pdf', 'mediaType': 'application/pdf', 'label': 'Typed PDF', 'title': 'Cascade Ridge Steel · CR-60418', 'blurb': 'Steel plate, tube and angle against PO DF-4407. Quantities, prices and totals all agree.'},
                {'id': 'northfork', 'file': '/demo/invoices/samples/northfork-nf-27731.pdf', 'kind': 'pdf', 'mediaType': 'application/pdf', 'label': 'PDF with exceptions', 'title': 'Northfork Fasteners · NF-27731', 'blurb': 'A price that crept up since the PO, 50 boxes billed when 46 were received, and a fuel surcharge nobody ordered.'},
                {'id': 'pinecrest', 'file': '/demo/invoices/samples/pinecrest-pb-88213-scan.jpg', 'kind': 'image', 'mediaType': 'image/jpeg', 'label': 'Scanned image', 'title': 'Pinecrest Powder Coating · PB-88213', 'blurb': 'A crooked scan stamped “second notice”. This invoice number was already entered two weeks ago.'},
                {'id': 'bluejay', 'file': '/demo/invoices/samples/bluejay-hauling-email.txt', 'kind': 'text', 'label': 'Email text', 'title': 'Bluejay Hauling · invoice 1147', 'blurb': 'An invoice typed into an email: no PO, a vendor that isn’t on file, and new bank details.'},
            ],
        },
    },
    {
        'slug': 'logistics', 'name': 'Logistics paperwork demo',
        'title': 'Logistics paperwork demo · Splise',
        'desc': 'Pick a sample bill of lading, delivery note or packing slip, or upload one. A small AI model reads it, code matches it to the load a 3PL warehouse is expecting, and you post the draft receipt. Sandbox only.',
        'h1': 'Read delivery paperwork into a draft receipt.',
        'lede': 'Pick a sample or upload your own. A small AI model reads the bill of lading, delivery note or packing slip, including handwriting. Plain code then matches it to the load a made-up 3PL warehouse is expecting for its client: the right supplier, the right items, the right counts. Shortages, extras, damage notes and missing signatures are marked for you. When you’ve decided each one, you post the receipt. Nothing is received into any system.',
        'cta': ('Send us 5 documents', '/#contact'),
        'real': ['The read. Each run sends the document to a small AI model and shows what it returned, handwriting included. Nothing is pre-filled for the samples.',
                 'The matching. Code finds the expected load by its reference number (or by supplier and items when the number is wrong) and compares every line and the pallet count.',
                 'The timing. “Done in” is measured on your run, start to finish.'],
        'fake': ['The warehouse, its clients, their suppliers and the expected loads.',
                 'The receiving screen. It’s a mock in your browser, not a real WMS or any vendor’s product.',
                 'Posting. It marks the receipt posted on this page. No stock moves and nobody is notified.',
                 'The sample documents. Every company, person and number is fictional. Sample, not a client job.'],
        'pilot': 'In a real pilot we connect read-only first, receipts stay drafts, and someone on your dock posts every one.',
        'cfg': {
            'demo': 'logistics', 'pickTitle': 'Pick a document', 'runTitle': 'Read it', 'runButton': 'Read this document',
            'checkTitle': 'Check the draft receipt and post it',
            'checkNote': 'The document is on the left. The draft receipt is on the right, in a mock receiving screen. Green lines match the expected load. Amber needs a person: pick what to do with each one, then post.',
            'own': {'file': True, 'paste': False},
            'samples': [
                {'id': 'bol', 'file': '/demo/logistics/samples/granite-pass-bol-5518842.pdf', 'kind': 'pdf', 'mediaType': 'application/pdf', 'label': 'Typed PDF', 'title': 'Granite Pass Freight · BOL GP-5518842', 'blurb': 'Cups, lids and sleeves for Harbor Street Coffee. Twelve pallets, signed for, and every count matches the expected load.'},
                {'id': 'note', 'file': '/demo/logistics/samples/pinecrest-delivery-note-scan.jpg', 'kind': 'image', 'mediaType': 'image/jpeg', 'label': 'Scan with handwriting', 'title': 'Pinecrest Textile Mills · DN-7741', 'blurb': 'A scanned delivery note for Juniper Home Goods. Hand towels came 24 cases short, and the driver wrote that two cases arrived crushed and wet.'},
                {'id': 'slip', 'file': '/demo/logistics/samples/ironwood-packing-slip-33910.pdf', 'kind': 'pdf', 'mediaType': 'application/pdf', 'label': 'PDF with exceptions', 'title': 'Ironwood Pet Foods · PS-33910', 'blurb': 'A reference number with two digits swapped, puppy food nobody ordered in place of the treats, and nobody has signed.'},
            ],
        },
    },
    {
        'slug': 'quotes', 'name': 'Quotes and RFQs demo',
        'title': 'Quotes and RFQs demo · Splise',
        'desc': 'Pick a sample material list or bid request, or upload one. A small AI model reads it, code prices each line from a made-up lumber yard’s item master, and you approve the draft quote. Sandbox only.',
        'h1': 'Read a material list into a draft quote.',
        'lede': 'Pick a sample or upload your own. A small AI model reads the request: an emailed material list, a bid request, a takeoff sheet. Plain code then matches each line to the item master of a made-up lumber yard and prices it, converting squares to bundles and linear feet to pieces as it goes. Lines it can’t place, or isn’t sure about, are marked for your estimator. When each one is decided, you approve the quote. Nothing is sent to the customer.',
        'cta': ('Send us 5 requests', '/#contact'),
        'real': ['The read. Each run sends the document to a small AI model and shows what it returned. Nothing is pre-filled for the samples.',
                 'The matching and pricing. Code compares each line to the item master (sizes, lengths, thickness, grade words, part numbers) and does the unit conversions. It’s the same matcher as the PO intake demo.',
                 'The timing. “Done in” is measured on your run, start to finish.'],
        'fake': ['The yard, its item master, its prices and its customer list. The prices are fictional and are not quotes.',
                 'The quote screen. It’s a mock in your browser, not a real system or any vendor’s product.',
                 'Approval. It marks the quote approved on this page. Nothing goes to a customer.',
                 'The sample requests. Every company, person and address is fictional. Sample, not a client job.'],
        'pilot': 'In a real pilot we connect read-only first, quotes stay drafts, and your estimator approves every one before it goes out.',
        'cfg': {
            'demo': 'quote', 'pickTitle': 'Pick a request', 'runTitle': 'Read it', 'runButton': 'Read this request',
            'checkTitle': 'Check the draft quote and approve it',
            'checkNote': 'The request is on the left. The draft quote is on the right, in a mock quote screen. Green lines are priced. Amber lines are for the estimator: pick an item, mark it special order, or leave it off, then approve.',
            'own': {'file': True, 'paste': True, 'pasteTitle': 'Paste an emailed list', 'pastePlaceholder': 'Paste the body of a request email…', 'pasteName': 'Pasted request text'},
            'samples': [
                {'id': 'deck', 'file': '/demo/quotes/samples/kestrel-deck-list-email.txt', 'kind': 'text', 'label': 'Email text', 'title': 'Kestrel Lane Homes · deck package', 'blurb': 'A deck list typed into an email. Treated lumber, hangers and concrete the yard stocks, plus decking and screws it doesn’t.'},
                {'id': 'garage', 'file': '/demo/quotes/samples/juniper-ridge-rfq-0612.pdf', 'kind': 'pdf', 'mediaType': 'application/pdf', 'label': 'Typed PDF', 'title': 'Juniper Ridge Construction · RFQ JR-0612', 'blurb': 'A bid request for a detached garage from a builder who isn’t a customer yet. Shingles in squares, drip edge in feet, and a garage door.'},
                {'id': 'trim', 'file': '/demo/quotes/samples/larkspur-trim-takeoff-scan.jpg', 'kind': 'image', 'mediaType': 'image/jpeg', 'label': 'Scanned image', 'title': 'Larkspur Custom Homes · trim takeoff', 'blurb': 'A scanned takeoff sheet for interior trim: base and crown in linear feet, and a handwritten note about the crown count.'},
            ],
        },
    },
    {
        'slug': 'email', 'name': 'Customer email demo',
        'title': 'Customer email demo · Splise',
        'desc': 'Pick a sample customer email or paste one. Code looks up the order records, a small AI model drafts the reply from those records only, and code checks the draft before you approve it. Sandbox only: nothing is sent.',
        'h1': 'Draft a reply to a customer email from your own records.',
        'lede': 'Pick a sample or paste your own. Code first looks up the sender and any order, PO or invoice number in the records of a made-up packaging distributor. A small AI model then drafts the reply using only those records. Code checks the draft: every date, amount and order number has to come from the records or the customer’s own email, and anything that promises a credit, a price or a change is marked for a person. You edit, decide, and approve. No email is sent.',
        'cta': ('Tell us about your inbox', '/#contact'),
        'real': ['The draft. Each run sends the email and the looked-up records to a small AI model and shows the reply it wrote. Nothing is pre-written for the samples.',
                 'The lookup and the checks. Code finds the account and orders, then checks every figure in the draft against them and looks for commitments.',
                 'The timing. “Done in” is measured on your run, start to finish.'],
        'fake': ['The distributor, its customers, orders, invoices and policies.',
                 'The reply screen. It’s a mock in your browser, not a real helpdesk or any vendor’s product.',
                 'Approval. It marks the reply approved on this page. No email goes anywhere.',
                 'The sample emails. Every company and person is fictional. Sample, not a client job.'],
        'pilot': 'In a real pilot we connect read-only first, replies stay drafts, and they go out from your own mailbox once someone has read them.',
        'cfg': {
            'demo': 'email', 'pickTitle': 'Pick an email', 'runTitle': 'Draft the reply', 'runButton': 'Draft a reply', 'busyText': 'Looking up the records and drafting…',
            'sourceLabel': 'Customer email',
            'checkTitle': 'Check the reply and approve it',
            'checkNote': 'The customer’s email is on the left. The drafted reply is on the right, with the facts it relies on and the checks code ran on it. Amber needs a person: decide each one, edit the reply if you want, then approve.',
            'own': {'file': False, 'paste': True, 'pasteTitle': 'Paste a customer email', 'pasteNote': 'Start with a “From: name &lt;address&gt;” line if you want the sender looked up. The records are fictional, so your own order numbers won’t be found, and the demo will say so.', 'pastePlaceholder': 'From: …\nSubject: …\n\nPaste the email…', 'pasteName': 'Pasted customer email'},
            'samples': [
                {'id': 'status', 'file': '/demo/email/samples/harbor-street-delivery.txt', 'kind': 'text', 'label': 'Delivery question', 'title': 'Harbor Street Café · “still coming Wednesday?”', 'blurb': 'Asks whether PO HSC-20417 is on schedule and whether the lids will be late. The records have a backorder on it.'},
                {'id': 'credit', 'file': '/demo/email/samples/tall-pine-credit.txt', 'kind': 'text', 'label': 'Credit request', 'title': 'Tall Pine Catering · damaged cases on INV-55102', 'blurb': 'Wants credit for two crushed cases. The delivery record backs them up, but a credit isn’t customer service’s to give.'},
                {'id': 'change', 'file': '/demo/email/samples/northgate-change.txt', 'kind': 'text', 'label': 'Change request', 'title': 'Northgate Foodservice · add to tomorrow’s truck', 'blurb': 'Wants ten more cases and a different unit on tomorrow’s delivery. The reply shouldn’t say “done”.'},
                {'id': 'new', 'file': '/demo/email/samples/new-cafe-pricing.txt', 'kind': 'text', 'label': 'No account', 'title': 'First Light Coffee · price on cold cups', 'blurb': 'A café that isn’t a customer asks for prices and a delivery time. There are no records to answer from.'},
            ],
        },
    },
    {
        'slug': 'reports', 'name': 'Weekly report demo',
        'title': 'Weekly report demo · Splise',
        'desc': 'Pick a sample week of a delivery log or paste your own CSV. Code counts the numbers, a small AI model reads the drivers’ notes and writes the summary, and code checks every figure before you approve it. Sandbox only.',
        'h1': 'Turn a week of delivery logs into a draft report.',
        'lede': 'Pick a sample week or paste your own log. Code counts everything: deliveries, on-time rate, how late, what was short or damaged. A small AI model reads the drivers’ free-text notes, sorts each problem delivery by cause, and writes the summary. Code then checks every number in that summary against what it counted. Notes that don’t say why are marked for you. You edit, decide, and approve. Nothing is emailed.',
        'cta': ('Tell us about your report', '/#contact'),
        'real': ['The writing and the sorting. Each run sends the counted numbers and the drivers’ notes to a small AI model, and shows the summary and the reasons it returned.',
                 'The counting and the check. Code does all the arithmetic on the log, then checks that the draft states no number it didn’t count.',
                 'The timing. “Done in” is measured on your run, start to finish.'],
        'fake': ['The distributor, its customers, trucks and drivers’ notes.',
                 'The report screen. It’s a mock in your browser, not a real reporting tool or any vendor’s product.',
                 'Approval. It marks the report approved on this page. Nothing is emailed or filed.',
                 'The sample logs. Every company and ticket is fictional. Sample, not a client job.'],
        'pilot': 'In a real pilot the log comes read-only from your own system, the report stays a draft, and it goes out once someone has approved it.',
        'cfg': {
            'demo': 'report', 'pickTitle': 'Pick a week', 'runTitle': 'Write the report', 'runButton': 'Write this report', 'busyText': 'Counting, then writing…',
            'sourceLabel': 'Delivery log (CSV)',
            'checkTitle': 'Check the report and approve it',
            'checkNote': 'The delivery log is on the left. The draft report is on the right: the numbers code counted, the summary the model wrote, and each problem delivery with its reason. Amber needs a person, then approve.',
            'own': {'file': False, 'paste': True, 'pasteTitle': 'Paste your own log as CSV', 'pasteNote': 'It needs these columns: date, ticket, customer, route, promised_by, delivered_at, status, exception, note. Times as HH:MM, dates as YYYY-MM-DD, up to 120 rows. Open a sample to see the layout.', 'pastePlaceholder': 'date,ticket,customer,route,promised_by,delivered_at,status,exception,note', 'pasteName': 'Pasted delivery log'},
            'samples': [
                {'id': 'wk47', 'file': '/demo/reports/samples/delivery-log-nov-16-20.csv', 'kind': 'text', 'label': 'CSV, 40 deliveries', 'title': 'Week of Nov 16 · an ordinary week', 'blurb': 'Six problems out of forty: a highway closure, a short pick, a full customer dock and one delivery nobody was there for.'},
                {'id': 'wk48', 'file': '/demo/reports/samples/delivery-log-nov-23-27.csv', 'kind': 'text', 'label': 'CSV, 40 deliveries', 'title': 'Week of Nov 23 · a rough week', 'blurb': 'A forklift down on Monday, a truck that kept dying on Tuesday, snow on Wednesday, and two notes that don’t say why.'},
            ],
        },
    },
]

HEAD = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="https://splise.io/demo/{slug}">
<meta property="og:title" content="Splise {name_l}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="https://splise.io/assets/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:url" content="https://splise.io/demo/{slug}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Splise {name_l}">
<meta name="twitter:description" content="{desc}">
<meta name="twitter:image" content="https://splise.io/assets/og.png">
<meta name="theme-color" content="#F3F5F8">
<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/favicon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="/assets/favicon-48.png" sizes="48x48" type="image/png">
<link rel="icon" href="/assets/icon-192.png" sizes="192x192" type="image/png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" sizes="180x180">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Schibsted+Grotesk:wght@400;500;600&display=swap">
<link rel="stylesheet" href="/demo/demo.css">
<link rel="stylesheet" href="/demo/shared/kit.css">
</head>
'''


def e(s):
    return html.escape(s, quote=True)


def more(current):
    cards = ''.join('<a href="%s"%s><b>%s</b><span>%s</span></a>' % (u, ' aria-current="page"' if u == current else '', e(n), e(d)) for u, n, d in ALL)
    return '<section class="wrap more" aria-labelledby="more-h">\n  <h2 id="more-h">All six demos</h2>\n  <div class="more-grid">%s</div>\n</section>' % cards


def page(d):
    li = lambda xs: ''.join('<li>%s</li>' % e(x) for x in xs)
    return HEAD.format(title=e(d['title']), desc=e(d['desc']), slug=d['slug'], name_l=e(d['name'][0].lower() + d['name'][1:])) + '''<body>
<header class="top">
  <div class="wrap top-in">
    <a class="brand" href="/" aria-label="Splise home"><img src="/assets/lockup-horizontal.svg" alt="Splise" width="120" height="32"></a>
    <nav class="top-nav" aria-label="Demo">
      <a href="/">splise.io</a>
      <a class="btn btn-small" href="%(cta_href)s">%(cta)s</a>
    </nav>
  </div>
</header>

<main id="main">
  <section class="wrap intro">
    <p class="eyebrow">Working demo · sandbox only</p>
    <h1>%(h1)s</h1>
    <p class="lede">%(lede)s</p>
    <div id="config-banner" class="banner banner-flag" hidden></div>
  </section>

  <div id="demo-root"></div>
  <noscript><p class="wrap muted">This demo needs JavaScript to run. The pages at splise.io describe the same process in plain text.</p></noscript>

  <section class="wrap honest" aria-labelledby="real-h">
    <h2 id="real-h">What's real here and what isn't</h2>
    <div class="cols">
      <div><h3>Real</h3><ul>%(real)s</ul></div>
      <div><h3>Made up</h3><ul>%(fake)s</ul></div>
    </div>
    <p class="muted small">%(pilot)s</p>
  </section>

  %(more)s
</main>

<footer class="foot wrap">
  <span>Splise · <a href="/">splise.io</a></span>
  <span class="muted small" id="foot-model"></span>
</footer>

<script type="module">
import { start } from '/demo/shared/kit.js';
start(%(cfg)s);
</script>
</body>
</html>
''' % {
        'cta': e(d['cta'][0]), 'cta_href': d['cta'][1], 'h1': e(d['h1']), 'lede': e(d['lede']), 'real': li(d['real']), 'fake': li(d['fake']),
        'pilot': e(d['pilot']), 'more': more('/demo/' + d['slug']), 'cfg': json.dumps(d['cfg'], ensure_ascii=False, indent=1).replace('</', '<\\/'),
    }


if __name__ == '__main__':
    for d in DEMOS:
        p = os.path.join(DEMO, d['slug'], 'index.html')
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, 'w', encoding='utf-8', newline='\n') as f:
            f.write(page(d))
        print(os.path.relpath(p, DEMO))
