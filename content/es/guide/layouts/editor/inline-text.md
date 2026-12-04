---
title: "Editar texto en la página"
description: "Los títulos y párrafos se editan directamente en la página."
---

# Editar texto en la página

Puedes editar títulos y párrafos directamente en la página. El editor en línea utiliza el mismo modelo de [texto estructurado sin HTML](/es/guide/layouts/content-and-data/structured-text/) y **devuelve el contenido como un array `content`** listo para guardar en el nodo.

```js
await customElements.whenDefined('sf-editor-inline');
canvas.addEventListener('dblclick', (event) => {
  const element = event.target.closest('[data-sf-composition-id]');
  const node = findNode(element.dataset.sfCompositionId); // modelo de la aplicación
  SF.Composition.startInlineEdit(element, {content: node.data.content, nodeId: node.id, label: 'Párrafo'});
});
document.addEventListener('sf-editor-inline-change', (event) => {
  saveProperty(event.detail.id, 'content', event.detail.content);
});
```

Para conectar el editor:

- Incluye `<sf-editor-inline>` en la página de edición. Loader detecta la etiqueta y carga el código necesario.
- Antes de que se cargue, `startInlineEdit` lanza el error `inline_editor_not_loaded`.

El editor admite las siguientes operaciones:

- Ctrl/Cmd+B, I y E aplican negrita, cursiva y código, respectivamente. Ctrl/Cmd+K inserta un enlace y valida su dirección.
- Los [componentes en línea](/es/guide/layouts/content-and-data/structured-text/#componentes-en-línea) (`badge`, `kbd`, `icon` y `button`) ocupan una sola posición del cursor. Las flechas los recorren de un salto, Retroceso y Supr los eliminan enteros y se conservan al copiar y pegar.
- Las entradas que el editor no reconoce se devuelven intactas.
- El editor mantiene su propio historial para deshacer cambios.
- Intro o la pérdida de foco guardan el cambio. Escape cancela la edición y recupera el marcado original.
- Al pegar desde Word o desde una página web, solo se conservan el formato permitido y los enlaces seguros.

Tanto al guardar como al cancelar, el lienzo vuelve al HTML renderizado por la aplicación.
