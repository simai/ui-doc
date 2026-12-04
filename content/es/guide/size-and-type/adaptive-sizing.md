---
title: "Tamaños adaptables"
description: "Un tamaño adaptable tiene dos valores: uno para móvil y otro para escritorio."
---

# Tamaños adaptables

Un tamaño adaptable tiene un valor para móvil y otro para escritorio. La variable cambia automáticamente, de modo que los componentes pueden utilizarla sin crear sus propias consultas de medios.

## Dos modos

Framework tiene dos modos de pantalla: **móvil** y **escritorio**. El límite es un ancho de ventana de `60rem`, el mismo que utiliza el prefijo `lg` (consulta [Puntos de interrupción por ancho de pantalla](/es/guide/utilities/conditions/#ancho-de-pantalla-y-puntos-de-interrupción)). Hay un único cambio de modo, sin valores intermedios.

Cada nivel adaptable contiene un valor móvil y otro de escritorio. El componente utiliza la variable correspondiente a la función de esa medida. La propia variable se encarga del cambio:

```css
.project-control {
    min-block-size: var(--sf-ui-1--control-height);
}
```

Al pasar de un modo al otro, cambia el valor del token y se mantiene la regla del componente.

- Evita crear reglas `@media` de tamaño específicas de un componente. En el límite entre modos podrían desalinearlo con sus vecinos.

## Qué cambia

| Familia | Nivel | Móvil | Escritorio |
|:---|:---|---:|---:|
| Tamaño de letra | `--sf-text--size-1` | 14 px | 16 px |
| Altura de línea | `--sf-text--height-1` | 20 px | 24 px |
| Espaciado | `--sf-space-1` | 12 px | 16 px |
| Espaciado | `--sf-space-4` | 24 px | 32 px |
| Altura del control | `--sf-ui-1--control-height` | 36 px | 40 px |
| Radio | `--sf-radius-3` | 16 px | 24 px |

Los niveles pequeños suelen coincidir en ambos modos (`--sf-space-1/4` = 4 px, `--sf-text--size-1/3` = 12 px). La diferencia aumenta en los niveles superiores. En un teléfono conviene reducir el tamaño del título, pero la etiqueta de un control ya está cerca del mínimo legible.

Consulta los pares completos en [Valores de tamaño vertical](/es/guide/size-and-type/vertical-sizing/) y los niveles de separación en [Valores de espaciado](/es/guide/size-and-type/spacing-scale/).

## Contrato de tamaños verticales

Los valores de texto, espaciado y altura de los controles proceden del contrato legible por máquina `simai.vertical-sizing` (`src/core/contracts/adaptive-sizing.v1.json` en el código fuente de Framework). La compilación genera las variables y `npm run adaptive-sizing:check` comprueba que coincidan con el contrato.

- Para modificar un valor, edita el contrato y regenera los archivos.

El contrato abarca:

- La regla de tamaño de letra raíz (la unidad `rem` del navegador se mantiene en ambos modos).
- El límite entre modos.
- El tamaño de letra y la altura de línea.
- La altura de los controles y su relleno vertical.
- El espaciado vertical y el ritmo.

Las siguientes medidas **quedan fuera** del contrato y pueden variar entre componentes:

- La sangría de un nivel de menú anidado.
- El relleno horizontal.
- El ancho del contenedor y los márgenes de la página.

Estas medidas también proceden de las escalas. Cuando varias deben coincidir, como las de un campo y su lista, se aplica el [estándar de geometría](/es/guide/size-and-type/geometry/#geometría-estándar-y-verificación).

## Dos escalas para los iconos

La escala depende del lugar que ocupa el icono:

- Un **icono independiente** utiliza la escala fija `--sf-icon-size-*`. Su tamaño se mantiene al cambiar de modo.
- Un **icono dentro de un control** adopta la altura de línea del control (consulta [Las partes del componente siguen su nivel](/es/guide/size-and-type/size-ladder/#las-partes-del-componente-siguen-su-nivel)). En pantallas estrechas se reduce junto con el texto. Consulta la regla y el ejemplo en [Tamaños de iconos](/es/guide/colour/design-tokens/#tamaños-de-icono).

La escala fija de iconos coincide con los tamaños de letra de escritorio (`--sf-icon-size-1` y `--sf-text--size-1` equivalen a 16 px). Dentro de un control, el icono tiene la altura de línea y supera al icono independiente del mismo nivel. En un control de tamaño `1` mide 24 px en una pantalla ancha.

## Véase también

- [Una escala de tamaños](/es/guide/size-and-type/size-ladder/) describe la altura de los controles por nivel.
- [Geometría: estándar y verificación](/es/guide/size-and-type/geometry/#geometría-estándar-y-verificación) detalla las reglas de geometría.
- [Puntos de interrupción por ancho de pantalla](/es/guide/utilities/conditions/#ancho-de-pantalla-y-puntos-de-interrupción) explica los prefijos de ancho.
- [Valores de tamaño vertical](/es/guide/size-and-type/vertical-sizing/) enumera los pares de valores móvil y escritorio para todos los niveles.
