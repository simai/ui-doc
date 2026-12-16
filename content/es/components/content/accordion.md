---
title: "Acordeón"
description: "Toma y oculta secciones de contenido bajo sus encabezados."
profile: reference
---

# Acordeón

:badge[sf-accordion]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

Un acordeón permite expandir y contraer cada sección desde su encabezado. Úsalo para organizar preguntas frecuentes, detalles o ajustes en una página larga sin perder la jerarquía de encabezados. Mantén los mensajes críticos y el siguiente paso imprescindible fuera de las secciones plegadas.

## Ejemplo

:::example {id="components/accordion/overview" label="Acordeón con dos secciones"}
:::

## Marcado

El marcado mínimo se muestra en el ejemplo anterior. Las partes están anidadas así: `article.sf-accordion` → encabezado `sf-accordion-heading` → botón `sf-accordion-trigger` con etiqueta `sf-accordion-title` e icono `sf-icon`, seguido del panel `sf-accordion-content`.

- Título — el auténtico `<h2>`…`<h6>` del nivel requerido por la estructura de la página; CSS elimina sus márgenes y tipografía.
- Botón — elemento nativo `<button type="button">` con `aria-expanded`. El script vincula el botón con el panel: establece `id`, `aria-controls`, y el panel con `role="region"` — `aria-labelledby`.
- El panel cerrado recibe el atributo `hidden` y la clase `hidden`; el abierto — sin ellos. El estado inicial define el marcado, más adelante se encarga del script.
- El icono `sf-icon` se carga automáticamente: `chevron_right` o, en el caso con más, `add` y `remove`.
- El script inicializa los acordeones tanto al cargar la página como cuando se añaden posteriormente.

## Variantes

### Superficie

