#!/usr/bin/env python3
"""Fetch restorations, photos and published figures from Wikimedia Commons into img/
and add their sizes to js/dims.js. Credits go in the captions (js/content.js).

  python3 tools/photos.py            # all
  python3 tools/photos.py life-      # names containing this
"""
import os, io, sys, json, time, subprocess, urllib.parse
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'img')
UA = 'fs110-deck/1.0 (educational slides)'

# file name: (Commons file title, artist, license, width)
PHOTOS = {
    # whole animals, roughly up the tree
    'life-plateosaurus.jpg':   ('Plateosaurus BW.jpg', 'Nobu Tamura', 'CC BY 3.0', 800),
    'life-vulcanodon.jpg':     ('Vulcanodon NT.jpg', 'Nobu Tamura', 'CC BY-SA 3.0', 600),
    'skel-bagualia.jpg':       ('Bagualia alba (skeletal reconstruction).png', 'K. L. Gomez, J. L. Carballido & D. Pol', 'CC BY 4.0', 1600),
    'life-mamenchisaurus.jpg': ('Mamenchisaurus sanjiangensis.png', 'Connor Ashbridge', 'CC BY 4.0', 1600),
    'life-turiasaurus.jpg':    ('Turia wiki.jpg', 'Mario Lanzas', 'CC BY-SA 4.0', 1000),
    'life-apatosaurus.jpg':    ('Apatosaurus louisae.png', 'Connor Ashbridge', 'CC BY 4.0', 1600),
    'life-amargasaurus.jpg':   ('Amargasaurus reconstruction.jpg', 'Mario Lanzas', 'CC BY-SA 4.0', 1600),
    'life-camarasaurus.jpg':   ('Camarasaurus supremus life reconstruction.png', 'Connor Ashbridge', 'CC BY 4.0', 1600),
    'life-giraffatitan.jpg':   ('Giraffatitan brancai.png', 'Connor Ashbridge', 'CC BY 4.0', 1400),
    'life-patagotitan.jpg':    ('Patagotitan restoration 2019.jpg', 'Mario Lanzas', 'CC BY-SA 4.0', 1785),
    'life-diamantinasaurus.jpg': ('Diamantinasaurus reconstruction. 2021.jpg', 'Mario Lanzas', 'CC BY-SA 4.0', 1239),
    'life-saltasaurus.jpg':    ('Saltasaurus loricatus.jpg', 'Nobu Tamura', 'CC BY 3.0', 600),
    # published figures on Commons
    'otero-bodyplan.jpg':      ('Sauropodomorph body plan cladogram.png', 'Alejandro Otero', 'CC BY 4.0', 2088),
    'jannel-pes.jpg':          ('Sauropoda feet-pes evolution.jpg', 'Jannel et al. 2022', 'CC BY 4.0', 2400),
    'chiarenza-niche.jpg':     ('Dinosaur climatic niche spaces.png', 'Chiarenza et al. 2019', 'CC BY 4.0', 2262),
    'vila-nesting.jpg':        ('Titanosaur nesting.jpg', 'Vila et al. 2010', 'CC BY 2.5', 2057),
    'wilson-sanajeh.jpg':      ('Titanosaur sauropod hatchling and egg.png', 'Wilson et al. 2010', 'CC BY 2.5', 2400),
    'lallensack-turn.jpg':     ('Copper Ridge turning trackway heightmap.jpg', 'Jens N. Lallensack', 'CC BY 4.0', 1451),
    'size-patagotitan.jpg':    ('PatagotitanSize.png', 'GabrielRiehl', 'CC BY-SA 4.0', 1600),
    'rearing.jpg':             ('Sauropod-Rearing-Diagram-SVG-001.svg', 'Steveoc 86 & Scott Hartman', 'CC BY-SA 4.0', 1920),
    # living relatives of the plants Gill et al. grew
    'plant-araucaria.jpg':     ('Araucaria en Parque Nacional Conguillio.jpg', 'Vicente Fernández Rioja', 'CC BY-SA 4.0', 900),
    'plant-equisetum.jpg':     ('Equisetum hyemale.jpg', 'OpenCage', 'CC BY-SA 2.5', 999),
    'plant-ginkgo.jpg':        ('GinkgoLeaves.jpg', 'Joe Schneid', 'CC BY-SA 3.0', 900),
    'plant-metasequoia.jpg':   ('Metasequoia glyptostroboides leafs.jpg', 'Crusier', 'CC BY 3.0', 1200),
}


def main():
    want = sys.argv[1] if len(sys.argv) > 1 else ''
    dims_path = os.path.join(HERE, '..', 'js', 'dims.js')
    t = open(dims_path).read(); dims = json.loads(t[t.index('{'):t.rindex('}') + 1])
    for fn, (title, artist, lic, width) in PHOTOS.items():
        if want not in fn: continue
        url = 'https://commons.wikimedia.org/wiki/Special:FilePath/' + urllib.parse.quote(title.replace(' ', '_')) + f'?width={width}'
        raw = subprocess.run(['curl', '-sfL', '--retry', '5', '--retry-all-errors', '-m', '180', '-A', UA, url], capture_output=True, check=True).stdout
        im = Image.open(io.BytesIO(raw))
        if im.mode in ('RGBA', 'LA', 'P'):
            im = im.convert('RGBA'); bg = Image.new('RGBA', im.size, (255, 255, 255, 255)); bg.alpha_composite(im); im = bg
        im = im.convert('RGB')
        im.save(os.path.join(OUT, fn), quality=86)
        dims[fn] = list(im.size)
        print(fn, *im.size, artist, lic)
        time.sleep(3)
    with open(dims_path, 'w') as f:
        f.write('/* Pixel sizes of the pictures in img/, written by the tools. */\nwindow.DIMS = ' + json.dumps(dims, sort_keys=True) + ';\n')


if __name__ == '__main__':
    main()
