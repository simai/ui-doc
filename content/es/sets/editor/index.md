---
title: "Editor de páginas"
description: "El conjunto editor añade a SIMAI Framework el editor de bloques de página sf-editor."
---

# Editor de páginas

El conjunto `editor` incluye el editor de bloques `<sf-editor>`. El diseño y el texto forman un único documento. Haz clic en el texto para escribir o junto a él para seleccionar el bloque. La aplicación guarda el documento. El editor abre sin conversión los documentos de texto continuo del antiguo [editor de contenido](/es/pro/editor/editor-content/).

## Conexión

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="editor"></script>
```

## Páginas

- [Editor de páginas](/es/sets/editor/editor/): diseño y texto en el mismo documento, con edición por niveles.
- [Bloques propios](/es/sets/editor/blocks/): cómo crear un bloque para el catálogo del editor mediante una plantilla, un generador y su comprobación.

## Versión del conjunto

Datos del catálogo de versiones `@simai-studio/sets` y del manifiesto del conjunto.

- Versión: **1.6.3**, entrega `editor-bf638d73f3ea` del 28/11/2026, compilada con SIMAI Framework `ui-4f5678e8c0ed` (núcleo `>=1.43.0`).
- Componentes: `sf-editor` 1.6.3.
- Paquete npm: `@simai-studio/editor`. Declaración en la página: `data-sf-sets="editor"`.
- Licencia Pro: gratuita para pequeñas empresas y para uso no comercial. Los demás usos requieren una licencia comercial de SIMAI.
