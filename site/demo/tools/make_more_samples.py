"""Builds the fictional sample documents for the invoice, logistics, quote, customer email and report demos.
Every company, person, address, phone number and price here is invented. Run from this folder:
  python make_more_samples.py   (needs reportlab and pillow)
"""
import os, random, math, csv, io
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from reportlab.lib.units import inch
from PIL import Image, ImageDraw, ImageFont, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
DEMO = os.path.join(HERE, '..')
BANNER = 'SAMPLE - fictional company, not a client job (Splise demo)'
SANS = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
SANSB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
OBL = '/usr/share/fonts/truetype/liberation/LiberationSans-Italic.ttf'
MONO = '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf'


def out(slug, name):
    d = os.path.join(DEMO, slug, 'samples')
    os.makedirs(d, exist_ok=True)
    return os.path.join(d, name)


def write(slug, name, text):
    p = out(slug, name)
    with open(p, 'w', encoding='utf-8', newline='\n') as f:
        f.write(text)
    return p


# ---------- PDF helper ----------
def pdf(path, company, sub, title, meta, blocks, cols, rows, totals=(), notes=(), tint=(0.10, 0.16, 0.28), sign=None):
    """cols: [(x_inch, label, align)], rows: [[cell, ...]], blocks: [(x_inch, heading, [lines])]"""
    c = canvas.Canvas(path, pagesize=letter)
    w, h = letter
    c.setFillColorRGB(0.95, 0.95, 0.95); c.rect(0, h - 22, w, 22, fill=1, stroke=0)
    c.setFillColorRGB(0.35, 0.35, 0.35); c.setFont('Helvetica', 8); c.drawCentredString(w / 2, h - 14, BANNER)
    c.setFillColorRGB(*tint); c.setFont('Helvetica-Bold', 17); c.drawString(0.75 * inch, h - 1.0 * inch, company)
    c.setFillColorRGB(0, 0, 0); c.setFont('Helvetica', 9)
    for i, t in enumerate(sub): c.drawString(0.75 * inch, h - 1.25 * inch - i * 12, t)
    c.setFont('Helvetica-Bold', 20); c.drawRightString(w - 0.75 * inch, h - 1.0 * inch, title)
    c.setFont('Helvetica', 10)
    for i, (k, v) in enumerate(meta):
        c.drawRightString(w - 2.3 * inch, h - 1.35 * inch - i * 14, k + ':'); c.drawString(w - 2.2 * inch, h - 1.35 * inch - i * 14, v)
    y = h - 1.35 * inch - max(len(meta), 4) * 14 - 0.45 * inch
    deepest = 0
    for x, head, lines in blocks:
        c.setFont('Helvetica-Bold', 10); c.drawString(x * inch, y, head)
        c.setFont('Helvetica', 10)
        for i, t in enumerate(lines): c.drawString(x * inch, y - 14 - i * 13, t)
        deepest = max(deepest, len(lines))
    y -= 14 + deepest * 13 + 0.35 * inch
    c.setFillColorRGB(*tint); c.rect(0.7 * inch, y - 4, w - 1.4 * inch, 18, fill=1, stroke=0)
    c.setFillColorRGB(1, 1, 1); c.setFont('Helvetica-Bold', 9)
    for x, label, al in cols:
        (c.drawRightString if al == 'r' else c.drawString)(x * inch, y + 1, label)
    c.setFillColorRGB(0, 0, 0); c.setFont('Helvetica', 9.5)
    for i, r in enumerate(rows):
        yy = y - 20 - i * 18
        if i % 2:
            c.setFillColorRGB(0.95, 0.96, 0.97); c.rect(0.7 * inch, yy - 5, w - 1.4 * inch, 18, fill=1, stroke=0); c.setFillColorRGB(0, 0, 0)
        for (x, _, al), t in zip(cols, r):
            (c.drawRightString if al == 'r' else c.drawString)(x * inch, yy, t)
    yy = y - 20 - len(rows) * 18 - 14
    for i, (k, v, bold) in enumerate(totals):
        c.setFont('Helvetica-Bold' if bold else 'Helvetica', 10)
        c.drawRightString(w - 1.9 * inch, yy - i * 15, k); c.drawRightString(w - 0.8 * inch, yy - i * 15, v)
    yy -= len(totals) * 15 + 16
    c.setFont('Helvetica', 9)
    for i, t in enumerate(notes): c.drawString(0.75 * inch, yy - i * 13, t)
    if sign:
        sy = yy - len(notes) * 13 - 34
        c.setFont('Helvetica', 9); c.drawString(0.75 * inch, sy, sign[0])
        c.line(2.2 * inch, sy - 2, 4.6 * inch, sy - 2)
        if sign[1]:
            c.setFont('Helvetica-Oblique', 13); c.setFillColorRGB(0.1, 0.15, 0.5); c.drawString(2.35 * inch, sy + 2, sign[1]); c.setFillColorRGB(0, 0, 0)
    c.save()
    return path


