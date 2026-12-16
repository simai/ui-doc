---
title: "Versions"
description: "Record the framework release ID, each product package receipt, and the URLs used to load them alongside your project dependencies."
---

# Versions

Keep the framework release ID, the receipt for each product package, and the URLs used to load them alongside your other dependencies. A convenient place is a project lockfile, such as `simai-framework.lock.json` in the repository root. The project chooses the format and manages the file itself. If you have no lockfile, identify the release from the source of `distr/`. For a CDN URL, look up the npm package version: the package's `simai` field identifies the release and commit (see [npm package](/en/guide/connection/delivery/#npm-package)). For a self-hosted copy, use the full commit from which it was taken. Record the result in the lockfile. The number in `VERSION` is insufficient to identify the release. The example shows the minimum information for release `ui-87018fb0417e` and a `pro` package built for that release:

```json
{
  "framework": {
    "release": "ui-87018fb0417e",
    "commit": "87018fb0417e44798c45131c1a679827e6b441eb",
    "npm": "@simai-studio/ui@5.20261213.2224",
    "distr_archive_sha256": "<runtime_sources.core.archive_sha256 from the release record>",
    "distr_tree": "<runtime_sources.core.runtime_tree from the release record>"
  },
  "packages": {
    "pro": {
      "receipt": "<path to package receipt>",
      "source_revision": "cfaab360bb397013e3eadec139b60b9d9b9f14e4",
      "framework": "ui-87018fb0417e",
      "manifest_sha256": "<output.manifest_sha256 from the receipt>"
    }
  }
}
```

For `commit`, use the full release commit from `runtime_sources.core.commit` in the [release record](/en/guide/connection/delivery/#release-and-release-record). Use this commit to obtain a self-hosted copy. The release ID is distinct from a Git tag. The `npm` field identifies the package and version in the CDN URLs. Its [npm version](/en/guide/connection/delivery/#npm-package) derives from the release commit. Projects with self-hosted copies can omit this field.

Replace all angle-bracketed placeholders with actual values. Copy `distr_archive_sha256` and `distr_tree` from the release record and `manifest_sha256` from the package receipt's `output.manifest_sha256`.

When reading the lockfile:

- The release ID and package name identify the dependencies for readers. Tools use exact revisions and hashes.
- The package's `framework` field must match the pinned framework release. Its `source_revision` comes from `package_source.revision` in the receipt and identifies the `simai/ui-pro` commit used to build the package.
- The documentation site's `/ai/framework-lock.json` identifies the release described by the documentation. Your project lockfile identifies the release you run. See [Machine-readable sources](/en/guide/standards/ai/#machine-readable-sources).

The [release record](/en/guide/connection/delivery/#release-and-release-record) supplies archive checksums and Git tree IDs for the framework distribution. The [product package receipt](/en/guide/introduction/structure/#product-component-packages) supplies checksums for individual package files.

Follow these rules when pinning a release:

1. Replace the entire distribution as one unit. Mixing files from two releases is unsupported.
2. Pin the framework release and product package together. Each package receipt specifies exactly one framework release. Load that release.
3. When upgrading the framework, use a package build whose receipt names the new framework release. Keep the previous release until a matching package build is available.
4. Pin an exact release even if your project uses only Core and utilities.

The `ui` repository's `CHANGELOG.md` lists distribution changes. The [change log](/en/guide/connection/change-lifecycle/#change-log) lists changes that require project edits.
