---
title: "Catálogo de productos"
description: "El catálogo combina tipos integrados con una referencia externa a los datos, sin definir un tipo específico para catálogos."
---

# Catálogo de productos

Este ejemplo combina tipos integrados con una referencia externa a los datos **sin definir un tipo específico para catálogos**:

- Una sección con un título y un párrafo introductorio.
- Dos columnas: la primera para los filtros y la segunda para las tarjetas.
- Una vinculación de la sección con el conjunto `products`, del propietario `project/catalog`, en la revisión `42`.

La demostración presenta la referencia a los datos y la estructura del catálogo sin realizar peticiones de red. El proyecto obtiene los productos y comprueba los permisos. Si guarda el catálogo como un [bloque](/es/guide/layouts/building/block/), es decir, como una plantilla de Recipe, el documento conservará la misma referencia externa.

El ejemplo sirve para integrar un gestor de contenidos o una aplicación: permite definir la estructura de la interfaz independientemente de cómo se obtienen los productos.

## Ejemplo en el navegador

Selecciona «Catálogo». La primera columna representa los filtros y la segunda las tarjetas. La demostración muestra la referencia a los datos y la estructura de las columnas sin cargar productos externos. Compara el campo `bindings` del documento con el del informe.

:::internal_preview {size="tall" title="Ejemplo interactivo"}
[Abrir la demostración](/es/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.es.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.es.js" lang="javascript" title="index.js"}
:::
