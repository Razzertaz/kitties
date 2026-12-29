# Kitties · Harbor Café

[![Tests](https://github.com/Razzertaz/kitties/actions/workflows/tests.yml/badge.svg)](https://github.com/Razzertaz/kitties/actions/workflows/tests.yml)

A cozy browser-based cat breeding and collection game. Discover 120 coat combinations through six inherited genes, find homes for kittens, collect 38 achievements and expand your café to 150 cats.

**[Play Kitties](https://razzertaz.github.io/kitties/)**

## Play locally

Clone the repository and open `index.html` in a modern browser. No server, build step or npm dependencies are required. Progress is stored in browser localStorage; use Settings to export or import a save.

## Development

- [Game design and mechanics](GAME_DESIGN.md) — current gameplay, progression and economy.
- [Agent instructions](AGENTS.md) — development and documentation conventions.

| File | Responsibility |
| --- | --- |
| `index.html` | Game entry point |
| `genetics.js` | Inheritance, phenotypes and probabilities |
| `game.js` | State, rules, economy and save validation |
| `cats.js` | SVG artwork |
| `scene.js` | Room animations and activity coordination |
| `ui.js` | Interface, dialogs and browser interactions |
| `style.css` | Responsive styling |
| `tests.js`, `tests.html`, `run-tests.cjs` | Acceptance tests |
| `.github/workflows/tests.yml` | CI and GitHub Pages deployment |

## Testing

With Node.js 24, run:

```sh
node run-tests.cjs
```

Open `tests.html` for browser acceptance results, gameplay simulations and all 120 portraits. Tests use isolated data. Visual layout and interactions require browser verification in addition to the Node suite.

## Deployment and previews

GitHub Actions runs acceptance tests on pushes and pull requests. Production is published from `main` to GitHub Pages. Open same-repository PRs targeting main receive a preview at `https://razzertaz.github.io/kitties/previews/pr-<number>/` if their tests pass. Preview saves are isolated from production; closed previews are removed on the next deployment. Fork PRs are tested but not published as previews.
