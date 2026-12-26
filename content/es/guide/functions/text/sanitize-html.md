---
title: "HTML externo"
description: "Usa SF.sanitizeHtml y SF.safeHref para mostrar mensajes y respuestas del servidor o de un asistente sin scripts, manejadores de eventos ni enlaces peligrosos."
---

# HTML externo

Antes de insertar HTML recibido de una fuente externa, como un mensaje de un usuario o una respuesta de un servidor o asistente, pásalo por `SF.sanitizeHtml`. La función conserva párrafos, listas, énfasis, código, tablas y enlaces seguros. Elimina scripts, manejadores de eventos, estilos y elementos que podrían cargar o ejecutar código externo. Usa `SF.safeHref` para comprobar por separado si se puede conservar un enlace.

## Uso

```js
element.replaceChildren(SF.sanitizeHtml(html));        // Inserta un DocumentFragment.
SF.sanitizeHtml(html, {elements: ['p', 'br', 'a']});   // Restringe los elementos permitidos.
SF.sanitizeHtml(html, {codeLanguage: true});           // Conserva language-* en <code>.
SF.safeHref('https://example.com/a');                  // Devuelve la dirección o null.
```

| Parámetro | Descripción |
|:---|:---|
| `html` | Cadena HTML. Una cadena vacía o un valor de otro tipo produce un fragmento vacío. |
| `elements` | Lista más restrictiva de elementos permitidos. No puede habilitar un elemento prohibido. |
| `codeLanguage` | Con `true`, conserva una clase `language-*` en `<code>` para el resaltado de sintaxis. Está desactivado por defecto. |
| `document` | Documento en el que se crea el fragmento. Por defecto se usa el de la página. |

`SF.sanitizeHtml` devuelve un `DocumentFragment` que puedes insertar con `append` o `replaceChildren`. `SF.safeHref(url)` devuelve la dirección si usa `http:`, `https:`, `mailto:` o una ruta desde la raíz del sitio, como `/docs/a`. En los demás casos devuelve `null`.

## Qué se conserva

- **Elementos permitidos.** Se conservan `p br strong em code pre ul ol li blockquote a table thead tbody tr th td h2 h3 h4 del`.
- **Elementos eliminados con su contenido.** Se descartan `script`, `style`, `iframe`, `svg`, `img`, `video`, `form`, `input`, `button` y otros elementos cuyo contenido no está destinado a leerse como texto.
- **Elementos sin envoltura.** En otros casos, como `div`, `span`, `h1` y `b`, se quitan las etiquetas y se conservan el texto y los nodos hijos.
- **Atributos.** Se conservan los destinos `href` que acepta `SF.safeHref` y los atributos `colspan`, `rowspan` y `scope` de las celdas. Cada enlace conservado se abre en otra pestaña con `rel="noopener noreferrer nofollow"`.

## Disponibilidad

Ambas funciones forman parte del núcleo y están disponibles en cuanto termina de ejecutarse `core.js`.

## Ejemplo

El campo contiene HTML con un script, un manejador de eventos, una imagen y un enlace con el esquema `javascript:`. Pulsa el botón para limpiar el HTML y mostrar el resultado debajo del campo y en la consola.

:::example {id="guide/functions/sanitize-html" label="HTML externo" preview=sandbox log_console=true}
:::

## Casos especiales

- La cadena se analiza dentro de un elemento `<template>`. Durante la limpieza no se ejecutan scripts ni manejadores ni se cargan recursos.
- Si `SF.safeHref` descarta el destino de un enlace, se conserva su texto. Se rechazan las rutas de tipo `//host` o `/\host` porque apuntan a otro sitio.
- La limpieza se aplica al contenido recibido de fuentes externas. El marcado propio del sitio puede insertarse directamente.

## Véase también

- [Incluir parte de una página por URL](/es/smart/content/include/) — inserta marcado propio del sitio.
- [Crear un elemento](/es/guide/functions/loading/create/) — define su contenido desde JavaScript.
