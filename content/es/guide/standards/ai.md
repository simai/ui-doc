---
title: "Trabajar con IA"
description: "Qué fuentes legibles por máquina ofrece Framework, en qué orden consultarlas y qué reglas sigue la IA al trabajar en un proyecto o en el propio Framework."
---

# Trabajar con IA

Este capítulo describe las fuentes legibles por máquina de Framework y las reglas para utilizar la IA en un proyecto o para desarrollar Framework.

## Trabajar con IA

Para usar Framework no hace falta leer su implementación: cada regla tiene una fuente legible por máquina. El asistente de IA puede trabajar con los estándares, los manifiestos y el registro de cambios de la versión fijada, sin tener que deducir el comportamiento. Aquí se explican las fuentes y las reglas de uso.

### Fuentes legibles por máquina

| Fuente | Ubicación | Qué aporta |
| :--- | :--- | :--- |
| Índice de documentación | `/ai.json` en la raíz del sitio de documentación | Índice en formato AI First 1.0 con las páginas publicadas y los archivos normativos, sus direcciones, idioma y SHA-256. Su estructura se explica más adelante |
| Páginas de documentación | `ai.md` y `ai.json` en el directorio de cada página | Texto de la página y código de sus demostraciones, incluido JavaScript |
| Distribución documentada | `/ai/framework-lock.json` | Identifica la distribución que describe el sitio: identificador en `runtime.pair_id`, revisiones y hashes. Es el archivo de bloqueo **del sitio**. Las rutas de `runtime.boot` (`core.css`, `core.js`, `smart-base.js`) nombran los archivos legibles; junto a ellos se distribuyen las versiones comprimidas `.min` que carga la página en ejecución (véase [Archivos comprimidos](/es/guide/connection/loader/#archivos-minimizados)). El valor `package_projections.<nombre>.receipt` es un extracto del comprobante del paquete, con los campos `schema` y `framework_source`. El comprobante completo tiene el formato `package-receipt.json` (véase [Paquetes de componentes de productos](/es/guide/introduction/structure/#paquetes-de-componentes-de-productos)) |
| Estándares | `/ai/standards/<id>/<versión>/` | Archivos de contrato de los estándares y esquemas de Standard Contract, del manifiesto, del puerto, del descriptor de fragmento y del manifiesto de efecto, además del conjunto Composition Recipe. Se publican por edición, por ejemplo `/ai/standards/simai.interface-fragment/1.1.1/standard.json`, `/ai/standards/simai.effect/1.5.0/standard.json`, `/ai/standards/interface-fragment-schema/1.2.0/descriptor.schema.json` y `/ai/standards/effect-schema/1.3.0/effect.schema.json` |
| Puertos | `distr/core/contracts/ports/<puerto>/<versión>/` en `ui`, y `/ai/ports/<puerto>/<versión>/` en el sitio de documentación | Declaración del puerto y sus pruebas de conformidad. La distribución incluye todas las versiones publicadas |
| Manifiestos de componentes | `smart.manifest.json` en el directorio del componente: `distr/smart/<carpeta>/` en `ui` y `src/smart/<carpeta>/` en las fuentes del paquete de producto. El sitio no publica manifiestos de componentes. Para la distribución indicada, utiliza `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/smart/<carpeta>/smart.manifest.json`; para el paquete `pro`, consulta `components/src/smart/<carpeta>/smart.manifest.json` en `simai/ui-pro`, en el commit del paquete indicado en su comprobante | Contrato del componente y sección `ai_guidance` |
| Referencia del paquete | `distr/core/contracts/packages/<nombre>.package.json` en `ui` | Qué elementos proporciona el paquete y qué necesita cada uno de Framework |
| Registro de cambios | `contracts/changes/journal.json` en el repositorio abierto `simai/ui-source` (véase [Registro de cambios](/es/guide/connection/change-lifecycle/#registro-de-cambios)) | Nombres modificados, sustitutos, fechas de retirada e instrucciones de migración |
| Reglas de carga | `distr/core/js/core-rules.js` y `distr/rule/` en `ui` | Correspondencia entre etiquetas y carpetas. La regla `cl-<carpeta>` enumera las etiquetas en `tags`; por ejemplo, `cl-buttons` declara `sf-button` en `distr/smart/buttons/` |
| Informe de actualización | `node scripts/sf-upgrade.mjs <proyecto> --json`, desde una copia de `simai/ui-source` en el commit fuente de la distribución (véase [Herramienta `sf-upgrade`](/es/guide/connection/updating/#herramienta-sf-upgrade)) | Dónde se utilizan nombres anteriores en el proyecto y cómo migrarlos |

El archivo `/ai/framework-lock.json` difiere del archivo de bloqueo del proyecto (véase [Versiones: cómo fijar una distribución](/es/guide/connection/versions/)). Obtén la distribución del proyecto de su propio archivo y compárala con `runtime.pair_id` en `/ai/framework-lock.json` (por ejemplo, `ui-da57c86bfa12`). Si no coinciden, el sitio documenta otra distribución y el asistente debe advertirlo antes de aplicar sus instrucciones.

La sección `ai_guidance` del manifiesto contiene:

- `use_when`: cuándo utilizar el componente;
- `do_not`: qué acciones evitar;
- `required_reads`: lecturas previas obligatorias;
- `minimal_example`: marcado funcional mínimo;
- `owner_commands`: comandos con los que el responsable verifica un cambio.

Véase [Para la IA](/es/guide/smart-components/ai/).

El sitio y los archivos para IA se generan desde las mismas fuentes con `composer docs:build`. La prueba `composer docs:ai:check` recalcula los textos y hashes y falla si se ha modificado un archivo o falta alguno. La exportación también contrasta cada archivo de Recipe y la huella conjunta con el conjunto normativo fijado. Esto no demuestra la exactitud de cada frase: si cambia el comportamiento, hay que revisar el contenido de las páginas afectadas.

### Dónde consultar la documentación

La dirección pública permanente es [https://ui.simai.io/](https://ui.simai.io/). En la raíz están el [índice de IA](https://ui.simai.io/ai.json) y el archivo de la distribución, `https://ui.simai.io/ai/framework-lock.json`. Cada página ofrece su texto en el archivo `ai.md` de su carpeta, por ejemplo `https://ui.simai.io/ru/guide/standards/ai/ai.md` para la página rusa.

El sitio describe la distribución indicada en `/ai/framework-lock.json`. Incluye la dirección del sitio en la tarea o en el archivo de instrucciones del proyecto (véase más abajo), pues el asistente no la descubrirá por sí solo. Una copia compilada localmente solo es accesible desde tu entorno.

### Estructura del índice

El índice `/ai.json` es un documento en formato AI First 1.0 (`"format": "ai-first"`, `"formatVersion": "1.0"`, `"document": "manifest"`). Describe el recurso documental y enlaza el archivo de la distribución (`frameworkLock`) y los catálogos `/ai/catalogs/01.json`, `/ai/catalogs/02.json`, etc., con cien entradas cada uno. Cada enlace incluye su SHA-256. Una entrada del catálogo describe una unidad de conocimiento:

| Campo | Contenido |
| :--- | :--- |
| `id` | Identificador estable, por ejemplo `urn:simai:framework:composition-recipe:specification` |
| `kind` | `knowledge` para una página o archivo normativo; `contract` para un puerto |
| `title`, `description`, `language` | Título, descripción e idioma |
| `revision` | SHA-256 del contenido |
| `source`, `representations` | Dirección del archivo; cada representación incluye `href`, `mediaType` y `sha256` |
| `htmlPage` | Página del sitio a la que corresponde la entrada |

El directorio de cada página incluye su texto Markdown (`ai.md`) y su descripción en JSON (`ai.json`). El Markdown también contiene la fuente de las demostraciones, incluido JavaScript, para que la IA pueda leer el contenido de las pestañas sin deducirlo del HTML. Para componer páginas mediante Composition Recipe, busca en el índice `urn:simai:framework:composition-recipe:specification`. La entrada conduce al algoritmo completo, junto a los esquemas, restricciones y un ejemplo de control ([Dónde encontrar la especificación](/es/guide/layouts/reference/specification/)).

### Orden de prioridad de las fuentes

Si las fuentes discrepan, aplica este orden:

1. **Distribución publicada y fijada en el proyecto.** Usa `distr/` y `contracts/` del repositorio `simai/ui` en el commit publicado. En un paquete de producto utiliza la compilación que identifica su comprobante. Estos bytes prevalecen. El responsable mantiene las fuentes en `ui-source` y genera a partir de ellas una distribución reproducible (véase [Reproducibilidad de una distribución](/es/guide/standards/framework-checks/#reproducibilidad-de-una-distribución)).
2. **Contratos de esa distribución.** Manifiestos de componentes, archivos de estándares, puertos y registro de cambios.
3. **Referencia.** Página del componente, la utilidad o el token.
4. **Guía.** Este texto y las páginas de estándares.
5. **Ejemplos y Playground.** Ilustran el uso sin definir el contrato.

Una rama reciente, otro proyecto o lo que recuerdes de una versión distinta no son fuentes para la distribución fijada. Informa de cualquier discrepancia en [Issues de `simai/ui-source`](https://github.com/simai/ui-source/issues) con la versión del proyecto, lo que indica la fuente y el comportamiento que presenta la distribución.

### Uso de Framework en un proyecto con IA

Reglas para un asistente que escribe código de proyecto con SIMAI Framework:

- Identifica la distribución fijada y los comprobantes de los paquetes de producto instalados. Utiliza únicamente la documentación y los manifiestos de esas versiones.
- Utiliza componentes de un paquete solo si el proyecto lo declara (véase [Paquetes de componentes](/es/guide/connection/loader/)).
- Antes de escribir el marcado, lee la referencia correspondiente. Para un componente inteligente, consulta `ai_guidance.required_reads` y parte de `minimal_example`.
- Utiliza únicamente clases, tokens, atributos, valores y eventos existentes. No los deduzcas por analogía con otras bibliotecas. Identifica la fuente de cada elección.
- Emplea los nombres canónicos: `appearance`, `status`, `kind`, `size` y `scheme`. Usa lados lógicos: `inline-start`/`inline-end` en valores y utilidades (por ejemplo, `placement="inline-start"` y `m-inline-start-2`), y `start`/`end` en nombres de atributos (por ejemplo, `icon-start`). Evita los nombres anteriores en el marcado nuevo.
- Define los colores mediante tokens y roles, usa lados lógicos y elige los tamaños de una misma escala.
- Mantén en el proyecto sus datos, permisos y decisiones. No copies a sus fuentes el código generado de `ui` ni el de los paquetes compilados.
- Sigue el registro de cambios al actualizar. Primero ejecuta las sustituciones mecánicas con `node scripts/sf-upgrade.mjs <proyecto> --apply`. Para cada intervención manual, sigue las instrucciones y el ejemplo de la entrada correspondiente, sin inventar equivalencias.
- Verifica la distribución fijada en el navegador: carga, consola, teclado, foco, ambos temas, anchura móvil y estados vacío y de error.

Ejemplo de una tarea que indica la distribución al asistente y le pide que cite sus fuentes:

```text
Crea un panel de acciones para un proyecto con SIMAI Framework (versión indicada en el archivo de bloqueo del proyecto).
Usa únicamente clases y componentes de la referencia y de los manifiestos de esta versión.
Cita la fuente de cada decisión. No inventes parámetros ni eventos.
Comprueba el ancho móvil, el teclado, ambos temas y los errores de la consola.
```

La tarea identifica la distribución, delimita las fuentes y enumera las comprobaciones. Sin esos datos el asistente podría aplicar otra versión o inventar parámetros.

**Archivo de instrucciones del asistente.** Para no repetir estas reglas en cada tarea, crea en la raíz del proyecto un archivo que lea tu asistente (`AGENTS.md`, `CLAUDE.md` u otro equivalente):

```markdown
# SIMAI Framework en este proyecto

- Distribución de Framework: consulta el archivo de bloqueo del proyecto (`simai-framework.lock.json`).
- Documentación: https://ui.simai.io/ (índice para IA — /ai.json).
  Si `runtime.pair_id` en /ai/framework-lock.json no coincide con la versión
  del proyecto, adviértelo antes de aplicar la documentación.
- Reglas publicadas en ruso: https://ui.simai.io/ru/guide/standards/ai/ai.md y
  https://ui.simai.io/ru/guide/smart-components/ai/ai.md.
- Solo clases, tokens, atributos y eventos existentes; para cada decisión
  cita la página o el manifiesto.
- Actualiza la distribución únicamente con `node scripts/sf-upgrade.mjs` y el registro de
  cambios.
- Comprueba en el navegador la consola, el teclado, ambos temas y el ancho móvil antes de dar la tarea por terminada.
```

Sustituye el nombre del archivo de bloqueo y las rutas por los de tu proyecto.

### Desarrollo de Framework con IA

Las reglas para modificar Framework son más estrictas porque un fallo puede afectar a todos los proyectos.

- **Primero el contrato, después el código.** Actualiza antes el manifiesto, esquema, token, estándar o registro de cambios; adapta después la implementación.
- **Incluye una prueba por cada regla nueva.** Una prueba de contrato cubre el mecanismo y una prueba de navegador mide el resultado.
- **Modifica solo el código fuente.** La distribución `ui` y los paquetes compilados se generan automáticamente.
- **Conserva temporalmente el nombre anterior.** Pasa a la capa de compatibilidad con una entrada en el registro y una fecha según la política.
- **Mide la geometría** del resultado renderizado con anchos de escritorio y móvil.
- **Actualiza la documentación en la misma distribución** (véase [Control de la documentación](/es/guide/standards/framework-checks/#control-de-la-documentación)).
- **Prueba el candidato.** Ejecuta el control y las pruebas de navegador sobre la compilación candidata antes de publicar.
- **Identifica las comprobaciones omitidas.** Indica cuál no se pudo ejecutar y por qué. Una prueba que no llegó a ejecutarse no cuenta como superada.
- **Publica otra edición al modificar un estándar.** Mantén intacto el archivo publicado; publica el cambio en una versión nueva con el motivo y conserva la anterior en el historial.
- El nombre público es SIMAI Framework y el prefijo técnico es `sf`.

Consulta las reglas para componentes inteligentes en [Para la IA](/es/guide/smart-components/ai/#reglas-de-trabajo).

### Qué debe evitar la IA

- Modificar distribuciones generadas.
- Inferir compatibilidad general a partir del éxito de las pruebas de un solo proyecto.
- Declarar el resultado listo sin comprobarlo en el navegador.
- Llamar distribución publicada a `main` o a la última rama.
- Declarar requisitos para un futuro indefinido o incorporar detalles de implementación al estándar.
- Dar por superada una prueba que se omitió o se invocó de forma incorrecta.

### Qué entrega la IA al terminar

El informe debe aportar pruebas verificables. Incluye:

- Qué se cambió, en qué archivos y en qué revisión.
- Qué comprobaciones se ejecutaron, sus resultados y el candidato o la distribución examinados.
- Qué se midió en el navegador (geometría, foco, contraste) y con qué anchura.
- Qué entradas se incorporaron al registro de cambios y a la documentación.
- Qué se omitió y por qué.
- Qué cuestiones siguen abiertas y quién debe resolverlas.

Las pruebas se contrastan por separado del informe ([Qué garantiza una distribución publicada](/es/guide/standards/framework-checks/#qué-garantiza-una-distribución-publicada)).

### Véase también

- [Para la IA](/es/guide/smart-components/ai/) explica la sección `ai_guidance` del manifiesto.
- [Para la IA](/es/guide/smart-components/ai/#reglas-de-trabajo) recoge las reglas que se aplican a los componentes inteligentes.
- [Cómo actualizar el proyecto](/es/guide/connection/updating/#actualizar-un-proyecto) describe la actualización según el registro de cambios.
- [Cómo se verifica Framework](/es/guide/standards/framework-checks/) y [Cómo verifica un proyecto su uso de Framework](/es/guide/standards/project-checks/) distinguen las comprobaciones de ambas partes.

## Relación con otras partes de la guía

- Para fijar una distribución, actualizarla y consultar el registro, lee desde [Versiones: cómo fijar una distribución](/es/guide/connection/versions/) hasta [Cómo actualizar el proyecto](/es/guide/connection/updating/#actualizar-un-proyecto).
- Para tokens, roles de color y contraste, véanse [Tokens de diseño](/es/guide/colour/design-tokens/), [Roles de color](/es/guide/colour/colour-roles/) y [Contraste](/es/guide/colour/contrast/).
- [Fondos](/es/guide/colour/surfaces/) explica cómo elegirlos según el contexto (página, región, tarjeta, elemento emergente o superficie invertida). Encima solo se usan capas semitransparentes; para la selección se utiliza `--sf-primary-container`. Las sombras se explican en [Superficie y sombra](/es/guide/colour/elevation/).
- Para la escala, el foco, la dirección de escritura y el idioma, véanse [Una sola escala de tamaños](/es/guide/size-and-type/size-ladder/) y de [Foco](/es/guide/size-and-type/focus/) a [Idioma de la interfaz](/es/guide/size-and-type/language/). Para el estándar de geometría, [Geometría: estándar y comprobación](/es/guide/size-and-type/geometry/#geometría-estándar-y-verificación).
- Para Composition Recipe y composición, véase [Diseños y composición](/es/guide/layouts/).
- Para manifiestos, comprobaciones y reglas de IA de los componentes inteligentes, consulta [Carpeta del componente y manifiesto](/es/guide/smart-components/folder/), [Comprobaciones](/es/guide/smart-components/quality/) y [Para la IA](/es/guide/smart-components/ai/#reglas-de-trabajo).
