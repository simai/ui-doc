---
title: "Layout inspector"
description: "Edit layout JSON and inspect its validation results, fingerprint, rendered HTML, and diagnostics."
---

# Layout inspector

Edit JSON in the **layout inspector** to see the results immediately. It runs the same pinned Core distribution as the documentation and uses its validation, normalization, and rendering functions. The inspector displays the Document fingerprint, rendered HTML, and diagnostics with paths to invalid fields. A sandboxed iframe displays the preview without executing scripts from the output. Its basic styles make the structure readable. The project supplies production styling and behavior.

Try changing a node type to `unknown.type`. The inspector reports an error with the path to that field.

The layout documentation includes the inspector with ready-made examples. Use the example selector to open a catalog, an informational page, or a composite interface.

:::internal_preview {size="tall" title="Live layout inspector"}
[Open the demo](/en/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.en.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.en.js" lang="javascript" title="index.js"}
:::

Use the inspector to explore an example, prepare a test fixture, discuss an error, or provide a task to an AI tool. The project controls access permissions and publication.
