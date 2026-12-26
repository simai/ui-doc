---
title: "Slots y orden"
description: "Los slots determinan dónde se pueden colocar nodos hijos y en qué orden se muestran."
---

# Slots y orden

Los slots determinan dónde se pueden colocar nodos hijos y en qué orden se muestran. Este capítulo explica sus reglas y las regiones de la página.

## Qué es un slot

Un **slot** es una posición con nombre en la que un nodo admite hijos. Los slots se declaran en el manifiesto del tipo. Al escribir un documento, hay que usar los nombres declarados, sin deducirlos del aspecto del HTML.

El siguiente ejemplo muestra dos columnas con un párrafo en cada una:

```json
{
  "id": "grid",
  "type": "layout.columns",
  "props": {"columns": 2},
  "slots": {"columns": [
    {"id": "left", "type": "content.paragraph",
     "data": {"content": [{"type": "text", "value": "Filtros"}]}},
    {"id": "right", "type": "content.paragraph",
     "data": {"content": [{"type": "text", "value": "Productos"}]}}
  ]}
}
```

Para un contenedor sencillo suele bastar `default`. El tipo `layout.columns` utiliza el slot `columns`. Cada hijo directo constituye una columna. Para agrupar varios nodos en una sola columna, utiliza `layout.section` (consulta [Salida de los renderizadores integrados](/es/guide/layouts/introduction/levels/#tipos-integrados)).

## Orden

**El orden de los elementos es el orden del array del slot.** No existe un campo de ordenación separado. Ese mismo orden determina el DOM, la lectura y la navegación con teclado.

## Reglas de los slots

El manifiesto describe cada slot con:

- `min` y `max`: número de hijos permitido.
- `types`: tipos admitidos. Por ejemplo, `layout.regions` solo admite `layout.region`.
- `categories`: categorías permitidas, `layout`, `content`, `component` y `smart`.

Los tipos `leaf` (hoja) no tienen slots. Un título o un párrafo no contienen nodos anidados. Los tipos `composite` (compuestos) declaran sus slots.

Cada infracción tiene un código específico:

| Código | Motivo |
|:---|:---|
| `slot_unknown` | El manifiesto no declara ese slot |
| `slot_cardinality` | Número incorrecto de hijos |
| `slot_required` | Falta un slot obligatorio |
| `slot_child_type_forbidden` | Tipo de hijo no permitido |
| `slot_child_category_forbidden` | Categoría de hijo no permitida |
| `leaf_slots_forbidden` | Un nodo hoja contiene slots |

## Regiones de la página

Utiliza `layout.regions` y `layout.region` cuando la página tenga zonas permanentes, como la cabecera, el contenido principal, una barra lateral o el pie.

```json
{
  "id": "shell",
  "type": "layout.regions",
  "slots": {"regions": [
    {"id": "top", "type": "layout.region",
     "props": {"name": "header", "landmark": "banner", "sticky": true}, "slots": {"default": []}},
    {"id": "body", "type": "layout.region",
     "props": {"name": "main", "landmark": "main", "placement": "center"}, "slots": {"default": []}},
    {"id": "side", "type": "layout.region",
     "props": {"name": "aside", "landmark": "complementary", "placement": "end", "label": "Contenido relacionado"},
     "slots": {"default": []}},
    {"id": "bottom", "type": "layout.region",
     "props": {"name": "footer", "landmark": "contentinfo"}, "slots": {"default": []}}
  ]}
}
```

Al definir regiones, ten en cuenta lo siguiente:

- **El autor elige el nombre.** `header`, `main` y `aside` son nombres comunes que no pertenecen a un vocabulario obligatorio. **`landmark` determina la semántica**: `banner` genera `<header>`, `navigation` genera `<nav>`, `main` genera `<main>`, `complementary` genera `<aside>`, `contentinfo` genera `<footer>`, `region` genera `<section>` y `none` genera `<div>`.
- **`placement` controla la posición.** `start`, `center` y `end` se colocan en paralelo si el contenedor es lo bastante ancho. `block` ocupa una fila completa. Las posiciones son lógicas y se invierten cuando se escribe de derecha a izquierda.
- **La región puede restringir su contenido.** `accepts` limita las categorías y `min_items` y `max_items` el número de elementos.
- **La accesibilidad también se comprueba.** El documento admite como máximo una región principal. Los puntos de referencia repetidos de un mismo tipo deben llevar etiquetas distintas. `banner`, `main` y `contentinfo` solo pueden aparecer fuera de `layout.page` y de otros puntos de referencia. Una región con `landmark: "region"` requiere `label`.

`SF.Composition.describeRegions()` devuelve la huella del subárbol de cada región. El producto puede reconstruir solo las partes que dependan de una región modificada.

## Véase también

- [Tipos integrados](/es/guide/layouts/introduction/levels/#tipos-integrados): tipos y slots disponibles.
- [Reglas de inserción](/es/guide/layouts/building/recipe-templates-and-variants/#reglas-de-inserción): cómo insertar contenido en una plantilla.
- [Dónde encontrar la especificación](/es/guide/layouts/reference/specification/): paquete Composition Regions.
