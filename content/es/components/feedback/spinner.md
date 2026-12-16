---
title: "Indicador de carga"
description: "Indica que la operación se está ejecutando cuando su duración y porcentaje no son conocidos."
profile: reference
---

# Indicador de carga

:badge[sf-loader]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

El indicador de carga muestra que una operación sigue en curso cuando se desconoce su porcentaje de avance. Si conoces ese porcentaje, usa una [barra de progreso](/es/components/feedback/progress-bar/). Para un formulario o una tarjeta cuya estructura se conoce de antemano, usa un [esqueleto de carga](/es/components/feedback/skeleton/).

Spinner — único indicador de carga de SIMAI Framework. En cada nivel de tamaño, coincide con el icono del botón correspondiente, por lo que ocupa el lugar del icono sin ajustes; así se muestra en [el botón de carga](/es/components/actions/buttons/#carga).

## Ejemplo

:::example {id="components/spinner/basic" label="Indicador de carga con etiqueta"}
:::

## Marcado

El marcado mínimo es un bloque vacío `sf-loader-container` con atributos. La carga de imagen y la etiqueta del script del componente se construyen por sí mismos: la parte `sf-loader--loading-indicator` con arco SVG y la etiqueta `sf-loader--text`.

- `data-infinite="true"` repite la animación mientras el indicador de carga esté presente en la página. Sin él, la animación completa un ciclo y se detiene, por lo que para esperar una duración desconocida, el atributo es obligatorio.
- `data-label` — etiqueta visible bajo la imagen. Un `data-label` vacío o su ausencia oculta el indicador de carga del lector de pantalla.
- `data-label-hidden="true"` elimina la etiqueta de la pantalla y la deja al lector de pantalla — véase [Etiqueta solo para lectores de pantalla](#etiqueta-solo-para-lectores-de-pantalla).
- `data-delay` — delay de muestra en milisegundos — véase [Delay de muestra](#retraso-antes-de-mostrarlo).
- El bloque centra su contenido horizontalmente.
- El tamaño define la clase de nivel `sf-loader--size-…`; sin él, el indicador de carga de nivel `1`.

El indicador de carga tiene una sola variante: un arco de longitud constante, aproximadamente un tercio del anillo, que gira a velocidad uniforme, una vuelta por segundo. Hasta el 1 de enero de 2027, las variantes anteriores `breathing`, `comet` y `dots` en `data-variant`, la parte `sf-loader--circles` y el atributo de página `data-sf-spinner` siguen dibujando el mismo arco. Omítelos en el marcado nuevo. La pantalla con el logotipo SIMAI que muestra el framework al cargar la página es independiente del indicador.

## Variantes

### Tamaño

`sf-loader--size-1/3`, `sf-loader--size-1/2`, `sf-loader--size-1` · [Referencia](#clases)

La escala común tiene cinco niveles: `sf-loader--size-1/3`, `sf-loader--size-1/2`, `sf-loader--size-1`, `sf-loader--size-2` y `sf-loader--size-3`. En cada uno, el diámetro y el grosor de línea del indicador coinciden con los del icono `sf-button` del mismo tamaño. La clase también ajusta el tamaño de la etiqueta.

| Nivel | Diámetro en una pantalla estrecha | Diámetro en pantallas de más de 60rem de ancho |
| :--- | :--- | :--- |
| `1/3` | 16 | 16 |
| `1/2` | 16 | 20 |
| `1` | 20 | 24 |
| `2` | 24 | 28 |
| `3` | 24 | 36 |

Tome el nivel de tamaño del elemento junto al cual está el indicador de carga: botones, campos, filas de lista. Para esperar toda la región son `2` y `3`.

:::example {id="components/spinner/sizes" label="Tamaños del indicador de carga"}
:::

### Color

Un indicador independiente usa el color atenuado de su contexto, `on-surface-variant`, menos intenso que el texto contiguo. Su etiqueta usa el mismo color. El color del texto de un antecesor no lo modifica. Dentro de un botón, un botón de icono, una insignia o una ventana modal, adopta el color del elemento que lo contiene. Para elegir otro color, aplica una utilidad al propio indicador (`color-primary`) o define `--sf-spinner-color`. Sobre un fondo de color, usa el color del texto de esa superficie, por ejemplo `color-on-primary`, para que el arco tenga contraste.

:::example {id="components/spinner/color" label="Color del indicador de carga"}
:::

## Estados

### Retraso antes de mostrarlo

`data-delay` especifica el retraso, de 0 a 60000 milisegundos, antes de mostrar el indicador. Durante ese intervalo, el indicador conserva su espacio pero permanece oculto. Así se evitan destellos cuando la espera es breve. Con `data-delay` sin un valor numérico, el retraso es de un segundo. `data-delay="0"` lo muestra de inmediato. Si omites el atributo, también aparece de inmediato. Pulsa el botón del ejemplo: ambos indicadores se añaden al marcado al mismo tiempo.

:::example {id="components/spinner/delay" label="Retraso antes de mostrarlo"}
:::

### Etiqueta solo para lectores de pantalla

Combina `data-label-hidden="true"` con `data-label` para ocultar visualmente la etiqueta y mantenerla disponible para los lectores de pantalla. Así, el indicador de carga conserva un nombre aunque no haya texto visible.

:::example {id="components/spinner/label-hidden" label="Etiqueta visible u oculta"}
:::

## Accesibilidad

- La zona que espera datos recibe `aria-busy="true"` hasta el final de la carga.
- El spinner con etiqueta se muestra como texto normal. Para que la etiqueta se muestre al aparecer, configure `data-announce="true"`: el script establecerá `role="status"` y `aria-live="polite"`.
- Un indicador de carga sin etiqueta queda oculto al lector de pantalla. En ese caso, indica la carga mediante texto contiguo o `aria-busy`.
- Si el sistema tiene activada la reducción de movimiento, se detiene el giro y desaparece el arco. El anillo completo se dibuja al 32 % de la intensidad del color del indicador para evitar que un arco inmóvil parezca un porcentaje completado.

## JavaScript

El script del componente detecta bloques `.sf-loader-container` durante la carga de la página y en el marcado agregada más tarde. Después de modificar los atributos, reinicie el indicador de carga a través de `SF.Spinner.render(element)`.

El componente registra la clase `Spinner`. `SF.Loader` se muestra al evento `sf-loader-init` en `window`; `SF.Loader.ready('Spinner', callback)` transmite la clase cuando está registrado.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Spinner', (Spinner) => {
  const spinner = new Spinner({param: {label: 'Carga', infinite: true}});
  document.querySelector('#results').append(spinner.render());
}));
```

Los parámetros corresponden a los atributos: `label`, `infinite`, `announce`, `labelHidden` y `delay`. El indicador creado de esta forma aparece después de un segundo por defecto (`delay: 1000`). `delay: 0` lo muestra de inmediato. La etiqueta predeterminada se genera en el idioma de la página y equivale a «Cargando…» en una página rusa. Puedes proporcionar tu propio texto. La clase de tamaño `sf-loader--size-…` en el indicador determina su diámetro y el grosor de la línea. Si no se define, se usa el nivel `1`. El componente no emite eventos.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Partes | `sf-loader-comet`, `sf-loader-comet-segment`, `sf-loader-container`, `sf-loader-dot`, `sf-loader-dot--active`, `sf-loader-dots`, `sf-loader-ring-accent`, `sf-loader-ring-filled`, `sf-loader-svg` |
| Modificadores | `sf-loader--circles`, `sf-loader--infinite`, `sf-loader--label-hidden`, `sf-loader--loading-indicator`, `sf-loader--pixel-geometry`, `sf-loader--text` |
| Tamaños | `sf-loader--size-1`, `sf-loader--size-1/2`, `sf-loader--size-1/3`, `sf-loader--size-2`, `sf-loader--size-3` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-loader-container`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-spinner-color` | Arc: en un spinner separado — color silencioso del lugar, dentro de un botón u otro elemento — su color, si no se especifica. | `var(--sf-on-surface-variant)` |
| `--sf-spinner-track-color` | Anillo bajo una arco — color y transparencia juntos: el anillo no tiene su propia transparencia. | `color-mix(in srgb, currentColor 16%, transparent)` |
| `--sf-spinner-size` | Outline de la etiqueta; por defecto — icono de botón del mismo tamaño. | `var(--sf-text-height-1)`; depende del tamaño |
| `--sf-spinner-stroke-width` | Grosor del anillo expresado en unidades de la cuadrícula de 24 unidades del icono. | `2` |
| `--sf-spinner-gap` | Distancia entre el gráfico y su texto. | `var(--sf-space-1/2)`; depende del tamaño |
| `--sf-spinner-text-color` | Palabras debajo del dibujo: el color del propio indicador (currentColor) — on-surface-variant para un indicador individual y el color del elemento dentro del botón u otro elemento de control. | `currentColor` |

```css
.sf-loader-container {
  --sf-spinner-color: var(--sf-on-surface-variant);
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-loader`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-loader--look-accent` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `inline` | `display` |
| `--sf-loader--look-comet` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `none` | `display` |
| `--sf-loader--look-dash` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `30 70` | `stroke-dasharray` |
| `--sf-loader--look-dots` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `none` | `display` |
| `--sf-loader--look-motion` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `none` | `animation-name`, `animation-duration`, `animation-timing-function` |
| `--sf-loader--look-motion-duration` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `var(--sf-loader-cycle-duration)` | `animation-duration` |
| `--sf-loader--look-motion-easing` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `linear` | `animation-timing-function` |
| `--sf-loader--look-spin` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `sf-loader-svg-rotate` | `animation-name`, `animation-duration` |
| `--sf-loader--look-spin-duration` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `var(--sf-loader-arc-duration)` | `animation-duration` |
| `--sf-loader--look-track` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `inline` | `display` |
| `--sf-loader-arc-duration` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-loader-container`: `calc(var(--sf-duration-slow) * 2)` | `--sf-loader--look-spin-duration`, `animation-duration` |
| `--sf-loader-breath-duration` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-loader-container`: `calc(var(--sf-duration-slow) * 3)` | — |
| `--sf-loader-comet-duration` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-loader-container`: `calc(var(--sf-duration-slow) * 2)` | — |
| `--sf-loader-cycle-duration` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-loader-container`: `calc(var(--sf-duration-slow) * 6)` | `--sf-loader--look-motion-duration`, `animation-duration` |
| `--sf-loader-dot-duration` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-loader-container`: `calc(var(--sf-duration-slow) * 3)` | `animation`, `animation-delay` |
| `--sf-loader-spin-duration` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-loader-container`: `calc(var(--sf-duration-slow) * 4)` | — |
| `--sf-loader-stroke-width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-loader-container`: `var(--sf-spinner-stroke-width, 2)` | `stroke-width` |
| `--sf-loader-svg-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-loader-container`: `var(--sf-spinner-size, var(--sf-text-height-1))` | `height` |
| `--sf-loader-svg-width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-loader-container`: `var(--sf-spinner-size, var(--sf-text-height-1))` | `width` |
| `--sf-loader-text-gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-loader-container`: `var(--sf-spinner-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-loader-text-line` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-loader-container`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-loader-text-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-loader-container`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-loader-track-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-loader-container`: `var(--sf-spinner-track-color, color-mix(in srgb, currentColor 16%, transparent))` | `stroke` |

## Véase también

- [Barra de progreso](/es/components/feedback/progress-bar/)
- [Esqueleto de carga](/es/components/feedback/skeleton/)
- [Indicador de carga (componente Smart)](/es/smart/feedback/spinner/)
