# uspec: A Small & Simple Spec-Driven Tool for Claude Code

`uspec` is a tiny CLI that installs a skill and a handful of slash commands into a Claude Code project, so Claude can draft and maintain language-agnostic feature specs under a `.uspec/` directory.

**`uspec` manages the spec files only.** Turning a spec into working code is left to you — wire it up with your own slash command, skill, agent, or manual workflow.

## What it does

- Installs a `software-analyst-expert` skill and five `/uspec-*` slash commands into a Claude Code project.
- The slash commands create and update spec files under `.uspec/`:
  - **Project-level:** `PROJECT.md`, `STACK.md`, `INFRASTRUCTURE.md`, `CONVENTIONS.md`.
  - **Per-feature:** `DESCRIPTION.md`, `USER_STORIES.md`, `DOMAIN.md`, `DATA_VALIDATION.md`, `INFRASTRUCTURE.md`, plus a `CHANGES.md` log, a staged `ongoing-change/` folder, and a `history/` of prior snapshots.

## What it does NOT do

- It does not generate, edit, or run any implementation code.
- It does not prescribe a language, framework, or test runner — specs stay language-agnostic on purpose.

## Requirements

- Node.js `>=18.3.0`
- A project that already uses Claude Code (has `CLAUDE.md` or `.claude/`)

## Install

```bash
npm install -g @beetlecraft/uspec
```

The installed binary is still called `uspec` — the scope only affects the package name on npm.

## Quick start

1. `cd` into your Claude Code project.
2. Run `uspec init` — installs the skill and the five slash commands under `.claude/`. It refuses to overwrite existing files.
3. In Claude Code, run `/uspec-init` to create `.uspec/` with the four project-level specs.
4. Run `/uspec-feature-prepare <feature-name> - <description of change>` to stage a new feature spec under `.uspec/<feature-name>/ongoing-change/`.
5. Review the draft. Re-run `/uspec-feature-prepare` with further notes to iterate on the same staged change.
6. Run `/uspec-feature-apply <feature-name>` to promote the staged files and record a `CHANGES.md` entry.
7. Implement the feature using your own workflow, treating the files under `.uspec/<feature-name>/` as the source of truth.

## CLI (terminal)

### `uspec init`

Installs the following files into the current project:

- `.claude/skills/software-analyst-expert/SKILL.md`
- `.claude/commands/uspec-init.md`
- `.claude/commands/uspec-feature-prepare.md`
- `.claude/commands/uspec-feature-apply.md`
- `.claude/commands/uspec-use.md`
- `.claude/commands/uspec-fetch.md`

It exits with an error if neither `CLAUDE.md` nor `.claude/` exists in the current directory, or if any target file is already present. It does **not** create `.uspec/` — that happens inside Claude Code via `/uspec-init` (or `/uspec-use`).

### Flags

- `--version`, `-v` — print the installed version.
- `--help`, `-h` — show help.

## Slash commands (inside Claude Code)

### `/uspec-init [optional notes]`

Creates `.uspec/` and drafts the four project-level files from repo signals (`CLAUDE.md`, `README.md`, package manifests, CI workflows, `Dockerfile`, IaC, primary source entry points). Asks you when something cannot be inferred. If a target file already exists, it summarizes the proposed changes and asks before overwriting.

### `/uspec-feature-prepare <feature-name> - <description of change>`

Stages a spec change under `.uspec/<feature-name>/ongoing-change/`. `<feature-name>` must be filesystem-safe (lowercase letters, digits, and dashes).

- **Brand-new feature:** drafts the five spec files from scratch.
- **Existing feature:** seeds `ongoing-change/` from the currently committed spec and revises it.
- **Already-staged feature:** revises the existing `ongoing-change/` in place, merging the new change on top.

Nothing is committed until `/uspec-feature-apply` runs. Requires `/uspec-init` to have been run first.

### `/uspec-feature-apply <feature-name>`

Applies `ongoing-change/` onto the feature:

- **First apply:** moves the five spec files up to `.uspec/<feature-name>/` and seeds `CHANGES.md` with an "Initial spec" entry.
- **Subsequent apply:** snapshots the currently committed spec into `.uspec/<feature-name>/history/<slug>/`, prepends a new entry to `CHANGES.md`, and overwrites the feature-root files with the staged versions.

Deletes `ongoing-change/` on completion.

### `/uspec-use <remote-repo-url> <branch-name>`

Binds the current project to a remote uspec source. Clones the remote, lets you pick which feature folders to pull in, copies the project-level files and selected features into `.uspec/` (excluding each feature's `history/`), and records the binding in `.uspec/USPEC_USE.md`. Requires that `.uspec/` does **not** yet exist locally.

### `/uspec-fetch`

Refreshes `.uspec/` from the remote and branch recorded in `.uspec/USPEC_USE.md`. Overwrites project-level files and every bound feature folder (excluding `history/`), leaves `USPEC_USE.md` itself in place apart from the "Last fetched" date, and reports any bound features missing on the remote or any new remote features not in the binding.

## Layout produced under `.uspec/`

```
.uspec/
  PROJECT.md
  STACK.md
  INFRASTRUCTURE.md
  CONVENTIONS.md
  USPEC_USE.md                 # only when bound via /uspec-use
  <feature-name>/
    DESCRIPTION.md
    USER_STORIES.md
    DOMAIN.md
    DATA_VALIDATION.md
    INFRASTRUCTURE.md
    CHANGES.md
    history/                   # snapshots of prior spec versions
    ongoing-change/            # only while a change is staged
```

## Development

```bash
node ./bin/uspec.js --version
npm start -- --help
```

No build step, no dependencies, no test suite.

## License

MIT
