---
title: "JavaScript API"
description: "Índice de window.SF con funciones y objetos públicos de Framework por nivel y enlaces a su documentación."
---

# JavaScript API

Framework expone sus funciones y objetos en `window.SF`. Este índice agrupa los nombres públicos según el módulo que los incorpora a la página y enlaza a su ficha en [Funciones](/es/guide/functions/) o a la página que los describe. La API de cada componente (`SF.Input`, `SF.Tabs`, entre otros) se documenta en su ficha.

Los nombres públicos conservan su significado. Cambiarlos o retirarlos requiere una entrada en el registro de cambios, como ocurre con los atributos (consulta [Ciclo de vida de los cambios](/es/guide/connection/change-lifecycle/)). Los nombres internos de `SF.__internal` pueden cambiar en cualquier versión. Evita invocarlos desde la página. Los anteriores, expuestos directamente en `SF` (`SF.send`, `SF.litHtml` y otros), funcionan hasta la fecha indicada en el registro de cambios y su uso queda registrado en `SF.deprecations`.

Los paquetes de componentes (pro, view, chat, mail, editor, effects y chart) exponen sus funciones mediante `SF.package('<paquete>')`. Consulta la documentación del paquete correspondiente y la [API de paquetes](/es/guide/functions/loading/package/).

## Nombres por nivel

Esta sección se basa en el contrato de la versión `ui-87018fb0417e` (`core/contracts/public-js-api.json`) y se actualiza con la distribución.

### Núcleo

Disponibles en cuanto se ejecuta `core.js`, sin esperas.

