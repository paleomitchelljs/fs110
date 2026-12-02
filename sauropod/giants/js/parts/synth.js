/* Synthesis: the lines of evidence on one question as a row of thumbnails, one per
 * build, each with a few words and its source. Then the point they build to.
 *
 *   synth   cards: [{ src, crop: [l, t, r, b], label, at }], cols (default: all in one row),
 *           point: { text, at }. Earlier cards stay; the newest is lit.
 *   link    A button to another page. href, text, sub.
 */
(function () {
  'use strict';
  const D = window.Deck;
  const dims = (src) => window.DIMS[src.replace(/^img\//, '')];

  D.parts.synth = function (def, host) {
    const BW = def.box[2], BH = def.box[3], n = def.cards.length;
    const cols = def.cols || n, rows = Math.ceil(n / cols), G = 18;
    const PH = def.point ? 96 : 0, LH = 66;
    const cw = (BW - G * (cols - 1)) / cols, chh = (BH - PH - (def.point ? G : 0) - G * (rows - 1)) / rows;
    host.innerHTML = '';
    const cards = def.cards.map((c, i) => {
      const e = D.el('div', 'sy', host);
      e.style.cssText = `left:${((i % cols) * (cw + G)).toFixed(1)}px;top:${(Math.floor(i / cols) * (chh + G)).toFixed(1)}px;width:${cw.toFixed(1)}px;height:${chh.toFixed(1)}px;`;
      const fw = cw - 16, fh = chh - LH - 16;
      const [W, H] = dims(c.src), k = c.crop || [0, 0, 1, 1];
      const iw = W * (k[2] - k[0]), ih = H * (k[3] - k[1]), s = Math.min(fw / iw, fh / ih);
      const fr = D.el('div', 'sy-fig', e);
      fr.style.cssText = `left:${(8 + (fw - iw * s) / 2).toFixed(1)}px;top:${(8 + (fh - ih * s) / 2).toFixed(1)}px;width:${(iw * s).toFixed(1)}px;height:${(ih * s).toFixed(1)}px;`;
      const img = D.el('img', '', fr);
      img.src = c.src; img.alt = ''; img.draggable = false;
      img.style.cssText = `width:${(W * s).toFixed(1)}px;height:${(H * s).toFixed(1)}px;left:${(-k[0] * W * s).toFixed(1)}px;top:${(-k[1] * H * s).toFixed(1)}px;`;
      const lab = D.el('div', 'sy-lab', e, '<span>' + D.fmt(c.label) + '</span>');
      lab.style.cssText = `top:${(chh - LH).toFixed(1)}px;height:${LH}px;`;
      return { e, at: c.at == null ? i : c.at };
    });
    let pt = null;
    if (def.point) {
      pt = D.el('div', 'sy-point', host, '<span>' + D.fmt(def.point.text) + '</span>');
      pt.style.cssText = `top:${(BH - PH).toFixed(1)}px;height:${PH}px;`;
    }
    return {
      show(b, how) {
        const on = cards.filter((k) => k.at <= b);
        const lit = on.length ? Math.max(...on.map((k) => k.at)) : -1;
        const pointOn = !!pt && b >= def.point.at;
        cards.forEach((k) => {
          const s = k.at <= b, was = k.e.classList.contains('shown');
          k.e.classList.toggle('shown', s);
          k.e.classList.toggle('lit', s && k.at === lit && !pointOn);
          if (s && !was && how === 'step') D.replay(k.e, 'play');
        });
        if (pt) {
          const was = pt.classList.contains('shown');
          pt.classList.toggle('shown', pointOn);
          if (pointOn && !was && how === 'step') D.replay(pt, 'play');
        }
      }
    };
  };

  D.parts.link = function (def, host) {
    host.innerHTML = `<a class="lk" href="${D.esc(def.href)}"><b>${D.fmt(def.text)}</b>${def.sub ? `<span>${D.fmt(def.sub)}</span>` : ''}</a>`;
    return {};
  };
})();
