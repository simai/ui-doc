---
title: "Página"
description: "`layout.page` es el tipo raíz de un documento de interfaz."
---

# Página

`layout.page` es el tipo raíz de un documento de interfaz. Un documento tiene exactamente una raíz. Utiliza una página para una pantalla completa o para contenido independiente que se publique en su propia URL. Para insertar una parte dentro de una página existente, utiliza una sección o un [bloque](/es/guide/layouts/building/block/).

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "root": {
    "id": "page",
    "type": "layout.page",
    "slots": {"default": []}
  }
}
```

El valor `ui-layout` en `profile` indica que el documento describe una interfaz. El array `default` conserva los elementos en el orden en que se muestran. La página integrada genera `<main>`. Si la página del proyecto ya contiene un `<main>`, utiliza una sección como raíz del documento.

La página integrada solo tiene el slot `default`. Si una plantilla de Recipe declara puntos de inserción como `header` y `main`, al construirla se convierten en hijos normales de `default` en el orden correspondiente.
