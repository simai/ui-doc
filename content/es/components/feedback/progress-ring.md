---
title: "Anillo de progreso"
description: "Muestra la proporción del anillo completado dentro del límite del elemento de control — clases, sin script."
profile: reference
---

# Anillo de progreso

:badge[sf-progress-ring]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

El anillo de progreso muestra un valor de 0 a 100 en el espacio de un control, por ejemplo en una barra de herramientas, en una fila de una lista o alrededor de un avatar. Solo necesita CSS: una variable del bloque define el valor. Para actualizarlo durante una operación, el [anillo de progreso Smart](/es/smart/feedback/progress-ring/) genera el mismo marcado y gestiona el valor, el rol y el nombre. Para una tarea prolongada en el cuerpo de la página, usa una [barra de progreso](/es/components/feedback/progress-bar/).

## Ejemplo

:::example {id="components/progress-ring/basic" label="Anillo con porcentaje"}
:::

## Marcado

```html
<div class="sf-progress-ring sf-progress-ring--size-2" style="--sf-progress-ring--value: 62">
  <span class="sf-progress-ring-indicator" role="progressbar" aria-label="Carga de archivos"
        aria-valuemin="0" aria-valuemax="100" aria-valuenow="62"></span>
  <span class="sf-progress-ring-content" aria-hidden="true">62&nbsp;%</span>
</div>
```

- `sf-progress-ring` — marco de anillo. Valor — variable `--sf-progress-ring--value`, número desde 0 hasta 100.
- `sf-progress-ring-indicator` — propio anillo: trayecto y parte rellena. Sobre él, rol, valor e identidad para el narrador de la pantalla.
- `sf-progress-ring-content` — centro: porcentaje o imagen. El porcentaje está oculto del hablante: el valor mismo lo indica. El número se escribe con espacio no rompible antes del «%»: «62 %».
- Valor de cuatro dígitos («100 %») marque `sf-progress-ring-content--long`: se refiere al nivel de tamaño del texto reducido en uno.
- La página actualiza tanto la variable como `aria-valuenow`.

## Variantes

### Tamaño

