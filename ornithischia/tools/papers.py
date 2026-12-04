"""Paper keys used across the tools. PDFs live in ../papers/ (ornithischia/papers/, gitignored)."""
import os
HERE = os.path.dirname(os.path.abspath(__file__))
PAPERS = os.path.join(HERE, '..', 'papers')
P = {
    # Ornithischia overall
    'boyd15':  'peerj-03-1523.pdf',                                   # Boyd 2015, ornithischian phylogeny and biogeography
    'nor22':   'zlac062.pdf',                                         # Norman et al. 2022, silesaurs as early ornithischians
    'madz21':  'madzia2021-nomen.pdf',                                # Madzia et al. 2021, phylogenetic nomenclature (CC BY)
    'mb12':    'Does_morphological_convergence_imply_fun.pdf',        # Maidment & Barrett 2012, convergent quadrupedalism
    'nab16':   'The Anatomical Record - 2015 - Nabavizadeh - Evolutionary Trends in the Jaw Adductor Mechanics of Ornithischian Dinosaurs.pdf',
    'god14':   '2014Kulinda.pdf',                                     # Godefroit et al. 2014, Kulindadromeus
    'xu09':    'P020091104362654347399.pdf',                          # Xu & Guo 2009, feather origins (Chinese)
    'cha20':   'Growing_with_dinosaurs_a_review_of_dinosaur_reprod.pdf',  # Chapelle, Griffin & Pol 2020, reproduction review
    'knell12': 'Trendsinecologyevolution2012Knell-1copy.pdf',         # Knell et al. 2012, sexual selection in fossils
    # minor groups
    'ser12':   'sereno2012-hetero.pdf',                               # Sereno 2012, Heterodontosauridae (ZooKeys, CC BY)
    'sni11':   'pone.0021422.pdf',                                    # Snively & Theodor 2011, Stegoceras head-butting
    'hg09':    'horner2009-dracorex.pdf',                             # Horner & Goodwin 2009, pachycephalosaur ontogeny (CC BY)
    'pet13':   'peterson2013-pachypath.pdf',                          # Peterson et al. 2013, pachycephalosaur cranial lesions (CC BY)
    # thyreophorans
    'mai15':   'maidment2015-sophie.pdf',                             # Maidment et al. 2015, Stegosaurus 'Sophie' (CC BY)
    'sai15':   'saitta2015-stego.pdf',                                # Saitta 2015, Stegosaurus plate dimorphism (CC BY)
    'mal11':   'mallison2011-kentro.pdf',                             # Mallison 2011, Kentrosaurus tail defence
    'arb09':   'arbour2009-tailclub.pdf',                             # Arbour 2009, tail-club impact forces (CC BY)
    'arb17':   'arbour2017-zuul.pdf',                                 # Arbour & Evans 2017, Zuul (CC BY)
    'arb22':   'rsbl.2022.0404.pdf',                                  # Arbour, Zanno & Evans 2022, Zuul flank injuries
    'arb15':   'arbour2015-clubs.pdf',                                # Arbour & Currie 2015, tail clubs stepwise (J Anat)
    'rav17':   'raven2017-stegophylo.pdf',                            # Raven & Maidment 2017, stegosaur phylogeny (accepted preprint)
    'bou18':   'bourke2018-airways.pdf',                              # Bourke et al. 2018, ankylosaur nasal airways (CC BY)
    'bro17':   'brown2017-boreal.pdf',                                # Brown et al. 2017, Borealopelta colour (CC BY-NC-ND)
    'bro20':   'brown2020-gut.pdf',                                   # Brown et al. 2020, Borealopelta gut contents (CC BY)
    # ornithopods and hadrosaurs
    'far13':   'farke2013-parasaur.pdf',                              # Farke et al. 2013, juvenile Parasaurolophus (CC BY)
    'mal13':   'mallon2013-skulls.pdf',                               # Mallon & Anderson 2013, skull ecomorphology (CC BY)
    'mal14':   'mallon2014-teeth.pdf',                                # Mallon & Anderson 2014, tooth wear (CC BY)
    'chin17':  'chin2017-crustacean.pdf',                             # Chin et al. 2017, crustaceans in coprolites (CC BY)
    'dru22':   'drumheller2022-mummy.pdf',                            # Drumheller et al. 2022, Edmontosaurus mummy (CC BY)
    'ser25':   'sereno2025-mummy.pdf',                                # Sereno et al. 2025, Edmontosaurus mummies, hooves (CC BY)
    'woo15':   'woodward2015-maia.pdf',                               # Woodward et al. 2015, Maiasaura growth and survival
    'bert':    'Neonatal_state_and_degree_of_necessity_for_parenta.pdf',  # Bert et al. 2023, Maiasaura neonatal metabolism
    'hj26':    'toothwear.pdf',                                       # Hunter & Janis 2026, juvenile Maiasaura tooth wear
    'paik20':  'paik2020-ornithopod-gregarious.pdf',                  # Paik et al. 2020, ornithopod trackways
    'fri09':   'Frickeetal.2009Hadrosauridmigrationisotope.pdf',      # Fricke et al. 2009, hadrosaur C/O isotopes
    'ter20':   'rsbl.2019.0930.pdf',                                  # Terrill et al. 2020, hadrosaur Sr isotopes
    'dru21':   'PIIS0960982221007399.pdf',                            # Druckenmiller et al. 2021, polar nesting
    'snow21':  'PIIS0960982221009787.pdf',                            # dispatch on Druckenmiller 2021
    'vav14':   'VavrekHillsCurrie-2014-AHadrosauridDinosauriaOrnithischiafromtheLateCretaceousCampanianKangukFormationofAxelHei.pdf',
    # ceratopsians
    'nab23':   'The Anatomical Record - 2023 - Nabavizadeh - How Triceratops got its face  An update on the functional evolution of the.pdf',
    'meng04':  'Palaeontology_Parental_care_in_an_ornithischian_di.pdf',  # Meng et al. 2004, Psittacosaurus 'babysitter'
    'hed14':   '1-s2.0-S0195667114001347-main.pdf',                   # Hedrick et al. 2014, Psittacosaurus bonebed taphonomy
    'hone16':  'hone2016-proto.pdf',                                  # Hone, Wood & Knell 2016, Protoceratops frill allometry
    'knapp18': 'knapp2018-ornament.pdf',                              # Knapp et al. 2018, ornament and sympatry (CC BY)
    'sam10':   'sampson2010-kosmo.pdf',                               # Sampson et al. 2010, Kosmoceratops, Utahceratops (CC BY)
    'far09':   'farke2009-triceratops.pdf',                           # Farke, Wolff & Tanke 2009, Triceratops combat (CC BY)
    'chiba15': 'chiba2015.pdf',                                       # Chiba et al. 2015, Centrosaurus bonebed
    'fanti15': 'fanti2015.pdf',                                       # Fanti et al. 2015, Pachyrhinosaurus bonebed
    'bell25':  'Bell et al 2025 Ceratopsid.pdf',                      # Bell et al. 2025, ceratopsid tracksite (CC BY)
    'han24':   'Exceptional-Early-Jurassic-fossils-with-leathery-eggs-shed-light-on-dinosaur-reproductive.pdf',  # Han et al. 2024, Qianlong eggs
}
def pdf(key):
    return os.path.join(PAPERS, P[key])
