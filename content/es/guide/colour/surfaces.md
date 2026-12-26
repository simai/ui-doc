---
title: "Fondos"
description: "Cómo elegir el fondo de una página, región, tarjeta, elemento emergente o ayuda, aplicar capas translúcidas e indicar la selección."
---

# Fondos

En el framework, el fondo depende de la ubicación del elemento: página, región adyacente, tarjeta o ventana emergente. Cada ubicación tiene un rol que se adapta al tema y a la paleta. El fondo de un control, el resaltado bajo el puntero, el estado deshabilitado y el oscurecimiento de una ventana se superponen con transparencia para funcionar en todas esas superficies.

Utiliza dos reglas:

- **Para la superficie, un fondo sólido** de uno de los cinco roles.
- **Sobre la superficie, una capa translúcida** con un nivel de la [escala de transparencia](/es/guide/colour/transparency/).

Los componentes del framework toman sus fondos de estos roles. Aplica la misma regla en un componente del proyecto. La ubicación determina el fondo, el texto y la sombra.

## Cinco superficies

| Posición | Función | Utilidad | Destino | Sombra |
|:---|:---|:---|:---|:---|
| Página | `--sf-surface-page` | `bg-surface-page` | Contenido principal, área de trabajo o columna del panel lateral | No |
| Región | `--sf-surface-area` | `bg-surface-area` | Columna lateral, lista junto al área de trabajo, barra de navegación lateral o pie de página | Ninguna. Una línea delimita el borde |
| Tarjeta | `--sf-surface-card` | `bg-surface-card` | Tarjeta, mosaico o panel en el flujo de la página | Ninguna. Una línea delimita el borde. Al pasar el puntero, `--sf-shadow-raised` |
| Flotante | `--sf-surface-popup` | `bg-surface-popup` | Menú, lista desplegable, popover, calendario, notificación, ventana o panel superpuesto | `--sf-shadow-overlay`. En una ventana, `--sf-shadow-modal` |
| Inversa | `--sf-surface-inverse` | `bg-surface-inverse` | Ayuda breve o contenedor oscuro en una página clara | No |

Para el texto, utiliza `--sf-on-surface`. Para texto secundario, `--sf-on-surface-variant`. En una superficie inversa, `--sf-on-surface-inverse`.

Hay dos variantes más específicas. La **superficie elevada** `--sf-surface-raised` se utiliza en una tarjeta bajo el puntero, el indicador del segmento seleccionado o un tirador de rango. La **superficie emergente anidada** `--sf-surface-popup-nested` corresponde, por ejemplo, a un submenú. En el tema oscuro, cada nivel superior es más claro. En el tema claro comparten el blanco de la página y se distinguen por la sombra y el borde.

El ejemplo muestra las cinco superficies en ambos temas: una región con la lista de secciones, una página con una tarjeta, un menú y una ayuda.

:::example {id="guide/colour/surfaces-places" label="Cinco superficies"}
:::

En el tema claro, la página, la tarjeta y el elemento emergente comparten el blanco. Los diferencian el borde `--sf-outline-variant` y la sombra. En el tema oscuro, las sombras apenas se ven. El fondo se aclara al aumentar la elevación. Por eso cada elemento por encima de la página necesita **el fondo y la sombra de su nivel**. Consulta [Superficie y sombra](/es/guide/colour/elevation/).

### Qué evitar

- Evita asignar directamente un nivel de paleta (`--sf-surface-2` … `--sf-surface-5`, `--sf-neutral-95`). Un nivel no indica la ubicación y puede resultar incorrecto en otro tema.
- Si anidas una tarjeta, conserva solo el borde `--sf-outline-variant` en la interior, sin añadir otro fondo.
- Una ayuda breve utiliza la superficie inversa. Si contiene botones o enlaces, utiliza un popover.

## Capas translúcidas sobre la superficie

Como el fondo se ve a través de la capa, el mismo rol funciona en una página, una tarjeta o un menú emergente.

