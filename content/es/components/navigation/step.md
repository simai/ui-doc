---
title: "Pasos"
description: "Muestra las etapas del proceso lineal y la posición del usuario dentro de él."
profile: reference
---

# Pasos

:badge[sf-steps]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

Los pasos indican en qué punto se encuentra el usuario durante un proceso, como tramitar un pedido, publicar o configurar algo. Distinguen las etapas completadas, la actual y las pendientes. Úsalos para tres o más etapas en un orden fijo. Para secciones que se pueden consultar en cualquier orden, usa [pestañas](/es/components/navigation/tabs/). Para una instrucción de lectura, como «1. Abre los ajustes. 2. Pulsa…», usa [Pasos de una instrucción](/es/components/content/procedure/). Sus números tienen el mismo aspecto que los marcadores de paso y no necesitas crearla con `sf-steps`.

## Ejemplo

:::example {id="components/step/overview" label="Pasos para tramitar un pedido"}
:::

## Marcado

El componente Smart [`sf-steps`](/es/smart/navigation/steps/) genera los pasos. Si usas clases, el servidor puede generar el mismo marcado. Las partes se anidan así: `sf-steps` → lista `ol.sf-steps-container` → pasos `li.sf-step` → `sf-step-body` → marcador `sf-step-marker` y `sf-step-content` con la etiqueta `sf-step-container`.

- El root `sf-steps` contiene la apariencia de la etiqueta (`sf-steps--marker-number` o `sf-steps--marker-dot`) y el marcado (`sf-steps--layout-row`, `-column` o `-count`).
- Usa una lista `ol` con `role="list"` y un `aria-label` que indique el nombre del proceso.
- El paso lleva su estado `sf-step--state-<palabra>`; el paso hasta el actual — aún `sf-step--passed`: la línea después de él se dibuja con el color del turno. Al paso actual — `aria-current="step"`.
- La línea entre pasos la dibuja el propio paso, no hay separadores individuales.
- Etiqueta decorativa (`aria-hidden="true"`), la palabra de estado se repite en `sr-only` dentro de la etiqueta.

## Variantes

### Estado del paso

