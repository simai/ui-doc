---
title: "How projects check their use of the framework"
description: "Verify the pinned framework release, check how the project uses it, and confirm what the published site serves."
---

# How projects check their use of the framework

A project using SIMAI Framework can rely on the [framework’s release checks](/en/guide/standards/framework-checks/). Its own checks must establish three things: the project uses a pinned release, its pages use that release correctly, and the published site serves the same release.

Implement the pin and published-site checks in the project repository using the rules below. The framework does not ship a universal runner for them. Run the framework’s `sf-upgrade` tool from a source checkout at the revision of the release you are upgrading to. See [The sf-upgrade tool](/en/guide/connection/updating/#the-sf-upgrade-tool).

## Pin the release

Record exact revisions and file hashes for the framework release in the project lockfile. If the project uses a product package, pin its receipt as well. The project check rejects:

- A pin that has fallen behind the contents of the distribution.
- A product package receipt that names a different framework release from the one pinned alongside it.

## Verify what the browser receives

Repository files and passing tests cannot prove that a browser is running the same release. Check the published site directly.

- Include the release ID in the distribution’s file path or in the cache markers `cacheVersion` and `pluginListVersion`. Publishing a new release then changes the URLs so the browser cannot reuse an old copy. See [Project setup](/en/guide/connection/project-setup/).
- The published-site check requests every page over HTTP, reads the distribution URL it references, and hashes the files actually served.
- Run the check against the site itself. Repository files alone cannot confirm what the browser receives.

## Check usage on each page

For each changed page, verify that:

- `SF.deprecations.list()` is empty. No component read a previous name through an alias. For the limits of this check, see [Check a running page for deprecated names](/en/guide/connection/change-lifecycle/#check-a-running-page-for-deprecated-names).
- `node scripts/sf-upgrade.mjs <project>`, run from the framework sources, finds nothing to update.
- The console shows no loading errors, and all components are defined.
- Keyboard interaction and focus work in both themes, at desktop and mobile widths, and in both writing directions if the project supports them.
- For each host port, the project has passed the conformance kit for the port version it claims to support and recorded the kit version, project revision, and result.

## Insufficient evidence

- A working Playground example does not establish compatibility with the project’s release.
- Passing project tests run against another release do not cover this one.
- A clean console cannot confirm the appearance of the page. If an external template is missing, the component silently renders its built-in template.

## Framework defects found in a project

- Report a framework defect in the [simai/ui-source issue tracker](https://github.com/simai/ui-source/issues) with the affected release and a measurement. Fixing the defect upstream avoids maintaining a permanent project workaround.
- For a temporary project workaround, record the release at which it can be removed.

## See also

- [Release and release record](/en/guide/connection/delivery/#release-and-release-record) and [Pin a release](/en/guide/connection/versions/) cover release identifiers and pinning.
- [Change lifecycle](/en/guide/connection/change-lifecycle/) through [Update a project](/en/guide/connection/updating/#how-to-update-a-project) covers old names, `SF.deprecations`, and `sf-upgrade`.
- [Ports and test suites](/en/guide/standards/ports/) covers host ports and conformance kits.
- [How the framework checks itself](/en/guide/standards/framework-checks/) describes the checks already performed on the framework.
