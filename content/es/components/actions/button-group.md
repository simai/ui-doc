---
title: "Grupo de botones"
description: "Agrupa botones relacionados en un único control con un borde común."
profile: reference
---

# Grupo de botones

:badge[sf-button-group]{variant=outline scheme=on-surface size=1/2} :badge[1.7.2]{variant=outline scheme=on-surface size=1/2}

El grupo reúne varios botones relacionados en un control compacto. Las esquinas exteriores conservan el radio de los botones y los bordes contiguos se unen. Úsalo para acciones relacionadas sobre el mismo objeto. Para seleccionar un único valor entre varias opciones, usa el [selector segmentado Smart](/es/smart/actions/segmented/), que puede mostrar botones o una pista hundida con un indicador de selección.

## Ejemplo

:::example {id="components/button-group/overview" label="Grupo de botones"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: un contenedor `<div class="sf-button-group">` con [botones](/es/components/actions/buttons/) `sf-button` como hijos directos.

- El grupo solo une los botones que son hijos directos del contenedor. Los botones de icono `sf-icon-button` se unen de la misma forma que los botones con etiqueta.
- Proporciona un nombre accesible al contenedor mediante `aria-label` o `aria-labelledby`. Si no tiene un rol, el script del componente le asigna `group`.
- El script asigna las clases de segmento `segment-start`, `segment-middle` y `segment-end` según la posición de cada botón. Al añadir o eliminar botones, las actualiza automáticamente.
- Todos los botones del grupo comparten el tamaño y el esquema de color. Un borde gris fino rodea el conjunto y una sola línea separa los botones, sea cual sea su variante. La variante solo cambia el relleno del botón. Por eso, dentro de un grupo, un botón transparente también tiene un borde visible.
- Para crear un botón de menú, usa un [botón dividido](/es/components/actions/buttons/#botón-con-menú) en lugar de un grupo.

## Variantes

### Orientación

Por defecto, los botones se alinean en fila. El atributo `data-orientation="vertical"` en el contenedor los coloca en columna: los botones ocupan la anchura total del grupo y mantienen un solo contorno externo. Un grupo vertical es adecuado para una barra lateral estrecha. El atributo `aria-orientation="vertical"` también es reconocido por el script, pero lo traslada al valor `data-orientation`.

:::example {id="components/button-group/orientation" label="Orientación"}
:::

### Botones de icono

También puedes agrupar botones de icono para formar una barra de formato. Una sola línea separa los botones, con esquinas interiores rectas y el radio habitual en el contorno del grupo. Puedes combinar botones de icono y botones con etiqueta si tienen el mismo tamaño.

:::example {id="components/button-group/icon-buttons" label="Botones de icono agrupados"}
:::

### Cuando el grupo supera el ancho disponible

Si el grupo es más ancho que su contenedor, se coloca en columna ocupando toda la anchura y se dibuja como vertical: contorno general, una línea en el punto de unión. Cuando nuevamente hay espacio disponible, el grupo vuelve a ocupar una fila. El grupo no se desplaza hacia el lado. El grupo con el script especificado `data-orientation` no se reorganiza.

Para mantener el grupo en una fila, aplica `overflow="more"`. Los botones que no caben pasan al último segmento, «Más» (⋯), que conserva el tamaño y el aspecto de los demás. Este segmento abre un menú con los iconos y nombres de los botones ocultos. Cada opción activa el botón original. Los botones salen empezando por el final. El atributo `priority` de cada botón determina la prioridad: `priority="1"` es la más alta. Cuanto mayor sea el número, antes saldrá el botón. Los botones sin atributo salen primero y `priority="pin"` nunca sale. El botón principal y los que están pulsados también permanecen en la fila. El script añade `sf-button-group-out` a los botones ocultos.

:::example {id="components/button-group/overflow" label="Contenedor estrecho: disposición en columna y menú «Más»"}
:::

## Estados

### Botón presionado

Botón con `aria-pressed="true"` o clase `active` se eleva sobre los vecinos: su borde se dibuja sobre los bordes comunes del grupo. `aria-pressed` se aplica únicamente al botón-interruptor real, que activa y desactiva su parámetro independientemente de los demás. Excepción: el grupo de selección de tema compuesto por botones `sf-theme-button` con `data-theme`: `aria-pressed` lo configura directamente el marco, al presionar el botón correspondiente al modo seleccionado (véase [Tema](/es/components/tools/theme/)).

:::example {id="components/button-group/state-pressed" label="Grupo de botones de alternancia"}
:::

### Foco

Al llegar al botón con Tab, el anillo de foco se dibuja dentro del botón actual y por encima de los bordes compartidos, de modo que los segmentos vecinos no lo recortan. Un clic del ratón no activa el anillo. El ejemplo muestra el foco mediante `focus-visible`, que el CSS trata igual que `:focus-visible`.

:::example {id="components/button-group/state-focus" label="Botón de grupo en foco"}
:::

## Accesibilidad

- Un contenedor con el rol `group` y un nombre accesible indica que los botones forman un grupo.
- Cada botón permanece como un punto independiente en Tab y mantiene su acción nativa: el grupo no captura los clics.
- Para seleccionar un valor entre varias opciones, evita implementar a mano la semántica de los botones de opción. Smart Button Group crea `radiogroup` y gestiona un único punto en el orden de tabulación. Reserva el rol `toolbar` para las barras de herramientas que permiten navegar con las teclas de flecha.
- El script conserva `aria-orientation` únicamente en los roles compatibles (`toolbar`, `radiogroup`, `tablist`, `menu`, `listbox`, `tree`). En el rol `group` lo elimina.
- Los ángulos externos y los bordes de los segmentos se reflejan al escribir de derecha a izquierda.

## JavaScript

Al cargar la página, el script busca los grupos `.sf-button-group`, les asigna el rol, la orientación y las clases de segmento y observa si se añaden o eliminan botones. Para el marcado que se incorpora más tarde, ofrece dos funciones:

- `SF.ButtonGroup.init(target)` inicializa todos los grupos dentro de `target` (`document` de forma predeterminada), incluido el propio `target` si es un grupo.
- `SF.ButtonGroup.sync(group)` vuelve a calcular una vez el rol, la orientación y los segmentos de un grupo.

El componente no emite eventos. El objeto `SF.ButtonGroup` está disponible al cargar el script del componente. Loader lo carga cuando encuentra `.sf-button-group`. `SF.Loader` está disponible cuando `window` recibe el evento `sf-loader-init`. `SF.Loader.ready('ButtonGroup', callback)` ejecuta la función cuando el componente se registra:

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ButtonGroup', () => {
  SF.ButtonGroup.init(document.querySelector('#toolbar-area'));
}));
```

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-button-group` |
| Partes | `sf-button-group-message`, `sf-button-group-message--size-1/2`, `sf-button-group-message--size-1/3`, `sf-button-group-message--size-2`, `sf-button-group-out` |
| Modificadores | `sf-button-group--invalid` |

