---
title: "Recipe, Document y HTML"
description: "Una página tiene tres formas: las instrucciones para construirla, el árbol resultante y el marcado final."
---

# Recipe, Document y HTML

Una página tiene tres formas: las instrucciones para construirla, el árbol resultante y el marcado final. Aquí verás qué contiene cada representación y cuál conviene conservar.

## Por qué hay tres representaciones

Cada representación cumple una función distinta.

| Representación | Contenido | Quién la utiliza |
|:---|:---|:---|
| **Recipe** | Reglas de construcción: plantillas, puntos de inserción, variantes y referencias a los ajustes y al contenido | Autor, editor y producto |
| **Document** | Árbol final validado, con las variantes seleccionadas, los datos ya incorporados e identificadores estables para los nodos | Framework, caché y publicación |
| **HTML** | Marcado final | Navegador |

En resumen, **el Recipe contiene las instrucciones, el Document es el resultado de la construcción y el HTML es la salida para el navegador**.

Cómo elegir qué guardar:

- Utiliza un Recipe si hay distintas formas de presentar la página.
- Si no hay variantes, puedes guardar el Document directamente.
- No utilices el HTML como descripción fuente de la página.

No es obligatorio escribir el Recipe a mano. El producto puede generarlo a partir de sus propios archivos. Por ejemplo, un generador estático guarda Markdown y ajustes, y los convierte en un Recipe al construir el sitio. El autor edita las fuentes y el proceso regenera el Document y el HTML, sin crear copias adicionales que haya que mantener a mano.

## Ejemplo: un artículo con dos cabeceras

El Recipe del artículo indica que se use la plantilla común, se elija una cabecera según el ajuste y se inserte el texto. `headerMode` acepta `compact` o `expanded`. En ambos casos, «El mismo texto principal.» procede de una única fuente.

```json
"select": {
  "value": {"input": "headerMode"},
  "cases": {
    "compact": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                "ref": "header.compact", "policy": "pinned", "revision": "r1"}},
    "expanded": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                 "ref": "header.expanded", "policy": "pinned", "revision": "r1"}}
  }
}
```

Tras la construcción, el Document ya contiene la cabecera elegida y el texto. Para `expanded`, el árbol contiene una página, una sección con el título «Cabecera ampliada» y la explicación «Línea adicional de la cabecera», y un párrafo con «El mismo texto principal.». Con `compact` desaparece la explicación. El Document no contiene una instrucción para elegir la variante: la selección ya se ha hecho. En el navegador, ambas variantes se ven como artículos normales.

Cambia el ajuste en el ejemplo interactivo y abre «Document generado» o «HTML generado» para comparar las tres representaciones con los mismos datos.

:::internal_preview {size="tall" title="Configuración de la cabecera del artículo"}
[Abrir el ejemplo interactivo](/es/demos/guide/composition-recipe/)
:::

:::code {src="../../../../../examples/guide/composition-recipe/index.es.js" lang="javascript" title="index.js"}
:::

El Recipe completo, las fuentes, los dos conjuntos de ajustes y los Documents esperados están en el [JSON de validación](/es/demos/guide/composition-recipe/header-switch.json). Un desarrollador o una IA pueden repetir la construcción y comparar el resultado. El proyecto proporciona los datos y las referencias a las fuentes. El Framework construye el árbol y genera el HTML.

## Documento de diseño

Un Document sigue el formato `simai.composition.document`. Todos los árboles comparten la misma estructura exterior:

| Campo | Significado |
|:---|:---|
| `schema` | Nombre del formato, `simai.composition.document` en el ejemplo siguiente. La versión se indica en `schema_version`. También se acepta un nombre con la versión incorporada (consulta [Nombres y versiones](/es/guide/standards/map/)) |
| `schema_version` | Versión del formato: `1` |
| `id` | Identificador del documento |
| `profile` | `ui-layout` para interfaces o `structured-content` para contenido estructurado independiente |
| `locale` | Idioma opcional del documento |
| `root` | Único nodo raíz |
| `extensions` | Extensiones opcionales con espacio de nombres |

Los campos de cada nodo del árbol son `id`, `type`, `data`, `props`, `slots`, `presentation`, `bindings` y `extensions`. Se rechaza cualquier campo desconocido.

- `type`: [tipo de nodo registrado](/es/guide/layouts/introduction/levels/#tipo-de-nodo).
- `data`: contenido, como el texto de un título.
- `props`: ajustes de la estructura, como el número de columnas.
- `slots`: posiciones con nombre para los nodos hijos (consulta [Slots y orden](/es/guide/layouts/building/slots/)).
- `presentation`: opciones de presentación de una lista cerrada: `view`, `preset` y `modifiers`.
- `bindings`: relación de un campo con una [fuente de datos externa](/es/guide/layouts/content-and-data/data-sources/#vinculaciones-a-una-fuente).

Este ejemplo muestra una página informativa mínima:

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "locale": "es",
  "root": {
    "id": "page",
    "type": "layout.page",
    "slots": {"default": [
      {"id": "intro", "type": "layout.section", "slots": {"default": [
        {"id": "title", "type": "content.heading",
         "data": {"level": 1, "content": [{"type": "text", "value": "Acerca de la empresa"}]}}
      ]}}
    ]}
  }
}
```

Cada `id` debe ser único dentro del documento. Los límites son 1 MiB en UTF-8, 32 niveles de anidamiento, 2000 nodos y 500 hijos por slot. Comprueba estos campos y límites al implementar un generador, guardar un diseño o investigar un error de nivel superior.

Página informativa mínima incluida en los ejemplos del inspector:

:::code {src="../../../../../examples/guide/layout-inspector/assets/information.es.json" lang="json" title="Página informativa mínima"}
:::

**Extensiones.** Una extensión tiene una clave del tipo `espacio:nombre`. Se conservan las extensiones opcionales desconocidas sin ejecutarlas. Si una extensión lleva `required: true` y el procesador no declara compatibilidad, el procesamiento se detiene.

El documento de referencia del catálogo reúne todas las partes: texto estructurado con un enlace, una vinculación a datos externos, la presentación de una sección y una extensión con espacio de nombres. Es el ejemplo de referencia `tests/fixtures/composition/catalog-page.json` del Framework. La documentación verifica que su copia sea idéntica byte por byte.

## Véase también

- [Cómo se construye la página](/es/guide/layouts/introduction/document-flow/): del Recipe al Document y al HTML.
- [Niveles de un diseño](/es/guide/layouts/introduction/levels/): tipos de nodo.
- [Versiones y huellas](/es/guide/layouts/reference/versions/): versiones y cálculo de huellas.