| Capa | Niveles | Roles | Descripción |
|:---|:---|:---|:---|
| Fondo del control | 16 / 20 / 24 | `--sf-surface-container`, `-hover`, `-active` | Campo relleno, botón tonal sin énfasis o etiqueta |
| Capa de estado | 4 / 8 / 12 | `--sf-surface-state-hover`, `-select`, `-active` | Puntero encima, elemento marcado en un grupo o pulsación de un elemento sin relleno, como una fila de menú o tabla |
| Deshabilitado | 12, texto 80 / 48 | `--sf-surface-disabled`, `--sf-on-surface-disabled` | Relleno y texto del control deshabilitado |
| Oscurecimiento | 64 | `--sf-scrim-color` | Página bajo una ventana o un panel superpuesto |
| Cristal sobre imágenes | 48 / 64 / 80 | `--sf-surface-media`, `-hover`, `-active` y la clase `sf-surface-media` | Texto y botones sobre fotografías y vídeos |

El fondo del control y la capa de estado pueden superponerse. Por ejemplo, un elemento de menú con fondo añade la capa de puntero por encima. Para el texto secundario sobre el fondo o bajo una capa, utiliza `--sf-on-surface-container-variant`. En una tarjeta oscura bajo una capa, el `--sf-on-surface-variant` normal baja de 4,5 : 1. Consulta [Contraste](/es/guide/colour/contrast/).

:::example {id="guide/colour/surfaces-layers" label="Tres superficies"}
:::

Los niveles son iguales en todas las superficies y en ambos temas. Solo cambia el tono base: gris en el tema claro y casi blanco en el oscuro. Así se consigue una intensidad similar en la página, la tarjeta y el menú.

### Oscurecimiento y cristal

Una ventana o un panel modal impiden interactuar con la página mientras están abiertos. El **oscurecimiento** `--sf-scrim-color` cubre el fondo con negro 64 en ambos temas. La utilidad correspondiente es `bg-scrim`. La ventana usa la superficie emergente y `--sf-shadow-modal` sobre esa capa.

Para texto o botones sobre una fotografía, utiliza el efecto de **cristal**. La clase `sf-surface-media` aplica negro 48 con desenfoque, texto blanco y sus propias capas de estado. Puesto que la fotografía no cambia con el tema, el cristal tampoco.

:::example {id="guide/colour/surfaces-scrim-glass" label="Oscurecimiento y cristal"}
:::

La misma capa de oscurecimiento sirve para una ventana, un panel lateral, el menú de cabecera del teléfono o una ventana de búsqueda. El velo ligero `--sf-surface-veil` (8 %) no bloquea la página y no se coloca bajo una ventana.

## Elementos seleccionados y actuales

Para la selección o la ubicación actual, aplica **`--sf-primary-container`** con texto `--sf-on-primary-container`. El mismo par identifica la sección actual de una lista, un elemento de menú seleccionado, una pestaña en forma de píldora, un chip seleccionado o el día elegido en un calendario. El rol sigue el color del tema y se distingue sobre una página, una región, una tarjeta o un elemento emergente, como en el primer ejemplo.

`--sf-surface-state-select` (8 %) es más tenue. Se reserva para elementos que el usuario ha marcado, como una fila con casilla o un elemento arrastrable. En el tema oscuro hay menos diferencia entre selección y puntero que en el claro. Añade otro indicador al elemento actual de navegación, como texto en negrita, una barra o una marca.

## Estados y colores

Los siete roles de color, `primary`, `secondary`, `tertiary`, `info`, `success`, `warning` y `error`, siguen la misma estructura:

| Intensidad | Fondo | Texto | Borde | Estados |
|:---|:---|:---|:---|:---|
| Suave | `--sf-{rol}-container` (más `-hover` y `-active`) | `--sf-on-{rol}-container` | `--sf-{rol}-outline` | `--sf-{rol}-state-hover`, `-select`, `-active` |
| Intensa | `--sf-{rol}` (más `-hover` y `-active`) | `--sf-on-{rol}` | — | — |

Un fondo de color suave también define una superficie. Sus controles utilizan el borde `--sf-{rol}-outline`, el texto `--sf-on-{rol}-container` y la capa de puntero `--sf-{rol}-state-hover`. Un borde gris neutro pierde contraste sobre un fondo de color. El borde del rol lo conserva.

