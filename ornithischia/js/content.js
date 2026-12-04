/* Every word on screen, and the order. Edit wording here; layout lives in the parts.
 *
 * Pictures first: each slide is the papers' own figures (img/, cut by tools/crop_figs.py or
 * fetched whole by tools/webfigs.py), whole-animal restorations and photos from Wikimedia
 * Commons (tools/photos.py), and PhyloPic silhouettes (img/pp/). Captions name the source.
 * Each group ends on a synthesis: one card per line of evidence, tagged anatomy, diversity,
 * ecology or behaviour, then the point they build to. What to say aloud is in readme.md.
 *
 * LEVELS. tier: 1 = condensed, 2 = expanded, 3 = full. min: minutes for the clock.
 *
 * Text style:  _Name_ italic   *word* accent
 */
(function (root) {
  'use strict';

  const LEFT = [24, 124, 760, 662];
  const RIGHT = [812, 124, 764, 662];
  const FULL = [24, 124, 1552, 662];
  const at = (box, item) => Object.assign(item, { box });
  /* Three columns. */
  const C3 = (i) => [24 + i * 522, 124, 508, 662];
  /* Grids of whole animals: 3 × 2 and 4 × 2. */
  const G6 = (i) => [24 + (i % 3) * 522, 124 + Math.floor(i / 3) * 339, 508, 323];
  const G8 = (i) => [24 + (i % 4) * 392, 124 + Math.floor(i / 4) * 339, 376, 323];
  /* Top strip and two boxes under it; a left column over a right picture. */
  const TOP = [24, 124, 1552, 300], BL = [24, 444, 760, 342], BR = [812, 444, 764, 342];
  const LT = [24, 124, 760, 323], LB = [24, 463, 760, 323], RT = [812, 124, 764, 323], RB = [812, 463, 764, 323];

  /* A picture from img/ with an optional crop [l, t, r, b] and ring, as fractions of the file. */
  const V = (name, cap, at, crop, ring) => ({ src: 'img/' + name, cap: cap || '', at: at || 0, crop, ring });
  /* head: the topic card on the right, naming the concept (1-3 words, no question). */
  const head = (topic) => ({ kind: 'head', box: [0, 46, 1600, 72], topic });
  const pic = (views, builds) => ({ kind: 'pic', views, builds });
  const facts = (chips, builds) => ({ kind: 'facts', chips: chips.map(([n, l, at]) => ({ n, l, at: at || 0 })), builds });
  /* A synthesis card: picture, label, crop. Labels start with the kind of evidence. */
  const S = (name, label, crop) => ({ src: 'img/' + name, label, crop });
  const synth = (cards, point, cols) => ({ kind: 'synth', cards, cols, point: { text: point, at: cards.length } });

  function slide(id, title, tier, min, topic, items, last) {
    let n = last;
    if (n == null) {
      n = 0;
      items.forEach((r) => {
        (r.views || r.cards || r.chips || []).forEach((v, i) => { n = Math.max(n, v.at == null ? i : v.at); });
        if (r.point) n = Math.max(n, r.point.at);
        if (r.builds) n = Math.max(n, ...r.builds);
        if (r.tips) Object.values(r.tips).forEach((t) => { n = Math.max(n, t.at || 0); });
        if (r.focus) r.focus.forEach((f) => { n = Math.max(n, f.at); });
      });
    }
    const builds = []; for (let b = 0; b <= n; b++) builds.push({});
    return { id, title, tier, min, builds, items: [head(topic)].concat(items) };
  }

  /* Two pictures, left then right. */
  const two = (id, title, tier, min, topic, l, r) => slide(id, title, tier, min, topic, [at(LEFT, pic(l)), at(RIGHT, pic(r))]);
  /* A grid of whole animals, one more per build. */
  const grid = (id, title, tier, min, topic, G, animals) =>
    slide(id, title, tier, min, topic, animals.map(([f, cap], i) => at(G(i), pic([V(f, cap, i)], range(i, animals.length - 1)))));

  const partTitle = (id, text, tier) => ({ id, title: text.replace(/_/g, ''), min: 0.3, tier: tier || 1, builds: [{}], items: [{ kind: 'title', box: [100, 200, 1400, 500], n: true, text }] });

  const CC = 'Wikimedia Commons';
  const TD = 'TotalDino, ' + CC;

  /* ---------------------------------------------------------- the family tree */
  const PP = (n) => 'img/pp/' + n + '.svg';
  const TREE = ['sil', { n: 'Ornithischia', c: ['les', ['het', [
    { n: 'Thyreophora', c: ['scu', { n: 'Eurypoda', c: ['ste', 'ank'] }] },
    { n: 'Neornithischia', c: ['hyp', [
      { n: 'Ornithopoda', c: ['igu', 'had'] },
      { n: 'Marginocephalia', c: ['pac', { n: 'Ceratopsia', c: ['psi', 'cer'] }] }]] }]]] }];
  const tips = (stage) => {
    const t = {
      sil: { label: 'Silesaurs?', sil: PP('silesaurus') },
      les: { label: '_Lesothosaurus_', sil: PP('lesothosaurus') },
      het: { label: 'Heterodontosaurs', sil: PP('heterodontosaurus'), flip: true },
      scu: { label: '_Scutellosaurus_', sil: PP('scutellosaurus'), flip: true },
      ste: { label: 'Stegosaurs', sil: PP('stegosaurus') },
      ank: { label: 'Ankylosaurs', sil: PP('ankylosaurus') },
      hyp: { label: 'Small bipeds', sil: PP('hypsilophodon') },
      igu: { label: 'Iguanodontians', sil: PP('iguanodon') },
      had: { label: 'Hadrosaurs', sil: PP('parasaurolophus') },
      pac: { label: 'Pachycephalosaurs', sil: PP('pachycephalosaurus') },
      psi: { label: 'Early ceratopsians', sil: PP('psittacosaurus') },
      cer: { label: 'Ceratopsids', sil: PP('triceratops') }
    };
    if (stage) Object.keys(t).forEach((k) => { t[k].at = stage[k] || 0; });
    return t;
  };
  const CLADO_BOX = [24, 124, 1552, 662];
  /* The tree, whole, then one clade lit: opens each unit. */
  const where = (id, clade, topic) => slide(id, 'Where: ' + clade, 1, 1, topic || 'Family tree', [
    at(CLADO_BOX, { kind: 'clado', tree: TREE, tips: tips(), focus: [{ n: clade, at: 1 }] })
  ]);

  const segments = [
    /* ---------------------------------------------------------- cover */
    { id: 'title', title: 'Ornithischians', min: 1, tier: 1, builds: [{}], items: [{ kind: 'cover', box: [0, 0, 1600, 790], pic: 'img/cover.jpg', title: 'Ornithischians' }] },

    /* ================================================================ 1 ORNITHISCHIA */
    partTitle('p-orn', 'The bird-hipped dinosaurs'),

    slide('hips', 'Hip and beak', 1, 3, 'Hip and beak', [
      at(LT, pic([V('pelvis-sau.jpg', 'Saurischian: pubis points forward · Fred the Oyster, ' + CC, 0)])),
      at(LB, pic([V('pelvis-orn.jpg', 'Ornithischian: pubis turns back · Fred the Oyster, ' + CC, 0)])),
      at(RIGHT, pic([V('nab23-fig5.jpg', 'The predentary: a toothless bone at the front of the lower jaw that carried the lower beak · Nabavizadeh 2023 Fig 5', 1)], [1]))
    ]),

    slide('tree', 'Family tree', 1, 4, 'Family tree', [
      at(CLADO_BOX, { kind: 'clado', tree: TREE, tips: tips({ sil: 0, les: 0, het: 0, scu: 1, ste: 1, ank: 1, hyp: 2, igu: 2, had: 2, pac: 3, psi: 3, cer: 3 }) })
    ]),

    grid('bodyplans', 'Body plans', 1, 3, 'Body plans', G8, [
      ['td-scelidosaurus.jpg', '*Early thyreophoran* · _Scelidosaurus_ · ' + TD],
      ['td-heterodontosaurus.jpg', '*Heterodontosaur* · _Heterodontosaurus_ · ' + TD],
      ['td-stegosaurus.jpg', '*Stegosaur* · _Stegosaurus_ · ' + TD],
      ['td-ankylosaurus.jpg', '*Ankylosaur* · _Ankylosaurus_ · ' + TD],
      ['td-hypsilophodon.jpg', '*Small biped* · _Hypsilophodon_ · ' + TD],
      ['td-iguanodon.jpg', '*Iguanodontian* · _Iguanodon_ · ' + TD],
      ['td-pachycephalosaurus.jpg', '*Pachycephalosaur* · _Pachycephalosaurus_ · ' + TD],
      ['td-triceratops.jpg', '*Ceratopsid* · _Triceratops_ · ' + TD]
    ]),

    two('origin', 'Origin', 1, 4, 'Origin',
      [V('nor22-fig1.jpg', 'Five ways to arrange the dinosaur tree; in E, silesaurs lead to ornithischians · Norman et al. 2022 Fig 1', 0)],
      [V('td-silesaurus.jpg', '_Silesaurus_, Late Triassic Poland · ' + TD, 1),
        V('nor22-fig7.jpg', 'From a silesaur (A) to early ornithischians (B, C): skeletons, teeth, hips · Norman et al. 2022 Fig 7', 2)]),

    two('time', 'In time and space', 2, 3, 'Time and place',
      [V('boyd15-fig5.jpg', 'Ornithischians on a time scale · Boyd 2015 Fig 5', 0)],
      [V('boyd15-fig3.jpg', 'Where each lineage began; colours are continents · Boyd 2015 Fig 3', 1)]),

    two('jaws', 'Jaws', 1, 4, 'Chewing',
      [V('nab16-fig9.jpg', 'Bite force at the front (left tree) and back (right tree) of the tooth row, 52 genera · Nabavizadeh 2016 Fig 9', 0)],
      [V('nab16-fig10.jpg', 'Jaw muscles in thyreophorans: stegosaurs, ankylosaurs · Nabavizadeh 2016 Fig 10', 1),
        V('nab16-fig12.jpg', 'Jaw muscles in pachycephalosaurs and ceratopsians · Nabavizadeh 2016 Fig 12', 2)]),

    two('quad', 'Four legs', 1, 4, 'Four legs, three times',
      [V('mb12-fig1.jpg', 'Quadrupedality arose at least three times; numbers are the changes on each branch · Maidment & Barrett 2012 Fig 1', 0)],
      [V('mb12-fig2.jpg', 'Shoulders and hips: a biped (a, d), a stegosaur (b, e), a hadrosaur (c, f) · Maidment & Barrett 2012 Fig 2', 1),
        V('mb12-fig3.jpg', 'Different stances, different predicted trackways · Maidment & Barrett 2012 Fig 3', 2)]),

    slide('fuzz', 'Scales and filaments', 1, 4, 'Scales and filaments', [
      at(LEFT, pic([V('god14-fig1.jpg', '_Kulindadromeus_, Middle–Late Jurassic Siberia · Godefroit et al. 2014 Fig 1', 0),
        V('god14-fig2.jpg', 'Scales on the shin and tail; filaments on the body · Godefroit et al. 2014 Fig 2', 1),
        V('god14-fig3.jpg', 'Grouped filaments at the base, like simple feathers · Godefroit et al. 2014 Fig 3', 2)])),
      at(RT, pic([V('kulinda-life.jpg', '_Kulindadromeus_ · Tom Parker, ' + CC, 3)], [3, 4])),
      at(RB, pic([V('tianyulong-fossil.jpg', '_Tianyulong_, a heterodontosaur with long bristles · Jonathan Chen, ' + CC, 4)], [4]))
    ]),

    two('growth', 'Eggs and growth', 2, 3, 'Eggs and growth',
      [V('cha20-fig1.jpg', 'What is known of eggs, nests and growth in each dinosaur group · Chapelle et al. 2025 Fig 1', 0)],
      [V('knell12-fig1.jpg', 'Exaggerated structures: frills, horns, crests, domes · Knell et al. 2012 Fig 1', 1)]),

    slide('synth-orn', 'Ornithischia: synthesis', 1, 4, 'Synthesis', [
      at(FULL, synth([
        S('pelvis-orn.jpg', '*Anatomy* · backward pubis, predentary beak'),
        S('nor22-fig7.jpg', '*Diversity* · roots in the Triassic, maybe with silesaurs · Norman 2022', [0, 0, 1, 0.36]),
        S('nab16-fig9.jpg', '*Ecology* · chewing plant-eaters, strong back bite evolved twice · Nabavizadeh 2016'),
        S('mb12-fig1.jpg', '*Anatomy* · four legs, three separate times · Maidment & Barrett 2012'),
        S('god14-fig2.jpg', '*Anatomy* · scales and filaments · Godefroit 2014'),
        S('knell12-fig1.jpg', '*Behaviour* · frills, horns, domes: signals · Knell 2012')
      ], 'Beaked plant-eaters that kept reinventing the same tools: *chewing*, *four legs*, *display*', 3))
    ]),

    /* ---------------------------------------------------------- heterodontosaurs */
    where('w-het', 'Heterodontosaurs', 'Heterodontosaurs'),

    slide('het', 'Heterodontosaurus', 1, 4, 'Heterodontosaurs', [
      at(LT, pic([V('td-heterodontosaurus.jpg', '_Heterodontosaurus_, Early Jurassic South Africa · ' + TD, 0)])),
      at(LB, pic([V('ser12-fig72.jpg', 'Skeleton of _Heterodontosaurus_ · Sereno 2012 Fig 72', 1)], [1, 2, 3])),
      at(RIGHT, pic([V('heterodontosaurus-skull.jpg', 'Cast of a _Heterodontosaurus_ skeleton · Kyknoord, ' + CC, 2),
        V('ser12-fig101.jpg', 'Flesh reconstruction of the head · Sereno 2012 Fig 101', 3)], [2, 3]))
    ]),

    two('het-teeth', 'Heterodontosaur teeth', 1, 4, 'Three kinds of teeth',
      [V('ser12-fig57.jpg', 'The skull: a beak, a tusk, then cheek teeth · Sereno 2012 Fig 57', 0)],
      [V('ser12-fig106.jpg', 'Chewing specializations added up the tree · Sereno 2012 Fig 106', 1),
        V('ser12-fig107.jpg', 'Small, simple-toothed genera in the north; deep crowns in the south · Sereno 2012 Fig 107', 2)]),

    slide('tianyulong', 'Tianyulong', 1, 3, 'Tianyulong', [
      at(LEFT, pic([V('ser12-fig30.jpg', '_Tianyulong_, Early Cretaceous China · Sereno 2012 Fig 30', 0),
        V('ser12-fig25.jpg', 'Long filaments along the tail · Sereno 2012 Fig 25', 1)])),
      at(RIGHT, facts([
        ['~100 My', 'Late Triassic to Early Cretaceous', 2],
        ['tusks', 'yet the wear says plants: “predominantly or exclusively herbivores”', 2],
        ['filaments', 'on _Tianyulong_, far from birds on the tree', 2]
      ], [2]))
    ]),

    slide('synth-het', 'Heterodontosaurs: synthesis', 1, 3, 'Synthesis', [
      at(FULL, synth([
        S('ser12-fig57.jpg', '*Anatomy* · beak, tusks, chewing teeth · Sereno 2012'),
        S('ser12-fig107.jpg', '*Diversity* · small; ~100 My, north and south · Sereno 2012'),
        S('ser12-fig106.jpg', '*Ecology* · tooth-to-tooth wear: plant-eaters · Sereno 2012'),
        S('tianyulong-fossil.jpg', '*Anatomy* · bristles on _Tianyulong_ · Chen')
      ], 'Small, fuzzy, early: a *tooth kit for plants* long before the big herbivores', 4))
    ]),

    /* ---------------------------------------------------------- small bipeds */
    slide('bipeds', 'Small bipeds', 2, 3, 'Small bipeds', [
      at(G6(0), pic([V('td-hypsilophodon.jpg', '_Hypsilophodon_, Early Cretaceous England · ' + TD, 0)])),
      at(G6(1), pic([V('td-oryctodromeus.jpg', '_Oryctodromeus_, a burrower · ' + TD, 0)])),
      at(G6(2), pic([V('td-dryosaurus.jpg', '_Dryosaurus_, Late Jurassic · ' + TD, 0)])),
      at([24, 463, 1030, 323], pic([V('kulinda-life.jpg', '_Kulindadromeus_ · Tom Parker, ' + CC, 1)], [1, 2])),
      at([1070, 463, 506, 323], pic([V('oryctodromeus-burrow.jpg', 'An _Oryctodromeus_ burrow with an adult and two young · Ronny MG, ' + CC, 2)], [2]))
    ]),

    /* ---------------------------------------------------------- pachycephalosaurs */
    where('w-pac', 'Pachycephalosaurs', 'Pachycephalosaurs'),

    grid('pac', 'Pachycephalosaurs', 1, 3, 'Pachycephalosaurs', (i) => [24 + (i % 2) * 780, 124 + Math.floor(i / 2) * 339, 764, 323], [
      ['td-stegoceras.jpg', '_Stegoceras_, Campanian Alberta · ' + TD],
      ['td-prenocephale.jpg', '_Prenocephale_, Mongolia · ' + TD],
      ['td-pachycephalosaurus.jpg', '_Pachycephalosaurus_, Maastrichtian Montana · ' + TD],
      ['td-zavacephale.jpg', '_Zavacephale_, Early Cretaceous Mongolia, the earliest · ' + TD]
    ]),

    two('dracorex', 'Growing a dome', 1, 4, 'Growing a dome',
      [V('hg09-fig3.jpg', '“_Dracorex_” → “_Stygimoloch_” → _Pachycephalosaurus_: one animal growing up · Horner & Goodwin 2009 Fig 3', 0)],
      [V('pachy-ontogeny.jpg', 'The same growth series at the Museum of the Rockies · Tim Evanson, ' + CC, 1)]),

    two('dome', 'Dome structure', 1, 4, 'Built for impact',
      [V('sni11-fig1.jpg', 'Bone density in a _Stegoceras_ skull: dense dome over spongy bone · Snively & Theodor 2011 Fig 1', 0)],
      [V('sni11-fig12.jpg', 'Simulated head-strike: stress in the dome · Snively & Theodor 2011 Fig 12', 1)]),

    slide('wounds', 'Wounds', 1, 4, 'Wounds', [
      at(LEFT, pic([V('pet13-fig1.jpg', 'Lesions on pachycephalosaur domes · Peterson et al. 2013 Fig 1', 0),
        V('pet13-fig5.jpg', 'Every lesion mapped on one skull: they cluster at the top · Peterson et al. 2013 Fig 5', 1),
        V('pet13-fig11.jpg', 'Head-to-head: where domes would meet · Peterson et al. 2013 Fig 11', 3)])),
      at(RIGHT, facts([['22%', 'of domes carry lesions', 2], ['0', 'lesions on flat-headed skulls (young, or females)', 2]], [2, 3]))
    ]),

    slide('synth-pac', 'Pachycephalosaurs: synthesis', 1, 4, 'Synthesis', [
      at(FULL, synth([
        S('hg09-fig3.jpg', '*Diversity* · fewer species: growth stages renamed · Horner & Goodwin 2009'),
        S('sni11-fig1.jpg', '*Anatomy* · dense dome, like a head-butting duiker · Snively & Theodor 2011'),
        S('sni11-fig12.jpg', '*Anatomy* · stress models: survivable strikes · Snively & Theodor 2011'),
        S('pet13-fig5.jpg', '*Behaviour* · injuries at the apex, adults only · Peterson 2013')
      ], 'The dome was a *weapon used on each other*, grown only as adults', 4))
    ]),

    /* ================================================================ 2 THYREOPHORANS */
    partTitle('p-thy', 'Thyreophorans: armour'),
    where('w-thy', 'Thyreophora'),

    slide('early-armour', 'Early armour', 1, 4, 'Early armour', [
      at(G6(0), pic([V('td-scutellosaurus.jpg', '_Scutellosaurus_, Early Jurassic Arizona · ' + TD, 0)])),
      at(G6(1), pic([V('td-emausaurus.jpg', '_Emausaurus_, Early Jurassic Germany · ' + TD, 0)])),
      at(G6(2), pic([V('td-scelidosaurus.jpg', '_Scelidosaurus_, Early Jurassic England · ' + TD, 0)])),
      at([24, 463, 1552, 323], pic([V('scelido-skin.jpg', 'A juvenile _Scelidosaurus_ with its skin and rows of osteoderms · DamnationDaniel, ' + CC, 1)], [1]))
    ]),

    /* ---------------------------------------------------------- stegosaurs */
    grid('stegos', 'Stegosaurs', 1, 3, 'Stegosaurs', (i) => [24 + (i % 2) * 780, 124 + Math.floor(i / 2) * 339, 764, 323], [
      ['td-huayangosaurus.jpg', '_Huayangosaurus_, Middle Jurassic China · ' + TD],
      ['td-kentrosaurus.jpg', '_Kentrosaurus_, Late Jurassic Tanzania · ' + TD],
      ['td-dacentrurus.jpg', '_Dacentrurus_, Late Jurassic Europe · ' + TD],
      ['td-stegosaurus.jpg', '_Stegosaurus_, Late Jurassic USA · ' + TD]
    ]),

    two('sophie', 'Sophie', 1, 3, 'Sophie',
      [V('sophie.jpg', '“Sophie”, _Stegosaurus stenops_, Natural History Museum, London · APK, ' + CC, 0)],
      [V('mai15-fig1.jpg', 'Mounted (A) and as found, missing bones filled in (B) · Maidment et al. 2015 Fig 1', 1)]),

    slide('plates', 'Plates', 1, 4, 'Plates', [
      at(LT, pic([V('stego-plates.jpg', '_Stegosaurus_ plates · Christophe Hendrickx, ' + CC, 0)])),
      at(LB, pic([V('sai15-fig3.jpg', 'Inside a plate: thin bone wall, channels for blood vessels · Saitta 2015 Fig 3', 1)], [1, 2, 3])),
      at(RIGHT, pic([V('sai15-fig1.jpg', 'Two plate shapes in one quarry: wide (A) and tall (B) · Saitta 2015 Fig 1', 2),
        V('sai15-fig4.jpg', 'Proposed male and female silhouettes · Saitta 2015 Fig 4', 3)], [2, 3]))
    ]),

    slide('thago', 'Thagomizer', 1, 4, 'Thagomizer', [
      at(LT, pic([V('thagomizer.jpg', 'A _Stegosaurus_ tail spike · Eric Polk, ' + CC, 0)])),
      at(LB, pic([V('thagomizer-carpenter.jpg', 'An _Allosaurus_ tail vertebra with damage a spike fits · Kenneth Carpenter, ' + CC, 1)], [1, 2, 3])),
      at(RIGHT, pic([V('mal11-fig2.jpg', 'How a spike hits: penetrating, slashing, blunt (1–3); _Kentrosaurus_ tail (4) · Mallison 2011 Fig 2', 2),
        V('mal11-fig6.jpg', 'Tail-tip speed and sweep in the model · Mallison 2011 Fig 6', 3)], [2, 3]))
    ]),

    slide('synth-stego', 'Stegosaurs: synthesis', 1, 4, 'Synthesis', [
      at(FULL, synth([
        S('td-stegosaurus.jpg', '*Anatomy* · plates and spikes on a low-headed browser · TotalDino'),
        S('mai15-fig1.jpg', '*Diversity* · Jurassic, worldwide; gone early in the Cretaceous · Maidment 2015', [0, 0, 1, 0.45]),
        S('sai15-fig1.jpg', '*Behaviour* · two plate shapes: display, maybe two sexes · Saitta 2015'),
        S('mal11-fig2.jpg', '*Behaviour* · spikes as a weapon against predators · Mallison 2011'),
        S('nab16-fig10.jpg', '*Ecology* · weak bite, soft low plants · Nabavizadeh 2016', [0, 0.33, 1, 0.67]),
        S('thagomizer-carpenter.jpg', '*Behaviour* · damage to _Allosaurus_ · Carpenter')
      ], 'Plates to be *seen*, spikes to *hit* predators', 3))
    ]),

    /* ---------------------------------------------------------- ankylosaurs */
    grid('ankys', 'Ankylosaurs', 1, 4, 'Ankylosaurs', G6, [
      ['td-gastonia.jpg', '*Polacanthid* · _Gastonia_ · ' + TD],
      ['td-borealopelta.jpg', '*Nodosaurid* · _Borealopelta_ · ' + TD],
      ['td-edmontonia.jpg', '*Nodosaurid* · _Edmontonia_ · ' + TD],
      ['td-euoplocephalus.jpg', '*Ankylosaurid* · _Euoplocephalus_ · ' + TD],
      ['td-zuul.jpg', '*Ankylosaurid* · _Zuul_ · ' + TD],
      ['td-ankylosaurus.jpg', '*Ankylosaurid* · _Ankylosaurus_ · ' + TD]
    ]),

    slide('boreal', 'Borealopelta', 1, 4, 'Borealopelta', [
      at(LEFT, pic([V('boreal-rtm.jpg', '_Borealopelta_ at the Royal Tyrrell Museum · Chris Woodrich, ' + CC, 0),
        V('bro17-fig1.jpg', 'Head and shoulders, from above and the side · Brown et al. 2017 Fig 1', 1)])),
      at(RIGHT, pic([V('bro17-fig2.jpg', 'Armour plates (yellow), keratin sheaths and skin, as preserved · Brown et al. 2017 Fig 2', 2),
        V('boreal-keratin.jpg', 'Keratin sheaths on the spikes, beside living analogues · Caleb M. Brown, ' + CC, 3)], [2, 3]))
    ]),

    slide('colour', 'Colour', 1, 4, 'Countershading', [
      at(LEFT, pic([V('bro17-fig1.jpg', 'Melanin traces: darker above, paler shoulder spikes · Brown et al. 2017 Fig 1', 0),
        V('bro17-fig4.jpg', 'Living herbivores lose countershading above ~1,000 kg · Brown et al. 2017 Fig 4', 2)])),
      at(RIGHT, facts([
        ['reddish-brown', 'from melanin in the skin residue', 0],
        ['countershaded', 'darker above than below; ~1,300 kg', 1],
        ['→ predators', 'still mattered at this size', 2]
      ]))
    ]),

    slide('gut', 'Last meal', 1, 4, 'Last meal', [
      at(LEFT, pic([V('bro20-fig1.jpg', 'Where the stomach mass sits in _Borealopelta_ · Brown et al. 2020 Fig 1', 0),
        V('bro20-fig2.jpg', 'The mass in visible and UV light · Brown et al. 2020 Fig 2', 1)])),
      at(RT, facts([['88%', 'leaf tissue', 2], ['85%', 'of the leaves are ferns; little cycad, almost no conifer', 2], ['charcoal', 'feeding on regrowth after fire?', 2]], [2, 3])),
      at(RB, pic([V('bro20-fig6.jpg', 'What the stomach held · Brown et al. 2020 Fig 6', 3)], [3]))
    ]),

    two('nose', 'Nose', 1, 4, 'Air conditioning',
      [V('bou18-fig1.jpg', 'Looping nasal passages in _Panoplosaurus_ and _Euoplocephalus_ · Bourke et al. 2018 Fig 1', 0)],
      [V('bou18-fig10.jpg', 'Airflow through the passage · Bourke et al. 2018 Fig 10', 1),
        V('bou18-fig12.jpg', 'Heat and water saved, beside living animals · Bourke et al. 2018 Fig 12', 2)]),

    slide('club', 'Tail club', 1, 4, 'Tail club', [
      at(LT, pic([V('anky-club.jpg', '_Ankylosaurus_ tail club · CryolophosaurusEllioti, ' + CC, 0)])),
      at(LB, pic([V('arb09-fig1.jpg', 'Handle (fused vertebrae) and knob (bone plates) · Arbour 2009 Fig 1', 1)], [1, 2, 3])),
      at(RIGHT, pic([V('arb09-fig10.jpg', 'About 100° of side-to-side swing · Arbour 2009 Fig 10', 2)], [2])),
      at(RIGHT, facts([['~100°', 'side-to-side swing', 3], ['big knobs', 'enough force to break bone', 3], ['small knobs', 'not enough', 3]], [3]))
    ]),

    slide('club-steps', 'Building a club', 1, 3, 'Handle first, knob later', [
      at(LEFT, pic([V('arb15-fig4.jpg', 'No club (orange), handle only (green), handle and knob (blue) · Arbour & Currie 2015 Fig 4', 0)])),
      at(RIGHT, facts([
        ['handle', 'stiffened tail vertebrae first, ~122 Ma (_Liaoningosaurus_)', 1],
        ['knob', 'added later: Campanian Asia (_Pinacosaurus_)', 2],
        ['15 → 60 cm', 'knobs grew bigger toward the end of the Cretaceous', 3]
      ]))
    ]),

    slide('zuul', 'Zuul', 1, 5, 'Fighting each other', [
      at(LT, pic([V('zuul-rom.jpg', '_Zuul crurivastator_, Royal Ontario Museum · Montanoceratops, ' + CC, 0)])),
      at(LB, pic([V('arb17-fig7.jpg', 'The _Zuul_ tail club beside other ankylosaurines · Arbour & Evans 2017 Fig 7', 1)], [1])),
      at(LB, pic([V('arb22-fig2.jpg', 'Healed and broken armour plates · Arbour et al. 2022 Fig 2', 3)], [3])),
      at(RIGHT, pic([V('arb22-fig1.jpg', 'Damaged armour (red) gathers on the flanks near the hips · Arbour et al. 2022 Fig 1', 2)], [2, 3]))
    ]),

    two('niches', 'Feeding height', 2, 4, 'Low browsers',
      [V('mal13-fig6.jpg', 'Six to eight big herbivores side by side in Dinosaur Park: ankylosaurs feed lowest · Mallon & Anderson 2013 Fig 6', 0)],
      [V('mal14-fig1.jpg', 'Small, leaf-shaped ankylosaur teeth · Mallon & Anderson 2014 Fig 1', 1)]),

    slide('synth-anky', 'Ankylosaurs: synthesis', 1, 4, 'Synthesis', [
      at(FULL, synth([
        S('bro17-fig2.jpg', '*Anatomy* · armour and horn over the whole body · Brown 2017', [0, 0, 1, 0.68]),
        S('bou18-fig1.jpg', '*Anatomy* · looping nose: heat and water saved · Bourke 2018'),
        S('bro20-fig2.jpg', '*Ecology* · picky fern-eater, near the ground · Brown 2020'),
        S('bro17-fig4.jpg', '*Ecology* · countershaded at 1.3 t: still hunted · Brown 2017'),
        S('arb09-fig1.jpg', '*Anatomy* · a club that could break bone · Arbour 2009'),
        S('arb22-fig1.jpg', '*Behaviour* · flank injuries: clubbing each other · Arbour 2022')
      ], 'Armour against *predators*, clubs used on *rivals*', 3))
    ]),

    /* ================================================================ 3 ORNITHOPODS */
    partTitle('p-orp', 'Ornithopods and hadrosaurs'),
    where('w-orp', 'Ornithopoda'),

    grid('orps', 'Ornithopods', 1, 3, 'Ornithopods', G6, [
      ['td-hypsilophodon.jpg', '_Hypsilophodon_, Early Cretaceous England · ' + TD],
      ['td-tenontosaurus.jpg', '_Tenontosaurus_, Early Cretaceous USA · ' + TD],
      ['td-camptosaurus.jpg', '_Camptosaurus_, Late Jurassic USA · ' + TD],
      ['td-iguanodon.jpg', '_Iguanodon_, Early Cretaceous Europe · ' + TD],
      ['td-muttaburrasaurus.jpg', '_Muttaburrasaurus_, Early Cretaceous Australia · ' + TD],
      ['td-edmontosaurus.jpg', '_Edmontosaurus_, Late Cretaceous North America · ' + TD]
    ]),

    slide('iguanodon', 'Iguanodon', 1, 3, 'Iguanodon', [
      at(LEFT, pic([V('iguanodon-bernissart.jpg', 'One of the Bernissart _Iguanodon_ mounts, 1882 · Aimé Rutot, ' + CC, 0)])),
      at(RT, pic([V('iguanodon-thumb.jpg', 'The thumb spike · Ballista, ' + CC, 1)], [1, 2])),
      at(RB, pic([V('bernissart-section.jpg', 'Over 30 skeletons in a coal-mine sinkhole · van den Broeck 1898, ' + CC, 2)], [2]))
    ]),

    two('teno', 'Tenontosaurus', 2, 3, 'Prey',
      [V('teno-deino.jpg', '_Tenontosaurus_ with _Deinonychus_ teeth and skeletons · Tim Evanson, ' + CC, 0)],
      [V('td-tenontosaurus.jpg', '_Tenontosaurus_ · ' + TD, 1)]),

    /* ---------------------------------------------------------- hadrosaurs */
    grid('hadros', 'Hadrosaurs', 1, 3, 'Hadrosaurs', G8, [
      ['td-edmontosaurus.jpg', '*Saurolophine* · _Edmontosaurus_ · ' + TD],
      ['td-gryposaurus.jpg', '*Saurolophine* · _Gryposaurus_ · ' + TD],
      ['td-maiasaura.jpg', '*Saurolophine* · _Maiasaura_ · ' + TD],
      ['td-saurolophus.jpg', '*Saurolophine* · _Saurolophus_ · ' + TD],
      ['td-corythosaurus.jpg', '*Lambeosaurine* · _Corythosaurus_ · ' + TD],
      ['td-lambeosaurus.jpg', '*Lambeosaurine* · _Lambeosaurus_ · ' + TD],
      ['td-parasaurolophus.jpg', '*Lambeosaurine* · _Parasaurolophus_ · ' + TD],
      ['td-olorotitan.jpg', '*Lambeosaurine* · _Olorotitan_ · ' + TD]
    ]),

    slide('battery', 'Dental battery', 1, 4, 'Dental battery', [
      at(LT, pic([V('edmonto-jaw.jpg', '_Edmontosaurus_ jaw: hundreds of teeth in columns · Tim Evanson, ' + CC, 0)])),
      at(LB, pic([V('hadro-jaws.jpg', 'Adult and juvenile hadrosaur jaws · Paleopod, ' + CC, 1)], [1, 2, 3])),
      at(RIGHT, pic([V('mal14-fig9.jpg', 'One grinding surface from many teeth · Mallon & Anderson 2014 Fig 9', 2),
        V('nab16-fig9.jpg', 'Strong bite at the back of the jaw (red, right tree) in hadrosaurs and ceratopsids · Nabavizadeh 2016 Fig 9', 3)], [2, 3]))
    ]),

    slide('diet', 'Diet', 1, 4, 'Diet', [
      at(LEFT, pic([V('chin17-fig2.jpg', 'Inside hadrosaur dung: rotted conifer wood (a) and crustacean shell (b–d) · Chin et al. 2017 Fig 2', 0)])),
      at(RIGHT, facts([['rotted wood', 'with fungus, from logs', 1], ['crustaceans', 'shell fragments in at least 10 of 15 coprolites', 1], ['seasonal', 'perhaps tied to laying eggs', 2]]))
    ]),

    slide('crests', 'Crests', 1, 5, 'Crests', [
      at(LEFT, pic([V('parasaur-skulls.jpg', '_Parasaurolophus_ skulls with the crest opened: the nasal tubes · Ostrom, ' + CC, 0),
        V('lambeo-tree.jpg', 'Lambeosaurine crests on the family tree · Prieto-Márquez & Wagner, ' + CC, 1)])),
      at(RIGHT, pic([V('far13-fig11.jpg', 'Crest and nasal passages grow with the animal · Farke et al. 2013 Fig 11', 2),
        V('far13-fig4.jpg', 'A baby _Parasaurolophus_ (“Joe”), crest just starting · Farke et al. 2013 Fig 4', 3)], [2, 3]))
    ]),

    slide('mummy', 'Mummies', 1, 4, 'Mummies', [
      at(LEFT, pic([V('edmonto-mummy.jpg', 'The AMNH _Edmontosaurus_ “mummy”: skin over the neck · Osborn 1912, ' + CC, 0),
        V('ser25-fig1.jpg', 'Wyoming’s “mummy zone”: six mummies within 10 km, including _Triceratops_ and _T. rex_ · Sereno et al. 2025 Fig 1', 1)])),
      at(RIGHT, pic([V('ser25-fig2.jpg', 'A fleshy crest down the neck and back, a row of spikes on the tail · Sereno et al. 2025 Fig 2', 2),
        V('ser25-fig3.jpg', 'Hooves on the hind feet · Sereno et al. 2025 Fig 3', 3)], [2, 3]))
    ]),

    slide('dakota', 'Dakota', 1, 4, 'Dakota', [
      at(LEFT, pic([V('dru22-fig2.jpg', '“Dakota”, _Edmontosaurus_, Hell Creek, North Dakota: skin preserved in red · Drumheller et al. 2022 Fig 2', 0),
        V('dru22-fig3.jpg', 'Dried, wrinkled skin; the hand wrapped like a mitten, ending in a hoof-like nail (n) · Drumheller et al. 2022 Fig 3', 1)])),
      at(RIGHT, pic([V('dru22-fig5.jpg', 'Bite punctures in the arm skin and a crocodile-type bite on the bone · Drumheller et al. 2022 Fig 5', 2),
        V('dru22-fig8.jpg', 'Tears in the tail skin, maybe from claws · Drumheller et al. 2022 Fig 8', 3)], [2, 3]))
    ]),

    slide('mummify', 'Making a mummy', 1, 4, 'Making a mummy', [
      at(TOP, pic([V('dru22-fig10.jpg', 'Scavengers open the body (A), insects and microbes clear it out (B), the skin dries over the bones (C) · Drumheller et al. 2022 Fig 10', 0)])),
      at(BL, facts([
        ['bitten', 'crocodile bites on the arm: the first wounds in dinosaur skin', 1],
        ['deflated', 'gas and fluid leak out; the skin dries and drapes over bone', 1],
        ['< 1 mm', 'Wyoming mummies: the “skin” is a clay film on sand, no tissue left', 2]
      ], [1, 2])),
      at(BR, pic([V('ser25-fig4.jpg', 'Tail spikes in cross-section: a thin clay layer (ct) traces the skin · Sereno et al. 2025 Fig 4', 2)], [2]))
    ]),

    slide('maia', 'Maiasaura', 1, 4, 'Good mother lizard', [
      at(LEFT, pic([V('maia-nest.jpg', 'A _Maiasaura_ nest with eggs (cast) · D. Gordon E. Robertson, ' + CC, 0),
        V('hj26-fig1.jpg', 'Adult and young _Maiasaura_ · Hunter & Janis 2026 Fig 1', 1)])),
      at(RT, pic([V('woo15-fig2.jpg', 'Growth from 50 shin bones: fast for 3 years, then slowing · Woodward et al. 2015 Fig 2', 2),
        V('woo15-fig6.jpg', 'Survivors out of 1,000: most die as babies · Woodward et al. 2015 Fig 6', 3)], [2, 3])),
      at(RB, facts([['89.9%', 'died in the first year', 3], ['36%', 'of adult mass by age 3 (~1,260 kg)', 3], ['12.7%', 'yearly deaths in the prime years', 3]], [3]))
    ]),

    slide('care', 'Parental care', 1, 5, 'Fed at the nest?', [
      at(LEFT, pic([V('bert-fig4.jpg', 'Newborn aerobic scope: _Maiasaura_ falls with birds whose young need care · Bert et al. 2025 Fig 4', 0)])),
      at(RT, pic([V('hj26-fig2.jpg', 'Jaw of a nestling: more crushing wear than adults · Hunter & Janis 2026 Fig 2', 1)], [1, 2])),
      at(RB, facts([['40–75 days', 'in the nest', 2], ['crushing wear', 'softer, richer food than adults ate', 2]], [2]))
    ]),

    two('herds', 'Herds', 1, 3, 'Herds',
      [V('paik20-fig1.jpg', 'Yugok-dong tracksite, Korea · Paik et al. 2020 Fig 1', 0)],
      [V('paik20-fig7.jpg', 'Several ornithopods walking side by side (green), one theropod (orange) · Paik et al. 2020 Fig 7', 1)]),

    slide('migrate', 'Migration', 1, 5, 'Migration?', [
      at(LEFT, pic([V('fri09-fig3.jpg', 'Uplands and coastal lowlands sampled · Fricke et al. 2009 Fig 3', 0),
        V('fri09-fig7.jpg', 'Isotopes barely overlap between sites: little long-distance travel · Fricke et al. 2009 Fig 7', 1)])),
      at(RIGHT, pic([V('ter20-fig1.jpg', 'Strontium by region; one hadrosaur\'s 17 teeth · Terrill et al. 2020 Fig 1', 2),
        V('ter20-fig2.jpg', 'The hadrosaur (top) moved at least ~80 km · Terrill et al. 2020 Fig 2', 3)], [2, 3]))
    ]),

    slide('arctic', 'Arctic', 1, 5, 'Arctic residents', [
      at(LT, pic([V('dru21-fig1.jpg', 'Prince Creek, Alaska, 80–85°N · Druckenmiller et al. 2021 Fig 1', 0)])),
      at(LB, pic([V('dru21-fig2.jpg', 'Bones of hatchlings and babies · Druckenmiller et al. 2021 Fig 2', 1)], [1, 2, 3])),
      at(RIGHT, pic([V('dru21-fig5.jpg', 'A breeding year: lay in spring, hatch by summer · Druckenmiller et al. 2021 Fig 5', 2),
        V('snow21-fig1.jpg', 'Hadrosaurs in snow · Current Biology dispatch, 2021 Fig 1', 3)], [2, 3]))
    ]),

    two('axel', 'Farthest north', 2, 2, 'Farthest north',
      [V('vav14-fig4.jpg', 'A hadrosaur bone at (1), on an Arctic landmass cut off by seaways · Vavrek et al. 2014 Fig 4', 0)],
      [V('dru21-fig5.jpg', 'Incubation fits inside the light season · Druckenmiller et al. 2021 Fig 5', 1)]),

    slide('synth-hadro', 'Hadrosaurs: synthesis', 1, 4, 'Synthesis', [
      at(FULL, synth([
        S('mal14-fig9.jpg', '*Anatomy* · a grinding dental battery · Mallon 2014'),
        S('far13-fig11.jpg', '*Anatomy* · crests with air tubes: sound and display · Farke 2013'),
        S('chin17-fig2.jpg', '*Ecology* · leaves, rotten wood, even crabs · Chin 2017'),
        S('woo15-fig2.jpg', '*Ecology* · fast growth, heavy losses young · Woodward 2015'),
        S('bert-fig4.jpg', '*Behaviour* · nestlings that needed care · Bert 2025'),
        S('paik20-fig7.jpg', '*Behaviour* · walked in groups · Paik 2020'),
        S('ter20-fig2.jpg', '*Behaviour* · moved tens, not thousands, of km · Terrill 2020'),
        S('dru21-fig5.jpg', '*Ecology* · nested in the Arctic, year-round · Druckenmiller 2021')
      ], '*Chewing* specialists that grew up fast in *colonies* and stayed put, even in the Arctic', 4))
    ]),

    /* ================================================================ 4 CERATOPSIANS */
    partTitle('p-cer', 'Ceratopsians: horns and frills'),
    where('w-cer', 'Ceratopsia'),

    grid('early-cer', 'Early ceratopsians', 1, 3, 'Early ceratopsians', (i) => [24 + (i % 2) * 780, 124 + Math.floor(i / 2) * 339, 764, 323], [
      ['td-psittacosaurus.jpg', '_Psittacosaurus_, Early Cretaceous Asia · ' + TD],
      ['td-aquilops.jpg', '_Aquilops_, Early Cretaceous Montana · ' + TD],
      ['td-auroraceratops.jpg', '_Auroraceratops_, Early Cretaceous China · ' + TD],
      ['td-protoceratops.jpg', '_Protoceratops_, Late Cretaceous Mongolia · ' + TD]
    ]),

    slide('psitta', 'Psittacosaurus', 1, 4, 'Psittacosaurus', [
      at(LEFT, pic([V('psitta-smf.jpg', '_Psittacosaurus_ SMF R 4970, with skin and tail bristles · Vinther et al., ' + CC, 0),
        V('psitta-bristles.jpg', 'The tail bristles under laser light · Bell et al., ' + CC, 1)])),
      at(RIGHT, pic([V('vin16-fig3.jpg', 'Colour pattern: dark above, pale below · Vinther et al. 2016 Fig 3', 2),
        V('vin16-fig4.jpg', 'Countershading tested on models in two kinds of light · Vinther et al. 2016 Fig 4', 3)], [2, 3]))
    ]),

    two('repeno', 'Psittacosaurus as prey', 2, 2, 'Prey',
      [V('psitta-repenomamus.jpg', 'The mammal _Repenomamus_ attacking a _Psittacosaurus_ (a real fossil pair) · Michael Skrepnick, ' + CC, 0)],
      [V('vin16-fig1.jpg', 'The colour reconstruction of SMF R 4970 · Vinther et al. 2016 Fig 1', 1)]),

    slide('babysit', 'Babysitter', 1, 5, 'Babysitter?', [
      at(TOP, pic([V('hed14-fig2.jpg', 'DMNH D2156: one larger _Psittacosaurus_ (top right) and many young · Hedrick et al. 2014 Fig 2', 0)])),
      at(BL, facts([
        ['1 + 34', '“an adult” with 34 young in 0.5 m², read as care · Meng et al. 2004', 1],
        ['not adult', 'the big one was still growing; the young were post-hatchlings · Hedrick et al. 2014', 3]
      ], [1, 2, 3])),
      at(BR, pic([V('hed14-fig10.jpg', 'The young lie lined up, as if laid down by a flow · Hedrick et al. 2014 Fig 10', 2)], [2, 3]))
    ]),

    slide('proto', 'Protoceratops', 1, 4, 'Protoceratops frills', [
      at(LT, pic([V('hone16-fig1.jpg', 'Four size classes, 37 skulls · Hone et al. 2016 Fig 1', 0)])),
      at(LB, pic([V('hone16-fig4.jpg', 'Frill length and width grow faster than the skull · Hone et al. 2016 Fig 4', 1)], [1, 2])),
      at(RIGHT, pic([V('hone16-fig2.jpg', 'Skull shape changes as they grow · Hone et al. 2016 Fig 2', 1),
        V('hone16-fig5.jpg', 'Display, as imagined · Rebecca Gelernter, in Hone et al. 2016 Fig 5', 2)], [1, 2]))
    ]),

    two('proto-nest', 'Protoceratops nest', 2, 2, 'Nest of young',
      [V('proto-nest.jpg', 'A _Protoceratops_ nest: 15 young buried together (MPC-D 100/530) · PaleoNeolitic, ' + CC, 0)],
      [V('td-protoceratops.jpg', '_Protoceratops_ · ' + TD, 1)]),

    /* ---------------------------------------------------------- ceratopsids */
    grid('cers', 'Ceratopsids', 1, 3, 'Ceratopsids', G8, [
      ['td-diabloceratops.jpg', '*Centrosaurine* · _Diabloceratops_ · ' + TD],
      ['td-styracosaurus.jpg', '*Centrosaurine* · _Styracosaurus_ · ' + TD],
      ['td-pachyrhinosaurus.jpg', '*Centrosaurine* · _Pachyrhinosaurus_ · ' + TD],
      ['td-lokiceratops.jpg', '*Centrosaurine* · _Lokiceratops_ · ' + TD],
      ['td-utahceratops.jpg', '*Chasmosaurine* · _Utahceratops_ · ' + TD],
      ['td-arrhinoceratops.jpg', '*Chasmosaurine* · _Arrhinoceratops_ · ' + TD],
      ['td-torosaurus.jpg', '*Chasmosaurine* · _Torosaurus_ · ' + TD],
      ['td-triceratops.jpg', '*Chasmosaurine* · _Triceratops_ · ' + TD]
    ]),

    two('skulls', 'Skulls', 1, 4, 'Horns and frills',
      [V('knapp18-fig1.jpg', 'Skulls on a simple tree (top); three kinds of character compared: display, other visible, internal · Knapp et al. 2018 Fig 1', 0)],
      [V('sam10-fig6.jpg', '_Kosmoceratops_: 15 horns and hooks · Sampson et al. 2010 Fig 6', 1),
        V('kosmo.jpg', '_Kosmoceratops_ · Durbed, ' + CC, 2)]),

    two('laramidia', 'Laramidia', 2, 3, 'Laramidia',
      [V('sam10-fig1.jpg', 'North America split by a seaway, about 75 Ma · Sampson et al. 2010 Fig 1', 0)],
      [V('sam10-fig8.jpg', 'Different ceratopsids north and south · Sampson et al. 2010 Fig 8', 1)]),

    two('cer-jaws', 'Jaws', 1, 4, 'Slicing jaws',
      [V('nab23-fig2.jpg', '_Psittacosaurus_, _Protoceratops_, _Centrosaurus_, _Torosaurus_ · Nabavizadeh 2023 Fig 2', 0)],
      [V('nab23-fig8.jpg', 'Jaw muscles of _Triceratops_ · Nabavizadeh 2023 Fig 8', 1),
        V('mal14-fig6.jpg', 'Ceratopsid teeth: a slicing battery · Mallon & Anderson 2014 Fig 6', 2)]),

    slide('signals', 'Signals', 1, 5, 'Why ornaments?', [
      at(LEFT, pic([V('knapp18-fig2.jpg', 'Species living together are no more different in ornament than species apart · Knapp et al. 2018 Fig 2', 0)])),
      at(RIGHT, facts([
        ['46', 'species, 1,035 pairs compared', 1],
        ['fast', 'display traits change fastest', 1],
        ['not', 'species recognition: neighbours were not more different', 2],
        ['→', 'mates and rivals: socio-sexual signals', 3]
      ]))
    ]),

    slide('fights', 'Horn fights', 1, 5, 'Horn fights', [
      at(LEFT, pic([V('far09-fig1.jpg', 'Where lesions are: _Triceratops_ vs _Centrosaurus_ · Farke et al. 2009 Fig 1', 0)])),
      at(RT, pic([V('nab23-fig3.jpg', 'Two _Triceratops_ with horns locked · Nabavizadeh 2023 Fig 3', 1)], [1, 2])),
      at(RB, facts([['frill', 'damaged more in _Triceratops_ (P = 0.002)', 2], ['→', 'horns locked; the frill took the blows', 2]], [2]))
    ]),

    two('trike-growth', 'Growing horns', 1, 3, 'Growing horns',
      [V('trike-ontogeny.jpg', 'Young to old _Triceratops_: horns curve back, then forward · Tim Evanson, ' + CC, 0)],
      [V('hone16-fig4.jpg', 'Ornaments outgrow the skull · Hone et al. 2016 Fig 4', 1)]),

    slide('bonebeds', 'Bonebeds', 1, 5, 'Mass deaths', [
      at(LEFT, pic([V('chiba15-fig2.jpg', 'McPheeters bonebed: nearly all _Centrosaurus_ · Chiba et al. 2015 Fig 2', 0)])),
      at(RT, pic([V('centro-herd.jpg', 'A _Centrosaurus_ herd · ABelov2014, ' + CC, 1)], [1, 2, 3])),
      at(RB, facts([
        ['dozens', '_Centrosaurus_ bonebeds, one species each: floods killed herds', 2],
        ['88%', 'ceratopsian bones in a _Pachyrhinosaurus_ bed; mixed ages · Fanti et al. 2015', 3]
      ], [2, 3]))
    ]),

    slide('tracks', 'Tracks', 1, 4, 'Tracks', [
      at(LEFT, pic([V('bell25-fig1.jpg', 'Skyline tracksite, Dinosaur Provincial Park · Bell et al. 2025 Fig 1', 0),
        V('bell25-fig7.jpg', 'Ceratopsid footprints, photo and 3D model · Bell et al. 2025 Fig 7', 1)])),
      at(RIGHT, pic([V('bell25-fig2.jpg', 'The map: ceratopsid tracks evenly spaced and parallel · Bell et al. 2025 Fig 2', 2)], [2]))
    ]),

    slide('synth-cer', 'Ceratopsians: synthesis', 1, 4, 'Synthesis', [
      at(FULL, synth([
        S('knapp18-fig1.jpg', '*Diversity* · ornament changes fastest · Knapp 2018'),
        S('nab23-fig8.jpg', '*Anatomy* · beak and slicing jaws · Nabavizadeh 2023', [0, 0, 1, 0.5]),
        S('hone16-fig4.jpg', '*Anatomy* · frills grow late and fast · Hone 2016'),
        S('far09-fig1.jpg', '*Behaviour* · horn-locking injuries · Farke 2009'),
        S('chiba15-fig2.jpg', '*Behaviour* · died together in herds · Chiba 2015', [0, 0, 1, 0.5]),
        S('bell25-fig2.jpg', '*Behaviour* · walked together · Bell 2025', [0, 0, 1, 0.5])
      ], 'Horns and frills were *social signals and weapons*, in animals that lived in *herds*', 3))
    ]),

    /* ================================================================ wrap-up */
    slide('end', 'Ornithischians: one line each', 1, 5, 'One line each', [
      at(FULL, synth([
        S('pp/heterodontosaurus.svg', '*Heterodontosaurs* · small, fuzzy, early chewers'),
        S('pp/pachycephalosaurus.svg', '*Pachycephalosaurs* · domes for butting rivals'),
        S('pp/stegosaurus.svg', '*Stegosaurs* · plates to show, spikes to hit'),
        S('pp/ankylosaurus.svg', '*Ankylosaurs* · armour for predators, clubs for rivals'),
        S('pp/parasaurolophus.svg', '*Hadrosaurs* · chewers in colonies, year-round residents'),
        S('pp/triceratops.svg', '*Ceratopsians* · signals and weapons, in herds')
      ], 'The plant-eaters\' answers to *predators* and to *each other*', 3))
    ])
  ];

  function range(a, b) { const r = []; for (let i = a; i <= b; i++) r.push(i); return r; }

  root.ORN = { papers: {}, railTitle: '', rail: [], segments };
})(this);
