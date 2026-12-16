---
title: "Distribución y publicación"
description: "Framework se desarrolla en un único repositorio de código fuente, ui-source."
---

# Distribución y publicación

El proyecto carga los archivos compilados de una versión concreta. Aquí verás cómo se relacionan el código fuente, la distribución y su registro, cómo se publica la distribución en npm y por qué la rama `main` no identifica una versión.

## Código fuente y archivos compilados

Framework se desarrolla en un único repositorio, `ui-source`. La herramienta `ui-builder` compila la distribución a partir de una revisión exacta de ese repositorio. La misma herramienta compila cada paquete de producto superponiendo el directorio de componentes del producto a la revisión fijada de las fuentes de Framework (consulta [Paquetes de componentes de productos](/es/guide/introduction/structure/#paquetes-de-componentes-de-productos)).

| Repositorio | Contenido | Directorio raíz de los archivos |
|:---|:---|:---|
| `ui` (Framework) | Núcleo, tokens, utilidades, componentes, componentes Smart, Loader y reglas de carga | `distr/` |

`ui` es un repositorio **generado**. Las correcciones se realizan en el código fuente y después se vuelve a compilar la distribución. Si modificas directamente `distr/` en tu proyecto, la siguiente actualización sobrescribirá el cambio sin avisar.

El proyecto puede servir los CSS, archivos JavaScript, fuentes y JSON compilados desde cualquier servidor web estático o CDN. No necesita herramientas de compilación. Los estilos y scripts de los módulos tienen una versión minimizada (`<nombre>.min.css`, `<nombre>.min.js`), que Loader carga por defecto, y otra legible para depuración (consulta [Archivos minimizados](/es/guide/connection/loader/#archivos-minimizados)). En `ui`, cada archivo tiene además una copia gzip con extensión `.gz` para los servidores que admiten archivos precomprimidos. El paquete npm prescinde de las copias `.gz` y las versiones legibles de los módulos (consulta [Paquete npm](#paquete-npm)).

## Versión y registro de versión

Los componentes Smart utilizan las clases de los componentes convencionales para definir su apariencia y una clase base de Core para su funcionamiento (consulta [Directorio y manifiesto del componente](/es/guide/smart-components/folder/)). Por eso la distribución se comprueba y se publica como una sola **versión**. El proyecto fija una versión para todo el conjunto, incluido Core y los componentes Smart.

A cada versión le corresponde un commit de compilación en `ui`. Su identificador incorpora los primeros 12 caracteres del hash de ese commit:

| Dato | Valor para la versión `ui-87018fb0417e` |
|:---|:---|
| Identificador de versión | `ui-87018fb0417e` |
| Commit completo de `ui` (para servir una copia propia o fijar la versión del proyecto) | `87018fb0417e44798c45131c1a679827e6b441eb` |
| Versión del paquete npm `@simai-studio/ui` (URL de la CDN) | `5.20261213.2224` |
| Commit de las fuentes en `ui-source` (`framework.lock.json` del paquete) | `39688984276b8cce34ef32fbf382f658c6909503` |
| Commit de la herramienta `ui-builder` | `3a4debeb5d0aed2d64b2f7821e8b8f5c522e76bc` |
| Registro de versión | `contracts/releases/ui-87018fb0417e.lock.json` en `ui`, añadido en el commit `27bb15097d45e54650b6782e134a3e1c380eafb2` |
| Paquete de producto `pro` compilado para esta versión | Código fuente en `simai/ui-pro`, commit `cfaab360bb397013e3eadec139b60b9d9b9f14e4` (consulta [Paquetes de componentes de productos](/es/guide/introduction/structure/#paquetes-de-componentes-de-productos)) |

**El identificador de versión no es una etiqueta de Git.** Las versiones carecen de etiqueta (el campo `tag` del registro vale `null`), por lo que una dirección como `simai/ui@ui-87018fb0417e` no existe. Para una copia propia usa el commit completo. Para una CDN, usa la versión del paquete npm (consulta [Paquete npm](#paquete-npm)).

En `ui/contracts/releases/` encontrarás el **registro de versión** `ui-<revisión>.lock.json` para cada distribución (esquema `contracts/schema/framework-release-lock.v2.schema.json`). Indica la revisión de la versión, el último commit que escribió cada parte (`distr` y `distr/smart`), las revisiones del código fuente y de la herramienta con que se compiló, y las sumas de comprobación de los archivos tar. Con estos datos puedes verificar que el servidor publica exactamente la distribución que superó las pruebas.

**El registro se añade después del commit de la versión.** Lo incorpora un commit posterior en `ui`, por lo que `contracts/releases/ui-<revisión>.lock.json` aún no existe en el commit de compilación. Lee el registro en la rama `main` actual de `ui`, donde también se conservan los registros anteriores.

**Orden de publicación.** El registro no contiene fecha y los hashes no indican el orden. Para ordenar las versiones, consulta los commits que añadieron los registros, del más reciente al más antiguo:

```bash
git log --diff-filter=A --format='%cs %s' -- 'contracts/releases/ui-*.lock.json'
```

Campos del registro:

| Campo | Contenido |
|:---|:---|
| `compatibility_id` | Identificador de versión `ui-<revisión>` |
| `runtime_sources.core.commit` | Commit completo de `ui`. Sirve para obtener una copia propia. Su marca de tiempo determina la versión del paquete npm |
| `runtime_sources.core.tag` | `null`: la versión carece de etiqueta |
| `runtime_sources.core.runtime_tree` | Identificador del árbol Git del directorio `distr/` en ese commit |
| `runtime_sources.core.archive_sha256` | SHA-256 del archivo generado con `git archive --format=tar <commit> distr` |
| `runtime_sources.smart` | Los mismos datos para `distr/smart/` |
| `build_inputs.source.commit` | Commit completo de `ui-source` utilizado para compilar la versión. El paquete lo fija en `framework.lock.json` (consulta [Paquetes de componentes de productos](/es/guide/introduction/structure/#paquetes-de-componentes-de-productos)) |
| `build_inputs.builder.commit` | Commit de `ui-builder` utilizado para compilar la versión |

**Obtener los archivos.** Extrae `distr/` del commit completo de la versión en `simai/ui` y comprueba los valores contra el registro:

```bash
git archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | shasum -a 256
# Debe coincidir con runtime_sources.core.archive_sha256
git rev-parse 87018fb0417e44798c45131c1a679827e6b441eb:distr
# Debe coincidir con runtime_sources.core.runtime_tree
```

El número del archivo `VERSION` sirve como referencia al consultar los cambios. La compatibilidad viene determinada por el identificador de la versión, con independencia de cuál sea el número más alto.

**Cada compilación de un paquete de producto** incluye un recibo con las sumas de sus archivos y la versión de Framework para la que se compiló y verificó. El paquete se compila sobre la misma revisión de las fuentes que esa versión (consulta [Paquetes de componentes de productos](/es/guide/introduction/structure/#paquetes-de-componentes-de-productos)).

## Paquete npm

Cada versión se publica como paquete npm [`@simai-studio/ui`](https://www.npmjs.com/package/@simai-studio/ui). Para cargar Framework con una CDN, jsDelivr y unpkg pueden servir cualquier archivo del paquete desde una URL que incluya la versión.

| CDN | URL del directorio `distr/` de la versión `ui-87018fb0417e` |
|:---|:---|
| jsDelivr | `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/` |
| unpkg | `https://unpkg.com/@simai-studio/ui@5.20261213.2224/distr/` |

Asigna la dirección del directorio a `window.sfPath`. Las rutas del estilo y del script del núcleo dentro del directorio son `core/css/core.css` y `core/js/core.js` (consulta [Orden de carga](/es/guide/connection/project-setup/#orden-de-carga)).

**Versión del paquete.** La versión se obtiene de la fecha y hora UTC del commit de la distribución según el patrón `5.<año><mes><día>.<hora><minutos>`. Se omiten los ceros iniciales del último grupo: 09:05 UTC da `905` y 15:59 da `1559`. El commit identifica la distribución y la versión de npm sirve para localizarla. El campo `simai` del `package.json` del paquete indica a qué distribución corresponde:

```bash
npm view @simai-studio/ui@5.20261213.2224 simai
# { release: 'ui-87018fb0417e', commit: '87018fb0417e44798c45131c1a679827e6b441eb' }
```

**Contenido del paquete.** Incluye el directorio `distr/` de la distribución con dos diferencias respecto a `ui`. El núcleo (`distr/core/`) se incluye completo, en formato legible y minimizado. Las utilidades, los componentes y los componentes Smart solo se incluyen minimizados (`<nombre>.min.css`, `<nombre>.min.js`). Además, se omiten todas las copias `.gz`. Loader ya carga los módulos minimizados por defecto y también los utiliza en modo de depuración si falta la variante legible. Para depurar con módulos legibles, utiliza la distribución completa del repositorio `ui` (consulta [Archivos minimizados](/es/guide/connection/loader/#archivos-minimizados)). Junto a `distr/` está `package-manifest.json`, con la versión de Framework, el commit, la versión de npm y el SHA-256 de cada archivo del paquete en formato `sha256-…`, válido para el atributo `integrity`.

**Antes de solicitar una versión a la CDN, comprueba que ya figura en npm.** jsDelivr almacena en caché las respuestas `404`. Si se solicita la URL antes de la publicación, puede seguir devolviendo ese error después. Consulta primero `npm view @simai-studio/ui versions`.

Para servir una copia propia, obtén el directorio `distr/` completo, con los módulos legibles y las copias `.gz`, del commit de la versión en el repositorio `simai/ui` (consulta [CDN o copia propia](/es/guide/connection/project-setup/#cdn-o-copia-propia)).

## Compatibilidad entre paquetes y versiones

SIMAI Pro se compila para versiones concretas de Framework. Consulta la tabla de compatibilidad [releases.json](https://github.com/simai/ui-pro/releases/download/package-index/releases.json). En `by_framework` se enumeran los paquetes de cada versión, del más reciente al más antiguo. En `packages`, cada paquete incluye una versión legible como `1.20261030.1242` para facilitar la comparación. Usa el identificador `pro-<12>` para fijar el paquete en tu proyecto.

## Por qué `main` y `latest` no identifican una versión

La rama `main` y la dirección `latest` apuntan al contenido actual del repositorio. Ese contenido puede cambiar mañana. Un proyecto que carga Framework desde `main` puede empezar a utilizar una compilación distinta sin aviso ni pruebas con sus páginas.

En un proyecto en uso, fija siempre la dirección de Framework en una versión: el commit completo si sirves una copia propia, o la versión exacta del paquete npm si utilizas una CDN. La etiqueta `latest` de npm tampoco identifica la distribución del proyecto. Si cargas un paquete de producto, su recibo debe indicar la misma versión de Framework.
