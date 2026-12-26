---
title: "Textos de un componente"
description: "Consulta el idioma de un nodo con SF.pageLanguage y obtén una etiqueta de tu componente en ese idioma con SF.pageText."
---

# Textos de un componente

Las etiquetas, mensajes y componentes de tu proyecto deben usar el mismo idioma que los componentes de SIMAI Framework que los rodean. `SF.pageLanguage(node)` devuelve el idioma del nodo. `SF.pageText` busca la traducción en el diccionario del componente y tiene en cuenta las entradas que la página haya registrado con `SF.language.register`.

## Uso

```js
const WORDS = {es: {empty: 'Todavía no hay elementos'}, en: {empty: 'Nothing yet'}};

// Para un nodo dentro de un bloque con lang="es":
SF.pageLanguage(node);                          // 'es'
SF.pageText(WORDS, 'empty', node);              // 'Todavía no hay elementos'
SF.pageText(WORDS, 'empty', node, 'shop-cart'); // Incluye las traducciones registradas para shop-cart.
```

| Función | Valor devuelto |
|:---|:---|
| `SF.pageLanguage(node)` | El idioma del nodo sin región (por ejemplo, `es` o `pt`). Primero consulta el atributo `[lang]` más cercano por debajo de `<html>`. Después prueba, por orden, el idioma seleccionado con `SF.language.use()`, el de `<html lang>` y finalmente `en`. |
| `SF.pageText(dictionary, key, node, component)` | La traducción de `key` en el idioma del nodo. Primero busca en las traducciones registradas para `component` (por defecto, el nombre de la etiqueta del nodo) y después en `dictionary`. Si no encuentra la clave, repite la búsqueda con el idioma sin región y luego con el inglés. |

## Disponibilidad

Ambas funciones forman parte del núcleo y están disponibles en cuanto termina de ejecutarse `core.js`.

## Ejemplo

Dos bloques con distintos atributos `lang` consultan la misma clave en un único diccionario. Al pulsar el botón, `SF.language.register` sustituye la traducción de uno de los idiomas y el bloque correspondiente muestra el nuevo texto.

:::example {id="guide/functions/page-text" label="Textos de un componente" preview=sandbox log_console=true}
:::

## Casos especiales

- Si la clave no tiene traducción en ninguno de los idiomas consultados, se devuelve la propia clave.
- La búsqueda de `lang` atraviesa el árbol de sombra. Un nodo dentro de un componente inteligente hereda el idioma del bloque que contiene el componente.

## Véase también

- [Idioma de la página](/es/guide/functions/text/language/) — selecciona un idioma y registra traducciones.
- [Idioma de la interfaz](/es/guide/size-and-type/language/) — orden de búsqueda de las traducciones.
