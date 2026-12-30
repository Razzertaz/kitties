# Contributing to Kitties

Thank you for helping improve Kitties · Harbor Café! Bug reports, suggestions and focused fixes are welcome. Use English for issues, PRs and game UI.

## Get started

1. Read [README](README.md), [game design](GAME_DESIGN.md) and [agent instructions](AGENTS.md).
2. Search existing issues and PRs. Discuss significant mechanics, economy, visual or architecture changes in an issue before implementation.
3. Fork the repository, clone your fork and create a branch from upstream `main` (e.g. `fix/cat-selection`). Trusted write collaborators may use a branch in this repository instead.
4. Open `index.html` in a modern browser. No build step, dependencies or server are required. Use Node.js 24 and run `node run-tests.cjs` before submitting.
5. Keep the patch focused; add regression tests for changed behavior and document changes to mechanics in GAME_DESIGN.md. Keep saves compatible, preserve stable achievement IDs and test UI changes in the browser at desktop and mobile widths.
6. Push your branch and open a PR against `Razzertaz/kitties:main`. Complete the PR template, describe the tests you actually ran and include screenshots for visible changes. Draft PRs are welcome.

## Review and testing

- The required `acceptance` check must pass and the branch must be current with main. The maintainer reviews PRs before merging.
- GitHub may require approval from a maintainer before workflows run on external PRs. Review workflow changes before approving a run; never assume passing tests establish that a patch is safe.
- Fork PRs run tests but are not published to the project's Pages site. Test locally (prefer a separate browser profile with a disposable save). Never copy an unreviewed fork patch into a trusted branch merely to create a preview.
- Trusted same-repository PRs targeting main can receive a Pages preview at `https://razzertaz.github.io/kitties/previews/pr-<number>/` after passing tests. Preview save keys are separate, but the origin is shared with production; this is not a security sandbox.
- Maintainers: keep the test token read-only and credentials out of fork checkouts; never run untrusted PR code with a privileged token, secrets or `pull_request_target`. Only grant write access to trusted collaborators. Review workflow and asset changes as carefully as gameplay changes.

## Licensing and contributions

Kitties is proprietary source-available software; see [LICENSE](LICENSE). Public access does not grant permission to commercially use or independently publish the game.

Before submitting code, assets or other copyrightable material, read the [Contributor License Agreement](CLA.md). Every human contributor must explicitly accept it in the PR and confirm the right to submit the material. AI assistance is welcome when disclosed, but it does not replace human review, testing or the contributor's responsibility for provenance. Do not include third-party material without compatible permission or any secrets or private save data.

For security vulnerabilities, contact a maintainer privately when possible rather than publishing exploit details in an issue.
