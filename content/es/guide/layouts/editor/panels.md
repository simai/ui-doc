---
title: "Paneles y campos de propiedades"
description: "Mantén la biblioteca de bloques y las propiedades del nodo seleccionado en paneles que dejan el lienzo a la vista."
---

# Paneles y campos de propiedades

Esta página explica cómo acoplar los paneles laterales del editor y cómo utilizar los campos de propiedades del nodo seleccionado.

## Paneles laterales

Para mantener a la vista la biblioteca de bloques y las propiedades del nodo seleccionado, utiliza el modo `docked` de `<sf-drawer>`. El panel se integra en la página sin oscurecer el fondo ni retener el foco. El contenedor con el atributo `data-sf-drawer-dock-host` reserva a cada lado un espacio igual al ancho de los paneles abiertos.

```html
<div class="editor-page" data-sf-drawer-dock-host>
  <sf-editor-overlay for="canvas" accepts="blocks"></sf-editor-overlay>
  <div id="canvas"></div>
</div>
<sf-drawer id="blocks" docked open placement="inline-start" title="Bloques">
  <sf-sortable group="blocks" mode="copy" label="Biblioteca de bloques">…</sf-sortable>
</sf-drawer>
<sf-drawer id="properties" docked open placement="inline-end" title="Propiedades">…</sf-drawer>
```

Comportamiento de los paneles:

- Los paneles izquierdo y derecho pueden abrirse a la vez. El espacio reservado se calcula por separado para cada lado.
- En pantallas estrechas, la página conserva su ancho y el panel se superpone.
- Si el editor en línea o una operación de arrastre ya han procesado Escape, el panel permanece abierto.
- La variable `--sf-drawer-dock-block-start` establece la altura que ocupa la cabecera del editor por encima de los paneles.

Los paneles acoplados son apropiados cuando se alterna a menudo entre el lienzo y la configuración. Para confirmaciones breves o ajustes tras los que se vuelve a la página, utiliza `<sf-modal>` o un Drawer modal. Consulta [Panel lateral](/es/smart/overlays/drawer/).

## Campos de propiedades del nodo

Cada tipo puede publicar un **manifiesto del editor** (`simai.composition.editor-manifest`) que permite generar el panel de propiedades. Describe los campos editables, el destino de cada uno (`props`, `data` o `presentation`), su tipo, límites, opciones, valor predeterminado y claves de las etiquetas.

Los tipos de campo admitidos son `choice` (selección de una lista), `integer` (entero), `text` (cadena) y `toggle` (interruptor). Por ejemplo, una sección ofrece los preajustes `surface` y `contrast`, una distribución en columnas acepta entre 1 y 12 columnas, y un título admite niveles del 1 al 6.

El manifiesto del editor no modifica el Recipe ni el Document. Las indicaciones sobre permisos solo identifican entradas en el registro del producto. El Framework no concede ni deniega acceso a partir de ellas. El producto gestiona las traducciones, los permisos, los borradores, el guardado y la publicación. Para ofrecer campos sin JavaScript, utiliza el renderizado de servidor `renderFieldFallback` y procesa los envíos con `parseFieldSubmission`.
