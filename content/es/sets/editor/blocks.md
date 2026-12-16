---
title: "Bloques propios"
description: "Herramientas para crear un tipo de nodo propio: plantilla, generador y comprobaciones para usar el bloque junto con los tipos de SIMAI Framework en la página y el diseño."
---

# Cómo crear un bloque propio

Un bloque es un elemento que el autor inserta en la página, por ejemplo un encabezado, una tarjeta, un grupo de columnas o una tabla. Puedes ampliar el catálogo de SIMAI Framework con bloques propios: aparecerán junto a los incorporados, con sus variantes, parámetros y datos. Esta página explica cómo crear uno.

Aquí, **bloque** designa un tipo de nodo de Composition creado con el kit de autoría. Puede convivir con los tipos de SIMAI Framework en una página (perfil `structured-content`) o en un diseño (perfil `ui-layout`). Se representa mediante `SF.Composition.render` y se modifica con los mismos editores. El [bloque de una receta](/es/guide/layouts/building/block/) se compone de nodos existentes y carece de manifiesto propio.

Un bloque utiliza los formatos que ya ofrece SIMAI Framework:

- **manifest de tipo** (`simai.composition.type-manifest`, versión de esquema 1): nombre, datos, parámetros, slots, renderizador y recursos ([Manifest de tipo](/es/guide/layouts/reference/type-manifest/));
- **manifest del editor** (`simai.composition.editor-manifest`, versión del esquema 1): campos de la forma de parámetros;
- **renderizador**, que registra el host: función que convierte un nodo en HTML;
- **ejemplos de control** (`simai.composition.structured-content-conformance-case`, versión del esquema 1): documentos con bloque y lo que dibujan.

El [directorio kits/block del repositorio de SIMAI Framework](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/kits/block) contiene la plantilla, el generador y la herramienta de verificación que se ejecuta sobre el bloque. El enlace apunta a la revisión `ui-1ed6b6c9a040`, usada para compilar esta documentación. Las herramientas están fuera de `src/`, no se incluyen en la distribución y no modifican las versiones de los módulos.

Ejemplos de bloques creados únicamente con el conjunto son `sample.quote` (cita con autor) y `sample.cards` (bloque con datos: ubicación en el catálogo, opciones, parámetros de distribución, ubicación nombrada y enlace al host). Están ubicados en `src/core/kits/block/` y forman parte de la entrega completa: `distr/core/kits/block/sample-quote/` y `distr/core/kits/block/sample-cards/` en el paquete `@simai-studio/ui`. El host puede cargarlos desde un CDN, por ejemplo `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/kits/block/sample-quote/type.json`.

## Inicio rápido

```bash
node kits/block/new.mjs acme.price-card ../acme-blocks/price-card
node kits/block/check.mjs ../acme-blocks/price-card --update
node kits/block/check.mjs ../acme-blocks/price-card
```

El primer comando crea el bloque a partir de una plantilla. Edita `type.json`, `editor.json`, `words.json`, `renderer.mjs`, `style.css` y los archivos de `cases/`. El segundo comando registra en los casos de prueba lo que el bloque representa en ese momento. Revisa las diferencias antes de ejecutar el tercer comando, que verifica el bloque.

Por defecto, la verificación utiliza `src/` de la misma copia del repositorio. Con `--framework <carpeta>` puedes indicar otra compilación de SIMAI Framework, por ejemplo la distribución comercial (`--framework ../ui/distr`). Usa `--json` para obtener el informe en formato JSON.

## Archivos del bloque

| Archivo | Formato | Contenido |
| :--- | :--- | :--- |
| `type.json` | `simai.composition.type-manifest` v1 | nombre, versión, categoría, modo, perfiles, `data_schema`, `props_schema`, slots, renderizador, recursos |
| `editor.json` | `simai.composition.editor-manifest` v1 | por campo para cada parámetro |
| `words.json` | `simai.composition.editor-words` v1 | Etiquetas de los campos por idioma |
| `renderer.mjs` | módulo ES | `export default ({node, slots, locale}) => html` |
| `style.css` | CSS | conjunto de estilos propios de un bloque, uno de sus recursos |
| `cases/*.json` | `simai.composition.structured-content-conformance-case` v1 | el documento y lo que dibuja |

## Espacios de nombres

