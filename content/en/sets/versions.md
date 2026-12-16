---
title: "Versions and compatibility"
description: "Each set release targets a specific SIMAI Framework release. The Loader uses the shared @simai-studio/sets catalog to select a compatible version for the page."
---

# Versions and compatibility

Sets have their own versions and release independently of SIMAI Framework. Each set release records its Framework requirements in the shared release catalog. The Loader uses that catalog to select a compatible release.

## Where releases are published

- Each set is published on npm as `@simai-studio/<set>`, for example `@simai-studio/effects`. Release files are available from jsDelivr at `https://cdn.jsdelivr.net/npm/@simai-studio/<set>@<version>/dist/smart/`.
- The `@simai-studio/sets` npm package catalogs every release of every set. The set release process adds entries automatically. Published entries are immutable.

## Framework requirements

Each set release records the following information in the catalog:

- The set version
- The SIMAI Framework release used to build and test the set
- The minimum compatible core version (`core.runtime`), such as `>=1.25.0`
- Other sets required at runtime
- Release archive checksums for verification

The catalog is available at `https://cdn.jsdelivr.net/npm/@simai-studio/sets@1/index.json`. A release entry looks like this:

```json
{
  "set": "effects",
  "release": "effects-ad9823f83a56",
  "version": "1.0.0",
  "framework": {
    "core_runtime": ">=1.25.0",
    "pair": "ui-eea8c0a97cc7"
  },
  "requires_sets": [],
  "published_on": "2026-11-03"
}
```

The full entry also includes fields such as the source revision and checksums.

A set release works with the SIMAI Framework release it targets and later releases. When a page names a set without specifying a version, the Loader selects the newest release compatible with the page’s core. It skips releases that require a newer Framework version.

## Updating

- Omitting the version from `data-sf-sets` lets a page pick up a new compatible release as soon as it is published. This is useful for drafts and demos.
- In a production project, pin the set version (for example, `data-sf-sets="effects@1.0.0"`) and record it alongside the Framework release in the project lockfile. See [Versions](/en/guide/connection/versions/).
- When upgrading SIMAI Framework, check that your pinned sets support the new release. When upgrading a set, check that your Framework version satisfies its requirements.