# ---------- scanned-image helper ----------
def scan(path, draw, seed=7, angle=-1.2, quality=55):
    W, H = 1275, 1650
    img = Image.new('L', (W, H), 250)
    d = ImageDraw.Draw(img)
    F = lambda f, s: ImageFont.truetype(f, s)
    d.rectangle([0, 0, W, 34], fill=232); d.text((W // 2, 17), BANNER, font=F(SANS, 18), fill=80, anchor='mm')
    draw(img, d, F, W, H)
    img = img.rotate(angle, resample=Image.BICUBIC, expand=False, fillcolor=245)
    random.seed(seed)
    px = img.load()
    for yy in range(H):
        shade = int(10 * yy / H)
        for xx in range(W):
            v = px[xx, yy] - shade - (6 if xx < 40 else 0) + random.randint(-9, 9)
            px[xx, yy] = max(0, min(255, v))
    img = img.filter(ImageFilter.GaussianBlur(0.8))
    img = img.resize((int(W * 0.85), int(H * 0.85)), Image.BILINEAR)
    img.convert('RGB').save(path, 'JPEG', quality=quality)
    return path


def hand(img, xy, text, size=30, angle=3, fill=55):
    """Handwriting-ish note: oblique type on a slight angle."""
    f = ImageFont.truetype(OBL, size)
    box = Image.new('L', (int(f.getlength(text)) + 20, size + 24), 0)
    ImageDraw.Draw(box).text((10, 8), text, font=f, fill=255)
    box = box.rotate(angle, resample=Image.BICUBIC, expand=True)
    img.paste(fill, xy, box)


def scribble(d, x, y, n=45, fill=40):
    d.line([(x + k * 6, y + int(10 * math.sin(k / 2.3) + 4 * math.sin(k * 1.7))) for k in range(n)], fill=fill, width=3)


# =====================================================================
# Invoices: supplier invoices sent to Demo Fabrication (a made-up metal fabrication shop)
# =====================================================================
def invoices():
    cols = [(0.75, 'LN', 'l'), (1.1, 'ITEM #', 'l'), (2.2, 'DESCRIPTION', 'l'), (5.3, 'QTY', 'r'), (5.45, 'U/M', 'l'), (6.75, 'UNIT PRICE', 'r'), (7.7, 'AMOUNT', 'r')]
    billto = (0.75, 'BILL TO', ['Demo Fabrication', 'Accounts Payable', '1800 Foundry Row', 'Tacoma, WA 98499'])
    yield pdf(out('invoices', 'cascade-ridge-cr-60418.pdf'), 'CASCADE RIDGE STEEL SUPPLY', ['2200 Mill Spur Rd', 'Kent, WA 98099', 'ar@cascaderidgesteel.example'], 'INVOICE',
              [('Invoice #', 'CR-60418'), ('Invoice date', '11/16/2026'), ('Your PO', 'DF-4407'), ('Terms', 'Net 30'), ('Due', '12/16/2026')],
              [billto, (4.2, 'SHIP TO', ['Demo Fabrication, Dock 2', '1800 Foundry Row', 'Tacoma, WA 98499'])], cols,
              [['1', 'HR-A36-PL250', 'A36 HR plate 1/4 x 48 x 96', '40', 'SHT', '212.00', '8,480.00'],
               ['2', 'TUBE-2X2-120', 'Sq tube 2 x 2 x .120 wall x 24 ft', '120', 'PC', '61.50', '7,380.00'],
               ['3', 'ANG-2X2-188', 'Angle 2 x 2 x 3/16 x 20 ft', '80', 'PC', '34.25', '2,740.00']],
              [('Subtotal', '18,600.00', False), ('Sales tax (resale cert on file)', '0.00', False), ('TOTAL DUE', '$18,600.00', True)],
              ['Delivered 11/13/2026 on our truck, signed for by M. Reyes.', 'Mill test reports sent by email with shipment.'])
    yield pdf(out('invoices', 'northfork-nf-27731.pdf'), 'NORTHFORK FASTENERS & HARDWARE', ['44 Rivet Lane', 'Auburn, WA 98001', 'billing@northforkfasteners.example'], 'INVOICE',
              [('Invoice #', 'NF-27731'), ('Invoice date', '11/18/2026'), ('Customer PO', 'DF-4413'), ('Terms', 'Net 30'), ('Due', '12/18/2026')],
              [billto], cols,
              [['1', 'HCS-38-16-1', 'Hex cap screw 3/8-16 x 1 Gr5 zinc (100/bx)', '40', 'BX', '18.40', '736.00'],
               ['2', 'FW-38-USS', 'Flat washer 3/8 USS zinc (100/bx)', '50', 'BX', '6.20', '310.00'],
               ['3', 'WN-M8', 'Weld nut M8 plain steel (250/bx)', '60', 'BX', '23.75', '1,425.00']],
              [('Subtotal', '2,471.00', False), ('Fuel surcharge', '45.00', False), ('TOTAL DUE', '$2,516.00', True)],
              ['Price increase effective 11/15/2026 applied to weld nuts per supplier notice.', 'Thank you for your business.'], tint=(0.25, 0.12, 0.10))

    def pinecrest(img, d, F, W, H):
        d.text((80, 78), 'PINECREST POWDER COATING', font=F(SANSB, 38), fill=30)
        d.text((80, 128), '915 Kiln Street  -  Fife WA 98424  -  (555) 010-3312', font=F(SANS, 20), fill=50)
        d.rectangle([860, 66, 1195, 176], outline=40, width=3)
        d.text((880, 78), 'INVOICE', font=F(SANSB, 30), fill=30)
        d.text((880, 122), 'No.  PB-88213', font=F(MONO, 28), fill=20)
        y = 220
        for k, v in [('Bill to:', 'Demo Fabrication, Accounts Payable'), ('Date:', '11/17/2026'), ('Your PO:', 'DF-4419'), ('Terms:', '2% 10 Net 30')]:
            d.text((80, y), k, font=F(SANSB, 24), fill=30); d.text((240, y), v, font=F(MONO, 24), fill=25); y += 38
        top = 400
        d.rectangle([70, top, W - 70, top + 46], fill=215)
        for x, t in [(90, 'QTY'), (200, 'U/M'), (320, 'DESCRIPTION'), (840, 'RATE'), (1040, 'AMOUNT')]: d.text((x, top + 10), t, font=F(SANSB, 22), fill=20)
        rows = [('12', 'rack', 'Powder coat black semi-gloss', '185.00', '2,220.00'), ('12', 'rack', 'Sandblast prep', '65.00', '780.00'), ('6.5', 'hr', 'Masking labor', '48.00', '312.00')]
        for i, (q, u, desc, r, a) in enumerate(rows):
            yy = top + 62 + i * 56
            for x, t in [(90, q), (200, u), (320, desc), (840, r), (1040, a)]: d.text((x, yy), t, font=F(MONO, 26), fill=20)
            d.line([70, yy + 44, W - 70, yy + 44], fill=190, width=2)
        yy = top + 62 + len(rows) * 56 + 30
        d.text((840, yy), 'TOTAL DUE', font=F(SANSB, 26), fill=20); d.text((1040, yy), '$3,312.00', font=F(MONO, 28), fill=10)
        d.text((80, yy + 90), 'Job: railing panels lot 14 (your traveler 2291)', font=F(MONO, 22), fill=40)
        # a rubber stamp
        st = Image.new('L', (560, 150), 0)
        sd = ImageDraw.Draw(st)
        sd.rectangle([4, 4, 555, 145], outline=255, width=6)
        sd.text((280, 50), 'SECOND NOTICE', font=F(SANSB, 46), fill=255, anchor='mm')
        sd.text((280, 108), 'PAST DUE - PLEASE REMIT', font=F(SANSB, 26), fill=255, anchor='mm')
        st = st.rotate(9, resample=Image.BICUBIC, expand=True)
        img.paste(95, (520, 1010), st)
    yield scan(out('invoices', 'pinecrest-pb-88213-scan.jpg'), pinecrest, seed=11, angle=1.1)

    yield write('invoices', 'bluejay-hauling-email.txt', f"""From: Bluejay Hauling <dispatch@bluejayhauling.example>
To: ap@demofabrication.example
Date: Mon, 23 Nov 2026 16:12
Subject: Invoice 1147 - flatbed loads

[{BANNER}]

Hi,

Invoice 1147 for the two flatbed loads of railing we ran out to the Harbor Point job site for you.

11/18  flatbed load, shop to Harbor Point   1 @ $380.00   $380.00
11/20  flatbed load, shop to Harbor Point   1 @ $380.00   $380.00

Total due $760.00, due on receipt.

Your shop lead Marcus set these up by phone so I don't have a PO number.

We changed banks this month. Please pay by ACH to First Cedar Bank, routing 000000000, account ending 4471.

Thanks,
Rosa
Bluejay Hauling
(555) 010-6620
""")


# =====================================================================
# Logistics: inbound paperwork arriving at Demo Logistics (a made-up 3PL warehouse)
# =====================================================================
def logistics():
    cols = [(0.75, 'LN', 'l'), (1.1, 'ITEM #', 'l'), (2.3, 'DESCRIPTION', 'l'), (6.2, 'QTY SHIPPED', 'r'), (6.4, 'U/M', 'l'), (7.7, 'PALLETS', 'r')]
    yield pdf(out('logistics', 'granite-pass-bol-5518842.pdf'), 'GRANITE PASS FREIGHT', ['Straight bill of lading, not negotiable', 'Terminal: Fontana, CA', 'dispatch@granitepassfreight.example'], 'BILL OF LADING',
              [('BOL #', 'GP-5518842'), ('PRO #', '55-018842'), ('Ship date', '11/27/2026'), ('Trailer', '5381'), ('Seal', '0044719')],
              [(0.75, 'SHIPPER', ['Cascade Cup & Lid Manufacturing', '700 Press Works Dr', 'Ontario, CA 91799']),
               (4.2, 'CONSIGNEE', ['Demo Logistics, Dock 4', 'c/o Harbor Street Coffee Co.', '5200 Portside Way', 'Long Beach, CA 90899'])], cols,
              [['1', 'CUP-12-HC', 'Hot cup 12 oz white, 1,000/cs', '240', 'CS', '5'],
               ['2', 'LID-90-BK', 'Sip lid 90 mm black, 1,000/cs', '240', 'CS', '4'],
               ['3', 'SLV-1216', 'Cup sleeve 12-16 oz kraft, 1,200/cs', '96', 'CS', '3']],
              [('Total pallets', '12', True), ('Gross weight', '6,840 lb', False)],
              ['Customer PO: HSC-2291     Warehouse reference: ASN-70418', 'Freight prepaid. Dry van, no stack. Delivery appointment 11/30/2026 08:00.'],
              sign=('Received by (print / sign):', 'T. Alvarez  11/30  8:25'))

    def juniper(img, d, F, W, H):
        d.text((80, 78), 'PINECREST TEXTILE MILLS', font=F(SANSB, 38), fill=30)
        d.text((80, 128), '31 Loom Road  -  Vernon CA 90058  -  (555) 010-2290', font=F(SANS, 20), fill=50)
        d.rectangle([820, 66, 1195, 176], outline=40, width=3)
        d.text((840, 78), 'DELIVERY NOTE', font=F(SANSB, 28), fill=30)
        d.text((840, 122), 'No.  DN-7741', font=F(MONO, 28), fill=20)
        y = 220
        for k, v in [('Deliver to:', 'Demo Logistics for Juniper Home Goods'), ('Date:', '11/30/2026'), ('Cust PO:', 'JHG-5530'), ('Our truck:', 'Driver L. Ortiz')]:
            d.text((80, y), k, font=F(SANSB, 24), fill=30); d.text((270, y), v, font=F(MONO, 24), fill=25); y += 38
        top = 400
        d.rectangle([70, top, W - 70, top + 46], fill=215)
        for x, t in [(90, 'ITEM'), (330, 'DESCRIPTION'), (800, 'ORDERED'), (960, 'SHIPPED'), (1110, 'U/M')]: d.text((x, top + 10), t, font=F(SANSB, 22), fill=20)
        rows = [('TWL-BATH-GRY', 'Bath towel grey 24/cs', '180', '180', 'CS'), ('TWL-HAND-GRY', 'Hand towel grey 48/cs', '96', '72', 'CS'), ('MAT-BATH-WHT', 'Bath mat white 12/cs', '60', '60', 'CS')]
        for i, (s, desc, o, sh, u) in enumerate(rows):
            yy = top + 62 + i * 60
            for x, t in [(90, s), (330, desc), (820, o), (980, sh), (1110, u)]: d.text((x, yy), t, font=F(MONO, 24), fill=20)
            d.line([70, yy + 46, W - 70, yy + 46], fill=190, width=2)
        yy = top + 62 + len(rows) * 60 + 40
        d.text((80, yy), 'Pallets:  9', font=F(MONO, 26), fill=25)
        hand(img, (470, yy - 12), 'hand towel: 24 cs B/O, ships 12/4', size=28, angle=2, fill=60)
        hand(img, (90, yy + 70), '2 cs bath towel crushed + wet on arrival', size=32, angle=3)
        hand(img, (90, yy + 130), 'driver ack. L.O.', size=30, angle=2)
        d.text((80, yy + 250), 'Received by:', font=F(SANS, 24), fill=40)
        hand(img, (250, yy + 228), 'T. Alvarez', size=34, angle=4, fill=45)
        scribble(d, 470, yy + 262, n=30)
    yield scan(out('logistics', 'pinecrest-delivery-note-scan.jpg'), juniper, seed=5, angle=-1.5)

    cols2 = [(0.75, 'LN', 'l'), (1.1, 'ITEM #', 'l'), (2.3, 'DESCRIPTION', 'l'), (6.6, 'QTY SHIPPED', 'r'), (6.8, 'U/M', 'l')]
    yield pdf(out('logistics', 'ironwood-packing-slip-33910.pdf'), 'IRONWOOD PET FOODS', ['860 Granary Road', 'Modesto, CA 95399', 'shipping@ironwoodpet.example'], 'PACKING SLIP',
              [('Slip #', 'PS-33910'), ('Ship date', '11/30/2026'), ('Reference', 'ASN-70481'), ('Carrier', 'Our truck')],
              [(0.75, 'SHIP TO', ['Demo Logistics', 'for Larkspur Pet Supply', '5200 Portside Way', 'Long Beach, CA 90899'])], cols2,
              [['1', 'DOG-AD-30', 'Adult dog food chicken & rice 30 lb', '420', 'BAG'],
               ['2', 'CAT-IN-15', 'Indoor cat food 15 lb', '200', 'BAG'],
               ['3', 'DOG-PUP-30', 'Puppy food chicken 30 lb', '40', 'BAG']],
              [('Total pallets', '14', True), ('Gross weight', '17,400 lb', False)],
              ['Dog treats (TREAT-BX-12) out of stock at time of loading.', 'Puppy food sent in place of treats per our sales desk.'], tint=(0.16, 0.24, 0.14),
              sign=('Received by (print / sign):', ''))


# =====================================================================
# Quotes: requests sent to Demo Yard (the made-up lumber yard from the PO intake demo)
# =====================================================================
def quotes():
    yield write('quotes', 'kestrel-deck-list-email.txt', f"""From: Sam Whitaker <sam@kestrellane.example>
To: quotes@demoyard.example
Date: Mon, 30 Nov 2026 07:18
Subject: deck package - 41 Finch Hollow lot 9 - need price by Wed

[{BANNER}]

Morning, can you price this deck package for us. Kestrel Lane Homes, lot 9 at 41 Finch Hollow Rd. Need numbers by Wednesday, delivery week of 12/7.

6 - 6x6-10 PT posts
6 post bases 4x4 adj
14 - 2x8-16 PT
22 2x8-12 PT
4 - 2x6-16 PT
28 joist hangers 2x8
60 hurricane ties
5/4x6-16 PT decking x 62
4 bx 3" deck screws 5#
2 bx ledgerlok 3-5/8 screws
18 bags 80# concrete
6 - 10" form tubes

Alternates OK on the decking if you don't stock 5/4.

Sam Whitaker
Kestrel Lane Homes
(555) 010-5505
""")
    cols = [(0.75, 'LN', 'l'), (1.15, 'DESCRIPTION', 'l'), (6.6, 'QTY', 'r'), (6.8, 'UNIT', 'l')]
    yield pdf(out('quotes', 'juniper-ridge-rfq-0612.pdf'), 'JUNIPER RIDGE CONSTRUCTION', ['58 Quarry Bend', 'Fairhaven, OR 97099', 'estimating@juniperridge.example'], 'REQUEST FOR QUOTE',
              [('RFQ #', 'JR-0612'), ('Date', '11/30/2026'), ('Quote due', '12/04/2026'), ('Project', 'Hale detached garage')],
              [(0.75, 'TO', ['Demo Yard', 'Contractor Desk']), (4.2, 'DELIVER TO', ['Hale residence', '1407 Stone Fence Rd', 'Fairhaven, OR 97099'])], cols,
              [['1', '2x6x92-5/8 SPF precut stud', '148', 'EA'],
               ['2', '2x6x16 SPF #2 (plates)', '30', 'EA'],
               ['3', '2x12x20 Doug Fir #2 (rafters)', '34', 'EA'],
               ['4', 'LVL 1-3/4 x 11-7/8 x 18\' garage door header', '2', 'PC'],
               ['5', '7/16 OSB wall sheathing 4x9', '52', 'SHT'],
               ['6', '19/32 CDX roof sheathing 4x8', '44', 'SHT'],
               ['7', '5/8 Type X drywall 4x12 (house-side wall)', '18', 'SHT'],
               ['8', 'Architectural shingles, charcoal', '15', 'SQ'],
               ['9', '#15 roofing felt', '8', 'ROLL'],
               ['10', 'Drip edge, white aluminum', '180', 'LF'],
               ['11', 'House wrap 9 x 150', '2', 'ROLL'],
               ['12', '16 x 8 insulated steel garage door, white', '1', 'EA'],
               ['13', 'Hurricane ties', '70', 'EA']],
              notes=['Please quote delivered to site. Substitutions must be noted on the quote.', 'New account. We will send a credit application with the order.', '', 'Estimator: P. Hale'], tint=(0.14, 0.22, 0.20))

    def trim(img, d, F, W, H):
        d.text((80, 78), 'LARKSPUR CUSTOM HOMES', font=F(SANSB, 40), fill=30)
        d.text((80, 132), '1290 Fern Gully Rd  -  Fairhaven OR 97099  -  (555) 010-7712', font=F(SANS, 20), fill=50)
        d.text((80, 200), 'MATERIAL TAKEOFF - please quote', font=F(SANSB, 28), fill=30)
        d.text((80, 250), 'Job:   15 Wren Hollow Ct (Lot 3) interior trim', font=F(MONO, 24), fill=25)
        d.text((80, 286), 'To:    Demo Yard            Need by: Fri 12/4', font=F(MONO, 24), fill=25)
        top = 360
        d.rectangle([70, top, W - 70, top + 46], fill=215)
        for x, t in [(90, 'QTY'), (220, 'U/M'), (340, 'ITEM')]: d.text((x, top + 10), t, font=F(SANSB, 22), fill=20)
        rows = [('640', 'LF', 'base 5-1/4 craftsman primed'), ('44', 'pc', 'casing 3-1/2 craftsman primed 7\''), ('220', 'LF', 'crown 3-5/8 primed'),
                ('36', 'pc', '1/4 round primed 8\''), ('24', 'pc', '1x4x8 primed FJ'), ('16', 'pc', '1x6x8 primed FJ'),
                ('14', 'pc', 'door stop primed 7\''), ('6', 'ea', 'spray foam 12 oz'), ('2', 'bx', 'finish nails 2-1/2 16ga 2500ct')]
        for i, (q, u, desc) in enumerate(rows):
            y = top + 62 + i * 56
            d.text((90, y), q, font=F(MONO, 28), fill=20); d.text((220, y), u, font=F(MONO, 28), fill=20); d.text((340, y), desc, font=F(MONO, 28), fill=20)
            d.line([70, y + 44, W - 70, y + 44], fill=190, width=2)
        y = top + 62 + len(rows) * 56 + 30
        hand(img, (90, y), 'crown - check count w/ Dana before ordering', size=28, angle=2)
        d.text((80, y + 110), 'D. Marsh, site super', font=F(MONO, 24), fill=30)
    yield scan(out('quotes', 'larkspur-trim-takeoff-scan.jpg'), trim, seed=3, angle=1.4)


# =====================================================================
# Customer email: messages to Demo Supply Co. (a made-up packaging and janitorial distributor)
# =====================================================================
def emails():
    yield write('email', 'harbor-street-delivery.txt', f"""From: Dana Ruiz <dana@harborstreet.example>
To: service@demosupply.example
Date: Mon, 30 Nov 2026 08:05
Subject: PO HSC-20417 still coming Wednesday?

[{BANNER}]

Hi,

Is our order on PO HSC-20417 still on for Wednesday morning? I heard black lids are short everywhere and we have an event on Friday, so I need to know if any of it is going to be late.

Also what time should I have someone at the back dock?

Thanks,
Dana
Harbor Street Café Group
""")
    yield write('email', 'tall-pine-credit.txt', f"""From: Priya Nair <priya@tallpinecatering.example>
To: service@demosupply.example
Date: Mon, 30 Nov 2026 09:31
Subject: INV-55102 billed for damaged cases

[{BANNER}]

Hello,

Invoice INV-55102 bills us for 30 cases of the 9x9 hinged containers. Two of those cases were crushed when they arrived and your driver took them back on the truck, so we only kept 28.

Please credit the two cases and send a corrected invoice. I'd like this sorted before we pay.

Priya Nair
Tall Pine Catering
""")
    yield write('email', 'northgate-change.txt', f"""From: Dana Cho <orders@northgatefs.example>
To: service@demosupply.example
Date: Mon, 30 Nov 2026 13:20
Subject: add to tomorrow's delivery NGF-7781

[{BANNER}]

Hi, two things on tomorrow's delivery for PO NGF-7781:

1. Can you add 10 cases of large nitrile gloves to the truck
2. Deliver to Unit 6 instead of Unit 4, we moved receiving this week

Let me know it's done.

Dana
Northgate Foodservice
""")
    yield write('email', 'new-cafe-pricing.txt', f"""From: Theo Brandt <theo.brandt@firstlightcoffee.example>
To: service@demosupply.example
Date: Mon, 30 Nov 2026 11:47
Subject: compostable cold cups?

[{BANNER}]

Hi there,

We're opening a second cafe in January. Do you carry 16 oz compostable cold cups and lids? What would 20 cases of each run, and how fast can you deliver to Long Beach?

Theo
First Light Coffee
""")


# =====================================================================
# Reports: a week of Demo Supply Co.'s own delivery log
# =====================================================================
CUSTOMERS = ['Harbor Street Café Group', 'Northgate Foodservice', 'Lakeside Bakery', 'Tall Pine Catering', 'Kestrel Lane Hotel', 'Bayview Deli', 'Sorrel & Rye', 'Marlow Street Market', 'Copper Kettle Diner', 'Fennel Kitchen']


def log(name, start, problems, seed):
    """problems: {(day_index, n): (delivered_at or '', status, exception, note)}"""
    random.seed(seed)
    days = ['2026-11-%02d' % (start + i) for i in range(5)]
    rows = [['date', 'ticket', 'customer', 'route', 'promised_by', 'delivered_at', 'status', 'exception', 'note']]
    t = 61200 + start * 10
    for di, day in enumerate(days):
        for n in range(8):
            t += 1
            cust = CUSTOMERS[(di * 3 + n * 7 + seed) % len(CUSTOMERS)]
            route = 'Truck %d' % (n % 3 + 1)
            promised = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '16:30'][n]
            ph, pm = map(int, promised.split(':'))
            early = random.randint(8, 55)
            dm = ph * 60 + pm - early
            row = [day, 'T-%d' % t, cust, route, promised, '%02d:%02d' % (dm // 60, dm % 60), 'delivered', 'none', '']
            if (di, n) in problems:
                d_at, status, exc, note = problems[(di, n)]
                row[5], row[6], row[7], row[8] = d_at, status, exc, note
            rows.append(row)
    buf = io.StringIO()
    buf.write(f'# {BANNER}\n')
    csv.writer(buf, lineterminator='\n').writerows(rows)
    return write('reports', name, buf.getvalue())


def reports():
    yield log('delivery-log-nov-16-20.csv', 16, {
        (0, 3): ('12:25', 'delivered', 'none', 'I-5 closed at exit 127 for a wreck, sat 40 min'),
        (1, 5): ('15:20', 'delivered', 'short', 'short 2 cs 12oz cups, picker says bin was empty'),
        (2, 1): ('10:35', 'delivered', 'none', 'waited on forklift at our dock, only one running'),
        (3, 6): ('16:50', 'delivered', 'none', 'customer dock full, waited behind two trucks'),
        (4, 2): ('', 'not delivered', 'none', 'customer closed for inventory, nobody told us. rescheduled Mon'),
        (4, 7): ('17:05', 'delivered', 'damaged', '1 cs trash liners split open, customer kept it'),
    }, seed=1)
    yield log('delivery-log-nov-23-27.csv', 23, {
        (0, 1): ('11:10', 'delivered', 'none', 'forklift down, loaded by hand'),
        (0, 2): ('12:05', 'delivered', 'none', 'forklift down again. left 50 min late'),
        (0, 5): ('15:40', 'delivered', 'none', 'late out of the warehouse, same forklift problem'),
        (1, 0): ('09:50', 'delivered', 'none', 'truck 1 would not start, jumped it'),
        (1, 3): ('13:15', 'delivered', 'none', 'Truck 1 dead again at stop 2, waited for tow'),
        (1, 6): ('', 'not delivered', 'none', 'Truck 1 in the shop. rescheduled Wed'),
        (2, 2): ('11:30', 'delivered', 'refused', 'wrong lids on the order, 90mm sent, they use 80mm. customer refused 6 cs'),
        (2, 4): ('14:45', 'delivered', 'none', 'snow on the pass, chains required'),
        (2, 7): ('17:20', 'delivered', 'none', 'snow, slow all afternoon'),
        (3, 1): ('10:20', 'delivered', 'short', 'short 4 cs black sip lids, supplier backorder'),
        (3, 4): ('14:35', 'delivered', 'none', ''),
        (3, 5): ('15:25', 'delivered', 'damaged', '2 cs hinged containers crushed, refused and brought back'),
        (4, 0): ('09:40', 'delivered', 'none', 'customer made us wait for a manager to sign'),
        (4, 6): ('16:55', 'delivered', 'none', 'see dispatch'),
    }, seed=4)


if __name__ == '__main__':
    for gen in (invoices, logistics, quotes, emails, reports):
        for p in gen():
            print(os.path.relpath(p, DEMO))