Nombre del tipo — dos o más segmentos en minúsculas: `<dueño>.<nombre>`. El primer segmento indica de quién es este tipo:

- `content.*` — tipos de contenido del SIMAI Framework ([Tipos de contenido](/es/guide/layouts/content-and-data/content-types/));
- `layout.*` — tipos de conjunto SIMAI Framework;
- `smart.*` — componentes inteligentes del SIMAI Framework en Composition;
- `<producto>.*` — todo lo demás, con el nombre del propietario del producto: `acme.price-card`, `sample.quote`.

El bloque nunca toma el espacio de nombres del SIMAI Framework ni el nombre de tipo que ya existe en el SIMAI Framework: la comprobación rechaza ambos (`type_namespace_reserved`, `type_taken`). El espacio de nombres indica quién posee el nombre, no dónde se encuentra el bloque. Dónde se encuentra el bloque lo indican `category` (`content`, `layout`) y `profiles`. El bloque de contenido es `category: "content"`, puede ser aceptado por cualquier slot de contenido, y en `profiles` enumera `structured-content` (y `ui-layout`, si puede estar en el diseño).

## Datos, parámetros y formulario

Un nodo es un llamado: `data` — su contenido, `props` — sus parámetros.

```json
{"id": "q", "type": "sample.quote", "data": {"author": "Ada Lovelace"}, "props": {"align": "center"},
 "slots": {"default": [{"id": "q1", "type": "content.paragraph", "data": {"content": [{"type": "text", "value": "..."}]}}]}}
```

`data_schema` y `props_schema` son objetos cerrados (`type: "object"`, `additionalProperties: false`). El validador de composición solo lee estas palabras clave: `type`, `const`, `enum`, `oneOf`, `minLength`, `maxLength`, `pattern`, `minimum`, `maximum`, `minItems`, `maxItems`, `uniqueItems`, `items`, `required`, `properties`, `additionalProperties: false` (y `title`, `description`, `default` como aclaraciones). Cualquier otro (`format`, `$ref`, `anyOf`) lo omitiría silenciosamente, y el documento que el autor quería rechazar pasaría la validación. Por eso, la comprobación del conjunto de estas palabras rechaza (`schema_keyword_unsupported`). La clave que el formato del documento prohíbe en todos lados (`html`, `script`, `class`, `token`, `password` y otros) no puede ser clave de un bloque (`schema_key_forbidden`).

El parámetro cuyo valor es el predeterminado no se registra. El valor predeterminado se encuentra en el campo del manifiesto del editor, y el renderizador dibuja dicho valor cuando no se especifica la clave.

### Manifiesto del editor

Cada parámetro y cada clave escalar de datos, sin el cual el nodo no puede avanzar, tiene un campo. Entonces, la forma construida a partir de un único manifiesto del editor puede crear un bloque completo (de lo contrario — `form_required_field_missing`).

```json
{"key": "align", "plane": "props", "target": "align", "property": {"type": "string", "version": 2},
 "constraints": {"min_length": 1, "max_length": 16}, "group": "basic", "visibility": "visible",
 "choices": ["start", "center"], "default": "start",
 "label_key": "sample.quote.align", "help_key": "sample.quote.align_help",
 "capability_hints": ["composition.props.align"], "permission_hints": ["composition.node.update"], "owner": "sample/quote"}
```

`type_version` asocia al conjunto de campos a una versión exacta del tipo. La identidad del propiedad (`property`) y la presencia de `choices` seleccionan uno de los tipos de campo publicados:

| Apariencia | `property` | `choices` | ¿Qué dibuja? |
| :--- | :--- | :--- | :--- |
| selección | `string` 1 o 2 | obligatorios | conjunto de selección |
| número entero | `integer` 1 | no, se requieren `min` y `max` | campo numérico |
| Texto | `string` 2 | no; se necesita `max_length` (hasta 2000) | campo de texto |
| interruptor | `boolean` 1 | No | interruptor; `false` no se registra |

Dos claves opcionales del campo:

- `property.format: "media"`: el campo contiene una dirección que el anfitrión
  puede rellenar desde su almacenamiento; la carga devuelve una referencia
  `media:<id>`. Una dirección normal en ese campo también es válida. Así se
  declaran `src` en `content.figure` y `content.media` y `href` en `content.file`.
