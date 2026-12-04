# Ornithischians

A lecture deck on ornithischian dinosaurs, one group at a time, for about four class sessions: the overview and the small groups (heterodontosaurs, small bipeds, pachycephalosaurs), thyreophorans, ornithopods and hadrosaurs, and ceratopsians. The slides carry almost no text. Each slide shows the papers' own figures, whole-animal restorations and specimen photos from Wikimedia Commons, or PhyloPic silhouettes, with a one-line caption naming the source. Five groups (pachycephalosaurs, stegosaurs, ankylosaurs, hadrosaurs, ceratopsians) end on a synthesis slide: one card per independent line of evidence (structure, models, injuries, isotopes, growth…), all pointing at one conclusion. A synthesis appears only where separate lines really converge; the overview and heterodontosaurs have none. The last slide gives each group's take-away in one line. What to say goes in this readme, not on the slides.

Open `index.html`. Keys: → or space for next, ← for back, `[` `]` for previous/next topic, L for level (1 condensed, 2 adds the extra slides, 3 the same as 2 for now), T for theme, B to blank the screen, C for the clock.

Engine copied from `../sauropod/giants` (deck.js and the util, intro, walk, facts and synth parts). New here: `js/parts/clado.js`, a cladogram with PhyloPic silhouettes at the tips. It builds up clade by clade on the family-tree slide and opens each unit with the whole tree and then that unit's clade lit (the `w-…` slides).

## Order

1. **The bird-hipped dinosaurs** (~1 session). Hip and beak · family tree (built in four steps) · eight body plans · origin (silesaurs?) · time and place (level 2) · chewing · four legs, three times · scales and filaments · eggs and growth (level 2). Then the small groups: **heterodontosaurs** (tree, *Heterodontosaurus*, teeth, *Tianyulong*), **small bipeds** (level 2), **pachycephalosaurs** (tree, four genera, growing a dome, dome structure, wounds, synthesis).
2. **Thyreophorans** (~1 session). Tree · early armour · **stegosaurs** (four genera, Sophie, plates, thagomizer, synthesis) · **ankylosaurs** (six genera, *Borealopelta*, countershading, last meal, nose, tail club, building a club, *Zuul*, feeding height (level 2), synthesis).
3. **Ornithopods and hadrosaurs** (~1 session). Tree · six ornithopods · *Iguanodon* · *Tenontosaurus* as prey (level 2) · eight hadrosaurs · dental battery · diet · crests · mummies · Dakota · making a mummy · *Maiasaura* · fed at the nest? · herds · migration? · Arctic residents · farthest north (level 2) · synthesis.
4. **Ceratopsians** (~1 session). Tree · four early ceratopsians · *Psittacosaurus* · *Psittacosaurus* as prey (level 2) · babysitter? · *Protoceratops* frills · nest of young (level 2) · eight ceratopsids · horns and frills · Laramidia (level 2) · slicing jaws · why ornaments? · horn fights · growing horns · mass deaths · tracks · synthesis. Then one line per group.

69 slides at level 1, 78 at level 2.

## Take-aways, one per group

- **Pachycephalosaurs**: the dome was a weapon used on each other, grown only as adults.
- **Stegosaurs**: plates to be seen, spikes to hit predators.
- **Ankylosaurs**: armour against predators, clubs used on rivals.
- **Hadrosaurs**: residents, not long-distance migrants, even through the polar winter (isotopes, strontium, Arctic babies, incubation time).
- **Ceratopsians**: not species labels; horns and frills were adult signals and weapons used on rivals.

## Rebuilding

The tools need poppler (`pdftoppm`) and Pillow. The PDFs are in `papers/`, which is gitignored.