`sf-accordion--outline`, `sf-accordion--flush` · [Referencia](#clases)

Acordeón sin modificadores: tarjeta independiente con relleno. `sf-accordion--outline` mantiene el fondo transparente y dibuja el separador con un contorno — para un acordeón sobre una superficie ya definida. `sf-accordion--flush` elimina el fondo y el redondeo, dejando solo el separador inferior — para listas densas dentro de un contenedor general.

:::example {id="components/accordion/appearance" label="Superficies del acordeón"}
:::

### Tamaño

`sf-accordion--size-1/3`, `sf-accordion--size-1/2`, `sf-accordion--size-1` · [Referencia](#clases)

Sin clase de tamaño, el encabezado tiene un margen amplio para páginas con texto. En una interfaz compacta — en la pestaña de propiedades o en la columna lateral — coloque el acordeón en la escala de tamaños mediante la clase `sf-accordion--size-1/3`, `sf-accordion--size-1/2`, `sf-accordion--size-1`, `sf-accordion--size-2` o `sf-accordion--size-3` en cada `.sf-accordion`:

- el título tiene exactamente la altura del elemento de control de este tamaño — el campo o el botón junto — y crece, solo si el título largo se lleva a la siguiente línea;
- el título toma el tamaño de la celda y la altura de la línea; el símbolo tiene una altura igual a la línea.
- El reborde interno del encabezado en dirección horizontal es igual al reborde del tamaño, y el contenido comienza bajo el encabezado.

El tamaño no se hereda. Un acordeón anidado sin clase de tamaño conserva el tamaño normal. La clase de tamaño define el espaciado interior. Si quieres personalizar sus variables, asigna tus valores después de aplicar la clase.

:::example {id="components/accordion/sizes" label="Dimensiones del acordeón"}
:::

### Icono

`sf-accordion--plus-minus` · [Referencia](#clases)

La flecha ocupa el último lugar en la cabecera. Apunta hacia abajo si la sección está cerrada y hacia arriba si está abierta. La flecha que apunta a la derecha se reserva para los árboles. Usa la clase `sf-accordion-lead` para el icono anterior al título, que no gira. Coloca un resumen breve `sf-accordion-summary` antes de la flecha, por ejemplo «2 opciones seleccionadas» o «Entrega por mensajería», con el color del texto de ayuda. Las flechas funcionan bien en menús, jerarquías y pasos consecutivos. Para preguntas y detalles que muestran u ocultan texto, `sf-accordion--plus-minus` presenta un signo más cuando la sección está cerrada y un signo menos cuando está abierta.

:::example {id="components/accordion/icon" label="Flecha o signos más y menos"}
:::

### Solo una sección abierta

Por defecto, las secciones se abren de forma independiente. El contenedor `.sf-accordion-group` con `data-mode="single"` deja abierto una sola sección: al abrir una sección se cierra la anterior. Los acordeones deben ser hijos directos del contenedor.

:::example {id="components/accordion/single" label="Solo una sección abierta"}
:::

### Accordion en la sección

El acordeón dentro del contenido de un apartado siempre se dibuja con líneas — sin relleno, borde ni margen lateral propio, independientemente del aspecto que tenga: sus encabezados y texto comienzan bajo el texto del apartado externo. Incluya un nivel; más allá — [árbol](/es/components/navigation/tree/). En el ejemplo, los apartados externos tienen un icono antes del encabezado y un resumen al final de la cabecera.

:::example {id="components/accordion/nested" label="Sección con un acordeón anidado, un icono y un resumen"}
:::

### Una sección

`sf-accordion--static` · [Referencia](#clases)

Cuando solo hay una sección, normalmente no necesita plegarse. Si `.sf-accordion-group` contiene un único `.sf-accordion`, o si la sección tiene la clase `sf-accordion--single`, se muestra como una sección normal: el contenido sigue visible y la cabecera es un título. El botón se sustituye por `span.sf-accordion-trigger` con el atributo `data-sf-accordion-static` y la raíz recibe `sf-accordion--static`. Desaparecen la flecha, el efecto de puntero y la parada de `Tab`, pero se conservan la línea bajo el título y la altura de la cabecera correspondiente al tamaño. Si añades una segunda sección, reaparece el botón y la primera sección permanece abierta. Si vuelve a quedar una sola sección, recupera el comportamiento normal. Añade `data-single-section="toggle"` al grupo si la única sección debe seguir siendo plegable, por ejemplo en una lista que se completará más tarde.

:::example {id="components/accordion/single-section" label="Una sección"}
:::

## Estados

Hover y clic en el encabezado muestra el propio.

### Abierto

Sección abierta: en el botón `aria-expanded="true"`, en el panel no hay `hidden`. El script asigna al propio acordeón la clase `active`, gira el símbolo y dibuja un separador entre el encabezado y el panel.

:::example {id="components/accordion/state-open" label="Sección cerrada y sección abierta"}
:::

### Foco

Al presionar las teclas Tab, el anillo de foco cubre el encabezado desde el interior y no se recorta en el punto de contacto con el panel; el panel junto con el encabezado no se resalta. En el ejemplo, el enfoque se muestra mediante la clase `focus-visible`, que CSS lee igual que `:focus-visible`.

:::example {id="components/accordion/state-focus" label="El encabezado del acordeón en foco"}
:::

## Accesibilidad

- El botón dentro del encabezado otorga al grupo rol, nombre accesible y estado `aria-expanded`; el grupo se activa con Enter y espacio.
- La etiqueta de la cabecera describe brevemente el contenido de la sección.
- `role="region"` coloque la etiqueta en la barra cuando haya pocos niveles: cada such barra se convierte en un punto de referencia de la página.
- Cada cabecera ocupa un lugar en el orden de tabulación. Las teclas de flecha no cambian de sección.
- El indicador de expansión se refleja al escribir de derecha a izquierda. Durante la configuración del sistema de reducción del movimiento, el giro del icono no se anima; en el modo de alto contraste, el anillo de foco se dibuja con el color del texto.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-accordion` |
| Partes | `sf-accordion-content`, `sf-accordion-group`, `sf-accordion-heading`, `sf-accordion-lead`, `sf-accordion-summary`, `sf-accordion-title`, `sf-accordion-trigger` |
| Modificadores | `sf-accordion--flush`, `sf-accordion--legacy`, `sf-accordion--outline`, `sf-accordion--plus-minus`, `sf-accordion--single`, `sf-accordion--static` |
| Tamaños | `sf-accordion--size-1`, `sf-accordion--size-1/2`, `sf-accordion--size-1/3`, `sf-accordion--size-2`, `sf-accordion--size-3` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-accordion`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-accordion-background-color` | Fondo de la sección en la variante normal. Las variantes outline y flush no tienen fondo. Se conservan los fondos propios de los estados de puntero y pulsación. | `var(--sf-surface-container)`; depende de la apariencia |
| `--sf-accordion-border-color` | Color de la línea de marco en forma de outline y línea dentro de la sección en forma de flush. | `var(--sf-outline-variant)`; depende de la apariencia |
| `--sf-accordion-border-width` | Grosor de este borde y de la línea, incluido el separador bajo la cabecera de una sección abierta. | `var(--sf-px)`; depende de la apariencia |
| `--sf-accordion-radius` | Redondeo de los ángulos de la sección; la sección en forma de flush mantiene un rectángulo. | `var(--sf-radius--surface)`; depende de la apariencia |
| `--sf-accordion-title-color` | Color del encabezado de la sección en su cabecera. | `var(--sf-on-surface)` |
| `--sf-accordion-content-color` | Color del texto del contenido de la sección. | `var(--sf-on-surface)` |
| `--sf-accordion-icon-color` | Color de la etiqueta (de escudo o de más/menos) y del signo antes del encabezado; propio de la sección no accesible. | `var(--sf-on-surface-icon)` |
| `--sf-accordion-divider-color` | Color de la línea bajo la etiqueta de la sección abierta y bajo la etiqueta de la sección única. | `var(--sf-outline-variant)` |

```css
.sf-accordion {
  --sf-accordion-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-accordion`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-accordion--background-color` | `var(--sf-accordion-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-accordion--border-color` | `var(--sf-accordion-border-color, var(--sf-outline-variant))` | `border`, `border-bottom`, `border-block-end` |
| `--sf-accordion--border-width` | `var(--sf-accordion-border-width, var(--sf-px))` | `--sf-accordion--frame-block`, `border`, `border-bottom`, `border-block-end`, `height` |
| `--sf-accordion--content-padding` | `var(--sf-accordion--trigger-padding-inline)` | `padding`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-accordion--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition` |
| `--sf-accordion--easing` | `var(--sf-ease-move)` | `transition` |
| `--sf-accordion--frame-block` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-accordion.sf-accordion--outline`: `calc(var(--sf-accordion--border-width) * 2)` | `min-height`, `min-block-size`, `padding` |
| `--sf-accordion--icon-size` | `var(--sf-text-height-1)` | `font-size`, `height`, `width` |
| `--sf-accordion--radius` | `var(--sf-accordion-radius, var(--sf-radius--surface))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-accordion--text-height` | `var(--sf-text--height)` | `--sf-accordion--trigger-padding-block`, `line-height` |
| `--sf-accordion--text-size` | `var(--sf-text--size)` | `font-size` |
| `--sf-accordion--trigger-min-block-size` | `var(--sf-ui-3--control-height)` | `min-height`, `min-block-size` |
| `--sf-accordion--trigger-padding-block` | `max(calc(var(--sf-px) * 0), calc((var(--sf-ui-3--control-height) - var(--sf-accordion--text-height)) / 2))` | `padding` |
| `--sf-accordion--trigger-padding-inline` | `var(--sf-space-3)` | `--sf-accordion--content-padding`, `padding` |

## Véase también

- [Separador de contenido](/es/components/content/content-divider/)
