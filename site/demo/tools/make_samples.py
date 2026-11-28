"""Builds the fictional sample POs for the /demo page.
Every company, person, address and phone number here is invented. Run:
  python make_samples.py  (needs reportlab and pillow)
"""
import os, random
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from reportlab.lib.units import inch
from PIL import Image, ImageDraw, ImageFont, ImageFilter

OUT = os.path.join(os.path.dirname(__file__), '..', 'samples')
BANNER = 'SAMPLE - fictional company, not a client job (Splise demo)'

def banner(c, w, h):
    c.setFillColorRGB(0.95, 0.95, 0.95); c.rect(0, h - 22, w, 22, fill=1, stroke=0)
    c.setFillColorRGB(0.35, 0.35, 0.35); c.setFont('Helvetica', 8); c.drawCentredString(w / 2, h - 14, BANNER)

def sample1():
    p = os.path.join(OUT, 'hollow-oak-po-24-1187.pdf')
    c = canvas.Canvas(p, pagesize=letter); w, h = letter
    banner(c, w, h)
    c.setFillColorRGB(0.12, 0.22, 0.16); c.setFont('Helvetica-Bold', 18); c.drawString(0.75*inch, h-1.0*inch, 'HOLLOW OAK BUILDERS')
    c.setFillColorRGB(0, 0, 0); c.setFont('Helvetica', 9)
    for i, t in enumerate(['410 Example Mill Rd', 'Fairhaven, OR 97099', 'Office (555) 010-4410', 'purchasing@hollowoak.example']):
        c.drawString(0.75*inch, h-1.25*inch-i*12, t)
    c.setFont('Helvetica-Bold', 22); c.drawRightString(w-0.75*inch, h-1.0*inch, 'PURCHASE ORDER')
    c.setFont('Helvetica', 10)
    meta = [('PO Number', '24-1187'), ('PO Date', '11/24/2026'), ('Required', '12/02/2026 AM'), ('Job', 'Cedar Hollow Lot 14')]
    for i, (k, v) in enumerate(meta):
        c.drawRightString(w-2.1*inch, h-1.35*inch-i*14, k + ':'); c.drawString(w-2.0*inch, h-1.35*inch-i*14, v)
    y = h-2.6*inch
    c.setFont('Helvetica-Bold', 10); c.drawString(0.75*inch, y, 'VENDOR'); c.drawString(4.2*inch, y, 'SHIP TO')
    c.setFont('Helvetica', 10)
    for i, t in enumerate(['Demo Yard - Main Yard', 'Attn: Contractor Desk']): c.drawString(0.75*inch, y-14-i*13, t)
    for i, t in enumerate(['Hollow Oak Builders - Lot 14', '2218 Larch Loop', 'Fairhaven, OR 97099', 'Site contact: Dana R. (555) 010-7714']): c.drawString(4.2*inch, y-14-i*13, t)
    y -= 1.2*inch
    cols = [0.75, 1.15, 2.35, 5.9, 6.6]
    c.setFillColorRGB(0.12, 0.22, 0.16); c.rect(0.7*inch, y-4, w-1.4*inch, 18, fill=1, stroke=0)
    c.setFillColorRGB(1, 1, 1); c.setFont('Helvetica-Bold', 9)
    for x, t in zip(cols, ['LN', 'ITEM #', 'DESCRIPTION', 'QTY', 'UOM']): c.drawString(x*inch, y+1, t)
    c.setFillColorRGB(0, 0, 0); c.setFont('Helvetica', 9.5)
    lines = [
        ('SPF2408', '2x4x8 SPF #2&Btr', '160', 'EA'),
        ('SPF2616', '2x6x16 SPF #2&Btr', '48', 'EA'),
        ('DF21014', '2x10x14 Doug Fir #2', '22', 'EA'),
        ('HO-OSB716', '7/16" OSB sheathing 4x8', '64', 'SHT'),
        ('PLY2332TG', '23/32 T&G plywood subfloor 4x8', '30', 'SHT'),
        ('', 'LVL 1-3/4" x 11-7/8" x 20\'', '2', 'PC'),
        ('JH210', 'Joist hanger 2x10 galv', '36', 'EA'),
        ('HO-16D', '16d vinyl sinkers 50# box', '2', 'BX'),
        ('ADH10', 'Subfloor adhesive 28 oz', '24', 'TUBE'),
    ]
    for i, (sku, d, q, u) in enumerate(lines):
        yy = y - 20 - i*18
        if i % 2: c.setFillColorRGB(0.95, 0.96, 0.95); c.rect(0.7*inch, yy-5, w-1.4*inch, 18, fill=1, stroke=0); c.setFillColorRGB(0, 0, 0)
        for x, t in zip(cols, [str(i+1), sku, d, q, u]): c.drawString(x*inch, yy, t)
    yy = y - 20 - len(lines)*18 - 20
    c.setFont('Helvetica', 9)
    for i, t in enumerate(['Notes: Deliver to rear of lot, forklift access from Larch Loop. Call site contact 30 min out.', 'Price per current contractor price sheet. Please confirm any substitutions before shipping.', '', 'Authorized by: J. Whitlow, Purchasing']):
        c.drawString(0.75*inch, yy - i*13, t)
    c.save(); return p

