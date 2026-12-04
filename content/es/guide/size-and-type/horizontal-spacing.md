---
title: "Espaciado horizontal"
description: "Seis roles de espaciado horizontal: dentro del control, en una fila, en el texto, desde el borde del campo, entre vecinos y entre grupos. Cada rol utiliza un token de la escala."
---

# Espaciado horizontal

El espaciado horizontal determina la distancia entre un icono y su texto, entre el contenido y el borde de su contenedor, y entre elementos vecinos. Cada caso tiene su regla. Todos los roles utilizan tokens existentes: la densidad y el ancho de pantalla modifican el valor sin cambiar la regla.

Para las medidas verticales, consulta [Valores de tamaño vertical](/es/guide/size-and-type/vertical-sizing/). Para la escala `--sf-space-*`, consulta [Espacio](/es/guide/size-and-type/spacing/).

## Seis roles

Las cifras se expresan en píxeles para escritorio con densidad normal, escritorio con `compact` y teléfono. Los ejemplos utilizan la densidad normal. Para ver los valores móviles, reduce la ventana al ancho de un teléfono.

| Rol | Uso | Token | Normal | Compacto | Teléfono |
|:---|:---|:---|---:|---:|---:|
| **H1** De icono a etiqueta dentro de un control | Botón, etiqueta, pestaña, segmento o botón de enlace | `--sf-ui-S--text-space-x` | 7 · 8 · 10 | 6 · 7 · 8 | 6 · 6 · 8 |
| **H2** De icono a texto en una fila | Lista, menú vertical, opciones seleccionables, campo con icono, notificación, celda de tabla o árbol | `--sf-space-1/2` | 12 | 8 | 8 |
| **H3** De icono a texto dentro de una frase | Migas de pan, enlace con icono o indicación de ayuda | `--sf-space-1/4` | 4 | 4 | 4 |
| **H4** Del borde al contenido de un campo | Campo, desplegable y sus opciones, lista, menú o índice | Depende del tamaño (consulta [H4](#h4-desde-el-borde-de-campos-listas-y-menús)) | 12 · 16 · 20 | 12 · 12 · 16 | 12 · 12 · 16 |
| **H5** Entre elementos vecinos | Botones de un grupo · etiquetas o insignias · pestañas | `--sf-space-1/3` · `--sf-space-1/4` · 0 | 8 · 4 · 0 | 4 · 4 · 0 | 8 · 4 · 0 |
| **H6** Entre grupos y en el interior de una superficie | Grupos, campo junto a botón, notificación y celda · tarjeta y ventana | `--sf-space-1` · `--sf-space-2` | 16 · 20 | 12 · 16 | 12 · 16 |

En H1 y H4, las cifras separadas por puntos corresponden a los tamaños `1/2`, `1` y `2`. En H5 y H6 siguen el orden de los elementos enumerados. Distingue entre un **control**, un objeto compacto que se pulsa como unidad, y una **fila**, una franja de contenido en un contenedor. El control usa un espaciado más estrecho: el icono de un botón está más cerca de su etiqueta que el de una fila de su texto.

Cada componente obtiene el token del rol mediante su propia variable. Las utilidades de disposición (`gap-2`, `p-2`) sirven a la página para colocar los componentes.

## H1. Dentro de un control

En un botón, la separación entre el icono y el texto es `--sf-ui-S--text-space-x` en el nivel del propio botón. La misma regla se aplica a etiquetas, pestañas, segmentos y botones de enlace. Si hay icono, el contenido empieza en `--sf-ui-S--space-x`. Si no lo hay, se añade el espaciado de la etiqueta a `--sf-ui-S--space-x` para conservar la posición prevista del texto.

:::example {id="guide/horizontal-spacing/controls" label="Botón y etiqueta en tres tamaños"}
:::

## H2 y H3. Iconos en filas y en texto

En una fila, separa el icono y el texto con `--sf-space-1/2`: 12 px en densidad normal y 8 px en densidad compacta o teléfono. Se aplica a una lista, un menú, una opción, un campo con icono, una notificación, una celda de tabla o una fila de árbol. Si construyes la fila en la página, utiliza `gap-1/2`.

Dentro de un texto continuo, coloca el icono junto a la palabra con `--sf-space-1/4` (4 px). Se utiliza en migas de pan, enlaces con icono e indicaciones de ayuda.

:::example {id="guide/horizontal-spacing/rows" label="Filas, notificación y migas de pan"}
:::

Reglas de alineación:

- **El campo y su lista comparten un eje.** El icono de una opción queda bajo el icono del campo y el texto bajo el valor del campo.
- **Reserva la posición del icono.** Si alguna fila de la lista tiene icono, deja ese espacio vacío en las que no lo tengan para alinear todo el texto.
- **Alinea el encabezado de grupo con los iconos de las filas** o con el texto en una lista sin iconos.

:::example {id="guide/horizontal-spacing/row-gap" label="Separación entre elementos"}
:::

## H4. Desde el borde de campos, listas y menús

La distancia desde el borde hasta el primer icono o texto depende del tamaño y se mantiene haya o no icono. El grosor del borde cuenta dentro de esa distancia.

| Tamaño | Token | Normal | Compacto | Teléfono |
|:---|:---|---:|---:|---:|
| `1/2` | `--sf-space-1/2` en densidad normal y `--sf-space-1` en densidad compacta o teléfono | 12 | 12 | 12 |
| `1` | `--sf-space-1` | 16 | 12 | 12 |
| `2` | `--sf-space-2` | 20 | 16 | 16 |

- **Esquinas redondeadas.** A un campo redondeado se le añade la mitad del exceso del radio sobre 4: `relleno = valor de la regla + (radio − 4) / 2`. El radio de un campo de una línea no supera la mitad de su altura. Un campo multilínea utiliza el mismo radio que uno de una línea. Una etiqueta dentro del campo utiliza un radio 4 px menor. Los iconos conservan el espaciado de la regla.
- **Paneles.** En un desplegable, menú contextual o menú vertical, la fila tiene su propio fondo, separado del borde del panel por `--sf-space-1/4` (4 px). Su contenido añade el resto de la distancia para alcanzar el valor previsto desde el borde del panel.
- **Listas anidadas.** Una lista, menú o índice dentro de un borde sigue el modelo del panel: 4 px hasta el fondo de la fila y el resto dentro.

Algunos campos y listas de Framework todavía no aplican esta regla (consulta [Implementaciones pendientes](#implementaciones-pendientes)). Por ese motivo se omite aquí el ejemplo interactivo.

## H5 y H6. Vecinos y grupos

- Botones del mismo grupo: `--sf-space-1/3`, 8 px en densidad normal y 4 px en compacta. En el marcado, `gap-1/3`.
- Etiquetas e insignias contiguas: `--sf-space-1/4` (4 px), o `gap-1/4`.
- Entre dos grupos o entre un campo y un botón: `--sf-space-1`, 16 px en densidad normal y 12 px en compacta o teléfono. En el marcado, `gap-1`.
- Relleno de superficie: `--sf-space-1` en notificaciones y celdas de tabla. En tarjetas y ventanas, `--sf-space-2` (20 px, o 16 px en densidad compacta y teléfono).

:::example {id="guide/horizontal-spacing/neighbours" label="Grupos de botones y etiquetas"}
:::

Las **pestañas** son contiguas para que cualquier toque en la fila corresponda a una de ellas. Su relleno horizontal coincide con el de un botón del mismo tamaño (14 · 16 · 20, o 12 · 14 · 18 en teléfono). El texto no añade relleno propio. La línea de selección de 2 px se sitúa justo bajo las letras. La primera pestaña carece de relleno inicial y la última de relleno final: el primer texto se alinea con el encabezado superior. En densidad compacta, el relleno baja un nivel, igual que en los botones.

## Un nivel por fila

En una fila, la etiqueta, el valor y su acción (copiar, botón de icono o enlace de icono) utilizan **el mismo nivel**:

- Texto `1/2` con botón `size="1/2"` (altura 32, icono 20).
- Texto `1` con botón `size="1"` (altura 40, icono 24).

Si la etiqueta está en la misma fila que el valor, debe tener el mismo tamaño. Puede ser más pequeña cuando aparece encima, como en un campo. Un botón dentro de un grupo o campo adopta el tamaño del grupo o del campo. En una región `compact`, tanto el texto como el botón de la fila bajan un nivel juntos.

:::example {id="guide/horizontal-spacing/one-row" label="Elementos de una misma fila"}
:::

## Región de desplazamiento en un panel

La región de desplazamiento mantiene `I = --sf-space-1/4` (4 px) en todos los lados del fondo de las filas. Una barra que ocupa espacio comprende margen, tirador y margen: `I + --sf-scroll-thumb-width + I` (14 px, `--sf-scroll-bg-width`). Si no hay nada que desplazar, a la derecha solo queda `I`, sin una franja vacía adicional.

```text
Sin barra: borde | 4 | fondo de la fila | 4 | borde
Con barra: borde | 4 | fondo de la fila | 4 | tirador de 6 | 4 | borde
```

La distancia a la barra de desplazamiento coincide con la distancia al borde izquierdo.

## Niveles anidados

Cada nivel se desplaza una columna de la fila. La primera columna del hijo (flecha, casilla o icono) queda bajo la segunda del padre. El incremento es la suma del ancho de la columna y el espaciado H2. Las hojas conservan el hueco de la flecha. En una lista de solo texto, usa el relleno H4 como sangría: 16 · 12 · 12 para menús y 12 para índices. La regla es la misma en un teléfono. A partir del quinto nivel conviene abrir otro panel. Consulta [Árbol](/es/smart/navigation/tree/), [Menú](/es/smart/navigation/menu/) e [Índice](/es/smart/navigation/contents/).

## Implementaciones pendientes

El estándar se adoptó antes de completar los ajustes de los componentes. Mientras un componente figure en esta tabla, toma el espaciado de la columna del estándar como referencia.

| Componente | Comportamiento actual | Estándar |
|:---|:---|:---|
| [Lista](/es/smart/content/list/) `sf-list` | Del icono al texto: 28 px en densidad normal, 23 en compacta y 22 en teléfono, independientemente del tamaño. En una lista con borde, el icono queda a 25 px del borde. El encabezado del grupo no se alinea con iconos ni texto | H2: 12 · 8 · 8. H4 con fondo a 4 px. Encabezado sobre los iconos |
| [Menú](/es/smart/navigation/menu/) `sf-menu`, vertical | Del icono al texto: 8 px o 4 en densidad compacta | H2: 12 · 8 · 8 |
| [Lista desplegable](/es/smart/navigation/dropdown/) `sf-dropdown` | El valor está a 25 px del borde y las opciones a 16, por lo que quedan desalineados. Las opciones tienen 16 px en todos los tamaños | H4: 12 · 16 · 20 tanto para el campo como para las opciones |
| [Campos de entrada](/es/smart/forms/inputs/) `sf-input` | Valor a 22 · 25 · 31 px del borde, con el borde fuera de esa medida. Del icono al valor: 8 px | H4: 12 · 16 · 20. H2: 12 |
| [Pestañas](/es/smart/navigation/tabs/) `sf-tabs`, con línea | Separación de 20 · 24 · 32 px, relleno de pestaña 0 y relleno propio en la etiqueta | Pestañas contiguas, relleno como el botón y línea bajo las letras |
| [Control segmentado](/es/smart/actions/segmented/), pista | Segmento de 32 px de alto con relleno del nivel 1: el texto queda a 28 px del borde de la pista | Segmentos un nivel más compactos en la pista |
| [Índice](/es/smart/navigation/contents/) `sf-contents`, tamaño `1/2` | Texto a 8 px del borde en teléfono. Sangría de 8 px en teléfono y densidad compacta | H4: 12 en todos los casos |
| [Árbol](/es/smart/navigation/tree/) `sf-tree` | El incremento `--sf-space-3` es independiente de la columna. En teléfono, la flecha del hijo se superpone a la del padre. Faltan los tamaños `1/2` y `2` | Incremento = columna + H2. Tamaños según la escala |
| Menú con niveles | La alineación de texto bajo texto solo se aplica al segundo nivel | En todos los niveles |
| Desplazamiento de menú contextual y panel desplegable | Tirador de 4 px y barra de 12 px | Tirador `--sf-scroll-thumb-width` (6 px), barra de 14 px |

Los ejemplos de documentación también se están adaptando. Algunos todavía utilizan `gap-2` (20 px) entre botones y etiquetas.

## Véase también

- [Espacio](/es/guide/size-and-type/spacing/) describe `--sf-space-*` y la separación entre bloques.
- [Valores de espaciado](/es/guide/size-and-type/spacing-scale/) enumera los niveles en pantallas estrechas y anchas.
- [Una escala de tamaños](/es/guide/size-and-type/size-ladder/) describe `--sf-ui-S--space-x` y `--sf-ui-S--text-space-x` por nivel.
- [Densidad](/es/guide/size-and-type/density/) explica cómo `compact` reduce los componentes un nivel.
- [Geometría: estándar y verificación](/es/guide/size-and-type/geometry/) describe cómo se mide y verifica el espaciado.
