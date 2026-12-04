---
title: "What is a standard?"
description: "Learn what a framework standard specifies, how it differs from component documentation, and how to read its machine-readable contract."
---

# What is a standard?

This chapter explains the purpose of a framework standard and the common format used to write one.

## What is a standard?

A **standard** sets out what must hold true across implementations. Components, applications, and tests can use the same requirements to determine whether an implementation conforms.

### What belongs in a standard

A standard contains implementation-independent requirements. For example, two instances on a page must have distinct IDs, a mutation must carry a revision, and an old name must be retired according to the removal schedule.

Document event names, CSS classes, column widths, and other component-specific details in the component reference.

Each framework standard contains 15 to 20 requirements. A framework check enforces that range. More requirements indicate that implementation details have entered the standard.

### How a standard differs from other documentation

1. **A published standard is immutable.** Corrections receive a new version. The exact bytes of the previous version remain available.
2. **Consumers pin a standard by hash.** Identify the version and the SHA-256 hash of its exact bytes. An address alone is insufficient.
3. **A standard has two representations.** The documentation page is for readers. Programs read a JSON envelope in the `standard-contract` format. The documentation site publishes envelopes at `/ai/standards/<id>/<version>/standard.json`. The framework sources in `contracts/standards/` are authoritative if the two copies differ.

### Who demonstrates conformance?

Each component or application demonstrates its own conformance through tests or an explicit account of how it meets each requirement. The standard defines what to check.

### See also

- [Standard Contract format](#standard-contract-format) describes the format shared by all standards.
- [Standards map](/en/guide/standards/map/) lists the framework standards.
- [Change lifecycle and compatibility](/en/guide/connection/change-lifecycle/) explains how the framework retires old names.

## Standard Contract format

**Standard Contract** (`standard-contract`) is the format for every framework standard. A single validator can read any standard and check its fields, requirements, and dependencies consistently.

The AI First project maintains this format. SIMAI Framework keeps a pinned copy of its schema (`contracts/standards/standard-contract-1.0.schema.json`) and records the source revision and hash. Its validator can therefore run independently of the external repository. The documentation site publishes the [same schema](/ai/standards/standard-contract/1.0.0/standard.schema.json).

### Envelope

A standard is stored in an envelope file with the following required fields:

| Field | Contents |
|:---|:---|
| `format`, `formatVersion` | The format name, always `standard-contract`, and its version |
| `id` | Identifier, such as `simai.composite-component` |
| `version` | Full standard version in `<major>.<minor>.<patch>` form |
| `title` | Standard title |
| `appliesTo` | Applicable types, such as `simai.framework.component` or `simai.framework.composite-component` |
| `requirements` | List of requirements |

Optional fields include:

- `extends`, `uses`, and `references` for [relationships between standards](#relationships-between-standards).
- `specification` for a reference to the format schema.
- `extensions` for ownership and publication details.

The path must match the identifier and version: `contracts/standards/<id>/<version>/standard.json`.

### Requirements and levels

Each requirement has an identifier, level, text, and verification method. For example:

```json
{
  "id": "mutation-carries-revision",
  "level": "must",
  "text": "Every mutation carries the revision the client last saw…",
  "verification": "manual"
}
```

Requirement levels:

| Level | Meaning | Effect |
|:---|:---|:---|
| `must` | Required | A component that violates this requirement does not conform. |
| `should` | Recommended | A component may deviate if its documentation records the reason. |
| `may` | Optional | An implementation is free to provide the capability. |

Verification methods:

- `manual` requires the author to identify how the implementation meets the requirement.
- `equals` is a machine check: the named `property` must equal `value`. This method applies only to mandatory requirements.

The `guidance` field points to the code that enforces the requirement, for example, “Framework: held by tests/change-lifecycle.contract.test.mjs”.

### Relationships between standards

| Relationship | Meaning | Obligations |
|:---|:---|:---|
| `extends` | Inheritance | All parent requirements apply. A child may neither override nor repeat them. |
| `uses` | Dependency on a contract, such as a schema, policy, or grammar | Its bytes are pinned. Its requirements are not inherited. |
| `references` | Reference material | None |

Reference rules:

- An `extends` reference must include a path and SHA-256 hash.
- Paths are optional in `uses` and `references`. If a local path is present, its hash is required.

### Pinning by hash

**A consumer pins a local copy of the standard by path and SHA-256 hash.** A URL alone leaves the normative reference incomplete because the bytes served at that address can change.

SIMAI Framework adds three rules:

1. **Current standards pin frozen copies.** Dependencies reside in `contracts/standards/pinned/`. Pinning a working schema would allow the next edit to invalidate a published standard.
2. **The pinned version must match the file’s declared version.** Schemas declare `x-simai-version`, and lockfiles declare `version`. Validation rejects a pin that would associate one version number with two different files.
3. **The archive preserves published bytes.** A superseded edition remains at `contracts/standards/history/<id>/<version>/standard.json` so existing consumers can continue to use their pins.

Changing the pinned bytes of a dependency requires a new standard version even if the requirements themselves are unchanged.

### How the format is validated

`tests/standards.contract.test.mjs` runs as part of the [owner gate](/en/guide/standards/framework-checks/#owner-gate). For each envelope, it checks that:

- The envelope matches the pinned schema and contains no extra fields.
- Its path matches its identifier and version.
- Requirement IDs are unique and levels are valid.
- The standard contains 15 to 20 requirements.
- Every pinned file’s hash matches its actual bytes.
- A child applies only to types covered by its parent and does not repeat inherited requirements.
- Current standards pin files only from `pinned/`, and the archive preserves published versions.
- The origin of the schema copy is recorded.

### See also

- [What is a standard?](#what-is-a-standard) defines a framework standard.
- [Standards map](/en/guide/standards/map/) lists the standards written in this format.
- [Owner gate](/en/guide/standards/framework-checks/#owner-gate) describes the checks that include format validation.
