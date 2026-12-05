---
title: "Cómo funciona Loader"
description: "Cómo detecta Loader los módulos que necesita cada página y cuándo los carga."
---

# Cómo funciona Loader

Loader detecta las clases y etiquetas de Framework en la página y carga únicamente los módulos necesarios. Aquí se describen las reglas de carga, las dependencias, la caché, los eventos y los paquetes de componentes.

## Funcionamiento básico

Cada página utiliza solo una parte de Framework. Loader examina el marcado resultante, identifica las clases y etiquetas de Framework y carga el CSS y, si lo hay, el JavaScript de los módulos correspondientes.

**Escribe las clases y etiquetas de Framework en el marcado y deja que Loader cargue los archivos.** Loader también examina el contenido que se añade después (consulta [Observación de cambios en la página](#observación-de-cambios-en-la-página)).

## Reglas de carga

En el código fuente, cada módulo tiene un archivo `rule.js` que indica qué debe encontrar Loader en el marcado para cargarlo. Durante la compilación, las reglas se reúnen en el registro `SF.RuleLoader` (`distr/rule/` en la distribución). Cada paquete de componentes aporta su propio archivo de reglas (consulta [Paquetes de componentes](#paquetes-de-componentes)).

Hay tres tipos de reglas.

**Utilidad.** Una expresión regular comprueba el nombre de la clase. La clave de la regla combina el nombre del módulo y el punto de interrupción:

```js
SF.RuleLoader["gap/default"] = new RegExp("^(?:gap-(?:0|1(?:\\/(?:2|3|4))?|2|…))(?![\\s\\S])");
```

La expresión se ha abreviado. La clase `gap-2` coincide con ella, por lo que Loader carga `gap/default`.

**Componente convencional.** Un objeto incluye una expresión y especifica qué debe cargarse:

```js
SF.RuleLoader['buttons'] = {
  regex: /class\s*=\s*["'][^"']*\bsf-button\b/i,
  type: 'component',
  css: true,
  js: true,
};
```

**Componente Smart.** Un objeto enumera las etiquetas y dependencias:

```js
SF.RuleLoader['cl-input-date'] = {
  tags: ['sf-input-date'],
  type: 'smart',
  mode: 'smart',
  js: true,
  relation: [
    { name: 'datepicker' },
    { name: 'cl-input' },
    { name: 'cl-button' },
    { name: 'cl-button-icon' },
    { name: 'cl-icon' },
    { name: 'cl-drawer', lazy: true },
  ],
};
```

El nombre interno de la regla de un componente Smart empieza por `cl-`. Su directorio en la distribución omite ese prefijo: `cl-input-date` → `smart/input-date/`. En el marcado y el código del proyecto utiliza la etiqueta `<sf-input-date>`.

`distr/rule/rule.json` contiene los nombres, etiquetas, tipos y dependencias de todas las reglas de la versión. El núcleo incorpora las mismas reglas en `distr/core/js/core-rules.js`.

## Módulos de utilidades y puntos de interrupción

Las utilidades se agrupan por función (`gap`, `display`, `font-size`…). Cada módulo se divide en archivos por punto de interrupción (`default`, `sm`, `md`, `lg`, `xl`, `xxl`) y, en algunos casos, por estado (`hover`, `focus`, `focus-visible`, `active`). La clase `gap-2` carga solo `utility/gap/default/`. Una clase con la condición `md:` añade `utility/gap/md/`. Consulta la sintaxis en [Condiciones de aplicación](/es/guide/utilities/conditions/).

Algunos módulos incluyen una variante ampliada (`width-ext`, `background-size-ext`) para valores poco frecuentes. Solo se carga si la página usa uno de esos valores.

Loader calcula la URL a partir del nombre y el tipo del módulo:

| Elemento | Dirección |
|:---|:---|
| Utilidad `gap/md` | `<sfPath>/utility/gap/md/css/md.min.css` |
| Componente `buttons` | `<sfPath>/component/buttons/css/buttons.min.css` y `…/js/buttons.min.js` |
| Smart `cl-input-date` | `<sfPath>/smart/input-date/js/input-date.min.js` |
| Componente Smart `cl-catalog` del paquete `shop` | `<base>/catalog/js/catalog.min.js`, donde `<base>` es el directorio del paquete (consulta [Paquetes de componentes](#paquetes-de-componentes)) |

La tabla muestra las URL de los archivos minimizados que Loader utiliza por defecto. En modo de depuración usa las mismas direcciones sin `.min` (consulta [Archivos minimizados](#archivos-minimizados)).

Por defecto, un componente Smart obtiene su aspecto de las clases de un componente convencional cargado como dependencia. No carga CSS propio.

## Dependencias

El campo `relation` enumera los módulos necesarios para que funcione un componente. `<sf-input-date>` necesita el componente convencional de calendario, el campo de entrada Smart, los botones, los botones de icono y los iconos. Loader carga las dependencias y espera a que estén listas antes de cargar el componente. Así basta con escribir una etiqueta en la página.

Cada dependencia se carga una vez por página, aunque varios componentes la necesiten.

**Dependencia diferida.** Algunos controles solo se muestran al interactuar con ellos, como un editor de filtros, un selector de fecha o un editor de celdas de un tipo que quizá no aparezca en la página. La regla marca estas dependencias con `lazy: true`. Ejemplo de la regla de `sf-table` en el paquete `pro`:

```js
relation: [
  { name: "cl-checkbox" },
  { name: "cl-input-date", lazy: true },
  { name: "cl-modal", lazy: true },
],
```

El componente y la primera visualización de la página pueden continuar sin esperar a esa dependencia. Loader carga las dependencias diferidas en pequeños grupos después de `sf-loader-ready`, cuando el navegador está libre. Adelanta la carga si se invoca `SF.Loader.ensurePlugin('cl-input-date')` o aparece el elemento en el marcado. Si tu código crea el elemento y necesita utilizarlo enseguida, espera primero a `customElements.whenDefined('sf-input-date')`.

## Qué ocurre al abrir una página

1. **Núcleo.** `core.js` añade a `<html>` la clase de tema según la cookie `sf-theme` o las preferencias del sistema, añade `dir` si falta y oculta `body` durante la carga para evitar mostrar el marcado sin estilos.
2. **Reglas y Loader.** El núcleo carga el registro de reglas y Loader.
3. **Caché.** Si la página ya se abrió y están definidas `cacheVersion` y `pluginListVersion`, Loader empieza a cargar los módulos de la lista guardada antes de analizar el marcado (consulta [Caché y versiones de las URL](#caché-y-versiones-de-las-url)).
4. **Análisis del marcado.** Cuando se carga el documento, Loader recorre el DOM y contrasta con las reglas las etiquetas de componentes Smart, iconos, atributos y clases. Omite `script`, `style`, `head`, `meta`, `link` y los elementos con `data-sf-observer="ignore"`, incluido su contenido. Sí examina el SVG integrado: las clases `svg-*`, `fill-*` y `stroke-*` de `<svg>`, `<g>` y las figuras cargan sus módulos.
5. **Carga.** Los módulos detectados y sus dependencias se cargan en paralelo. Tienen prioridad los módulos de disposición (contenedor, flex, grid, espaciado y tamaños). Cuando entra en la cola el primer elemento Smart, el núcleo solicita la base compartida (consulta [Base compartida de los componentes Smart](#base-compartida-de-los-componentes-smart)).
6. **Página lista.** Una vez cargada la primera tanda y, si se solicitó, la base compartida, Loader emite `sf-loader-ready` y muestra `body`.
7. **Dependencias diferidas.** Después de `sf-loader-ready`, Loader carga las dependencias diferidas (consulta [Dependencias](#dependencias)).

Si la carga tarda más de 300 ms, aparece un indicador. Para desactivarlo, define `SF_BOOT_CONFIG = {preloader: {enabled: false}}`.

## Observación de cambios en la página

Después del primer recorrido, Loader utiliza `MutationObserver` para detectar nodos nuevos y cambios de clases o atributos. Agrupa los cambios durante unos 100 ms antes de analizarlos. Así, al insertar un fragmento grande evita ejecutar una comprobación por cada nodo.

El marcado recibido por AJAX, generado por una plantilla en el cliente o insertado por un script recibe sus módulos igual que el marcado inicial.

Para excluir una región, como un widget de terceros o un editor de código, márcala con `data-sf-observer="ignore"`.

Si la página utiliza Hotwire Turbo, Loader restablece su estado tras cada navegación y analiza la página nueva desde el principio.

## Caché y versiones de las URL

Loader conserva tres tipos de información con fines distintos.

**Lista de módulos de la página.** Tras la carga, Loader guarda en `localStorage` la lista de los módulos que necesitó la página. Tanto esa lista como el registro de archivos ausentes sobreviven a una recarga si están definidas `cacheVersion` y `pluginListVersion`. Si falta una de las etiquetas, Loader borra los datos al iniciar. La clave se obtiene de la URL de la página. Si termina con un identificador, se omite el último segmento para que todas las fichas del mismo tipo compartan una lista. Al volver a abrir la página, Loader empieza a cargar los módulos inmediatamente. Siempre vuelve a analizar el marcado y carga los módulos que falten.

**Etiqueta de versión en las URL.** Si defines `cacheVersion` o `pluginListVersion`, Loader añade `sf_v=<versión>` a cada URL de archivo. Al cambiar la etiqueta, las direcciones cambian, de modo que el navegador y la CDN solicitan el archivo nuevo. Loader también borra la lista que había guardado.

**Valor de las etiquetas.** Loader admite cualquier cadena no vacía y la compara literalmente con la guardada. Para una copia propia, asigna a ambas etiquetas el identificador de la distribución, por ejemplo `ui-22467e65a6a9`. Así solo cambiarán al actualizar la versión (consulta [Configuración global](/es/guide/connection/project-setup/#configuración-global)).

**Archivos ausentes.** Si no encuentra el JavaScript de un módulo, Loader lo registra y no repite la solicitud. Para CSS, descarta la carga incompleta y vuelve a intentarlo al recargar la página.

Para borrar la lista guardada, abre la página con `?loader_clear=Y`. Las entradas de caché tienen un formato con prefijo. Loader ignora las entradas con otro formato y reconstruye la caché.

## Plan precalculado para producción

La detección dinámica resulta práctica, pero la primera visualización debe esperar a que Loader analice el marcado. Los proyectos con un proceso de compilación propio pueden identificar los módulos de antemano y cargarlos por su cuenta. El script `scripts/plan-framework-assets.py` de la distribución `ui` lee el HTML final y el mismo registro de reglas que Loader y genera un plan con los archivos necesarios para la primera visualización.

Antes de iniciar el núcleo, indica los módulos precargados en `window.SF_PRELOADED`. Con esta información, Loader:

- Da por cargados los módulos enumerados.
- Mantiene visible `body` y anuncia su disponibilidad inmediatamente.
- Omite la lista de módulos de `localStorage`.
- Sigue detectando y cargando los módulos necesarios para el contenido que aparezca después.

Si el proyecto carece de proceso de compilación, puedes omitir `SF_PRELOADED` y utilizar la detección dinámica habitual.

## Archivos minimizados

Loader carga por defecto `<nombre>.min.js` y `<nombre>.min.css`. La página puede cargar el núcleo minimizado (`core/css/core.min.css` y `core/js/core.min.js`) o legible (`core/css/core.css` y `core/js/core.js`). El núcleo minimizado carga sus propios módulos también minimizados. Si un módulo carece de variante minimizada, Loader carga una sola vez la variante legible.

Para depurar con los módulos legibles, utiliza cualquiera de estas opciones:

- Define `window.SF_BOOT_CONFIG = {minified: false}` antes de `core.js`.
- Añade `?sf-debug` a la URL de la página.
- Añade `data-sf-debug` al elemento `<html>`.

Estas opciones afectan a los módulos cargados por Loader. El script del núcleo determina el formato de sus propios módulos: `core.js` carga las versiones legibles y `core.min.js`, las minimizadas. Si la página ya ha cargado un archivo en cualquiera de sus variantes, Loader evita duplicarlo.

Los módulos legibles solo están en la distribución completa del repositorio `ui`. El paquete npm `@simai-studio/ui` utilizado por la CDN contiene utilidades, componentes y componentes Smart minimizados y ambas variantes del núcleo (consulta [Paquete npm](/es/guide/connection/delivery/#paquete-npm)). Si falta el archivo legible, Loader intenta una vez cargar el minimizado, tanto para scripts como para estilos. Por eso en modo de depuración con la CDN los elementos Smart se definen correctamente aunque los módulos sigan minimizados. Para leer su código, carga una copia propia de la distribución.

## Base compartida de los componentes Smart

Los componentes Smart comparten `core/js/smart-base.js` (`smart-base.min.js` en la variante minimizada). Contiene Lit, la clase base de los componentes Smart, las funciones de idioma de la página, el posicionamiento y el espaciado de los controles. El núcleo carga la base en cuanto entra en la cola el primer elemento Smart. Utiliza el archivo contiguo en el mismo formato: `smart-base.min.js` junto a `core.min.js` o `smart-base.js` junto a `core.js`. Si no hay elementos Smart en la página, se omite esta carga.

Cada módulo Smart espera a la base compartida mediante `SF.runtimeModule(id)` y después registra su elemento. La descarga del script del componente puede terminar antes de que su elemento esté definido. Espera a `SF.whenDefined(nombre)` o `customElements.whenDefined(nombre)` antes de usarlo. Cuando la base está lista, `window` recibe `sf-runtime-ready`.

Si la página carga los scripts sin Loader, coloca `smart-base.js` después de `core.js`. Si prescindes de Core, colócalo antes de los módulos de componentes Smart.

## Iconos

La fuente Material Symbols contiene muchos más glifos de los que necesita una página. Loader detecta los iconos (`.sf-icon` y `<sf-icon>`), solicita al servicio una fuente que contenga solo esos glifos y la instala una vez lista. Si aparecen nuevos iconos, solicita un subconjunto ampliado. Gestiona por separado las tres variantes (`outlined`, `rounded`, `sharp`).

Los iconos ya visibles permanecen en pantalla: la nueva fuente reemplaza a la anterior solo cuando se ha descargado por completo. Mientras tanto se oculta únicamente el icono nuevo. Por ejemplo, al cambiar el botón de tema de `light_mode` a `dark_mode`, el navegador espera al glifo en vez de mostrar su nombre como texto.

Si el servicio no responde, Loader carga las fuentes completas de `<sfPath>/component/icons/fonts/` y escribe un único mensaje de diagnóstico por variante. No utiliza la dirección `@latest`. El marcado funciona sin configuración adicional. Para ajustar la activación, la variante predeterminada o la URL del servicio, usa `icons` en `SF_BOOT_CONFIG`.

Cada solicitud devuelve una fuente con todos los iconos detectados hasta ese momento. Si un icono llega más tarde con los datos, será necesaria otra solicitud. Para incluirlo en la primera, decláralo en `SF_BOOT_CONFIG.icons.preload` mediante su nombre o un objeto `{icon, weight, filled, grade, opticalSize, type}`. Si un componente conoce los iconos en tiempo de ejecución, puede pasar esos mismos objetos a `SF.Loader.preloadIcons([...])`. Mientras se carga la fuente, la raíz recibe `data-sf-icons="subset-pending"` y los iconos pendientes quedan ocultos. Consulta [Iconos](/es/components/content/icons/#javascript).

## Eventos de Loader

| Evento | Destino | Cuándo se emite |
|:---|:---|:---|
| `sf-loader-init` | `window` | Al crear Loader están disponibles `SF.Loader`, `SF.create`, `SF.createAsync`, `SF.whenDefined`, `SF.loadSmartBase`, `SF.smartBaseReady`, `SF.whenFieldRenderers` y `SF.RuleLoader.registerPackage`. A la vez se resuelve `SF.ready`. Si el evento ya ocurrió, espera a `SF.ready` |
| `sf-loader-ready` | `window` | Se ha cargado la primera tanda de módulos. Solo se emite una vez, por lo que no se ejecutará un controlador registrado después |
| `sf-runtime-ready` | `window` | Está disponible la base compartida contra la que se compilaron los scripts Smart (consulta [Base compartida de los componentes Smart](#base-compartida-de-los-componentes-smart)) |
| `sf-smart-base-ready` | `window` | La clase base de los componentes Smart está cargada y `SF.smart` ya existe. Se emite una vez por página. `await SF.loadSmartBase()` también se resuelve si la base ya estaba disponible |
| `sf-theme-change` | `window` | Cambia el tema o la preferencia de tema. Incluye `detail: {theme, preference}` y también se emite al iniciar Loader, cuando elige el tema por primera vez (consulta [Cómo se elige el tema de la página](/es/guide/colour/themes/#selección-del-tema-de-la-página)) |
| `component:ready` | `document` | Se ha registrado un componente convencional. `detail.name` contiene su nombre en el registro, por ejemplo `Inputs`, y el objeto `SF.<Nombre>` ya está asignado |

**Cuándo se puede usar cada nombre de `SF.*`.** El núcleo se carga por etapas. Tras ejecutar `core.js` solo está disponible una parte de la API. Si intentas utilizar un nombre antes de tiempo, obtendrás `undefined` o `TypeError`.

| API | Disponibilidad | Cómo esperar |
|:---|:---|:---|
| `SF.Composition`, `SF.Position`, `SF.Mask`, `SF.RegionNavigation` ([Navegación por regiones](/es/guide/layouts/building/region-navigation/)), `SF.Effects` ([Efectos de fondo](/es/guide/layouts/building/background-effects/)), `SF.Preferences` ([Preferencias de vista](/es/guide/smart-components/view-preferences/)), `SF.notify` y `SF.notifications` ([Notificaciones](/es/guide/functions/actions/notify/)), `SF.language`, `SF.pageLanguage`, `SF.pageText`, `SF.deprecations`, `SF.loadRuntime`, `SF.runtimeModule`, `SF.ready` y el objeto de reglas `SF.RuleLoader` (todavía vacío) | En cuanto se ejecuta `core.js` | Sin espera |
| `SF.Loader`, `SF.create`, `SF.createAsync`, `SF.whenDefined`, `SF.loadSmartBase`, `SF.smartBaseReady`, `SF.whenFieldRenderers`, `SF.RuleLoader.registerPackage` | Todos a la vez, tras la carga asíncrona de Loader | `await SF.ready` (consulta el ejemplo siguiente) |
| `SF.Loader.theme` (`light` o `dark`, tema aplicado) y `SF.Loader.themePreference` (`system`, `light` o `dark`, preferencia del usuario) | Con `SF.Loader`. Los valores se establecen cuando Loader elige el tema al iniciarse | Evento `sf-theme-change`, emitido por primera vez durante el inicio |
| `SF.smart` (`SfBaseElement`, `html`, `nothing` y funciones auxiliares) | Con la base Smart, cuando aparece el primer elemento Smart o tras `await SF.loadSmartBase()`. No está disponible en páginas sin elementos Smart que no hayan solicitado la base | `await SF.loadSmartBase()` después de `sf-loader-init` |
| Objetos de componentes basados en clases: `SF.Input`, `SF.Toast`, `SF.Tabs` y otros | Una vez que Loader ha detectado el marcado del componente y lo ha cargado. Sin su marcado, no aparece el objeto | Después de `sf-loader-init`, usa `SF.Loader.ready('Inputs', () => SF.Input.setState(…))`. La función se ejecuta inmediatamente si ya se ha cargado el componente. En otro caso se ejecuta al registrarlo, cuando `SF.<Nombre>` ya está asignado. El primer argumento es el nombre en el registro (`Inputs`, `Modal`), que puede diferir del nombre del objeto (`SF.Input`) |
| Elemento Smart de la página | Después de que se haya cargado y registrado su etiqueta | Para un elemento nuevo, `await SF.createAsync('input-date')`. Para uno existente en el marcado, `await SF.whenDefined('sf-input-date')` y después `await element.whenRendered()` (consulta [Esperar a que el componente esté listo](/es/guide/smart-components/page/#esperar-a-que-el-componente-esté-listo)) |

Este ejemplo espera a Loader y a la base de los componentes Smart. Funciona tanto antes como después de `sf-loader-init`.

```js
const SF = await window.SF.ready; // window.SF con Loader disponible
await SF.loadSmartBase(); // SF.smart ya está disponible
```

**`SF.ready` indica que Loader está listo.** Está presente en `window.SF` en cuanto se ejecuta `core.js`, antes del siguiente script:

- `await SF.ready`, `SF.ready.then(fn)` y `Promise.resolve(SF.ready)` se resuelven con `window.SF` cuando Loader emite `sf-loader-init`. Si un script lo consulta después, obtiene una promesa ya resuelta. La promesa nunca se rechaza.
- Al invocar `SF.ready(fn)`, `fn` se ejecuta cuando Loader está listo y el documento ya se ha analizado. Si ambas condiciones ya se cumplen, la ejecución es síncrona.
- Solo hay un `SF.ready` por página. Cargar `core.js` otra vez o cargar un componente compilado no lo sustituye.
- Un script anterior a `core.js` puede poner una función en la cola `SF_ON_READY`. Se invocará con `window.SF` cuando se resuelva `SF.ready`:

  ```html
  <script>
    (window.SF_ON_READY = window.SF_ON_READY || []).push((SF) => SF.loadSmartBase());
  </script>
  <script src=".../distr/core/js/core.js"></script>
  ```

Ten en cuenta lo siguiente:

- `SF.whenDefined()` espera a que la etiqueta esté definida sin iniciar su carga. El elemento debe estar en el marcado o haberse cargado por otro medio. Para un elemento que todavía no está en la página, usa `SF.createAsync()`: crea el elemento, carga el módulo y espera al registro de la etiqueta.
- En `SF.create()`, `SF.createAsync()` y `SF.whenDefined()`, un nombre corto identifica un elemento de Framework: `'button'` corresponde a `sf-button`. Los nombres completos de los elementos de paquetes (`shop-catalog`) se conservan si figuran en sus reglas (consulta [Paquetes de componentes](#paquetes-de-componentes)).
- **Puedes esperar a una etiqueta de paquete antes de que lleguen sus reglas.** Si aún no se han registrado, `SF.whenDefined('shop-catalog')` espera tanto a `shop-catalog` como a `sf-shop-catalog`. La promesa se resuelve al definirse cualquiera de las dos. Un nombre sin guion siempre corresponde a Framework.
- Si un script posterior a `core.js` necesita llamar a `SF.RuleLoader.registerPackage()`, debe esperar primero a `await SF.ready`.

## Paquetes de componentes

Un **paquete de componentes** agrupa componentes Smart en un directorio propio con sus reglas de carga. Utiliza el mismo Loader que Framework, pero sus componentes y reglas se distribuyen por separado de `ui`. Para cargar un paquete de producto, decláralo con su nombre (consulta [Paquetes de componentes de productos](/es/guide/introduction/structure/#paquetes-de-componentes-de-productos)).

El paquete de producto `pro` cuenta con diecisiete elementos. Incluye `sf-table`, `sf-data-view`, `sf-property-view`, `sf-admin-menu`, los elementos de conversación `sf-chat-*`, las piezas del editor de correo `sf-mail-*` y `sf-content-editor`. Están fuera de `ui` y de las reglas del núcleo. Si la página los necesita, declara `pro` (consulta [Paquetes de componentes de productos](/es/guide/introduction/structure/#paquetes-de-componentes-de-productos)). La distribución compilada se publica en las versiones del repositorio `simai/ui-pro` (consulta [Distribución compilada del paquete `pro`](/es/guide/introduction/structure/#distribución-compilada-del-paquete-pro)). El ejemplo siguiente ilustra el mismo procedimiento con un paquete ficticio llamado `shop`.

Hasta el 1 de enero de 2027, Loader interpreta el nombre anterior `packages.larena` como declaración de `pro` y registra su uso en `SF.deprecations` (consulta [Paquetes de componentes de productos](/es/guide/introduction/structure/#paquetes-de-componentes-de-productos)).

El paquete sigue el estándar `simai.component-package` (consulta [Paquete de componentes (`simai.component-package`)](/es/guide/standards/map/#paquete-de-componentes-simai-component-package)) y se compila con `sf-build` (consulta [Compilar un paquete con `sf-build`](/es/guide/introduction/structure/#compilar-un-paquete-con-sf-build)). La declaración del paquete y el archivo de reglas permiten ampliar Loader con componentes propios sin modificar Framework (consulta el principio 8 de [Principios](/es/guide/introduction/principles/)). La edición vigente del estándar es la 1.1.1. El manifiesto del componente se valida con el esquema 2.5.0, el mismo que utilizan los componentes de Framework. La edición anterior, 1.0.0, fijaba el esquema 2.2.0. Los requisitos siguen siendo los mismos.

**Declaración del paquete.** Antes de cargar `core.js`, especifica dónde se encuentra cada paquete en `window.SF_BOOT_CONFIG.packages`. En este ejemplo, la página carga copias propias de Framework y del paquete `shop`:

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
  window.SF_BOOT_CONFIG = {
    packages: {
      shop: {base: '/assets/shop/smart'},
    },
  };
</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

Ten en cuenta lo siguiente:

- Loader carga `<base>/rule.js` antes de analizar el marcado por primera vez. No es preciso añadir el script de reglas a la página.
- Escribe la etiqueta del componente del paquete, por ejemplo `<shop-catalog>`, igual que cualquier otra etiqueta Smart. Loader obtiene sus archivos del directorio del paquete.
- Los componentes del paquete heredan de `SfBaseElement`. Sus textos siguen el idioma de la página, como en Framework, y vuelven a renderizarse al invocar `SF.language.use()`.

**Prefijo de los elementos de un paquete.** Los elementos nuevos utilizan el prefijo del propietario (`shop-catalog`). El prefijo `sf-` está reservado para Framework (consulta [Paquete de componentes (`simai.component-package`)](/es/guide/standards/map/#paquete-de-componentes-simai-component-package)). Loader carga las etiquetas enumeradas en las reglas del paquete. Solo una regla de paquete puede registrar una etiqueta sin `sf-`. El propio nombre de la etiqueta determina el prefijo, sin configuración adicional. `SF.create('shop-catalog')` conserva el nombre completo y `SF.create('button')` identifica el elemento `sf-button` de Framework. Los componentes trasladados de Framework a un paquete conservan sus etiquetas `sf-`, como `sf-table`, `sf-data-view`, `sf-property-view` y `sf-admin-menu` en `pro`.

Campos de la declaración:

| Campo | Función |
|:---|:---|
| Nombre (clave en `packages`) | Empieza por una letra y admite letras latinas minúsculas, dígitos y guiones. Las reglas del paquete se guardan con este nombre |
| `base` | Directorio de componentes, organizado como `distr/smart/`: `<base>/<directorio>/js/<directorio>.js` y `<base>/<directorio>/css/<directorio>.css` |
| `rule` | URL del archivo de reglas. Opcional. Por defecto se utiliza `<base>/rule.js` |

**Archivo de reglas.** Es un script convencional con una llamada a `SF.RuleLoader.registerPackage`:

```js
SF.RuleLoader.registerPackage('shop', {
  rules: {
    'cl-catalog': {
      tags: ['shop-catalog'],
      type: 'smart',
      mode: 'smart',
      js: true,
      css: true,
      relation: [{name: 'cl-icons'}, {name: 'cl-pagination'}],
    },
  },
});
```

Las reglas se escriben igual que para un componente Smart de Framework (consulta [Reglas de carga](#reglas-de-carga)). Loader asocia cada regla al nombre del paquete y carga los archivos del componente desde su directorio. Cada dependencia se resuelve en su propia ubicación: una regla de paquete que dependa de `cl-icons` obtendrá los iconos de `distr/smart/` en la distribución de Framework.

El segundo argumento de `registerPackage` también puede incluir el directorio del paquete: `{rules, base}`. Si lo indicas ahí y en la declaración de la página, prevalece la declaración de la página. Así, quien despliega el sitio elige dónde colocar los archivos.

Puedes invocar `registerPackage` después de iniciar la página. Loader volverá a examinarla para cargar los elementos que ya estuvieran en el marcado cuando llegó la regla.

**Si el paquete no se carga.** Loader no busca sus componentes entre los componentes Smart de Framework. Muestra una advertencia por regla en la consola con la etiqueta que no pudo cargar y el motivo:

- La regla identifica un paquete que la página no ha declarado.
- Falta el directorio `base` del paquete.
- El archivo de reglas no se cargó o no registró ninguna regla.

**Archivos ausentes.** Loader guarda cada ausencia junto con el nombre del paquete (`shop::cl-catalog`). Así, un `404` del paquete no oculta un archivo de Framework con el mismo nombre, ni a la inversa (consulta [Caché y versiones de las URL](#caché-y-versiones-de-las-url)).

**Idioma.** Los componentes de paquetes y los de Framework utilizan el mismo idioma de página. `SF.language.use()` cambia el idioma en ambos (consulta [Idioma de la interfaz](/es/guide/size-and-type/language/)).

**Referencia del paquete.** La distribución de Framework puede incluir la referencia legible por máquina `distr/core/contracts/packages/<nombre>.package.json`. Enumera los elementos del paquete, sus reglas, sus directorios y las dependencias de Framework de cada uno. Los archivos de los componentes se distribuyen por separado. Al emitir el recibo se comparan las reglas del paquete con esta referencia. Si existe y hay discrepancias, se rechaza el recibo (consulta [Paquetes de componentes de productos](/es/guide/introduction/structure/#paquetes-de-componentes-de-productos)).

Reglas:

- Obligatorio: declara el paquete en `SF_BOOT_CONFIG.packages` antes de `core.js`.
- Obligatorio: carga la compilación del paquete cuyo recibo indique la versión de Framework utilizada en la página (consulta [Fijar una versión](/es/guide/connection/versions/)).
- Recomendado: sirve cada compilación desde una ruta que incluya el commit del código fuente del paquete, como `/assets/pro/<commit del paquete>/smart`. Los ejemplos de la documentación siguen este patrón. Los archivos del paquete reciben la misma etiqueta de versión que los del núcleo (consulta [Caché y versiones de las URL](#caché-y-versiones-de-las-url)). Una ruta distinta garantiza direcciones nuevas.
- Mantén los archivos del paquete fuera de `distr/smart/`. Loader no los busca allí.
