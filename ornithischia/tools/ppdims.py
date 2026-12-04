#!/usr/bin/env python3
"""Add the PhyloPic silhouettes' sizes (img/pp/*.svg, from each viewBox) to js/dims.js."""
import os, re, json, glob
HERE = os.path.dirname(os.path.abspath(__file__))
dims_path = os.path.join(HERE, '..', 'js', 'dims.js')
t = open(dims_path).read(); dims = json.loads(t[t.index('{'):t.rindex('}') + 1])
for f in sorted(glob.glob(os.path.join(HERE, '..', 'img', 'pp', '*.svg'))):
    vb = re.search(r'viewBox="[\d.]+ [\d.]+ ([\d.]+) ([\d.]+)"', open(f).read())
    dims['pp/' + os.path.basename(f)] = [round(float(vb.group(1))), round(float(vb.group(2)))]
with open(dims_path, 'w') as f:
    f.write('/* Pixel sizes of the pictures in img/, written by the tools. */\nwindow.DIMS = ' + json.dumps(dims, sort_keys=True) + ';\n')
print(len(dims), 'entries')
