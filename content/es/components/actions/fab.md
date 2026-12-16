---
title: "Botón flotante"
description: "Destaca la acción principal de la pantalla con un botón redondo con icono."
profile: reference
---

# Botón flotante

:badge[sf-fab]{variant=outline scheme=on-surface size=1/2} :badge[1.3.2]{variant=outline scheme=on-surface size=1/2}

El botón flotante (FAB) es una acción principal de uso frecuente, como crear un registro o redactar un mensaje. Se representa con un botón circular que contiene un icono. Para otras acciones sin etiqueta visible, usa un [botón de icono](/es/components/actions/icon-buttons/).

## Ejemplo

:::example {id="components/fab/overview" label="Botón flotante"}
:::

## Marcado

El marcado mínimo se muestra en el ejemplo anterior: un componente nativo `<button type="button">` con clases de bloque `sf-fab`, de apariencia y esquema (`sf-fab--default sf-fab--primary`) y de tamaño (`sf-fab--size-1`), dentro de él — una icono `<i class="sf-icon" aria-hidden="true">`.

- El botón sin etiqueta necesita `aria-label` con el nombre de la acción.
- Las utilidades de diseño sitúan el botón sobre el contenido (`fixed` y las distancias a los bordes). La clase `sf-fab` solo controla su aspecto.
- Mantenga en la pantalla no más de un botón flotante.

## Variantes

### Apariencia y esquema

El aspecto y la estructura se definen mediante un par de clases, con cuatro combinaciones: `default primary` — acción principal, relleno destacado; `default on-surface` — botón contraste oscuro (en modo oscuro — claro); `tonal primary` y `tonal on-surface` — relleno tranquilo, cuando el botón no debe competir con el contenido. No existen otras combinaciones en CSS.

:::example {id="components/fab/variants" label="Apariencia y esquema"}
:::

### Tamaño

Los tamaños `1`, `2` y `3` modifican de forma coherente los márgenes internos y la iconografía. El tamaño `1` es adecuado para la mayoría de pantallas, `2` y `3` para interfaces táctiles de gran tamaño.

:::example {id="components/fab/sizes" label="Tamaños del botón flotante"}
:::

## Estados

El enlace y el clic muestran el propio. No tiene estado pulsado: un botón flotante con relleno no puede ser un interruptor, y las clases `active` o `aria-pressed` en él no se dibujan (el marco lo informa en la consola). Un interruptor se crea a partir de [botón](/es/components/actions/buttons/) o [botón con icono](/es/components/actions/icon-buttons/) de apariencia `outline` o `ghost`.

### Desactivada

El atributo nativo `disabled` da a todas las variantes un fondo gris e impide que el botón reciba el foco o se active. La clase `disabled` solo desactiva los efectos al pasar el puntero y al pulsar.

:::example {id="components/fab/state-disabled" label="Desactivada"}
:::

### Foco

Al llegar al botón con la tecla Tab, aparece el anillo de foco mediante `:focus-visible`. El clic del ratón no lo muestra. El ejemplo reproduce el foco con la clase `focus-visible`, que el CSS trata del mismo modo que `:focus-visible`.

:::example {id="components/fab/state-focus" label="Botones flotantes con foco"}
:::

## Accesibilidad

- El nombre accesible mediante `aria-label` indica la acción: «Crear tarea», y no «Más».
- Icono decorativa: `aria-hidden="true"`.
- Botón fijado sobre el contenido no debe ocultar el texto y el campo: deje un margen desde el borde de la página.
- En orden Tab, el botón está allí donde aparece en el marcado; colócalo junto al contenido al que pertenece la acción.

## JavaScript

El marcado `sf-fab` funciona sin script. El componente registra la clase `Fab` para crear un botón «Volver arriba» fijo en la esquina inferior del extremo final de la línea. Lo muestra cuando la página se ha desplazado más de 200 píxeles. Al pulsarlo, vuelve al principio, sin animación si el sistema tiene activada la reducción de movimiento. Acepta los parámetros `icon` (de forma predeterminada, `arrow_upward`, una flecha hacia arriba), `size`, `type` y `scheme`. Los atributos `attrs` se transfieren al botón. Sin `aria-label`, el botón usa el nombre «Volver arriba» en el idioma de la página. El componente no emite eventos.

`SF.Loader` aparece al evento `sf-loader-init` en `window`; `SF.Loader.ready('Fab', callback)` transmite la clase cuando se registra. Desplaza el texto del ejemplo: el botón aparecerá en su esquina inferior. Código — en la pestaña JavaScript; la primera parte es necesaria solo para el marco de documentación: el marco no se desplaza como la página, y la página dentro del marco se muestra mediante un bloque de texto.

:::example {id="components/fab/back-to-top" label="Botón «Volver arriba»"}
:::

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-fab` |
| Modificadores | `sf-fab--default`, `sf-fab--on-surface`, `sf-fab--primary`, `sf-fab--tonal` |
| Tamaños | `sf-fab--size-1`, `sf-fab--size-2`, `sf-fab--size-3` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

La tabla muestra cómo se define el aspecto del componente. Los modificadores asignan valores a las variables y el componente los lee. Estas variables son internas y tanto sus nombres como su funcionamiento pueden cambiar. Para personalizar el aspecto del proyecto, usa los tokens compartidos. Para modificar en profundidad el aspecto de un componente Smart, usa su plantilla (consulta [Variables del componente](/es/guide/components/what-is/#variables-del-componente)). El valor predeterminado procede de la regla base del bloque (`.sf-fab`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-fab--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-fab.sf-fab--default.sf-fab--primary`: `var(--sf-primary)` | `background-color` |
| `--sf-fab--box-shadow` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-fab:not(:disabled):not(.disabled).focus-visible`: `none` | `box-shadow` |
| `--sf-fab--focus-ink` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-fab.sf-fab--default.sf-fab--primary`: `var(--sf-on-primary)` | `--sf-fab--focus-inset` |
| `--sf-fab--focus-inset` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-fab:not(:disabled):not(.disabled).focus-visible`: `inset 0 0 0 var(--sf-focus--offset) var(--sf-fab--focus-ink, transparent)` | `box-shadow` |
| `--sf-fab--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-bottom` |
| `--sf-fab--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-inline-end` |
| `--sf-fab--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-inline-start` |
| `--sf-fab--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-top` |

## Véase también

- [Botones de icono](/es/components/actions/icon-buttons/)
