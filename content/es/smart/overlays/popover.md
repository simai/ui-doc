---
title: "Panel emergente"
description: "Abre un panel pequeño junto a un botón para mostrar filtros, ajustes o una lista. Al cerrarlo, devuelve el foco al botón."
---

# Panel emergente

:badge[sf-popover]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

Un panel emergente se abre junto a un botón y puede contener un filtro, opciones de un campo o una lista de elementos para añadir. Pulsa `Escape` o haz clic fuera para cerrarlo y devolver el foco al botón. Usa un [menú contextual](/es/smart/navigation/context-menu/) para las acciones de un objeto, una [lista desplegable](/es/smart/navigation/dropdown/) para elegir el valor de un formulario y una [ventana modal](/es/smart/overlays/modal/) para una tarea que requiera toda la atención del usuario.

## Ejemplo

:::example {id="smart-components/popover/overview" label="Resultado"}
:::

## Marcado

Coloca un botón y una superficie dentro de `<sf-popover>`.

```html
<sf-popover label="Filtrar por estado">
  <sf-button slot="trigger" text="Estado"></sf-button>
  <div slot="content" class="p-2">…</div>
</sf-popover>
```

Asigna `slot="trigger"` al botón y `slot="content"` a la superficie. Ambos permanecen donde los renderiza la plantilla. Al pulsar cualquier parte del botón se abre o cierra la superficie. Los clics dentro de ella los gestiona su contenido.

La superficie proporciona el fondo, el radio de las esquinas, la sombra y el desplazamiento cuando el contenido supera la altura disponible. El contenido define su propio espacio interior. La superficie reserva `--sf-focus-room` (4 px) alrededor de los bordes para permitir el desplazamiento sin recortar el anillo de foco.

## Variantes

### Elegir el tipo de panel

Las ayudas emergentes, los indicadores de ayuda con signo de interrogación y los paneles emergentes comparten el mecanismo de posicionamiento. Se abren junto al anclaje, permanecen dentro de la ventana y se cierran con `Escape`. Elige el componente según el control que lo abre y el contenido.

| Tarea | Componente | Cómo se abre |
|:---|:---|:---|
| Mostrar el nombre breve o el atajo de teclado de un botón de icono o de un número | [Ayuda emergente](/es/smart/feedback/tooltip/) | Al pasar el puntero o recibir el foco durante medio segundo. En móvil, mediante pulsación prolongada. |
| Explicar el rótulo de un campo o un ajuste | [Indicador de ayuda](/es/smart/feedback/help-mark/) | Al pulsar un botón con signo de interrogación situado junto al rótulo. |
| Mostrar un filtro, ajustes, una lista o un formulario con varios campos | `sf-popover` | Al pulsar el botón. El foco puede entrar en el panel y vuelve al botón cuando se cierra. |

Deja los enlaces y botones fuera de las ayudas emergentes. Para contenido interactivo, usa un indicador de ayuda o un panel emergente.

:::example {id="smart-components/popover/which" label="Información emergente, indicador de ayuda y panel emergente"}
:::

### Posición

Define `placement` para situar la superficie respecto al botón: `bottom-end` (predeterminada), `bottom-start`, `top-start`, `top-end`, `inline-start` o `inline-end`. Las posiciones lógicas se reflejan en diseños de derecha a izquierda.

:::example {id="smart-components/popover/placement" label="Seis posiciones"}
:::

La superficie permanece junto al botón en el flujo de la página. Un antecesor con `overflow: hidden` la recorta. Deja espacio debajo del botón o elige otra posición.

### Anchura

Sin `width`, la superficie toma la anchura de la línea más larga. Define un valor como `width="20rem"` cuando el panel contenga filas de distinta longitud.

:::example {id="smart-components/popover/width" label="Anchura"}
:::

## Comportamiento

### Apertura y cierre

Consulta o modifica el atributo `open` para leer o cambiar la visibilidad de la superficie. Desde código, usa `show()`, `close()` o `toggle(force)`. Llama a `returnFocus()` para devolver el foco al botón. Antes de abrirse, el panel emite `sf-popover-open` (cancelable). Antes de cerrarse, emite `sf-popover-close` (cancelable) con `{reason, unsaved}`. Después de abrirse, emite `sf-popover-opened`. Después de cerrarse, emite `sf-popover-closed` con `{reason}`: `escape`, `outside`, `close` (se volvió a pulsar el botón) o `api`.

De forma predeterminada, la superficie se cierra al hacer clic fuera o pulsar `Escape`. Con `dismissible="false"` ambas formas de cierre se desactivan y la propia página llama a `close()`, por ejemplo tras completar un paso de un asistente.

```js
const popover = document.querySelector('sf-popover');

popover.addEventListener('sf-popover-opened', () => {
  popover.querySelector('[slot="content"] input')?.focus();
});
popover.addEventListener('sf-popover-closed', () => {
  applyFilter();
});
```

En el ejemplo, al abrir la superficie se enfoca el campo de búsqueda. Al cerrarla se filtra la lista.

:::example {id="smart-components/popover/focus-field" label="Enfocar el campo al abrir" preview=sandbox log="sf-popover-opened sf-popover-closed" log_open=false}
:::

## Accesibilidad

