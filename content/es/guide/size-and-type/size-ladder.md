---
title: "Una escala de tamaños"
description: "Todos los componentes comparten los niveles de tamaño de 1/3 a 3."
---

# Una escala de tamaños

La escala común de `1/3` a `3` define la altura y las dimensiones internas de los componentes. Un botón, un campo, una etiqueta y una fila de lista del mismo nivel se alinean sin ajustes adicionales.

**Los campos de formulario admiten tres niveles: `1/2`, `1` y `2`.** Si indicas `1/3`, el campo se muestra como `1/2`. Si indicas `3`, se muestra como `2`. El componente avisa en la consola. Para colocar un botón junto al campo, elige el mismo nivel entre esos tres (consulta [Tres tamaños para los campos de formulario](#tres-tamaños-para-los-campos-de-formulario)).

## Regla

El tamaño de un componente es un **nivel de la escala compartida**: `1/3`, `1/2`, `1`, `2` o `3`. En botones, campos, desplegables, etiquetas y filas de listas, `size` selecciona la misma altura de línea para un mismo nivel. En los campos se aplican los niveles `1/2`, `1` y `2`. Así, un campo y un botón de tamaño `1` se alinean sin ajustes. Una fila de lista de tamaño `1` mide lo mismo que un control de ese tamaño.

- Utiliza la escala común también para los componentes propios.

## Cómo se calcula la altura

La altura del control es la suma de la altura de línea y dos veces el relleno vertical:

```text
altura del control = altura de línea + 2 × relleno vertical
```

El borde queda **incluido** en esa altura. Para un nivel `S`, el control utiliza la altura de línea del texto del mismo nivel. Por ejemplo, un botón de tamaño `1` tiene la misma altura de línea que el texto de nivel `1`.

| Nivel | Altura de línea (móvil / escritorio) | Altura del control (móvil / escritorio) | Token |
|:---|---:|---:|:---|
| `1/3` | 16 / 16 | 24 / 28 | `--sf-ui-1/3--control-height` |
| `1/2` | 16 / 20 | 28 / 32 | `--sf-ui-1/2--control-height` |
| `1` | 20 / 24 | 36 / 40 | `--sf-ui-1--control-height` |
| `2` | 24 / 28 | 44 / 48 | `--sf-ui-2--control-height` |
| `3` | 24 / 36 | 52 / 56 | `--sf-ui-3--control-height` |

Los valores corresponden a la densidad normal (consulta [Altura: `height`](#altura-height)). El contrato admite una diferencia máxima de 0.5 píxeles CSS entre controles del mismo nivel y densidad. Las comprobaciones en navegador aplican tolerancia cero (consulta [Geometría: estándar y verificación](/es/guide/size-and-type/geometry/#geometría-estándar-y-verificación)).

## Altura: `height`

El tamaño define las dimensiones del contenido. La altura determina cuánto espacio vertical lo rodea y admite cuatro valores independientes:

| `height` | Altura del control de nivel `1` en escritorio |
|:---|---:|
| `low` | 32 px |
| `default` (predeterminado) | 40 px |
| `high` | 48 px |
| `highest` | 56 px |

La opción de altura cambia el relleno vertical y, por tanto, la altura total. El texto y los iconos conservan el tamaño seleccionado con `size`.

- **Con el mismo tamaño y la misma opción de altura, los controles miden lo mismo** y pueden alinearse en una fila.
- Utiliza un nivel de tamaño superior para ampliar el contenido. `highest` solo modifica la altura.

`height` se aplica a un control. Para compactar una región o la aplicación entera, utiliza `data-sf-density="compact"`. Todos los componentes de esa región bajarán un nivel (consulta [Densidad](/es/guide/size-and-type/density/)).

El botón Smart admite el atributo `height` (consulta [Altura del botón](/es/smart/actions/buttons/#altura)). El botón basado en clases utiliza `sf-button--height-low`, `sf-button--height-high` y `sf-button--height-highest` (consulta [Botones](/es/components/actions/buttons/#altura)).

## Las partes del componente siguen su nivel

La escala fija tanto la altura como las dimensiones de cada parte. Para un nivel `S`:

| Parte | Tamaño |
|:---|:---|
| Altura de línea `L` | `--sf-text--height-S` |
| Altura del control `H` | `--sf-ui-S--control-height` |
| Icono, avatar, punto de color, casilla, flecha o marca de verificación | `L` |
| Bandera (imagen rectangular) | `3/4 · L`, tamaño óptico del glifo de un icono |
| Separación entre imagen y etiqueta | `--sf-ui-S--text-space-x` |
| Relleno horizontal | `--sf-ui-S--space-x` |

En escritorio, el nivel `1` utiliza una línea de 24 px e imágenes de 24 px dentro de un control de 40 px.

- **Conserva el tamaño de las partes.** Si la imagen del nivel elegido no cabe, corrige el relleno. Reducir la imagen puede hacer que un mismo icono mida 2 px menos que en el componente vecino.

## Tres tamaños para los campos de formulario

Los campos de entrada, áreas de texto, listas desplegables, selectores de cantidad, códigos de verificación, teléfonos con código de país, cargas de archivos y selectores de fecha admiten los niveles `1/2` (32 px), `1` (40 px) y `2` (48 px) en escritorio. En `1/3` no caben las etiquetas, los avatares y el botón de borrado. El área de interacción sería inferior a 24 px.

Al recibir `1/3`, un campo se muestra como `1/2`. Al recibir `3`, se muestra como `2`. El componente emite una advertencia en la consola una sola vez. Los botones, botones de icono, etiquetas, insignias y filas de lista utilizan la escala completa porque también se emplean fuera de los campos.

## Véase también

- [Relleno de controles y ejes compartidos](/es/guide/size-and-type/spacing/#relleno-de-controles-y-ejes-compartidos) explica cómo se alinean los controles.
- [Geometría: estándar y verificación](/es/guide/size-and-type/geometry/#geometría-estándar-y-verificación) describe el estándar y las medidas.
- [Qué elementos no son opciones](/es/guide/components/settings/#otras-propiedades) explica las clases de densidad.
- [Una escala de tamaños para todos los componentes](/es/guide/components/settings/#una-escala-de-tamaños-para-todos-los-componentes) explica el uso de la escala en los componentes.
- [Valores de tamaño vertical](/es/guide/size-and-type/vertical-sizing/) enumera las alturas de línea y control por nivel y densidad.
- [Densidad](/es/guide/size-and-type/density/) describe las regiones compactas con `data-sf-density`.
