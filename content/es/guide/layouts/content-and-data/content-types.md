---
title: "Bloques de contenido"
description: "Una página de artículo utiliza el perfil structured-content. Conoce los tipos de bloque, cómo se renderizan y dónde se inserta la página en el diseño."
---

# Bloques de contenido

El texto de una página, ya sea un artículo, un procedimiento o una noticia, se guarda en el mismo tipo de documento que un diseño, con el perfil `structured-content`. Ambos comparten el esquema Document v1, los identificadores, la validación, la forma canónica y el cálculo de la huella. Los nuevos tipos de bloque se incorporaron al registro del Framework en su versión 1.0.0. El contrato de Recipe y su huella siguen siendo los mismos.

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "guide",
  "profile": "structured-content",
  "root": {
    "id": "root",
    "type": "content.document",
    "data": {"title": "Primeros pasos"},
    "slots": {"default": [
      {"id": "a", "type": "content.alert", "props": {"status": "warning"},
       "data": {"title": [{"type": "text", "value": "Antes de empezar"}]},
       "slots": {"default": [{"id": "a1", "type": "content.paragraph",
         "data": {"content": [{"type": "text", "value": "Guarda tu trabajo."}]}}]}}
    ]}
  }
}
```

Cada bloque es una llamada. En `data` se guarda el contenido y en `props` los parámetros. Un parámetro solo se escribe cuando difiere de su valor predeterminado. Si el componente de SIMAI Framework ya da nombre al parámetro, el bloque utiliza ese nombre. En los demás casos utiliza el de Docara.

Puedes crear estas páginas en el [editor de páginas](/es/sets/editor/editor/).

## Tipos de bloque

| Tipo | Contenido (`data`) | Parámetros (`props`) | Slots | Renderizado |
|:---|:---|:---|:---|:---|
| `content.document` | `title` | | `default` | `article` con el título en un `h1` |
| `content.paragraph`, `content.heading` | `content` (texto) y, en los títulos, `level` (1–6) | | | `p`, `h1`–`h6` |
| `content.list` | | `ordered`, `start` | `items`: `content.list-item` | `ul` / `ol` |
| `content.list-item` | `content` (texto) | | `default`: bloques anidados | `li` |
| `content.quote` | | | `default` | `blockquote` |
| `content.code` | `code` | `lang`, `title`, `numbers` | | Componente `highlight` |
| `content.divider` | | | | Componente [separador](/es/components/content/content-divider/) |
| `content.table` | `rows` (celdas de texto), `caption` | `header` (row, column, both, none), `align` (start, center, end, por columna), `widths` (peso relativo de cada columna, para salidas de página) | | Utilidad `table-frame` |
| `content.figure` | `src`, `alt`, `width`, `height`, `caption` | `ratio` (auto, 1/1, 4/3, 3/2, 16/9, 21/9, 3/4), `fit` (cover, contain) | | Componente [figura](/es/components/content/figure/) |
| `content.file` | `href`, `label`, `mime`, `size` (bytes), `value` (clave de almacenamiento) | | | Fila [`sf-file-download`](/es/smart/actions/download-file/) con icono según el tipo, nombre y tamaño; sin URL ni nombre, no se muestra nada |
| `content.alert` | `title` (texto) | `status` (neutral, info, success, warning, error), `appearance` (default, outlined, flat) | `default` | Clases `sf-alert` |
| `content.details` | `summary` (texto) | `open`, `layout` (surface, lines) | `default` | `details` que se despliega sin scripts |
| `content.tabs` | `label` | | `tabs`: `content.tab` | Componente `tabs` |
| `content.tab` | `label` | | `default` | Panel de pestaña |
| `content.steps` | | `current`, `layout` (timeline, list) | `steps`: `content.step` | Componente [pasos de un procedimiento](/es/components/content/procedure/) |
| `content.step` | `title` (texto) | | `default` | Paso de un procedimiento |
| `content.grid` | | `columns` (1–4), `gap` (0–4) | `default` | Utilidades `grid`, con una sola columna en móviles; un bloque que no dibuja nada no recibe celda |
| `content.card` | `title` (texto), `action_icon`, `action_label`, `action_href`. La cabecera contiene un título y un botón de icono al final. El botón solo se muestra si se definen los tres campos de la acción | `variant` (default, plain) | `default` | Componente [tarjeta](/es/components/content/card/) |
| `content.media` | `src`, `alt`, `width`, `height` | `side` (left, right), `ratio` | `default` | Utilidades `grid` y componente `figure` |
| `content.html` | `markup` | | | Subconjunto html@1 |
| `content.diagram` | `source` | `engine` (mermaid), `title` | | Renderizador registrado por el anfitrión |
| `content.math` | `source` (TeX) | `label` | | Renderizador registrado por el anfitrión |
| `content.outlet` | | | | Punto donde el diseño renderiza la página |

Los campos de texto (`content`, `title`, `summary`, `caption` y las celdas de tabla) utilizan [texto estructurado](/es/guide/layouts/content-and-data/structured-text/). Cada enlace y cada dirección de imagen deben cumplir la política de URL del documento. Una URL rechazada produce `unsafe_url`.

Un bloque sin datos no muestra nada. Un archivo sin URL ni nombre no se
dibuja en la página, igual que un párrafo vacío: no ocupa espacio, no se
convierte en celda de la cuadrícula y no desplaza los márgenes de sus vecinos.
La dirección de almacenamiento (`media:<id>`) nunca se muestra en lugar del
nombre. En el editor, ese archivo sigue siendo una fila con icono y nombre
vacío, para que se vea qué falta rellenar. Las cuadrículas (`content.grid` y
`layout.grid`) no asignan celda a un bloque que no dibuja nada.

## Reglas adicionales al esquema del tipo

- `content.list-item`, `content.tab` y `content.step` solo pueden aparecer dentro del padre correspondiente. En otro lugar producen `content_parent_invalid`.
- Un diseño admite como máximo un `content.outlet` (`outlet_duplicate`). Este tipo solo se permite en diseños.
- `content.html` permite incorporar marcado existente de forma explícita. Al renderizarlo se aplica la política html@1, compartida con `sf-input-rich`. Admite `p h2 h3 h4 strong em a[href] ul ol li blockquote br` y, como único atributo, un `href` seguro. La clave es `markup`. La clave `html` está prohibida en todo el documento. El convertidor solo crea este bloque si el autor lo pide expresamente.

## Pruebas de conformidad del renderizador

El renderizador del Framework (`SF.Composition.validate` y `SF.Composition.render`) es la implementación de referencia. Para comprobar un renderizador en otro lenguaje, por ejemplo en el servidor, utiliza el paquete `contracts/conformance/structured-content/` de `simai/ui-source`. Cada caso contiene el documento de entrada, el HTML y los diagnósticos esperados, junto con la regla para comparar el HTML. Los renderizadores que superan el paquete producen la misma página.

## Diagramas y fórmulas

El Framework no incluye motores para diagramas o fórmulas. Por eso `content.diagram` y `content.math` son tipos registrables: el anfitrión proporciona sus renderizadores y carga los archivos necesarios. En la lista `assets` del resultado aparecerán `composition/diagram` y `composition/math`.

```js
const registry = SF.Composition.extendRegistry([], {
  'content.diagram': ({ node }) => drawDiagram(node.data.source, node.props),
  'content.math': ({ node }) => typeset(node.data.source, node.props),
});
const { html } = await SF.Composition.render(document, { registry });
```

Si falta el renderizador, `render` devuelve `renderer_unavailable` y deja vacío el lugar del bloque.

## Insertar una página en un diseño

`layout.region` representa una región con bloques propios del diseño. Una página externa se inserta en `content.outlet`. De este modo, un mismo diseño sirve para varias páginas y quien redacta una página no tiene que modificarlo.

```js
const { html } = await SF.Composition.render(layout, { content: pageDocument });
```

El documento que se inserta debe usar el perfil `structured-content`. En caso contrario se obtiene `outlet_content_invalid`. Se valida y renderiza con el mismo registro, sus diagnósticos aparecen bajo `$.content` y sus archivos se añaden a los del diseño. Si la página es inválida, el punto de inserción queda vacío.

## Parámetros en el editor

Cada tipo con parámetros dispone de un manifiesto del editor. Define un campo por parámetro con `key`, `choices`, `default` y una condición de visibilidad. Cada campo usa uno de los tipos publicados: selección, entero, texto o interruptor. Con esta información el editor de contenido genera el formulario del bloque.

En `content.table`, la alineación `align` y los anchos `widths` se definen por
columna: en el manifiesto son campos con `each: "column"`, y el editor los
modifica directamente en la tabla. Un único valor en lugar de una lista
(`"align": "center"`, `"widths": 40`) se lee como ese valor para cada columna,
y la validación no reescribe el documento. Los campos de dirección de imagen y
de archivo están marcados con `property.format: "media"`: el editor puede
ofrecer ahí una carga de archivo, y una dirección normal sigue siendo válida.
Más información en la sección
[Manifiesto del editor](/es/sets/editor/blocks/#manifiesto-del-editor).
