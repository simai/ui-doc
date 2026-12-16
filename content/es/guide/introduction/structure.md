---
title: "Estructura de Framework"
description: "SIMAI Framework se desarrolla en un único lugar y llega a los proyectos en distribuciones listas para usar."
---

# Estructura de Framework

Framework comprende el código fuente, las distribuciones compiladas, las versiones publicadas, los paquetes de componentes de productos, el Loader y la documentación. Esta página explica qué contiene cada parte y cómo se relacionan.

## Código fuente y distribuciones

Framework se desarrolla en un único lugar y llega a los proyectos en distribuciones listas para usar.

| Repositorio | Función | ¿Se edita manualmente? |
|:---|:---|:---|
| [`simai/ui-source`](https://github.com/simai/ui-source) | Fuentes de Core, Loader, utilidades, componentes, componentes Smart y puertos de la aplicación anfitriona, con sus contratos y pruebas | Sí, es el único lugar donde se modifica Framework |
| [`simai/ui-builder`](https://github.com/simai/ui-builder) | Compilaciones reproducibles de distribuciones y paquetes a partir de las fuentes mediante [`sf-build`](#compilar-un-paquete-con-sf-build) | Sí |
| [`simai/ui`](https://github.com/simai/ui) | Distribución de Framework: núcleo, Loader, utilidades, componentes, componentes Smart y reglas de carga (directorio `distr/`) | No, se genera |
| [`@simai-studio/ui`](https://www.npmjs.com/package/@simai-studio/ui) (npm) | La misma versión como paquete npm para CDN, con el núcleo completo y los módulos minificados. Consulta [Paquete npm](/es/guide/connection/delivery/#paquete-npm). | No, se publica desde `ui` |
| [`simai/ui-doc`](https://github.com/simai/ui-doc) | Documentación pública | Sí |

La distribución `ui` contiene cuanto necesita la página. **Core** (`distr/core`) proporciona los estilos del núcleo, los tokens, los temas, el Loader y la base compartida de los componentes Smart (`core/js/smart-base.js`, una sola copia por página). Los directorios contiguos contienen utilidades (`distr/utility`), componentes (`distr/component`), reglas de carga (`distr/rule`) y componentes Smart (`distr/smart`). Los componentes Smart requieren Core.

`ui` se genera al compilar las fuentes. La siguiente compilación sobrescribiría cualquier modificación manual de la distribución.

Cada versión de `ui` se publica también como paquete npm `@simai-studio/ui`. La versión de npm se calcula a partir de la fecha y hora del commit que identifica la distribución. Consulta [Paquete npm](/es/guide/connection/delivery/#paquete-npm).

Los componentes Smart específicos de un producto se mantienen y distribuyen con ese producto. Consulta [Paquetes de componentes de productos](#paquetes-de-componentes-de-productos).

## Versiones

Cada **versión** de `ui` corresponde a una compilación verificada como conjunto: núcleo, utilidades, componentes y componentes Smart. Su identificador tiene el formato `ui-<revisión>`, con los primeros 12 caracteres del commit de compilación en `ui`. El registro se encuentra en `contracts/releases/ui-<revisión>.lock.json`. El identificador no es una etiqueta de Git. Utiliza el commit completo del registro al crear direcciones o fijar la versión del proyecto. Consulta [Versión y registro de versión](/es/guide/connection/delivery/#versión-y-registro-de-versión).

El proyecto fija la versión completa. La rama `main` y la referencia `latest` pueden cambiar sin aviso. Consulta [Qué es una distribución](/es/guide/connection/delivery/), [Fijar una versión](/es/guide/connection/versions/) y [Actualizar un proyecto](/es/guide/connection/updating/#actualizar-un-proyecto).

## Paquetes de componentes de productos

**Cada componente se mantiene junto a su responsable.** Framework incluye componentes de uso general. El repositorio público `simai/ui-pro` (SIMAI Pro) mantiene los componentes Smart avanzados de administración y conversaciones que comparten varios productos de SIMAI. Los productos reciben estos componentes como compilaciones de un **paquete de producto**. El paquete actual, `pro`, incluye los elementos administrativos `sf-table`, `sf-data-view`, `sf-property-view` y `sf-admin-menu`; los de conversación `sf-chat-window`, `sf-thread-list`, `sf-message-log`, `sf-chat-message`, `sf-chat-composer` y `sf-chat-interlocutor`; y las piezas del editor de correo `sf-mail-*` y `sf-content-editor`. Figuran en la referencia de componentes Smart. La confirmación de cambios `sf-confirm-change` forma parte de Framework. Las fuentes del paquete se encuentran en `components` del repositorio público `simai/ui-pro`. Se puede elegir entre las licencias PolyForm Small Business 1.0.0 y PolyForm Noncommercial 1.0.0, o solicitar una licencia comercial de SIMAI. En Larena se aplica la licencia de Larena. El paquete cumple el estándar [`simai.component-package`](/es/guide/standards/map/#paquete-de-componentes-simai-component-package) y utiliza únicamente los puntos de extensión declarados en el octavo de los [principios](/es/guide/introduction/principles/). La edición vigente del estándar, 1.1.1, fija el esquema de manifiesto 2.5.0. La edición histórica 1.0.0 fijaba el esquema 2.2.0. Los requisitos son los mismos.

El paquete se llamaba `larena`. Hasta el 2027-01-01, el Loader acepta `SF_BOOT_CONFIG.packages.larena` como declaración del paquete `pro`, con la misma base y reglas, y registra cada declaración en `SF.deprecations`. Las mismas compilaciones con el nombre antiguo se encuentran en las versiones `larena-<12>` de `simai/larena-ui`.

Así se organiza un paquete de producto:

- **Ubicación de las fuentes.** El paquete puede estar en la raíz del repositorio de interfaz del producto o en un subdirectorio. Sigue la estructura de Framework: un directorio `src/smart/<directorio>/` por componente con punto de entrada `index.js`, regla `rule.js`, manifiesto `smart.manifest.json`, plantillas y estilos. Consulta [Un directorio por componente](/es/guide/smart-components/folder/#un-directorio-por-componente). `tests/` contiene las pruebas. La compilación toma del paquete solo `src/`, `tests/` y `docs/`. Ejemplo completo con un único componente:

  ```text
  acme-ui/
  framework.lock.json              revisión de Framework fijada para el paquete
  sf-build.config.json             configuración de compilación
    src/smart/acme-counter/
      index.js                     clase del componente
      rule.js                      regla de carga
      smart.manifest.json          manifiesto
      js/templates/default.js      plantilla integrada
      js/templates/default.css     estilos de la plantilla
  tests/acme-counter.test.mjs      pruebas del paquete
  ```

El contenido de los archivos se describe más abajo y en [Directorio del componente y manifiesto](/es/guide/smart-components/folder/). La [referencia del directorio](/es/guide/smart-components/folder/) detalla la estructura.
- **Importaciones y estilos.** El componente importa Framework mediante rutas relativas, igual que los componentes del propio Framework. La clase base es la exportación predeterminada de `smart-base`. Las demás exportaciones tienen nombre:

  ```js
  import SfBaseElement from '../../core/js/smart-base';
  import {pageText} from '../../core/js/page-language';
  import {html} from 'lit';
  ```

`import {SfBaseElement} from '../../core/js/smart-base'` permite compilar, pero no funciona: el módulo no define esa exportación y el elemento no se registra. El compilador superpone el paquete a las fuentes de Framework para resolver las rutas relativas. Los módulos de la base compartida (`lit` y sus directivas, `smart-base`, `page-language`, `position` y `control-spacing`) se obtienen de la base común de la página, por lo que no se incluyen en el archivo del componente. Consulta [Base compartida de los componentes Smart](/es/guide/connection/loader/#base-compartida-de-los-componentes-smart). Las demás importaciones se incorporan al archivo generado.

Los estilos se guardan junto a la plantilla (`js/templates/default.css`). La plantilla los importa mediante `import './default.css'` y la regla declara `css: true`. El resultado se publica en `<directorio>/css/<directorio>.css`. Utiliza las capas de Framework: `@layer sf.components` para la presentación y `@layer sf.states` para los estados. Consulta [Capas de la cascada](/es/guide/colour/cascade-layers/).
- **Dependencia fijada.** En la raíz del paquete, `framework.lock.json` fija la revisión exacta de las fuentes de Framework. Los componentes utilizan la clase base, los módulos auxiliares y los renderizadores de campos de esa revisión concreta. Un paquete solo puede añadir archivos, nunca sustituir un archivo de Framework.

  ```json
  {
    "schema": "simai.framework.product-package-source-lock.v1",
    "package": "shop",
    "source": {
      "repository": "simai/ui-source",
      "revision": "39688984276b8cce34ef32fbf382f658c6909503"
    }
  }
  ```

  `schema` debe contener exactamente la cadena indicada. `source.repository` siempre es `simai/ui-source` y `source.revision` es el commit completo de las fuentes de la versión elegida (campo `build_inputs.source.commit` del [registro de versión](/es/guide/connection/delivery/#versión-y-registro-de-versión)). En el ejemplo corresponde a `ui-87018fb0417e`. `package` es opcional. Si se indica, debe coincidir con el nombre del paquete en la compilación. No se leen otros campos.
- **Regla del componente.** `src/smart/<directorio>/rule.js` registra una única regla `cl-<directorio>` mediante datos simples, sin expresiones regulares, funciones ni un campo `package`:

  ```js
  SF.RuleLoader['cl-catalog'] = {
    tags: ['shop-catalog'],
    type: 'smart',
    mode: 'smart',
    js: true,
    css: true,
    relation: [{name: 'cl-icons'}, {name: 'cl-pagination'}],
  };
  ```

En `relation` enumera todos los elementos de Framework que representa el componente. Incluye componentes Smart, como `cl-icons` para `<sf-icon>`, y los componentes convencionales cuyas clases usa la plantilla, como `buttons` para `sf-button` o `icons` para las clases `sf-icon`. Los nombres proceden del campo `name` de `distr/rule/rule.json` de la versión. Si falta una relación, los estilos del componente convencional solo se cargan cuando la página ya contiene ese componente. En una página vacía, los botones del paquete quedarían sin estilos.

`sf-build package` y `sf-build verify package` avisan de cada elemento que se representa sin declarar la relación correspondiente y sugieren cuál añadir. Detectan etiquetas en plantillas, elementos creados con `createElement` o `SF.create` y descripciones `component: {type: …}`. No avisan si el componente carga el elemento explícitamente mediante `SF.Loader.ensureSmartElementLoaded`. La advertencia no detiene la compilación.

La compilación reúne estos archivos en un archivo de reglas del paquete. Consulta [Paquetes de componentes](/es/guide/connection/loader/#paquetes-de-componentes).
- **Nombres de los elementos.** Los elementos nuevos llevan el prefijo del responsable, como `shop-catalog`, en lugar del prefijo reservado `sf-`. El Loader carga cualquier etiqueta declarada en la regla de un paquete. Solo las reglas de paquetes pueden registrar etiquetas sin `sf-`, por lo que Framework conserva su espacio de nombres. Un componente trasladado desde Framework conserva su nombre `sf-` según [el estándar de paquetes](/es/guide/standards/map/#paquete-de-componentes-simai-component-package). De ahí los nombres `sf-table`, `sf-data-view`, `sf-property-view` y `sf-admin-menu` de `pro`. Nombra el directorio igual que la etiqueta, con el prefijo del responsable (`acme-counter`). La regla se llamará `cl-acme-counter` y evitará colisiones.
- **Pruebas.** `sf-build` no ejecuta las pruebas del paquete. Antes de utilizar la distribución, el paquete debe ejecutar sus pruebas y comprobaciones de navegador contra la revisión fijada y su propia compilación. En el directorio de trabajo, `wave-1/overlay` contiene las fuentes de Framework con `src/`, `tests/` y `docs/` del paquete superpuestos. Los parámetros `--workspace` y `--keep-workspace` permiten conservarlo; consulta [Compilar un paquete con `sf-build`](#compilar-un-paquete-con-sf-build). Las pruebas utilizan las mismas rutas que las de Framework. Escríbelas en `tests/*.test.mjs` con el ejecutor integrado de Node.js. Puesto que `wave-1/overlay/tests/` también contiene las pruebas de Framework, selecciona los archivos del paquete por su prefijo: `node --test tests/acme-*.test.mjs`. Para validar los manifiestos ejecuta `node scripts/sf-contract.mjs build` en ese mismo árbol. Un código 0 confirma que todos cumplen el esquema. El compilador ya ha instalado las dependencias, por lo que puedes ejecutar las pruebas y `sf-contract` sin instalarlas otra vez. La prueba mínima comprueba el manifiesto:

  ```js
  // tests/acme-counter.test.mjs
  import test from 'node:test';
  import assert from 'node:assert/strict';
  import {readFileSync} from 'node:fs';

  test('acme-counter declares its tag', () => {
    const manifest = JSON.parse(readFileSync('src/smart/acme-counter/smart.manifest.json', 'utf8'));
    assert.equal(manifest.custom_element, 'acme-counter');
  });
  ```
- **Compilación.** [`sf-build`](#compilar-un-paquete-con-sf-build), del repositorio `ui-builder`, superpone el paquete a la revisión fijada de las fuentes y lo compila dos veces. Los resultados deben ser idénticos byte a byte. El directorio `smart/` contiene un directorio por componente con `<directorio>/js/<directorio>.js`, `<directorio>/css/<directorio>.css` si hay estilos, las variantes `.min.js` y `.min.css` que carga el Loader por defecto, y el archivo general de reglas `rule.js`. Los archivos generados solo se obtienen mediante compilación y no se editan a mano.
- **Distribución.** El producto incluye `smart/` en su distribución junto con la versión de Framework utilizada para compilar el paquete. No existe un repositorio separado de compilaciones ni se guardan en Git los archivos generados. La compilación de `pro` se distribuye con Larena o en las publicaciones de `simai/ui-pro`, junto a sus fuentes. El recibo indica qué versión de Framework requiere; consulta [Distribución compilada del paquete `pro`](#distribución-compilada-del-paquete-pro). La página registra el paquete en el Loader con el nombre del producto: `SF_BOOT_CONFIG.packages.<nombre> = {base: '<ruta>/smart'}`. El Loader obtiene `<base>/rule.js` automáticamente; consulta [Paquetes de componentes](/es/guide/connection/loader/#paquetes-de-componentes). Durante el despliegue, un script coloca `smart/` en una ruta que incluye la revisión del recibo (`package_source.revision`) y escribe esa ruta en la configuración o en la plantilla que emite `SF_BOOT_CONFIG`. Así la ruta publicada y el recibo cambian a la vez.
- **Recibo del paquete.** Cada compilación incluye un recibo que el proyecto utiliza para fijar el paquete. Su formato se explica a continuación.
- **Licencia.** Los componentes del paquete utilizan la licencia del producto. Framework (`ui`) se distribuye bajo Apache 2.0. Consulta [Principios](/es/guide/introduction/principles/).

El **recibo del paquete** es `package-receipt.json`. El nombre de formato `simai.framework.product-package-receipt` se guarda en `schema_id` (no en `schema`) y la versión mayor, en `schema_version`. El recibo identifica qué se compiló, sobre qué base, con qué herramientas y con qué resultado:

| Campo | Contenido |
|:---|:---|
| `package` | Nombre del paquete |
| `loader` | Cómo declarar el paquete en la página: `SF_BOOT_CONFIG.packages.<nombre>.base`, el directorio `smart` y el archivo de reglas `smart/rule.js` |
| `package_source` | Repositorio, revisión, ruta del directorio del paquete y árbol Git de ese directorio |
| `licence` | Licencia del paquete `{ref}`: valor de `license` en el `package.json` del directorio del paquete en la revisión compilada. Admite un identificador SPDX, `LicenseRef-…` o una expresión SPDX. Para `pro` es `{"ref": "PolyForm-Small-Business-1.0.0 OR PolyForm-Noncommercial-1.0.0 OR LicenseRef-SIMAI-Commercial"}`. Para obtener un recibo, el paquete debe incluir un `package.json` con un campo `license` distinto de `UNLICENSED` |
| `framework` | Revisión del código fuente de Framework y versión `ui-<revisión>` compilada a partir de ella (`null` si no existe) |
| `builder` | Revisión de la herramienta de compilación e indicación de si el árbol de trabajo está limpio |
| `node` | Versión de Node.js utilizada para compilar |
| `output` | Número de archivos, suma de comprobación de la lista completa de archivos (`manifest_sha256`), nombre y suma del archivo `package-<nombre>.tar` (`archive_sha256`) |
| `required_files` | Archivos obligatorios: archivo de reglas, script de cada componente y sus estilos si la regla los declara. Se indica el SHA-256 y el tamaño de cada archivo |
| `inventory` | Número de componentes y reglas. Para cada etiqueta indica la regla, el directorio, la presencia de JS y CSS y las dependencias |
| `package_reference` | Resultado de comparar el paquete con su referencia en la versión de Framework: objeto `{path, release, status}`, donde `status` puede ser `agrees`, `absent`, `no-release` o `not-checked`. El valor `absent` es normal cuando la versión de Framework aún no incluye una referencia para un paquete nuevo. La compilación emite una advertencia |
| `files` | SHA-256 y tamaño de cada archivo del paquete |
| `claims` | `production_ready: false` indica que el recibo no certifica que el paquete esté listo para producción |

El comando `sf-build package` compila el paquete dos veces, emite el recibo y coloca en el directorio de salida el directorio compilado `smart/`, `package-receipt.json` y el archivo reproducible `package-<nombre>.tar`. Consulta [Compilar un paquete con `sf-build`](#compilar-un-paquete-con-sf-build).

Ten en cuenta lo siguiente:

- Solo se emite un recibo si la compilación supera las comprobaciones y los resultados de ambas pasadas coinciden byte por byte.
- Con `--ui`, el recibo también contrasta el paquete con la versión de Framework. Cada dependencia de una regla debe apuntar a otra regla del paquete o de esa versión, las etiquetas del paquete deben ser distintas de las de Framework y la referencia del paquete en la distribución (`distr/core/contracts/packages/<nombre>.package.json`), si existe, debe coincidir con las reglas. Si falta la referencia, la compilación emite una advertencia y continúa.
- El proyecto fija conjuntamente la versión de Framework y la del paquete (consulta [Cómo fijar una versión](/es/guide/connection/versions/)). Registra los campos `package`, `package_source.revision`, `framework.release`, `output.manifest_sha256` (o `output.archive_sha256`) y las sumas de `required_files` que aparecen en el recibo. Durante la verificación, el proyecto contrasta estos valores con los archivos que sirve el servidor.
- Para actualizar el paquete, primero se publica la nueva versión de Framework. Después se indica la revisión del código fuente de esa versión en el archivo `framework.lock.json` del paquete, se ejecutan sus pruebas, se vuelve a compilar y se obtiene otro recibo.

Framework conserva los puertos del host con sus conjuntos de pruebas, los renderizadores de campos y las piezas del editor de composición. Los componentes de producto acceden a los datos mediante un puerto público de Framework (consulta [Puerto](/es/guide/smart-components/data/#puerto) y [Puertos y conjuntos de pruebas](/es/guide/standards/ports/)). Así, la aplicación puede implementar y probar su propio host siguiendo un contrato público.

### Compilar un paquete con `sf-build`

**`sf-build`** compila tanto Framework como los paquetes de componentes. Se encuentra en el repositorio `ui-builder` e incluye una interfaz de línea de comandos (`bin/sf-build.js`) y una API para Node.js (`libs/api.js`). La interfaz interpreta los argumentos e invoca las mismas funciones de la API. Ambas producen el mismo resultado.

**Acceso.** Los repositorios `ui-builder` y `ui-source` son públicos y se distribuyen bajo la licencia Apache 2.0, al igual que `ui`. Para compilar un paquete se necesitan ambas copias de trabajo (consulta «Requisitos de ejecución» más abajo). A partir de `ui-82fc0ba882ba`, el paquete se puede compilar con el código fuente público: las revisiones correspondientes están en `simai/ui-source`. Las revisiones anteriores se conservan en un archivo histórico privado. Para compilar un paquete para una de esas versiones, solicita acceso al equipo de Framework.

`sf-build` comprueba la estructura del paquete, las reglas, la reproducibilidad y el recibo. Las pruebas del propio paquete deben verificar que los manifiestos de componentes cumplen el esquema 2.5.0 fijado por el estándar del paquete (requisito `manifest-conforms`, consulta [Paquete de componentes (`simai.component-package`)](/es/guide/standards/map/#paquete-de-componentes-simai-component-package)).

**Comandos**

| Comando | Función | Contenido de `--out` |
|:---|:---|:---|
| `sf-build package` | Compila el paquete dos veces con la revisión del código fuente de Framework fijada en `framework.lock.json`, compara los resultados y emite el recibo | `smart/…`, `package-receipt.json`, `package-<nombre>.tar` |
| `sf-build framework` | Compila dos veces Core, los componentes, las utilidades y los componentes Smart de la copia de trabajo de `ui-source` y compara los resultados | `core/`, `component/`, `utility/`, `smart/` y el informe `build-report.json` |
| `sf-build verify package`, `sf-build verify framework` | Compila dos veces y compara los resultados | Sin archivos de salida. Con `--workspace` se conservan ambas compilaciones |
| `sf-build receipt --report <report.json>` | Emite un recibo a partir del informe de una compilación del paquete ya verificada | Con `--out`, lo mismo que `sf-build package` |

`sf-build --help` enumera todos los parámetros. Los principales son `--config`, `--name`, `--package-root`, `--package-revision`, `--package-repository`, `--ui-source`, `--ui`, `--out`, `--replace-out`, `--workspace`, `--keep-workspace` y `--json`.

**Archivo de configuración `sf-build.config.json`**

El producto guarda `sf-build.config.json` junto al directorio del paquete o en la raíz del repositorio (formato `simai.sf-build.config`, esquema `schemas/sf-build.config.v1.schema.json` de `ui-builder`). Este ejemplo compila el paquete `acme` desde `resources/ui`:

```json
{
  "schema": "simai.sf-build.config.v1",
  "package": { "name": "acme", "kind": "components", "path": "resources/ui" },
  "framework": { "source": "../ui-source" },
  "out": "public/vendor/acme-ui"
}
```

| Campo | Obligatorio | Función |
|:---|:---|:---|
| `schema` | Sí | Nombre del formato `simai.sf-build.config` con su etiqueta de versión, como en el ejemplo (consulta [Nombres y versiones](/es/guide/standards/map/#nombres-y-versiones)) |
| `package.name` | Sí | Nombre del paquete. Es la clave en `SF_BOOT_CONFIG.packages` y el nombre que registra el archivo de reglas. Admite letras latinas minúsculas, dígitos y guiones, y debe empezar por una letra |
| `package.kind` | Sí | Tipo de paquete: `components` identifica un paquete de componentes |
| `package.path` | No | Directorio del paquete (contiene `framework.lock.json` y `src/smart/<directorio>/`). Por defecto se usa el directorio del archivo de configuración |
| `package.revision` | No | Commit del repositorio del paquete que se va a compilar. Por defecto es `HEAD`. La compilación solo lee los archivos registrados en ese commit |
| `package.repository` | No | Identificador del repositorio para el recibo, por ejemplo `simai/acme`. Por defecto se obtiene del remoto `origin` en GitHub |
| `framework.source` | No | Copia de trabajo de `ui-source` que contiene la revisión indicada en el `framework.lock.json` del paquete |
| `framework.ui` | No | Copia de trabajo de `ui`. El recibo identifica la versión compilada a partir de la revisión fijada y contrasta el paquete con ella. La búsqueda usa los registros de versiones del árbol de trabajo. Usa un commit que ya contenga el registro, en la rama `main` actual (consulta [Versión y registro de versión](/es/guide/connection/delivery/#versión-y-registro-de-versión)) |
| `out` | No | Directorio de salida |
| `workspace` | No | Directorio para las dos compilaciones. Debe ser nuevo en cada ejecución y quedar fuera de `ui-builder`, del repositorio del paquete y de `ui-source`. Por defecto se usa un directorio temporal |

Reglas del archivo de configuración:

- El esquema rechaza archivos con campos adicionales.
- Las rutas relativas se resuelven desde el directorio del archivo.
- Los parámetros de la línea de comandos o de la API tienen prioridad sobre las variables de entorno (`SF_BUILD_UI_SOURCE`, `SF_BUILD_UI`), que a su vez tienen prioridad sobre el archivo. Así, el servidor de compilación puede indicar sus propias copias de trabajo sin modificar el archivo.
- Sin `--config`, los comandos `package` y `verify package` usan `sf-build.config.json` si existe en el directorio actual.

**Directorio de salida `--out`**

`--out` (o el campo `out`) indica dónde se guarda el resultado. Para un paquete contiene:

- `smart/`. Incluye los componentes compilados (`smart/<directorio>/js/<directorio>.js`, `smart/<directorio>/css/<directorio>.css`) y el archivo de reglas `smart/rule.js`. La página declara este directorio como `SF_BOOT_CONFIG.packages.<nombre>.base` (consulta [Paquetes de componentes](/es/guide/connection/loader/#paquetes-de-componentes)).
- `package-receipt.json`. Es el recibo del paquete (consulta [Paquetes de componentes de productos](#paquetes-de-componentes-de-productos)).
- `package-<nombre>.tar`. Es el archivo reproducible de la misma compilación.

Reglas del directorio de salida:

- La compilación prepara el resultado en un directorio temporal adyacente. Verifica las sumas de comprobación del recibo antes de mover el resultado a `--out`.
- Para reemplazar un `--out` que contiene archivos, hay que indicar `--replace-out` y el directorio debe contener un archivo generado por `sf-build` (`package-receipt.json` o `build-report.json`). La herramienta conserva los directorios ajenos.
- `--out` no puede contener la herramienta de compilación, el directorio del paquete ni la copia de trabajo de `ui-source`. Tampoco puede estar dentro del directorio de trabajo de la compilación.
- El directorio de trabajo `--workspace` debe ser nuevo y estar fuera de `ui-builder`, de todo el repositorio del paquete y de `ui-source`. Si está dentro del repositorio del paquete (por ejemplo, en `build/` junto al código fuente), la herramienta devuelve el código `2` (`USAGE`) y el mensaje `workspace root must be outside the builder, the package repository and ui-source`.
- `sf-build package` requiere `--out` o `--workspace`. Sin `--out`, la compilación y el recibo quedan en el directorio de trabajo.
- Tras una ejecución correcta que guarda el resultado en `--out`, la herramienta elimina el directorio de trabajo temporal. Si se produce un error, lo conserva para facilitar el diagnóstico.

**Resultado con `--json`**

Con `--json`, el comando escribe en la salida estándar un único documento JSON en formato `simai.sf-build.result`. La API de Node.js devuelve el mismo objeto. Sin `--json`, el comando escribe el progreso en la salida de errores y al final muestra un resumen.

| Campo | Significado para el proceso que invoca la compilación |
|:---|:---|
| `status` | `PASS` o `FAIL`. Es el único indicador de éxito |
| `exit_code` | Código de salida (consulta la tabla siguiente) |
| `error` | `null` cuando la operación termina correctamente. En caso de error, `{code, message}` explica la causa |
| `out.runtime` | Ruta a `<out>/smart`. El producto sirve este directorio como `SF_BOOT_CONFIG.packages.<nombre>.base` |
| `out.receipt` | Ruta a `<out>/package-receipt.json`, el recibo que fija el producto |
| `out.archive` | Ruta al archivo `package-<nombre>.tar` |
| `output.manifest_sha256`, `output.archive_sha256` | Sumas de comprobación de la lista de archivos y del archivo tar. Coinciden con las del recibo |
| `framework.release` | Versión de Framework compilada con la revisión fijada, o `null` si no se ha identificado |
| `package_reference` | Resultado de la comparación con la referencia del paquete en la versión (consulta [Paquetes de componentes](/es/guide/connection/loader/#paquetes-de-componentes)) |
| `warnings` | Advertencias que no interrumpieron la compilación |

**Códigos de salida**

| Código | Resultado | `error.code` |
|:---|:---|:---|
| `0` | Ambas compilaciones coinciden, se ha emitido el recibo y se ha guardado el resultado | — |
| `1` | La compilación falló o los resultados de las dos compilaciones difieren | `BUILD_FAILED`, `NOT_REPRODUCIBLE`, `OUTPUT_MISMATCH` |
| `2` | Error en los parámetros, el archivo de configuración o el directorio de salida | `USAGE`, `CONFIG_INVALID`, `KIND_NOT_SUPPORTED`, `OUT_CONFLICT`, `WORKSPACE_CONFLICT` |
| `3` | Se rechazó el recibo porque el paquete difiere de la versión de Framework | `RECEIPT_REFUSED` |
| `4` | Entorno incompatible | `UNSUPPORTED_NODE`, `TOOL_MISSING`, `BUILDER_NOT_A_CHECKOUT` |

**Node API**

El módulo `<ui-builder>/libs/api.js` exporta las funciones `buildPackage`, `verifyPackage`, `buildFramework`, `verifyFramework`, `writeReceipt`, `loadConfig` y `validateConfig`, además de `EXIT_CODES`, `RESULT_SCHEMA` y `SfBuildError`. Los parámetros de la línea de comandos se escriben en camelCase: `packageRoot`, `packageRevision`, `packageRepository`, `uiSource`, `ui`, `out`, `replaceOut`, `workspace` y `keepWorkspace`. También admite `config`, `cwd` (directorio base de las rutas relativas), `env` y `onProgress(message)`. Este ejemplo compila el paquete desde un script de compilación del producto en Node.js (módulo ES, archivo `build-ui.mjs`):

```js
import sfBuild from '/path/to/ui-builder/libs/api.js';

const result = await sfBuild.buildPackage({
  config: 'sf-build.config.json',
  out: 'public/vendor/acme-ui',
  replaceOut: true,
  onProgress: (message) => console.error(message),
});

if (result.status !== 'PASS') {
  throw new Error(`${result.error.code}: ${result.error.message}`);
}
```

Ante un error previsto, como una compilación fallida, un recibo rechazado o un parámetro incorrecto, la función devuelve un objeto con `status: "FAIL"` sin lanzar una excepción. Por eso el proceso de compilación del producto debe comprobar `status`.

**Cómo invocar `sf-build` desde la compilación del producto**

El proceso de compilación del producto puede invocar `sf-build` de dos formas:

- Desde su script de compilación, ejecutando `node <ui-builder>/bin/sf-build.js package --replace-out --json` en el directorio que contiene `sf-build.config.json` y leyendo el JSON de la salida estándar.
- Desde código Node.js, mediante `buildPackage` (consulta el ejemplo anterior).

Tras una compilación correcta, el producto sirve el directorio `out.runtime` como `SF_BOOT_CONFIG.packages.<nombre>.base` junto con la versión de Framework que indica el recibo. Fija el recibo `out.receipt` junto con la versión (consulta [Cómo fijar una versión](/es/guide/connection/versions/)).

**Requisitos de ejecución**

- Ejecuta `sf-build` desde una copia de trabajo de `ui-builder`, clonada con `git clone` o disponible localmente, con las dependencias instaladas (`yarn install --frozen-lockfile`). La herramienta registra su propio commit en cada informe. Si la copia carece de `.git`, devuelve `BUILDER_NOT_A_CHECKOUT`.
- Fija la herramienta de compilación junto con la versión. El campo `build_inputs.builder.commit` del registro de publicación identifica el commit de `ui-builder` utilizado para compilar Framework (consulta [Versión y registro de versión](/es/guide/connection/delivery/#versión-y-registro-de-versión)). Compila el paquete para esa versión con el mismo commit o uno posterior. El recibo lo registra en `builder`.
- Se necesitan Node.js 20.19.0 o posterior y `git`.
- Los comandos `package` y `receipt` requieren `python3` para emitir el recibo.
- La compilación del paquete necesita una copia de trabajo de `ui-source` que contenga la revisión fijada en su `framework.lock.json`. Indícala mediante `--ui-source`, `SF_BUILD_UI_SOURCE` o `framework.source`.
- Cada pasada vuelve a instalar las dependencias fijadas de la herramienta de compilación. Se necesita acceso a la caché de Yarn o a la red.

#### Paquete de tema

Además de los paquetes de componentes, `sf-build` compila paquetes de tema. Genera colores propios para un sitio o producto con el mismo cálculo que emplea Framework para sus colores. Un paquete de tema contiene dos archivos:

- `framework.lock.json` fija la revisión de `ui-source` de la que se toman las reglas del tema, igual que en un paquete de componentes.
- `theme.json` incluye `{"schema": "simai.framework.theme-source", "schema_version": 1}` y un valor `color` (`#rgb` o `#rrggbb`), o bien `hue` y `chroma`. Los campos opcionales son `selector` (por defecto `:root`) y `palettes`, con valores propios de `{hue, chroma}` para paletas concretas (`primary`, `secondary`, `tertiary`, `neutral`, `error`, `warning`, `success`, `info`).

```json
{"schema": "simai.framework.theme-source", "schema_version": 1, "color": "#2e7d32", "selector": ":root"}
```

La compilación utiliza el módulo `src/core/js/theme-palette.js` de la revisión fijada y el mismo cálculo que el [campo de color de marca](/es/smart/forms/color/#tema-en-código). Lo ejecuta dos veces y compara los resultados byte por byte. En `--out` se generan los siguientes archivos:

| Archivo | Contenido |
|:---|:---|
| `theme/theme.css` | Una regla con las variables del tema para `selector` |
| `theme/theme.json` | Tema completo con cada paleta y sus tonos |
| `theme-receipt.json` | Recibo `simai.framework.theme-receipt` con el origen de la compilación y los hashes de los archivos |

```bash
node <ui-builder>/bin/sf-build.js package --kind theme \
  --package-root brand-theme --package-revision <commit> \
  --ui-source <ui-source> --out build/brand-theme --json
```

Indica el tipo de paquete mediante `--kind theme` o `package.kind: "theme"` en `sf-build.config.json`. El proyecto carga `theme/theme.css` después de `core.css`.

#### Distribución compilada del paquete `pro`

Cada compilación de `pro` se publica como una versión del repositorio público [`simai/ui-pro`](https://github.com/simai/ui-pro/releases). Su nombre comienza por `pro-`, seguido de los primeros doce caracteres del commit del paquete. Cada versión contiene `package-pro.tar`, su SHA-256 en `package-pro.tar.sha256` y el recibo `package-receipt.json`, que indica la versión compatible de Framework. Elige la publicación cuyo recibo indique la versión del proyecto en `framework.release`. Para obtener el paquete:

```bash
commit=cfaab360bb397013e3eadec139b60b9d9b9f14e4
tag="pro-${commit:0:12}"
gh release download "$tag" --repo simai/ui-pro \
  --pattern 'package-pro.tar*' --pattern package-receipt.json
shasum -a 256 -c package-pro.tar.sha256
mkdir -p "public/assets/pro/$commit"
tar -xf package-pro.tar -C "public/assets/pro/$commit"
```

Sin `gh`, descarga los mismos archivos de `https://github.com/simai/ui-pro/releases/download/<versión>/<archivo>`. El archivo tar se extrae en el directorio `smart/`. Declara su dirección en la página: `SF_BOOT_CONFIG.packages.pro = {base: '/assets/pro/<commit del paquete>/smart'}`. Si el SHA-256 no coincide, descarta el archivo sin extraerlo.

Puedes reproducir la compilación desde el código fuente con `sf-build package` y los mismos requisitos de ejecución. El archivo resultante coincidirá byte por byte y tendrá el SHA-256 publicado. Necesitas tres repositorios públicos en las revisiones fijadas: `simai/ui-builder` (herramienta de compilación, con las instrucciones de instalación y ejecución en su [README](https://github.com/simai/ui-builder#using-sf-build-in-a-product)), `simai/ui-source` (revisión del código fuente de Framework fijada en `components/framework.lock.json` del paquete, `39688984276b8cce34ef32fbf382f658c6909503` para esta versión) y `simai/ui-pro` (código fuente del paquete). El ejemplo reproduce la versión `ui-87018fb0417e`. `<ui-builder>`, `<ui-source>` y `<ui>` indican las rutas a las copias de trabajo. La copia de `<ui>` usa la rama `main` actual.

1. **Compilación.** El directorio del paquete es `components` en `simai/ui-pro`. Usa el commit del paquete compilado para esa versión: es el último commit que modificó `components` y figura en `package_source.revision` del recibo (consulta [Versión y registro de versión](/es/guide/connection/delivery/#versión-y-registro-de-versión)):

Usa el commit de la herramienta de compilación que figura en el recibo del paquete. Puede ser posterior al utilizado para la distribución de Framework. Para este paquete, ejecuta `git -C <ui-builder> checkout 3a4debeb5d0aed2d64b2f7821e8b8f5c522e76bc`.

   ```bash
   git clone https://github.com/simai/ui-pro.git
   git -C ui-pro checkout cfaab360bb397013e3eadec139b60b9d9b9f14e4
   node <ui-builder>/bin/sf-build.js package --name pro \
     --package-root ui-pro/components \
     --package-revision cfaab360bb397013e3eadec139b60b9d9b9f14e4 \
     --package-repository simai/ui-pro \
     --ui-source <ui-source> --ui <ui> --out build/pro --json
   ```

2. **Verificación del recibo.** El comando termina con código `0` y `status: "PASS"`. En `build/pro/package-receipt.json`, `framework.release` debe ser `ui-87018fb0417e`, `package_source.revision` debe coincidir con el commit del paso 1 y `package_reference.status` debe ser `agrees`.
3. **Integración.** Copia el directorio `build/pro/smart` en una ruta pública del proyecto que incluya el commit del paquete, por ejemplo `public/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart/`. Decláralo antes de `core.js`:

   ```js
   window.SF_BOOT_CONFIG = {
     packages: {pro: {base: '/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart'}},
   };
   ```

Copia `output.manifest_sha256` del recibo de esta compilación en el archivo de bloqueo del proyecto (consulta [Versiones](/es/guide/connection/versions/)).

## Loader

**Loader** es un módulo de Core que se carga junto con `core.js`. El proyecto no necesita un archivo de carga adicional. Una vez iniciado, está disponible como `SF.Loader` y se encarga de tres tareas:

- Detecta en la página las clases de utilidades y componentes y las etiquetas de componentes Smart a partir de las reglas de carga de la distribución.
- Carga únicamente los módulos necesarios, comprimidos por defecto. La clase `sf-button` carga el componente de botón. La etiqueta `<sf-button>` carga el botón Smart, sus dependencias y la base común de los componentes Smart.
- Observa los cambios de la página y carga los módulos que se necesiten más adelante, por ejemplo, después de recibir una respuesta del servidor.

Loader obtiene la ubicación de los archivos de la variable global `window.sfPath`, que apunta al directorio `distr/` de la distribución y debe definirse antes de `core.js`. Si no está definida, deduce la ubicación a partir de la dirección del script del núcleo. Carga los componentes Smart desde `<sfPath>/smart/`. El objeto `window.SF_BOOT_CONFIG` configura la carga y declara los paquetes de componentes, como el paquete de un producto (consulta [Paquetes de componentes de productos](#paquetes-de-componentes-de-productos)). Consulta [Configuración global](/es/guide/connection/project-setup/#configuración-global) para ver los valores predeterminados, [Cómo funciona Loader](/es/guide/connection/loader/) para entender cómo localiza y carga los módulos, y [Paquetes de componentes](/es/guide/connection/loader/#paquetes-de-componentes) para configurar paquetes.

## Documentación

La **documentación** (`ui-doc`) incluye una guía y tres referencias: utilidades, componentes y componentes Smart. La guía explica cómo utilizar Framework. Las referencias detallan las clases, los parámetros y los eventos. La documentación corresponde a una versión concreta de la distribución y comprueba que sus páginas estén al día con el código. Para las herramientas de IA, el sitio publica un índice legible por máquina (`ai.json`) y versiones Markdown de las páginas.
