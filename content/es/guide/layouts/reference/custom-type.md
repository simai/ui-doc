---
title: "Tipos propios"
description: "Cómo describir, registrar y validar un tipo de nodo propio para una estructura reutilizable que los tipos integrados no cubren."
---

# Tipos propios

Crea un tipo propio cuando necesites reutilizar una estructura que los tipos integrados no cubren. Sigue estos pasos:

1. Define la función del elemento en la página y por qué no basta con combinar tipos integrados.
2. Describe en el manifiesto sus datos, ajustes, slots, variantes de presentación, renderizador y recursos.
3. Registra el renderizador con el mismo nombre que en el manifiesto.
4. Añade un caso válido y otro inválido, por ejemplo con un slot desconocido o una URL peligrosa. Comprueba que se rechace el segundo.
5. Utiliza el mismo archivo validado para incluir el ejemplo en la documentación.

Reglas:

- Los tipos de uso general se crean en el repositorio del Framework. Los específicos de un dominio se crean como extensiones controladas del proyecto.
- Mantén fuera del documento el renderizador y cualquier código ejecutable.

El paquete para autores de bloques contiene la plantilla, el generador y las comprobaciones de estos tipos (consulta [Crear un bloque propio](/es/sets/editor/blocks/)).

## Ejemplo: cuadrícula de productos

El tipo `project.product-grid` permite el slot `items`, el preajuste `cards` y el recurso `project/product-grid`. Su [manifiesto de tipo](/es/guide/layouts/reference/type-manifest/) usa el formato `simai.composition.type-manifest`. El caso válido comprueba el orden de las tarjetas y el negativo comprueba que se rechacen los slots desconocidos y los enlaces peligrosos.

1. Describe `project.product-grid` en el manifiesto.
2. Registra el renderizador con el mismo nombre.
3. Añade un caso válido con dos tarjetas.
4. Añade un caso con un slot desconocido y confirma que la validación lo rechace.
5. Incluye en la documentación el archivo validado.

## Registrar el tipo

Registra el tipo junto con su renderizador. `SF.Composition.extendRegistry(manifests, renderers)` crea un registro con los tipos integrados (`layout.page`, `layout.columns`, `content.paragraph` y los demás) y los tuyos. La clave en `renderers` debe coincidir con `renderer.name` en el manifiesto.

```js
const registry = SF.Composition.extendRegistry(
  [productGridManifest],
  {
    'project.product-grid': ({node, slots}) =>
      `<div class="project-product-grid" data-sf-composition-id="${node.id}">${slots.items}</div>`,
  },
);

const {html, diagnostics} = await SF.Composition.render(compositionDocument, {registry});
```

El renderizador recibe un objeto con estos campos:

- `node`: el nodo validado.
- `slots`: HTML listo para usar, como cadena bajo el nombre de cada slot y como array en `slots.<nombre>List`.
- `manifest`: el manifiesto del tipo.
- `context`: el contexto de `render()`.
- `resolvedBindings`: resultados de `resolveBinding` por campo `target` de la vinculación.

El renderizador devuelve una cadena HTML. El HTML de los slots ya es seguro. El renderizador debe escapar los datos y ajustes del nodo porque el Framework inserta el resultado tal como lo recibe. Si el nodo se puede seleccionar en el editor, añade `data-sf-composition-id`. En el ejemplo se inserta `id` directamente porque su esquema solo admite letras latinas, dígitos, `.`, `_`, `:` y `-`. No hagas lo mismo con datos de texto. Los errores del documento se comunican en `diagnostics`.

`SF.Composition.createRegistry(manifests, renderers)` toma la lista proporcionada como registro completo y no añade tipos integrados. Resulta útil para probar un solo tipo. Consulta la lista de tipos integrados en `SF.Composition.BUILTIN_TYPE_MANIFESTS`.