- Da un nombre accesible a la superficie. Define `label` en `<sf-popover>` para proporcionar su `aria-label`. Con `surface-role` elige `dialog` (predeterminado), `menu`, `listbox` o `group`. Si defines `role` directamente en `<sf-popover>`, el componente lo traslada a la superficie y registra un aviso.
- Asigna un nombre accesible al botón. El componente establece `aria-expanded` y `aria-haspopup` a partir del estado y el rol de la superficie.
- Al abrir la superficie, el foco permanece en el botón. Si el contenido se maneja con el teclado, mueve el foco al primer campo. Al cerrar el panel, el foco vuelve al botón.
- `Escape` cierra primero la capa abierta más interna. Si hay un calendario o una lista abiertos dentro del panel, la primera pulsación cierra solo ese control. Una superficie con `dismissible="false"` necesita su propio botón de cierre.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `placement` | string | `bottom-end` | `bottom-start`, `bottom-end`, `top-start`, `top-end`, `inline-start`, `inline-end`, `bottom`, `top`, `start`, `start-start`, `start-end`, `end`, `end-start`, `end-end` | Posición respecto al botón. top, bottom, start y end centran el panel sobre el eje del botón. Los sufijos -start y -end alinean los bordes correspondientes. inline-start e inline-end equivalen a start-start y end-start. start y end siguen la dirección de escritura. Si se alcanza el borde de la ventana, la superficie se desplaza a lo largo del botón o cambia de lado. |
| `label` | string | vacío | — | Nombre accesible de la superficie. Si una superficie tiene rol pero no tiene rótulo, las tecnologías de asistencia la anuncian sin nombre. |
| `width` | string | vacío | — | Anchura de la superficie. En su ausencia, la determina la línea más larga, lo que puede producir una lista de nombres demasiado ancha o irregular. |
| `offset` | string | vacío | — | Separación entre el botón y el panel, expresada como token (var(--sf-space-1\/3)) o longitud CSS. Sin valor, el panel toca el botón o deja el espacio que ocupa su flecha. |
| `arrow` | boolean | false | — | Dibuja una flecha que apunta al botón. Está desactivada por defecto. Un solo filtro aplica la sombra al panel y a la flecha a la vez. Con flecha, el propio panel no se desplaza, y la separación predeterminada es el alcance de la flecha (nivel 1/2), salvo que se defina offset. |
| `dismissible` | boolean | true | — | Permite cerrar con Escape o haciendo clic fuera. Si la página gestiona el cierre, puede desactivar esta opción y llamar a close() cuando corresponda. |
| `surface-role` | string | `dialog` | `dialog`, `menu`, `listbox`, `group` | Rol de la superficie para tecnologías de asistencia. Defínelo en sf-popover. La superficie recibe role, y el control de apertura, aria-haspopup. |
| `unsaved` | boolean | false | — | — |
| `open` | boolean | false | — | Visibilidad de la superficie. Se puede leer o modificar mediante el atributo reflejado. |
| `anchor` | object | `null` | — | Ancla la superficie a otro control, como un chip, una cabecera de columna o una celda. Al cerrar, el foco vuelve al anclaje. Si se pulsa el anclaje con la superficie abierta, esta se cierra (`reason` `close`). En su ausencia, se abre junto al componente y su control de apertura. Solo disponible como propiedad. |

#### Común a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nombre de la plantilla de renderización. La plantilla integrada es `default`. |
| `root-class` | string | vacío | — | Clases CSS personalizadas del elemento renderizado. |
| `root-style` | string | vacío | — | Estilos personalizados del elemento renderizado, como `max-width: 20rem`. |

Cada atributo tiene una propiedad equivalente en camelCase en el elemento. Por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad de `template` es `templateName`.

### Métodos

| Método | Devuelve | Descripción |
|:---|:---|:---|
| `toggle(args?: object\|boolean)` | boolean | Alterna el estado del panel o recibe un booleano para imponer un estado determinado. |
| `show()` | boolean | Abre el panel. |
| `close(args?: object)` | boolean | Cierra el panel. |
| `returnFocus()` | vacío | Devuelve el foco al control de apertura. |

### Eventos

Los eventos se emiten en el elemento y se propagan. Sus nombres usan verbos del [vocabulario compartido](/es/guide/smart-components/names/). Consulta el [modelo de componentes](/es/guide/smart-components/model/#interfaz-base) para ver los eventos comunes a todos los componentes.

| Evento | `detail` | Cuándo se emite |
|:---|:---|:---|
| `sf-popover-open` | objeto vacío | Se emite antes de abrir mediante `show()`, `toggle()` o el control de apertura. Cancélalo con `preventDefault()` para mantener cerrada la superficie y hacer que la llamada devuelva `refused`. Tras abrir, el componente emite `sf-popover-opened`. |
| `sf-popover-opened` | objeto vacío | La superficie se ha abierto. Se emite después de que `open` pase a `true` mediante `show()` o una asignación directa de la página. |
| `sf-popover-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | Se emite antes de cerrar mediante `close()`, `toggle()`, el control de apertura, Escape o un clic fuera. Cancélalo con `preventDefault()` para mantener la superficie abierta. `detail.reason` identifica el motivo. Después del cierre se emite `sf-popover-closed`. |
| `sf-popover-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Se emite después de que `open` pase a `false`. `detail.reason` identifica el motivo (`api` si la página asignó la propiedad). |

### Acerca del componente

| | |
|:---|:---|
| Etiqueta | `<sf-popover>`, contrato `smart.popover`, versión `1.11.0` |
| Distribución | Versión del framework `ui-da57c86bfa12` |
| [Estado](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Está documentado y probado en su propio escenario. Sigue pendiente su validación en productos y puede cambiar en versiones futuras. |
| Antes de cargar el código | Sin marcador de posición. Véase [Espacio reservado antes de que se cargue el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/popover` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-popover` |

## Véase también

- [Menú contextual](/es/smart/navigation/context-menu/) — acciones sobre un objeto.
- [Panel lateral](/es/smart/overlays/drawer/) — panel lateral del espacio de trabajo.
- Receta: [Lista de notificaciones](/es/recipes/notify/notifications/)
