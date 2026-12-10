/* Highlights: ten fossils from the ornithischia deck, ankylosaurs to the end, rapid-fire.
 * Engine, styles and pictures are the parent deck's (../js, ../css, ../img); only the words
 * and the order live here. Each slide takes two presses: the fossil, then a second picture
 * and the one-line finding.
 *
 * Text style:  _Name_ italic   *word* accent
 */
(function (root) {
  'use strict';

  /* Picture sizes are keyed by the path inside img/; pictures here load from ../img/. */
  Object.keys(root.DIMS).forEach((k) => { root.DIMS['../img/' + k] = root.DIMS[k]; });

  const LEFT = [24, 124, 760, 560], RIGHT = [812, 124, 764, 560], POINT = [24, 694, 1552, 92];
  const CC = 'Wikimedia Commons', TD = 'TotalDino, ' + CC;
  const TOTAL = 10;
  let n = 0;

  const pic = (box, [src, cap], builds) => ({ kind: 'pic', box, builds, views: [{ src: '../img/' + src, cap, at: 0 }] });

  function fossil(id, topic, left, right, point) {
    n += 1;
    return {
      id, title: topic, tier: 1, min: 0.8, builds: [{}, {}],
      items: [
        { kind: 'head', box: [0, 46, 1600, 72], crumb: `*${n}* of ${TOTAL}`, topic },
        pic(LEFT, left),
        pic(RIGHT, right, [1]),
        { kind: 'synth', box: POINT, cards: [], cols: 1, point: { text: point, at: 1 } }
      ]
    };
  }

  const segments = [
    { id: 'title', title: 'Ornithischian highlights', min: 0.3, tier: 1, builds: [{}], items: [{ kind: 'cover', box: [0, 0, 1600, 790], pic: '../img/cover.jpg', title: 'Ten coolest ornithischian finds' }] },

    fossil('boreal', 'Borealopelta',
      ['boreal-rtm.jpg', '_Borealopelta_ at the Royal Tyrrell Museum · Chris Woodrich, ' + CC],
      ['td-borealopelta.jpg', 'Reddish-brown, from melanin traces (Brown et al. 2017) · TotalDino'],
      'Armor and skin still in place after *110 million years*'),

    fossil('gut', 'Last meal',
      ['bro20-fig1.jpg', 'The stomach mass (orange) in _Borealopelta_ · Brown et al. 2020 Fig 1'],
      ['bro20-fig6.jpg', 'What the stomach held · Brown et al. 2020 Fig 6'],
      'Its stomach still held its last meal: *ferns and charcoal*'),

    fossil('zuul', 'Zuul',
      ['zuul-rom.jpg', '_Zuul crurivastator_, Royal Ontario Museum · Montanoceratops, ' + CC],
      ['arb22-fig1.jpg', 'Broken armor (red) on the flanks · Arbour et al. 2022 Fig 1'],
      'Its wounds match blows from *another ankylosaur’s tail club*'),

    fossil('crests', 'Parasaurolophus',
      ['td-parasaurolophus.jpg', '_Parasaurolophus_ · ' + TD],
      ['far13-fig11.jpg', 'Nasal passages, adult (A) to juvenile (C) · Farke et al. 2013 Fig 11'],
      'Air looped through the hollow crest, probably to make *loud calls*'),

    fossil('mummy', 'Duckbill mummies',
      ['ser25-fig2.jpg', '_Edmontosaurus_ mummies with a living lizard · Sereno et al. 2025 Fig 2'],
      ['ser25-fig3.jpg', 'The hooved hind foot · Sereno et al. 2025 Fig 3'],
      '_Edmontosaurus_ had *hooves* and a fleshy crest down its back'),

    fossil('arctic', 'Arctic dinosaurs',
      ['snow21-fig1.jpg', 'Alaska’s Prince Creek dinosaurs · Julio Lacerda, _Current Biology_ 2021'],
      ['dru21-fig2.jpg', 'Hatchling bones from Prince Creek · Druckenmiller et al. 2021 Fig 2'],
      'Dinosaurs nested in the *Arctic* and stayed through the dark winter'),

    fossil('psitta', 'Psittacosaurus',
      ['psitta-smf.jpg', '_Psittacosaurus_ SMF R 4970, skin and bristles · Vinther et al., ' + CC],
      ['vin16-fig3.jpg', 'Its color pattern · Vinther et al. 2016 Fig 3'],
      'Its skin preserves its *camouflage*: dark above, pale below'),

    fossil('repeno', 'Mammal attack',
      ['td-psittacosaurus.jpg', '_Psittacosaurus_ · ' + TD],
      ['psitta-repenomamus.jpg', '_Repenomamus_, drawn from a real fossil pair · Michael Skrepnick'],
      'This *mammal* died while attacking a dinosaur'),

    fossil('kosmo', 'Kosmoceratops',
      ['kosmo.jpg', '_Kosmoceratops_ · Durbed, ' + CC],
      ['sam10-fig6.jpg', 'The skull from above and the side · Sampson et al. 2010 Fig 6'],
      '*15 horns* and hooks on one skull'),

    fossil('fights', 'Triceratops',
      ['nab23-fig3.jpg', 'Two _Triceratops_ with horns locked · Nabavizadeh 2023 Fig 3'],
      ['far09-fig1.jpg', 'Injury counts: _Triceratops_ (A), _Centrosaurus_ (B) · Farke et al. 2009 Fig 1'],
      'Wounds on _Triceratops_ frills fit *horn fights*')
  ];

  root.ORN = { papers: {}, railTitle: '', rail: [], segments };
})(this);