`sf-progress-ring--size-1/4` … `sf-progress-ring--size-3` • [Referencia](#clases)

El anillo sigue la escala de tamaños de los avatares. En cada nivel ocupa el mismo marco que el avatar correspondiente, por lo que ambos se alinean con un botón de icono en la misma fila. El porcentaje central se muestra a partir del tamaño `2`. En los tamaños menores, el centro queda vacío y el nombre del anillo comunica el valor.

:::example {id="components/progress-ring/sizes" label="Seis niveles de tamaño"}
:::

### Estado

`sf-progress-ring--neutral`, `--info`, `--success`, `--warning`, `--error` · [Referencia](#clases)

El estado determina el color de la parte rellena según el catálogo común de estados. Si no se especifica, se usa el color principal del tema. El anillo no deduce el estado a partir del valor. La página debe establecer cualquier umbral, por ejemplo «advertencia a partir del 80 %».

:::example {id="components/progress-ring/status" label="Sin estado y cinco estados disponibles"}
:::

## Estados

### Valor desconocido

`sf-progress-ring--indeterminate` · [Referencia](#clases)

Cuando aún se desconoce la fracción completada, un arco recorre la pista. Omite `aria-valuenow` y el porcentaje central. Si el sistema tiene activada la reducción de movimiento, el arco se sustituye por una pista uniforme de color sin animación.

:::example {id="components/progress-ring/indeterminate" label="Preparando el informe"}
:::

## Uso

### Avatar en el centro

Un anillo alrededor de un avatar permite indicar la cuota utilizada o el grado de finalización del perfil sin mover la imagen. Un avatar un nivel más pequeño que el anillo (`sf-avatar--size-1` dentro de un anillo `2`) ocupa el centro dejando 2 px hasta la línea. Para una magnitud acotada, como el espacio utilizado, usa el rol `meter` en lugar de `progressbar`, que corresponde al progreso de una tarea.

:::example {id="components/progress-ring/avatar" label="Avatar y espacio ocupado"}
:::

## Accesibilidad

- En `sf-progress-ring-indicator`, usa el rol `progressbar` para el progreso de una tarea o `meter` para una magnitud acotada, con `aria-valuemin="0"`, `aria-valuemax="100"` y el valor actual `aria-valuenow`. Mientras se desconozca el valor, omite `aria-valuenow`.
- Nombre — tu parte: `aria-label` («Carga de archivos») o `aria-labelledby` en nombre accesible. Valor en palabras («3 de 5 archivos») define `aria-valuetext`.
- El porcentaje en el medio está oculto del hablante (`aria-hidden="true"`), para que el valor no suene dos veces.
- Al finalizar o en error, informe por separado, en texto con `role="status"`: el lector de pantalla no anuncia cada cambio de valor.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-progress-ring` |
| Partes | `sf-progress-ring-content`, `sf-progress-ring-content--long`, `sf-progress-ring-indicator` |
| Modificadores | `sf-progress-ring--error`, `sf-progress-ring--indeterminate`, `sf-progress-ring--info`, `sf-progress-ring--neutral`, `sf-progress-ring--success`, `sf-progress-ring--warning` |
| Tamaños | `sf-progress-ring--size-1`, `sf-progress-ring--size-1/2`, `sf-progress-ring--size-1/3`, `sf-progress-ring--size-1/4`, `sf-progress-ring--size-2`, `sf-progress-ring--size-3` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-progress-ring`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-progress-ring-size` | Marco del anillo. Si no se asigna un valor a la variable, usa la altura de un control de su tamaño. | `var(--sf-ui-1--control-height)`; depende del tamaño |
| `--sf-progress-ring-line-width` | Grosor de la línea. También admite 0 sin unidad. | `var(--sf-a2)` |
| `--sf-progress-ring-gap` | Gap entre la línea y lo que está en el centro; se puede establecer y en blanco 0. | `var(--sf-a2)` |
| `--sf-progress-ring-fill-color` | Parte rellenada; el estado define su color si esta variable no está definida. | `var(--sf-primary)`; depende del estado |
| `--sf-progress-ring-track-color` | Pista bajo la parte rellena. | `var(--sf-surface-container)` |
| `--sf-progress-ring-color` | Porcentaje en el centro. | `var(--sf-on-surface)` |

```css
.sf-progress-ring {
  --sf-progress-ring-size: var(--sf-ui-1--control-height);
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-progress-ring`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-progress-ring--content-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-progress-ring .sf-progress-ring-content`: `calc(var(--sf-progress-ring--size) - 2 * (var(--sf-progress-ring--line-width) + var(--sf-progress-ring--gap)))` | `width`, `inline-size`, `height`, `block-size`, `font-size`, `line-height`, `max-width`, `max-inline-size` |
| `--sf-progress-ring--fill` | `var(--sf-progress-ring-fill-color, var(--sf-primary))` | `background` |
| `--sf-progress-ring--font-size` | `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-progress-ring--gap` | `var(--sf-progress-ring-gap, var(--sf-a2))` | `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--line-width` | `var(--sf-progress-ring-line-width, var(--sf-progress-ring--step-line-width))` | `mask`, `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--point-inset` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-progress-ring .sf-progress-ring-content > sf-avatar .sf-online-indicator`: `calc(
      (var(--sf-progress-ring--size) / 2 - var(--sf-progress-ring--line-width) - var(--sf-progress-ring--gap))
      - (var(--sf-progress-ring--size) / 2 - var(--sf-progress-ring--line-width) / 2) * sin(45deg)
      - var(--sf-online-indicator--width) / 2
    )` | `bottom`, `inset-block-end`, `inset-inline-end` |
| `--sf-progress-ring--size` | `var(--sf-progress-ring-size, var(--sf-progress-ring--step-size))` | `width`, `inline-size`, `height`, `block-size`, `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--step-line-width` | `var(--sf-a2)` | `--sf-progress-ring--line-width` |
| `--sf-progress-ring--step-size` | `var(--sf-ui-1--control-height)` | `--sf-progress-ring--size` |
| `--sf-progress-ring--track` | `var(--sf-progress-ring-track-color, var(--sf-surface-container))` | `background` |
| `--sf-progress-ring--value` | `var(--sf-progress-ring-value, 0)` | `background` |

## Véase también

- [Anillo de progreso (componente Smart)](/es/smart/feedback/progress-ring/)
- [Barra de progreso](/es/components/feedback/progress-bar/)
- [Indicador de carga](/es/components/feedback/spinner/)
- [Avatares](/es/components/content/avatars/)
