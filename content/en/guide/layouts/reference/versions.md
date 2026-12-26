---
title: "Versions and fingerprints"
description: "Normalizing the same Document produces identical JSON and the same fingerprint in Node.js, in the browser, and in PHP."
---

# Versions and fingerprints

- **Format.** The `schema` name (`simai.composition.document`, `simai.composition.recipe`, and others) and the major version identify the format. Compatible additions preserve both. Change the major version only when a change to the format rules breaks compatibility. See [Names and versions](/en/guide/standards/map/#names-and-versions).
- **Content.** A SHA-256 digest fingerprints the exact content. Changing the content changes the digest.
- **Reproducibility.** The dependency list includes execution fingerprints for the contract, type registry, and renderer. A package version alone cannot establish reproducibility.

Normalizing the same Document produces identical JSON and the same fingerprint in Node.js, in the browser, and in PHP. The specification package defines canonical key order, number representation, and escaping.

The dependency list stores the execution fingerprints alongside the Document fingerprint:

```json
{
  "schema": "simai.composition.dependencies.v1",
  "documentDigest": "sha256:normalized-result",
  "executionContract": {
    "contractDigest": "sha256:contract",
    "registryDigest": "sha256:type-registry",
    "rendererDigest": "sha256:renderer"
  }
}
```

Store the format identifier (`schema`) and the dependency list with the result. The major format version tracks incompatible rule changes, while the digest tracks changes to specific content. Use the machine-readable contracts for exact verification.

These rules apply when changing a contract:

- Adding an optional feature can preserve compatibility.
- Removing a type, slot, or allowed value requires a new contract version and a data migration plan.
- [Pin the framework release](/en/guide/connection/versions/) to identify the exact distribution. When upgrading, run the reference fixtures before activating the new result.
