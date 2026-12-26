---
title: "API de construcción y renderizado"
description: "La API se expone como `SF.Composition` en el navegador y como módulo ESM en la distribución `ui`."
---

# API de construcción y renderizado

La API se expone como `SF.Composition` en el navegador y como módulo ESM en la distribución `ui` (`distr/core/js/composition/index.mjs`). El módulo exporta los mismos nombres que `SF.Composition` y proporciona el propio objeto como exportación predeterminada. El producto puede usarlo en el servidor sin depender del repositorio de fuentes del Framework. Estas son las operaciones principales:

| Operación | Función | Resultado |
|:---|:---|:---|
| `resolveRecipe(recipe, context)` | Expande el Recipe | Promesa con `document`, `dependencyReceipt`, `trace` y `diagnostics` |
| `validate(document, registry, options)` | Valida un Document de forma síncrona | `valid` y `diagnostics` |
| `normalize(document, registry, options)` | Valida y convierte a la forma canónica | Promesa con `document`, `digest`, `dependencies` (recursos y vinculaciones) y `diagnostics` |
| `render(document, context)` | Valida, normaliza y renderiza | Promesa con `html`, `assets`, `hydration`, `digest` y `diagnostics` |
| `extendRegistry(manifests, renderers)` | Combina los tipos integrados y los tipos proporcionados | Registro |
| `createRegistry(manifests, renderers)` | Crea el registro completo únicamente a partir de los manifiestos proporcionados | Registro |
| `BUILTIN_TYPE_MANIFESTS` | — | Manifiestos de tipos integrados |
| `checkPortValue(type, value)` | Comprueba el valor del puerto según su [tipo de valor de ruta](/es/guide/layouts/reference/value-types/) | Una copia inmutable del valor o un `TypeError` |
| `VALUE_TYPES` | — | Lista cerrada de tipos de valor, cada uno con `summary`, `schema` y `check` |
| `checkFragmentDescriptor(descriptor)` | Comprueba el descriptor de un [fragmento de interfaz](/es/guide/layouts/building/interface-fragments/#validar-el-descriptor) | Lista de problemas. Si está vacía, el descriptor es válido |
| `publishEffects(effects, {origin})` | Publica los efectos de la respuesta del puerto en las salidas del [anfitrión de la página](/es/guide/layouts/building/interface-fragments/#anfitrión-de-la-página) `<sf-page-host>` | `{published, refused}` |
| `compositionTypeFromSmartManifest(manifest)` | Genera un manifiesto de tipo a partir del manifiesto del componente inteligente (consulta [Contrato declarativo](/es/guide/layouts/building/smart-component/#contrato-declarativo)) | Manifiesto del tipo |

En el navegador, el módulo define los elementos `sf-composition-scope`, `sf-page-host` y `sf-fragment`. También exporta las funciones que los definen: `defineCompositionScope()`, `definePageHost()` y `defineFragmentBoundary()`. Solo la primera forma parte de `SF.Composition`. Estas funciones reciben un registro de elementos, por defecto `customElements`, y evitan definir de nuevo un elemento ya registrado.

El ejemplo muestra el recorrido completo de Recipe a HTML:

```js
const assembled = await SF.Composition.resolveRecipe(recipe, {
  trustedContext: {scope: 'example-site-17'}, // ámbito del sitio proporcionado por el producto
  inputs,            // instantánea simai.composition.inputs
  ports,             // {readReference, readInput} — lectura de fuentes implementada por el producto
  registry,          // registro de tipos, si hay tipos propios
  executionContract  // {contractDigest, registryDigest, rendererDigest}
});
if (!assembled.document) return showDiagnostics(assembled.diagnostics);
const result = await SF.Composition.render(assembled.document, {registry});
```

Detalles de las operaciones:

- `ports` contiene los **puertos de lectura de fuentes** que implementa el producto para comprobar el acceso. Se distinguen de los puertos del anfitrión de los componentes inteligentes y de los puertos de enrutamiento, que se proporcionan por separado en `compositionPorts`.
- Sin `registry`, solo se conocen los tipos integrados. Para validar y renderizar un Document con tipos propios o nodos inteligentes, usa un registro creado con `extendRegistry([...])`, que añade los tipos al conjunto integrado. `createRegistry(lista)` solo incluye los tipos de la lista: si omites los integrados, `layout.page` y los demás producen `type_unknown`. Los manifiestos integrados están en `SF.Composition.BUILTIN_TYPE_MANIFESTS`. `extendRegistry(lista)` equivale a `createRegistry([...BUILTIN_TYPE_MANIFESTS, ...lista])`.
- `render()` valida y normaliza automáticamente. Si el documento es inválido, `html` queda vacío y `diagnostics` explica la causa. No necesitas llamar antes a `validate()` ni a `normalize()`.
- `render()` calcula `digest` con `crypto.subtle`. En el navegador hace falta un contexto seguro: `https` o `localhost`. Con `http` en otro host, `render()` lanza `composition_crypto_unavailable`. Si falta un renderizador, se omite el nodo con el diagnóstico `renderer_unavailable`. Publica únicamente resultados sin diagnósticos.
- El campo `assets` de `render()` enumera los recursos de los que depende el HTML: `smart/<nombre>` para nodos inteligentes y `composition/layout` para columnas. Loader carga los componentes inteligentes por sus etiquetas. Sin Loader, `smart/<nombre>` corresponde al directorio `distr/smart/<nombre>/` de la distribución. No hay un archivo llamado `composition/layout`: las columnas utilizan las utilidades de `core.css` (consulta [Salida de los renderizadores integrados](/es/guide/layouts/introduction/levels/#tipos-integrados)).
- El producto implementa `ports` en `resolveRecipe()`. Comprueba el acceso, lee las entradas y obtiene las revisiones exactas de las plantillas. El renderizador no vuelve a solicitar los datos.

## Contexto de `render()`

El segundo argumento de `render(document, context)` es un objeto con estas claves:

| Clave | Contenido |
|:---|:---|
| `registry` | Registro de tipos creado con `extendRegistry()` o `createRegistry()`. Si se omite, solo se conocen los tipos integrados |
| `options` | Opciones de validación y normalización. `limits` sustituye los límites predeterminados. `supportedExtensions` enumera las extensiones obligatorias compatibles. `ports` contiene los manifiestos de los puertos de enrutamiento de `layout.scope`. `unknown` controla los tipos no registrados: `'refuse'` (predeterminado) invalida el documento con `type_unknown`; `'placeholder'`, para el lienzo del editor, lo trata como aviso y dibuja un marcador `.sf-composition-unknown` con el nombre del tipo, sin sus datos ni regiones. Con `embedded: true`, cuando la página ya tiene un área principal, `layout.page` y el `layout.region` principal se convierten en elementos normales con `data-sf-composition-landmark="main"`. Así se conserva un único `<main>`. `embedded` es `false` por defecto y solo acepta valores booleanos |
| `resolveBinding` | Función opcional `(binding, {document, node})`. El renderizador recibe su resultado en `resolvedBindings`, bajo el `target` de la vinculación |
| `resolveSource` | Función opcional `(src, {node})` para anfitriones que guardan sus propias imágenes. En `content.figure` y `content.media` el documento guarda una referencia, como `media:<id>`. Al renderizar, la función devuelve la URL. Se aplica la política de direcciones del documento y se permite además `blob:` del mismo origen que la página. Una URL rechazada no se dibuja y produce `unsafe_url` en `diagnostics` |
| `media` | Función opcional `(ref, {node, field})` para las referencias multimedia del puerto del documento. `content.figure` y `content.media` las guardan en `src` y `content.file` en `href`, con la forma `media:<id>`. El documento también es válido sin la función. Al renderizar, se valida la URL devuelta con la misma política. Sin función o sin URL se muestra un marcador: en las imágenes, un espacio con su proporción (16:9 por defecto); en los archivos, una fila con el nombre sin enlace, y un archivo sin nombre no se dibuja en la página (en el editor, una fila con nombre vacío); la referencia nunca se muestra en lugar del nombre. Se registra `media_unresolved` en `diagnostics` y se renderiza la página entera |

No es necesario pasar el idioma de la página en el contexto para los nodos inteligentes: el propio componente lo determina. `validate(document, registry, options)` y `normalize(document, registry, options)` aceptan los mismos `registry` y `options`.

## Insertar `result.html` en la página

Los renderizadores integrados y el de nodos inteligentes escapan el texto y los valores de los atributos. Antes del renderizado, la validación rechaza direcciones peligrosas (`unsafe_url`) y campos como `html` o `script`. Por eso puedes insertar el `result.html` de estos tipos como marcado, por ejemplo mediante `innerHTML`. No contiene scripts. Loader activa los elementos inteligentes.

En los tipos propios, el renderizador del proyecto genera el HTML y se encarga de escapar los datos del nodo (consulta [Tipos propios](/es/guide/layouts/reference/custom-type/)). La política de seguridad de contenido (CSP) de la página también corresponde al proyecto.
