---
description: Create or fill in .uspec/'s project-level specs (PROJECT.md, STACK.md, INFRASTRUCTURE.md, CONVENTIONS.md). Reads the repo for signals and asks the user when information is missing.
argument-hint: [optional free-form notes about the project]
---

Arguments (optional free-form notes): $ARGUMENTS

Create `.uspec/` if it does not yet exist.

**Gather signals about the project first.** Read:
- `CLAUDE.md` (if present) — the authoritative source for non-obvious conventions and constraints.
- `README.md` (if present).
- Package manifest(s) and lockfile(s) — `package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`, `pom.xml`, etc.
- Config files that reveal deploy target or stack (`Dockerfile`, `docker-compose.yml`, CI workflow files under `.github/` or `.gitlab/`, IaC under `infra/` or `terraform/`, etc.).
- The primary source entry point(s).

Combine those signals with anything the user passed via `$ARGUMENTS`.

**Target files** (each one lives directly under `.uspec/`):

- **`PROJECT.md`** — what the project is, the problem it solves, primary users, scope boundaries (in-scope and explicitly out-of-scope).
- **`STACK.md`** — programming language(s), frameworks, runtime version, package manager, build / test / lint tooling.
- **`INFRASTRUCTURE.md`** — deploy target (serverless / long-running service / CLI / static site / etc.), storage (db type + major tables or collections), external services relied on, CI / release flow.
- **`CONVENTIONS.md`** — coding conventions, naming rules, architectural rules, testing conventions, any non-obvious constraints surfaced by `CLAUDE.md` or the codebase (line endings, dependency rules, release process).

**Drafting procedure — apply to each of the four files:**

1. **If the file does not yet exist under `.uspec/`:**
   - Draft it from the signals you gathered. Keep it language-agnostic, concrete, short — no code.
   - If you cannot confidently fill a required section of that file (e.g., you genuinely do not know the deploy target, or the primary users), **ask the user for that specific information before writing**. Do not invent.
   - If a section really has no content after asking, write "None" rather than filler.

2. **If the file already exists under `.uspec/`:**
   - Do not overwrite silently. Read the current contents first.
   - Summarize to the user what you would add, remove, or change (a short bullet list — not a full diff).
   - Ask whether to overwrite the file, leave it as-is, or merge in specific additions the user selects. Apply their choice.

When done, print three lists: files created, files updated after user confirmation, files left untouched. Suggest `/uspec-feature-prepare <name> - <description>` as the next step.
