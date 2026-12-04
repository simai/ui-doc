---
title: "Control deslizante de rango"
description: "Selecciona un valor o dos límites en una escala con límites conocidos."
profile: reference
---

# Control deslizante de rango

:badge[sf-range-slider]{variant=outline scheme=on-surface size=1/2} :badge[1.10.0]{variant=outline scheme=on-surface size=1/2}

El control deslizante permite elegir un valor o los dos extremos de un intervalo arrastrando el control sobre la escala. Resulta apropiado para ajustar de manera aproximada el precio, el volumen o una distancia con límites conocidos. Si necesitas introducir una cifra exacta, añade al lado un [campo de cantidad](/es/components/forms/quantity/) o un [campo de texto](/es/components/forms/inputs/).

## Ejemplo

:::example {id="components/range-slider/overview" label="Control deslizante de volumen" preview=sandbox log="sf-range-slider-start sf-range-slider-end sf-range-slider-change change" log_console=true log_open=false}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: un `<div class="sf-range-slider">` vacío con un nombre accesible y los parámetros en los atributos `data-*`. El script del componente localiza los deslizadores mediante `.sf-range-slider` y crea la escala, el relleno y los controles de arrastre.

- `data-min` y `data-max` — límites de la escala (por defecto 0 y 100), `data-start` — valor inicial, para dos mandos: dos números separados por coma.
- `data-step` indica el incremento. Sin él, el valor cambia de manera continua.
- Nombre accesible — `aria-label` o `aria-labelledby` en el bloque; el script lo traslada a las manetas. Para dos manetas especifique `data-lower-label` y `data-upper-label`.
- El script escribe el valor actual en `data-value` en el bloque.
- La dirección de la escala se toma al conectar: al escribir de derecha a izquierda, el mínimo está a la derecha.

## Variantes

### Un valor o un intervalo

Sin `data-multiple` en el deslizador, hay una barra. `data-multiple="true"` con dos números en `data-start` proporciona dos barras: la inferior y la superior; `data-margin` establece la distancia mínima entre ellas.

:::example {id="components/range-slider/multiple" label="Uno o dos controles de arrastre"}
:::

### Etiqueta del valor

Como en otros campos, coloca un nombre visible sobre el deslizador y el valor actual al final de la misma línea, por ejemplo «De 5000 a 20 000 €». El contenedor del campo es `sf-range-slider-group`. Su fila `sf-range-slider-head` contiene el nombre `sf-range-slider-name` y el valor `sf-range-slider-output`, tal como los muestra el [deslizador Smart](/es/smart/forms/range-slider/). `data-labelledby` vincula los controles de arrastre con ese nombre. `data-prefix` y `data-suffix` añaden unidades al valor.

`data-label` controla cómo se muestra el valor durante la interacción. `none`, el valor predeterminado, omite la etiqueta. `tooltip` muestra una ayuda encima del control únicamente mientras se arrastra o tiene el foco del teclado. La variante anterior `text`, con una etiqueta permanente debajo, se mantiene por compatibilidad. Las etiquetas permanecen dentro de la escala. Cuando dos controles están muy cerca, sus etiquetas se unen.

:::example {id="components/range-slider/labels" label="Etiqueta del valor"}
:::

### Posición de la etiqueta

`data-tooltip-position` coloca la sugerencia encima del botón (`top`, por defecto) o debajo de él (`bottom`).

:::example {id="components/range-slider/label-position" label="Posición de la etiqueta"}
:::

### Relleno de la escala

En una sola palanca, la escala se llena desde el mínimo hasta la palanca; `data-connect="upper"` la llena desde la palanca hasta el máximo — para configuraciones de apariencia «no menor». Con dos palancas, se llena el tramo entre ellas.

:::example {id="components/range-slider/connect" label="Relleno de la escala"}
:::

### Incremento y precisión

`data-step` determina el incremento y admite notación exponencial (`1e-3`). El incremento también determina el número de decimales de la etiqueta. `data-precision` modifica solo la precisión visible. Los eventos y las tecnologías de asistencia reciben el valor completo. El número usa el formato del idioma de la página. `data-locale` permite seleccionar otro idioma y `data-grouping="false"` elimina el separador de miles, por ejemplo para un año o un código.

