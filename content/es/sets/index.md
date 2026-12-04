---
title: "Conjuntos de componentes"
description: "Componentes Smart listos para una tarea: administración, vistas de datos, chat, edición de páginas, gráficos o efectos. Conecta un conjunto a una página de SIMAI Framework con una sola línea."
---

# Conjuntos de componentes

SIMAI Framework incluye de forma gratuita las piezas de uso general: utilidades, componentes, componentes Smart, una lista sencilla y una tabla sencilla. Los **conjuntos de componentes** amplían esa base para tareas concretas, como crear un panel de administración, un tablero, un chat, un editor de páginas o gráficos.

Los conjuntos requieren SIMAI Framework `5.20261103.2154` (`core.runtime` 1.25.0) o posterior. Cada versión del conjunto requiere una versión concreta del núcleo, indicada en el catálogo de esta página. Los proyectos que fijaron una versión del antiguo paquete `pro` pueden seguir usándola hasta el 1 de marzo de 2027. Consulta [Pro](/es/pro/).

## Qué es un conjunto

Un conjunto agrupa componentes Smart para una tarea y los publica en una misma versión:

- Cada conjunto tiene un nombre corto, como `effects` o `chat`.
- Reutiliza los componentes de SIMAI Framework.
- Describe sus propios componentes, por lo que puede añadir otros sin esperar a una nueva versión de SIMAI Framework.
- Se publica en npm como `@simai-studio/<conjunto>`, con su propia versión.