:::example {id="guide/colour/surfaces-colour" label="Estados y colores"}
:::

## Color de los recortes

Algunas partes simulan un recorte reproduciendo el fondo que se ve detrás. Es el caso del anillo alrededor de un distintivo o un punto de conexión, la separación entre avatares, el hueco del tirador de un interruptor y el fondo del marco de una tabla. Todas leen **`--sf-surface-place`**, que representa la superficie actual y tiene la página como valor inicial. Las utilidades `bg-surface-page`, `bg-surface-area`, `bg-surface-card`, `bg-surface-popup`, `bg-surface-popup-nested`, `bg-{rol}` y `bg-{rol}-container` declaran la superficie, igual que los componentes emergentes del framework.

El ejemplo superpone tres círculos, cada uno con un borde `3px solid var(--sf-surface-place)`. El borde coincide con cualquier fondo y parece un recorte.

:::example {id="guide/colour/surfaces-place-cutout" label="El recorte reproduce el fondo de la superficie"}
:::

Si un componente del proyecto establece el fondo sin una utilidad, declara también su superficie:

```css
.project-panel {
  background-color: var(--sf-surface-card);
  --sf-surface-place: var(--sf-surface-card);
}
```

## Fondos de los componentes

Los componentes aplican la misma regla que una página: la superficie tiene un fondo sólido y las capas que se superponen son translúcidas. Un campo, una etiqueta o un botón se adaptan así a la página, una región lateral, una tarjeta o una ventana emergente sin ajustes.

| Dato | Fondo | Motivo |
|:---|:---|:---|
| Campo con borde, botón de una lista de selección o campo multilínea | Sin fondo | El marco delimita la forma y el fondo procede de la superficie donde se sitúa |
| Campo relleno | Fondo `--sf-surface-container` y, al pasar el puntero, `--sf-surface-container-hover` | Es translúcido y se adapta a cualquier superficie |
| Pista de un control segmentado, barra de progreso o esqueleto de carga | Fondo del control | Igual que el anterior |
| Indicador del segmento seleccionado | En el tema claro, superficie elevada con sombra. En el oscuro, `--sf-surface-container-active` sobre la pista | El indicador siempre es más claro que la pista |
| Etiqueta, botón tonal o distintivo | Fondo del control. Para un estado semántico, fondo suave del estado | — |
| Pestaña seleccionada con forma de píldora, botón pulsado o elemento seleccionado de una lista | `--sf-primary-container` | Un rol común para la selección |
| Elemento actual del menú de navegación | Mayor intensidad: `--sf-primary-container-active` y etiqueta en negrita | Se distingue tanto del panel como del elemento bajo el puntero |
| Fila de menú o lista bajo el puntero | Capa `--sf-surface-state-select` | Visible sobre cualquier superficie y más tenue que la selección |
| Fila de tabla: bandas y puntero | Capa `--sf-surface-state-hover`. Si la fila se marca con una casilla, `--sf-surface-state-select` | — |
| Caja de una casilla, un interruptor o un botón de opción | Color de la superficie `--sf-surface-place` | El recorte coincide con el fondo |
| Código, acordeón, mensaje neutro o recuadro dentro de una tarjeta | Fondo del control | Un rol común para el contenedor interior |
| Tarjeta | Fondo de tarjeta. Dentro de otra tarjeta o una ventana, solo el borde `--sf-outline-variant`, sin fondo | Por encima de una tarjeta no se acumulan fondos |
| Lista desplegada, menú, popover, notificación o ventana | Superficie emergente `--sf-surface-popup` | — |
| Lista o menú abierto desde una ventana u otro menú | Superficie emergente anidada `--sf-surface-popup-nested` | En el tema oscuro es más clara que la superficie padre |
| Ayuda breve | Superficie inversa `--sf-surface-inverse` | — |
| Deshabilitado | `--sf-surface-disabled` | — |

### Recuadros dentro de una tarjeta

