---
title: "Funcionamiento y lienzo"
description: "El editor modifica el Document mediante intenciones. El Framework muestra las herramientas de edición y la aplicación aplica, valida y guarda los cambios."
---

# Funcionamiento y lienzo

Esta página explica cómo funcionan el editor de páginas, su lienzo y la capa de edición.

## El editor comunica intenciones

El editor visual **no guarda una copia propia de la página ni modifica su HTML**. La página está descrita por un Document. El editor indica qué se puede seleccionar, mover, insertar o modificar y convierte cada acción en una **intención**, un evento con datos que describen la operación.

El ciclo siempre sigue estos pasos:

1. El usuario realiza una acción en el lienzo.
2. El editor emite un evento de intención.
3. La aplicación aplica la intención a su copia del Document.
4. Valida el resultado con `SF.Composition.validate()` y lo guarda con la revisión esperada.
5. Vuelve a renderizar la página.

Si el Document resulta inválido o el servidor rechaza el cambio, la página conserva su estado y el usuario recibe un mensaje que explica lo ocurrido.

El editor combina varios componentes inteligentes: la capa de edición del lienzo `<sf-editor-overlay>` ([referencia](/es/smart/editor/composition-overlay/)), el componente para arrastrar elementos `<sf-sortable>` ([referencia](/es/smart/editor/sortable/)), el editor de texto `<sf-editor-inline>` ([referencia](/es/smart/editor/inline-editor/)) y los paneles acoplados `<sf-drawer docked>` ([referencia](/es/smart/overlays/drawer/)). Su código solo se carga en la página de edición. Así, las páginas normales no descargan JavaScript adicional y el HTML publicado es idéntico con el editor abierto o cerrado.

Usa el editor cuando alguien construya una página en un gestor de contenidos, por ejemplo, para reordenar secciones, añadir bloques de la biblioteca o editar títulos y párrafos. Para páginas generadas íntegramente a partir de un Recipe y sus ajustes, sin intervención manual, puedes prescindir del editor.

## Lienzo y capa de edición

`<sf-editor-overlay for="canvas">` dibuja sobre el documento renderizado los marcos de selección y de paso del puntero, una barra de acciones sobre el bloque seleccionado y un único punto de inserción donde se encuentran los bloques situados bajo el puntero. Puedes mover un bloque con el tirador o con el teclado. Al cambiar el Document, los bloques se desplazan suavemente a su nueva posición. La capa localiza los nodos mediante `data-sf-composition-id` sin modificar el lienzo.

La aplicación proporciona a la capa el documento, las etiquetas de los nodos y las acciones disponibles. La capa comunica selecciones, acciones, inserciones y movimientos mediante los eventos `sf-editor-overlay-select`, `-apply`, `-insert` y `-move`.

La capa incluye un árbol de estructura para trabajar con el teclado. Las flechas recorren los nodos, Intro lleva a las acciones y Escape borra la selección. Coloca la capa antes del lienzo, dentro de la misma zona desplazable. Así, Tab llega primero al árbol y los marcos y la barra se desplazan junto con el contenido.

## Ejemplo

En este ejemplo, la biblioteca es una lista `sf-sortable` en modo de copia. Encima del lienzo hay un `sf-editor-overlay` y un doble clic abre el editor en línea. Cada cambio pasa primero por `SF.Composition.validate()`. Si invalida el Document, la página conserva su contenido.

:::internal_preview {size="tall" title="Ejemplo interactivo"}
[Abrir la demostración](/es/demos/guide/page-editor/)
:::

:::code {src="../../../../../examples/guide/page-editor/index.es.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/page-editor/index.es.js" lang="javascript" title="index.js"}
:::
