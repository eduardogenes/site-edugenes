"""Rasterizador mínimo de SVG para os ícones edugenes (só <rect> com rx, como os da marca).

Por que não supersampling + LANCZOS: o LANCZOS realça bordas (ringing) e "inventa" meio-tom.
Aqui cada forma vira uma máscara desenhada em S× a resolução final e reduzida com BOX,
ou seja, cobertura de área exata por pixel, que é o que um navegador faz ao pintar o SVG.
Composição em sRGB (Image.alpha_composite), também como no navegador.

Uso: python3 raster.py entrada.svg saida.png TAMANHO
"""
import re
import sys
from PIL import Image, ImageDraw

RECT = re.compile(r"<rect\b([^>]*?)/?>")
ATTR = re.compile(r'([a-zA-Z-]+)="([^"]*)"')


def parse_svg(text):
    vb = re.search(r'viewBox="([^"]+)"', text).group(1).split()
    vbw, vbh = float(vb[2]), float(vb[3])
    rects = []
    for m in RECT.finditer(text):
        a = dict(ATTR.findall(m.group(1)))
        rects.append({
            "x": float(a.get("x", 0)), "y": float(a.get("y", 0)),
            "w": float(a["width"]), "h": float(a["height"]),
            "rx": float(a.get("rx", a.get("ry", 0))),
            "fill": a["fill"],
        })
    return vbw, vbh, rects


def hex_rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def render(svg_text, size, ss=None):
    vbw, vbh, rects = parse_svg(svg_text)
    if ss is None:
        # supersampling da MÁSCARA (não da imagem): >= 4096 px de lado na máscara
        ss = max(8, -(-4096 // size))
    k = size / vbw * ss
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    for r in rects:
        big = Image.new("L", (size * ss, size * ss), 0)
        d = ImageDraw.Draw(big)
        x0, y0 = round(r["x"] * k), round(r["y"] * k)
        x1, y1 = round((r["x"] + r["w"]) * k), round((r["y"] + r["h"]) * k)
        rad = min(r["rx"] * k, (x1 - x0) / 2, (y1 - y0) / 2)
        if rad > 0:
            d.rounded_rectangle([x0, y0, x1 - 1, y1 - 1], radius=round(rad), fill=255)
        else:
            d.rectangle([x0, y0, x1 - 1, y1 - 1], fill=255)
        mask = big.resize((size, size), Image.BOX)
        layer = Image.new("RGBA", (size, size), hex_rgb(r["fill"]) + (255,))
        layer.putalpha(mask)
        out = Image.alpha_composite(out, layer)
    return out


if __name__ == "__main__":
    src, dst, n = sys.argv[1], sys.argv[2], int(sys.argv[3])
    render(open(src, encoding="utf-8").read(), n).save(dst, optimize=True)
