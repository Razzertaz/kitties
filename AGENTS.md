# Agent instructions

- For gameplay ideas, start with GAME_DESIGN.md. Read README.md for development and deployment context. Do not load all source files merely to brainstorm.
- For implementation, debugging or balance changes, inspect the relevant source and tests. Code is authoritative if documentation disagrees.
- Keep GAME_DESIGN.md synchronized with changes to mechanics, economy, progression, genetics, activities or achievements. Keep README.md short and focused on setup, testing and deployment. Do not duplicate detailed mechanics there.
- Preserve browser-only operation without a build step or external dependencies, English UI, responsive layouts, save compatibility and stable achievement IDs.
- Keep activity locks per cat and avoid overlapping care/play or layout shifts when status changes.
- Run `node run-tests.cjs` after code changes. Add regression tests for changed behavior. Verify browser interactions and visual changes in the PR preview when possible; report any verification not performed.
- Work on the requested open PR when applicable; otherwise use a separate branch and PR. Do not merge unless requested.
- Keep obsolete files out of the repository. Git history is the archive.
- Follow CONTRIBUTING.md and the PR checklist, including license and contributor agreement requirements; do not add unlicensed third-party code or assets. AI agents cannot accept legal terms on behalf of contributors.
- Treat fork PRs as untrusted: preserve the read-only acceptance job, never expose secrets or privileged tokens to fork code, and do not deploy fork previews on the production origin. Only trusted write collaborators may use same-repository previews.
