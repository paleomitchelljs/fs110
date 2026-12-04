#!/usr/bin/env python3
"""Fetch restorations, photos and published figures from Wikimedia Commons into img/
and add their sizes to js/dims.js. Credits go in the captions (js/content.js).

  python3 tools/photos.py            # all
  python3 tools/photos.py life-      # names containing this
"""
import os, io, sys, json, time, subprocess, urllib.parse
from PIL import Image, ImageChops
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'img')
UA = 'fs110-deck/1.0 (educational slides)'

# file name: (Commons file title, artist, license, width)
PHOTOS = {
    'cover.jpg'                     : ('Dinosaur park formation fauna.png', 'J.T. Csotonyi', 'CC BY 2.5', 2758),
    'pelvis-sau.jpg'                : ('Saurischia pelvis structure.svg', 'Fred the Oyster', 'CC BY-SA 4.0', 900),
    'pelvis-orn.jpg'                : ('Ornithischia pelvis structure.svg', 'Fred the Oyster', 'CC BY-SA 4.0', 900),
    'td-heterodontosaurus.jpg'      : ('Heterodontosaurus TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-scelidosaurus.jpg'          : ('Scelidosaurus TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-stegosaurus.jpg'            : ('Stegosaurus TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-ankylosaurus.jpg'           : ('Ankylosaurus TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-iguanodon.jpg'              : ('Iguanodon TD.png', 'TotalDino', 'CC BY-SA 4.0', 1600),
    'td-pachycephalosaurus.jpg'     : ('Pachycephalosaurus TD.png', 'TotalDino', 'CC BY-SA 4.0', 1600),
    'td-triceratops.jpg'            : ('Triceratops TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-silesaurus.jpg'             : ('Silesaurus TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-hypsilophodon.jpg'          : ('Hypsilophodon TD.png', 'TotalDino', 'CC BY-SA 4.0', 1600),
    'td-oryctodromeus.jpg'          : ('Oryctodromeus TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-stegoceras.jpg'             : ('Stegoceras TD.png', 'TotalDino', 'CC0', 1600),
    'td-prenocephale.jpg'           : ('Prenocephale TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-zavacephale.jpg'            : ('Zavacephale TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-scutellosaurus.jpg'         : ('Scutellosaurus TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-emausaurus.jpg'             : ('Emausaurus TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-huayangosaurus.jpg'         : ('Huayangosaurus TD.png', 'TotalDino', 'CC BY-SA 4.0', 1600),
    'td-kentrosaurus.jpg'           : ('Kentrosaurus TD.png', 'TotalDino', 'CC BY-SA 4.0', 1600),
    'td-dacentrurus.jpg'            : ('Dacentrurus TD.png', 'TotalDino', 'CC BY-SA 4.0', 1600),
    'td-gastonia.jpg'               : ('Gastonia TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-borealopelta.jpg'           : ('Borealopelta TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-edmontonia.jpg'             : ('Edmontonia TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-euoplocephalus.jpg'         : ('Euoplocephalus TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-zuul.jpg'                   : ('Zuul TD.png', 'TotalDino', 'CC0', 1600),
    'td-tenontosaurus.jpg'          : ('Tenontosaurus TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-dryosaurus.jpg'             : ('Dryosaurus TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-camptosaurus.jpg'           : ('Camptosaurus TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-muttaburrasaurus.jpg'       : ('Muttaburrasaurus TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-edmontosaurus.jpg'          : ('Edmontosaurus TD.png', 'TotalDino', 'CC BY-SA 4.0', 1600),
    'td-gryposaurus.jpg'            : ('Gryposaurus TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-maiasaura.jpg'              : ('Maiasaura TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-saurolophus.jpg'            : ('Saurolophus TD.png', 'TotalDino', 'CC BY-SA 4.0', 1600),
    'td-corythosaurus.jpg'          : ('Corythosaurus TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-lambeosaurus.jpg'           : ('Lambeosaurus TD.png', 'TotalDino', 'CC BY-SA 4.0', 1600),
    'td-parasaurolophus.jpg'        : ('Parasaurolophus TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-olorotitan.jpg'             : ('Olorotitan TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-psittacosaurus.jpg'         : ('Psittacosaurus TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-aquilops.jpg'               : ('Aquilops TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-auroraceratops.jpg'         : ('Auroraceratops TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-protoceratops.jpg'          : ('Protoceratops TD.png', 'TotalDino', 'CC BY-SA 4.0', 1600),
    'td-diabloceratops.jpg'         : ('Diabloceratops TD.png', 'TotalDino', 'CC BY-SA 4.0', 1600),
    'td-styracosaurus.jpg'          : ('Styracosaurus TD.png', 'TotalDino', 'CC0', 1600),
    'td-pachyrhinosaurus.jpg'       : ('Pachyrhinosaurus TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-lokiceratops.jpg'           : ('Lokiceratops TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-utahceratops.jpg'           : ('Utahceratops TD.png', 'TotalDino', 'CC BY-SA 4.0', 1600),
    'td-arrhinoceratops.jpg'        : ('Arrhinoceratops TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'td-torosaurus.jpg'             : ('Torosaurus TD.png', 'TotalDino', 'CC BY 4.0', 1600),
    'kulinda-life.jpg'              : ('Kulindadromeus by Tom Parker.png', 'Tomopteryx', 'CC BY-SA 4.0', 1600),
    'tianyulong-fossil.jpg'         : ('Tianyulong confuciusi Chaoyang.jpg', 'Jonathan Chen', 'CC BY 4.0', 2000),
    'heterodontosaurus-skull.jpg'   : ('Heterodontosaurus cast.jpg', 'Kyknoord from Cape Town, South Africa', 'CC BY 2.0', 938),
    'psitta-smf.jpg'                : ('Psittacosaurus SMF R 4970.jpg', 'Vinther et al.', 'CC BY 4.0', 2000),
    'psitta-bristles.jpg'           : ('Psittacosaurus SMF R 4970 laser fluorescence (tail).png', 'Phil R. Bell, Christophe Hendrickx, Michael Pittman, Thomas ', 'CC BY 4.0', 1993),
    'pachy-ontogeny.jpg'            : ('Pachycephalosaurus ontogeny skulls - Museum of the Rockies - 2013-07-08.jpg', 'Tim Evanson', 'CC BY-SA 2.0', 2000),
    'scelido-skin.jpg'              : ('Juvenile Scelidosaurus "skin" specimen.jpg', 'DamnationDaniel', 'CC BY-SA 4.0', 2000),
    'sophie.jpg'                    : ('Sophie the Stegosaurus stenops of the Natural History Museum, London.jpg', 'APK', 'CC BY 4.0', 2000),
    'stego-plates.jpg'              : ('Stegosaurus plates.jpg', 'Christophe Hendrickx', 'CC BY-SA 3.0', 2000),
    'thagomizer.jpg'                : ('Stegosaurus stenops thagomizer.jpg', 'Eric Polk', 'CC BY-SA 4.0', 2400),
    'thagomizer-carpenter.jpg'      : ('Thagomizer.tif', 'Carpenter, Kenneth', 'CC BY-SA 4.0', 2000),
    'boreal-keratin.jpg'            : ('Keratinous sheaths of Borealopelta and analogues.png', 'Caleb M. Brown', 'CC BY 4.0', 2000),
    'zuul-rom.jpg'                  : ('Zuul dinosaur ROM 1.jpg', 'Montanoceratops', 'CC0', 2400),
    'anky-club.jpg'                 : ('WDC - Ankylosaurus tail club.jpg', 'CryolophosaurusEllioti', 'CC BY 4.0', 2000),
    'iguanodon-bernissart.jpg'      : ('Bernissart Iguanodon mounted skeleton.jpg', 'Aimé Rutot (museum curator in 1882, geologist)', 'Public domain', 956),
    'iguanodon-thumb.jpg'           : ('Iguanodon thumb-spike NHM.jpg', 'Ballista at English Wikipedia', 'CC BY-SA 3.0', 1038),
    'bernissart-section.jpg'        : ('Bernissart Iguanodon sinkhole Cross section vdBroeck fig 1 1898.png', 'Ernest van den Broeck', 'Public domain', 1332),
    'teno-deino.jpg'                : ('Deinonychus attacks Tenontosaurus - fossil - Museum of the Rockies - 2013-07-08.jpg', 'Tim Evanson', 'CC BY-SA 2.0', 2400),
    'hadro-jaws.jpg'                : ('Adult and juvenile hadrosaur jawbone.jpg', 'Paleopod', 'CC BY-SA 4.0', 2000),
    'edmonto-jaw.jpg'               : ('Edmontosaurus jaw.jpg', 'Tim Evanson from Washington, D.C., United States of America', 'CC BY-SA 2.0', 2000),
    'lambeo-tree.jpg'               : ('Lambeosaurinae.png', 'Albert Prieto-Márquez, Jonathan R. Wagner', 'CC BY 2.5', 2049),
    'parasaur-skulls.jpg'           : ('Parasaurolophus skulls.jpg', 'Ostrom, John H.', 'Public domain', 2042),
    'edmonto-mummy.jpg'             : ('Edmontosaurus mummy AMNH 5060 skin frill.png', 'Henry Fairfield Osborn', 'Public domain', 1800),
    'maia-nest.jpg'                 : ('Maiasaura nest with eggs.jpg', 'D. Gordon E. Robertson', 'CC BY-SA 3.0', 2000),
    'trike-ontogeny.jpg'            : ('Triceratops ontogeny.jpg', 'Tim Evanson from Washington, D.C., United States of America', 'CC BY-SA 2.0', 2400),
    'proto-nest.jpg'                : ('Protoceratops nest MPC-D 100 530 line.png', 'PaleoNeolitic', 'CC BY 4.0', 2000),
    'centro-herd.jpg'               : ('Centrosaurus herd.jpg', 'ABelov2014', 'CC BY 3.0', 1802),
    'kosmo.jpg'                     : ('Kosmoceratops and Talos by durbed.jpg', 'Durbed', 'CC BY-SA 3.0', 1280),
    'psitta-repenomamus.jpg'        : ('Life restoration showing Repenomamus robustus grappling with Psittacosaurus lujiatunensis.png', 'Michael Skrepnick', 'CC BY 4.0', 2000),
    'oryctodromeus-burrow.jpg'      : ('Schematic drawing of Oryctodromeus cubicularis burrow MOR 1636 (Upper Cretaceous, Blackleaf Formation, Vaughn Member, Montana, US ).png', 'Ronny MG', 'CC BY-SA 4.0', 468),
    'boreal-rtm.jpg'                : ('Borealopelta markmitchelli (TMP 2011.033.0001), Royal Tyrrell Museum, Drumheller, Alberta, 2025-07-13.jpg', 'Chris Woodrich', 'CC BY-SA 4.0', 2000),
}


def trim(im, pad=12):
    diff = ImageChops.difference(im, Image.new('RGB', im.size, (255, 255, 255))).convert('L').point(lambda v: 255 if v > 18 else 0)
    box = diff.getbbox()
    if not box: return im
    l, t, r, b = box
    return im.crop((max(0, l - pad), max(0, t - pad), min(im.width, r + pad), min(im.height, b + pad)))


def main():
    want = ([a for a in sys.argv[1:] if not a.startswith('--')] or [''])[0]
    dims_path = os.path.join(HERE, '..', 'js', 'dims.js')
    t = open(dims_path).read(); dims = json.loads(t[t.index('{'):t.rindex('}') + 1])
    for fn, (title, artist, lic, width) in PHOTOS.items():
        if want not in fn: continue
        dest = os.path.join(OUT, fn)
        if os.path.exists(dest) and '--force' not in sys.argv:
            dims[fn] = list(Image.open(dest).size); continue
        url = 'https://commons.wikimedia.org/wiki/Special:FilePath/' + urllib.parse.quote(title.replace(' ', '_')) + f'?width={width}'
        try:
            raw = subprocess.run(['curl', '-sfL', '--retry', '5', '--retry-all-errors', '-m', '180', '-A', UA, url], capture_output=True, check=True).stdout
            im = Image.open(io.BytesIO(raw)); im.load()
        except Exception as e:
            print('FAIL', fn, e); continue
        if im.mode in ('RGBA', 'LA', 'P'):
            im = im.convert('RGBA'); bg = Image.new('RGBA', im.size, (255, 255, 255, 255)); bg.alpha_composite(im); im = bg
        im = im.convert('RGB')
        if fn.startswith(('td-', 'pelvis')): im = trim(im)
        if max(im.size) > 1600: im.thumbnail((1600, 1600), Image.LANCZOS)
        im.save(os.path.join(OUT, fn), quality=76)
        dims[fn] = list(im.size)
        print(fn, *im.size, artist, lic)
        time.sleep(3)
    with open(dims_path, 'w') as f:
        f.write('/* Pixel sizes of the pictures in img/, written by the tools. */\nwindow.DIMS = ' + json.dumps(dims, sort_keys=True) + ';\n')


if __name__ == '__main__':
    main()