- `each: "column"`: valor por columna de la tabla: un array con un elemento
  por cada columna del campo de tabla del bloque, y cada elemento tiene el tipo
  del campo. Solo lo admiten la selección y el número entero (si no,
  `editor_each_kind`), y el campo de tabla debe estar al lado, no ser el propio
  campo (`editor_each_no_table`). Ese campo se edita junto con la tabla: no
  tiene campo de formulario de reserva. Un único valor en lugar de un array se
  acepta y se lee como ese valor para cada columna.

`owner` identifica al propietario de los campos del bloque (`<producto>/<nombre>`). Los campos integrados pertenecen a `simai/framework`. Un propietario incorrecto produce `editor_owner_foreign`. Las etiquetas proceden del diccionario. En cada idioma, `words.json` define `label_key`, `help_key` y `<label_key>.<choice>` para cada opción. La aplicación las registra igual que las cadenas de cualquier componente:

```js
SF.language.register('sample.quote', 'ru', words.words.ru);
```

La comprobación genera un formulario para cada nodo de los casos de prueba (`projectEditorFields` y después `renderFieldFallback` para cada campo). Inserta en el documento todos los valores que ofrece el formulario: cada opción de una lista, los dos estados de un interruptor y los enteros mínimo y máximo. Tras cada cambio, el documento debe seguir siendo válido (`form_value_breaks_document`). Así se detectan las opciones que ofrece el formulario pero que no admite el esquema del tipo.

## Registrar el renderizador

`renderer: {"kind": "registered", "name": "sample.quote"}` significa que el host proporciona el dibujo. El host agrega el tipo a los incorporados y registra la función bajo este nombre:

```js
import type from './sample-quote/type.json' with {type: 'json'};
import drawQuote from './sample-quote/renderer.mjs';

const registry = SF.Composition.extendRegistry([type], {[type.renderer.name]: drawQuote});
const {html, assets, diagnostics} = await SF.Composition.render(document, {registry});
```

`extendRegistry` conserva los tipos de SIMAI Framework. Con `createRegistry(list)`, la lista sustituye a todo el registro (consulta [Tipos personalizados](/es/guide/layouts/reference/custom-type/)). La misma llamada funciona en el servidor: el renderizador es un módulo ordinario y el entorno Composition funciona en Node (`core/js/composition/index.mjs` en la distribución publicada).

El renderizador recibe `{node, slots, locale, context, manifest, resolvedBindings}` y devuelve una cadena (o un promesa de cadena):

- `node` — nodo, como lo almacena el documento, ya verificado. Se lee solo y nunca se modifica: la comprobación supervisa cada llamada (`renderer_mutates_node`).
- `slots.<nombre>` — nodos HTML hijos del slot, dibujados por sus propios renderizadores; `slots.<nombre>List` — lo mismo por línea para cada nodo hijo. Cada slot declarado en el tipo debe incluirse en HTML (`renderer_slot_dropped`).
- `locale` — idioma del documento (`en`, si no se especifica).
- El elemento externo lleva `data-sf-composition-id="<id nodo>"`, exactamente una vez (`renderer_node_id_missing`): a través de él, los editores de plantilla, el editor de texto y el arrastrar encuentran el nodo en la página dibujada.

Un tipo sin registrar no genera contenido en la posición de su nodo. `render` indica `renderer_unavailable` en `node:<id>`. La comprobación empieza por ese caso y detecta los nombres para los que ya existe un renderizador de SIMAI Framework (`renderer_name_taken`). Para un bloque basado en un componente web, declara `"kind": "custom-element"` y escribe su etiqueta en `name`. Se genera el elemento con sus parámetros como atributos y se añade a la lista `hydration` del resultado de `render`. La aplicación carga su script como recurso.

## Slots y formato de texto en línea

Se declara un slot con sus límites y con lo que acepta ([Slots y orden](/es/guide/layouts/building/slots/)):

```json
"slots": {"default": {"min": 1, "max": 20, "types": ["content.paragraph"]}}
```

`types` enumera los tipos que admite la ranura. `categories` (`content`, `layout`, `smart`) permite aceptar toda una categoría. Si el tipo de un hijo queda fuera de esas opciones, se devuelve `slot_child_type_forbidden` o `slot_child_category_forbidden`. También se rechaza una cantidad de nodos fuera de los límites `min` y `max` (`slot_cardinality`). Un bloque hoja no declara ranuras.

