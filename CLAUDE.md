# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

`uspec` is a minimal Node.js CLI. No build step, no dependencies, no test suite — argument parsing uses the built-in `node:util` `parseArgs`, which is why `engines.node` is pinned to `>=18.3.0`.

Everything ships under `bin/` (see `package.json` `files`):

- `bin/uspec.js` — entry point. Parses flags, dispatches on the first positional, delegates to command modules.
- `bin/commands/<name>.js` — one module per `uspec <name>` command, each exporting `{ run }`. Add new commands here and wire them into the dispatcher in `bin/uspec.js`.
- `bin/templates/<name>.skill.md` — raw `SKILL.md` content installed by a command into a target project's `.claude/skills/<name>/`. Commands read these at runtime with `fs.readFileSync`, so they stay editable as plain markdown rather than JS string literals.

## Common commands

```bash
node ./bin/uspec.js --version   # run locally
npm start -- --help             # same via the start script
```

There is no lint, test, or build command configured — don't invent one; if the task requires testing, ask first.

## Publishing

Releases are automated by `.github/workflows/publish.yml`: creating a GitHub Release (`release: published`) triggers `npm publish --access public --provenance` using the `NPM_TOKEN` secret. Bump `package.json` `version` before tagging. Only the `bin/` directory is included in the published package (`files` field in `package.json`).

## Line endings

`.gitattributes` forces LF for all text files and explicitly for `*.js` and `bin/*`. This matters because the repo is developed on Windows — do not let editors rewrite these to CRLF, and the shebang in `bin/uspec.js` must stay LF-terminated for the published CLI to work on Unix.
