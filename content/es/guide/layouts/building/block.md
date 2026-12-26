---
title: "Bloques"
description: "Un bloque es una composición reutilizable en torno a un tema que el proyecto guarda como plantilla de Recipe."
---

# Bloques

Un **bloque** es una composición en torno a un tema concreto: una portada, una lista de ventajas, un listado de productos o un catálogo con filtros. El proyecto lo guarda y reutiliza como **plantilla de Recipe** (consulta el [glosario de Recipe](/es/guide/layouts/building/recipe-templates-and-variants/#glosario-de-recipe)). Los parámetros cubren lo que cambia de una página a otra y los puntos de inserción permiten añadir contenido propio.

Reglas:

- Un bloque no es un tipo del Framework ni un nivel adicional del diseño. No tiene esquema ni manifiesto propios.
- Se compone de nodos normales: `layout.section`, `layout.columns`, nodos de texto, componentes y componentes inteligentes.
- Guarda una [referencia a la fuente de datos](/es/guide/layouts/content-and-data/data-sources/#vinculaciones-a-una-fuente), sin incorporar los datos.
- El Document final contiene únicamente los nodos del bloque. El bloque no aparece como tal.

Por ejemplo, un proyecto puede montar un catálogo con una sección, columnas para filtros y tarjetas, y una referencia al conjunto de productos. Después guarda esa composición como plantilla de Recipe y la utiliza en las páginas que la necesitan. Si una parte reutilizable necesita su propio contrato de datos y renderizado, define un [tipo de nodo propio](/es/guide/layouts/reference/custom-type/).

Crea un bloque cuando una sección contenga un flujo independiente, tenga datos propios o se repita en varias páginas. Si solo necesitas un marco y espaciado, basta con una sección.

Puedes mantener el mismo ejemplo como HTML normal del proyecto con componentes y utilidades. Consulta [Catálogo de productos](/es/guide/layouts/examples/catalog/) para ver una estructura funcional formada por una sección y columnas.