Un resumen de totales, un grupo de campos relacionados o un bloque de condiciones pueden ocupar un recuadro dentro de una tarjeta. Utiliza `--sf-surface-container` y el radio `--sf-radius--ui`. El fondo neutro al 8 % queda un nivel más oscuro que la superficie en ambos temas. Utiliza campos con borde. Un campo relleno apenas se distingue en este fondo. Evita un color de región sólido: desaparece dentro de una región lateral y en una tarjeta oscura crea una impresión de hueco.

### Sobre una superficie de color

Los fondos suaves, como `bg-primary-container`, adaptan los fondos de controles y las capas de estado al tono de la superficie. Un campo relleno, una etiqueta o una pista segmentada comparten el tono con mayor intensidad. Los fondos intensos, como `bg-primary` en una cabecera, adaptan los roles neutros y el énfasis. Un botón relleno, una casilla marcada o un interruptor activado toman el color del texto de la superficie. Por ejemplo, el botón queda blanco sobre una cabecera azul. Las superficies sólidas anidadas (tarjetas, menús y notificaciones) recuperan el color de texto normal del tema.

### Densidad

La densidad compacta cambia los tamaños. Los fondos y colores de los componentes se conservan en las versiones normal y compacta.

## Cómo elegir el fondo

1. **Contenido principal:** página `--sf-surface-page`.
2. **Columna junto al contenido principal**, como una lista, navegación o barra lateral: región `--sf-surface-area`, separada de la página por una línea `--sf-outline-variant`.
3. **Bloque independiente en el flujo de la página:** tarjeta `--sf-surface-card` con borde `--sf-outline-variant`. Solo una tarjeta con enlace bajo el puntero muestra sombra.
4. **Elemento temporal superpuesto a la página:** superficie emergente `--sf-surface-popup` con sombra `--sf-shadow-overlay`. Si bloquea la página, como un diálogo o un panel modal, utiliza `--sf-shadow-modal` y `--sf-scrim-color`.
5. **Ayuda breve:** superficie inversa `--sf-surface-inverse`.
6. **Control o reacción al puntero:** capa translúcida de fondo, estado o deshabilitación.
7. **Elemento seleccionado o actual:** `--sf-primary-container`.
8. **Mensaje de estado:** fondo suave del rol `--sf-{rol}-container`. Los controles que contiene utilizan el color del rol.

Si ninguna categoría encaja, plantea al framework la necesidad de otra superficie antes de añadir un tono propio.

## Nombres

Los nombres de fondo siguen la secuencia **rol, variante, estado**. Cada palabra describe la función:

| Parte | Ejemplos |
|:---|:---|
| Rol de la superficie | `--sf-surface-page`, `--sf-surface-card`, `--sf-surface-popup` |
| Variante | `--sf-surface-popup-nested`, `--sf-on-surface-card-variant`, `--sf-primary-container-strong` |
| Estado | `--sf-surface-state-hover`, `--sf-surface-container-active`, `--sf-surface-disabled` |
| Borde en el tono del rol | `--sf-primary-outline`, `--sf-error-outline` |

Los nombres antiguos, incluidos los niveles (`surface-0` y clases de elevación), los sufijos `-transparent-*`, `outline-{rol}` y `disable`, funcionan como alias hasta el 2027-01-01. Sustituye `elevation-N` por un par de clases del nivel. Consulta [Cómo actualizar el proyecto](/es/guide/connection/updating/#nuevos-nombres-de-sombras). [Nombres anteriores de las variables](/es/guide/connection/updating/#nombres-anteriores-de-variables) recoge las equivalencias del historial de cambios.

## Véase también

- [Superficie y sombra](/es/guide/colour/elevation/) describe la sombra de cada nivel y el oscurecimiento.
- [Transparencia](/es/guide/colour/transparency/) explica los niveles y las tres familias.
- [Roles de color](/es/guide/colour/colour-roles/) describe la función de cada rol.
- [Contraste](/es/guide/colour/contrast/) indica los umbrales y las mediciones del texto secundario.
- [Color de fondo](/es/utilities/background/background-color/) documenta las utilidades `bg-*`.
