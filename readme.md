# FS110

Class tools for FS110. Each is a static page in its own folder: no build step, no install, and each opens straight from the file.

| Folder | What it is |
|---|---|
| [`bones/`](bones/) | Reasoning from Bones. A 75-minute class on one question, how do you know?, worked through dinosaur cases on a balance: two hypotheses, a prediction, evidence dealt a card at a time. |
| [`sauropod/`](sauropod/) | Sauropod neck posture. Drag a sauropod's head, heart and body and watch blood pressure, heart size and energy cost respond. |
| [`ornithischia/`](ornithischia/) | Ornithischians. A lecture deck over about four sessions, one group at a time: the overview and small groups (heterodontosaurs, pachycephalosaurs), thyreophorans, ornithopods and hadrosaurs, and ceratopsians. Almost all pictures: the papers' figures, Wikimedia Commons restorations and photos, PhyloPic silhouettes on a cladogram that opens each unit. Each group ends on a synthesis of its anatomy, diversity, ecology and behaviour. Papers in `ornithischia/papers/` (gitignored). |
| [`ornithischia/highlights/`](ornithischia/highlights/) | Ornithischian highlights. Ten of the coolest fossils and findings from the ornithischia deck, ankylosaurs to the end, rapid-fire. |
| [`sauropod/giants/`](sauropod/giants/) | Sauropods. A lecture deck in four parts (origins and body plans, Mesozoic plants and diet, giant size, nests, tracks and physiology), almost all pictures: the papers' own figures and whole-animal restorations from Wikimedia Commons. Each part ends on a synthesis slide, one thumbnail per line of evidence, then the point. Papers in `sauropod/papers/` (gitignored). |
| [`tanis/`](tanis/) | Tanis fact cards. A balance for an evidence activity: students hold numbered fact cards, you add each by number, and the room places it on one of two typed-in hypotheses. Also prints the cards (`cards.tex`). |
| [`stats/`](stats/) | Stats. A short quiz (two kids, a rare disease, three doors), then one manipulable picture for each: sample families under two different clues, drag the disease rarity and test accuracy, play Monty Hall with a host who knows or doesn't. |
| [`infernogallus/`](infernogallus/) | Dissecting a paper. A 50-minute lecture deck on one paper (the Infernogallus fruit-eater). Nine claims, each run as claim, evidence, alternatives, test, and a room vote on how sure. Ends with every claim sorted on one line. |
| [`maniraptora/pennaraptora/`](maniraptora/pennaraptora/) | Pennaraptorans: troodontids, dromaeosaurs, oviraptorosaurs and early birds. A two-session lecture deck built around several lines of evidence per question (phylogeny, behavior, reproduction, feathers, flight, brains). Each line is shown with its paper's words cut from the page, its figure, and how much material it rests on, and each section ends on a matrix of the lines. |
| [`maniraptora/alvarez/`](maniraptora/alvarez/) | Alvarezsaurs. A lecture deck that walks through one paper, Makovicky et al. 2026, a line at a time: the printed page with the line highlighted and blown up, and beside it the figure, the earlier paper the line draws on, or a small model of the method. |
| [`spinos/`](spinos/) | Spinosaurs. A lecture deck in the same style: the species up the tree, then *Spinosaurus* by year, specimens and aquatic studies together. |
| [`therizinos/`](therizinos/) | Therizinosaurs. A lecture deck in the same style as `infernogallus/`, on the plant-eating theropods: what kind of dinosaur, what they ate, what the claws were for, and whether they lived in groups. Three levels (one, two or three class sessions). Papers, figure notes and the deck's sources are in the folder; the PDFs are gitignored. |
| [`cv/`](cv/) | CV and resume. Walk a real CV a section at a time, take one line apart into its pieces, then rearrange and reword a one-page resume drawn from it. Also has `resume.tex`. |
| [`exam/`](exam/) | Why 28 of 42? Four students with the same exam grade, shown column by column. A study-time model with strongly diminishing returns, claim cards you type into (words attach a test), and the reveal: the misses fell on particular chapters. |
| [`website/`](website/) | Your own website. Short videos, each beside the same clicks in words. Three ways in, depending on how the student got the notes (fork it, upload the downloaded ZIP to a new project, or send their clone to a new project). Then all three turn on GitHub Pages, watch it deploy, change one line with GitHub Desktop, commit and push. Windows and Mac versions of the computer steps. |
| [`dice/`](dice/) | Dice. Type in your rolls (one column, + for five more rows, + for a second die) and run a t-test on the mean and a χ² test on the faces against a fair die. With two dice, a toggle compares them to each other. |

`index.html` at the top is a landing page with a tile for each. Each folder has its own readme.

## Publishing

Push to `main`, then go to **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, and pick `main` and `/ (root)`. A minute or so later the landing page is at `https://paleomitchelljs.github.io/fs110/`, with the tools at `/fs110/bones/` and `/fs110/sauropod/`. `.nojekyll` stays at the top so Pages serves the folders as they are.

The sauropod tool used to sit at the site root. Old links to it now land on the landing page, one click away.

## Tests

```
node sauropod/tests/model.test.js
node bones/tests/sim.test.js
node tanis/tests/facts.test.js
node stats/tests/model.test.js
node cv/tests/data.test.js
node exam/tests/model.test.js
node website/tests/steps.test.js
node dice/tests/model.test.js
JSDOM=/path/to/node_modules/jsdom node infernogallus/tests/deck.smoke.js
JSDOM=/path/to/node_modules/jsdom node therizinos/tests/deck.smoke.js
JSDOM=/path/to/node_modules/jsdom node spinos/tests/deck.smoke.js
node maniraptora/alvarez/tests/data.test.js
JSDOM=/path/to/node_modules/jsdom node maniraptora/alvarez/tests/deck.smoke.js
JSDOM=/path/to/node_modules/jsdom node maniraptora/pennaraptora/tests/deck.smoke.js
JSDOM=/path/to/node_modules/jsdom node bones/tests/deck.smoke.js
JSDOM=/path/to/node_modules/jsdom node sauropod/giants/tests/deck.smoke.js
JSDOM=/path/to/node_modules/jsdom node ornithischia/tests/deck.smoke.js
```

The last needs jsdom, which isn't shipped here.