| Nombre | Función | Referencia |
|:---|:---|:---|
| `SF.aliases` | Nombres anteriores de eventos, opciones y atributos de un elemento. | [Nombres y términos comunes](/es/guide/smart-components/names/) |
| `SF.Assembly` | Entorno de ejecución de composiciones predefinidas. | [Composiciones predefinidas](/es/guide/smart-components/assemblies/) |
| `SF.breakpoints` | Puntos de interrupción de ancho para scripts. | [Puntos de interrupción](/es/guide/functions/screen/breakpoints/) |
| `SF.codeCopy` | Permite copiar un fragmento de código al pulsarlo en el texto. | [Copiar código en el texto](/es/guide/functions/actions/code-copy/) |
| `SF.Composition` | Funciones auxiliares de composición y del editor de bloques. | [API de composición](/es/guide/layouts/reference/api/) |
| `SF.copyFeedback` | Confirma la copia en un botón propio: muestra una marca, anuncia «Copiado» al lector de pantalla y ofrece una indicación si la copia falla. | [Copiar texto](/es/guide/functions/actions/copy-text/) |
| `SF.copyText` | Copia texto en el portapapeles. | [Copiar texto](/es/guide/functions/actions/copy-text/) |
| `SF.deprecations` | Nombres anteriores que aún se aceptan y sus sustitutos. | [Ciclo de vida de los cambios](/es/guide/connection/change-lifecycle/) |
| `SF.device` | Determina la disposición disponible para el componente (móvil o escritorio), el tipo de puntero y los elementos que corresponden al filtro devices. | [Dispositivo, disposición y puntero](/es/guide/functions/screen/device/) |
| `SF.displaySettings` | Tamaño del texto, esquema de color, espaciado y movimiento elegidos por el usuario para el sitio. | [Preferencias de visualización](/es/guide/functions/person/display-settings/) |
| `SF.EarlyPort` | Puertos declarados en el marcado: envían la primera solicitud antes de cargar el código del componente. | [Datos del servidor](/es/guide/smart-components/data/) |
| `SF.Effects` | Nombre anterior del motor de efectos de fondo. El actual es `SF.package('effects')`. | [Efectos de fondo](/es/guide/layouts/building/background-effects/) |
| `SF.format` | Formatea fechas, días, números y tamaños de archivos en el idioma de la página. | [Fechas, números y tamaños](/es/guide/functions/text/format/) |
| `SF.FragmentRefresh` | Actualiza un bloque mediante sus enlaces y formularios sin recargar toda la página. | [Actualizar un bloque](/es/guide/layouts/building/block-refresh/) |
| `SF.icons` | Lista de iconos que el usuario puede elegir. | [Selección de iconos](/es/guide/functions/person/icons/) |
| `SF.language` | Idioma de la página y términos añadidos para los componentes. | [Idioma de la página](/es/guide/functions/text/language/) |
| `SF.loadRuntime` | Carga el entorno compartido de los componentes Smart. Lo invoca Loader. | [Carga y entorno compartido](/es/guide/smart-components/runtime/) |
| `SF.locales` | Lista de idiomas de SIMAI y elección del idioma del sistema entre ellos. | [Idioma de la página](/es/guide/functions/text/language/) |
| `SF.longPress` | Detecta una pulsación prolongada en listas, tarjetas y tableros. | [Pulsación prolongada](/es/guide/functions/screen/long-press/) |
| `SF.Mask` | Aplica una máscara de entrada y da formato al valor del campo. | [Máscara de entrada](/es/guide/functions/text/mask/) |
| `SF.menu` | Abre el menú de acciones compartido de la página junto a un botón o en una posición y devuelve la opción elegida. | [Menú contextual](/es/smart/navigation/context-menu/#un-solo-menú-para-la-página) |
| `SF.newTabLink` | Añade o vuelve a aplicar el icono y el texto que indican que el enlace abre otra pestaña. | [Enlace](/es/components/navigation/link/#nueva-pestaña) |
| `SF.notifications` | Configuración del área de notificaciones y mensajes mostrados. | [Notificaciones](/es/guide/functions/actions/notify/) |
| `SF.notify` | Muestra un mensaje en el área de notificaciones de la página. | [Notificaciones](/es/guide/functions/actions/notify/) |
| `SF.package` | Devuelve la API de un paquete de componentes con las funciones que este ha registrado. | [API de paquetes](/es/guide/functions/loading/package/) |
| `SF.pageLanguage` | Determina el idioma aplicable a un nodo de la página. | [Texto del componente](/es/guide/functions/text/page-text/) |
| `SF.pageText` | Devuelve el término del componente en el idioma del nodo. | [Texto del componente](/es/guide/functions/text/page-text/) |
| `SF.Position` | Mantiene un panel flotante junto a su ancla. | [Posicionamiento respecto al ancla](/es/guide/functions/screen/position/) |
| `SF.Preferences` | Guarda las preferencias de vista del usuario: orden, ancho y criterios de ordenación. | [Preferencias de vista](/es/guide/functions/person/preferences/) |
| `SF.readingPosition` | Guarda la posición de lectura en una columna con desplazamiento. | [Posición de lectura](/es/guide/functions/screen/reading-position/) |
| `SF.ready` | Espera al inicio de Loader. Se puede usar como promesa o invocar como función. | [Disponibilidad de Loader](/es/guide/functions/loading/ready/) |
| `SF.RegionNavigation` | Navega entre páginas sustituyendo la región de contenido. | [Navegación por regiones](/es/guide/layouts/building/region-navigation/) |
| `SF.RuleLoader` | Reglas de carga y registro de paquetes de componentes. | [Paquetes de componentes](/es/guide/connection/loader/#paquetes-de-componentes) |
| `SF.runtimeModule` | Módulo del entorno compartido para un componente Smart compilado. | [Carga y entorno compartido](/es/guide/smart-components/runtime/) |
| `SF.safeHref` | Determina si se puede conservar la dirección de un enlace. | [HTML de terceros](/es/guide/functions/text/sanitize-html/) |
| `SF.sanitizeHtml` | Sanea HTML de una fuente externa antes de insertarlo en la página. | [HTML de terceros](/es/guide/functions/text/sanitize-html/) |
| `SF.shortcuts` | Atajos de teclado de la página: registro, conflictos y grabación de teclas. | [Tooltip: atajo de teclado](/es/smart/feedback/tooltip/) |
| `SF.tags` | Etiquetas anteriores de componentes Smart que han cambiado de nombre. | [Nombres y términos comunes](/es/guide/smart-components/names/) |
| `SF.workspace` | Gestiona el área de trabajo: lista, contenido principal y panel. | [Área de trabajo](/es/guide/layouts/building/workspace/) |

### Loader

Están disponibles cuando Loader ha arrancado, después del evento `sf-loader-init` o de `await SF.ready`.

| Nombre | Función | Referencia |
|:---|:---|:---|
| `SF.create` | Crea el elemento de un componente por su nombre. | [Crear un elemento](/es/guide/functions/loading/create/) |
| `SF.createAsync` | Crea el elemento y espera a que se defina su etiqueta. | [Crear un elemento](/es/guide/functions/loading/create/) |
| `SF.Loader` | Carga componentes bajo demanda y observa las nuevas partes de la página. | [Carga bajo demanda](/es/guide/functions/loading/loader/) |
| `SF.loadSmartBase` | Carga la base de los componentes Smart. | [Cargar la base de los componentes Smart](/es/guide/functions/loading/smart-base/) |
| `SF.smartBaseReady` | Promesa que se resuelve cuando la base de los componentes Smart está lista, independientemente del mecanismo de carga. | [Cargar la base de los componentes Smart](/es/guide/functions/loading/smart-base/) |
| `SF.whenDefine` | Nombre anterior de `SF.whenDefined`. | [Esperar a un elemento](/es/guide/functions/loading/when-defined/) |
| `SF.whenDefined` | Espera a que se defina un elemento Smart. | [Esperar a un elemento](/es/guide/functions/loading/when-defined/) |
| `SF.whenFieldRenderers` | Carga el conjunto de renderizadores de campos. | [Campos por tipo de propiedad](/es/guide/smart-components/field-renderers/) |

### Base de los componentes Smart

Están disponibles al aparecer el primer elemento Smart de la página o después de `await SF.loadSmartBase()`.

| Nombre | Función | Referencia |
|:---|:---|:---|
| `SF.html` | Etiqueta de plantilla para renderizar elementos Smart. | [Crear un componente Smart](/es/guide/functions/loading/smart/) |
| `SF.nothing` | Representa un espacio vacío en la plantilla. | [Crear un componente Smart](/es/guide/functions/loading/smart/) |
| `SF.render` | Renderiza la plantilla en un nodo. | [Crear un componente Smart](/es/guide/functions/loading/smart/) |
| `SF.SfBaseElement` | Clase base de los elementos Smart. | [Crear un componente Smart](/es/guide/functions/loading/smart/) |
| `SF.smart` | Clase base y funciones auxiliares para crear un componente Smart. | [Crear un componente Smart](/es/guide/functions/loading/smart/) |

### Scripts de los componentes

El objeto de un componente está disponible cuando Loader lo detecta en el marcado y lo carga. Sus métodos se describen en la ficha correspondiente.

| Nombre | Referencia |
|:---|:---|
| `SF.AdminMenu` | [Base de Admin Menu](/es/components/internal/admin-menu/#javascript) |
| `SF.AnchoredBadge` | [Insignias](/es/components/feedback/badges/#insignia-anclada) |
| `SF.ButtonGroup` | [Grupo de botones](/es/components/actions/button-group/#javascript) |
| `SF.Carousel` | [Carrusel](/es/components/overlays-media/carousel/) |
| `SF.Checkbox` | [Casilla de verificación](/es/components/forms/checkbox/#javascript) |
| `SF.Clipboard` | [Copiar](/es/components/actions/clipboard/#javascript) |
| `SF.CompositionOverlay` | [Capa del editor](/es/smart/editor/composition-overlay/#métodos) |
| `SF.CountryCode` | [Código de país](/es/components/forms/country-code/#javascript) |
| `SF.DownloadFile` | [Descarga de archivos](/es/components/actions/download-file/#javascript) |
| `SF.fieldRenderers` | [Campos por tipo de propiedad](/es/guide/smart-components/field-renderers/) |
| `SF.FileUpload` | [Carga de archivos](/es/components/forms/file-upload/#javascript) |
| `SF.Flag` | [Bandera](/es/components/content/flag/#javascript) |
| `SF.Gallery` | [Galería](/es/smart/content/gallery/#vista-sin-galería) |
| `SF.Highlight` | [Resaltado de código](/es/components/content/highlight/#javascript) |
| `SF.InlineEditor` | [Editor en línea](/es/smart/editor/inline-editor/#métodos) |
| `SF.Input` | [Campos de texto](/es/components/forms/inputs/#javascript) |
| `SF.ProgressBar` | [Barra de progreso](/es/components/feedback/progress-bar/#javascript) |
| `SF.ProgressScale` | [Escala de progreso](/es/components/feedback/progress-scale/#javascript) |
| `SF.Radio` | [Botones de opción](/es/components/forms/radio/#javascript) |
| `SF.RangeSlider` | [Control de intervalo](/es/components/forms/range-slider/#javascript) |
| `SF.Resizer` | [Cambiar el ancho](/es/smart/overlays/resizer/#métodos) |
| `SF.Scrollbar` | [Barra de desplazamiento](/es/components/tools/scrollbar/#javascript) |
| `SF.Slider` | [Deslizador de contenido](/es/components/overlays-media/slider/#javascript) |
| `SF.Sortable` | [Arrastrar y soltar](/es/smart/editor/sortable/#métodos) |
| `SF.Spinner` | [Indicador de actividad](/es/components/feedback/spinner/#javascript) |
| `SF.Switch` | [Interruptor](/es/components/forms/switch/#javascript) |
| `SF.Tab` | [Pestañas: nombres anteriores](/es/components/navigation/tabs/#nombres-anteriores) |
| `SF.Tabs` | [Pestañas](/es/components/navigation/tabs/#javascript) |
| `SF.Textarea` | [Campo multilínea](/es/components/forms/textarea/#javascript) |
| `SF.ThemePalette` | [Color: el tema en el código](/es/smart/forms/color/#tema-en-código) |
| `SF.Toast` | [Mensajes emergentes](/es/components/feedback/toast/#javascript) |
| `SF.Tree` | [Árbol](/es/components/navigation/tree/#javascript) |
| `SF.Verification` | [Código de verificación](/es/components/forms/verification/#javascript) |

## Véase también

- [Funciones](/es/guide/functions/) agrupa las funciones por tarea e incluye ejemplos.
- [Cómo funciona Loader](/es/guide/connection/loader/) explica qué ocurre al abrir una página y en qué orden están disponibles los nombres.
- [Ciclo de vida de los cambios](/es/guide/connection/change-lifecycle/) describe cómo se renombran y se retiran los nombres públicos.