:::example {id="components/range-slider/precision" label="Incremento y precisión"}
:::

### Control con el teclado

De forma predeterminada, el control de arrastre recibe el foco. Las flechas lo mueven un incremento, Inicio y Fin lo llevan a los extremos y RePág, AvPág o Mayús con una flecha aplican un incremento grande: diez incrementos normales o el valor `data-page-step`. `data-keyboard="false"` excluye el control del orden de foco. Úsalo solo si existe otra forma de introducir el mismo valor con el teclado, por ejemplo un campo contiguo.

:::example {id="components/range-slider/keyboard" label="Control de arrastre con y sin teclado"}
:::

### Marcas de incremento

`data-ticks="true"` coloca un marcador en la escala en cada paso — cuando el número de pasos no excede veinte. Las marcas son decorativas y ocultas para tecnologías de asistencia.

:::example {id="components/range-slider/ticks" label="Marcas de incremento"}
:::

## Estados

La accesibilidad establece el atributo en el bloque, el foco y el arrastre — en el componente. El pasador sobre el componente muestra el componente.

### Desactivado

Aplica el atributo `disabled` o la clase `disabled` al bloque para atenuar la escala y los controles de arrastre. Los controles reciben `aria-disabled="true"` y quedan fuera del orden de foco. El script comprueba este estado al inicializarse. Para cambiarlo más adelante, vuelve a inicializar el deslizador mediante `SF.RangeSlider.unbind` y `SF.RangeSlider.bind`.

:::example {id="components/range-slider/state-disabled" label="Controles deslizantes deshabilitados"}
:::

### Solo lectura

El atributo `readonly`, la clase `readonly` o `data-readonly="true"` en el bloque mantiene el orden de enfoque, pero su valor no cambia ni con el ratón ni con teclas; los controles reciben `aria-readonly="true"`.

:::example {id="components/range-slider/state-readonly" label="Solo lectura"}
:::

### Foco

Al pasar con las teclas Tab, el control obtiene un anillo de foco según `:focus-visible`. El control lo construye un script, por lo que en el ejemplo, la clase `focus-visible` le asigna un pequeño script.

:::example {id="components/range-slider/state-focus" label="Control de arrastre con foco"}
:::

## Accesibilidad

- Cada pestaña — `role="slider"` con `aria-valuemin`, `aria-valuemax`, `aria-valuenow` y `aria-valuetext` con prefijo y sufijo. Las dos pestañas consideran cada borde junto con la pestaña vecina y `data-margin`.
- Al slider le hace falta un nombre accesible: `aria-label` o `aria-labelledby` en el bloque, y a las dos ruletas — `data-lower-label` y `data-upper-label`.
- Las flechas cambian el valor a un paso (al escribir de derecha a izquierda, las flechas de izquierda a derecha se intercambian), Home y End colocan la barra en el borde.
- El control de desplazamiento no es adecuado para entrada precisa: incluya un campo al lado.
- Al `prefers-reduced-motion`, los controles se mueven sin animación; en modo de colores forzados, la escala y los controles se dibujan con colores del sistema.

## JavaScript

El deslizador informa del movimiento a través de eventos en el bloque; todo se muestra. `detail` contiene `value` (número o array de dos números), `values` (siempre un array), `handle` (número de la manivela) y `component` (bloque).

| Evento | Cuando |
| :--- | :--- |
| `sf-range-slider-start` | ha comenzado el arrastre |
| `sf-range-slider-update` | el valor cambia durante el arrastre |
| `sf-range-slider-end` | ha finalizado el arrastre |
| `sf-range-slider-set`, `sf-range-slider-change` | se ha establecido el valor |
| `change` | el usuario ha establecido el valor. `setValue` no emite este evento |

En el ejemplo, la página filtra los proyectos según el presupuesto cuando la persona suelta el ratón.

:::example {id="components/range-slider/change" label="Filtro de presupuesto" preview=sandbox log="change sf-range-slider-end" log_open=false}
:::

