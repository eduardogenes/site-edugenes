"""Gera tudo da revisão do favicon edugenes a partir das geometrias abaixo.

    python3 brand/revisao-favicon/_scripts/gerar.py

Saída em brand/revisao-favicon/. Não toca em public/, src/, brand/svg nem brand/png.
"""
import json
import os
import sys

from PIL import Image, ImageDraw, ImageFont

AQUI = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(AQUI)
RAIZ = os.path.dirname(os.path.dirname(OUT))
sys.path.insert(0, AQUI)
from raster import render  # noqa: E402

TINTA, CAFE, BIO = "#1E1A14", "#E38D3D", "#51B67A"  # imutáveis (brand/README.md §7.3)
PAPEL = "#FAF8F5"


def escada(n, tile_rx, top, bar, gap, x, longa, curta, cap, tile=True):
    """Tile + 4 barras: café longa / verde curta à direita / verde curta à esquerda / café longa."""
    ys = [top + i * (bar + gap) for i in range(4)]
    barras = [
        (x, ys[0], longa, CAFE),
        (x + longa - curta, ys[1], curta, BIO),
        (x, ys[2], curta, BIO),
        (x, ys[3], longa, CAFE),
    ]
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n} {n}" width="{n}" height="{n}">']
    if tile:
        rx = f' rx="{fmt(tile_rx)}"' if tile_rx else ""
        out.append(f'<rect width="{n}" height="{n}"{rx} fill="{TINTA}"/>')
    for bx, by, bw, cor in barras:
        out.append(f'<rect x="{fmt(bx)}" y="{fmt(by)}" width="{fmt(bw)}" height="{fmt(bar)}" rx="{fmt(cap)}" fill="{cor}"/>')
    out.append("</svg>")
    return "".join(out) + "\n"


def fmt(v):
    return str(int(v)) if float(v).is_integer() else str(v)


# ---------------------------------------------------------------------------
# Geometrias
# Mestre 512: módulo de 32 u (= 1 px em 16, 2 px em 32, 3 px em 48, 4 px em 64).
# barra = 2 módulos (64), vão = 1 módulo (32): mesma razão 10:5 do original.
# ---------------------------------------------------------------------------
#
# Variação B (escolhida em 01/12/2026): listras ~15% mais compridas e ~12% mais finas,
# canto do tile menos arredondado. Passo vertical (topo a topo) mantido em 96.
MESTRE = dict(n=512, tile_rx=88, top=84, bar=56, gap=40, x=132, longa=248, curta=160, cap=28)
# Hinting por tamanho (tudo em px inteiros; topo sobe 0,5 px onde a altura do símbolo é ímpar)
# 16: a barra não pode ficar abaixo de 2 px nem a longa passar de 8 sem descentrar, então
#     o 16 fica igual ao da revisão anterior (a diferença da B some nessa grade).
H16 = dict(n=16, tile_rx=3, top=2, bar=2, gap=1, x=4, longa=8, curta=5, cap=1)
H32 = dict(n=32, tile_rx=5, top=5, bar=3, gap=3, x=8, longa=16, curta=10, cap=1.5)
H48 = dict(n=48, tile_rx=8, top=8, bar=5, gap=4, x=12, longa=24, curta=15, cap=2.5)
# Maskable: fundo cheio (sem raio) e símbolo reduzido para caber na zona segura
# (círculo de 409,6 px); ponto mais distante a ~173 px do centro.
MASK = dict(n=512, tile_rx=0, top=116, bar=46, gap=32, x=155, longa=202, curta=130, cap=23)


def salvar(nome, texto):
    with open(os.path.join(OUT, nome), "w", encoding="utf-8") as f:
        f.write(texto)


def png(img, nome):
    img.save(os.path.join(OUT, nome), optimize=True)
    return img


def main():
    svg_m = escada(**MESTRE)
    svg_16, svg_32, svg_48 = escada(**H16), escada(**H32), escada(**H48)
    svg_mask = escada(**MASK)
    svg_apple = escada(**{**MESTRE, "tile_rx": 0})  # iOS arredonda sozinho: fundo quadrado cheio
    salvar("favicon.svg", svg_m)
    salvar("favicon-16.svg", svg_16)
    salvar("favicon-32.svg", svg_32)
    salvar("favicon-48.svg", svg_48)
    salvar("icon-512-maskable.svg", svg_mask)

    # pequenos: desenhados na grade exata, a partir do SVG dedicado do tamanho
    p16 = png(render(svg_16, 16, ss=16), "favicon-16.png")
    p32 = png(render(svg_32, 32, ss=16), "favicon-32.png")
    p48 = png(render(svg_48, 48, ss=16), "favicon-48.png")
    # 64 e maiores: do mestre (64 = módulo de 4 px, cai inteiro na grade)
    png(render(svg_m, 64), "favicon-64.png")
    p180 = png(render(svg_apple, 180).convert("RGB"), "apple-touch-icon.png")
    png(render(svg_m, 192), "icon-192.png")
    png(render(svg_m, 512), "icon-512.png")
    png(render(svg_mask, 512).convert("RGB"), "icon-512-maskable.png")

    comparacao(p16, p32, p48, p180)
    manifest()
    relatorio_numeros(p16, p32, p48)


# ---------------------------------------------------------------------------
def fonte(tam, mono=False):
    cands = ["/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"] if mono else []
    cands += ["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"]
    for c in cands:
        if os.path.exists(c):
            return ImageFont.truetype(c, tam)
    return ImageFont.load_default()


