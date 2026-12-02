#!/usr/bin/env python3
"""Cut the figures the deck shows out of the PDFs in sauropod/papers/ into img/,
and write their pixel sizes to js/dims.js.

A box is (left, top, right, bottom) as fractions of the page. It only has to be
roughly right: each crop is trimmed to its ink, so a box can include white margin
but must not include text. Needs poppler (pdftoppm) and Pillow.

  python3 tools/crop_figs.py          # all
  python3 tools/crop_figs.py gill     # names containing this
"""
import os, sys, json, subprocess, tempfile
from PIL import Image, ImageChops
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from papers import pdf, HERE
OUT = os.path.join(HERE, '..', 'img')
DPI = 300

FIGS = {
    # 1 origins and body plans
    'pol-fig1':   ('pol20', 2, (0.03, 0.04, 0.93, 0.505)),   # stratigraphy, sauropodomorphs and flora
    'pol-fig2':   ('pol20', 4, (0.04, 0.04, 0.96, 0.785)),   # Bagualia skull and neck
    'pol-fig3':   ('pol20', 5, (0.03, 0.04, 0.93, 0.735)),   # turnover: tree, diversity, fauna, body mass
    'man10-fig1': ('man10', 3, (0.10, 0.10, 0.88, 0.455)),   # simple sauropod cladogram
    'man10-fig2': ('man10', 3, (0.10, 0.505, 0.86, 0.79)),   # titanosaur vs non-titanosaur diversity
    'man10-fig3': ('man10', 5, (0.18, 0.10, 0.82, 0.535)),   # occurrences: bones, tracks
    'man10-fig4': ('man10', 8, (0.10, 0.10, 0.93, 0.565)),   # narrow vs wide gauge
    'dem-fig6':   ('dem12', 19, (0.05, 0.10, 0.94, 0.48)),   # titanosauriforms on a time scale, synapomorphies
    'dem-fig8':   ('dem12', 29, (0.08, 0.08, 0.95, 0.26)),   # titanosauriform palaeobiogeography
    'man19-fig43': ('man19', 71, (0.05, 0.085, 0.93, 0.78)), # eusauropods on a time scale, by continent
    'man19-fig45': ('man19', 80, (0.09, 0.085, 0.90, 0.39)), # Jurassic-Cretaceous sauropod faunas map
    'mc26-fig6':  ('mc26', 14, (0.18, 0.06, 0.89, 0.825)),   # somphospondylans spreading
    'por-fig7':   ('por16', 8, (0.25, 0.05, 0.94, 0.495)),   # titanosauriform tree, colored by continent
    'por-fig8':   ('por16', 9, (0.25, 0.05, 0.97, 0.305)),   # mid-Cretaceous route via Antarctica
    'bat-fig1':   ('bat16', 3, (0.07, 0.04, 0.88, 0.47)),    # time tree with body-volume silhouettes
    'bat-fig2':   ('bat16', 3, (0.20, 0.52, 0.88, 0.75)),    # Dicraeosaurus volume models
    'bat-fig6':   ('bat16', 9, (0.10, 0.04, 0.93, 0.745)),    # centre of mass through time
    # 2 ecosystems and diet
    'uc-fig1':    ('uc24', 3, (0.04, 0.03, 0.955, 0.265)),    # Triassic climate barriers
    'uc-fig3':    ('uc24', 8, (0.05, 0.03, 0.95, 0.485)),    # latitude, climate and sauropods
    'gill-fig2':  ('gill18', 6, (0.06, 0.08, 0.49, 0.585)),  # energy, lignin, fibre vs CO2
    'gill-fig3':  ('gill18', 7, (0.06, 0.08, 0.51, 0.59)),   # daily intake for three sauropod sizes
    'gill-fig4':  ('gill18', 7, (0.535, 0.078, 0.96, 0.58)),   # through the Mesozoic
    'win-fig1':   ('win25', 3, (0.04, 0.055, 0.96, 0.505)),   # faunas and tooth shapes
    'win-fig2':   ('win25', 4, (0.10, 0.055, 0.96, 0.665)),   # wear by clade
    'win-fig6':   ('win25', 8, (0.08, 0.055, 0.94, 0.69)),    # wear by fauna
    # 3 giant size
    'car-fig1':   ('car17', 2, (0.08, 0.03, 0.86, 0.143)),    # Patagotitan skeleton
    'car-fig3':   ('car17', 7, (0.08, 0.03, 0.89, 0.493)),    # body mass on the somphospondylan tree
    'san13-fig1': ('san13', 2, (0.03, 0.43, 0.97, 0.865)),   # original cascade model
    'san13-fig5': ('san13', 8, (0.04, 0.052, 0.97, 0.54)),   # feeding cascade with references
    'san13-fig7': ('san13', 10, (0.04, 0.052, 0.97, 0.545)),  # lung cascade with references
    'san13-fig8': ('san13', 11, (0.04, 0.052, 0.97, 0.545)),  # metabolism cascade with references
    'san13-fig4': ('san13', 7, (0.04, 0.052, 0.97, 0.48)),    # reproduction cascade with references
    'san13-fig10': ('san13', 19, (0.08, 0.052, 0.96, 0.475)), # traits mapped on the tree
    'san11-fig2': ('san11', 4, (0.06, 0.06, 0.97, 0.35)),    # fibrolamellar bone forming
    'san11-fig4': ('san11', 6, (0.53, 0.06, 0.95, 0.30)),    # one annual cycle
    'san11-fig8': ('san11', 19, (0.05, 0.06, 0.97, 0.525)),  # Mamenchisaurus ulna, 26 cycles
    'san11-fig9': ('san11', 20, (0.05, 0.06, 0.86, 0.47)),   # Apatosaurus growth record
    'san11-fig10': ('san11', 21, (0.50, 0.06, 0.96, 0.283)), # growth rate vs body mass
    'sil-fig1':   ('sil25', 2, (0.07, 0.548, 0.50, 0.805)),   # sampled sauropods
    'sil-fig4':   ('sil25', 6, (0.05, 0.06, 0.96, 0.74)),    # stress, body weight on the femur
    'sil-fig5':   ('sil25', 7, (0.05, 0.06, 0.96, 0.805)),   # stress, muscles pulling
    # 4 nests, tracks, physiology
    'fio-fig6':   ('fio12', 9, (0.05, 0.03, 0.95, 0.435)),   # Yellowstone vs Sanagasta
    'fio-fig15':  ('fio12', 18, (0.05, 0.04, 0.96, 0.805)),  # clutches
    'fio-fig17':  ('fio12', 21, (0.15, 0.08, 0.81, 0.455)),  # hydrothermal setting reconstructed
    'bla-fig5':   ('bla25', 13, (0.10, 0.07, 0.97, 0.47)),   # track shapes
    'bla-fig6':   ('bla25', 13, (0.10, 0.54, 0.98, 0.805)),  # tracksite orthomosaic
    'bla-fig21':  ('bla25', 38, (0.10, 0.08, 0.92, 0.815)),  # a sauropod trackway
    'bla-fig29':  ('bla25', 53, (0.08, 0.08, 0.96, 0.485)),  # trackway directions
}