La misma hoja de estilos incluye las clases de la pista del [selector segmentado](/es/smart/actions/segmented/#para-desarrolladores). Las aplica `sf-segmented` y el grupo de botones no las necesita: `sf-button-group--backdrop-color`, `sf-button-group--backdrop-media`, `sf-button-group--folded`, `sf-button-group--full-width`, `sf-button-group--on-surface`, `sf-button-group--plate-raised`, `sf-button-group--primary`, `sf-button-group--radius-default`, `sf-button-group--radius-rounded`, `sf-button-group--radius-square`, `sf-button-group--secondary`, `sf-button-group--segmented`, `sf-button-group--size-1/2`, `sf-button-group--size-1/3`, `sf-button-group--size-2`, `sf-button-group--size-3`, `sf-button-group-count`, `sf-button-group-icon-only`, `sf-button-group-label--hidden`, `sf-button-group-narrow`, `sf-button-group-plate`, `sf-button-group-segment`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-button-group`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-button-group-background-color` | Color de fondo de la pista en la variante segmentada en reposo. | `var(--sf-surface-container)`; depende de la apariencia |
| `--sf-button-group-padding` | El reborde interno de la trayectoria del tipo segmentado en todas las direcciones, es decir, el espacio entre segmentos; el redondeo de la placa permanece centrado. | `var(--sf-a4)`; depende de la apariencia y del tamaño |
| `--sf-button-group-radius` | Radio de las esquinas de la pista. Por defecto usa el mismo radio del sistema que los botones cercanos. Para el segmento y el indicador de selección se resta el relleno interior de ese radio, con un mínimo de `a2`, para mantener las curvas concéntricas. Si se especifica el atributo `radius`, tiene prioridad. | `var(--sf-button-radius, var(--sf-radius--ui))`; depende de la apariencia y del tamaño |
| `--sf-button-group-color` | Color de la etiqueta y la iconografía del segmento no seleccionado en estado de reposo; el color se mantiene durante el estado de posicionamiento, presión y inaccesibilidad. | `var(--sf-on-surface-container-variant)`; depende de la apariencia |
| `--sf-button-group-plate-background-color` | Fondo del segmento seleccionado. El estado deshabilitado conserva su propio fondo. | `var(--sf-place--plate, light-dark(var(--sf-surface-raised), var(--sf-surface-container-active)))`; depende de la apariencia y del esquema de color |
| `--sf-button-group-plate-color` | Color de la etiqueta, la iconografía y el número en el fondo del segmento seleccionado. | `var(--sf-place--on-plate, var(--sf-on-surface))`; depende de la apariencia y del esquema de color |
| `--sf-button-group-count-color` | Color del número en el segmento no seleccionado; el seleccionado toma el color del contenido de la etiqueta. | `currentColor`; depende de la apariencia |

```css
.sf-button-group {
  --sf-button-group-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-button-group`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-button-group--count-gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button-group.sf-button-group--segmented`: `var(--sf-ui-1--text-space-x)` | `margin-inline-start` |
| `--sf-button-group--padding` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-padding, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-ui-1--space-y-tightness-low)))` | `--sf-button-group--plate-inner-radius`, `gap`, `padding`, `--sf-button-group--segment-padding-block`, `--sf-button-group--segment-padding-inline-start`, `--sf-button-group--segment-padding-inline-end` |
| `--sf-button-group--plate-fill` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button-group--segmented.sf-button-group--primary`: `var(--sf-button-group-plate-background-color, var(--sf-primary))` | `--sf-button--background-color`, `background-color` |
| `--sf-button-group--plate-inner-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button-group.sf-button-group--segmented`: `max(var(--sf-a2), calc(var(--sf-button-group--plate-radius) - var(--sf-button-group--padding)))` | `border-radius` |
| `--sf-button-group--plate-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-radius, var(--sf-button-radius, var(--sf-radius--ui)))` | `--sf-button-group--radius`, `--sf-button-group--plate-inner-radius` |
| `--sf-button-group--plate-shadow` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button-group--segmented.sf-button-group--primary`: `none` | `--sf-button--box-shadow`, `box-shadow` |
| `--sf-button-group--plate-variant` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button-group--segmented.sf-button-group--plate-raised`: `var(--sf-on-surface-raised-variant)` | `--sf-on-surface-variant` |
| `--sf-button-group--radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group--plate-radius)` | `border-radius` |
| `--sf-button-group--segment-padding-block` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-top) - var(--sf-button-group--padding)))` | `padding-top`, `padding-bottom`, `padding-block`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-button-group--segment-padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-end) - var(--sf-button-group--padding)))` | `padding-inline-end` |
| `--sf-button-group--segment-padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-start) - var(--sf-button-group--padding)))` | `padding-inline-start` |
| `--sf-button-group--text-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button-group.sf-button-group--segmented`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-button-group--text-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button-group.sf-button-group--segmented`: `var(--sf-text-size-1)` | `font-size` |

## Véase también

- [Botones](/es/components/actions/buttons/)
- [Control segmentado (componente Smart)](/es/smart/actions/segmented/)
