---
title: "Integrar Framework en un proyecto"
description: "Cómo colocar la distribución en un proyecto, cargarla en la página y comprobar que funciona."
---

# Integrar Framework en un proyecto

Para integrar Framework basta con añadir unas etiquetas a la plantilla de la página y definir la configuración global antes de cargar Core. Aquí se describe el orden de carga, la configuración y el reparto de responsabilidades entre Framework y los componentes del proyecto.

## Integrar Framework en un proyecto

### Contenido de la distribución

`distr/` contiene cinco directorios principales:

```text
distr/
├── core/       núcleo: core.css, core.js y sus módulos, base compartida de los
│               componentes Smart (smart-base.js), fuentes y contratos
├── utility/    módulos de utilidades, organizados por módulo y punto de interrupción
├── component/  componentes convencionales, un directorio por componente
├── rule/       registro de reglas de carga (rule.json)
└── smart/      componentes Smart, un directorio por componente: script js/<nombre>.js
                y manifiesto smart.manifest.json
```

Cada estilo y script tiene una variante minimizada junto a la legible: `core/css/core.min.css` y `core/css/core.css`, `core/js/core.min.js` y `core/js/core.js`. Lo mismo se aplica a los módulos (consulta [Archivos minimizados](/es/guide/connection/loader/#archivos-minimizados)). En adelante, `core.css` y `core.js` designan cualquiera de las dos variantes.

Para obtener una distribución, usa el commit completo de la versión en `simai/ui` y comprueba la suma de su archivo tar contra el registro (consulta [Versión y registro de versión](/es/guide/connection/delivery/#versión-y-registro-de-versión)). Para utilizar una CDN, la misma versión está disponible en el paquete npm `@simai-studio/ui`. Incluye el núcleo completo y las variantes minimizadas de las utilidades, los componentes y los componentes Smart (consulta [Paquete npm](/es/guide/connection/delivery/#paquete-npm)).

Un paquete de producto compilado tiene la misma estructura que `distr/smart/`: un directorio por componente y el archivo de reglas de carga `rule.js` (consulta [Paquetes de componentes](/es/guide/connection/loader/#paquetes-de-componentes)).

Copia el directorio completo. Loader calcula las direcciones a partir de esta estructura y no podrá cargar correctamente una selección de archivos sueltos.

### Orden de carga

Añade estos tres elementos a la página, en este orden:

1. La hoja de estilo del núcleo `core.min.css`.
2. La configuración global, antes de que se ejecute el núcleo.
3. El script del núcleo `core.min.js`.

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

El núcleo lee la configuración al iniciarse. Si defines `sfPath` después de `core.js`, el núcleo ya habrá elegido otra dirección.

Carga `core.css` por separado. `core.js` no lo carga. Si falta, los módulos de utilidades y componentes pueden cargarse, pero no se aplicarán los tokens ni los estilos básicos.

`core.css` aplica a `body` el fondo `--sf-surface-page`, el color de texto `--sf-on-surface` y la tipografía predeterminada (familia, tamaño y altura de línea) en la capa `sf.base` (consulta [Capas de cascada](/es/guide/colour/cascade-layers/)). Si necesitas otro fondo o color para `body`, defínelo en la capa del proyecto.

Loader se encarga de cargar el resto de los archivos CSS y JavaScript de Framework.

SIMAI Framework solo admite páginas con codificación UTF-8
(`<meta charset="utf-8">`); otras codificaciones, como windows-1251, no
son compatibles.

### Configuración global

| Opción | Función | Valor predeterminado |
|:---|:---|:---|
| `window.sfPath` | Dirección del directorio `distr/` de la distribución | El directorio `distr/` desde el que se cargó el script del núcleo (`core/js/core.js` o `core.min.js`). Si el núcleo no puede determinar su dirección, recurre a la rama `main` sin fijar de `simai/ui` en la CDN y emite una advertencia en la consola |
| `window.sfSmartPath` | Directorio que contiene `smart/` cuando los componentes Smart se sirven fuera de `distr/smart/` | `sfPath`: los componentes Smart se obtienen de `<sfPath>/smart/` |
| `window.SF_BOOT_CONFIG` | Opciones de inicio: `preloader`, `theme` (solo admite `false`, que desactiva la selección automática del tema, consulta [Temas](/es/guide/colour/themes/#selección-del-tema-de-la-página)), `icons`, `smart`, `packages` (consulta [Paquetes de componentes](/es/guide/connection/loader/#paquetes-de-componentes)), `minified` (consulta [Archivos minimizados](/es/guide/connection/loader/#archivos-minimizados)), `spinner` (antigua opción de aspecto del indicador, que ahora tiene un solo aspecto, consulta [Indicador de actividad](/es/components/feedback/spinner/#marcado)), `cacheVersion` y `pluginListVersion` | Objeto vacío |
| `window.SF_PRELOADED` | Plan de módulos precargados (consulta [Plan precalculado para producción](/es/guide/connection/loader/#plan-precalculado-para-producción)) | Ninguno |
| `window.SF_SMART_TEMPLATE_PATH` | Directorio de plantillas externas del proyecto para componentes Smart (consulta [Componentes propios del proyecto](#componentes-propios-del-proyecto)) | `/local/smart/templates` |

Ten en cuenta estos detalles de la carga.

**Normalmente puedes omitir `sfSmartPath`.** Loader busca los componentes Smart en `<sfPath>/smart/`, donde los coloca la distribución `ui`. Solo hace falta definir la variable si los sirves desde otro lugar. Un valor vacío equivale a omitirla. Los componentes de paquetes utilizan la dirección que declares para el paquete (consulta [Paquetes de componentes](/es/guide/connection/loader/#paquetes-de-componentes)).

**Los módulos del núcleo se cargan desde el mismo directorio que `core.js`.** El pequeño script inicial carga las reglas, Loader y la base compartida de los componentes Smart desde su directorio y en su mismo formato: `core.min.js` carga módulos minimizados y `core.js` carga módulos legibles. Loader obtiene las utilidades y los componentes desde `sfPath`. Si `core.js` y `sfPath` apuntan a distribuciones distintas, la página mezclará dos versiones de Framework. Haz que ambas direcciones apunten al mismo `distr/`.

**Para una copia propia, usa el identificador de versión como etiqueta de caché.** `cacheVersion` y `pluginListVersion` aceptan cualquier cadena no vacía. Loader las compara literalmente con los valores guardados en `localStorage` (consulta [Caché y versiones de las URL](/es/guide/connection/loader/#caché-y-versiones-de-las-url)). Para una copia propia, asigna a ambas el identificador de la distribución, por ejemplo `ui-87018fb0417e`. Al actualizarlo, Loader vacía las listas de módulos guardadas y añade el nuevo parámetro `sf_v` a las URL de los módulos.

```html
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
  window.SF_BOOT_CONFIG = {
    cacheVersion: 'ui-87018fb0417e',
    pluginListVersion: 'ui-87018fb0417e',
  };
</script>
```

**`sfPath` es opcional.** En su ausencia, el núcleo deduce `distr/` de la URL de su script: `…/distr/core/js/core.js` da `…/distr/`. Si la página carga `core.js` desde npm, obtiene los módulos de esa misma versión. Si utiliza una copia propia, los obtiene de esa copia. Los ejemplos indican `sfPath` explícitamente para que se vea de dónde proceden los módulos y se pueda verificar la versión. Es obligatorio definirlo cuando el núcleo está fuera de `distr/core/js/`, por ejemplo, cuando se integra en un archivo del proyecto o cambia de nombre.

Si falta `sfPath` y tampoco es posible determinar la URL del script, el núcleo obtiene los archivos de la rama `main` de `simai/ui` en la CDN. La advertencia de la consola sobre la rama sin fijar empieza así:

```text
SIMAI Framework: window.sfPath is not set and Core could not tell where it was loaded from, …
```

La rama `main` no identifica una versión y `simai/ui` supera el tamaño que jsDelivr admite al servir un repositorio de GitHub. La dirección puede devolver solo parte de los archivos. Si ves la advertencia, asigna a `sfPath` la URL de tu copia de `distr/` o la del paquete npm con una versión exacta (consulta [CDN o copia propia](#cdn-o-copia-propia)). También se aplica a los ejemplos en marcos integrados: cada documento tiene su propio `sfPath`.

Un `sfPath` relativo se resuelve a partir de la dirección base del documento, incluido el efecto de la etiqueta `<base>`.

### CDN o copia propia

| Método | Cuándo utilizarlo |
|:---|:---|
| CDN con el paquete npm `@simai-studio/ui` y su versión exacta | Primeros pasos, prototipos y documentación |
| Copia de la distribución en el proyecto | Proyectos en producción que requieren una caché propia e independencia de una CDN externa |

Para servir una copia propia, coloca todo el directorio `distr/` de una única versión en un directorio público, por ejemplo `public/assets/simai-framework/ui/distr/`. Conserva sus archivos sin modificarlos ni mezclarlos con los de otras versiones.

Obtén la copia de `simai/ui` usando el commit completo de la versión. Antes de extraer el archivo en el directorio público del proyecto, compara su suma con `runtime_sources.core.archive_sha256` del registro de versión (consulta [Versión y registro de versión](/es/guide/connection/delivery/#versión-y-registro-de-versión)). El registro está en la rama `main` del repositorio. El campo `runtime.ui.sha256` de [`/ai/framework-lock.json`](/ai/framework-lock.json) de este sitio también contiene la suma:

```bash
git clone https://github.com/simai/ui.git simai-ui
git -C simai-ui archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | shasum -a 256
# Debe coincidir con runtime_sources.core.archive_sha256 en simai-ui/contracts/releases/ui-87018fb0417e.lock.json
# y con runtime.ui.sha256 en /ai/framework-lock.json de este sitio
mkdir -p public/assets/simai-framework/ui
git -C simai-ui archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | tar -x -C public/assets/simai-framework/ui
```

El resultado queda en `public/assets/simai-framework/ui/distr/`.

Si usas una CDN, la página carga los archivos del paquete npm `@simai-studio/ui`. Incluye la versión del paquete en las tres direcciones:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.css">
<script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.js"></script>
```

`5.20261213.2224` es la versión npm de `ui-87018fb0417e`. Para conocer la de otra distribución y cómo obtenerla a partir del commit, consulta [Paquete npm](/es/guide/connection/delivery/#paquete-npm). unpkg sirve el mismo paquete mediante URL como `https://unpkg.com/@simai-studio/ui@5.20261213.2224/distr/`. Encontrarás una página completa en [Página con Core](/es/guide/introduction/quick-start/#una-página-con-core).

El paquete npm contiene únicamente los módulos minimizados de utilidades, componentes y componentes Smart, sin copias `.gz`. Puedes cargar el núcleo desde la CDN en cualquiera de sus variantes. El modo de depuración (`?sf-debug`, `data-sf-debug`, `minified: false`) también funciona desde npm, pero Loader utiliza el módulo minimizado cuando falta el legible. Los módulos legibles están en la distribución completa para alojar en tu servidor (consulta [Archivos minimizados](/es/guide/connection/loader/#archivos-minimizados)). Los paquetes de producto se incluyen en la distribución del producto y se declaran como paquetes (consulta [Paquetes de componentes](/es/guide/connection/loader/#paquetes-de-componentes)).

En un sitio estático, añade estas etiquetas al HTML. En una aplicación web, colócalas en la plantilla compartida de las páginas. Framework no requiere integración específica en el servidor.

Si sirves una copia propia, puedes asignar una caché prolongada a los archivos de distribución: Loader añade una etiqueta de versión a las URL de los módulos (consulta [Caché y versiones de las URL](/es/guide/connection/loader/#caché-y-versiones-de-las-url)). Utiliza una caducidad corta para el documento HTML que selecciona la distribución.

### Comprobar la integración

1. En la pestaña Network, comprueba que no haya respuestas `404` y que todos los archivos de Framework se carguen desde la dirección fijada.
2. En Console, comprueba que no haya errores de carga ni advertencias sobre la rama `main` sin fijar. Si utilizas una CDN, todas las direcciones de Framework deben contener la misma versión de `@simai-studio/ui`.
3. `window.SF?.Loader` devuelve el cargador.
4. Revisa las páginas principales en anchos de móvil y escritorio, tanto con el tema claro como con el oscuro.
5. Registra el identificador de versión y el recibo de cada paquete junto a las demás dependencias del proyecto.

## Componentes propios del proyecto

Puedes crear componentes propios sobre Framework. **Framework proporciona la base y el proyecto se encarga de sus archivos.**

Loader solo conoce las reglas de Framework y de los paquetes declarados. Busca archivos en la distribución y en los directorios de esos paquetes (consulta [Paquetes de componentes](/es/guide/connection/loader/#paquetes-de-componentes)). El proyecto se encarga de cargar los componentes propios que no estén empaquetados. Mantén sus archivos fuera de `distr/` (consulta [Código fuente y archivos compilados](/es/guide/connection/delivery/#código-fuente-y-archivos-compilados)).

Opciones para el proyecto:

- **Crear un componente Smart.** El script del proyecto espera a `await SF.ready`, invoca `SF.loadSmartBase()`, define una clase que herede de `SF.smart.SfBaseElement` y la registra con una etiqueta propia, por ejemplo `ProjectGreeting.define('project-greeting')`. El proyecto carga el script. Usa un prefijo propio para la etiqueta: `sf-` se reserva para Framework y podría coincidir con un componente futuro. `SF.whenDefined()` y `SF.create()` añaden `sf-` a los nombres que no figuran en las reglas de los paquetes (consulta [Paquetes de componentes](/es/guide/connection/loader/#paquetes-de-componentes)). Por eso, para esperar a una etiqueta propia, usa `customElements.whenDefined('project-greeting')`. Si Loader debe cargar el componente al detectar su etiqueta, distribúyelo en un paquete (consulta [Paquetes de componentes de productos](/es/guide/introduction/structure/#paquetes-de-componentes-de-productos)).
- **Usar una plantilla externa para un componente Smart de Framework.** Para cambiar su aspecto conservando el comportamiento, crea una plantilla en un directorio del proyecto e indica la ruta en `window.SF_SMART_TEMPLATE_PATH`. Así, `<sf-button template="compact">` cargará `<directorio>/button/compact/index.js`. La plantilla se ejecuta como código de confianza del proyecto.
- **Crear un componente convencional con clases de Framework.** Combina utilidades y clases de componentes en el marcado. Loader cargará lo que se utilice.

Para crear componentes Smart y plantillas, consulta [Un directorio por componente](/es/guide/smart-components/folder/#un-directorio-por-componente), [Dónde se crean los componentes](/es/guide/smart-components/folder/#dónde-se-crean-los-componentes) y [Marcado y plantillas](/es/guide/smart-components/markup/).