Coloca el texto con formato y enlaces en una ranura que admita `content.paragraph` u otros tipos de contenido. El modelo de texto de SIMAI Framework conserva los fragmentos con `strong`, `em` y `code`, los enlaces y los componentes en línea. Consulta [Texto estructurado](/es/guide/layouts/content-and-data/structured-text/). Se aplican las reglas de URL del documento a cada enlace. El renderizador del párrafo lo escapa y el editor permite modificar el texto directamente, identificando cada párrafo por `data-sf-composition-id`. Así, el ejemplo `sample.quote` guarda el texto de la cita en la ranura y el autor en los datos sencillos del bloque.

Para guardar texto en línea en los datos del bloque, se puede utilizar el esquema `content.paragraph` (`BUILTIN_TYPE_MANIFESTS.find(({type}) => type === 'content.paragraph').data_schema.properties.content`). El validador aplica las reglas de URL a los tipos de SIMAI Framework que reconoce por su nombre. Cada renderizador de producto debe comprobar los enlaces y URL de su propio tipo. La prueba inserta un enlace a `javascript:` en los campos de texto enriquecido y de texto que lo admiten, y rechaza los resultados que lo representan.

## Recursos y vista previa segura

`assets` declara los recursos que necesita el bloque además del HTML. Utiliza los mismos identificadores que los tipos integrados para los recursos de SIMAI Framework (`component/alerts`, `utility/table-frame`). Usa el espacio de nombres del bloque para su hoja de estilos (`sample/quote`). `render` devuelve los recursos del documento completo y la aplicación carga cada uno de ellos. Una página sin citas no necesita cargar los estilos de las citas. La hoja usa las variables públicas de SIMAI Framework (`--sf-primary`, `--sf-on-surface`, `--sf-space-*`) para adaptarse al tema y al modo oscuro.

El renderizador HTML es tanto la vista previa del bloque en el editor como el contenido de la página del lector, por lo que es seguro por sí solo:

- cada valor está envuelto (`& < > " '`);
- Cada dirección se verifica según la regla de direcciones del documento (relativo, fragmento, `http:`, `https:`, `mailto:`, `tel:`);
- No hay elementos `script`, `style`, `iframe`, `object`, `embed`, `form`, `base`, `meta`, `link` y `template`, no hay atributos `on*`, no hay `style` que cargue o ejecute algo.

Para añadir comportamiento, como un carrusel o un contador, la aplicación carga un elemento personalizado como recurso. La prueba examina el resultado de cada caso y vuelve a comprobarlo con valores no fiables en cada campo de texto, URL o contenido en línea (`output_element_forbidden`, `output_event_handler`, `output_unsafe_url`, `output_unsafe_style`).

## Versiones

`version` en `type.json` indica la versión del bloque. El valor de `type_version` en `editor.json` debe coincidir exactamente. De lo contrario, se obtiene `editor_type_registration_mismatch`. El documento identifica el tipo del bloque por nombre. Las versiones posteriores registradas con ese nombre deben seguir admitiendo los documentos guardados y generar el mismo resultado. Los cambios de versión siguen las reglas del kit de conformidad ([Versiones y huellas](/es/guide/layouts/reference/versions/)):

- **patch** — corrección del renderizador que mantiene el HTML de todos los ejemplos de control, un nuevo ejemplo de control, palabras corregidas;
- **menor** — agregado un parámetro de datos o clave opcional, agregado una opción de selección, elevado el slot `max`; todos los ejemplos de control previos pasan sin cambios;
- **major**: cambios que invalidan un documento guardado o modifican su representación, como eliminar o renombrar una clave, añadir una clave obligatoria, eliminar una opción o cambiar el HTML de un ejemplo existente. Para mantener el nombre del tipo, la aplicación debe migrar previamente sus documentos. Otra posibilidad es registrar un tipo con otro nombre y conservar el antiguo mientras haya documentos que lo utilicen.

La comprobación de desviaciones muestra que `case_html_mismatch`: o bien el renderizador cometió un error, o bien el cambio fue intencionado; en este último caso, los ejemplos se reescriben con `--update` y se incrementa la versión.

## Conservar los tipos desconocidos como nodos opacos

El host que no conoce el tipo nunca lo adivina:

