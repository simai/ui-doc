---
title: "Texto estructurado"
description: "Los títulos y párrafos se guardan como un árbol pequeño de tramos de texto y enlaces."
---

# Texto estructurado

Los títulos y párrafos se guardan como un pequeño árbol con los siguientes tipos de entrada:

- Un tramo de texto `{"type": "text", "value": "…"}`, con marcas `marks` opcionales: `strong`, `em`, `code` o `strike`.
- Un salto de línea dentro del párrafo, `{"type": "break"}`, que acepta las mismas `marks` opcionales.
- Un enlace `{"type": "link", "href": "…", "children": [...]}` que solo puede contener tramos de texto y saltos de línea.
- Un componente en línea `{"type": "component", "name": "…", "props": {…}}`, como se explica más abajo.

Este ejemplo contiene un párrafo con un enlace cuyo texto aparece en negrita:

```json
{"id": "lead", "type": "content.paragraph", "data": {"content": [
  {"type": "text", "value": "Abre "},
  {"type": "link", "href": "/catalog/",
   "children": [{"type": "text", "value": "el catálogo", "marks": ["strong"]}]}
]}}
```

El renderizador integrado genera el siguiente párrafo:

```html
<p data-sf-composition-id="lead">Abre <a href="/catalog/"><strong>el catálogo</strong></a></p>
```

- Las marcas se convierten en `<strong>`, `<em>`, `<code>` y `<s>`. Un salto de línea se convierte en `<br>`. Las marcas múltiples se anidan en el orden de la lista, con la primera por dentro. Por ejemplo, `"marks": ["strong", "code"]` produce `<code><strong>…</strong></code>`.
- El enlace se renderiza como `<a href="…">` sin clases ni atributos adicionales.
- Los títulos y párrafos sin configurar utilizan los estilos de texto predeterminados y el CSS de la página. Solo añaden clases de utilidad los parámetros `align` y `hidden`, y los modificadores de párrafo `lead` y `muted` (consulta [Tipos integrados](/es/guide/layouts/introduction/levels/#tipos-integrados)).

El Framework escapa el texto antes de mostrarlo. De este modo, el editor no tiene que aceptar HTML arbitrario.

Reglas para las direcciones de los enlaces:

- Se permiten `http`, `https`, `mailto`, `tel`, las rutas desde la raíz y las relativas (`/`, `./`, `../`), así como los anclajes `#`.
- Las demás direcciones se rechazan con el código `unsafe_url`.

Se rechazan los esquemas ejecutables y de archivos, las direcciones de tipo `//host` y las que contienen barras invertidas.

Utiliza texto estructurado para los títulos y párrafos que editen una persona, un gestor de contenidos o una IA. El HTML es la salida del renderizador.

## Componentes en línea

Desde la versión 1.10 del núcleo, el texto puede incluir componentes en línea mediante `{"type": "component", "name": "…", "props": {…}}`. Los nombres admitidos son `badge`, `kbd`, `icon` y `button`. En `props` solo se permiten los ajustes declarados para el componente:

- `badge` — `text`, `icon`, `appearance`, `scheme`, `status`, `size`, `compact`;
- `kbd`: `text` (obligatorio).
- `icon`: `icon` (obligatorio), `label`, `size` y `filled`.
- `button` — `text`, `icon`, `appearance`, `scheme`, `size`.

```json
{"type": "text", "value": "Pulsa "},
{"type": "component", "name": "kbd", "props": {"text": "Enter"}}
```

Cada componente se renderiza como el elemento correspondiente (`<sf-badge>`, `<kbd>`, `<sf-icon>` o `<sf-button>`). Sus ajustes se escapan como texto y no pueden convertirse en marcado ni en manejadores de eventos. La validación rechaza componentes con marcas, componentes dentro de enlaces, nombres fuera de la lista y ajustes no declarados o de un tipo incorrecto.

Al editar en la página, el componente ocupa una sola posición del cursor. Su interior no se edita: las flechas saltan el componente y Retroceso o Supr lo eliminan entero. Las entradas que el editor no reconoce, por ejemplo las de una fuente más reciente, se conservan intactas durante la edición. La validación del documento las notificará al guardar.

## Contenido extenso

El texto estructurado incluye tramos de texto, enlaces y componentes en línea. Para documentos extensos con listas, tablas y notas, combina [bloques de contenido](/es/guide/layouts/content-and-data/content-types/) en el [editor de páginas](/es/sets/editor/editor/).
