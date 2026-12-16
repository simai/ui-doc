---
title: "Uso en una página"
description: "Cómo usar un componente Smart desde HTML y JavaScript: atributos y propiedades, eventos change, solicitudes cancelables, notificaciones de acciones completadas y botones con data-sf-action."
---

# Uso en una página

Puedes utilizar un componente Smart directamente en el marcado HTML o desde JavaScript, sin crear una composición. Pasa los ajustes mediante atributos o propiedades, lee los valores del elemento, escucha eventos del DOM e invoca acciones con los métodos del elemento o con botones que lleven `data-sf-action`.

## Añadir un componente a una página

La distribución `ui` incluye componentes Smart en `distr/smart/`. El cargador los localiza usando `window.sfPath`, que el modelo de proyecto establece una vez antes de cargar `core.js`. Consulta [Orden de carga](/es/guide/connection/project-setup/#orden-de-carga) y [Configuraciones globales](/es/guide/connection/project-setup/#configuración-global). Incluye estas tres líneas en la cabecera de la página:

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>window.sfPath = '/assets/simai-framework/ui/distr/';</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

Una vez cargado Core, agrega la etiqueta de componente a la página:

:::internal_preview {size="tall" title="Ejemplo interactivo"}
[Abrir la demostración](/es/demos/guide/smart-button/)
:::

:::code {src="../../../../examples/guide/smart-button/index.es.html" lang="html" title="index.html"}
:::

Cuando el cargador encuentra `<sf-button>`, carga el botón inteligente y sus dependencias. También incorpora elementos añadidos posteriormente, como el marcado recibido del servidor.

- El primer componente Smart carga el [runtime compartido](/es/guide/smart-components/runtime/) una vez para la página.
- Fija la misma versión para Core y los componentes Smart. Todos los archivos deben proceder de esa versión. Consulta [Versión y registro de versión](/es/guide/connection/delivery/#versión-y-registro-de-versión).
- Para usar un componente de un paquete, declara el paquete en `SF_BOOT_CONFIG.packages` antes de cargar Core, luego añade la etiqueta del componente. Si el paquete no está presente en la configuración, Loader omite el componente y registra la etiqueta y el motivo en la consola. Esto se aplica a `<sf-view-table>`, `<sf-view>`, `<sf-view-properties>`, `<sf-admin-menu>` y a otros componentes del paquete `pro`. Consulta [Paquete preconstruido `pro`](/es/guide/introduction/structure/#distribución-compilada-del-paquete-pro) y [Paquetes de socios y de proyecto](/es/guide/smart-components/packages/).

## Esperar a que el componente esté listo

Si tu script necesita usar un elemento en cuanto aparezca en la página, espera hasta que su etiqueta esté definida:

```js
await SF.whenDefined('button'); // Equivale a customElements.whenDefined('sf-button')
const button = document.querySelector('sf-button');
```

- Espera incluso si ya se ha cargado el script del componente. La etiqueta puede definirse solo después de que esté disponible el entorno de ejecución compartido.
- Las configuraciones y valores están listas para usar en cuanto se defina la etiqueta.
- `SF.whenDefined()` no carga el componente. Si su etiqueta no aparece en la página, la promesa queda pendiente. Para crear un elemento nuevo, usa `await SF.createAsync('button')`. Consulta [Eventos del cargador](/es/guide/connection/loader/#eventos-de-loader).
- El elemento envía el evento base `sf-after-render` después de cada renderizado. Véase [Interfaz base](/es/guide/smart-components/model/#interfaz-base).

## Ejemplo

```html
<sf-switch id="notify" label="Notificaciones" name="notify"></sf-switch>

<sf-modal id="confirm" heading="¿Eliminar el registro?">…</sf-modal>
<button type="button" data-sf-action="confirm.open">Eliminar</button>

<script>
  document.querySelector('#notify')
    .addEventListener('change', (event) => console.log(event.currentTarget.checked));
</script>
```

| Miembro de la interfaz | Cómo usarlo en la página |
|:---|:---|
| Configuración | Asigna un atributo de etiqueta como `label` o `size`. Pasa listas y objetos como propiedades, por ejemplo `element.items = [...]`. |
| Valor | Lee una propiedad del elemento, como `element.checked` o `element.selected`. |
| Evento | Llama `addEventListener` al elemento. |
| Acción | Llamar a un método como `element.open()` o usar un botón con `data-sf-action="<id>.<action>"`. |

## Nombres de eventos

Los nombres de eventos y los payloads provienen del [vocabulario compartido](/es/guide/smart-components/names/). El manifiesto declara un evento con un **verbo** como `close`, `saved`, o `change`. La compilación deriva el nombre del evento DOM:

| Tipo | Patrón | Ejemplo |
|:---|:---|:---|
| Solicitud | `<tag>-<verb>` | `sf-view-properties-close` |
| Evento completado | `<tag>-<verb>ed` | `sf-view-properties-saved` |
| Evento de característica compartida | `sf-<trait>-<verb>` con `tag` en `detail` | `sf-field-reset` |
| Evento de navegador nativo | Nombre nativo cuando `"carries": "native"` | `change`, `input` |
| Componente de evento del paquete de partner | `<tag>-<verb>` con el prefijo del paquete | `acme-map-pick` |

Las reglas de composición reciben el evento como `<role>.<verb>`. Ingresa solo el verbo en la lista `events` del manifiesto. Un nombre `sf-…` allí es un error porque la compilación genera ese nombre. Marca un verbo específico de componente con `"own-verb": true` y almacena su etiqueta visible para el usuario en el archivo de idiomas bajo `events.<name>.label`.

- `detail` siempre es un objeto, como en `select {ids}` y `delete {ids, revisions}`.
- Incluye solo identificadores y datos en `detail`. Deje DOM elementos fuera de la carga útil.
- Los nombres de eventos no utilizan puntos ni el sufijo `-intent`. Los nombres antiguos como `sf-accordion:toggle`, `sf-menu:navigate`, `sf-field:reset` y `sf-code-input:complete` permanecen disponibles como alias con una fecha de expiración, mientras que los componentes adoptan el patrón de nomenclatura.
- Cada acción genera un evento, que es desencadenado por el componente que posee la acción. El paso `emit` de una composición crea un evento distinto para la composición. No transmite el evento de una pieza bajo el nombre de la composición.

## Evento change

`change` reporta una **acción del usuario**: el usuario cambió un valor directamente o presionó un botón que provocó una acción como el reinicio.

- Establecer un valor externamente a través de una configuración, una acción o el restablecimiento de un formulario no envía una notificación de cambio. Los campos HTML nativos se comportan de la misma manera.
- Una regla de composición que también debe observar cambios externos escucha `data.<key>` en la clave vinculada al valor.
- Un campo de formulario puede utilizar eventos nativos `input` y `change` (`"carries": "native"`). Deben llegar al elemento anfitrión. Lee el valor desde el anfitrión en el listener porque `event.target` podría ser un input interno.

```js
const quantity = document.querySelector('#amount');
quantity.addEventListener('change', () => {
  // Lee el valor del anfitrión: event.target puede ser un campo interno.
  console.log(quantity.value);
});
```

## Solicitudes cancelables

Declara `"cancelable": true` cuando un componente dispara un evento **antes** de actuar y espera una decisión.

| Quién puede rechazar | Cómo |
|:---|:---|
| Página | Llamar `event.preventDefault()`. |
| Regla de composición | Usa el paso `refuse`. Consulta [Reglas](/es/guide/smart-components/rules/). |

Si la solicitud es rechazada, la acción devuelve `refused`. Ejemplos incluyen restablecer un campo a su valor heredado y cerrar una ventana.

```js
const editor = document.querySelector('#editor');
editor.addEventListener('sf-modal-close', (event) => {
  if (event.detail.unsaved && event.detail.reason !== 'api') {
    event.preventDefault(); // el diálogo permanece abierto
  }
});
```

## Botones con `data-sf-action`

Coloca `data-sf-action="<element ID>.<action>"` en un botón de página para invocar una acción sin escribir JavaScript. Las acciones disponibles se generan a partir de la lista de `actions` del componente.

```html
<sf-drawer id="filters" label="Filtros">…</sf-drawer>
<button type="button" data-sf-action="filters.open">Filtros</button>
<button type="button" data-sf-action="orders.refresh">Actualizar la lista</button>
```

El contenido de un slot simple también puede usar este atributo para solicitar una acción a la composición. Consulta [Slots](/es/guide/smart-components/slots/).

## Medir un componente

Muchas etiquetas de componente Smart usan `display: contents`. Sus hijos tienen dimensiones, pero el anfitrión ocupa cero píxeles. Por ejemplo, `<sf-button>` puede tener un `offsetHeight` de `0` aunque su botón sea visible y funcional. En pruebas automatizadas y herramientas de inteligencia artificial, mide el contenido renderizado, como `element.querySelector('button')`, o el primer elemento hijo.

Los estilos establecidos en la etiqueta aún llegan al marcado renderizado. En conjunto con `display: contents`, la etiqueta mantiene estilos heredables para color, fuente (excepto el tamaño de fuente), alineación del texto y justificación, y `direction`, así como todos los `--sf-…` propiedades personalizadas. El marcado del componente hereda estilos proporcionados a través de un atributo `style`, `element.style.color`, o `element.style.setProperty('--sf-…', …)`. El tamaño de fuente se excluye del anfitrión para evitar aplicar un tamaño relativo dos veces.

## Límites de la interfaz de página

- Lee el estado a través de valores. La interfaz no tiene métodos de obtención.
- Escucha por los eventos propios del componente. Sus piezas son internas al componente.
- El estado es visible en el marcado sin las clases de estado añadidas por un script. Consulta [Marcado y plantillas](/es/guide/smart-components/markup/).

## Véase también

- [Modelo de componentes](/es/guide/smart-components/model/) describe las cuatro partes de la interfaz.
- [Carga y el entorno de ejecución compartido](/es/guide/smart-components/runtime/) explica el orden de carga.
- [Ventanas y paneles](/es/guide/smart-components/layers/) cubre las razones del cierre y el evento `<tag>-close`.
- [Nombres y vocabulario compartido ](/es/guide/smart-components/names/) lista verbos de evento y sus cargas.