`SF.RangeSlider` controla el deslizador desde el código:

| Método | Descripción |
| :--- | :--- |
| `SF.RangeSlider.getValue(root)` | devuelve el valor como un número o un array de dos números |
| `SF.RangeSlider.setValue(root, value)` | establece el valor a partir de un número, un array o una cadena `"20,80"` |
| `SF.RangeSlider.bind(root)` | Vuelve a conectar el deslizador, por ejemplo después de `unbind`, y lo vuelve a mostrar |
| `SF.RangeSlider.unbind(root)` | desactiva el deslizador y elimina su marcado |

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-range-slider` |
| Partes | `sf-range-slider-base`, `sf-range-slider-field`, `sf-range-slider-field-box`, `sf-range-slider-field-dash`, `sf-range-slider-field-input`, `sf-range-slider-field-ruler`, `sf-range-slider-field-unit`, `sf-range-slider-field-word`, `sf-range-slider-group`, `sf-range-slider-group--field`, `sf-range-slider-group--size-1`, `sf-range-slider-group--size-1/2`, `sf-range-slider-group--size-2`, `sf-range-slider-handle`, `sf-range-slider-handle--dragging`, `sf-range-slider-handle-lower`, `sf-range-slider-handle-upper`, `sf-range-slider-head`, `sf-range-slider-hint`, `sf-range-slider-label`, `sf-range-slider-labels`, `sf-range-slider-labels--bottom`, `sf-range-slider-labels--merged`, `sf-range-slider-labels--top`, `sf-range-slider-line`, `sf-range-slider-name`, `sf-range-slider-name-unit`, `sf-range-slider-origin`, `sf-range-slider-output`, `sf-range-slider-progress`, `sf-range-slider-progress-line`, `sf-range-slider-scale`, `sf-range-slider-scale-mark`, `sf-range-slider-scale-mark--end`, `sf-range-slider-scale-mark--start`, `sf-range-slider-tick`, `sf-range-slider-ticks`, `sf-range-slider-touch-area`, `sf-range-slider-track`, `sf-range-slider-track-column`, `sf-range-slider-visual` |
| Tamaños | `sf-range-slider--size-1`, `sf-range-slider--size-1/2`, `sf-range-slider--size-2` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-range-slider`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-range-slider-track-color` | Relleno de la pista fuera de la selección. | `var(--sf-outline)` |
| `--sf-range-slider-fill-color` | Relleno de la parte seleccionada de la pista. | `var(--sf-primary)` |
| `--sf-range-slider-handle-color` | Círculo del control de arrastre en reposo. El estado deshabilitado tiene su propio aspecto. | `var(--sf-primary)` |
| `--sf-range-slider-handle-inner-color` | Medio de la vaina de la manija. No definido — la manija es un círculo sólido; el color dibuja su medio. | `transparent` |
| `--sf-range-slider-value-color` | Color del valor que se muestra en el texto o en la ayuda contextual. | `var(--sf-on-surface)` |

```css
.sf-range-slider {
  --sf-range-slider-track-color: var(--sf-outline);
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-range-slider`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-range-slider--hit` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-range-slider .sf-range-slider-touch-area`: `max(var(--sf-range-slider--row, var(--sf-ui-1--control-height)), var(--sf-ui-2--control-height))` | `top`, `bottom`, `inset-block`, `left`, `right`, `inset-inline` |
| `--sf-range-slider--label-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-range-slider-group--size-1/2`: `var(--sf-text-height-1/3)` | `line-height`, `height`, `block-size` |
| `--sf-range-slider--label-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-range-slider-group--size-1/2`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-range-slider--row` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-range-slider-group--size-1/2`: `var(--sf-ui-1/2--control-height)` | `min-height`, `min-block-size`, `--sf-range-slider--hit`, `height`, `block-size` |
| `--sf-range-slider--space-x` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-range-slider-group--size-1/2`: `var(--sf-ui-1/2--space-x)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-range-slider--text-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-range-slider-group--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-range-slider--text-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-range-slider-group--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |

## Véase también

- [Control deslizante de rango (componente Smart)](/es/smart/forms/range-slider/)
