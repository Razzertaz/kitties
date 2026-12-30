# Kitties · Harbor Café

[![Tests](https://github.com/Razzertaz/kitties/actions/workflows/tests.yml/badge.svg)](https://github.com/Razzertaz/kitties/actions/workflows/tests.yml)

A cozy browser-based cat breeding and collection game. Discover 240 coat combinations through seven inherited genes, find homes for kittens, collect 38 achievements and expand your café to 150 cats.

**[Play Kitties](https://razzertaz.github.io/kitties/)**

## Play locally

Clone the repository and open `index.html` in a modern browser. No server, build step or npm dependencies are required. Progress is stored in browser localStorage; use Settings to export or import a save.

## Development

- [Game design and mechanics](GAME_DESIGN.md) — current gameplay, progression and economy.
- [Contributing and review workflow](CONTRIBUTING.md) — how to report bugs and submit changes.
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

Open `tests.html` for browser acceptance results, gameplay simulations and all 240 portraits. Tests use isolated data. Visual layout and interactions require browser verification in addition to the Node suite.

## Deployment and previews

GitHub Actions runs acceptance tests on pushes and pull requests. Production is published from `main` to GitHub Pages. Open same-repository PRs targeting main receive a preview at `https://razzertaz.github.io/kitties/previews/pr-<number>/` if their tests pass. Preview saves are isolated from production; closed previews are removed on the next deployment. Fork PRs are tested but not published as previews. Preview storage uses separate keys, not separate origins; use only trusted branches. External workflow runs may require approval.

## Balance simulation

Run the standalone seeded simulator with Node.js 24 (not part of normal CI):

```sh
node simulate.cjs --runs 100
node simulate.cjs --runs 20 --strategy both
node simulate.cjs --runs 10 --goal album
node simulate.cjs --runs 100 --price-scale 0.8 --time-scale 0.75 --json > balance.json
```

Options: `--seed` (first seed, default 123), `--pace` (milliseconds per action, default 2500), `--strategy balanced|basket-first|both`, `--goal album|all`, `--max-steps` (default 3500), `--price-scale` (shop items only), `--time-scale` (care, growth, rest and guest timing), and `--json` (includes individual runs and milestones). Times are simulated seconds. Completion statistics exclude unfinished runs; always compare completion counts as well. The default goal is both the full album and all achievements. Use --goal album to stop at the album. The full-completion strategy is heuristic and may not finish within the step budget; the report includes achievement counts and missing achievement frequencies.

The simulator executes the real genetics and game rules in a fresh VM per seed. It approximates UI action costs, ignores animation locks and does not model human decision time beyond the configured pace. It is a heuristic balance tool, not a proof of optimal play or a browser test.

Human playtime estimates are included for both album and achievement completion: focused experienced (1.5× active action time + 3 seconds per strategic decision), typical (2× + 8 seconds), and relaxed (3× + 15 seconds). Passive waits are not multiplied. These are uncalibrated scenario estimates based on the simulated strategy, not measured human performance. Use `--decision-scale 1.5` to increase assumed decision overhead by 50%. All statistics use seconds and exclude unfinished runs.

## License

Kitties is proprietary source-available software. See [LICENSE](LICENSE) and [CLA.md](CLA.md) for contribution terms.
