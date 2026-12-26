---
title: "Mover e insertar bloques"
description: "Mueve nodos en el lienzo e inserta bloques desde la biblioteca con el ratón, la pantalla táctil o el teclado."
---

# Mover e insertar bloques

**Mover.** Arrastra el nodo por el tirador de la barra de acciones, identificado por el icono `drag_indicator`. Si no hay tirador, utiliza la etiqueta del marco seleccionado. Desde el árbol, pulsa la barra espaciadora para tomar el nodo, las flechas para elegir el destino, Intro para soltarlo y Escape para cancelar. La capa de edición emite `sf-editor-overlay-move` con el nuevo padre, el slot y la posición.

**La biblioteca de bloques** utiliza `<sf-sortable mode="copy">`. La tarjeta se queda en la biblioteca y el lienzo recibe un evento de inserción con la tarjeta original en `item`. La aplicación decide si inserta un nodo o un bloque del proyecto (una plantilla de Recipe). La capa de edición acepta estas tarjetas en sus puntos de inserción cuando se configura con `accepts="blocks"`.

El siguiente ejemplo muestra cómo recibe la aplicación las operaciones de movimiento e inserción:

```js
overlay.addEventListener('sf-editor-overlay-move', (event) => {
  const {node_id, parent_id, slot, index} = event.detail;
  applyAndSave({type: 'move', node_id, parent_id, slot, index});
});
overlay.addEventListener('sf-editor-overlay-insert', (event) => {
  const {parent_id, slot, index, item} = event.detail; // item — tarjeta de la biblioteca
  applyAndSave({type: 'insert', parent_id, slot, index, block: item});
});
overlay.setDropFilter({filter: (place) => place.slot !== 'header'});
```

`applyAndSave` pertenece a la aplicación. `setDropFilter` oculta los destinos que la aplicación rechazaría, como la cabecera de una plantilla compartida. Para aceptar el resultado, se valida el Document y se guarda con la revisión esperada.
