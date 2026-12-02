/* Every word on screen, and the order. Edit wording here; layout lives in the parts.
 *
 * Pictures first: each slide is the papers' own figures (img/, cut by tools/crop_figs.py)
 * or whole-animal restorations and photos from Wikimedia Commons (tools/photos.py),
 * with a one-line caption naming the source. Each part ends on a synthesis: one
 * thumbnail per line of evidence, then the point they build to. What to say aloud is
 * in readme.md, not on the slides.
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
  /* A 4 × 2 grid of whole animals. */
  const G8 = (i) => [24 + (i % 4) * 392, 124 + Math.floor(i / 4) * 339, 376, 323];
  /* Top strip and two boxes under it. */
  const TOP = [24, 124, 1552, 300], BL = [24, 444, 760, 342], BR = [812, 444, 764, 342];

  /* A picture from img/ with an optional crop [l, t, r, b] and ring, as fractions of the file. */
  const V = (name, cap, at, crop, ring) => ({ src: 'img/' + name, cap: cap || '', at: at || 0, crop, ring });
  /* head: the topic card on the right, naming the concept (1-3 words, no question). */
  const head = (topic) => ({ kind: 'head', box: [0, 46, 1600, 72], topic });
  const pic = (views, builds) => ({ kind: 'pic', views, builds });
  const facts = (chips, builds) => ({ kind: 'facts', chips: chips.map(([n, l, at]) => ({ n, l, at: at || 0 })), builds });
  /* A synthesis card: picture, crop, a few words. */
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
      });
    }
    const builds = []; for (let b = 0; b <= n; b++) builds.push({});
    return { id, title, tier, min, builds, items: [head(topic)].concat(items) };
  }

  /* Two pictures, left then right. */
  const two = (id, title, tier, min, topic, l, r) => slide(id, title, tier, min, topic, [at(LEFT, pic(l)), at(RIGHT, pic(r))]);

  const partTitle = (id, text, tier) => ({ id, title: text.replace(/_/g, ''), min: 0.3, tier: tier || 1, builds: [{}], items: [{ kind: 'title', box: [100, 200, 1400, 500], n: true, text }] });

  const CC = 'Wikimedia Commons';

  const segments = [
    /* ---------------------------------------------------------- cover */
    { id: 'title', title: 'Sauropods', min: 1, tier: 1, builds: [{}], items: [{ kind: 'cover', box: [0, 0, 1600, 790], pic: 'img/life-patagotitan.jpg', title: 'Sauropods' }] },

    /* ---------------------------------------------------------- 1 origins and body plans */
    partTitle('p-origins', 'Origins and body plans'),

    two('bodyplan', 'Body plan', 1, 3, 'Body plan',
      [V('otero-bodyplan.jpg', 'Sauropodomorph body plans, _Panphagia_ to _Rapetosaurus_ · Alejandro Otero, ' + CC, 0)],
      [V('bat-fig1.jpg', 'Body-volume models on a time-calibrated tree · Bates et al. 2016 Fig 1', 1)]),

    two('tree', 'Family tree', 1, 3, 'Major groups',
      [V('man10-fig1.jpg', 'The major lineages · Mannion & Upchurch 2010 Fig 1', 0)],
      [V('man19-fig43.jpg', 'Eusauropods in time, colored by continent · Mannion et al. 2019 Fig 43', 1)]),

    slide('groups', 'Whole animals', 1, 4, 'Major groups', [
      ['life-plateosaurus.jpg', '*Early sauropodomorph* · _Plateosaurus_ · Nobu Tamura'],
      ['life-vulcanodon.jpg', '*Early sauropod* · _Vulcanodon_ · Nobu Tamura'],
      ['life-mamenchisaurus.jpg', '*Mamenchisaurid* · _Mamenchisaurus_ · Connor Ashbridge'],
      ['life-turiasaurus.jpg', '*Turiasaur* · _Turiasaurus_ · Mario Lanzas'],
      ['life-apatosaurus.jpg', '*Diplodocid* · _Apatosaurus_ · Connor Ashbridge'],
      ['life-amargasaurus.jpg', '*Dicraeosaurid* · _Amargasaurus_ · Mario Lanzas'],
      ['life-camarasaurus.jpg', '*Camarasaurid* · _Camarasaurus_ · Connor Ashbridge'],
      ['life-giraffatitan.jpg', '*Brachiosaurid* · _Giraffatitan_ · Connor Ashbridge']
    ].map(([f, cap], i) => at(G8(i), pic([V(f, cap, i)], range(i, 7))))),

    slide('titans', 'Titanosauriforms', 1, 3, 'Titanosauriforms', [
      at([24, 124, 760, 323], pic([V('life-giraffatitan.jpg', '*Brachiosaurid* · _Giraffatitan_ · Connor Ashbridge, ' + CC, 0)], [0])),
      at([812, 124, 764, 323], pic([V('life-diamantinasaurus.jpg', '*Early titanosaur* · _Diamantinasaurus_ · Mario Lanzas, ' + CC, 0)], [0])),
      at([24, 463, 760, 323], pic([V('life-saltasaurus.jpg', '*Small titanosaur* · _Saltasaurus_ · Nobu Tamura, ' + CC, 0)], [0])),
      at([812, 463, 764, 323], pic([V('life-patagotitan.jpg', '*Giant titanosaur* · _Patagotitan_ · Mario Lanzas, ' + CC, 0)], [0])),
      at(FULL, pic([V('dem-fig6.jpg', 'Titanosauriforms in time, with the bones that define each group · D\'Emic 2012 Fig 6', 1)], [1]))
    ]),

    slide('bagualia', 'Bagualia', 1, 4, 'Earliest eusauropod', [
      at([24, 124, 760, 300], pic([V('skel-bagualia.jpg', '_Bagualia alba_ · Gomez, Carballido & Pol, ' + CC, 0)])),
      at([24, 452, 760, 334], facts([['179 Ma', 'oldest eusauropod; Cañadón Asfalto, Patagonia', 1], ['> 700 µm', 'tooth enamel', 1], ['3', 'replacement teeth per tooth position', 1]])),
      at(RIGHT, pic([V('pol-fig2.jpg', 'Skull and neck · Pol et al. 2020 Fig 2', 0)]))
    ]),

    two('turnover', 'Toarcian turnover', 1, 4, 'Toarcian turnover',
      [V('pol-fig1.jpg', 'Dated beds, sauropods, teeth and plants · Pol et al. 2020 Fig 1', 0)],
      [V('pol-fig3.jpg', 'Turnover at 180–184 Ma (red band) · Pol et al. 2020 Fig 3', 1),
        V('pol-fig3.jpg', 'Many lineages, then eusauropods only; body mass jumps · Pol et al. 2020 Fig 3c–d', 2, [0, 0.6, 1, 1])]),

    two('gauge', 'Wide gauge', 1, 3, 'Wide gauge',
      [V('man10-fig4.jpg', 'Narrow-gauge (A, _Camarasaurus_ C) and wide-gauge (B, _Opisthocoelicaudia_ D) · Mannion & Upchurch 2010 Fig 4', 0)],
      [V('man10-fig2.jpg', 'Genera through time: titanosaurs (black) and the rest (grey) · Mannion & Upchurch 2010 Fig 2', 1)]),

    slide('pes', 'Feet and mass', 1, 3, 'Feet and body mass', [
      at(FULL, pic([V('jannel-pes.jpg', 'Body mass (A) and the soft-tissue foot pad (B) through time · Jannel et al. 2022, ' + CC, 0)]))
    ]),

    two('com', 'Centre of mass', 2, 3, 'Centre of mass',
      [V('bat-fig2.jpg', 'Volume models of _Dicraeosaurus_ · Bates et al. 2016 Fig 2', 0)],
      [V('bat-fig6.jpg', 'Centre of mass moves forward in titanosauriforms · Bates et al. 2016 Fig 6', 1)]),

    slide('spread', 'Dispersal', 1, 4, 'Dispersal', [
      at(LEFT, pic([V('man19-fig45.jpg', 'Jurassic–Cretaceous sauropod faunas · Mannion et al. 2019 Fig 45', 0),
        V('mc26-fig6.jpg', 'Early somphospondylans: Late Jurassic, earliest and late Early Cretaceous · Mannion & Carvalho 2026 Fig 6', 1)])),
      at(RIGHT, pic([V('por-fig7.jpg', 'Titanosauriforms, colored by continent · Poropat et al. 2016 Fig 7', 2),
        V('por-fig8.jpg', 'Into Australia across Antarctica, ~105–100 Ma · Poropat et al. 2016 Fig 8', 3)], range(2, 3)))
    ]),

    slide('synth-body', 'Body plan: synthesis', 1, 4, 'Synthesis', [
      at(FULL, synth([
        S('otero-bodyplan.jpg', 'Four legs, columnar limbs · Otero'),
        S('pol-fig2.jpg', 'Deep skull, broad teeth, long neck · Pol 2020'),
        S('pol-fig3.jpg', 'Eusauropods take over after 180 Ma · Pol 2020', [0, 0.6, 1, 1]),
        S('man10-fig4.jpg', 'Wide gauge in titanosaurs · Mannion & Upchurch 2010'),
        S('bat-fig6.jpg', 'Weight shifts forward · Bates 2016'),
        S('jannel-pes.jpg', 'Foot pad as mass rises · Jannel 2022', [0, 0, 1, 0.47])
      ], 'Built in steps: *quadruped* → *bulk-feeding eusauropod* → *wide-gauge titanosaur*', 3))
    ]),

    /* ---------------------------------------------------------- 2 ecosystems and diet */
    partTitle('p-eco', 'Ecosystems and diet'),

    two('flora', 'Flora change', 1, 3, 'Flora change',
      [V('pol-fig1.jpg', 'Below the volcanics: ferns, seed ferns, cycads. Above: scaly-leaved conifers · Pol et al. 2020 Fig 1', 0, [0.6, 0.25, 1, 1])],
      [V('plant-araucaria.jpg', 'Monkey puzzle, _Araucaria araucana_, a living araucarian · Vicente Fernández Rioja, ' + CC, 1)]),

    slide('climate', 'Climate', 1, 4, 'Climate niche', [
      at(LEFT, pic([V('uc-fig1.jpg', 'Hot, dry belts as barriers in the Triassic · Upchurch & Chiarenza 2024 Fig 1', 0),
        V('uc-fig3.jpg', 'Latitude, temperature and where sauropods lived · Upchurch & Chiarenza 2024 Fig 3', 1)])),
      at(RIGHT, pic([V('chiarenza-niche.jpg', 'Climate niches: sauropodomorphs (green) toward hot and dry · Chiarenza et al. 2019, ' + CC, 2)], [2]))
    ]),

    slide('plants', 'Food plants', 1, 3, 'Food plants', [
      ['plant-araucaria.jpg', 'Monkey puzzle, _Araucaria_ · Vicente Fernández Rioja'],
      ['plant-equisetum.jpg', 'Horsetail, _Equisetum_ · OpenCage'],
      ['plant-ginkgo.jpg', '_Ginkgo_ · Joe Schneid'],
      ['plant-metasequoia.jpg', 'Dawn redwood, _Metasequoia_ · Crusier']
    ].map(([f, cap], i) => at([24 + i * 392, 124, 376, 662], pic([V(f, cap, i)], range(i, 3))))),

    slide('energy', 'Food value', 1, 4, 'Food value', [
      at(C3(0), pic([V('gill-fig2.jpg', 'Energy, lignin, fibre at 400–2000 ppm CO₂ · Gill et al. 2018 Fig 2', 0)])),
      at(C3(1), pic([V('gill-fig3.jpg', 'Daily food for three sauropod sizes · Gill et al. 2018 Fig 3', 1)], range(1, 2))),
      at(C3(2), pic([V('gill-fig4.jpg', 'Through the Mesozoic · Gill et al. 2018 Fig 4', 2)], [2]))
    ]),

    slide('teeth', 'Teeth and faunas', 1, 3, 'Teeth', [
      at(FULL, pic([V('win-fig1.jpg', 'Three Late Jurassic faunas: Morrison, Lourinhã, Tendaguru; tooth shapes by group · Winkler et al. 2025 Fig 1', 0)]))
    ]),

    two('wear', 'Tooth wear', 1, 4, 'Tooth microwear',
      [V('win-fig2.jpg', 'Microwear by group within each fauna · Winkler et al. 2025 Fig 2', 0)],
      [V('win-fig6.jpg', 'Microwear by fauna · Winkler et al. 2025 Fig 6', 1)]),

    two('habitat', 'Habitat', 2, 3, 'Habitat',
      [V('man10-fig3.jpg', 'Body fossils (A) and trackways (B) · Mannion & Upchurch 2010 Fig 3', 0)],
      [V('san13-fig5.jpg', 'The feeding cascade, with the papers behind each link · Sander 2013 Fig 5', 1)]),

    slide('synth-diet', 'Diet: synthesis', 1, 4, 'Synthesis', [
      at(FULL, synth([
        S('pol-fig1.jpg', 'Tough, scaly-leaved conifers after 180 Ma · Pol 2020', [0.6, 0.25, 1, 0.6]),
        S('gill-fig2.jpg', 'Food value depends on the plant, not just CO₂ · Gill 2018', [0, 0, 1, 0.33]),
        S('gill-fig3.jpg', 'Daily food by body size · Gill 2018', [0, 0.62, 1, 1]),
        S('win-fig2.jpg', 'Wear differs by group · Winkler 2025', [0, 0, 1, 0.3]),
        S('chiarenza-niche.jpg', 'Hot, dry climates · Chiarenza 2019'),
        S('san13-fig1.jpg', 'No chewing, big gut · Sander 2013', [0, 0, 0.6, 1])
      ], 'Bulk feeders on *tough, abundant plants*, groups splitting the menu', 3))
    ]),

    /* ---------------------------------------------------------- 3 giant size */
    partTitle('p-giant', 'Giant size'),

    slide('patagotitan', 'Patagotitan', 1, 4, 'Patagotitan', [
      at(TOP, pic([V('car-fig1.jpg', 'Bones found (colors) and missing (pale blue) · Carballido et al. 2017 Fig 1', 0)])),
      at(BL, pic([V('size-patagotitan.jpg', 'Against a blue whale, an elephant, a giraffe, a person · GabrielRiehl, ' + CC, 1)], range(1, 2))),
      at(BR, facts([['69 t', '± 17 t, from limb-bone circumference', 2], ['6', 'individuals in one quarry', 2]], [2]))
    ]),

    two('mass-tree', 'Body mass', 1, 4, 'Body mass evolution',
      [V('car-fig3.jpg', 'Body mass on the somphospondylan tree; red = heaviest · Carballido et al. 2017 Fig 3', 0)],
      [V('jannel-pes.jpg', 'Sauropodomorph body mass through time · Jannel et al. 2022, ' + CC, 1, [0, 0, 1, 0.47])]),

    two('cascade', 'Cascade model', 1, 5, 'Cascade model',
      [V('san13-fig1.jpg', 'Five cascades that end in very high body mass · Sander 2013 Fig 1', 0)],
      [V('san13-fig10.jpg', 'Where on the tree each trait arose · Sander 2013 Fig 10', 1)]),

    two('growth', 'Bone growth', 1, 4, 'Bone growth',
      [V('san11-fig2.jpg', 'Fibrolamellar bone: laid down fast, around blood vessels · Sander et al. 2011 Fig 17.2', 0),
        V('san11-fig4.jpg', 'One year: fast zone, slow band, growth line · Sander et al. 2011 Fig 17.4', 1)],
      [V('san11-fig8.jpg', '_Mamenchisaurus_ ulna · Sander et al. 2011 Fig 17.8', 2),
        V('san11-fig9.jpg', '_Apatosaurus_: femur length and mass, year by year · Sander et al. 2011 Fig 17.9', 3)]),

    slide('rate', 'Growth rate', 1, 3, 'Growth rate', [
      at(LEFT, pic([V('san11-fig10.jpg', 'Maximum growth rate against adult mass · Sander et al. 2011 Fig 17.10', 0)])),
      at(RIGHT, facts([['26 + 6', 'annual cycles, then slow outer bone: one _Mamenchisaurus_ ulna', 1], ['~2,500 kg', 'gained in one year, _Apatosaurus_', 1]], [1]))
    ]),

    slide('rearing', 'Rearing up', 2, 4, 'Rearing up', [
      at(LEFT, pic([V('rearing.jpg', 'Rearing sauropods with an elephant and a gerenuk · Steveoc 86 & Scott Hartman, ' + CC, 0)])),
      at(RIGHT, pic([V('sil-fig1.jpg', 'Seven sauropods sampled · Silva Junior et al. 2025 Fig 1', 1),
        V('sil-fig5.jpg', 'Femur stress with muscles pulling; _Dreadnoughtus_ 15.7 MPa · Silva Junior et al. 2025 Fig 5', 2)], range(1, 2)))
    ]),

    slide('synth-size', 'Size: synthesis', 1, 4, 'Synthesis', [
      at(FULL, synth([
        S('san13-fig1.jpg', 'Many traits feed size · Sander 2013'),
        S('san11-fig9.jpg', 'Fast, steady growth · Sander 2011'),
        S('san11-fig10.jpg', 'Growth rates like big mammals · Sander 2011'),
        S('gill-fig3.jpg', 'Enough food energy · Gill 2018', [0, 0.62, 1, 1]),
        S('car-fig3.jpg', 'Giants arose more than once · Carballido 2017'),
        S('sil-fig5.jpg', 'Biggest femora strain most · Silva Junior 2025', [0, 0.72, 1, 1])
      ], 'Size had many enablers; the *limits* look mechanical', 3))
    ]),

    /* ---------------------------------------------------------- 4 life */
    partTitle('p-life', 'Breeding, movement, physiology'),

    slide('nest-site', 'Geothermal nesting', 1, 4, 'Nesting site', [
      at(LEFT, pic([V('fio-fig17.jpg', 'Sanagasta in the Early Cretaceous: geysers, hot springs, boiling water below · Fiorelli et al. 2012 Fig 17', 0)])),
      at(RIGHT, pic([V('fio-fig6.jpg', 'Yellowstone today (A, C) and Sanagasta (B, D) · Fiorelli et al. 2012 Fig 6', 1),
        V('fio-fig15.jpg', 'Clutches and eggs in place · Fiorelli et al. 2012 Fig 15', 2)], [1, 2])),
      at(RIGHT, facts([['> 70', 'clutches', 3], ['up to 35', 'eggs in one clutch', 3], ['21 cm', 'egg diameter', 3]], [3]))
    ]),

    two('nesting', 'Nests and hatchlings', 1, 3, 'Nests and hatchlings',
      [V('vila-nesting.jpg', 'A titanosaur scrapes a nest, lays, covers it · Vila et al. 2010, ' + CC, 0)],
      [V('wilson-sanajeh.jpg', 'Hatchling titanosaur bones (A) and eggshell (B, C) · Wilson et al. 2010, ' + CC, 1)]),

    slide('repro', 'Reproduction cascade', 2, 2, 'Reproduction', [
      at(FULL, pic([V('san13-fig4.jpg', 'The reproduction cascade · Sander 2013 Fig 4', 0)]))
    ]),

    slide('tracks', 'Trackways', 1, 4, 'Trackways', [
      at(LEFT, pic([V('bla-fig6.jpg', 'Prince Charles\'s Point, Isle of Skye: 131 tracks · Blakesley et al. 2025 Fig 6', 0),
        V('bla-fig21.jpg', 'One sauropod trackway · Blakesley et al. 2025 Fig 21', 1)])),
      at(RIGHT, pic([V('bla-fig29.jpg', 'Which way they walked (a) and the ripples (b); SA = sauropod · Blakesley et al. 2025 Fig 29', 2)], [2]))
    ]),

    slide('turning', 'A turning trackway', 2, 2, 'Trackways', [
      at(FULL, pic([V('lallensack-turn.jpg', 'A sauropod turning, Copper Ridge, Utah · Jens Lallensack, ' + CC, 0)]))
    ]),

    two('migration', 'Migration', 1, 4, 'Migration',
      [V('win-fig2.jpg', 'Camarasaurids (orange) alike in Portugal and the USA; flagellicaudatans (purple) vary · Winkler et al. 2025 Fig 2', 0)],
      [V('por-fig8.jpg', 'Dispersal over millions of years is not migration · Poropat et al. 2016 Fig 8', 1)]),

    two('physiology', 'Physiology', 1, 4, 'Metabolism',
      [V('san13-fig7.jpg', 'Bird-like lung: the cascade and its papers · Sander 2013 Fig 7', 0)],
      [V('san13-fig8.jpg', 'High metabolic rate: the cascade and its papers · Sander 2013 Fig 8', 1)]),

    slide('synth-life', 'Life: synthesis', 1, 4, 'Synthesis', [
      at(FULL, synth([
        S('fio-fig17.jpg', 'Eggs laid in hot ground · Fiorelli 2012'),
        S('vila-nesting.jpg', 'Scraped nests, many eggs · Vila 2010'),
        S('wilson-sanajeh.jpg', 'Tiny hatchlings · Wilson 2010'),
        S('san11-fig4.jpg', 'Yearly growth cycles · Sander 2011'),
        S('bla-fig29.jpg', 'Tracks in all directions on Skye · Blakesley 2025'),
        S('win-fig2.jpg', 'Wear hints some migrated · Winkler 2025', [0, 0, 1, 0.3])
      ], '*Many small eggs*, little care, *fast growth*; some may have migrated', 3))
    ]),

    {
      id: 'neck', title: 'Neck posture model', min: 2, tier: 1, builds: [{}],
      items: [head('Neck posture'), { kind: 'link', box: [300, 300, 1000, 300], href: '../', text: 'Neck posture model', sub: 'blood pressure, heart size and energy for a raised neck' }]
    }
  ];

  function range(a, b) { const r = []; for (let i = a; i <= b; i++) r.push(i); return r; }

  root.GIANTS = { papers: {}, railTitle: '', rail: [], segments };
})(this);
