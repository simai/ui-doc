---
title: "How the framework checks itself"
description: "Learn which checks a framework release must pass and what a published release guarantees to a project."
---

# How the framework checks itself

Every published framework release passes several layers of checks. Each layer catches problems the others can miss.

| Layer | What it checks | How it runs |
|:---|:---|:---|
| Contract tests | Schemas, CSS rules, manifests, standards, and the change log | `npm run test:unit` (included in `npm test`) |
| Smart component contract verification | Manifests and the registry | `npm run contract:verify` |
| Browser probes | Geometry, focus, events, and lifecycle behavior in the built output | `node scripts/run-browser-probes.mjs <build-output>` |
| Build reproducibility | Two builds of the same release produce identical bytes | Reproducibility check in the framework builder |
| Documentation gate | Documentation matches the public contract | `npm run test:public-docs` (included in `npm test`) and the documentation site’s own checks |
| Published site verification | The browser receives the expected release from the site | [Project checks](/en/guide/standards/project-checks/) |

## Owner gate

The **owner gate** covers all the layers in the table that a framework change must pass. Several commands are needed to run the full gate.

Run `npm test` in the framework sources for the core checks:

- All contract tests (`npm run test:unit`, files matching `tests/*.test.mjs`).
- The public documentation check (`npm run test:public-docs`) against an exact pinned revision of the documentation sources. A neighboring working directory or branch does not identify that revision.

GitHub Actions runs these checks for every change. Manifest verification (`npm run contract:verify`), browser probes, and the reproducibility check run separately.

A **contract test** reads source code or a contract to check a rule, such as a manifest schema, standard inheritance, change log entries, declared tokens, contrast calculated from primitives, or port keys. These tests are fast and deterministic. Browser probes check the rendered result.

## Browser probes

A **browser probe** opens a real page and measures rendering and behavior: spacing, heights, alignment axes, contrast, focus, the number of events per action, and what happens when an element is added, removed, and added again.

When running probes:

- Target the **built candidate**. Testing the source or the previously published release leaves the candidate untested.
- Checks that read the distribution default to the published release. Before publishing, pass the candidate’s root directories explicitly.
- Use the shared runner, `scripts/run-browser-probes.mjs`. It determines the arguments for each probe. Unrecognized arguments fail the run just as a failed probe does. The runner lists probes requiring a separate test environment by name and gives the reason for each.

Additional probes run on dedicated example pages. These show all variants, sizes, and appearances of a component alongside its neighbors, such as a field next to a list, buttons next to a field, or a checkbox next to a field.

## Release reproducibility

The framework builder generates the `ui` distribution from source. All changes belong in the sources.

- Before publication, build the release **twice** from clean source checkouts.
- Both builds must produce identical bytes for every part of the distribution: Core, components, utilities, and smart components.
- Build a product package twice as well, using the framework source revision that produced the release named in the package receipt.

Anyone can repeat the build from the same sources and obtain the same bytes.

A release receives an ID of the form `ui-<revision>`. A product package build receives a receipt. A project pins the entire framework release and pins the package by its receipt. See [Release and release record](/en/guide/connection/delivery/#release-and-release-record) and [Pin a release](/en/guide/connection/versions/).

## Documentation gate

The **documentation gate** requires a documentation update **in the same distribution** for any change to a public token, component behavior, contract, previous name, or supported state.

1. Update the machine-readable contract in the framework sources.
2. Generate its documentation representation with a content hash.
3. Copy the generated representation unchanged into the documentation sources. Update the explanation, examples, and compatibility notes alongside it.
4. Run the freshness check in the framework sources against the exact documentation site revision.
5. Run the documentation site’s own checks.

The following rules apply:

- Use the generated representation as the source of values. A second, manually maintained table can diverge.
- A value must appear in the correct table row. A match elsewhere in the table or in prose does not count.
- **Missing documentation updates block publication.**

The documentation site also checks the existence of every referenced utility class, smart component attribute, example, and token, along with page links and the consistency of its [machine-readable output](/en/guide/standards/ai/#machine-readable-sources).

## What a published release guarantees

A published release has passed all check layers and has a release ID and record. Passing tests alone does not publish a release.

A published release guarantees:

- The owner gate passed, including verification of manifests against the registry.
- Browser probes ran against the exact bytes of the release.
- Two builds produced byte-for-byte identical output.
- The same distribution includes updated documentation.

When assessing the release:

- Use the actual check results as evidence.
- A passing test in one project cannot establish compatibility across projects.
- Claim production readiness only after joint acceptance of the release by all required consumers.
- Identify the published release by its ID. Neither `main` nor `latest` identifies a release.

## See also

- [Quality principles](/en/guide/standards/quality-principles/) explains what these checks enforce.
- [How projects check their use of the framework](/en/guide/standards/project-checks/) covers project-specific checks.
- [Distributions and releases](/en/guide/connection/delivery/) and [Pin a release](/en/guide/connection/versions/) explain how a project selects a release.
- [Smart component checks](/en/guide/smart-components/quality/) covers checks specific to smart components.
