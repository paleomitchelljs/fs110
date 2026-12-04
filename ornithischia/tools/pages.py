#!/usr/bin/env python3
"""Contact sheet of PDF pages with a 10% grid, for reading crop boxes by eye.
  python3 tools/pages.py out.png key:page key:page ...   (3 across)"""
import sys, os, subprocess, tempfile
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from papers import pdf
out, specs = sys.argv[1], sys.argv[2:]
W = 560; tiles = []
with tempfile.TemporaryDirectory() as d:
    for s in specs:
        k, p = s.split(':')
        subprocess.run(['pdftoppm', '-r', '60', '-png', '-f', p, '-l', p, '-singlefile', pdf(k), d + '/p'], check=True, stderr=subprocess.DEVNULL)
        im = Image.open(d + '/p.png').convert('RGB'); im = im.resize((W, round(im.height * W / im.width)))
        dr = ImageDraw.Draw(im); w, h = im.size
        for i in range(1, 10):
            c = (255, 0, 0) if i % 2 == 0 else (255, 160, 160)
            dr.line([(w * i / 10, 0), (w * i / 10, h)], fill=c); dr.line([(0, h * i / 10), (w, h * i / 10)], fill=c)
            dr.text((w * i / 10 + 2, 2), str(i * 10), fill=(200, 0, 0)); dr.text((2, h * i / 10 + 2), str(i * 10), fill=(200, 0, 0))
        dr.rectangle([0, 0, 120, 14], fill=(0, 0, 0)); dr.text((3, 2), s, fill=(255, 255, 0))
        tiles.append(im)
H = max(t.height for t in tiles); cols = 3; rows = (len(tiles) + cols - 1) // cols
sheet = Image.new('RGB', (W * cols + 8 * (cols - 1), H * rows + 8 * (rows - 1)), 'white')
for i, t in enumerate(tiles): sheet.paste(t, ((i % cols) * (W + 8), (i // cols) * (H + 8)))
sheet.save(out)