def sample4():
    p = os.path.join(OUT, 'tall-timber-ttr-0459.pdf')
    c = canvas.Canvas(p, pagesize=letter); w, h = letter
    banner(c, w, h)
    c.setFont('Times-Bold', 20); c.drawString(0.8*inch, h-1.0*inch, 'Tall Timber Remodeling')
    c.setFont('Times-Italic', 10); c.drawString(0.8*inch, h-1.2*inch, 'kitchens - decks - additions   |   (555) 010-0459   |   orders@talltimber.example')
    c.setLineWidth(1.2); c.line(0.8*inch, h-1.32*inch, w-0.8*inch, h-1.32*inch)
    c.setFont('Times-Bold', 14); c.drawString(0.8*inch, h-1.7*inch, 'MATERIAL REQUEST / PO  TTR-0459')
    c.setFont('Times-Roman', 11)
    rows = [('Date:', 'Nov 27 2026'), ('Deliver to:', 'Okafor residence, 731 Quillfeather Dr, Fairhaven OR'), ('Needed:', 'Tue 12/1 - RUSH, deck rebuild'), ('Contact:', 'Sam  (555) 010-8890')]
    for i, (k, v) in enumerate(rows):
        c.drawString(0.8*inch, h-2.0*inch-i*15, k); c.drawString(1.8*inch, h-2.0*inch-i*15, v)
    y = h-3.1*inch
    c.setFont('Times-Bold', 11)
    for x, t in [(0.8, 'Qty'), (1.5, 'Unit'), (2.2, 'Part #'), (3.3, 'Description')]: c.drawString(x*inch, y, t)
    c.line(0.8*inch, y-4, w-0.8*inch, y-4)
    c.setFont('Times-Roman', 11)
    lines = [
        ('40', 'pc', 'TT-99812', 'composite deck board 5/4x6x16 grey'),
        ('2', 'units', '', '2x4x10'),
        ('500', 'BF', '', 'PT 2x8x16 joists'),
        ('8', '', '', 'ACQ 4x4x10 posts'),
        ('8', 'ea', '', 'post base 4x4 adjustable'),
        ('1', 'bx', '', 'hurricane ties'),
        ('4', 'bx', '', '3" deck screws 5 lb'),
        ('12', 'bags', '', '60# concrete'),
        ('30', 'pcs', '', '2x4 blocking'),
    ]
    for i, (q, u, sku, d) in enumerate(lines):
        yy = y - 22 - i*19
        for x, t in [(0.8, q), (1.5, u), (2.2, sku), (3.3, d)]: c.drawString(x*inch, yy, t)
        c.setStrokeColorRGB(0.8, 0.8, 0.8); c.line(0.8*inch, yy-6, w-0.8*inch, yy-6); c.setStrokeColorRGB(0, 0, 0)
    yy = y - 22 - len(lines)*19 - 26
    c.setFont('Times-Italic', 10.5)
    c.drawString(0.8*inch, yy, 'Old deck boards were the grey composite - match if you have it, otherwise call me. Thanks, Sam')
    c.save(); return p

def sample2():
    p = os.path.join(OUT, 'brightwater-email.txt')
    txt = """From: Mike Tran <mike@brightwater-framing.example>
To: orders@demoyard.example
Date: Wed, 25 Nov 2026 06:42
Subject: order for maple ct - thurs AM

[SAMPLE - fictional company, not a client job (Splise demo)]

hey guys can u get this out to 88 Maple Ct (Hendley job) thurs am, before 9 if possible. PO# BWF-3391

120 - 2x4 92 5/8 studs
40 2x6-16 #2
24 2x4-12
25 sht 7/16 osb
640 bf 2x8x12 PT
6 bx 3" deck screws 5#
10 bags 80# concrete
2 rolls housewrap 9x150
3/4 t&g x 18 sht
1/2 rebar 20' x 30

thx
Mike
Brightwater Framing
(555) 010-2231
"""
    open(p, 'w').write(txt); return p