def render(key, page, dpi, d):
    base = os.path.join(d, f'{key}-{page}-{dpi}')
    if not os.path.exists(base + '.png'):
        subprocess.run(['pdftoppm', '-r', str(dpi), '-png', '-f', str(page), '-l', str(page), '-singlefile', pdf(key), base],
                       check=True, stderr=subprocess.DEVNULL)
    return Image.open(base + '.png').convert('RGB')


def trim(im, pad=8):
    bg = Image.new('RGB', im.size, (255, 255, 255))
    diff = ImageChops.difference(im, bg).convert('L').point(lambda v: 255 if v > 22 else 0)
    box = diff.getbbox()
    if not box: return im
    l, t, r, b = box
    return im.crop((max(0, l - pad), max(0, t - pad), min(im.width, r + pad), min(im.height, b + pad)))


def main():
    want = sys.argv[1] if len(sys.argv) > 1 else ''
    os.makedirs(OUT, exist_ok=True)
    dims_path = os.path.join(HERE, '..', 'js', 'dims.js')
    dims = {}
    if os.path.exists(dims_path):
        t = open(dims_path).read(); dims = json.loads(t[t.index('{'):t.rindex('}') + 1])
    with tempfile.TemporaryDirectory() as d:
        for name, (key, page, box) in FIGS.items():
            if want not in name: continue
            im = render(key, page, DPI, d)
            W, H = im.size; l, t, r, b = box
            c = trim(im.crop((int(l * W), int(t * H), int(r * W), int(b * H))))
            if c.width > 2400: c = c.resize((2400, round(c.height * 2400 / c.width)), Image.LANCZOS)
            c.save(os.path.join(OUT, name + '.jpg'), quality=85)
            dims[name + '.jpg'] = list(c.size)
            print(name, c.size)
    with open(dims_path, 'w') as f:
        f.write('/* Pixel sizes of the pictures in img/, written by the tools. */\nwindow.DIMS = ' + json.dumps(dims, sort_keys=True) + ';\n')


main()
