---
description: Stage a feature spec change into .uspec/<feature-name>/ongoing-change/. Works for brand-new features and existing ones. Nothing is committed until /uspec-feature-apply runs.
argument-hint: <feature-name> - <description of change>
---

Arguments: $ARGUMENTS

Parse the arguments as `<feature-name> - <description of change>`:
- `<feature-name>` is the portion before the first ` - ` (space-dash-space). It must be filesystem-safe (lowercase letters, digits, and dashes).
- `<description of change>` is everything after.

If the arguments don't match this shape, stop and ask the user to re-run with the correct syntax.

**Read project-level context first.** Before drafting anything, read:
- `.uspec/PROJECT.md`
- `.uspec/STACK.md`
- `.uspec/INFRASTRUCTURE.md`
- `.uspec/CONVENTIONS.md`

If `.uspec/PROJECT.md` does not exist, stop and tell the user to run `/uspec-init` first — prepare needs project-level context to draft a consistent feature spec. Use these files as the reference for every decision in the draft (language, storage choices, naming, conventions, etc.).

**Branch on feature state:**

**Brand-new feature** (`.uspec/<feature-name>/` does not exist):
1. Create `.uspec/<feature-name>/` and `.uspec/<feature-name>/history/` (empty).
2. Create `.uspec/<feature-name>/ongoing-change/`.
3. Use the `software-analyst-expert` skill to draft the five spec files into `ongoing-change/`, based on the user's description and grounded in the project-level files:
   - `DESCRIPTION.md`
   - `USER_STORIES.md`
   - `DOMAIN.md`
   - `DATA_VALIDATION.md`
   - `INFRASTRUCTURE.md`
4. Do **not** create `CHANGES.md` — that happens on the first `/uspec-feature-apply`.

**Existing feature** (`.uspec/<feature-name>/` already exists):
- If `.uspec/<feature-name>/ongoing-change/` does not exist: create it, copy the five committed spec files in as a starting point, then use the `software-analyst-expert` skill to revise them to reflect the described change. Preserve sections unaffected by the change.
- If `.uspec/<feature-name>/ongoing-change/` already exists: use the `software-analyst-expert` skill to further revise the five files in place, merging the new change on top of the prior draft. Do not reset to the committed spec.

Never touch `CHANGES.md` at this stage, in either branch.

When done, print a short summary: feature name, brand-new vs. revised, which of the five files were created or modified under `ongoing-change/`, and a reminder that `/uspec-feature-apply <feature-name>` is needed to commit.
