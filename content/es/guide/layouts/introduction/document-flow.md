---
title: "Cómo se construye la página"
description: "La construcción transforma un Recipe y una instantánea de datos en un Document, y después convierte el Document en HTML."
---

# Cómo se construye la página

La construcción transforma un Recipe y una instantánea de datos en un Document, y después convierte el Document en HTML. Este capítulo explica el proceso y las garantías que ofrece.

## Recorrido de una página

La construcción siempre sigue el mismo recorrido:

```text
Recipe + instantánea de ajustes y contenido
              ↓ SF.Composition.resolveRecipe()
     Document + lista de dependencias
              ↓ SF.Composition.render()
        HTML + recursos + información para la hidratación
```

1. **Expansión del Recipe.** El Framework lee el Recipe, recibe del producto los ajustes y contenidos autorizados y expande únicamente las plantillas y variantes seleccionadas.
2. **Validación y normalización.** El árbol resultante se valida como Document, se convierte a su forma canónica y recibe una huella.
3. **Renderizado.** El renderizador de cada tipo genera el marcado. El Document se convierte así en HTML y se enumeran los recursos que necesita.

## Todo o nada

Un error en cualquier paso detiene toda la construcción. Tanto `document` como la lista de dependencias pasan a `null` y los diagnósticos explican el motivo. No se crea ningún Document parcial que se pueda publicar. La denegación de acceso al texto, una revisión de plantilla que no coincide, una referencia circular o un límite superado se notifican como errores.

La vista previa, la publicación y la reconstrucción tras cambiar una plantilla o su contenido siguen el mismo proceso. Siempre se sabe qué datos intervienen en el resultado y una página incompleta nunca se activa.

## El renderizador trabaja con datos ya resueltos

Una vez recibido el Document, el renderizador **no vuelve a elegir variantes ni solicita datos**. El documento ya contiene todo lo necesario. Por eso el resultado es reproducible: el mismo Document produce el mismo HTML en el servidor y en el navegador.

## Cuando el producto genera el Recipe

El producto puede generar su propio Recipe. Por ejemplo, el generador de un sitio estático lee Markdown y los ajustes heredados del sitio, de la sección y de la página, crea un Recipe y lo entrega al constructor común del Framework. Los renderizadores del producto convierten el Document resultante en HTML estático.

```text
Markdown + ajustes del sitio
             ↓ adaptador del producto
           Recipe
             ↓ resolveRecipe()
          Document
             ↓ renderizadores del producto
       estático HTML
```

El producto se encarga de leer las fuentes y aplicar la herencia de ajustes. El estándar común define cómo construir y validar el árbol. El informe de la página contiene las huellas del Recipe y del Document, por lo que se pueden identificar las entradas que dieron lugar al resultado.

Para usarlo en el servidor no hace falta el repositorio de fuentes del Framework. La distribución `ui` incluye la composición como módulos ESM junto a Core (`distr/core/js/composition/`). En el navegador, `SF.Composition` está disponible en cuanto se ejecuta Core (`core.min.js` o la versión legible `core.js`), sin esperar a los [eventos de Loader](/es/guide/connection/loader/#eventos-de-loader).

En el servidor o en una construcción con Node.js, importa el módulo desde la distribución. `index.mjs` exporta los miembros de `SF.Composition` con sus mismos nombres (`resolveRecipe`, `validate`, `normalize`, `render`, `extendRegistry`, `createRegistry`, `BUILTIN_TYPE_MANIFESTS`, `compositionTypeFromSmartManifest` y los demás). La exportación predeterminada es el objeto `Composition`:

```js
import { readFile } from 'node:fs/promises';
import { render, extendRegistry, compositionTypeFromSmartManifest } from './ui/distr/core/js/composition/index.mjs';

// El tipo del componente inteligente se obtiene de su manifiesto en la misma distribución.
const button = JSON.parse(await readFile('./ui/distr/smart/button/smart.manifest.json', 'utf8'));
const doc = JSON.parse(documentJson); // documento simai.composition.document
const result = await render(doc, { registry: extendRegistry([compositionTypeFromSmartManifest(button)]) });
```

Si el documento contiene un nodo inteligente, incluye Core y Loader en la página de destino. El nodo se renderiza con la etiqueta del componente y Loader carga su implementación (consulta [Componentes inteligentes en el diseño](/es/guide/layouts/building/smart-component/)).

El módulo no necesita `window` ni `document`. Solo utiliza los objetos globales `crypto.subtle`, `TextEncoder` y `URL`, disponibles en Node.js 20 y posteriores. El Framework ejecuta sus comprobaciones en Node.js 20. En el navegador, `crypto.subtle` solo está disponible en un contexto seguro (`https` o `localhost`). Si falta, `render()` lanza `composition_crypto_unavailable`.

## Véase también

- [Plantillas, inserciones y variantes](/es/guide/layouts/building/recipe-templates-and-variants/) de Recipe.
- [Contenido y datos](/es/guide/layouts/content-and-data/): entradas, instantánea y lista de dependencias.
- [API de construcción y renderizado](/es/guide/layouts/reference/api/): operaciones, argumentos y resultados.
