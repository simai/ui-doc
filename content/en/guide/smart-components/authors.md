---
title: "Rules for authors"
description: "Regenerate component files after contract changes, refresh the initial view snapshot after visual changes, and bump the version whenever component files change."
---

# Rules for authors

The release checks enforce three requirements for smart component authors. A SIMAI Framework release pair must pass all three.

| What changed | What to do | What the check catches |
|:---|:---|:---|
| `component.json`, `examples.json`, or `lang/` | Regenerate the component files. | The build rejects the component directory if a generated file differs from what its sources produce. |
| The component’s appearance, including templates, styles, strings, or icons | Capture a new initial view snapshot. | A stale snapshot causes the release candidate to fail the snapshot check. |
| Any component file | Bump the version in `component.json`. | The release check rejects a changed content hash with an unchanged version. |

## Regenerate files after a contract change

Under standard 1.4, the author writes five component files. The build generates `rule.js`, `aliases.json`, `smart.manifest.json`, `meta.mjs`, the Studio files, and `probe.json`. See [Component directory and manifest](/en/guide/smart-components/folder/#component-directory). After editing the sources, regenerate the files in `simai/ui-source`:

```sh
node scripts/generate-component-files.mjs --write --component tree
```

- Use `--check` to compare without writing. It fails on a mismatch. The contract test uses this option.
- Use `--package <package directory>` to run the same operation on components in a package.
- Make edits in the source files. Manual changes to generated files fail the directory check and are overwritten the next time the files are generated.

## Capture a new snapshot after a visual change

The build captures the component’s initial view in a browser. Commit the snapshot alongside the source files. See [First paint and lazy loading](/en/guide/smart-components/first-paint/#build-time-snapshots). After any change to what the component renders, run the following command in `simai/ui-source` against the built output:

```sh
node scripts/snapshot-first-paint.mjs <build directory> tree
```

- The component directory name at the end (`tree` for `sf-tree`) limits capture to that component. Omit it to capture all components.
- The release candidate uses `--check`, which checks without writing and fails on a stale or missing snapshot.
- Commit new and modified `static/` files with the change.
- If the generated skeleton is incorrect, for example because a setting determines how many rows repeat, write `skeleton.html` and declare it in `presentation.skeleton.file`. This is the supported way to correct the snapshot.

## Bump the version when files change

Every SIMAI Framework unit has a `simai.linkage` 1.0.0 record containing its ID, version, a content hash covering all its files, and its dependencies. For a smart component, the record is derived from `component.json`.

- **Version every file change.** For a fix that preserves the interface, bump the patch version. For a backward-compatible addition, bump the minor version. For a change that requires action from a consumer, bump the major version.
- **Set the version yourself.** The command recalculates hashes and dependencies. After editing the files and bumping the version, run this command in `simai/ui-source`:

  ```sh
  npm run linkage:write
  ```

  To check the records without modifying them, run `npm run linkage:check`.
- Versions must never decrease. A unit keeps its ID, and IDs cannot be reused. A rename requires a new ID and a dated entry for the old name in the change log.
- The release check fails if a unit’s hash has changed and its version has stayed the same.

## Why this matters

Each release pair includes an inventory of unit IDs, versions, and hashes. The documentation site, the Figma library, and downstream projects record which version and hash of each unit they used. The comparison command in ui-builder checks these records against the new release inventory. For each use, it reports whether the unit is current, an update is available, action is required, a previous name works until a specified date, or the unit has been removed. This comparison depends on versions tracking file changes and snapshots matching the rendered appearance.

## See also

- [First paint and lazy loading](/en/guide/smart-components/first-paint/) covers snapshots, skeletons, and check 24.
- [Checks](/en/guide/smart-components/quality/) describes check 27a for versioning file changes.
- [Component directory and manifest](/en/guide/smart-components/folder/) describes `component.json` and its version.
