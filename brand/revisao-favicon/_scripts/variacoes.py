import os
from PIL import Image, ImageDraw, ImageFont
OUT = os.path.join(os.path.dirname(__file__), '..', 'teste-variacoes')
TINTA, CAFE, BIO, PAPEL = '#1E1A14', '#E38D3D', '#51B67A', '#FAF8F5'
PITCH = 96  # distância entre o topo de uma barra e o da próxima (mantida)

# nome: (barra longa, barra curta, altura da barra, raio do tile)
VAR = {
    'revisada':   (216, 140, 64, 108),
    'A-leve':     (232, 150, 58, 96),
    'B-media':    (248, 160, 56, 88),
    'C-forte':    (264, 172, 52, 80),
}

def geom(longa, curta, h):
    L = 256 - longa / 2; R = L + longa
    y0 = 256 - (3 * PITCH + h) / 2
    return [(L, y0, longa, CAFE), (R - curta, y0 + PITCH, curta, BIO),
            (L, y0 + 2 * PITCH, curta, BIO), (L, y0 + 3 * PITCH, longa, CAFE)], h

def svg(nome, longa, curta, h, rx):
    barras, h = geom(longa, curta, h)
    r = ''.join(f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" rx="{h/2:g}" fill="{c}"/>' for x, y, w, c in barras)
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><rect width="512" height="512" rx="{rx}" fill="{TINTA}"/>{r}</svg>'
    open(os.path.join(OUT, f'favicon-{nome}.svg'), 'w').write(s)

def render(px, longa, curta, h, rx, ss=8):
    S = px * ss; k = S / 512
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, S - 1, S - 1], radius=rx * k, fill=TINTA)
    barras, h = geom(longa, curta, h)
    for x, y, w, c in barras:
        d.rounded_rectangle([x * k, y * k, (x + w) * k - 1, (y + h) * k - 1], radius=h / 2 * k, fill=c)
    return im.resize((px, px), Image.LANCZOS)

try:
    F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 22)
    f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', 15)
except OSError:
    F = f = ImageFont.load_default()

col, big = 300, 240
sheet = Image.new('RGB', (40 + col * len(VAR), 470), PAPEL); d = ImageDraw.Draw(sheet)
for i, (nome, (lo, cu, h, rx)) in enumerate(VAR.items()):
    svg(nome, lo, cu, h, rx)
    x = 40 + i * col
    d.text((x, 24), nome, font=F, fill=TINTA)
    d.text((x, 54), f'barra {lo}×{h} · canto {rx}', font=f, fill='#6B645A')
    im = render(big, lo, cu, h, rx); sheet.paste(im, (x, 90), im)
    for j, px in enumerate((64, 32, 16)):
        im = render(px, lo, cu, h, rx); sheet.paste(im, (x + j * 90 + (64 - px) // 2, 360 + (64 - px) // 2), im)
    d.text((x, 438), '64 · 32 · 16 px (prévia)', font=f, fill='#6B645A')
sheet.save(os.path.join(OUT, 'comparacao-variacoes.png'))
print('ok')