def comparacao(p16, p32, p48, p180):
    antes = {
        16: Image.open(os.path.join(RAIZ, "public/favicon-16.png")).convert("RGBA"),
        32: Image.open(os.path.join(RAIZ, "public/favicon-32.png")).convert("RGBA"),
        48: Image.open(os.path.join(RAIZ, "brand/png/favicon-48.png")).convert("RGBA"),
        180: Image.open(os.path.join(RAIZ, "public/apple-touch-icon.png")).convert("RGBA"),
    }
    depois = {16: p16, 32: p32, 48: p48, 180: p180.convert("RGBA")}
    AMP = 192  # lado da ampliação NEAREST
    M, GAP_COL, ROW_H = 48, 40, 290
    larg_cols = [16 + 16 + AMP, 32 + 16 + AMP, 48 + 16 + AMP, 180]
    W = M + 130 + sum(larg_cols) + GAP_COL * 3 + M
    H = 110 + ROW_H * 2 + 70
    sheet = Image.new("RGB", (W, H), PAPEL)
    d = ImageDraw.Draw(sheet)
    tinta = (0x1E, 0x1A, 0x14)
    cinza = (0x6B, 0x63, 0x58)
    d.text((M, 30), "edugenes · favicon, antes e depois (variação B)", font=fonte(26), fill=tinta)
    d.text((M, 66), "tamanho real à esquerda de cada par; ampliação pixel a pixel (NEAREST) à direita", font=fonte(15, True), fill=cinza)
    for r, (rot, imgs) in enumerate([("ANTES", antes), ("DEPOIS", depois)]):
        y0 = 110 + r * ROW_H
        d.text((M, y0 + 90), rot, font=fonte(22), fill=tinta)
        if r == 1:
            d.line([(M, y0 - 12), (W - M, y0 - 12)], fill=(0xE4, 0xDF, 0xD6), width=2)
        x = M + 130
        for i, n in enumerate([16, 32, 48, 180]):
            im = imgs[n]
            if n != 180:
                sheet.paste(im, (x, y0 + 20), im)
                amp = im.resize((AMP, AMP), Image.NEAREST)
                sheet.paste(amp, (x + n + 16, y0 + 20), amp)
                d.text((x, y0 + 20 + AMP + 14), f"{n} px  (×{AMP // n})", font=fonte(15, True), fill=cinza)
            else:
                sheet.paste(im, (x, y0 + 20), im)
                d.text((x, y0 + 20 + AMP + 14), "180 px  apple-touch", font=fonte(15, True), fill=cinza)
            x += larg_cols[i] + GAP_COL
    d.text((M, H - 46), "fundo #FAF8F5 (papel). Antes: public/ e brand/png/. Depois: brand/revisao-favicon/.", font=fonte(14, True), fill=cinza)
    sheet.save(os.path.join(OUT, "comparacao.png"), optimize=True)


def manifest():
    m = json.load(open(os.path.join(RAIZ, "public/site.webmanifest"), encoding="utf-8"))
    m["icons"] = [
        {"src": "/icon-192.png", "sizes": "192x192", "type": "image/png"},
        {"src": "/icon-512.png", "sizes": "512x512", "type": "image/png"},
        {"src": "/icon-512-maskable.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"},
    ]
    with open(os.path.join(OUT, "site.webmanifest"), "w", encoding="utf-8") as f:
        f.write(json.dumps(m, indent=2, ensure_ascii=False) + "\n")


# ---------------------------------------------------------------------------
def lum(hexcor):
    c = [int(hexcor.lstrip("#")[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    c = [v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]


def contraste(a, b):
    la, lb = sorted([lum(a), lum(b)], reverse=True)
    return (la + 0.05) / (lb + 0.05)


def meio_tons(img):
    """Pixels opacos cuja cor não é nenhuma das 3 da marca (borrão/antisserrilhado)."""
    puros = {(0x1E, 0x1A, 0x14), (0xE3, 0x8D, 0x3D), (0x51, 0xB6, 0x7A)}
    tot = 0
    b = img.tobytes()
    for i in range(0, len(b), 4):
        if b[i + 3] == 255 and tuple(b[i:i + 3]) not in puros:
            tot += 1
    return tot


def relatorio_numeros(p16, p32, p48):
    print("contraste WCAG:")
    for a, b in [(CAFE, TINTA), (BIO, TINTA), (CAFE, BIO), (TINTA, "#FFFFFF"), (TINTA, PAPEL),
                 (TINTA, "#202124"), (TINTA, "#35363A"), (CAFE, "#FFFFFF"), (BIO, "#FFFFFF")]:
        print(f"  {a} x {b}: {contraste(a, b):.2f}")
    antes16 = Image.open(os.path.join(RAIZ, "public/favicon-16.png")).convert("RGBA")
    antes32 = Image.open(os.path.join(RAIZ, "public/favicon-32.png")).convert("RGBA")
    antes48 = Image.open(os.path.join(RAIZ, "brand/png/favicon-48.png")).convert("RGBA")
    for n, a, b in [(16, antes16, p16), (32, antes32, p32), (48, antes48, p48)]:
        print(f"pixels de meio-tom {n}px: antes {meio_tons(a)}  depois {meio_tons(b)}")


if __name__ == "__main__":
    main()
