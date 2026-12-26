---
title: "Carga y entorno de ejecución compartido"
description: "Cómo cargar componentes Smart con un único entorno de ejecución por página: ABI, manifiesto, orden de carga de elementos con puerto y hojas de estilo."
---

# Carga y entorno de ejecución compartido

Esta página explica qué código comparten los componentes Smart, en qué orden define los elementos el cargador y qué navegadores admite SIMAI Framework. Para saber qué muestra el componente antes de que se cargue su código, consulta [Primer renderizado y carga diferida](/es/guide/smart-components/first-paint/).

## Un entorno de ejecución compartido por página

Una página con elementos inteligentes ejecuta **una copia** de su código común. Cada conjunto de componente Smart (`distr/smart/<folder>/js/<folder>.min.js`) contiene su propio elemento, y cada paquete de producto incluye sus propios elementos. Lit, el elemento base inteligente, y la capa de elemento provienen del **entorno de ejecución compartido** de la página, `distr/core/js/smart-base.min.js`, junto con `core.min.js`.

:::diagram {engine=mermaid title="Entorno de ejecución compartido: los paquetes y componentes solicitan los módulos compartidos a la página sin incluir copias"}
flowchart TB
    core["core.min.js — núcleo y cargador"]
    runtime["smart-base.min.js — entorno compartido: lit, base, capa de elementos"]
    button["Composición sf-button — solo su propio elemento"]
    tree["Composición sf-tree — solo su propio elemento"]
    pro["Paquete pro de ui-pro — solo sus propios elementos"]
    core -->|carga| runtime
    button -->|solicita módulos| runtime
    tree -->|solicita módulos| runtime
    pro -->|solicita módulos| runtime
:::

La página carga la capa de elemento una sola vez. Empaquetarla por separado con cada componente añadiría alrededor de 26 KB de código minificado por bundle, más del 50 % del tamaño promedio de un bundle.

**Módulos de tiempo de ejecución.** Cada versión lista sus módulos en `core/contracts/shared-runtime.v1.json`:

| Módulos | Propósito |
|:---|:---|
| `lit` y sus directivas (`ref`, `keyed`, `repeat`, `unsafe-html`, y otras) | Plantillas |
| `smart-base` | Implementación básica para elementos inteligentes |
| `element-manifest`, `aliases`, `alias-table`, `deprecations`, `instance-path` | Elementos basados en manifiestos, alias para los nombres anteriores y rutas de instancia |
| `host-port`, `page-actions`, `layer-stack`, `open-surface-mark` | Puerto del anfitrión, `data-sf-action` botones, y pila compartida |
| `page-language`, `position`, `control-spacing` | Idioma de la página, posición y espaciado de control |

Un bundle solicita un módulo desde la página a través de `SF.runtimeModule(id, abi)` y espera. Core ejecuta algunos módulos por sí mismo, incluyendo alias, deprecaciones, el idioma de la página, la pila de capas y la posición. Proporciona **instancias propias** a los bundles, por lo que Core y todos los componentes Smart comparten el mismo estado. Una prueba, un explorador o una página independiente también puede cargar `smart-base.js` sin Core. En ese caso, el entorno de ejecución proporciona copias propias de estos módulos. En ambos casos, su estado reside en `SF`.

**Campos del manifiesto incluidos en un bundle.** Un elemento importa su `component.json` y lo utiliza para construir el elemento. En el formato de archivo 1.4, el manifiesto también contiene datos para herramientas de compilación, el registro y la documentación. El bundle incluye solo las claves de nivel superior que lee el entorno de ejecución: `id`, `tag`, `version`, `kind`, `settings`, `values`, `events`, `actions`, `form`, `presentation`, `host-states`, `port`, `layer`, `implements`, `traits`, `words` y `css-variables`. A partir de niveles de anidación de dos o más, la compilación elimina campos descriptivos como `description`, `summary` y `examples`. Si el código del entorno de ejecución comienza a leer otra clave del manifiesto, agrégalas a esta lista. El chequeo de contrato detecta lecturas de claves no incluidas y falla.

