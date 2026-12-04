:::hero {layout=stage effect=registry-graph effect_theme=dark effect_settings='{"source": "registry-graph", "hrefPattern": "{path}"}' effect_data="data/registry-graph.json"}
# Todo lo que puedes crear

SIMAI Framework ofrece piezas listas para usar, desde tokens de diseño hasta componentes inteligentes. Cárgalas desde una CDN con una hoja de estilos y un script, sin npm ni compilación.

[Empieza en cinco minutos](/es/guide/introduction/quick-start/)

[Componentes](/es/components/)
:::

## Qué puedes crear

Prueba el panel de administración, el chat y el editor. Puedes explorar los registros, escribir en el chat y editar una página. Cada pestaña se carga al abrirla.

:::internal_preview {size=tall title="Panel de administración, chat y editor"}
[Abrir la demostración](/demos/home/showcase/)
:::

[Abre el panel de administración en su propia página](/demos/home/admin/). El panel, el chat y el editor son conjuntos de componentes con licencia Pro. Más abajo encontrarás la lista completa. SIMAI Framework se distribuye con la licencia Apache-2.0.

## Primeros pasos

1. Carga la hoja de estilos y el script desde la CDN.
2. Añade las clases o la etiqueta del componente a tu HTML.
3. Abre la página. El cargador detecta los componentes que contiene y carga lo necesario.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/core/css/core.min.css">
<script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/';</script>
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/core/js/core.min.js"></script>

<sf-button text="Guardar"></sf-button>
```

[Inicio rápido: página completa y comprobación de la instalación](/es/guide/introduction/quick-start/)

## Encuentra lo que necesitas

:::features
- **[Instalación](/es/guide/connection/project-setup/)** Carga el framework desde la CDN o desde tus propios archivos.
- **[Componentes](/es/components/)** Crea botones, campos y tarjetas con clases CSS.
- **[Componentes inteligentes](/es/smart/)** Usa etiquetas que incorporan interacciones para tablas, menús y formularios.
- **[Diseño de páginas](/es/guide/layouts/)** Organiza la página en secciones y bloques.
:::

:::features
- **[Temas](/es/guide/colour/themes/)** Usa los temas claro y oscuro o crea uno propio a partir de un color.
- **[Actualizaciones](/es/guide/connection/updating/)** Fija una versión y consulta el registro de cambios.
- **[Conjuntos de componentes](/es/sets/)** Consulta cómo cargar un conjunto, elegir una versión y comprobar su licencia.
- **[Trabajar con IA](/es/guide/standards/ai/)** Accede al índice `ai.json` y a la versión de texto de cada página.
:::

## Conjuntos de componentes

Cada conjunto agrupa componentes inteligentes de SIMAI Framework para una tarea. Consulta las versiones y el contenido de cada uno en el [catálogo de conjuntos](/es/sets/).

:::features
- **[Administración — admin](/es/sets/admin/)** Menú de administración, estructura de página y notificaciones. Pro. [admin.simai.io](https://admin.simai.io/).
- **[Datos — view](/es/sets/view/)** Tabla, ficha de registro, tablero, tarjetas y calendario. Pro.
- **[Chat — chat](/es/sets/chat/)** Ventana de chat, mensajes, campo de entrada y lista de conversaciones. Pro.
:::

:::features
- **[Editor — editor](/es/sets/editor/)** Un editor para todos los bloques de la página. Pro.
- **[Correo — mail](/es/sets/mail/)** Lista de mensajes, bloques, estructura, lienzo y panel de propiedades. Pro.
- **[Gráficos — chart](/es/sets/chart/)** Gráficos y diagramas. Pro.
- **[Efectos — effects](/es/sets/effects/)** Fondos animados. Gratuito. [effects.simai.io](https://effects.simai.io/).
:::

El paquete anterior, `pro`, seguirá disponible hasta el 1 de marzo de 2027 para los proyectos que hayan fijado su versión. Consulta la [guía de Pro](/es/pro/).

---

**SIMAI Framework** · versión `ui-da57c86bfa12` ·
[GitHub](https://github.com/simai/ui-source) ·
[Informar de un problema](https://github.com/simai/ui-source/issues) ·
[Versiones](/es/guide/connection/versions/) ·
[Apache-2.0](https://github.com/simai/ui-source/blob/main/LICENSE)