- `validate` informa `type_unknown` en este nodo, el documento es inválido, y `render` no dibuja nada: la página nunca se dibuja a la mitad;
- El antiguo editor de contenido `sf-editor-content` ([Editor de contenido](/es/pro/editor/editor-content/)) muestra los nodos desconocidos mediante un marcador con el nombre del tipo. Conserva intactos sus datos y ranuras. Puede mover o eliminar el nodo completo. El editor de texto actúa igual con los elementos en línea desconocidos.
- Si el documento contiene un tipo de bloque desconocido, la aplicación lo detecta al validar y conserva su contenido.

Por tanto, un documento puede abrirse y volver a guardarse en una aplicación que carezca de ese bloque sin perder su contenido. Las pruebas comprueban que el entorno sin el bloque rechaza el documento completo del ejemplo (`unknown_not_refused`, `unknown_drawn`). También comprueban que se rechazan y conservan intactos los tipos desconocidos dentro de sus ranuras (`unknown_child_accepted`, `unknown_child_drawn`, `unknown_child_changed`), y que el renderizador preserva cada nodo byte por byte (`renderer_mutates_node`).

## Plantilla y generador

`node kits/block/new.mjs <producto>.<nombre> <carpeta>` copia la plantilla `kits/block/template/` (bloque `product.block-name`) en una carpeta nueva. Sustituye el nombre de plantilla en el tipo, el renderizador, las claves de traducción, el propietario de los campos, el recurso (`<producto>/<nombre>`) y las clases CSS. El generador rechaza el espacio de nombres reservado a SIMAI Framework (`block_namespace_reserved`) y las carpetas que ya tienen contenido (`block_folder_not_empty`). Después, adapta los esquemas, campos, textos y HTML, escribe los casos de prueba y ejecuta la comprobación.

## Comprobación

`node kits/block/check.mjs <carpeta de bloque>` inicia cinco grupos en su propia plataforma del SIMAI Framework:

| Grupo | Qué comprueba |
| :--- | :--- |
| `manifest` | `type.json` según el esquema publicado, espacio de nombres, esquemas cerrados con palabras clave del validador, `editor.json` a través de `validateEditorManifest` y tipos de campos |
| `renderer` | `renderer.mjs` exporta la función; sin registro no dibuja nada, después de la registración dibuja un bloque con su `id` y slots |
| `form` | Cada escalar obligatorio tiene un campo, la forma se construye para cada nodo a partir de ejemplos, cada valor propuesto mantiene el documento válido, palabras |
| `output` | cada ejemplo de prueba según la regla del conjunto de conformidad: `valid`, HTML, diagnóstico, recursos; cada resultado y cada valor malicioso se dibuja de forma segura |
| `unknown` | la regla de transparencia superior a |

Si una comprobación no puede ejecutarse, indica `SKIP` y el motivo. En ese caso el bloque no supera la prueba. Los avisos (`WARN`) identifican lo que falta: un campo para un parámetro, un ejemplo para una opción, una traducción o un caso que el bloque deba rechazar.

```text
SIMAI Framework block check: sample.quote 1.1.0 (src/core/kits/block/sample-quote)
  PASS  manifest  the type and editor manifests are valid
  PASS  renderer  the renderer is registered and draws the block
  PASS  form      the parameter form builds from the editor manifest
  PASS  output    JSON to HTML gives the expected output, and the output is safe
  PASS  unknown   an unknown type stays safe, the block is kept byte for byte
BLOCK_CHECK_PASS sample.quote@1.1.0 groups=5 cases=7 warnings=0
```

Código de salida — 0 si el bloque se ejecuta correctamente, 1 si no se ejecuta correctamente, 2 si la comprobación no puede realizarse. Los tests del conjunto (`tests/block-author-kit.test.mjs`) realizan la comprobación en un ejemplo, en un modelo y en copias dañadas del ejemplo.

## Véase también

- [Tipo personalizado](/es/guide/layouts/reference/custom-type/): registro del tipo y de su renderizador.
- [Manifiesto de tipo](/es/guide/layouts/reference/type-manifest/): campos de `simai.composition.type-manifest`.
- [Diagnóstico](/es/guide/layouts/reference/diagnostics/) — cómo leer los códigos de error del documento.
- [Conjunto del autor del bloque en GitHub](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/kits/block) — plantilla, generador y verificación.
- [Ejemplos de bloques en GitHub](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/src/core/kits/block) — `sample.quote` y `sample.cards`.