def sample3():
    p = os.path.join(OUT, 'larkspur-po-7712-scan.jpg')
    W, H = 1275, 1650
    img = Image.new('L', (W, H), 250)
    d = ImageDraw.Draw(img)
    mono = '/usr/share/fonts/truetype/sand-box/google/Courier Prime/CourierPrime-Regular.ttf'
    sans = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
    sansb = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
    F = lambda f, s: ImageFont.truetype(f, s)
    d.rectangle([0, 0, W, 34], fill=232); d.text((W//2, 17), BANNER, font=F(sans, 18), fill=80, anchor='mm')
    d.text((80, 80), 'LARKSPUR CUSTOM HOMES', font=F(sansb, 40), fill=30)
    d.text((80, 132), '1290 Fern Gully Rd  -  Fairhaven OR 97099  -  (555) 010-7712', font=F(sans, 20), fill=50)
    d.rectangle([840, 70, 1195, 180], outline=40, width=3)
    d.text((860, 82), 'PURCHASE ORDER', font=F(sansb, 26), fill=30)
    d.text((860, 122), 'No.  7712', font=F(mono, 30), fill=20)
    d.text((80, 220), 'To:  Demo Yard', font=F(mono, 26), fill=25)
    d.text((80, 258), 'Date:  11/23/2026', font=F(mono, 26), fill=25)
    d.text((640, 220), 'Ship to:  15 Wren Hollow Ct', font=F(mono, 26), fill=25)
    d.text((640, 258), '          Fairhaven OR (Lot 3)', font=F(mono, 26), fill=25)
    d.text((80, 296), 'Phase:  drywall + interior trim', font=F(mono, 26), fill=25)
    top = 370
    d.rectangle([70, top, W-70, top+46], fill=215)
    for x, t in [(90, 'QTY'), (220, 'U/M'), (340, 'DESCRIPTION')]: d.text((x, top+10), t, font=F(sansb, 22), fill=20)
    lines = [('60', 'sht', '1/2" drywall 4x12 reg'), ('30', 'sht', '5/8 type X 4x8'), ('14', 'sht', '1/2 MR greenboard 4x8'),
             ('40', 'pc', 'casing 2-1/4 colonial primed FJ 7\''), ('400', 'LF', 'base 3-1/4 primed FJ 16\''), ('20', 'pc', '1/4 round primed 8\''),
             ('2', 'bx', 'drywall screws 1-5/8 25#'), ('12', 'pail', 'all purpose joint compound 4.5 gal'), ('6', 'roll', 'paper tape 500\''), ('30', 'pc', 'corner bead 8\'')]
    for i, (q, u, desc) in enumerate(lines):
        y = top + 62 + i*56
        d.text((90, y), q, font=F(mono, 28), fill=20); d.text((220, y), u, font=F(mono, 28), fill=20); d.text((340, y), desc, font=F(mono, 28), fill=20)
        d.line([70, y+44, W-70, y+44], fill=190, width=2)
    y = top + 62 + len(lines)*56 + 40
    d.text((80, y), 'Approved:', font=F(sans, 22), fill=40)
    # a hand-signed scribble
    pts = [(220 + k*6, y + 14 + int(10*__import__('math').sin(k/2.3))) for k in range(45)]
    d.line(pts, fill=40, width=3)
    d.text((80, y+60), 'Please call before substituting.  Gate code 4471.', font=F(mono, 24), fill=30)
    # make it look scanned: slight rotation, uneven lighting, noise, blur, jpeg
    img = img.rotate(-1.3, resample=Image.BICUBIC, expand=False, fillcolor=245)
    random.seed(7)
    px = img.load()
    for yy in range(H):
        shade = int(10 * yy / H)
        for xx in range(0, W):
            v = px[xx, yy] - shade - (6 if xx < 40 else 0) + random.randint(-9, 9)
            px[xx, yy] = max(0, min(255, v))
    img = img.filter(ImageFilter.GaussianBlur(0.9))
    img = img.resize((int(W*0.85), int(H*0.85)), Image.BILINEAR)
    img.convert('RGB').save(p, 'JPEG', quality=55)
    return p

if __name__ == '__main__':
    for f in (sample1, sample2, sample3, sample4): print(f())