`sf-step--state-done`, `-current`, `-ahead`, `-error`, `-skipped`, `-running` · [Referencia](#clases)

La forma del marcador permite reconocer cada estado también sin color. Un paso completado tiene un fondo sólido y una marca de verificación. El actual tiene un fondo sólido con un anillo separado. Un paso pendiente solo muestra el contorno. Un error usa el color de error y el signo «!». Un paso omitido tiene un contorno discontinuo. Mientras un paso se ejecuta, el componente Smart muestra un indicador de carga en su marcador. La línea anterior al paso actual tiene 2 px y el color principal. La posterior es fina.

:::example {id="components/step/stages" label="Pasos completado, omitido, con error, actual y pendiente"}
:::

### Marcador

`sf-steps--marker-number`, `sf-steps--marker-dot` · [Referencia](#clases)

De forma predeterminada, los pasos están numerados. Usa un punto para un estado sencillo o en tarjetas compactas. Las formas son las mismas: rellena, rellena con anillo o vacía.

:::example {id="components/step/markers" label="Número y punto"}
:::

### Disposición

`sf-steps--layout-row`, `sf-steps--layout-column`, `sf-steps--layout-count` · [Referencia](#clases)

Usa una fila para entre tres y seis pasos con etiquetas breves. En una columna, `sf-step-text` añade una segunda línea bajo la etiqueta, por ejemplo con una fecha, una hora o el motivo de un error. En un espacio estrecho, la disposición de contador muestra «Paso 2 de 5 · Entrega» sobre la barra de progreso. El componente Smart puede elegir la disposición según el ancho (`layout="auto"`).

:::example {id="components/step/state-current" label="Columna con una segunda línea"}
:::

En la disposición de contador, la raíz coloca `sf-steps-count` sobre la lista. Incluye una línea `sf-steps-count-line` con la posición («Paso 2 de 4 ·») y la etiqueta del paso actual. Debajo aparece una [barra de progreso](/es/components/feedback/progress-bar/) de nivel 1/3. En esta disposición, la lista de pasos queda oculta.

:::example {id="components/step/count" label="Paso 2 de 4"}
:::

### Tamaño

`sf-steps--size-1/2`, `sf-step--size-1/2` · [Referencia](#clases)

El tamaño predeterminado es 1, con una marca de 24 px. `1/2` usa una marca de 20 px y texto pequeño para paneles estrechos o pantallas densas. La marca tiene la altura de línea de su nivel tipográfico. En un teléfono o con densidad compacta, la del tamaño 1 también mide 20 px. Aplica la clase a la raíz y a cada paso.

:::example {id="components/step/sizes" label="Tamaños 1/2 y 1"}
:::

## Estados

### Desactivado

`sf-step--disabled` atenúa el paso. Añade `aria-disabled="true"`.

:::example {id="components/step/state-disabled" label="Pasos deshabilitados"}
:::

### Ir a un paso

Usa un botón nativo `button.sf-step-body.sf-step-control` para un paso al que se pueda volver. Se resalta al pasar el puntero y muestra un anillo de foco al llegar con el teclado. El paso actual no se muestra como botón.

:::example {id="components/step/state-focus" label="Paso completado como botón"}
:::

## Accesibilidad

- Pasos — lista ordenada `ol` con `aria-label`; paso actual — `aria-current="step"`.
- El estado se repite con la palabra en `sr-only` dentro de la etiqueta: la forma de la etiqueta no lo comunica.
- Los pasos complementan, no reemplazan el encabezado de la pantalla y los botones «Atrás» y «Siguiente».
- La selección del paso con teclado y el evento `sf-steps-change` proporciona el componente Smart `sf-steps`.

## Clases

**`sf-steps`**

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-steps` |
| Partes | `sf-steps-container`, `sf-steps-count`, `sf-steps-count-label`, `sf-steps-count-line`, `sf-steps-count-position` |
| Modificadores | `sf-steps--auto`, `sf-steps--layout-column`, `sf-steps--layout-count`, `sf-steps--layout-row`, `sf-steps--marker-dot`, `sf-steps--marker-number` |
| Tamaños | `sf-steps--size-1`, `sf-steps--size-1/2` |

**`sf-step`**

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-step` |
| Partes | `sf-step-body`, `sf-step-container`, `sf-step-content`, `sf-step-control`, `sf-step-marker`, `sf-step-text` |
| Modificadores | `sf-step--disabled`, `sf-step--passed`, `sf-step--state-ahead`, `sf-step--state-current`, `sf-step--state-done`, `sf-step--state-error`, `sf-step--state-running`, `sf-step--state-skipped` |
| Tamaños | `sf-step--size-1`, `sf-step--size-1/2` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-steps`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-steps-gap` | Separación entre dos pasos en una fila. La línea termina a esa distancia del siguiente marcador, igual que la separación que hay después de la etiqueta de un paso. | `var(--sf-space-1\/3)` |
| `--sf-steps-separator-color` | Línea entre dos pasos posteriores al actual. | `var(--sf-outline-variant)` |
| `--sf-steps-step-color` | Etiqueta y número de un paso pendiente u omitido. | `var(--sf-on-surface-variant)` |
| `--sf-steps-step-border-color` | Contorno del marcador vacío de un paso pendiente u omitido. | `var(--sf-outline)` |
| `--sf-steps-step-radius` | Radio de las esquinas del marcador de paso. | `var(--sf-radius-circle)` |
| `--sf-steps-current-border-color` | Anillo del marcador del paso actual (2 px con una separación de 2 px). | `var(--sf-steps-completed-icon-color, var(--sf-primary))` |
| `--sf-steps-completed-icon-color` | Color de turno: marcas de pasos completados y actuales, así como línea hasta el paso actual. | `var(--sf-primary)` |

```css
.sf-steps {
  --sf-steps-step-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de las reglas base del bloque (`.sf-steps`, `.sf-step`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-step--dot` | `var(--sf-a8)` | `width`, `inline-size`, `height`, `block-size`, `--sf-step--marker-reach` |
| `--sf-step--font-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-step--icon` | `var(--sf-text-height-1/2)` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-step--line-height` | `var(--sf-text-height-1)` | `line-height`, `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block`, `top`, `inset-block-start`, `bottom`, `inset-block-end` |
| `--sf-step--marker` | `var(--sf-text-height-1)` | `width`, `inline-size`, `height`, `block-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `grid-template-columns`, `margin-top`, `margin-bottom`, `margin-block`, `top`, `inset-block-start`, `bottom`, `inset-block-end`, `inset-inline-start`, `--sf-step--marker-reach` |
| `--sf-step--marker-reach` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-steps--marker-number .sf-step`: `var(--sf-step--marker)` | `top`, `inset-block-start`, `bottom`, `inset-block-end` |
| `--sf-step--progress` | `var(--sf-steps-completed-icon-color, var(--sf-primary))` | `outline`, `border-color`, `background-color`, `color`, `--sf-icon--color` |
| `--sf-step--ring` | `calc(var(--sf-px) * 2)` | `gap`, `outline`, `outline-offset`, `border-width`, `padding-top`, `padding-bottom`, `padding-block`, `--sf-step--marker-reach` |
| `--sf-step--small-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-step--small-size` | `var(--sf-text-size-1/2)` | `font-size` |

## Véase también

- [Pestañas](/es/components/navigation/tabs/)
- [Pasos (componente Smart)](/es/smart/navigation/steps/)
