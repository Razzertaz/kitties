# Kitties · Harbor Café

[![Tests](https://github.com/Razzertaz/kitties/actions/workflows/tests.yml/badge.svg)](https://github.com/Razzertaz/kitties/actions/workflows/tests.yml)

A cozy, browser-based cat breeding and collection game. Care for cats, discover 120 coat combinations through six inherited genes, fulfill guest requests, and expand your harbor café.

## Café tips

- Each room holds 15 cats. The Window Bench unlocks room purchases, up to 10 rooms and 150 cats. Existing saves keep their room assignments.
- Mothers rest for 20 seconds. Kittens grow up in 60 seconds. Hand-feed a kitten once to take 30 seconds off the timer, even if a guest or the care kit filled its bowl.
- Café Regulars seats one guest at the coffee table for 150 coins at 8 photos. Add a second guest for 250 coins and a third for 400. Every 10 seconds in the café or Breeding screen, each guest cares for a different cat, prioritizing the current room. Cats visit the guest for pets, then go to a bowl for food. Visits pause while the tab is hidden.
- A standard adoption pays 10 coins. Matching guest requests pay 18, 26 or 36 coins plus a bonus based on the visible coat’s chance from its parents. Each halving of the chance adds 4 coins, rounded to the nearest coin for intermediate chances.
- Tap the yarn ball to start a rally. Up to five awake cats can join in. Reduced motion keeps the cats in place.
- Tap the teaspoon on the guests' table to let a kitten knock it down. Two other awake, available cats in the room play with it. This can also happen spontaneously after a litter arrives.
- Each cat can only eat, be petted, or play one activity at a time. Feeding takes 2 seconds and petting has a short finish after release. Guests skip busy cats. Other cats remain available, and care activities continue across room and dialog changes. Pair and café care fill their benefits immediately, with feeding and petting animations in sequence.

- Earn 38 achievements across collection, breeding, care, adoption, guest stories, expansion and projects. The Achievements button turns gold with a medal when the full set is earned. Existing earned achievements keep their original IDs. New goals already evidenced by a save are awarded when it loads.

## Play locally

Clone the repository and open `index.html` in a modern browser. No build step or npm dependencies are required. Game progress is stored locally in the browser.

## Tests

The acceptance suite covers genetics, breeding, progression, economy, saved-game validation and room activity.

With Node.js 24 installed, run from the repository root:

```sh
node run-tests.cjs
```

The runner prints each test result and exits with a non-zero status if any check fails.

Alternatively, open `tests.html` in a browser to see the acceptance results, ten-minute gameplay simulations and all 120 cat portraits. The tests use isolated data and do not modify saved game progress.

GitHub Actions runs the acceptance suite automatically on every push and pull request. It can also be started manually from the [Actions tab](https://github.com/Razzertaz/kitties/actions/workflows/tests.yml).

The Node runner checks game logic; visual layout and browser interactions still require browser testing.

## Live game and previews

Play the production game at https://razzertaz.github.io/kitties/.

Open a pull request from a branch in this repository targeting main to publish a preview at `https://razzertaz.github.io/kitties/previews/pr-<number>/`. The workflow tests production and each open preview before assembling the Pages site. Failed previews are omitted; closed previews are removed on the next deployment. Preview saves use separate localStorage keys. Fork pull requests are tested but are not published as previews.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Game entry point |
| `genetics.js` | Inheritance, coat traits and breeding probabilities |
| `game.js` | Game state, progression and actions |
| `cats.js` | SVG cat portraits and café artwork |
| `scene.js` | Room activity and animation |
| `ui.js` | Game interface and dialogs |
| `style.css` | Styling |
| `tests.html`, `tests.js` | Browser acceptance suite |
| `run-tests.cjs` | Command-line acceptance runner |
| `.github/workflows/tests.yml` | Continuous integration |
| `KITTIES-PLAN.md`, `KITTIES-PLAN-V2.md` | Design and development plans |
