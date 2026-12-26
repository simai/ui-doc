---
title: "Working with AI"
description: "Find the framework’s machine-readable sources, resolve conflicting information, and use an AI assistant to build a project or change the framework."
---

# Working with AI

This chapter describes the machine-readable sources that AI assistants can use when working on a project or on SIMAI Framework itself.

## Working with AI

You can use the framework without reading its source code. Each rule has a machine-readable source. Give the assistant the standards, manifests, and change log for the release pinned by the project so it can look up the contract for each operation.

### Machine-readable sources

| Source | Location | Contents |
|:---|:---|:---|
| Documentation index | `/ai.json` at the root of the documentation site | An AI First 1.0 index of published pages and normative files, with URLs, languages, and SHA-256 hashes. See the index structure below. |
| Documentation pages | `ai.md` and `ai.json` in each page’s directory | Page text and demo code, including JavaScript. |
| Documentation release | `/ai/framework-lock.json` | The release documented by the site: the release ID in `runtime.pair_id`, distribution revisions, and hashes. This lockfile belongs to the documentation site. The paths in `runtime.boot` (`core.css`, `core.js`, `smart-base.js`) identify readable files. Production pages load the adjacent minified files. See [Minified files](/en/guide/connection/loader/#minified-files). Each `package_projections.<name>.receipt` is a shortened representation with `schema` and `framework_source` fields. For the full `package-receipt.json` format, see [Product component packages](/en/guide/introduction/structure/#product-component-packages). |
| Standards | `/ai/standards/<id>/<version>/` | Standard envelopes, the Standard Contract schema, schemas for manifests, ports, fragment descriptors, and effect manifests, and the Composition Recipe kit. Files are published under their edition, for example `/ai/standards/simai.interface-fragment/1.1.1/standard.json`, `/ai/standards/simai.effect/1.5.0/standard.json`, `/ai/standards/interface-fragment-schema/1.2.0/descriptor.schema.json`, and `/ai/standards/effect-schema/1.3.0/effect.schema.json`. |
| Ports | `distr/core/contracts/ports/<port>/<version>/` in `ui`, or `/ai/ports/<port>/<version>/` on the documentation site | Each port declaration and its conformance kit. The distribution contains all published versions. |
| Component manifests | `smart.manifest.json` in the component directory: `distr/smart/<folder>/` in `ui` or `src/smart/<folder>/` in a product package’s sources. The documentation site does not publish component manifests. The release URL is `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/smart/<folder>/smart.manifest.json`. For `pro`, use `components/src/smart/<folder>/smart.manifest.json` in `simai/ui-pro` at the package commit named in the receipt. | Component contract and `ai_guidance` section. |
| Package reference | `distr/core/contracts/packages/<name>.package.json` in `ui` | Elements the package provides and what each requires from the framework. |
| Change log | `contracts/changes/journal.json` in the public `simai/ui-source` repository. See [Change log](/en/guide/connection/change-lifecycle/#change-log). | Previous and current names, removal dates, and migration instructions. |
| Loading rules | `distr/core/js/core-rules.js` and `distr/rule/` in `ui` | Maps tags to folders. A `cl-<folder>` rule lists its tags in `tags`. For example, `cl-buttons` lists `sf-button`, which lives in `distr/smart/buttons/`. |
| Upgrade report | Run `node scripts/sf-upgrade.mjs <project> --json` from a `simai/ui-source` checkout at the release’s source commit. See [The sf-upgrade tool](/en/guide/connection/updating/#the-sf-upgrade-tool). | Locations of previous names in the project and how to migrate them. |

`/ai/framework-lock.json` and the project's lockfile (see [Pin a release](/en/guide/connection/versions/)) are different
files. The project's release comes from the project's lockfile. The AI compares it with
the `runtime.pair_id` field of `/ai/framework-lock.json` (for example,
`ui-87018fb0417e`): if the releases differ, the site's documentation describes
another release, and the AI reports this instead of silently applying it.

The manifest’s `ai_guidance` section contains:

- `use_when` — when to use the component.
- `do_not` — uses to avoid.
- `required_reads` — material to read before using the component.
- `minimal_example` — minimal working markup.
- `owner_commands` — commands the owner uses to verify a change.

See the [smart component AI guide](/en/guide/smart-components/ai/) for details.

A single command, `composer docs:build`, builds the site and its AI output from the same sources. The `composer docs:ai:check` check recomputes the text and hashes and fails on any changed or missing file. The export also compares each Recipe kit file and the kit’s overall fingerprint with the pinned normative kit. These checks establish consistency. A behavior change still requires reviewing the meaning of the affected pages.

### Where to read the documentation

The [public documentation site](https://ui.simai.io/) has a permanent address. Its [AI index](https://ui.simai.io/ai.json) is at the site root. The release file is `https://ui.simai.io/ai/framework-lock.json`. Each page has an `ai.md` file in its directory, for example `https://ui.simai.io/en/guide/standards/ai/ai.md`.

The site documents the single release named in `/ai/framework-lock.json`. Supply the documentation address in the task or in the project instructions described below so the assistant can find it. A local documentation build is accessible only inside the environment that hosts it.

### Index structure

The `/ai.json` index is an AI First 1.0 document with `"format": "ai-first"`, `"formatVersion": "1.0"`, and `"document": "manifest"`. It describes the documentation resource and references catalogs such as `/ai/catalogs/01.json` and `/ai/catalogs/02.json`, with 100 entries per catalog, and a release file (`frameworkLock`). Each reference has a SHA-256 hash. A catalog entry describes one resource.

| Field | Contents |
|:---|:---|
| `id` | Stable identifier, such as `urn:simai:framework:composition-recipe:specification` |
| `kind` | `knowledge` for a page or normative file, `contract` for a port |
| `title`, `description`, `language` | Title, description, and language |
| `revision` | SHA-256 hash of the content |
| `source`, `representations` | File address. Each representation has `href`, `mediaType`, and `sha256`. |
| `htmlPage` | Site page associated with the resource |

Each page directory contains the Markdown text in `ai.md` and its JSON description in `ai.json`. The Markdown includes demo source code, including JavaScript, so the assistant can read the contents of example tabs directly. To build pages with Composition Recipe, find `urn:simai:framework:composition-recipe:specification` in the index. It leads to the complete algorithm, with the schemas, constraints, and reference example alongside it. See [Where to find the specification](/en/guide/layouts/reference/specification/).

### Source precedence

When sources disagree, use this order:

1. **The published distribution pinned by the project.** Use the `distr/` and `contracts/` files in `simai/ui` at the release commit. For a product package, use the build identified by its receipt. These exact bytes take precedence. The framework owner maintains the sources in `ui-source`, from which the distribution is built reproducibly. See [Release reproducibility](/en/guide/standards/framework-checks/#release-reproducibility).
2. **Machine-readable contracts for that release.** These include component manifests, standard envelopes, ports, and the change log.
3. **Reference pages** for components, utilities, and tokens.
4. **The guide**, including this chapter and the standards pages.
5. **Examples and the Playground**, which illustrate usage.

A recent branch, a different project, or a recollection of another version cannot establish the behavior of the pinned release. Report discrepancies to the [simai/ui-source issue tracker](https://github.com/simai/ui-source/issues). Include the project release, what the source says, and what the distribution actually does.

### Using AI in a framework project

When an assistant writes project code with SIMAI Framework:

- Identify the pinned framework release and any product package receipts. Use documentation and manifests for those releases.
- Use a package component only if the project declares the package. See [Component packages](/en/guide/connection/loader/).
- Read the relevant reference pages before writing markup. For a smart component, follow `ai_guidance.required_reads` and start with `minimal_example`.
- Use documented classes, tokens, attributes, values, and events. Cite a source for each choice. Similar names from other libraries do not establish that an API exists.
- Write canonical names such as `appearance`, `status`, `kind`, `size`, and `scheme`. Use `inline-start` and `inline-end` in values and utilities (for example, `placement="inline-start"` and `m-inline-start-2`), and `start` or `end` in attribute names such as `icon-start`. Use current names in new markup.
- Specify colors through tokens and roles, sides through logical directions, and sizes through the shared size scale.
- Keep project data, permissions, and decisions in the project. Do not copy generated `ui` code or built packages into project sources.
- Upgrade using the change log. Apply mechanical replacements with `node scripts/sf-upgrade.mjs <project> --apply`, then use the instructions and example in each entry for changes that need manual work.
- Test in a browser against the pinned release. Check loading, console errors, keyboard interaction, focus, both themes, mobile width, the empty state, and the error state.

The following example task ties the work to a project release and asks for sources:

```text
Build an action bar for this project using the SIMAI Framework release pinned in the project lockfile.
Use only classes and components documented in the reference pages and manifests for that release.
Cite a source for each decision. Do not invent parameters or events.
Test at mobile widths, check keyboard interaction in both themes, and look for errors in the browser console.
```

Naming the release, restricting sources, and listing checks helps prevent the assistant from using a different version or inventing parameters.

**Project instructions for the assistant.** Put the rules in a file that your assistant reads at the project root, such as `AGENTS.md` or `CLAUDE.md`, to reuse them across tasks:

```markdown
# SIMAI Framework in this project

- Find the Framework release in the project lockfile (`simai-framework.lock.json`).
- Read the documentation at https://ui.simai.io/ and use /ai.json as the AI index.
  If `runtime.pair_id` in /ai/framework-lock.json does not match the project release,
  report the mismatch before applying the documentation.
- Follow the rules at https://ui.simai.io/en/guide/standards/ai/ai.md and
  https://ui.simai.io/en/guide/smart-components/ai/ai.md.
- Use only existing classes, tokens, attributes, and events. Cite the page or manifest
  that supports each decision.
- Use `node scripts/sf-upgrade.mjs` and consult the changelog whenever you upgrade
  the release.
- Before marking work as ready, test in the browser. Check the console, keyboard
  interaction, both themes, and the layout at mobile widths.
```

Replace the lockfile name and paths with those used in your project.

### Using AI to develop the framework

A framework change can affect every consuming project, so the following rules also apply:

- **Update the contract first.** Change the manifest, schema, token, standard, or change log entry, then implement the change.
- **Test every new rule.** Use a contract test for the mechanism and a browser probe for the result.
- **Edit the sources.** The build generates `ui` and the product packages.
- **Keep previous names during the compatibility period.** Record each alias in the change log with a removal date that follows the policy.
- **Measure rendered geometry** at both desktop and mobile widths.
- **Update the documentation in the same distribution.** See [Documentation gate](/en/guide/standards/framework-checks/#documentation-gate).
- **Check the built candidate.** Run the gate and probes against that candidate before publishing the release.
- **Account for skipped checks.** Name each one and explain why it was skipped. A check that could not run has not passed.
- **Publish a new edition to change a standard.** Preserve the published envelope, record the reason for the new version, and archive the previous edition.
- Use the public name SIMAI Framework and the technical prefix `sf`.

For smart component rules, see [Working rules](/en/guide/smart-components/ai/#working-rules).

### Actions to avoid

- Editing generated distributions.
- Treating a passing test in one project as proof of compatibility across projects.
- Claiming readiness without browser testing.
- Referring to `main` or the latest branch as a release.
- Declaring future requirements or writing implementation details into a standard.
- Reporting a skipped or incorrectly invoked check as passed.

### What to deliver

Provide evidence that another person can evaluate. Include:

- What changed, the files affected, and the revision.
- Which checks ran, the candidate or release they tested, and the results.
- Browser measurements for geometry, focus, and contrast, with the viewport widths.
- The change log entries and documentation updates.
- Any skipped checks and why they were skipped.
- Open issues and who needs to resolve them.

Review the evidence independently of the report. See [What a published release guarantees](/en/guide/standards/framework-checks/#what-a-published-release-guarantees).

### See also

- [Smart component AI guide](/en/guide/smart-components/ai/) describes the manifest’s `ai_guidance` section.
- [Working rules](/en/guide/smart-components/ai/#working-rules) covers AI-assisted work on smart components.
- [Update a project](/en/guide/connection/updating/#how-to-update-a-project) describes migration using the change log.
- [Framework checks](/en/guide/standards/framework-checks/) and [Project checks](/en/guide/standards/project-checks/) describe the checks for each scope.

## Related chapters

- For release pinning, upgrades, and the change log, see [Pin a release](/en/guide/connection/versions/) through [Update a project](/en/guide/connection/updating/#how-to-update-a-project).
- For tokens, color roles, and contrast, see [Design tokens](/en/guide/colour/design-tokens/), [Color roles](/en/guide/colour/colour-roles/), and [Contrast](/en/guide/colour/contrast/).
- Choose a [background](/en/guide/colour/surfaces/) for its context: page, region, card, overlay, or inverse surface. Use only translucent layers over that surface. Use `--sf-primary-container` for selection. See [Surfaces and shadows](/en/guide/colour/elevation/) for elevation.
- For the size scale, focus, writing direction, and language, see [Size scale](/en/guide/size-and-type/size-ladder/) and [Focus](/en/guide/size-and-type/focus/) through [Interface language](/en/guide/size-and-type/language/). For geometry, see [Geometry standards and checks](/en/guide/size-and-type/geometry/#geometry-standards-and-checks).
- For Composition Recipe and composition, see [Layouts and composition](/en/guide/layouts/).
- For smart component manifests, checks, and AI guidance, see [Component directory and manifest](/en/guide/smart-components/folder/), [Checks](/en/guide/smart-components/quality/), and [Working rules](/en/guide/smart-components/ai/#working-rules).