## ABI del entorno de ejecución

El ABI de ejecución es el contrato versionado de sus módulos. Su versión actual es 1. Cada paquete solicita módulos utilizando el ABI al que fue construido. Un desajuste en el ABI registra un error en la consola y rechaza la definición del elemento, impidiendo que un paquete construido para una versión diferente reciba `undefined`.

| Cambio | Impacto en ABI |
|:---|:---|
| Añade un módulo o un export | Mantiene el ABI actual. |
| Eliminar o renombrar un módulo o exportación, o cambiar el significado de una exportación | Incrementar el ABI, actualizar el contrato y reconstruir cada paquete para la nueva versión. |

Un módulo de ejecución exporta solo `const`, `function`, y `class`. Los bundles reciben una copia congelada del espacio de nombres del módulo, por lo que una reasignación posterior de un enlace `export let` dejaría al bundle con su valor inicial. La comprobación de contrato rechaza `export let`, `export var`, y `export *` en estos módulos.

Los paquetes utilizan el entorno de ejecución de la página. Véase [Paquetes utilizan el entorno de ejecución compartido](/es/guide/smart-components/packages/#los-paquetes-comparten-el-entorno-de-ejecución).

## Orden de carga

- **Obtén el entorno de ejecución temprano.** Core comienza a obtener `smart-base.min.js` en cuanto encuentra un elemento `sf-` no definido. Ejecuta el entorno de ejecución cuando el Loader coloca el primer elemento smart. Una página puede obtenerlo antes con `<link rel="modulepreload">`. Si la página incluye directamente el script del entorno de ejecución, el Loader espera a que se cargue esa copia.
- **Prioriza el elemento que declara un puerto.** El cargador solicita la regla del elemento, sus partes anidadas y sus dependencias primero. El base define esos elementos en un lote separado antes que las demás definiciones del marco. Core envía la primera solicitud al puerto incluso antes de que se ejecute cualquier código de componente. Véase [Un puerto declarado en un elemento](/es/guide/smart-components/data/#puerto-declarado-en-un-elemento).
- **Render después de que se apliquen los estilos.** El componente espera por su propio archivo de estilo, los estilos de sus dependencias y los estilos de utilidad que utilizan sus plantillas. Este chequeo es interno del cargador. Un archivo de estilo ya enlazado en `<head>` se cuenta inmediatamente. Las dependencias lentas no retrasan el renderizado. Hasta entonces, la vista inicial permanece en pantalla, evitando un flash de texto no estilizado. El trabajo posterior al renderizadoizado se ejecuta una vez que los estilos estén en lugar (`data-sf-style-ready`).
- **Evita tareas largas después de que se cargue la página.** El cargador mantiene sus tareas en el hilo principal dentro de 50 ms. Busca reglas de utilidad por clase, recorre el nuevo markup en fragmentos de hasta 16 ms con `scheduler.yield`, y define componentes listos en un lote por cuadro, insertando sus hojas de estilo juntas.

## Navegadores

SIMAI Framework tiene como objetivo **navegadores modernos**. No especifica versiones mínimas de navegador.

- Los componentes dependen de características de la plataforma web disponibles en Chromium, Gecko y WebKit.
- Una característica disponible solo en un motor puede ofrecer un mejoramiento mientras que los componentes continúan funcionando sin ella. Registros personalizados en ámbito para dos versiones principales de un paquete son un ejemplo.

## Véase también

- [Primer renderizado y carga diferida](/es/guide/smart-components/first-paint/) incluye la reserva de espacio antes de que cargue el código, instantáneas y esqueletos.
- [Datos del servidor ](/es/guide/smart-components/data/) describen los puertos declarados por elemento y la revalidación en segundo plano.
- [Paquetes de socio y proyecto ](/es/guide/smart-components/packages/) explica cómo los paquetes utilizan el entorno de ejecución compartido.
- [Checks](/es/guide/smart-components/quality/) describe la comprobación 38 en el entorno de prueba administrativo.
