---
title: "Qué es un diseño"
description: "Un diseño describe la estructura de una página independientemente de su marcado HTML."
---

# Qué es un diseño

Un diseño describe la estructura de una página independientemente de su marcado HTML. Proporciona una única descripción que se puede validar y que el servidor, el navegador, el editor y la IA interpretan del mismo modo.

## Definición

Un **diseño** describe en JSON las partes de una página, cómo se anidan y en qué orden aparecen. El diseño terminado es un documento con el formato `simai.composition.document` y el campo `"schema_version": 1`. También se admite la etiqueta antigua `simai.composition.document.v1`, por ejemplo en los documentos construidos a partir del formato anterior de Recipe (consulta [Nombres y versiones](/es/guide/standards/map/)). El diseño guarda los tipos de los elementos, sus ajustes y su contenido. El Framework valida el documento y lo convierte en HTML seguro.

El principio es que **una misma descripción genera la misma página en todos los entornos**. El servidor, el navegador, el editor, el generador de documentación y la IA utilizan el mismo documento y las mismas reglas. En Node.js, en el navegador y en la validación con PHP, el mismo documento produce la misma forma normalizada y la misma huella SHA-256. Así se puede almacenar el resultado en caché, compararlo y reproducirlo.

## Qué problemas resuelve

- **Separar estructura y marcado.** La fuente de la página describe su estructura. El HTML se genera al final.
- **Construir páginas en un gestor de contenidos.** El editor permite reordenar secciones y modificar el texto sin manipular cadenas de HTML.
- **Ofrecer varias versiones de una página.** Un ajuste puede elegir entre una cabecera compacta y otra ampliada. El constructor solo expande la rama seleccionada.
- **Validar antes de mostrar.** Se detectan tipos desconocidos, slots incorrectos, enlaces peligrosos y límites superados antes de que el visitante reciba la página.
- **Generar y comprobar mediante IA.** Cada campo aparece en el esquema. No se pueden añadir campos improvisados.

## Ejemplo de un catálogo

Un catálogo puede describirse como una página con una sección que contiene un título, un párrafo introductorio y columnas para los filtros y los productos. El JSON indica qué mostrar, el Framework lo valida y renderiza, y el proyecto obtiene los productos y decide a cuáles puede acceder el visitante.

:::internal_preview {size="tall" title="Catálogo a partir de un diseño JSON"}
[Abrir la demostración](/es/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/assets/catalog.es.json" lang="json" title="Documento del catálogo"}
:::

## Qué queda fuera del diseño

El diseño indica **qué mostrar**. No contiene:

- HTML, JavaScript, PHP, SQL, consultas ni expresiones.
- Clases CSS arbitrarias. Solo se aceptan las variantes de presentación registradas.
- Secretos como contraseñas, tokens, cookies o cabeceras de autorización.
- Decisiones sobre permisos de acceso ni reglas de negocio.

La validación rechaza claves como `html`, `script`, `class`, `query`, `sql`, `token` y `password` en cualquier parte del documento con el código `executable_or_secret_field_forbidden`.

## Cuándo se puede prescindir de un diseño

Una página fija puede escribirse a mano en HTML con [utilidades de distribución](/es/guide/utilities/what-is/) y [componentes](/es/guide/components/what-is/). Un diseño resulta útil cuando es necesario guardar la estructura por separado, intercambiarla entre sistemas, construirla en función de ajustes o editarla visualmente o con IA.

## Qué significa «diseño» en el Framework

En [Distribución](/es/guide/utilities/layout/), las utilidades como `grid` y `flex` controlan la posición de los elementos mediante CSS. En esta sección, «diseño» significa documento de composición. El diseño describe el árbol de la página y las utilidades de distribución dan forma al HTML resultante.

## Véase también

- [Recipe, Document y HTML](/es/guide/layouts/introduction/recipe-document-html/): las tres representaciones de la página.
- [Distribución](/es/guide/utilities/layout/): utilidades para colocar los elementos.
- [Qué es un componente](/es/guide/components/what-is/): introducción a los componentes.
