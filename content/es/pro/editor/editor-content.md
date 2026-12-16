---
title: "Editor de contenido"
description: "Cómo sustituir sf-editor-content, del paquete pro, por el editor de bloques unificado sf-editor, del conjunto editor."
---

# Editor de contenido

`<sf-editor-content>` era el editor de páginas del paquete `pro` de SIMAI. Trataba el contenido de cada página como un único flujo de texto. Desde la decisión del 3 de noviembre de 2026, su sucesor es el [editor de páginas](/es/sets/editor/editor/) `<sf-editor>`, del [conjunto editor](/es/sets/editor/). Este editor de bloques permite editar tanto la disposición de la página como el texto. Puede abrir directamente los documentos del editor anterior (Composition Document con el perfil `structured-content`). Para migrar, basta con cambiar la etiqueta:

```html
<sf-editor id="page"></sf-editor>
<script>
  page.document = doc; // Se reutiliza el mismo documento structured-content.
  page.addEventListener('change', (event) => save(event.detail.document));
</script>
```

Como antes, el componente emite un evento `change` con el documento actualizado después de cada cambio. La aplicación se encarga de guardarlo.

Los proyectos con una versión fijada pueden seguir usando `<sf-editor-content>` en el paquete `pro` hasta el 1 de marzo de 2027 (consulta [Pro](/es/pro/)). Este sitio no carga el paquete `pro`, por lo que aquí no hay una demostración interactiva.

## Véase también

- [Editor de páginas](/es/sets/editor/editor/) incluye un ejemplo de `<sf-editor>` y su referencia.
- [Bloques personalizados](/es/sets/editor/blocks/) explica cómo incorporar bloques de la aplicación al catálogo del editor.
