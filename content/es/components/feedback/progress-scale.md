---
title: "Escala de progreso"
description: "Muestra el progreso de la operación en diez secciones, una por cada diez por ciento."
profile: reference
---

# Escala de progreso

:badge[sf-progress-scale]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

La escala divide el avance en diez segmentos, uno por cada diez puntos porcentuales. Resulta fácil de leer al completar un perfil o configurar una cuenta por pasos, donde una barra continua podría ser demasiado abstracta. Si el valor cambia de manera continua, usa una [barra de progreso](/es/components/feedback/progress-bar/). Con `data-steps`, la escala muestra un nivel de entre 2 y 10 segmentos, por ejemplo «4 de 5».

## Ejemplo

:::example {id="components/progress-scale/basic" label="Escala al 60 %"}
:::

## Marcado

Minimum markup — un bloque vacío `sf-progress-scale` con atributos; el script del componente lo completa por sí mismo: contenedor `sf-progress-scale-container` con diez secciones `sf-progress-scale-block` y etiqueta `sf-progress-scale-text` con porcentaje.

- El valor establece `data-value` desde 0 hasta 100. Los sectores se llenan redondeando hacia abajo hasta la decena: 31 % llena tres sectores, y el cuarto solo a partir de 40 %.
- `data-meter="true"` hace la escala una escala de cantidad (`role="meter"`), y no de avance de la operación.
- El tamaño define `data-size`, el estado — `data-tone`. El script asigna las clases `sf-progress-scale--size-*`, `sf-progress-scale--<estado>` y `sf-progress-scale--<decenas>` basándose en ellos y elimina las demás, por lo que no se escriben manualmente.
- `data-steps` desde 2 hasta 10 crea la escala de niveles como número de secciones — véase [Nivel](#nivel).
- `data-warning-at` y `data-error-at` — umbral en porcentajes: a partir del primero, el escalón se dibuja con color de advertencia, a partir del segundo — con color de error, si `data-tone` no establece un estado más grave.
- `data-show-text="false"` oculta la etiqueta numérica.
- El nombre de la escala se define como `data-label`, el texto para el lector de pantalla en lugar del número — `data-value-text`.

## Variantes

### Estado

El estado define el color de los sectores rellenos. Sin atributo, los sectores adoptan el color base de la temática. `data-tone` toma `neutral` (gris), `info`, `success`, `warning` y `error`.

:::example {id="components/progress-scale/status" label="Estados de la escala"}
:::

### Nivel

`sf-progress-scale--level` · [Referencia](#clases)

`data-steps` admite de 2 a 10 y determina cuántos segmentos componen la escala. En ese caso se muestra un nivel. Con `data-steps="5"` y `data-value="80"` se rellenan cuatro segmentos, al final de la fila aparece «4 de 5» y el lector de pantalla anuncia «4 de 5». Los segmentos, al igual que los porcentajes, se redondean hacia abajo. `data-value-text` sustituye el número por un texto personalizado, por ejemplo «Buena» para la seguridad de una contraseña. El script aplica la clase `sf-progress-scale--level` automáticamente.

:::example {id="components/progress-scale/level" label="Nivel en una escala de cinco segmentos"}
:::

### Tamaño

Los cinco niveles de `data-size` (`1/3`, `1/2`, `1`, `2` y `3`) cambian la altura de los segmentos y el tamaño del texto, pero mantienen el mismo número de segmentos. El valor predeterminado es `1`.

:::example {id="components/progress-scale/sizes" label="Tamaños de la escala"}
:::

### En una línea de texto

`sf-progress-scale--line-1/2`, `sf-progress-scale--line-1`, `sf-progress-scale--line-2` · [Referencia](#clases)

Las clases `sf-progress-scale--line-1/2`, `sf-progress-scale--line-1` y `sf-progress-scale--line-2` alinean la escala con una línea de texto del mismo nivel. El bloque adopta la altura de la línea y la etiqueta aparece a la derecha de los segmentos. Así cabe en una fila de una tabla o una lista sin aumentar su altura.

:::example {id="components/progress-scale/line" label="Escala en una línea de texto"}
:::

## Accesibilidad

- El script coloca la etiqueta en el bloque `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax="100"` y `aria-valuenow`, y el contenedor de secciones la oculta mediante `aria-hidden="true"`.
- Asigne un nombre mediante `data-label` o `aria-labelledby` para la etiqueta visible: sin él, el lector de pantalla anunciará solo el número.
- Cuando el porcentaje indica poco («3 pasos de 10»), establezca `data-value-text` — éste se convierte en `aria-valuetext`.

## JavaScript

El script localiza los bloques `.sf-progress-scale` tanto al cargar la página como cuando se añade marcado posteriormente. Para cambiar una escala existente, llama a `SF.ProgressScale.setState(element, state)`. Los campos `value`, `size`, `status`, `showText`, `label`, `valueText`, `meter`, `steps`, `warningAt` y `errorAt` tienen el mismo efecto que sus atributos. `SF.ProgressScale.getState(element)` devuelve los valores actuales.

:::example {id="components/progress-scale/update" label="Cambiar el valor desde un script"}
:::

```js
const scale = document.querySelector('#profile-progress');
SF.ProgressScale.setState(scale, {value: 80});
```

El componente registra la clase `ProgressScale`. `SF.Loader` se muestra al evento `sf-loader-init` en `window`; `SF.Loader.ready('ProgressScale', callback)` transmite la clase cuando está registrado.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ProgressScale', (ProgressScale) => {
  const scale = new ProgressScale({param: {value: 30, size: '1', label: 'Perfil completado'}});
  document.querySelector('#profile').append(scale.render());
}));
```

Parameters: `value`, `size`, `status`, `showText`, `label`, `valueText`, `meter`, `steps`, `warningAt`, `errorAt`. El componente no envía eventos.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-progress-scale` |
| Partes | `sf-progress-scale-block`, `sf-progress-scale-container`, `sf-progress-scale-text` |
| Modificadores | `sf-progress-scale--10`, `sf-progress-scale--100`, `sf-progress-scale--20`, `sf-progress-scale--30`, `sf-progress-scale--40`, `sf-progress-scale--50`, `sf-progress-scale--60`, `sf-progress-scale--70`, `sf-progress-scale--80`, `sf-progress-scale--90`, `sf-progress-scale--error`, `sf-progress-scale--info`, `sf-progress-scale--level`, `sf-progress-scale--line-1`, `sf-progress-scale--line-1/2`, `sf-progress-scale--line-2`, `sf-progress-scale--neutral`, `sf-progress-scale--success`, `sf-progress-scale--warning` |
| Tamaños | `sf-progress-scale--size-1`, `sf-progress-scale--size-1/2`, `sf-progress-scale--size-1/3`, `sf-progress-scale--size-2`, `sf-progress-scale--size-3` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-progress-scale`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-progress-scale-fill-color` | Secciones completadas: sin estado — color principal del tema, con estado — color específico, si esta variable no está definida. | `var(--sf-primary)`; depende del estado |
| `--sf-progress-scale-track-color` | Segmentos que aún no se han rellenado. | `var(--sf-surface-container)` |
| `--sf-progress-scale-segment-gap` | Distancia entre los diez segmentos. | `var(--sf-a2)` |
| `--sf-progress-scale-radius` | Esquinas de cada segmento. | `var(--sf-radius-1/3)` |
| `--sf-progress-scale-color` | Porcentaje visible. | `var(--sf-on-surface-variant)` |
| `--sf-progress-scale-gap` | Distancia entre los segmentos y el porcentaje. | `var(--sf-space-1/4)`; depende del tamaño |

```css
.sf-progress-scale {
  --sf-progress-scale-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-progress-scale`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-progress-scale--fill-color` | `var(--sf-progress-scale-fill-color, var(--sf-primary))` | `background-color` |
| `--sf-progress-scale--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-progress-scale--size-1/3`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-progress-scale--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-progress-scale--size-1/3`: `var(--sf-progress-scale-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-progress-scale--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-progress-scale--size-1/3`: `var(--sf-text-height-1/4)` | `line-height` |
| `--sf-progress-scale-container--height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-progress-scale--size-1/3 .sf-progress-scale-container`: `var(--sf-a4)` | `height` |

## Véase también

- [Barra de progreso](/es/components/feedback/progress-bar/)
- [Escala de progreso (componente Smart)](/es/smart/feedback/progress-scale/)
