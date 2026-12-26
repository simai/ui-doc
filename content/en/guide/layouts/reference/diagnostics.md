---
title: "Diagnostics"
description: "Each error identifies a code, a path to the value, and a message. Recipe build errors also include the template reference chain."
---

# Diagnostics

Each error includes a **code**, a **path** to the affected value, and a message describing the problem. Recipe build errors also include the **reference chain** leading to the template.

```json
{
  "code": "reference_cycle",
  "sourcePath": "/root/source/body",
  "referenceChain": ["[\"example-site-17\",\"template\",\"example/library\",\"article\",\"r1\"]"],
  "message": "Reference cycle"
}
```

Document validation errors have the form `{code, path, message}`. The path starts at the Document root:

```json
{
  "code": "type_unknown",
  "path": "$.root.type",
  "message": "Unknown type layout.page"
}
```

Use the stable code to handle the error programmatically. Use the path to highlight the field in an editor.

When reporting diagnostics:

- Display the diagnostics alongside the source JSON.
- Block publication if any error occurs.
- Include the path and details so a developer or AI tool can locate and correct the value.

Errors fall into three groups:

- **Recipe build:** invalid JSON, unknown field or parameter, missing input or source, reference cycle, revision mismatch, provenance or fingerprint mismatch, access denial, source failure, or exceeded limit.
- **Document validation:** unknown type, slot, or variant, duplicate ID, unsafe link, forbidden field, or exceeded limit.
- **Rendering:** no renderer is available for the type (`renderer_unavailable`).

These errors never yield a partially built Document. For example, if an article template references itself, the build returns `reference_cycle` with the path to that reference and the complete chain of calls. If the product denies access to the text, the build returns `access_denied`.

See [Where to find the specification](/en/guide/layouts/reference/specification/) for the full list of codes.
