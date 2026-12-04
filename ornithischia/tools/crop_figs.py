#!/usr/bin/env python3
"""Cut the figures the deck shows out of the PDFs in ornithischia/papers/ into img/,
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
    # 1 Ornithischia and the small groups
    'nor22-fig1':  ('nor22', 2, (0.03, 0.42, 0.945, 0.797)),   # hypotheses for where ornithischians sit
    'nor22-fig7':  ('nor22', 15, (0.03, 0.075, 0.945, 0.795)),  # body plans: Silesaurus, Lutungutali, Eocursor
    'mb12-fig1':   ('mb12', 4, (0.02, 0.06, 0.97, 0.34)),     # quadrupedality evolved several times
    'mb12-fig2':   ('mb12', 5, (0.03, 0.05, 0.97, 0.452)),    # girdles and limbs
    'mb12-fig3':   ('mb12', 6, (0.03, 0.05, 0.97, 0.385)),    # stances and predicted trackways
    'nab16-fig9':  ('nab16', 12, (0.06, 0.535, 0.98, 0.85)), # bite force mapped on the tree
    'nab16-fig10': ('nab16', 15, (0.06, 0.1, 0.95, 0.598)),  # thyreophoran jaw muscles
    'nab16-fig12': ('nab16', 18, (0.06, 0.09, 0.48, 0.65)),   # marginocephalian jaw muscles
    'god14-fig1':  ('god14', 2, (0.03, 0.235, 0.97, 0.615)),    # Kulindadromeus skeleton
    'god14-fig2':  ('god14', 3, (0.07, 0.42, 0.97, 0.87)),    # scales and filaments
    'god14-fig3':  ('god14', 4, (0.37, 0.33, 0.97, 0.70)),    # featherlike structures    # reconstruction
    'cha20-fig1':  ('cha20', 4, (0.10, 0.04, 0.885, 0.75)),    # what is known of growth and eggs, by group
    'knell12-fig1': ('knell12', 2, (0.03, 0.06, 0.92, 0.53)), # exaggerated structures in fossils
    # 2 thyreophorans
    'mal11-fig2':  ('mal11', 3, (0.1, 0.065, 0.8, 0.42)),    # impact geometries of a spike
    'mal11-fig6':  ('mal11', 15, (0.05, 0.06, 0.97, 0.80)),   # tail-tip speed and arc
    'arb22-fig1':  ('arb22', 2, (0.03, 0.06, 0.93, 0.545)),   # Zuul: injured flank osteoderms
    'arb22-fig2':  ('arb22', 4, (0.20, 0.06, 0.84, 0.565)),   # healed and normal osteoderms
    'bro17-fig1':  ('bro17', 4, (0.05, 0.085, 0.50, 0.47)),    # Borealopelta photographs
    'bro17-fig4':  ('bro17', 8, (0.085, 0.105, 0.635, 0.56)),  # countershading vs body mass
    'bro17-fig2':  ('bro17', 5, (0.05, 0.085, 0.97, 0.78)),    # Borealopelta line drawing, keratin
    # 3 ornithopods
    'ser25-fig2':  ('ser25', 12, (0.03, 0.04, 0.93, 0.73)),   # midline crest and spike row
    'ser25-fig3':  ('ser25', 14, (0.03, 0.02, 0.93, 0.73)),   # hooves
    'ser25-fig1':  ('ser25', 11, (0.06, 0.08, 0.93, 0.49)),  # mummy zone map
    'ser25-fig4':  ('ser25', 15, (0.06, 0.10, 0.93, 0.565)),  # clay template
    'arb15-fig4':  ('arb15', 7, (0.10, 0.278, 0.92, 0.825)),  # tail club built stepwise, on the tree
    'woo15-fig2':  ('woo15', 9, (0.08, 0.05, 0.97, 0.8)),    # Maiasaura growth curves
    'woo15-fig6':  ('woo15', 14, (0.08, 0.05, 0.75, 0.35)),   # survivorship
    'hj26-fig1':   ('hj26', 2, (0.03, 0.06, 0.5, 0.305)),     # Maiasaura adult and young
    'hj26-fig2':   ('hj26', 2, (0.03, 0.34, 0.5, 0.605)),     # juvenile vs adult wear
    'paik20-fig1': ('paik20', 2, (0.03, 0.065, 0.97, 0.42)),   # tracksite
    'paik20-fig7': ('paik20', 7, (0.08, 0.08, 0.90, 0.40)),   # parallel trackways, reconstructed
    'fri09-fig3':  ('fri09', 6, (0.1, 0.1, 0.9, 0.375)),   # uplands and lowlands localities
    'fri09-fig7':  ('fri09', 15, (0.1, 0.095, 0.48, 0.4)),   # how far they could have moved
    'ter20-fig1':  ('ter20', 4, (0.05, 0.05, 0.90, 0.54)),    # Sr isoscape of Alberta
    'ter20-fig2':  ('ter20', 5, (0.08, 0.05, 0.9, 0.615)),    # Sr results by taxon
    'dru21-fig1':  ('dru21', 3, (0.05, 0.105, 0.97, 0.47)),    # Prince Creek: place and darkness
    'dru21-fig2':  ('dru21', 4, (0.08, 0.105, 0.92, 0.556)),    # perinatal bones
    'dru21-fig5':  ('dru21', 7, (0.08, 0.12, 0.645, 0.46)),    # breeding calendar
    'snow21-fig1': ('snow21', 2, (0.03, 0.11, 0.62, 0.37)),   # dinosaurs in the snow
    'vav14-fig4':  ('vav14', 5, (0.03, 0.04, 0.45, 0.42)),    # polar palaeogeography
    # 4 ceratopsians
    'nab23-fig2':  ('nab23', 3, (0.03, 0.04, 0.48, 0.43)),    # ceratopsian skulls
    'nab23-fig3':  ('nab23', 4, (0.03, 0.06, 0.48, 0.265)),    # Triceratops locking horns
    'nab23-fig5':  ('nab23', 6, (0.5, 0.05, 0.97, 0.43)),    # predentary and beak
    'nab23-fig8':  ('nab23', 10, (0.03, 0.06, 0.7, 0.81)),   # Triceratops jaw muscles
    'hed14-fig2':  ('hed14', 3, (0.05, 0.07, 0.97, 0.33)),    # the Psittacosaurus block
    'hed14-fig10': ('hed14', 13, (0.03, 0.7, 0.97, 0.83)),   # juveniles aligned by a flow
    'hone16-fig1': ('hone16', 2, (0.05, 0.07, 0.95, 0.28)),   # Protoceratops size classes
    'hone16-fig2': ('hone16', 4, (0.05, 0.07, 0.95, 0.3)),   # skull shape with age
    'hone16-fig4': ('hone16', 6, (0.05, 0.60, 0.95, 0.82)),   # frill allometry
    'hone16-fig5': ('hone16', 8, (0.03, 0.07, 0.97, 0.8)),   # display restoration
    'chiba15-fig2': ('chiba15', 4, (0.13, 0.10, 0.49, 0.90)), # Centrosaurus quarry map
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
            if c.width > 1600: c = c.resize((1600, round(c.height * 1600 / c.width)), Image.LANCZOS)
            c.save(os.path.join(OUT, name + ".jpg"), quality=76)
            dims[name + '.jpg'] = list(c.size)
            print(name, c.size)
    with open(dims_path, 'w') as f:
        f.write('/* Pixel sizes of the pictures in img/, written by the tools. */\nwindow.DIMS = ' + json.dumps(dims, sort_keys=True) + ';\n')


main()
