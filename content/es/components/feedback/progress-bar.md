---
title: "Barra de progreso"
description: "Muestra el progreso cuando la parte completada de una operación se puede expresar como porcentaje."
profile: reference
---

# Barra de progreso

:badge[sf-progress-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

El indicador de progreso muestra el avance de una operación cuando el porcentaje completado puede expresarse entre 0 y 100 por ciento. Para operaciones sin un porcentaje conocido, utilice un [spinner](/es/components/feedback/spinner/), para operaciones divididas en etapas — una [barra de progreso](/es/components/feedback/progress-scale/).

## Ejemplo

:::example {id="components/progress-bar/basic" label="Barra de progreso con el valor a la derecha"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `sf-progress-bar` → pista `sf-progress-bar-main` → relleno `sf-progress-bar-progress`.

- El valor define el atributo `data-value` desde 0 hasta 100. El script del componente establece el relleno de anchura y los atributos de accesibilidad; sin script, la banda está vacía.
- El bloque y la ruta ocupan toda la anchura de la línea; el número a la derecha comprime exactamente la ruta en su propia anchura.
- El script muestra el porcentaje en `sf-progress-bar-text`, si se especifica la posición del valor. No es necesario incluirlo en el marcado.
- La trayectoria tiene una sola franja neutra — relleno del lugar, los extremos redondeados en cualquier grosor.
- `data-meter="true"` convierte la banda en una escala de cantidad (`role="meter"`): el espacio ocupado en el almacén, la cuota consumida. En la escala de cantidad, el volumen siempre es conocido: con `data-meter="true"` el atributo `data-indeterminate` no tiene efecto.
- `data-label` proporciona el nombre de la barra. `data-value-text` sustituye el número que anuncia el lector de pantalla por un texto, por ejemplo «3 de 5 archivos».

## Variantes

### Estado

El estado define el color de relleno. Sin atributo, el relleno es el color principal del tema. El atributo `data-tone` toma `neutral` (gris, como el punto de estado o la insignia), `info`, `success`, `warning` y `error`. El script asigna la clase `sf-progress-bar--<estado>` y quita las demás, por lo que el estado se define mediante atributo, no mediante clase.

:::example {id="components/progress-bar/status" label="Estados de la barra de progreso"}
:::

### Tamaño

`sf-progress-bar--size-1/3`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1` · [Referencia](#clases)

Los cinco niveles `sf-progress-bar--size-1/3`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1`, `sf-progress-bar--size-2` y `sf-progress-bar--size-3` cambian el grosor de la pista y el tamaño de la cifra. Si no especificas una clase, el script aplica el nivel `1`.

:::example {id="components/progress-bar/sizes" label="Tamaños de la barra de progreso"}
:::

### Posición del valor

El atributo `data-position` especifica dónde se coloca el texto: `top` — nombre al principio y número al final en una línea sobre la banda, `inline-end` — número al final de la línea de la banda, `none` — solo la banda. No hay texto dentro de la ruta. Muestre el número cuando el valor exacto es importante para el usuario.

:::example {id="components/progress-bar/position" label="Posición del valor"}
:::

## Estados

### Volumen de trabajo desconocido

`sf-progress-bar--indeterminate` · [Referencia](#clases)

Mientras el tamaño del trabajo no sea conocido, especifique `data-indeterminate="true"`: el script coloca `sf-progress-bar--indeterminate`, el segmento de relleno avanza por la vía, pero el número no se muestra. Cuando el tamaño se conozca, quite el atributo y especifique `data-value` — la misma banda se rellenará desde el valor. En la configuración sistemática de reducción del movimiento, el segmento permanece en su lugar.

:::example {id="components/progress-bar/indeterminate" label="Volumen de trabajo desconocido"}
:::

### Pausa

`sf-progress-bar--paused` · [Referencia](#clases)

`data-paused="true"` indica que el trabajo está en pausa. El script aplica `sf-progress-bar--paused` y detiene la animación de la barra de progreso indeterminado. Durante la pausa, la barra adopta el color de advertencia si su estado es más neutro. `error` conserva el color de error. El lector de pantalla anuncia, por ejemplo, «35 %, en pausa», sin necesidad de `data-value-text`. Añade un texto junto a la barra para explicar el motivo de la pausa y cómo reanudar la operación.

:::example {id="components/progress-bar/paused" label="Operación en pausa"}
:::

## Accesibilidad

- El script coloca sobre el bloque `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax="100"` y `aria-valuenow` y actualiza sus valores conjuntamente.
- Nombre — tu parte: configura `data-label` («Carga del informe») o asocia el bloque con la etiqueta visible a través de `aria-labelledby`. Sin nombre, el lector de pantalla solo informará el número, y no se diferenciarán las dos barras en la página.
- Cuando el porcentaje no tiene importancia, especifique `data-value-text` — se convierte en `aria-valuetext`.
- La región que espera el final de la operación recibe `aria-busy="true"` hasta que esta termine.

## JavaScript

El script del componente detecta bloques `.sf-progress-bar` durante la carga de la página y los dibuja según sus atributos. Para modificar una banda ya dibujada, llame a `SF.ProgressBar.setState(element, state)`: los campos `value`, `status`, `textPosition`, `size`, `label`, `valueText`, `indeterminate`, `paused` y `meter` cambian lo mismo que los atributos. `SF.ProgressBar.getState(element)` devuelve los valores actuales de estos campos. Ambas funciones aceptan un bloque o cualquier elemento dentro de él.

:::example {id="components/progress-bar/update" label="Cambiar el valor desde un script"}
:::

```js
const bar = document.querySelector('#upload-progress');
SF.ProgressBar.setState(bar, {value: 100, status: 'success'});
```

El componente registra la clase `ProgressBar`, que agrega una barra de parámetros. `SF.Loader` se muestra al evento `sf-loader-init` en `window`; `SF.Loader.ready('ProgressBar', callback)` transmite la clase cuando está registrado.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ProgressBar', (ProgressBar) => {
  const bar = new ProgressBar({
    param: {value: 40, size: '1', textPosition: 'inline-end', label: 'Carga del informe'},
  });
  document.querySelector('#report').append(bar.render());
}));
```

Parámetros: `value`, `size` (`1/3`, `1/2`, `1`, `2`, `3`), `textPosition`, `status`, `label`, `valueText`, `indeterminate`, `paused` y `meter`. El componente no emite eventos.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-progress-bar` |
| Partes | `sf-progress-bar-head`, `sf-progress-bar-label`, `sf-progress-bar-main`, `sf-progress-bar-progress`, `sf-progress-bar-text` |
| Modificadores | `sf-progress-bar--error`, `sf-progress-bar--indeterminate`, `sf-progress-bar--info`, `sf-progress-bar--inline`, `sf-progress-bar--neutral`, `sf-progress-bar--paused`, `sf-progress-bar--success`, `sf-progress-bar--warning` |
| Tamaños | `sf-progress-bar--size-1`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1/3`, `sf-progress-bar--size-2`, `sf-progress-bar--size-3` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-progress-bar`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-progress-bar-fill-color` | Parte rellenada: sin estado — color principal del tema, con el color del estado si esta variable no está definida. | `var(--sf-primary)`; depende del estado |
| `--sf-progress-bar-track-color` | Pista bajo la parte rellena. | `var(--sf-surface-container)` |
| `--sf-progress-bar-height` | Grosor de la pista. | `var(--sf-a8)`; depende del tamaño |
| `--sf-progress-bar-radius` | Esquinas de la pista y de la parte rellena. | `var(--sf-radius-circle)` |
| `--sf-progress-bar-color` | Porcentaje visible. | `var(--sf-on-surface-variant)` |
| `--sf-progress-bar-gap` | Distancia entre la pista y el porcentaje. | `var(--sf-space-1/3)`; depende del tamaño |
| `--sf-progress-bar-track-size` | Anchura propia de la vía en forma de fila: 64, si no se especifica; el número está junto a la vía, no en ella. | `var(--sf-d6)`, depende de inline |

```css
.sf-progress-bar {
  --sf-progress-bar-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-progress-bar`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-progress-bar--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-progress-bar.sf-progress-bar--size-1`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-progress-bar--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-progress-bar--size-1`: `var(--sf-progress-bar-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-progress-bar--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-progress-bar.sf-progress-bar--size-1`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-progress-bar--track-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-progress-bar.sf-progress-bar--inline`: `var(--sf-d6)` | `width` |
| `--sf-progress-bar-main--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-progress-bar .sf-progress-bar-main`: `var(--sf-progress-bar-track-color, var(--sf-surface-container))` | `background-color` |
| `--sf-progress-bar-main--border-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-progress-bar .sf-progress-bar-main`: `var(--sf-progress-bar-radius, var(--sf-radius-circle))` | `border-radius` |
| `--sf-progress-bar-main--height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-progress-bar--size-1 .sf-progress-bar-main`: `var(--sf-a8)` | `height` |
| `--sf-progress-bar-progress--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-progress-bar .sf-progress-bar-progress`: `var(--sf-progress-bar-fill-color, var(--sf-primary))` | `background-color` |
| `--sf-progress-bar-progress--border-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-progress-bar .sf-progress-bar-progress`: `var(--sf-progress-bar-radius, var(--sf-radius-circle))` | `border-radius` |

## Véase también

- [Escala de progreso](/es/components/feedback/progress-scale/)
- [Indicador de carga](/es/components/feedback/spinner/)
- [Barra de progreso (componente Smart)](/es/smart/feedback/progress-bar/)