```
python3 tools/crop_figs.py     # figures cropped from the PDFs -> img/, js/dims.js
python3 tools/webfigs.py       # figures served as images (PLoS ONE, PubMed Central) -> img/, js/dims.js
python3 tools/photos.py        # Wikimedia Commons images -> img/, js/dims.js (skips files already there; --force refetches)
python3 tools/ppdims.py        # adds the PhyloPic silhouettes' sizes to js/dims.js
JSDOM=/path/to/jsdom node tests/deck.smoke.js
tools/shoot.sh OUTDIR L2/4.2 L2/12   # headless screenshots, level/segment.build, six at a time
```

`tools/pages.py OUT.png key:page …` renders pages three across with a 10% grid for reading crop boxes; `tools/grid.py KEY PAGE out.png` does one page. Paper keys are in `tools/papers.py`.

## Pictures

- **Paper figures** are cropped from the PDFs (`tools/crop_figs.py`) or, for open-access papers, fetched whole (`tools/webfigs.py`). Those PubMed Central images are about 750 px wide, which is fine in a half-slide box.
- **Whole animals** are almost all from one artist, TotalDino, on Wikimedia Commons (CC BY 4.0, CC BY-SA 4.0 or CC0; each file's license is in `tools/photos.py`). One style across every grid.
- **Specimen photos and other art** from Commons, credited in each caption, licenses in `tools/photos.py`. The cover is J. T. Csotonyi's Dinosaur Park Formation panorama (CC BY 2.5). The two hip diagrams are by Fred the Oyster (CC BY-SA 4.0).
- **Silhouettes** from PhyloPic, in `img/pp/`:

| File | Taxon | Artist | License | PhyloPic image |
|---|---|---|---|---|
| silesaurus.svg | *Silesaurus opolensis* | Mathew Wedel | CC BY 3.0 | 054a0b43-ac08-473a-841e-725bc757cdee |
| lesothosaurus.svg | *Lesothosaurus diagnosticus* | Matt Dempsey | CC BY 4.0 | 46447cfa-6a6b-4eb1-bb48-3531ec3ca4fd |
| heterodontosaurus.svg | *Heterodontosaurus tucki* | TotalDino | CC BY 4.0 | dc418dda-1a53-4b32-b59b-cd543739afe6 |
| scutellosaurus.svg | *Scutellosaurus lawleri* | Robert Gay | CC0 1.0 | c02706ca-a6b4-4507-8fb5-4e9246ef074a |
| stegosaurus.svg | *Stegosaurus* | Andrew A. Farke | CC BY 3.0 | 173f44e3-2db7-4c98-b41f-6ab58093a145 |
| ankylosaurus.svg | *Ankylosaurus magniventris* | (none given) | CC0 1.0 | 8a8a2525-e97d-4505-8085-7958f8d36137 |
| hypsilophodon.svg | *Hypsilophodon foxii* | Matt Dempsey | CC BY 4.0 | 9c7e5ea9-6cdc-4947-af5b-292ec886754e |
| iguanodon.svg | *Iguanodon bernissartensis* | Matt Dempsey | CC BY 4.0 | aa1fb8ea-9cfe-429d-9b22-942a224cd74d |
| parasaurolophus.svg | *Parasaurolophus* | Richard Rich | CC0 1.0 | ef954cac-604a-4e1f-9b8d-bd92bf3cc3f6 |
| edmontosaurus.svg | *Edmontosaurus annectens* | Matt Dempsey | CC BY 3.0 | 72be89b9-3f2b-4dc3-b485-e74a5f8b1fbc |
| pachycephalosaurus.svg | *Pachycephalosaurus wyomingensis* | Emily Willoughby | CC BY-SA 3.0 | 6105ff49-0bd0-477c-8bef-41b0c39fdca9 |
| psittacosaurus.svg | *Psittacosaurus* | Matt Dempsey | CC BY 4.0 | b2a24fcc-029f-42e9-a8b6-0ac1af730b8b |
| protoceratops.svg | *Protoceratops andrewsi* | Matt Dempsey | CC BY 4.0 | 14da9eea-59b1-47f4-a752-b0e7a30d6fa4 |
| triceratops.svg | *Triceratops horridus* | Matt Dempsey | CC BY 3.0 | f2a8724b-4619-4dc2-a545-bea4412867f7 |

Fetch: `curl -o NAME.svg https://images.phylopic.org/images/UUID/vector.svg`, then set the svg's width/height to its viewBox size. *Heterodontosaurus* and *Scutellosaurus* face right in the originals and are mirrored in CSS so every animal faces left.

## Papers

The 25 papers you supplied, plus 23 I fetched (all open access or author/institutional copies):

| Key | Paper | Source |
|---|---|---|
| arb09 | Arbour 2009, tail-club impact forces, *PLoS ONE* | journal (CC BY) |
| arb17 | Arbour & Evans 2017, *Zuul*, *R Soc Open Sci* | PMC (CC BY) |
| bou18 | Bourke et al. 2018, ankylosaur nasal airflow, *PLoS ONE* | journal (CC BY) |
| arb15 | Arbour & Currie 2015, tail clubs built stepwise, *J Anat* | you supplied |
| bro17 | Brown et al. 2017, *Borealopelta*, *Curr Biol* | Univ. Bristol repository (CC BY-NC-ND) |
| bro20 | Brown et al. 2020, *Borealopelta* stomach contents, *R Soc Open Sci* | PMC (CC BY) |
| chin17 | Chin et al. 2017, crustaceans in hadrosaur coprolites, *Sci Rep* | PMC (CC BY) |
| dru22 | Drumheller et al. 2022, *Edmontosaurus* "Dakota", *PLoS ONE* | journal (CC BY) |
| far09 | Farke, Wolff & Tanke 2009, *Triceratops* combat lesions, *PLoS ONE* | journal (CC BY) |
| far13 | Farke et al. 2013, juvenile *Parasaurolophus*, *PeerJ* | PMC (CC BY) |
| hg09 | Horner & Goodwin 2009, *Dracorex*/*Stygimoloch* ontogeny, *PLoS ONE* | journal (CC BY) |
| hone16 | Hone, Wood & Knell 2016, *Protoceratops* frill allometry, *Palaeontol Electronica* | journal |
| knapp18 | Knapp et al. 2018, ornament and sympatry, *Proc R Soc B* | PMC (CC BY) |
| madz21 | Madzia et al. 2021, ornithischian clade names, *PeerJ* | PMC (CC BY) |
| mai15 | Maidment et al. 2015, *Stegosaurus* "Sophie", *PLoS ONE* | journal (CC BY) |
| mal11 | Mallison 2011, *Kentrosaurus* tail defence, *Palaeontol Electronica* | journal |
| mal13 | Mallon & Anderson 2013, skull ecomorphology, *PLoS ONE* | journal (CC BY) |
| mal14 | Mallon & Anderson 2014, tooth wear, *PLoS ONE* | journal (CC BY) |
| pet13 | Peterson, Dischler & Longrich 2013, pachycephalosaur lesions, *PLoS ONE* | journal (CC BY) |
| rav17 | Raven & Maidment 2017, stegosaur phylogeny, *Palaeontology* (accepted preprint, no figures) | you supplied |
| sai15 | Saitta 2015, *Stegosaurus* plate dimorphism, *PLoS ONE* | journal (CC BY) |
| sam10 | Sampson et al. 2010, *Kosmoceratops*, *Utahceratops*, *PLoS ONE* | journal (CC BY) |
| ser12 | Sereno 2012, Heterodontosauridae monograph, *ZooKeys* | PMC (CC BY) |
| ser25 | Sereno et al. 2025, *Edmontosaurus* mummies, hooves, *Science* | Zenodo (CC BY) |
| woo15 | Woodward et al. 2015, *Maiasaura* growth and survival, *Paleobiology* | Cambridge (open) |

Also: the Vinther et al. 2016 *Psittacosaurus* countershading figures come straight from PMC (`vin16-*`, CC BY); `madz21` is in the folder for reference but not on a slide yet. `Unconfirmed 496104.crdownload` was a complete PDF with a browser-download name; it is now `paik2020-ornithopod-gregarious.pdf`.

Two of your papers are context rather than slides: Han et al. 2024 (*Qianlong*) is a sauropodomorph, and Xu & Guo 2009 is in Chinese.

## Said aloud, not on the slides

Slide ids are in brackets.

**The bird-hipped dinosaurs**
- [hips] The name comes from the pelvis: the pubis rotates back, parallel to the ischium, as in birds (which are saurischians, so the name misleads). The predentary is the one bone every ornithischian has and nobody else does; it carried the lower beak.
- [tree] Builds in four steps: early forms and heterodontosaurs, then thyreophorans, then ornithopods, then marginocephalians. Heterodontosaur placement is unstable (some analyses put them near pachycephalosaurs); this tree is the conventional one.
- [bodyplans] Ask what changes across the eight: legs (two or four), armour, crests, domes, frills.
- [origin] Ornithischians have almost no good Triassic record. Norman et al. 2022 test the idea that silesaurs, Triassic plant-eaters with a toothless jaw tip, are early members of the ornithischian line; Fig 7 shows the body plan from *Silesaurus* to early ornithischians.
- [time] (level 2) Boyd's dated tree and ancestral areas: most big groups split by the Middle Jurassic.
- [jaws] Nabavizadeh: 52 genera. Thyreophorans have weak bites all along the jaw; hadrosaurids and ceratopsids each independently moved the strongest bite to the back of the tooth row, where the grinding or slicing batteries are.
- [quad] Maidment & Barrett: quadrupedality arose at least three times (thyreophorans, ornithopods, ceratopsians), and each group solved it with different muscle arrangements. Convergent shape does not mean the same function.
- [fuzz] *Kulindadromeus* has scales on the legs and tail and filaments, some grouped at the base, on the body. With *Tianyulong* and *Psittacosaurus* bristles, Godefroit et al. argue filaments may go back to the base of Dinosauria. Not every ornithischian need have had them.
- [growth] (level 2) Chapelle et al. 2025 summarise what is known of eggs and growth for each group. Knell et al.: how to detect sexual selection in fossils (positive allometry, late growth, no survival use).

**Heterodontosaurs**
- [het] Three kinds of teeth: a beak at the front, canine-like tusks, chisel cheek teeth. Small: under 2 m.
- [het-teeth] Sereno: tooth-to-tooth wear and a rotating lower jaw show chewing; his verdict is "predominantly or exclusively herbivores" despite the tusks. Small simple-toothed forms in the north, deep-crowned in the south.
- [tianyulong] Long filaments down the back and tail. The group lasted about 100 My.

**Small bipeds** (level 2)
- [bipeds] Many small fast neornithischians. *Oryctodromeus* was found as an adult with two juveniles in a burrow (Varricchio et al. 2007; not in the folder, the drawing is from Commons): digging and some parental care.

**Pachycephalosaurs**
- [pac] *Zavacephale* (Early Cretaceous) is the oldest; the rest are mostly Late Cretaceous.
- [dracorex] Horner & Goodwin: the spiky flat-headed "*Dracorex*" and "*Stygimoloch*" are young *Pachycephalosaurus*; the spikes shrink and the dome grows. Fewer species than once named.
- [dome] Snively & Theodor: dense bone over a spongy layer, in line with impact; the head-butting duiker is the closest living match. The models say a strike was survivable.
- [wounds] Peterson et al.: 22% of domes have lesions, clustered at the top, as expected from butting. Flat-headed skulls (juveniles or females) have none.
- [synth-pac] Four separate lines meet: growth (only adults have domes), structure (built like a living head-butter's), models (a strike is survivable) and injuries (where domes would meet, never on flat heads). Any one alone is weak; together they say the dome was used, on each other.

**Thyreophorans**
- [early-armour] Early thyreophorans are small, with rows of osteoderms. *Scelidosaurus* shows skin and armour together.
- [stegos] Spread from China to Africa to Europe to North America in the Jurassic.
- [sophie] The most complete *Stegosaurus*. Use it to point out the low head, short forelimbs, plates in two staggered rows.
- [plates] Plates are thin with channels for vessels (so possibly heat exchange, an older idea), but Saitta's quarry has two distinct shapes with no in-betweens, at least five animals buried together; he reads them as male and female. Contested; a good place to ask what else could make two shapes (two species, two ages).
- [thago] Mallison's model of *Kentrosaurus*: the tail could slash, puncture, and break ribs or facial bones. Carpenter's figure: an *Allosaurus* bone with damage matching a spike (Carpenter et al. 2005; McWhinney et al. 2001 have the healed tail spikes).
- [synth-stego] Two conclusions, each from two lines. Plates: too thin and vascular to be armour, and they come in two discrete shapes, so display. Spikes: a mechanical model says they could break bone, and an *Allosaurus* bone has the matching hole, so defence.
- [ankys] Three groups: polacanthids (spiky), nodosaurids (shoulder spikes, no club), ankylosaurids (tail club).
- [boreal] *Borealopelta* was found in marine rock: the carcass floated out to sea. Armour, keratin and skin in place.
- [colour] Brown et al. 2017: melanin residues; darker above, lighter below. Living big herbivores with no predators are not countershaded, so even a big armoured animal was still hunted. The colour inference has critics (the melanin breakdown products could come from the sediment).
- [gut] Brown et al. 2020: 88% leaf tissue, 85% of that ferns, few cycads, almost no conifers, plus charcoal: picky low browsing, maybe on regrowth after fire.
- [nose] Bourke et al.: the looping nasal passages save 65% (*Panoplosaurus*) to 84% (*Euoplocephalus*) of the heat in a breath, like turbinates.
- [club] Arbour 2009: the tail swung about 100° sideways; big knobs could break bone, small ones probably not.
- [club-steps] Arbour & Currie 2015: the handle (stiff, overlapping tail vertebrae) came first, by ~122 Ma in *Liaoningosaurus*; the knob came later, first in Campanian Asia (*Pinacosaurus*). Knobs then grew from ~15 cm to ~60 cm wide by the latest Cretaceous. A weapon assembled in steps, not all at once.
- [zuul] Arbour et al. 2022: *Zuul*'s damaged armour is on the flanks near the hips, where a rival's swung club would land. The club also grows late, and its size varies a lot: both point to sexual selection. It could still be used on a predator.
- [niches] (level 2) Mallon & Anderson: six to eight big herbivores lived together in Dinosaur Park; skull shape suggests they fed at different heights, ankylosaurs lowest.
- [synth-anky] Countershading is the key card: armour alone doesn't prove predators mattered, but camouflage on a 1.3 t armoured animal does. The club could break bone (model), yet the injuries we find are on the flanks of other ankylosaurs, where a rival's club lands. Two pressures: predators and rivals.

**Ornithopods and hadrosaurs**
- [orps] From small bipeds to big part-time quadrupeds.
- [iguanodon] Bernissart: more than 30 skeletons in a coal-mine sinkhole, 1878. The thumb spike was once mounted on the nose.
- [teno] (level 2) *Tenontosaurus* is often found with *Deinonychus* teeth and skeletons: ornithopods as prey.
- [hadros] Saurolophines (flat or solid-crested) and lambeosaurines (hollow crests).
- [battery] Hundreds of teeth in columns, worn into one grinding surface. Erickson et al. 2012 (not in the folder) found six tissues in hadrosaur teeth, more complex than mammal molars. Nabavizadeh: the strong bite moves to the back.
- [diet] Mallon & Anderson: niche partitioning by height. Chin et al.: multi-litre coprolites of fungus-rotted conifer wood with crustacean shell fragments in at least 10 of 15; protein and calcium, probably seasonal (egg-laying).
- [crests] The crest holds the nasal tubes. Farke et al.: the crest and tubes grow with the animal; a baby *Parasaurolophus* has only a small bump. Sound (resonance) and display are the usual readings; both need adults.
- [mummy] The AMNH mummy (1908) and five more from one small patch of Wyoming's Lance Formation, the "mummy zone" (Sereno et al. 2025), including a *Triceratops* and a *T. rex*. Sereno: a fleshy crest down the neck and back, a single row of spikes on the tail, and hooves on the hind feet.
- [dakota] "Dakota" (NDGS 2000), an *Edmontosaurus* from the Hell Creek of North Dakota, found by Tyler Lyson as a teenager in 1999. Skin over the arm, hand, legs and tail, wrinkled and deflated. The hand is wrapped like a mitten and ends in a hoof-like nail. Drumheller et al. 2022 found the first bite marks ever seen in dinosaur skin: crocodyliform punctures (the notched, bisected marks only croc teeth make) on the forearm, and tears on the tail that may be claw marks (a croc, *Dakotaraptor* or a young *T. rex*).
- [mummify] Old idea: mummies need fast burial *and* drying, two things that do not go together. Drumheller et al.: scavengers opened the body, gas and fluid drained, insects and microbes cleared the insides, and the deflated skin dried over the bones before burial. Sereno et al.: in the Wyoming mummies no skin is left at all; a clay film under 1 mm thick formed on the skin's surface and kept its shape in the sand. Either way a "mummy" is a cast or a husk, not soft tissue.
- [maia] *Maiasaura*: nesting grounds with many nests. Woodward et al.: 89.9% died in year one, then a stable adult life; 36% of adult mass by age 3.
- [care] Bert et al.: newborns' aerobic scope matches altricial birds; they stayed in the nest 40–75 days. Hunter & Janis: nestlings' teeth show more crushing wear than adults', as if adults brought softer, richer food. Two lines, both point to care.
- [herds] Paik et al.: several ornithopod trackways, side by side, all made at nearly the same time (the same skin texture in every print), with one theropod alongside.
- [migrate] Fricke et al.: hadrosaur isotopes differ by site, so they did not migrate far enough to blur local signals. Terrill et al.: strontium in one hadrosaur's 17 teeth shows movement of at least ~80 km, like elephants, not continent-scale.
- [arctic] Druckenmiller et al.: babies at 80–85°N with ~4 months of winter dark. 70% of the families there have perinatal remains. Incubation was long (~6 months for hadrosaurs), so there was no time to hatch and then walk south before winter: year-round residents.
- [axel] (level 2) Vavrek et al.: the northernmost dinosaur bone, on an island cut off by seaways, so no migration route.
- [synth-hadro] One question, four independent methods. Oxygen and carbon isotopes keep upland and coastal populations distinct; strontium in one animal's teeth shows ~80 km of movement; hatchlings at 80–85°N with months-long incubation leave no window to walk south before winter; and the farthest-north bone sat on land cut off by sea. All four say residents, not long-distance migrants.

**Ceratopsians**
- [early-cer] Small, mostly bipedal at first; frills start small.
- [psitta] SMF R 4970 preserves skin, a tail of bristles and a colour pattern. Vinther et al. 2016: countershading suited to forest light. Also a cloaca (Vinther et al. 2021; not in the folder).
- [repeno] (level 2) A *Repenomamus* (a mammal) locked with a *Psittacosaurus* in a fossil from China (Han et al. 2023): mammals attacked small dinosaurs.
- [babysit] Meng et al. 2004 read the block as an adult caring for 34 young. Hedrick et al. 2014 re-studied it: the "adult" was not fully grown, the young are lined up as if a volcanic flow laid them down, so it is not clear evidence of parental care. A good case of a story outrunning the evidence.
- [proto] Hone et al.: frills grow faster than the skull and appear late in growth: signals of maturity, not species labels.
- [proto-nest] (level 2) A nest with 15 young *Protoceratops* buried together (Fastovsky et al. 2011; not in the folder, the drawing is from Commons): the young stayed at the nest for a while. *Protoceratops* eggs were also soft-shelled (Norell et al. 2020, not in the folder); compare *Qianlong*'s leathery eggs (Han et al. 2024).
- [cers] Centrosaurines (big nose horns, short frills) and chasmosaurines (long frills, big brow horns).
- [skulls] Ornament differs most between species. *Kosmoceratops* has 15 horns and horn-like structures.
- [laramidia] (level 2) Sampson et al.: different ceratopsids north and south on Laramidia at the same time.
- [cer-jaws] A beak for cropping and a slicing (not grinding) battery; jaw muscles anchored high on the skull.
- [signals] Knapp et al.: 46 species, 1,035 pairs. Display characters change fastest, but species that lived together were not more different than those that did not. So ornaments were not for telling species apart; mate choice and rivalry remain.
- [fights] Farke et al.: *Triceratops* has more injuries on the squamosal (side of the frill) than *Centrosaurus* (P = 0.002), as expected if horns locked and the frill shielded the face.
- [trike-growth] Horns curve back in juveniles and forward in adults; the frill edge changes late.
- [bonebeds] Chiba et al.: *Centrosaurus* is known from dozens of single-species bonebeds, read as herds drowned in floods. Fanti et al.: a *Pachyrhinosaurus*-dominated bed (88% ceratopsian) with mixed ages.
- [tracks] Bell et al. 2025: ceratopsid tracks dominate the site, evenly spaced and parallel: walking together. There is also a possible ankylosaur track.
- [synth-cer] What were horns and frills for? Not telling species apart: species living side by side are no more different than others (Knapp). They appear late and change with maturity (Hone; *Triceratops* growth series), as sexual signals do, and the frill carries injuries where locked horns would strike (Farke). Herding is a separate question, left on its own slides (bonebeds, tracks).

## Gaps worth filling

Papers I could not get without a subscription (or that sat behind bot checks), and would add:
- **Erickson et al. 2012** (*Science* 338:98), hadrosaur dental tissues. Classic for the dental battery slide.
- **Vinther et al. 2021** (*Curr Biol* 31:182), *Psittacosaurus* cloaca.
- **Norell et al. 2020** (*Nature* 583:406), soft-shelled *Protoceratops* and *Mussaurus* eggs.
- **Fastovsky et al. 2011** (*J Paleontol* 85:1035), the *Protoceratops* nest of 15 young. The slide uses a Commons drawing.
- **Varricchio, Martin & Katsura 2007** (*Proc R Soc B* 274:1361), *Oryctodromeus* burrow. Free on the Royal Society site, but it blocks automated downloads.
- **Butler et al. 2010** (*Proc R Soc B* 277:375), *Fruitadens*, the smallest ornithischian. Same block.
- **Barrett, Evans & Campione 2015** (*Biol Lett* 11:20150229), evolution of dinosaur skin and filaments. Same block.
- **Horner & Makela 1979** (*Nature*), the original *Maiasaura* nesting paper.
- **McWhinney et al. 2001** / **Carpenter et al. 2005**, stegosaur spike injuries and the *Allosaurus* vertebra.
- **Hayashi et al. 2010** (*Acta Palaeontol Pol* 55:213), ankylosaur armour histology: the download came back truncated (2 pages).

## Still to do

- Check on a projector. A full screenshot pass is done at level 2 (every slide at its last build).
- Bert et al. is cited as 2025 (*Sci Rep*), from its DOI; check the year if you cite it elsewhere.
