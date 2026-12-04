#!/usr/bin/env python3
"""Fetch figures that the publishers serve as separate images (all CC BY): PLoS ONE by
figure number, and PubMed Central open-access articles from the PMC open-data bucket
(the article XML maps each figure label to its image). Writes img/ and js/dims.js.

  python3 tools/webfigs.py          # all
  python3 tools/webfigs.py arb09    # names containing this
"""
import os, io, sys, json, re, time, subprocess
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'img')
UA = 'fs110-deck/1.0 (educational slides)'

PLOS = {  # key: PLoS ONE article number
    'arb09': '0006738', 'far09': '0004252', 'hg09': '0007626', 'pet13': '0068620', 'mal14': '0098605',
    'mal13': '0067182', 'sam10': '0012292', 'bou18': '0207381', 'sai15': '0123503', 'mai15': '0138352',
    'dru22': '0275240', 'sni11': '0021422', 'bell25': '0324913',
}
PMC = {  # key: PMC id (open-access subset, CC BY)
    'arb17': 'PMC5451805', 'bro20': 'PMC7353971', 'knapp18': 'PMC5897650', 'far13': 'PMC3807589',
    'madz21': 'PMC8667728', 'chin17': 'PMC5608751', 'vin16': 'PMC5049543', 'ser12': 'PMC3491919',
    'boyd15': 'PMC4690359', 'bert': 'PMC12246098',
}
# file name: (key, figure number)
FIGS = {
    # 1 Ornithischia and the small groups
    'boyd15-fig5': ('boyd15', 5), 'boyd15-fig3': ('boyd15', 3),
    'ser12-fig72': ('ser12', 72), 'ser12-fig57': ('ser12', 57), 'ser12-fig101': ('ser12', 101),
    'ser12-fig106': ('ser12', 106), 'ser12-fig107': ('ser12', 107), 'ser12-fig25': ('ser12', 25), 'ser12-fig30': ('ser12', 30),
    'sni11-fig1': ('sni11', 1), 'sni11-fig12': ('sni11', 12),
    'hg09-fig3': ('hg09', 3),
    'pet13-fig1': ('pet13', 1), 'pet13-fig5': ('pet13', 5), 'pet13-fig11': ('pet13', 11),
    # 2 thyreophorans
    'mai15-fig1': ('mai15', 1),
    'sai15-fig1': ('sai15', 1), 'sai15-fig3': ('sai15', 3), 'sai15-fig4': ('sai15', 4),
    'arb09-fig1': ('arb09', 1), 'arb09-fig10': ('arb09', 10), 'arb17-fig7': ('arb17', 7),
    'bou18-fig1': ('bou18', 1), 'bou18-fig10': ('bou18', 10), 'bou18-fig12': ('bou18', 12),
    'bro20-fig1': ('bro20', 1), 'bro20-fig2': ('bro20', 2), 'bro20-fig6': ('bro20', 6),
    'mal13-fig6': ('mal13', 6), 'mal14-fig1': ('mal14', 1),
    # 3 ornithopods
    'mal14-fig9': ('mal14', 9),
    'chin17-fig2': ('chin17', 2),
    'far13-fig4': ('far13', 4), 'far13-fig11': ('far13', 11),
    'dru22-fig2': ('dru22', 2), 'dru22-fig3': ('dru22', 3), 'dru22-fig5': ('dru22', 5),
    'dru22-fig8': ('dru22', 8), 'dru22-fig10': ('dru22', 10),
    'bert-fig4': ('bert', 4),
    # 4 ceratopsians
    'vin16-fig1': ('vin16', 1), 'vin16-fig3': ('vin16', 3), 'vin16-fig4': ('vin16', 4),
    'knapp18-fig1': ('knapp18', 1), 'knapp18-fig2': ('knapp18', 2),
    'sam10-fig6': ('sam10', 6), 'sam10-fig8': ('sam10', 8), 'sam10-fig1': ('sam10', 1),
    'far09-fig1': ('far09', 1),
    'mal14-fig6': ('mal14', 6),
    'bell25-fig1': ('bell25', 1), 'bell25-fig2': ('bell25', 2), 'bell25-fig7': ('bell25', 7),
}


def curl(url):
    return subprocess.run(['curl', '-sfL', '--retry', '5', '--retry-all-errors', '-m', '180', '-A', UA, url],
                          capture_output=True, check=True).stdout


_xml = {}
def pmc_url(pmc, n):
    if pmc not in _xml:
        base = f'https://pmc-oa-opendata.s3.amazonaws.com/{pmc}.1/'
        meta = json.loads(curl(base + pmc + '.1.json'))
        x = curl(meta['xml_url'].replace('s3://pmc-oa-opendata/', 'https://pmc-oa-opendata.s3.amazonaws.com/').split('?')[0]).decode('utf8')
        media = [m.split('?')[0].replace('s3://pmc-oa-opendata/', 'https://pmc-oa-opendata.s3.amazonaws.com/') for m in meta.get('media_urls', [])]
        figs = {}
        for f in re.finditer(r'<fig\b.*?</fig>', x, re.S):
            lab = re.search(r'<label>\s*(?:Fig(?:ure|\.)?)\s*(\d+)', f.group(0))
            g = re.search(r'<graphic[^>]*xlink:href="([^"]+)"', f.group(0))
            if lab and g:
                stem = g.group(1).rsplit('.', 1)[0]
                hit = [m for m in media if m.rsplit('/', 1)[1].rsplit('.', 1)[0] == stem]
                if hit: figs[int(lab.group(1))] = hit[0]
        _xml[pmc] = figs
    return _xml[pmc][n]


def main():
    want = sys.argv[1] if len(sys.argv) > 1 else ''
    dims_path = os.path.join(HERE, '..', 'js', 'dims.js')
    dims = {}
    if os.path.exists(dims_path):
        t = open(dims_path).read(); dims = json.loads(t[t.index('{'):t.rindex('}') + 1])
    for name, (key, n) in FIGS.items():
        if want not in name: continue
        if key in PLOS:
            url = f'https://journals.plos.org/plosone/article/figure/image?size=large&id=10.1371/journal.pone.{PLOS[key]}.g{n:03d}'
        else:
            url = pmc_url(PMC[key], n)
        try:
            im = Image.open(io.BytesIO(curl(url)))
        except Exception as e:
            print('FAIL', name, url, e); continue
        if im.mode in ('RGBA', 'LA', 'P'):
            im = im.convert('RGBA'); bg = Image.new('RGBA', im.size, (255, 255, 255, 255)); bg.alpha_composite(im); im = bg
        im = im.convert('RGB')
        if im.width > 1600: im = im.resize((1600, round(im.height * 1600 / im.width)), Image.LANCZOS)
        im.save(os.path.join(OUT, name + '.jpg'), quality=76)
        dims[name + '.jpg'] = list(im.size)
        print(name, im.size)
        time.sleep(0.5)
    with open(dims_path, 'w') as f:
        f.write('/* Pixel sizes of the pictures in img/, written by the tools. */\nwindow.DIMS = ' + json.dumps(dims, sort_keys=True) + ';\n')


if __name__ == '__main__':
    main()
