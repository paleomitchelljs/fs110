# Sauropods

A lecture deck on sauropods in four parts: origins and body plans, Mesozoic plants and diet, giant size, and nests, tracks and physiology. The slides carry almost no text. Each slide is the papers' own figures, or whole-animal restorations and photos from Wikimedia Commons, with a one-line caption naming the source. Each part ends on a synthesis slide: one thumbnail per line of evidence, shown one at a time, then the point they build to. What to say goes in this readme, not on the slides.

Open `index.html`. Keys: → or space for next, ← for back, `[` `]` for previous/next topic, L for level (1 condensed, 2 adds four slides, 3 the same as 2 for now), T for theme, B to blank the screen, C for the clock. The last slide links to the neck-posture model one folder up (`../`).

Engine copied from `../../maniraptora/pennaraptora` (deck.js and the util, intro, walk and facts parts). New here: `js/parts/synth.js` (the synthesis row and a link button) and `css/giants.css`. There are no quote lenses in this deck.

## Order

1. **Origins and body plans.** Body plan (Otero's cladogram, Bates' time tree) · major groups (simple tree, then Mannion 2019's dated tree) · eight whole animals up the tree · titanosauriforms (four restorations, then D'Emic's dated tree) · *Bagualia* · Toarcian turnover · wide gauge · feet and body mass · centre of mass (level 2) · dispersal · synthesis.
2. **Ecosystems and diet.** Flora change · climate niche · four living food plants · food value (Gill's three figures) · teeth and faunas · tooth microwear · habitat (level 2) · synthesis.
3. **Giant size.** *Patagotitan* · body-mass evolution · cascade model · bone growth · growth rate · rearing up (level 2) · synthesis.
4. **Breeding, movement, physiology.** Geothermal nesting site · nests and hatchlings · reproduction cascade (level 2) · trackways · a turning trackway (level 2) · migration · metabolism and lungs · synthesis · link to the neck model.

About 40 slides, roughly 2 class sessions at level 1.

## Rebuilding

The tools need poppler (`pdftoppm`) and Pillow. The PDFs are in `../papers/`, which is gitignored.

```
python3 tools/crop_figs.py     # figures from the PDFs -> img/, js/dims.js
python3 tools/photos.py        # Wikimedia Commons images -> img/, js/dims.js
JSDOM=/path/to/jsdom node tests/deck.smoke.js
tools/shoot.sh OUTDIR L3/4.7 L3/12.6   # headless screenshots, level/segment.build
```

`tools/grid.py KEY PAGE out.png` renders a page with a 5% grid for reading crop boxes. Paper keys are in `tools/papers.py`.

`../papers/bates2016-commons.pdf` was downloaded from Wikimedia Commons, where it is posted under CC BY 4.0. It is not one of the papers you supplied.

## Pictures

Paper figures are cropped from the PDFs. Commons images are credited in each caption and listed with their licenses in `tools/photos.py`. Whole animals: Nobu Tamura (*Plateosaurus*, *Vulcanodon*, *Saltasaurus*), Connor Ashbridge (*Mamenchisaurus*, *Apatosaurus*, *Camarasaurus*, *Giraffatitan*), Mario Lanzas (*Turiasaurus*, *Amargasaurus*, *Diamantinasaurus*, *Patagotitan*, also the cover), and the *Bagualia* skeletal by Pol's group. Figures that are on Commons: Otero (body-plan cladogram), Jannel et al. 2022 (body mass and foot pads), Chiarenza et al. 2019 (climate niches), Vila et al. 2010 (titanosaur nesting), Wilson et al. 2010 (hatchling and egg), Lallensack (turning trackway). Also a size chart (GabrielRiehl), a rearing diagram (Steveoc 86 and Scott Hartman), and photos of the four plants.

## Said aloud, not on the slides

Slide ids are in brackets.

**Origins and body plans**
- [bodyplan] The sequence runs from small bipeds (*Panphagia*) through bigger, partly quadrupedal forms to columnar-limbed sauropods. Bates et al. give the same story as body volumes on a dated tree. Ask what has to change in the skeleton to go from two legs to four.
- [tree] Start with the plain list of lineages, then the dated tree. Colors are continents. Most of the big groups were already split before the Late Jurassic.
- [groups] Restorations go roughly up the tree. Have students say what changes across them: neck length, neck carriage, skull, tail, limb proportions.
- [titans] The four animals first, then D'Emic's tree with the bones that define each node (the small drawings). Titanosaurs include both the biggest (*Patagotitan*) and some of the smallest (*Saltasaurus*).
- [bagualia] The oldest eusauropod, dated by U–Pb to about 179 Ma. Pol et al. tie its features to bulk feeding on tough plants: deep skull and jaw, enamel over 700 µm thick, shearing wear facets, and up to three replacement teeth per position.
- [turnover] Pol's argument: before the volcanism and the Toarcian warming (180–184 Ma) several sauropodomorph lineages lived together. After it, only eusauropods remain, the plants shift to conifers with small scaly leaves, and body mass jumps. This slide links part 1 to part 2.
- [gauge] Narrow-gauge trackways have the feet near the midline. In wide-gauge trackways they are set apart, matching the splayed limbs of titanosaurs. Mannion & Upchurch also find titanosaurs associated with inland settings and the rest with coastal ones, from bones and tracks independently. The diversity curve shows titanosaurs replacing the rest through the Cretaceous.
- [pes] Jannel et al.: the soft-tissue foot pad develops as body mass rises.
- [com] (level 2) Bates et al.: the centre of mass moves forward in titanosauriforms, toward the shoulders.
- [spread] Pangaea is joined, so early groups spread widely. Later lineages break up with the continents. Poropat's route into Australia goes through Antarctica once warming lifted a climate barrier around 105–100 Ma.
- [synth-body] The point: the body plan was assembled in steps, not all at once.

**Ecosystems and diet**
- [flora] Pol et al. Fig 1: below the volcanics, a diverse flora of ferns, seed ferns and cycads. Above, Araucariaceae, Cheirolepidiaceae and Cupressaceae, all with small scaly leaves. *Araucaria* is the living relative.
- [climate] Upchurch & Chiarenza: hot, dry belts held early dinosaurs apart. In the Cretaceous, sauropods are found in warmer and more seasonally dry places than ornithischians. Chiarenza et al.'s climate niches show the same thing.
- [plants] These are four of the six plants Gill et al. grew. The other two were a fern (*Polypodium*) and an angiosperm (*Ranunculus*), not shown.
- [energy] The question is whether high Mesozoic CO₂ made food plants poorer. Gill et al. grew six plants at 400–2000 ppm CO₂. The response depended on the species, and horsetail had the highest energy overall. Their reading is that high CO₂ did not necessarily lower food quality for sauropods. Fig 3: daily intake for three body sizes at different food energies. Fig 4 carries the estimate through the Mesozoic. Their limits are a short experiment and living stand-ins for Mesozoic plants.
- [teeth] Three Late Jurassic faunas of about the same age: Morrison (USA), Lourinhã (Portugal) and Tendaguru (Tanzania). Tooth shapes run from broad (camarasaurids, turiasaurs) to pencil-like (flagellicaudatans).
- [wear] Microwear differs by group within a fauna, which fits groups splitting the food. Tendaguru teeth are more abrasive, which Winkler et al. attribute to grit from a nearby desert.
- [habitat] (level 2) Body fossils and trackways plotted separately. The feeding cascade shows which papers back each link.
- [synth-diet] The point: bulk feeders on tough but abundant plants, with groups dividing the food by height, habitat and wear.

**Giant size**
- [patagotitan] The 69 t estimate (± 17 t) comes from the circumference of limb bones. At least six individuals, all young adults, were found in one quarry.
- [mass-tree] Carballido et al. find most of the giant titanosaurs in one Patagonian clade. Size rose more than once in sauropod history, not in a single trend.
- [cascade] Sander's evolutionary cascade model: each box is a trait, each arrow a selective advantage. Fig 10 places each trait on the tree. Some are old (eggs, no gastric mill) and some are sauropod innovations (long neck, a bird-like lung). Ask which arrows a single fossil could test.
- [growth] Fibrolamellar bone is laid down fast. Growth cycles are counted like tree rings. The *Mamenchisaurus* ulna shows 26 cycles, then 6 closely spaced ones in slow outer bone, meaning growth had stopped. The *Apatosaurus* femur gives one year's gain at about 2,500 kg.
- [rate] Sauropods plot near precocial birds and big mammals, well above reptiles.
- [rearing] (level 2) Silva Junior et al.: smaller sauropods such as *Neuquensaurus* could rear up more easily. *Dreadnoughtus* femora carry the highest stress (15.7 MPa when muscles pull).
- [synth-size] The point: many traits allowed great size. The upper limit looks set by mechanics, not by food.

**Breeding, movement, physiology**
- [nest-site] Sanagasta: more than 70 clutches with up to 35 eggs each, eggs about 21 cm across, laid in ground heated by hot springs. Fiorelli et al. read this as neosauropods choosing geothermally heated ground to nest. So many clutches in one place suggests repeated use, but the dating cannot show whether it was one season or many. Yellowstone is the modern comparison.
- [nesting] Vila et al.: a titanosaur scrapes a trench with its hind foot, lays the eggs and covers them. Wilson et al.'s block has hatchling bones with eggshell. It comes from the nest where the snake *Sanajeh* was found coiled around an egg. The hatchlings are tiny compared with the adults, so they were a long way from adult size and exposed to predators.
- [tracks] Skye, Middle Jurassic, at the edge of a lagoon. Sauropod tracks go in many directions and are not parallel, so this site gives no evidence of a herd. Other sites do show parallel sauropod trackways; that is a gap in the papers (see below).
- [migration] Winkler et al. Fig 2: camarasaurid microwear is similar in Portugal and the USA, across different climates, which fits earlier work suggesting they migrated. Flagellicaudatans vary, so they probably stayed put. The "earlier work" is isotopes (Fricke et al. 2011), which is not in the folder. Poropat's map is a reminder that spreading over millions of years is not the same as seasonal migration.
- [physiology] Two of Sander's cascades with their supporting papers. A bird-like lung with air sacs lightens the neck and avoids the dead-space problem. Signs of a high metabolic rate come from growth rates and bone.
- [synth-life] The point: many small eggs, little or no care, fast growth; some may have migrated.

## Gaps worth filling

Big topics the papers don't cover:
- **Migration**: Fricke, Hencecroth & Hoerner 2011 (*Nature*), oxygen isotopes in *Camarasaurus* teeth. Winkler 2025 depends on it, and it is the classic evidence.
- **Herding and age structure**: parallel trackways (Davenport Ranch, Lockley's work) and age-segregated bonebeds (Myers & Fiorillo 2009). Skye is the only track site in the folder, and it shows no herd.
- **Eggs and embryos**: Auca Mahuevo embryos (Chiappe et al. 1998), and nest burial and incubation (Vila et al. 2010; Hechenleitner et al. 2016). The Vila figure here comes from Commons.
- **Hatchling independence**: *Rapetosaurus* juvenile (Curry Rogers et al. 2016, *Science*).
- **Body temperature**: clumped isotopes (Eagle et al. 2011, *Science*).
- **Air sacs and pneumaticity**: Wedel 2003 or 2009 (the neck model's sources cover part of this).
- **Diet**: tooth replacement rates (D'Emic et al. 2013) and Hummel et al. 2008 on plant digestibility, which Gill builds on.
- **Body-plan quantification**: Bates et al. 2016 is added from Commons. Its PDF in `../papers/` is the Commons copy.

Figures I would add if the papers were here: Fricke 2011 Fig 3 (seasonal δ¹⁸O by tooth), Curry Rogers 2016 Fig 1 (*Rapetosaurus* juvenile), Chiappe 1998 Fig 2 (embryo skull).

## Still to do

- Check on a projector. A full screenshot pass is done.
- `img/` is about 19 MB. `jannel-pes.jpg` is the biggest; shrink it if size matters.
