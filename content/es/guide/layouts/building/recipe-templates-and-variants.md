---
title: "Plantillas, inserciones y variantes"
description: "Un Recipe construye una página con plantillas y fragmentos reutilizables y elige las variantes según los ajustes."
---

# Plantillas, inserciones y variantes

Un Recipe construye una página con plantillas y fragmentos reutilizables y elige las variantes según los ajustes. Este capítulo presenta el vocabulario de Recipe y las reglas de inserción, selección y referencia.

## Glosario de Recipe

Recipe (`simai.composition.recipe`) utiliza cinco conceptos.

| Concepto | Significado |
|:---|:---|
| **Plantilla** (template) | Estructura común de una página o sección con parámetros y puntos de inserción con nombre |
| **Fragmento** (fragment) | Parte reutilizable **sin** parámetros ni puntos de inserción |
| **Punto de inserción** (insertSlot) | Posición de la plantilla a la que se pasa contenido desde la llamada |
| **Selección** (select) | Elección de una rama según el valor de un ajuste |
| **Entrada** (input) | Valor externo declarado: parámetro, ajuste del sitio o contenido |

Si una parte reutilizable acepta parámetros o elementos anidados, es una plantilla, sea cual sea su nombre en la biblioteca. Pasar parámetros a una referencia de fragmento produce un error. Así, cada clase de fuente tiene una única forma que se puede validar.

## Entradas del árbol de Recipe

Cada entrada del árbol tiene un `id` y exactamente una de estas tres formas:

- `node`: nodo normal del futuro Document.
- `ref`: referencia a una plantilla o un fragmento.
- `select`: selección de una rama.

Dentro del slot de un nodo se permite también `insertSlot`, un punto de inserción de la plantilla (consulta el [glosario de Recipe](#glosario-de-recipe)). No puede usarse como raíz del Recipe.

Cada valor de un nodo utiliza un solo envoltorio: `literal` para JSON listo para usar sin sustituciones internas, `input` para una entrada declarada o `parameter` para un parámetro de la llamada a plantilla más cercana. No se convierten tipos ni se evalúan expresiones.

## Ejemplo: un artículo con dos cabeceras

La plantilla del artículo declara los puntos de inserción `header` y `main`. El Recipe pasa a `header` una selección entre una cabecera compacta y otra ampliada, y a `main` el texto del artículo:

```json
"slots": {
  "header": [{
    "id": "header-choice",
    "select": {
      "value": {"input": "headerMode"},
      "cases": {
        "compact": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                    "ref": "header.compact", "policy": "pinned", "revision": "r1"}},
        "expanded": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                    "ref": "header.expanded", "policy": "pinned", "revision": "r1"}}
      }
    }
  }],
  "main": [{
    "id": "body",
    "node": {
      "type": "content.paragraph",
      "data": {"content": {"input": "body"}},
      "bindings": [{"input": "body", "target": "content"}]
    }
  }]
}
```

Con `headerMode = expanded`, el Document contiene una página, una sección con el título «Cabecera ampliada» y el texto «Línea adicional de la cabecera», y un párrafo con el cuerpo del artículo. Con `compact` no se incluye la línea adicional. El Document **no contiene una instrucción para elegir la variante**: la elección ya está hecha.

Consulta el Recipe completo, las fuentes y los resultados esperados de ambos modos en el [JSON de validación](/es/demos/guide/composition-recipe/header-switch.json). Puedes probarlo en [Ejemplo: un artículo con dos cabeceras](/es/guide/layouts/introduction/recipe-document-html/#ejemplo-un-artículo-con-dos-cabeceras).

## Reglas de inserción

- El contenido que se pasa a un slot **reemplaza** el contenido predeterminado de la plantilla.
- Si se omite el slot, **se conserva** el contenido predeterminado.
- Un array vacío `[]` **vacía expresamente** el punto de inserción.
- Si se proporciona un slot que no se usa, se produce un error para que el contenido del autor no se pierda.
- Las restricciones del slot se verifican después de la expansión y otra vez con el manifiesto del tipo final.

## Reglas de selección

- El valor debe ser una cadena de un conjunto enumerado de antemano. Un Recipe no incluye condiciones JavaScript.
- Si falta una entrada, se utiliza primero su valor predeterminado y después la rama explícita `missingCase`.
- Los valores desconocidos, las denegaciones de acceso y los fallos de la fuente generan errores. No se elige silenciosamente una rama predeterminada.
- **Se valida la sintaxis de todas las ramas y solo se lee la fuente de la seleccionada.** Por eso modificar una cabecera que no se usa no obliga a reconstruir la página.

## Referencias fijas y referencias a la versión publicada

Las referencias a plantillas y fragmentos especifican el propietario, el nombre y la política:

- `pinned` (recomendada): fija la revisión exacta en `revision`. Una discrepancia produce `revision_mismatch`.
- `follow-published`: sigue la revisión publicada indicada por `pointer`. Se elige de forma explícita y genera su propia entrada en la lista de dependencias.

`policy` es obligatorio. Las referencias que lo omitan se rechazan.

Si una referencia apunta a sí misma de forma directa o indirecta, se obtiene `reference_cycle` con la cadena completa de llamadas.

## Identificadores estables

Cada nodo del Document recibe un identificador calculado a partir de la ruta de construcción: `n-` seguido del SHA-256 del identificador del Recipe y de la secuencia de pasos (nodo, referencia, selección, slot e inserción). Por tanto:

- Cambiar el orden entre hermanos **conserva** los identificadores.
- Mover un nodo a otra posición del árbol **cambia** su identificador.
- La revisión de la fuente no forma parte del identificador. Actualizar una plantilla no rompe las referencias a los nodos.

## Un Recipe como contenido de una página web

Un Recipe puede proporcionar el contenido de una página normal de documentación. En Docara, el archivo Markdown guarda únicamente el título y la ruta a la descripción JSON:

```markdown
---
title: Catálogo de productos
composition_recipe: composition/catalog/descriptor.json
---
```

Al construir el sitio, Docara obtiene el HTML mediante el módulo de composición de la distribución fijada del Framework y añade el menú, el tema, la búsqueda y la navegación. No se necesita el repositorio de fuentes del Framework.

## Véase también

- [Cómo se construye la página](/es/guide/layouts/introduction/document-flow/): el proceso de construcción.
- [Entradas y fuentes de datos](/es/guide/layouts/content-and-data/data-sources/): entradas de Recipe.
- [Instantáneas y caché](/es/guide/layouts/content-and-data/snapshots-and-cache/): lista de dependencias.
- [Diagnósticos](/es/guide/layouts/reference/diagnostics/): información de los errores.
