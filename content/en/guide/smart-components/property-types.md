---
title: "Property type gallery"
description: "Compare every property type and variant in SF.fieldRenderers side by side in view and edit modes."
---

# Property type gallery

Record cards, tables, Larena site settings, and forms in other products use the same [field renderers](/en/guide/smart-components/field-renderers/) to display properties. The gallery shows how each type and variant looks when you read a value and when you edit it. It builds the list from `SF.fieldRenderers.registry`, so types added in a release appear automatically.

## All types

Turn on **Read-only** to see how a field looks when editing is disabled. Edits reach the host page through `setFieldValue`. The line below the table shows what the host received.

:::example {id="guide/property-types/gallery" label="All types"}
:::

## How to read the gallery

- **Type** shows the name and the `propertyType` code, followed by a period and the `variant` when present.
- **View** uses `renderViewField` to display the value as it appears on a record card. A dash marks an empty value.
- **Edit** uses `renderEditField` at size `1/2` to display the field’s control. Record pickers (`user`, `record`, and `relation`) receive a short list from the host. The `lookup` type gets its choices from `options`.
- The gallery displays existing files. To enable uploads, the host supplies `startFieldUpload` and `getFieldUploads`.

For the values each type accepts and returns, see [Values by type](/en/guide/smart-components/field-renderers/#values-by-type) and [Host and changes](/en/guide/smart-components/field-renderers/#host-and-changes).
