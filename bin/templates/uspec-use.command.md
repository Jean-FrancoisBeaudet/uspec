---
description: Bind the current project to a remote uspec source. Fetches project-level spec files and user-selected feature folders from <remote-repo-url>@<branch-name> into .uspec/ and records the binding in .uspec/USPEC_USE.md.
argument-hint: <remote-repo-url> <branch-name>
---

Arguments: $ARGUMENTS

Parse `$ARGUMENTS` as `<remote-repo-url> <branch-name>` (two space-separated positionals). If either is missing, stop and ask the user to re-run with the correct syntax.

**Guard — local `.uspec/` must not exist:**

If `.uspec/` already exists in the current working directory, stop and tell the user: this project already has a local `.uspec/`. Use `/uspec-fetch` to refresh from the bound remote, or remove `.uspec/` first if you want to re-bind.

**Access check:**

Run `git ls-remote <remote-repo-url> <branch-name>`. If it exits non-zero, or the branch ref is not present in the output, stop and:
- Show the command output.
- Tell the user to confirm the URL and branch, and to set up credentials (SSH key or HTTPS token) for the remote.
- Ask them to re-run once access works. Do not proceed.

**Clone into a temp directory:**

Create an OS temp directory (e.g., under `os.tmpdir()` or the platform equivalent). Run:

```
git clone --depth=1 --branch <branch-name> --single-branch <remote-repo-url> <tmp>
```

If the clone fails, delete the tmp directory and treat it the same as an access failure above.

**Remote uspec check:**

If `<tmp>/.uspec/` does not exist, delete the tmp directory and stop with exactly:

> the specified repo is not a uspec repo!

**Feature selection:**

Enumerate the subdirectories directly under `<tmp>/.uspec/` — each one is a feature. Also note the top-level files present (typically `PROJECT.md`, `STACK.md`, `INFRASTRUCTURE.md`, `CONVENTIONS.md`).

Present the feature list to the user and ask which to use. Offer:
- "all" (default), or
- a named subset — by index or by feature name.

If the remote has no feature subdirectories, tell the user and continue with just the project-level files.

**Populate local `.uspec/`:**

1. Create `.uspec/` in the current working directory.
2. Copy every file directly under `<tmp>/.uspec/` (project-level files) into the new local `.uspec/`.
3. For each selected feature, copy `<tmp>/.uspec/<feature>/` to `.uspec/<feature>/`, **excluding the `history/` subfolder**. Everything else in the feature folder (spec files, `CHANGES.md`, and `ongoing-change/` if present) comes over.
4. Write `.uspec/USPEC_USE.md` with the following content:

   ```
   # uspec binding

   - **Remote:** <remote-repo-url>
   - **Branch:** <branch-name>
   - **Last fetched:** <YYYY-MM-DD>

   ## Bound features

   - <feature-name-1>
   - <feature-name-2>
   ...
   ```

   If no features were selected, write `- None` under **Bound features**.

5. Delete the tmp directory.

**Summary:**

Print: the remote URL, the branch, the list of feature names fetched, and a reminder that `/uspec-fetch` refreshes these files from the same remote/branch later.