Puedes cargar SIMAI Framework y declarar los conjuntos que necesita la página en una sola línea:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view admin"></script>
```

El Loader carga únicamente los componentes del conjunto que aparecen en la página. Consulta [Conectar un conjunto](/es/sets/connect/).

## Qué incluye el Framework y qué aporta un conjunto

- SIMAI Framework incluye botones, campos, menús, listas, formularios, ventanas, tokens y temas de uso general.
- Cada conjunto reúne las piezas necesarias para una tarea concreta y las construye a partir de componentes del Framework.
- Un conjunto puede utilizar otro. Por ejemplo, el chat muestra sus conversaciones con componentes de `view`. Declara todos los necesarios en la página.

La lista y la tabla sencillas siguen incluidas en SIMAI Framework de forma gratuita. Usa `view` cuando necesites ordenar, filtrar, paginar o mostrar los datos con otra vista.

## Catálogo de conjuntos

El catálogo recoge la versión más reciente de cada conjunto a partir del registro de versiones `@simai-studio/sets` y de sus manifiestos. Se actualiza junto con ellos.

:::card
### Administración — `admin`

Estructura de una interfaz administrativa: menú `sf-admin-menu` con secciones recibidas por el puerto de navegación, búsqueda, menú de objeto, edición y ajustes, marco de página `sf-admin-shell`, lista de notificaciones `sf-admin-notifications` e indicador de tareas en segundo plano `sf-admin-activity`.

- Versión: **1.2.3**, entrega `admin-dfdf718c8ae4` del 27/11/2026, compilada con SIMAI Framework `ui-4f5678e8c0ed` (núcleo `>=1.67.0`).
- Componentes: `sf-admin-menu` 1.17.2, `sf-admin-shell` 1.0.1 (preliminar), `sf-admin-notifications` 1.0.0 (preliminar), `sf-admin-activity` 1.0.0 (preliminar).
- Paquete npm: `@simai-studio/admin`. Declaración en la página: `data-sf-sets="admin"`.
- Licencia Pro: gratuita para pequeñas empresas y para uso no comercial. Los demás usos requieren una licencia comercial de SIMAI.
- [Documentación del conjunto](/es/sets/admin/) · [Sitio del conjunto: admin.simai.io](https://admin.simai.io/)
:::

:::card
### Gráficos — `chart`

Gráficos de líneas, barras, sectores, calor, embudo, indicador, dispersión, caja y bigotes, radar, velas, cascada, árboles, cronologías, Sankey, proyección solar y mapas. Cada gráfico incluye información emergente, cursor de teclado, descripción textual y una tabla de datos.

- Versión: **1.3.0**, entrega `chart-105ea59b8819` del 22/11/2026, compilada con SIMAI Framework `ui-078a4b4c6f6e` (núcleo `>=1.38.0`).
- Componentes: `sf-chart-bar` 0.6.0 (preliminar), `sf-chart-box` 0.2.0 (preliminar), `sf-chart-candlestick` 0.1.1 (preliminar), `sf-chart-funnel` 0.1.1 (preliminar), `sf-chart-gauge` 0.1.1 (preliminar), `sf-chart-heatmap` 0.1.2 (preliminar), `sf-chart-line` 0.5.0 (preliminar), `sf-chart-map` 0.1.1 (preliminar), `sf-chart-metric` 1.0.0 (preliminar), `sf-chart-parts` 0.4.0 (preliminar), `sf-chart-pie` 0.4.0 (preliminar), `sf-chart-radar` 0.2.0 (preliminar), `sf-chart-sankey` 0.1.1 (preliminar), `sf-chart-scatter` 0.2.0 (preliminar), `sf-chart-sparkline` 0.2.1 (preliminar), `sf-chart-sunburst` 0.1.1 (preliminar), `sf-chart-timeline` 0.1.1 (preliminar), `sf-chart-treemap` 0.1.1 (preliminar), `sf-chart-waterfall` 0.2.0 (preliminar).
- Paquete npm: `@simai-studio/chart`. Declaración en la página: `data-sf-sets="chart"`.
- Licencia Pro: gratuita para pequeñas empresas y para uso no comercial. Los demás usos requieren una licencia comercial de SIMAI.
- [Documentación del conjunto](/es/sets/chart/)
:::

:::card
### Chat — `chat`

Conversaciones dentro de una página: ventana de chat `sf-chat-window` con lista de conversaciones, historial, cuadro de entrada y participantes, mensaje `sf-chat-message`, cuadro de entrada `sf-chat-composer`, selector de interlocutor `sf-chat-interlocutor` y lista de conversaciones `sf-chat-threads`.

- Versión: **1.1.2**, entrega `chat-781e310b0302` del 27/11/2026, compilada con SIMAI Framework `ui-4f5678e8c0ed` (núcleo `>=1.58.0`).
- Componentes: `sf-chat-window` 1.14.6, `sf-chat-message` 1.8.2, `sf-chat-composer` 1.3.1, `sf-chat-interlocutor` 1.0.9, `sf-chat-threads` 2.0.5.
- Paquete npm: `@simai-studio/chat`. Declaración en la página: `data-sf-sets="chat"`.
- Licencia Pro: gratuita para pequeñas empresas y para uso no comercial. Los demás usos requieren una licencia comercial de SIMAI.
- Conjunto necesario: `view` `>=1.3.0 <2.0.0`.
- [Documentación del conjunto](/es/sets/chat/)
:::

:::card
### Editor de páginas — `editor`

Editor de bloques `sf-editor`: diseño y texto en un único documento, edición por niveles, catálogo de bloques, parámetros, enlace con datos, creador de bloques y panel de página. La aplicación proporciona la página, los bloques, el tema, los permisos y las fuentes de datos.

- Versión: **1.6.3**, entrega `editor-bf638d73f3ea` del 28/11/2026, compilada con SIMAI Framework `ui-4f5678e8c0ed` (núcleo `>=1.43.0`).
- Componentes: `sf-editor` 1.6.3.
- Paquete npm: `@simai-studio/editor`. Declaración en la página: `data-sf-sets="editor"`.
- Licencia Pro: gratuita para pequeñas empresas y para uso no comercial. Los demás usos requieren una licencia comercial de SIMAI.
- [Documentación del conjunto](/es/sets/editor/)
:::

:::card
### Efectos — `effects`

Fondos animados para páginas: el elemento `sf-effect`, su motor y el catálogo de efectos.

- Versión: **1.0.0**, entrega `effects-ad9823f83a56` del 03/11/2026, compilada con SIMAI Framework `ui-eea8c0a97cc7` (núcleo `>=1.25.0`).
- Componentes: `sf-effect` (preliminar).
- Paquete npm: `@simai-studio/effects`. Declaración en la página: `data-sf-sets="effects"`.
- Licencia: Apache-2.0, la misma que SIMAI Framework.
- [Documentación del conjunto](/es/sets/effects/) · [Sitio del conjunto: effects.simai.io](https://effects.simai.io/)
:::

:::card
### Correo — `mail`

Piezas del editor de correo: lista de mensajes `sf-mail-letters`, biblioteca de bloques `sf-mail-library`, estructura `sf-mail-structure`, lienzo `sf-mail-canvas` y panel de propiedades `sf-mail-inspector`. La aplicación proporciona los correos y los bloques y se encarga de guardarlos.

- Versión: **1.0.2**, entrega `mail-2cc3c5454ba2` del 27/11/2026, compilada con SIMAI Framework `ui-4f5678e8c0ed` (núcleo `>=1.69.0`).
- Componentes: `sf-mail-library` 1.0.8, `sf-mail-letters` 1.1.3, `sf-mail-structure` 1.1.2, `sf-mail-canvas` 1.1.10, `sf-mail-inspector` 1.1.5.
- Paquete npm: `@simai-studio/mail`. Declaración en la página: `data-sf-sets="mail"`.
- Licencia Pro: gratuita para pequeñas empresas y para uso no comercial. Los demás usos requieren una licencia comercial de SIMAI.
- [Documentación del conjunto](/es/sets/mail/)
:::

:::card
### Vistas de datos — `view`

Los registros de la aplicación se muestran mediante una vista `sf-view` conectada al puerto de datos, una tabla `sf-view-table` con búsqueda, filtros, ordenación, paginación, columnas y acciones de fila, una ficha de registro `sf-view-properties`, un flujo `sf-view-flow`, un tablero `sf-view-board`, tarjetas `sf-view-cards` y un calendario `sf-view-calendar`.

- Versión: **1.20.1**, entrega `view-576ff3348e33` del 28/11/2026, compilada con SIMAI Framework `ui-4f5678e8c0ed` (núcleo `>=1.69.0`).
- Componentes: `sf-view` 1.41.1, `sf-view-table` 1.40.1, `sf-view-properties` 1.33.1, `sf-view-flow` 1.3.2 (preliminar), `sf-view-board` 1.5.2 (preliminar), `sf-view-cards` 1.5.4 (preliminar), `sf-view-calendar` 1.3.3 (preliminar).
- Paquete npm: `@simai-studio/view`. Declaración en la página: `data-sf-sets="view"`.
- Licencia Pro: gratuita para pequeñas empresas y para uso no comercial. Los demás usos requieren una licencia comercial de SIMAI.
- [Documentación del conjunto](/es/sets/view/)
:::

## Trabajar con conjuntos

- [Conectar un conjunto](/es/sets/connect/): una línea en la página.
- [Versiones y compatibilidad](/es/sets/versions/): qué versión del conjunto funciona con tu SIMAI Framework.
- [Licencia](/es/sets/licence/): qué conjuntos requieren licencia.
- [Nombres de los componentes](/es/sets/names/): cómo se evitan los conflictos entre conjuntos.
