---
description: Apply .uspec/<feature-name>/ongoing-change/ onto the feature. First apply seeds CHANGES.md; subsequent applies snapshot the prior version into history/ and prepend a new CHANGES entry.
argument-hint: <feature-name>
---

Arguments: $ARGUMENTS (the feature name).

**Read project-level context first.** Before drafting any changelog entry, read:
- `.uspec/PROJECT.md`
- `.uspec/STACK.md`
- `.uspec/INFRASTRUCTURE.md`
- `.uspec/CONVENTIONS.md`

If `.uspec/PROJECT.md` does not exist, stop and tell the user to run `/uspec-init` first.

**Guards:**
- `.uspec/<feature-name>/` must exist. If not, stop and tell the user to run `/uspec-feature-prepare <feature-name> - ...` first.
- `.uspec/<feature-name>/ongoing-change/` must exist and contain all five spec files (`DESCRIPTION.md`, `USER_STORIES.md`, `DOMAIN.md`, `DATA_VALIDATION.md`, `INFRASTRUCTURE.md`). If not, stop and tell the user to run `/uspec-feature-prepare` first.

**Detect first-apply vs. subsequent-apply:** this is the first apply for the feature iff `.uspec/<feature-name>/CHANGES.md` does **not** exist.

---

**First apply (brand-new feature):**

1. Move the five spec files from `ongoing-change/` into the feature root (`.uspec/<feature-name>/`).
2. Use the `software-analyst-expert` skill to author `.uspec/<feature-name>/CHANGES.md` with a single entry titled **"Initial spec"**:
   - **Description:** a prose summary of the feature drawn from the five files.
   - **Rationale:** grounded in the project-level files and whatever motivation can be inferred from DESCRIPTION.md / the initial prepare prompt.
3. Delete `.uspec/<feature-name>/ongoing-change/`. `history/` stays empty — there is nothing to snapshot on a first apply.

---

**Subsequent apply:**

1. **Pick the snapshot name.** Take the title of the most recent entry in `.uspec/<feature-name>/CHANGES.md` (the level-2 heading at the top). Slugify it (lowercase letters, digits, dashes). If `.uspec/<feature-name>/history/<slug>/` already exists, append `-2`, `-3`, … until unique.
2. **Snapshot.** Create `.uspec/<feature-name>/history/<slug>/` and copy the currently committed five spec files into it. Do not copy `CHANGES.md` or `ongoing-change/`.
3. **Author the changelog entry.** Use the `software-analyst-expert` skill to diff the currently committed five files against `ongoing-change/` and author a new `CHANGES.md` entry — title (slug-friendly, <~60 chars), description of what changed, rationale for why (grounded in the project-level files where relevant). Prepend this entry to `CHANGES.md` so it becomes the newest.
4. **Promote.** For each of the five spec files, overwrite the feature-root copy with the version from `ongoing-change/`.
5. **Delete** `.uspec/<feature-name>/ongoing-change/` and everything in it.

---

When done, print a short summary: first-apply vs. subsequent, snapshot folder name (if any), new `CHANGES.md` entry title, and the five file paths now in effect at the feature root.
