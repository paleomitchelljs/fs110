/* A cladogram with PhyloPic silhouettes at the tips: root on the left, tips stacked down
 * the right, each with its silhouette and a label, and the named clades marked at their
 * nodes.
 *
 *   clado   tree: nested arrays of tip ids; an object { n: 'Name', c: [...] } names a clade.
 *           tips: { id: { label, sil, flip, at } }. A tip and every branch leading only to
 *           tips not yet shown stay hidden until build `at`.
 *           focus: [{ n: 'Clade name', at }]: from build `at`, that clade is lit and the
 *           rest dimmed. The newest focus wins.
 *
 * Lines are SVG; silhouettes and labels are HTML so they share the deck's fonts.
 */
(function () {
  'use strict';
  const D = window.Deck;

  D.parts.clado = function (def, host) {
    const BW = def.box[2], BH = def.box[3];
    const tipIds = [];
    /* Normalize to { n, c: [...] } / { tip } nodes. */
    const norm = (x) => {
      if (typeof x === 'string') { tipIds.push(x); return { tip: x }; }
      if (Array.isArray(x)) return { c: x.map(norm) };
      return { n: x.n, c: x.c.map(norm) };
    };
    const root = norm(def.tree);
    const N = tipIds.length, rowH = BH / N;
    const SIL_W = 150, LAB_W = 300, GAP = 18;
    const xTip = BW - SIL_W - LAB_W - GAP * 2;
    /* Height: steps from a node down to its farthest tip. */
    const height = (n) => (n.tip ? 0 : 1 + Math.max(...n.c.map(height)));
    const H = height(root), step = (xTip - 8) / H;
    const tipsUnder = (n) => (n.tip ? [n.tip] : [].concat(...n.c.map(tipsUnder)));
    const lay = (n) => {
      n.tips = tipsUnder(n);
      if (n.tip) { n.x = xTip; n.y = (tipIds.indexOf(n.tip) + 0.5) * rowH; return; }
      n.c.forEach(lay);
      n.x = xTip - height(n) * step;
      n.y = (n.c[0].y + n.c[n.c.length - 1].y) / 2;
    };
    lay(root);

    const at = (id) => (def.tips[id].at || 0);
    const nodes = [];
    const walk = (n, parent) => { nodes.push({ n, parent }); if (n.c) n.c.forEach((k) => walk(k, n)); };
    walk(root, null);

    host.innerHTML = '';
    const wrap = D.el('div', 'cl', host);
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'cl-lines'); svg.setAttribute('width', BW); svg.setAttribute('height', BH);
    wrap.appendChild(svg);

    /* One elbow per node: horizontal from the parent's x to this node, vertical at the parent. */
    const edges = nodes.map(({ n, parent }) => {
      const px = parent ? parent.x : n.x - 10, py = parent ? parent.y : n.y;
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', `M${px.toFixed(1)} ${py.toFixed(1)} V${n.y.toFixed(1)} H${n.x.toFixed(1)}`);
      svg.appendChild(p);
      let lab = null;
      if (n.n) {
        lab = D.el('div', 'cl-node', wrap, D.fmt(n.n));
        lab.style.cssText = `right:${(BW - n.x + 8).toFixed(1)}px;top:${(n.y - 26).toFixed(1)}px;`;
        const dot = document.createElementNS(NS, 'circle');
        dot.setAttribute('cx', n.x); dot.setAttribute('cy', n.y); dot.setAttribute('r', 5);
        svg.appendChild(dot); n.dot = dot;
      }
      return { n, p, lab, first: Math.min(...n.tips.map(at)) };
    });

    const tips = tipIds.map((id, i) => {
      const t = def.tips[id];
      const e = D.el('div', 'cl-tip', wrap);
      e.style.cssText = `left:${(xTip + GAP).toFixed(1)}px;top:${(i * rowH).toFixed(1)}px;height:${rowH.toFixed(1)}px;`;
      e.innerHTML = `<span class="cl-sil" style="width:${SIL_W}px"><img src="${D.esc(t.sil)}" alt=""${t.flip ? ' class="flip"' : ''} draggable="false"></span>` +
        `<span class="cl-lab" style="width:${LAB_W}px">${D.fmt(t.label)}</span>`;
      return { id, e, at: at(id) };
    });

    /* A focus names a clade, or a single tip by its label. */
    const plain = (s) => s.replace(/_/g, '');
    const findClade = (name) => nodes.map((x) => x.n).find((n) => n.n && plain(n.n) === plain(name)) ||
      { tips: tipIds.filter((id) => plain(def.tips[id].label) === plain(name)) };

    return {
      show(b) {
        const f = (def.focus || []).filter((x) => x.at <= b).pop();
        const lit = f ? new Set(findClade(f.n).tips) : null;
        tips.forEach((t) => {
          t.e.classList.toggle('shown', t.at <= b);
          t.e.classList.toggle('dim', !!lit && !lit.has(t.id));
          t.e.classList.toggle('lit', !!lit && lit.has(t.id));
        });
        edges.forEach((g) => {
          const on = g.first <= b;
          const inLit = !!lit && g.n.tips.every((id) => lit.has(id));
          const cls = (on ? 'shown' : '') + (lit ? (inLit ? ' lit' : ' dim') : '');
          g.p.setAttribute('class', cls);
          if (g.n.dot) g.n.dot.setAttribute('class', cls);
          if (g.lab) { g.lab.classList.toggle('shown', on); g.lab.classList.toggle('dim', !!lit && !inLit); g.lab.classList.toggle('lit', !!lit && inLit); }
        });
      }
    };
  };
})();
