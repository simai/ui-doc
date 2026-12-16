---
title: "Botones de icono"
description: "Ejecuta una acción mediante un control compacto que solo muestra un icono."
profile: reference
---

# Botones de icono

:badge[sf-icon-button]{variant=outline scheme=on-surface size=1/2} :badge[1.22.0]{variant=outline scheme=on-surface size=1/2}

Un botón de icono ejecuta una acción sin etiqueta visible, como editar, eliminar o abrir los ajustes. Úsalo cuando el icono sea reconocible y el espacio sea limitado. Si el icono no comunica por sí solo la acción, usa un [botón con texto](/es/components/actions/buttons/).

## Ejemplo

:::example {id="components/icon-buttons/overview" label="Botón con icono"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: un elemento `<button type="button">` nativo con las clases de bloque `sf-icon-button`, contenido (`sf-icon-button--icon`), apariencia (`sf-icon-button--default`), esquema de color (`sf-icon-button--primary`) y tamaño (`sf-icon-button--size-1`). Contiene el icono `<i class="sf-icon" aria-hidden="true">`.

- `aria-label` es obligatorio porque proporciona el único nombre accesible del botón.
- Los colores de apariencia y esquema solo se aplican en conjunto con la clase de contenido `sf-icon-button--icon` o `sf-icon-button--close`.
- El tamaño del icono debe seguir el tamaño del botón: no es necesario una clase de tamaño para el icono.

## Variantes

La etiqueta se describe mediante ejes independientes: apariencia, esquema, contenido, tamaño, radio y segmentos. En cada eje, la etiqueta toma un valor.

### Apariencia

`sf-icon-button--default`, `sf-icon-button--tonal`, `sf-icon-button--outline`, `sf-icon-button--ghost` · [Referencia](#clases)

El tipo define el peso de la acción, como en el caso de [el botón](/es/components/actions/buttons/): `default` — acción principal, `tonal` — importante pero no principal, `outline` — secundaria, `ghost` — más sencilla, sin fondo: el relleno aparece solo al pasar el cursor.

:::example {id="components/icon-buttons/variants" label="Tipos de botón con icono"}
:::

### Sin fondo

`sf-icon-button--plain` · [Referencia](#clases)

Botón sin fondo — para un icono dentro de otro elemento: ojo de contraseña y limpieza en el campo, sugerencia junto al encabezado, copia en el bloque de código. No tiene fondo en ningún estado; cambia solo el color del icono: en reposo, tenue (`--sf-on-surface-variant`), al pasar el ratón, normal (`--sf-on-surface`), al presionar o cuando el interruptor está encendido — principal (`--sf-primary`, icono relleno). El anillo de foco y la zona de presión son iguales que en un botón-icono del mismo tamaño. El aspecto siempre es neutro; los estilos de clase no le afectan: la acción peligrosa o colorida permanece `ghost` o `outline`. En paneles y en paneles de herramientas, utilice el aspecto con fondo. En el componente Smart, este es `appearance="plain"`.

:::example {id="components/icon-buttons/plain" label="Botones sin fondo"}
:::

### Interruptor

`sf-icon-button--toggle` · [Referencia](#clases)

Botón silencioso "encendido — apagado" en la fila de control: interruptor de apariencia, panel, favorito. El estado muestra el fondo, no el icono: el icono permanece contorneado en ambos estados. Apagado — sin relleno y sin borde, icono `--sf-on-surface-icon`; al pasar el cursor aparece el nivel del contenedor sobre el icono. Encendido (`aria-pressed="true"` o `sf-icon-button--pressed`) — relleno suave `--sf-primary-container` y borde delgado `--sf-primary` de 1 px dentro del botón, el tamaño no cambia. Dos indicadores en lugar de un solo color: el estado encendido se ve y no requiere diferenciación de colores. La apariencia siempre es neutra, los estilos de esquema y estado no le aplican. En el componente Smart esto es `appearance="toggle"` en [sf-button-icon](/es/smart/actions/icon-buttons/).

:::example {id="components/icon-buttons/toggle" label="Botones de alternancia"}
:::

### Esquema de color

`sf-icon-button--primary`, `sf-icon-button--on-surface`, `sf-icon-button--on-surface-variant`, `sf-icon-button--danger` · [Referencia](#clases)

El esquema determina el color: `primary` destaca una acción, `on-surface` la presenta como neutra y `on-surface-variant` reduce un nivel más su intensidad. Usa `danger` para acciones peligrosas o irreversibles, como «Eliminar». El botón solo inicia la acción peligrosa: solicita confirmación en una [ventana modal](/es/smart/overlays/modal/) y ejecútala al recibir la respuesta. Mientras se realiza, aplica la clase `loading` en lugar dy `disabled` (consulta [Desactivado](#desactivado)) para que la ventana pueda devolver el foco al botón.

:::example {id="components/icon-buttons/schemes" label="Combinaciones de apariencia y esquema"}
:::

`on-surface-variant` proporciona relleno y borde como en `on-surface`, y el icono con el color `--sf-on-surface-variant`; al pasar el cursor se oscurece hasta `on-surface`. La clase se asigna junto con `sf-icon-button--on-surface`. En el aspecto `default`, el icono permanece como en `on-surface`: en fondo oscuro, el contraste es más bajo.

| Lugar | Apariencia y esquema |
| :--- | :--- |
| Barra del editor, barra de herramientas | `ghost` + `on-surface` |
| Fila de la tabla, encabezado de la ventana | `ghost` + `on-surface-variant` |
| Icono en el campo, en el encabezado, en el bloque de código | `plain` |
| «Agregar» en la cabecera de la lista | `default` + `primary` |
| Borrado de registro | `ghost` o `outline` + `danger`, a continuación, confirmación |

### Contenido

`sf-icon-button--icon`, `sf-icon-button--close` · [Referencia](#clases)

`sf-icon-button--icon` — botón con icono de fuente `sf-icon`. `sf-icon-button--close` — botón con [símbolo de cierre](/es/components/actions/close/) `sf-close`: la clase colorea el símbolo con el color del esquema.

:::example {id="components/icon-buttons/content" label="Ícono y símbolo de cierre"}
:::

### Tamaño

Los tamaños `1/3`, `1/2`, `1`, `2` y `3` modifican de forma coherente el área del botón y la iconografía. El tamaño del botón coincide con el tamaño de los campos y botones de la misma fila.

:::example {id="components/icon-buttons/sizes" label="Tamaño de un botón con icono"}
:::

### Radio

El botón toma el radio semántico del control (`radius-ui`). `radius-square` elimina el redondeo, `radius-rounded` hace que el botón sea circular. No existe un radio común, como `--sf-button-radius` en los botones, en los botones con icono: el radio se define por clase en cada botón.

:::example {id="components/icon-buttons/radius" label="Radio del botón con icono"}
:::

### Segmentos

`segment-start`, `segment-middle` y `segment-end` unen botones adyacentes en un único elemento compuesto: los ángulos internos se vuelven rectos y las fronteras comunes se dibujan una sola vez. Así se colocan los interruptores independientes, por ejemplo, en negrita, cursiva y subrayado: cada uno se activa por sí mismo. A un grupo le es necesario un conjunto de semántica: `role="group"` y el nombre accesible general. Normalmente, los segmentos los define [grupo de botones](/es/components/actions/button-group/), y no se escriben manualmente. La selección de uno entre varios (alineación, tipo de lista) no son segmentos, sino un [interruptor segmentado](/es/smart/actions/segmented/).

:::example {id="components/icon-buttons/segments" label="Segmentos"}
:::

## Estados

El propio botón muestra los efectos al pasar el puntero y al pulsarlo.

### Pulsado

La clase `active`, junto con `aria-pressed="true"`, mantiene pulsado un botón de alternancia. Este estado solo está disponible para los botones de alternancia con esquema neutro: `outline` o `ghost` con `on-surface` (o `on-surface-variant`), y los botones sin fondo. El botón pulsado muestra un fondo suave en el color principal y un icono relleno (`sf-icon--filled`), de modo que el estado se distingue también por su forma. Las variantes con relleno, suave, peligrosa y principal no cambian al aplicar `aria-pressed`. El framework indica en la consola que estos botones no son de alternancia. El nombre accesible se mantiene al alternar y `aria-pressed` comunica el estado.

:::example {id="components/icon-buttons/state-active" label="Pulsado"}
:::

### Desactivado

El atributo nativo `disabled` atenúa cualquier variante e impide que el botón reciba el foco o se active. La clase `disabled` solo desactiva los efectos al pasar el puntero, pulsar o recibir el foco. Durante la operación, aplica la clase `loading` junto con `aria-busy="true"` y `aria-disabled="true"`. Comunica el resultado mediante texto. `loading` muestra el indicador de carga en lugar del icono y bloquea el puntero. El foco sigue en el botón y `Enter` todavía puede activarlo, por lo que el controlador debe ignorar la pulsación mientras esté presente `aria-busy`. Evita el atributo nativo `disabled` en este caso: desplaza el foco del botón a `body` y, al cerrarse, el diálogo de confirmación pierde el destino al que devolverlo.

:::example {id="components/icon-buttons/state-disabled" label="Botones inaccesibles con icono"}
:::

### Foco

Al llegar al botón con la tecla Tab, aparece el anillo de foco mediante `:focus-visible`. El clic del ratón no lo muestra. El ejemplo reproduce el foco con la clase `focus-visible`, que el CSS trata del mismo modo que `:focus-visible`.

:::example {id="components/icon-buttons/state-focus" label="Botones con icono en enfoque"}
:::

### Carga

Las clases `loading sf-icon-button-state-loading` muestran el [indicador de carga](/es/components/feedback/spinner/) en lugar del icono, con las mismas dimensiones en cada nivel de tamaño, y bloquean el puntero. El constructor genera el indicador. Si escribes el marcado a mano, coloca su bloque en lugar del icono. El nombre accesible de `aria-label` se conserva y `aria-busy="true"` anuncia la actividad. Con el atributo nativo `disabled`, el indicador toma el color de un botón deshabilitado. Usa `--sf-loader--color` para cambiarlo. El [indicador](/es/components/feedback/spinner/) tiene una única variante en forma de arco. Con movimiento reducido se muestra el anillo completo al 32 % de intensidad.

:::example {id="components/icon-buttons/state-loading" label="Carga"}
:::

```html
<button type="button" class="sf-icon-button sf-icon-button--icon sf-icon-button--tonal sf-icon-button--primary sf-icon-button--size-1 loading sf-icon-button-state-loading" disabled aria-busy="true" aria-label="Actualizar">
  <span class="sf-loader-container sf-loader--infinite sf-icon-button-spinner" data-infinite="true" aria-hidden="true"></span>
</button>
```

Carga en todos los niveles de tamaño junto a los botones normales — en la sección [Carga](/es/components/actions/buttons/#carga) de botones.

## Accesibilidad

- `aria-label` indica la acción y el objeto. Por ejemplo, usa «Eliminar fila» en lugar de «Papelera».
- Icono decorativa: `aria-hidden="true"`.
- Sugerencia `title` no reemplaza `aria-label`: no la perciben con teclado ni en pantallas táctiles.
- Para el interruptor use `aria-pressed`; el estado no se debe transmitir solo mediante color.
- La inaccessibilidad se especifica de forma nativa `disabled`.
- Los espacios lógicos y los bordes de los segmentos se reflejan al escribir de derecha a izquierda.

## JavaScript

El marcado `sf-icon-button` funciona sin script. El componente registra la clase `IconButtons`, que reúne el botón a partir de los parámetros: `icon`, `size`, `type` (apariencia: `default`, `tonal`, `outline`, `ghost`, `plain`), `scheme`, `height` (`low`, `high`, `highest`), `radius`, `disabled`, `loading` (spinner en lugar del icono, `aria-busy` y `disabled`); `attrs` se transfieren al botón. El componente no envía eventos. `SF.Loader` aparece junto al evento `sf-loader-init` en `window`; `SF.Loader.ready('IconButtons', callback)` transmite la clase cuando está registrada.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('IconButtons', (IconButtons) => {
  const button = new IconButtons({
    param: {icon: 'edit', type: 'ghost', scheme: 'on-surface', size: '1'},
    attrs: {'aria-label': 'Editar la línea'},
  });
  document.querySelector('#row-actions').append(button.render());
}));
```

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-icon-button` |
| Partes | `sf-icon-button-spinner`, `sf-icon-button-state-loading` |
| Modificadores | `sf-icon-button--close`, `sf-icon-button--danger`, `sf-icon-button--default`, `sf-icon-button--ghost`, `sf-icon-button--height-high`, `sf-icon-button--height-highest`, `sf-icon-button--height-low`, `sf-icon-button--icon`, `sf-icon-button--outline`, `sf-icon-button--plain`, `sf-icon-button--pressed`, `sf-icon-button--primary`, `sf-icon-button--toggle`, `sf-icon-button--tonal` |
| Tamaños | `sf-icon-button--size-1`, `sf-icon-button--size-1/2`, `sf-icon-button--size-1/3`, `sf-icon-button--size-2`, `sf-icon-button--size-3` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-icon-button`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-icon-button-background-color` | Fondo en reposo. Los estados de puntero, pulsación, foco y deshabilitado tienen su propio fondo. | `var(--sf-primary)`; depende de la apariencia y del esquema de color |
| `--sf-icon-button-color` | Color del icono y del signo de cierre en estado de reposo; propio en estado no accesible. | `var(--sf-on-primary)`; depende de la apariencia y del esquema de color |
| `--sf-icon-button-border-color` | Color de la línea del borde en estado de reposo; visible cuando el ancho de la línea del borde es distinto de cero. | `transparent`; depende de la apariencia |
| `--sf-icon-button-border-width` | Grosor del borde en los cuatro lados (`var(--sf-px)` en las variantes `outline` y `surface`). | `0`; depende de la apariencia |
| `--sf-icon-button-radius` | Redondeo de bordes. | `var(--sf-radius--ui)` |
| `--sf-icon-button-padding-inline` | Espacio antes y después del icono. | `var(--sf-ui-1--space-y-tightness-default)`; depende del tamaño, espaciado |
| `--sf-icon-button-padding-block` | Espacio por encima y por debajo del icono. | `var(--sf-ui-1--space-y-tightness-default)`; depende del tamaño, espaciado |
| `--sf-icon-button-pressed-background-color` | Fondo del botón de alternancia activo (`pressed`, `aria-pressed="true"`). Los colores del puntero, de la pulsación y del estado deshabilitado se aplican encima. | `var(--sf-primary-container)` |
| `--sf-icon-button-pressed-color` | Color del icono cuando el botón de alternancia está activo. | `var(--sf-on-primary-container)` |

```css
.sf-icon-button {
  --sf-icon-button-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-icon-button`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-icon-button--anchor-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon-button.radius-default`: `var(--sf-radius--ui)` | — |
| `--sf-icon-button--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary.sf-icon-button--icon`: `var(--sf-icon-button-background-color, var(--sf-primary))` | `background-color` |
| `--sf-icon-button--border-bottom-left-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon-button.segment-middle`: `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-icon-button--border-bottom-right-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon-button.segment-start`: `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-icon-button--border-bottom-width` | `var(--sf-icon-button-border-width, 0)` | `padding-bottom`, `border-bottom-width` |
| `--sf-icon-button--border-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon-button.sf-icon-button--outline.sf-icon-button--primary.sf-icon-button--icon`: `var(--sf-icon-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-icon-button--border-inline-end-width` | `var(--sf-icon-button-border-width, 0)` | `padding-inline-end`, `border-inline-end-width` |
| `--sf-icon-button--border-inline-start-width` | `var(--sf-icon-button-border-width, 0)` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-icon-button--border-style` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon-button--outline:where(:not(.sf-icon-button--close))`: `solid` | `border-style` |
| `--sf-icon-button--border-top-left-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon-button.segment-middle`: `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-icon-button--border-top-right-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon-button.segment-start`: `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-icon-button--border-top-width` | `var(--sf-icon-button-border-width, 0)` | `padding-top`, `border-top-width` |
| `--sf-icon-button--border-width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon-button--outline:where(:not(.sf-icon-button--close))`: `var(--sf-icon-button-border-width, var(--sf-px))` | `border-width` |
| `--sf-icon-button--box-shadow` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button--toggle:is(.sf-icon-button--pressed, [aria-pressed=true]):not(:disabled):not([aria-disabled=true]):not(.disabled)`: `inset 0 0 0 var(--sf-px) var(--sf-primary)` | `box-shadow` |
| `--sf-icon-button--focus-ink` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary:where(:not(.sf-icon-button--close))`: `var(--sf-on-primary)` | `--sf-icon-button--focus-inset` |
| `--sf-icon-button--focus-inset` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon-button:not(:disabled):not(.disabled).focus-visible`: `inset 0 0 0 var(--sf-focus--offset) var(--sf-icon-button--focus-ink, transparent)` | `box-shadow` |
| `--sf-icon-button--join-ink` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary`: `var(--sf-icon-button-color, var(--sf-on-primary))` | `border-inline-end-color` |
| `--sf-icon-button--on-place-ink` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon-button.sf-icon-button--default:is(.sf-icon-button--on-surface, .sf-icon-button--on-surface-variant, .sf-icon-button--secondary).sf-icon-button--icon`: `color-mix(in srgb, var(--sf-on-primary), var(--sf-place--ink) 0%)` | `--sf-icon--color`, `--sf-icon-button--join-ink` |
| `--sf-icon-button--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-bottom` |
| `--sf-icon-button--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-inline, var(--sf-ui-1--space-y-tightness-default))` | `padding-inline-end` |
| `--sf-icon-button--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-inline, var(--sf-ui-1--space-y-tightness-default))` | `padding-inline-start` |
| `--sf-icon-button--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-top` |
| `--sf-icon-button--radius` | `var(--sf-icon-button-radius, var(--sf-radius--ui))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-icon-button-spinner--size` | `var(--sf-icon-size-3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |

## Véase también

- [Botones](/es/components/actions/buttons/)
- [Botón de cierre](/es/components/actions/close/)
- [Grupo de botones](/es/components/actions/button-group/)
- [Botones de icono (componente Smart)](/es/smart/actions/icon-buttons/)
