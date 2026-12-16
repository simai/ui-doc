---
title: "Botones"
description: "Ejecuta una acción en la página, como guardar, enviar un formulario o confirmar una selección."
profile: reference
---

# Botones

:badge[sf-button]{value=1.25.0 variant=outline scheme=on-surface size=1/2}

Un botón ejecuta una acción en la página actual, como guardar cambios, enviar un formulario o confirmar una selección. Para navegar a otra página, usa un enlace. Para una acción sin etiqueta visible, usa un [botón de icono](/es/components/actions/icon-buttons/).

## Ejemplo

:::example {id="components/buttons/basic" label="Botón básico"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo. Son necesarias dos partes:

1. Etiqueta nativa `<button>` con clases de bloque `sf-button`, apariencia (`sf-button--default`), esquema (`sf-button--primary`) y tamaño (`sf-button--size-1`).
2. `<span class="sf-button-text-container">` con etiqueta visible.

- `type="button"` protege al botón de enviar el formulario por error. Para el botón principal del formulario usa `type="submit"`, y para restablecer los valores usa `type="reset"`.
- Coloca el icono `<i class="sf-icon" aria-hidden="true">` antes o después del contenedor de la etiqueta.
- Clase `sf-button` — marcador para Loader: a través de él se cargan los CSS y JavaScript del componente.

### Botón u otro elemento

| Tarea | Elemento |
| :--- | :--- |
| Ejecutar la acción en la página actual | `<button>` con `sf-button` |
| Ir a otra página o sección | link `<a href>`; si el enlace debe parecer un botón — la misma referencia con clases y partes `sf-button` ([ejemplo](/es/guide/components/surfaces-and-accessibility/#accesibilidad-y-responsabilidades-del-autor)) |
| Mostrar la acción solo mediante la iconografía | [botón con icono](/es/components/actions/icon-buttons/) con nombre accesible |
| Habilitar y deshabilitar un parámetro | botón de interruptor con `aria-pressed` |

No reemplace la etiqueta por un botón para el aspecto externo: el elemento correcto mantiene el funcionamiento esperado del teclado, el navegador y las tecnologías de asistencia.

## Variantes

La etiqueta se describe mediante ejes independientes: apariencia, esquema, tamaño, iconos, densidad, radio y segmentos. En cada eje, la etiqueta toma un valor.

### Apariencia

La clase `sf-button--{apariencia}` determina el peso visual de la acción. Usa `default` para la acción principal de la pantalla, que suele ser única. `tonal` destaca una acción importante de menor prioridad con un relleno suave. `outline` representa una segunda acción relevante en el esquema neutro `on-surface`, como «Exportar», «Filtros» o «Atrás». `ghost` es la variante más discreta, apropiada en una fila de tabla, una tarjeta o junto al texto. Usa siempre `ghost on-surface` para «Cancelar» y evita `outline`. Reserva `outline primary` para la segunda llamada a la acción de la primera pantalla de un sitio. Usa `surface` sobre un fondo de color o una imagen. Su relleno y su borde usan niveles semitransparentes de la [escala neutra](/es/guide/colour/palettes/), por lo que el mismo marcado sirve para cualquier fondo en ambos temas.

:::example {id="components/buttons/variants" label="Tipos de botón"}
:::

### Esquema de color

La clase `sf-button--{esquema de color}` determina el color. Usa `primary` para una acción destacada, `on-surface` para una neutra y `danger` para una acción irreversible o peligrosa, como «Eliminar», que aparece en el rojo de error. Solo `outline danger` tiene un borde de color. Los demás esquemas comparten el borde gris. El esquema `secondary` está disponible en todas las variantes.

:::example {id="components/buttons/schemes" label="Combinaciones de apariencia y esquema"}
:::

Para una acción discreta junto a un campo o en la cabecera de un panel, asigna al botón estas dos clases: `sf-button--on-surface sf-button--on-surface-variant`. El relleno, el borde y los estados proceden de `on-surface`. El texto y el icono toman el color de `--sf-on-surface-variant`. La variante `default` conserva el color inverso.

La paleta secundaria es casi neutra, y junto a `tonal on-surface` el botón `tonal secondary` tiene el mismo tono gris. Para un botón con color suave, usa `tonal primary`.

### Botón con menú

Botón separado: acción principal y flecha con menú de otras formas de realizar lo mismo. El envolvente `<span class="sf-button-split">` contiene `.sf-button` (acción) y un cuadro `.sf-icon-button` del mismo tamaño con icono `expand_more`. La flecha requiere `aria-haspopup="menu"`, `aria-expanded` y etiqueta `aria-label`. Las partes están pegadas: los ángulos internos son rectos, entre ellas hay una línea de 1 px. Existe en dos versiones: principal `default primary` y normal `outline on-surface`. `sf-button-split--full-width` junto con el botón estira a éste hasta la anchura completa. En el componente Smart esto es `<sf-button menu split>`.

:::example {id="components/buttons/split" label="Botón separado"}
:::

### Tamaño

Los tamaños `1/3`, `1/2`, `1`, `2` y `3` modifican de forma coordinada la altura, los márgenes internos, el texto e icono. El tamaño `1` es el principal para formularios y paneles; el tamaño del botón coincide con el del campo de la misma fila.

:::example {id="components/buttons/sizes" label="Tamaño del botón"}
:::

### Iconos

Icon está antes de la etiqueta, después de ella o desde ambos lados; el orden lo define HTML. Su tamaño debe seguir el tamaño del botón. Asigne `aria-hidden="true"` a una icon decorativa.

:::example {id="components/buttons/icons" label="Iconos en el botón"}
:::

### Altura

La altura modifica solo la altura del botón, mientras que el tamaño del texto y los iconos permanece como lo definido por la clase de tamaño. Usa esta clase cuando el botón debe alinearse con vecinos de altura diferente o destacar sin texto grande. Se aplica la clase de altura junto con la clase de tamaño `sf-button--size-*`; sin esta clase, el botón mantiene la altura estándar de su tamaño.

:::example {id="components/buttons/height" label="Altura del botón"}
:::

| Clase | Altura según `sf-button--size-1` | ¿Cuándo tomar? |
| :--- | :--- | :--- |
| `sf-button--height-low` | 32 | tablas densas y paneles |
| sin clase | 40 | casi en todas partes |
| `sf-button--height-high` | 48 | gran acción aislada |
| `sf-button--height-highest` | 56 | el mayor acción individual |

Cada nivel — nivel [de altura de la línea](/es/guide/size-and-type/size-ladder/) del botón. Los campos laterales crecen junto con la altura, por lo que la distancia desde el borde hasta el icono no cambia. En la zona compacta (`data-sf-density="compact"`), todos los niveles se desplazan una posición hacia abajo. Las variables `--sf-button-padding-block` y `--sf-button-padding-inline` tienen más peso que la clase de altura.

### Radio

El botón toma el radio semántico del control (`radius-ui`). `radius-square` elimina el redondeo, `radius-rounded` hace que los bordes sean completamente redondeados; `radius-default` se mantiene para compatibilidad y proporciona el mismo radio del control `--sf-radius--ui`. Otros clases `radius-*` no tienen efecto sobre el botón. La variable `--sf-button-radius` del apartado «Variables» no tiene efecto en los botones con icono `sf-icon-button`: el botón cuadrado con icono se define mediante la clase `radius-square` en cada botón.

:::example {id="components/buttons/radius" label="Radio del botón"}
:::

### Segmentos

`segment-start`, `segment-middle` y `segment-end` unen botones adyacentes en un único elemento compuesto: los ángulos internos se vuelven rectos y las fronteras comunes se dibujan una sola vez. Al grupo le falta semántica: `role="group"` y el nombre accesible global. El segmento puede funcionar como un interruptor: `outline` en el esquema `on-surface` con `aria-pressed`, cada uno se activa de forma independiente. La selección de uno de varios — tipo, periodo, tema — es un [`sf-segmented`](/es/smart/actions/segmented/), no botones con segmentos.

:::example {id="components/buttons/segments" label="Botones segmentados"}
:::

## Estados

Tooltip y clic en el botón se muestran directamente. Los demás estados se definen mediante marcado; las clases indican el estado, pero no controlan la solicitud: la aplicación los asigna antes de la operación, los quita después y comunica el resultado.

### Foco

Al llegar al botón con Tab, aparece el anillo de foco mediante `:focus-visible`. Un clic del ratón no lo muestra. El ejemplo utiliza la clase `focus-visible`, que el CSS del componente trata del mismo modo que `:focus-visible`.

:::example {id="components/buttons/state-focus" label="Botones en foco"}
:::

### Pulsado

Un botón de alternancia indica su estado mediante `aria-pressed="true"` o `"false"` y conserva la misma etiqueta. Si la etiqueta cambia («Añadir a favoritos» → «En favoritos»), omite `aria-pressed` y aplica la clase `sf-button--pressed`, que produce el mismo aspecto pulsado. Tanto el atributo como la clase se reservan a los botones de alternancia de tipo `outline` o `ghost` en el esquema neutro `on-surface` (decisión C211). Los botones con relleno, tonales y primarios ejecutan acciones. La clase `active` representa la pulsación momentánea o el elemento actual.

:::example {id="components/buttons/state-active" label="Botones de alternancia"}
:::

### Desactivado

El atributo nativo `disabled` da a todas las variantes el aspecto gris de un botón deshabilitado e impide que reciban el foco o ejecuten la acción. La clase `disabled` solo desactiva los efectos de puntero, pulsación y foco. Únicamente en la variante `sf-button--surface` da al botón el aspecto de deshabilitado. El atributo `aria-disabled="true"` no cambia los estilos ni bloquea la acción.

:::example {id="components/buttons/state-disabled" label="Botones inaccesibles"}
:::

### Carga

Las clases `loading sf-button-state-loading` junto con el nativo `disabled` y `aria-busy="true"` bloquean el lanzamiento repetido. El botón en la carga no está disponible, por lo que cualquier apariencia se muestra como un botón no disponible y muestra [spinner](/es/components/feedback/spinner/) con el tamaño de su icono:

- en el botón con icono de spinner, la etiqueta se muestra en lugar del icono — inicial si el icono está presente, o final si no está presente;
- el indicador de carga del botón sin icono se sitúa sobre la etiqueta. La etiqueta permanece en el mismo lugar y se vuelve transparente, por lo que el ancho del botón no cambia;
- en el botón con una sola icono ([botón con icono](/es/components/actions/icon-buttons/)) el indicador de carga se coloca en el lugar de la icono.

La etiqueta permanece en el marcado y se mantiene como nombre accesible del botón, mientras que `aria-busy="true"` informa sobre el funcionamiento. El spinner se colorea con el color de la etiqueta de un botón no accesible; otro color se define en `--sf-loader--color` en el botón o en su padre. El aspecto del [spinner](/es/components/feedback/spinner/) es uno: una arco; al configurar el sistema para reducir el movimiento, en su lugar todo el anillo se colorea en un 32 %.

:::example {id="components/buttons/state-loading" label="Botones en la carga"}
:::

Carga en cada nivel de tamaño: botón con icono, botón sin icono junto a un botón idéntico en estado inactivo (ancho igual) y botón con una sola icono.

:::example {id="components/buttons/loading-sizes" label="Carga en todos los niveles de tamaño"}
:::

Constructor `Buttons` dibuja el indicador de carga por sí mismo. En su marcado, coloque el bloque del indicador de carga en el lugar del icono, y para el botón sin icono — antes de la etiqueta con clase `sf-button-spinner--overlay`:

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1 loading sf-button-state-loading" disabled aria-busy="true">
  <span class="sf-loader-container sf-loader--infinite sf-button-spinner sf-button-spinner--overlay" data-infinite="true" aria-hidden="true"></span>
  <span class="sf-button-text-container">Guardar</span>
</button>
```

El modificador `sf-button--loading` de la lista de clases elimina el relleno cuando se combina `sf-button--default` con `sf-button--primary` o con `sf-button--danger`. No representa el estado de carga ni muestra su indicador. Para mostrar la carga, usa las clases `loading sf-button-state-loading`.

## Accesibilidad

- El texto del botón indica el resultado de la acción: «Guardar» en lugar de «Sí».
- Un botón sin texto visible obtiene un nombre accesible a través de `aria-label`; para este botón existe [un botón con icono](/es/components/actions/icon-buttons/).
- Para un interruptor, usa `aria-pressed`. Para navegar a otro destino, usa un enlace `<a>`.
- Usa el atributo nativo `disabled` para desactivar el botón. El color o una clase por sí solos no lo desactivan.
- Durante la carga, aplica `aria-busy="true"` y conserva la etiqueta del botón. El indicador de carga no debe ser la única señal de actividad. La etiqueta que queda debajo sigue proporcionando el nombre accesible del botón.
- Cuando termine una acción asíncrona, indica el resultado junto al botón o mediante una región de estado.
- En modo de alta contraste, Windows colorea todos los botones de forma idéntica, por lo que los botones llenados y tonales dibujan un borde de 1 px y se diferencian del borde contorno. El borde se sitúa en la altura del botón.
- Los márgenes lógicos y los bordes de los segmentos se reflejan al escribir de derecha a izquierda (`dir="rtl"`). El salto de línea y el estiramiento de los botones en pantallas estrechas definen las utilidades del contenedor: el propio componente no tiene modificadores de ancho de pantalla.

## JavaScript

El componente registra la clase `Buttons`, que agrega un botón a partir de los parámetros. `SF.Loader` se muestra al evento `sf-loader-init` en `window`; `SF.Loader.ready('Buttons', callback)` transmite la clase inmediatamente si ya está registrada, en caso contrario, después de la registración.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Buttons', (Buttons) => {
  const button = new Buttons({
    param: {text: 'Guardar', type: 'default', scheme: 'primary', size: '1', icon: 'save'},
    attrs: {type: 'submit'},
  });
  document.querySelector('#actions').append(button.render());
}));
```

| Parámetro `param` | Valor predeterminado | Finalidad |
| :--- | :--- | :--- |
| `text` | vacío | etiqueta |
| `type` | `default` | apariencia: `default`, `tonal`, `outline`, `surface`, `ghost` |
| `scheme` | `primary` | esquema de color |
| `size` | `1` | tamaño |
| `icon`, `iconPosition` | —, `start` | icono y su ubicación: `start` o `end` |
| `iconLeft`, `iconRight` | — | iconos antes y después de la etiqueta claramente |
| `height` | `default` | Altura: `low`, `default`, `high` o `highest`. Aplica la clase `sf-button--height-{valor}`. |
| `radius` | — | agrega la clase `radius-{valor}` |
| `loading` | `false` | coloca `loading`, `aria-busy="true"` y `disabled` y dibuja el indicador de carga |
| `disabled` | `false` | coloca el nativo `disabled` |

`attrs` se traslada a `<button>` como atributos; sin `type` en `attrs`, el botón obtiene `type="button"`.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-button` |
| Partes | `sf-button-shortcut`, `sf-button-spinner`, `sf-button-spinner--overlay`, `sf-button-split`, `sf-button-split--full-width`, `sf-button-state-loading`, `sf-button-text-container` |
| Modificadores | `sf-button--danger`, `sf-button--default`, `sf-button--full-width`, `sf-button--ghost`, `sf-button--height-high`, `sf-button--height-highest`, `sf-button--height-low`, `sf-button--hyphens`, `sf-button--loading`, `sf-button--on-surface`, `sf-button--outline`, `sf-button--plain`, `sf-button--pressed`, `sf-button--primary`, `sf-button--tonal`, `sf-button--truncate` |
| Tamaños | `sf-button--size-1`, `sf-button--size-1/2`, `sf-button--size-1/3`, `sf-button--size-2`, `sf-button--size-3` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-button`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-button-background-color` | Filling en estado de reposo; propio para estado de posicionamiento, presión y no accesibilidad. | `var(--sf-primary)`; depende de la apariencia y del esquema de color |
| `--sf-button-color` | Color de la etiqueta en estado de reposo. | `var(--sf-on-primary)`; depende de la apariencia y del esquema de color |
| `--sf-button-border-color` | Color de la línea del borde en estado de reposo; visible cuando el ancho de la línea del borde es distinto de cero. | `transparent`; depende de la apariencia y del esquema de color |
| `--sf-button-border-width` | Anchura de la cuadrícula en todos los lados (en el estilo outline — var(--sf-px)). | `0`; depende de la apariencia |
| `--sf-button-radius` | Redondeo de bordes. | `var(--sf-radius--ui)` |
| `--sf-button-padding-inline` | Espacio antes y después del contenido a lo largo del eje vertical. | `var(--sf-ui-1--space-x)`; depende del tamaño |
| `--sf-button-padding-block` | Margen superior y inferior respecto al contenido. | `var(--sf-ui-1--space-y-tightness-default)`; depende del tamaño, espaciado |
| `--sf-button-max-width` | At `overflow="truncate"` — ancho máximo del botón, después del cual la etiqueta se recorta con puntos suspensivos; el atributo `max-width` tiene prioridad sobre esta variable, y el límite queda en el ancho del contenedor. | `100%` |
| `--sf-button-pressed-background-color` | Fondo del botón de alternancia activo (`pressed`, `aria-pressed="true"`). Los colores del puntero, de la pulsación y del estado deshabilitado se aplican encima. | `var(--sf-primary-container)` |
| `--sf-button-pressed-color` | Color de la etiqueta y la icono del botón de interruptor encendido. | `var(--sf-on-primary-container)` |

```css
.sf-button {
  --sf-button-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-button`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-button--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button.sf-button--default.sf-button--primary`: `var(--sf-button-background-color, var(--sf-primary))` | `background-color` |
| `--sf-button--border-bottom-left-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button.segment-middle`: `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-button--border-bottom-right-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button.segment-start`: `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-button--border-bottom-width` | `var(--sf-button-border-width, 0)` | `padding-bottom`, `border-bottom-width` |
| `--sf-button--border-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button.sf-button--outline.sf-button--primary`: `var(--sf-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-button--border-inline-end-width` | `var(--sf-button-border-width, 0)` | `padding-inline-end`, `border-inline-end-width`, `--sf-button--padding-inline-end` |
| `--sf-button--border-inline-start-width` | `var(--sf-button-border-width, 0)` | `padding-inline-start`, `border-inline-start-width`, `--sf-button--padding-inline-start` |
| `--sf-button--border-style` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button--outline`: `solid` | `border-style` |
| `--sf-button--border-top-left-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button.segment-middle`: `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-button--border-top-right-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button.segment-start`: `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-button--border-top-width` | `var(--sf-button-border-width, 0)` | `padding-top`, `border-top-width` |
| `--sf-button--border-width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button--outline`: `var(--sf-px)` | `border-width` |
| `--sf-button--focus-ink` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button.sf-button--default.sf-button--primary`: `var(--sf-on-primary)` | `--sf-button--focus-inset` |
| `--sf-button--focus-inset` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button:not(:disabled):not(.disabled).focus-visible`: `inset 0 0 0 var(--sf-focus--offset) var(--sf-button--focus-ink, transparent)` | `box-shadow` |
| `--sf-button--join-ink` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button.sf-button--default.sf-button--primary`: `var(--sf-button-color, var(--sf-on-primary))` | `border-inline-end-color` |
| `--sf-button--on-place-ink` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button.sf-button--default:is(.sf-button--on-surface, .sf-button--secondary, .sf-button--surface:where(:not(.sf-button--danger):not(.sf-button--error)))`: `color-mix(in srgb, var(--sf-on-primary), var(--sf-place--ink) 0%)` | `--sf-button-text-container--color`, `--sf-icon--color`, `--sf-button--join-ink`, `--sf-button--focus-ink` |
| `--sf-button--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button--size-1`: `var(--sf-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-bottom`, `--sf-button--padding-inline-end` |
| `--sf-button--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button--size-1`: `var(--sf-button-padding-inline, var(--sf-ui-1--space-x))` | `padding-inline-end`, `min-width`, `min-inline-size` |
| `--sf-button--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button--size-1`: `var(--sf-button-padding-inline, var(--sf-ui-1--space-x))` | `padding-inline-start`, `min-width`, `min-inline-size` |
| `--sf-button--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button--size-1`: `var(--sf-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-top`, `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end` |
| `--sf-button--radius` | `var(--sf-button-radius, var(--sf-radius--ui))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-button-spinner--size` | `var(--sf-icon-size-3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-button-text-container--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button .sf-button-text-container`: `transparent` | `background-color` |
| `--sf-button-text-container--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut, .sf-button-spinner)`: `var(--sf-button-color, var(--sf-on-primary))` | `color` |
| `--sf-button-text-container--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary .sf-button-text-container`: `var(--sf-text--family)` | `font-family` |
| `--sf-button-text-container--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut)`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-button-text-container--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary .sf-button-text-container`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-button-text-container--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut)`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-button-text-container--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button.sf-button--size-1 .sf-button-text-container`: `var(--sf-ui-1--text-space-x)` | `padding-inline-end` |
| `--sf-button-text-container--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-button.sf-button--size-1 .sf-button-text-container`: `var(--sf-ui-1--text-space-x)` | `padding-inline-start` |

## Véase también

- [Botones de icono](/es/components/actions/icon-buttons/)
- [Grupo de botones](/es/components/actions/button-group/)
- [Botones (componente Smart)](/es/smart/actions/buttons/)
