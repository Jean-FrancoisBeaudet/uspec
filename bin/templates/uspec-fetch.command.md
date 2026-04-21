---
description: Refresh .uspec/ from the remote repo and branch recorded in .uspec/USPEC_USE.md. Re-copies project-level files and bound feature folders from the remote, preserving the binding file itself.
---

No arguments.

**Guards:**

1. `.uspec/` must exist under the current working directory. If not, stop and tell the user to run `/uspec-use <remote-repo-url> <branch-name>` first.
2. `.uspec/USPEC_USE.md` must exist. If not, stop and tell the user: this `.uspec/` was not created by `/uspec-use`, so `/uspec-fetch` cannot refresh it.

**Read the binding:**

Parse `.uspec/USPEC_USE.md` to recover:
- the remote repo URL,
- the branch name,
- the list of bound feature names.

If any of these cannot be recovered, stop and tell the user the binding file is malformed — they can fix it by hand or re-bind by removing `.uspec/` and running `/uspec-use` again.

**Access check:**

Run `git ls-remote <remote-repo-url> <branch-name>`. If it exits non-zero, or the branch ref is not present in the output, stop and:
- Show the command output.
- Tell the user to confirm the URL and branch, and to set up credentials.
- Do not proceed.

**Clone into a temp directory:**

Create an OS temp directory. Run:

```
git clone --depth=1 --branch <branch-name> --single-branch <remote-repo-url> <tmp>
```

If the clone fails, delete the tmp directory and treat it as an access failure.

**Remote uspec check:**

If `<tmp>/.uspec/` does not exist, delete the tmp directory and stop with a clear message: the remote no longer exposes `.uspec/` on this branch. The user will need to re-bind against a different remote or branch.

**Refresh local `.uspec/`:**

1. For every file directly under `<tmp>/.uspec/` (project-level files such as `PROJECT.md`, `STACK.md`, `INFRASTRUCTURE.md`, `CONVENTIONS.md`, plus any other file at that level), overwrite the local copy. **Do not touch `.uspec/USPEC_USE.md`** — it is local state.
2. For each bound feature in `USPEC_USE.md`:
   - If `<tmp>/.uspec/<feature>/` does not exist on the remote, leave the local copy in place and record this feature in a "missing on remote" list for the summary.
   - Otherwise, delete `.uspec/<feature>/` locally and re-copy from `<tmp>/.uspec/<feature>/`, **excluding the `history/` subfolder**.
3. Update the "Last fetched" date in `.uspec/USPEC_USE.md` to today's date. Do not change the remote URL, branch, or bound-features list.
4. Note any remote features that are **not** in the bound list — these would only be picked up by re-binding (remove `.uspec/` and run `/uspec-use` again).
5. Delete the tmp directory.

**Summary:**

Print: remote URL, branch, features refreshed, features missing on the remote (if any), and any new remote features not in the binding (if any).
