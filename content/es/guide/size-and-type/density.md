---
title: "Densidad"
description: "La densidad compacta reduce en un nivel la altura, el espaciado, los iconos y el texto de todos los componentes de una región."
---

# Densidad

La densidad determina cuánto contenido cabe en la pantalla. En paneles de administración y herramientas de trabajo conviene mostrar más filas de tablas, listas y formularios a la vez. En sitios web y documentación se prioriza la comodidad de lectura. Una sola opción permite compactar una región completa: todos sus componentes bajan un nivel en la [escala de tamaños](/es/guide/size-and-type/size-ladder/).

| Contexto | Densidad | Texto principal en escritorio |
|:---|:---|---:|
| Paneles de administración y herramientas de trabajo (Larena, Pro) | `compact` | 14 px |
| Sitios web y documentación | Normal | 16 px |

El producto elige la densidad para el conjunto de sus páginas. Por ahora, el usuario no dispone de un selector de densidad.

## Región compacta

`data-sf-density` admite `compact` y `normal`. Si se omite, la densidad es normal.

Añade el atributo a `<html>` para compactar toda la aplicación o a un contenedor para compactar solo una región. Cada componente baja un nivel: un botón de tamaño `1` se ve como uno de tamaño `1/2`, al igual que un campo. Los iconos, sus textos y el texto principal de la página se reducen también un nivel. Para aplicarlo a todo el documento, usa `<html lang="es" data-sf-density="compact">`.

:::example {id="guide/density/compact" label="Región compacta" preview=inline}
:::

En una región compacta, cada nivel adopta el valor del nivel inferior. El componente sigue leyendo las mismas variables, sin consultar la densidad. Esto se aplica tanto a los componentes de Framework como a los del proyecto que utilizan la escala.

Valores de escritorio en píxeles:

| Medida | Nivel | Normal | `compact` |
|:---|:---|---:|---:|
| Altura del control | `3` / `2` / `1` / `1/2` / `1/3` | 56 / 48 / 40 / 32 / 28 | 48 / 40 / 32 / 28 / 24 |
| Texto, tamaño / altura de línea | `1` | 16 / 24 | 14 / 20 |
| Texto, tamaño / altura de línea | `1/2` | 14 / 20 | 12 / 16 |
| Icono | `--sf-icon-size-3` | 24 | 20 |
| Relleno lateral del control | `--sf-ui-1--space-x` | 16 | 14 |
| Espaciado | `--sf-space-1/2` / `--sf-space-1` / `--sf-space-2` | 12 / 16 / 20 | 8 / 12 / 16 |

En una región compacta, el nivel `1/3` pasa de 28 a 24 px, la altura mínima de la escala. Consulta la tabla completa en [Valores de tamaño vertical](/es/guide/size-and-type/vertical-sizing/).

La densidad ajusta todas las medidas a la vez. Reducir solo la fuente o la unidad `rem`, asignar `size="1/2"` a todos los componentes o elegir el tamaño de letra a ojo puede desajustar las proporciones internas.

## Solo en escritorio

La densidad compacta se aplica a partir de 60rem (960 px). La escala móvil ya es compacta: un control de tamaño `1` mide 36 px y el texto principal, 14 px. Reducirlos dificultaría la interacción táctil. En pantallas estrechas, `compact` conserva los tamaños móviles. Reduce el ancho de la ventana del ejemplo anterior hasta que las dos columnas se vean iguales.

## El tamaño explícito tiene prioridad

En los componentes, un `size` explícito tiene prioridad sobre la densidad de la región.

Si necesitas un tamaño concreto, asigna `size` al componente. Tanto el componente como sus partes internas conservarán la escala normal aunque estén en una región compacta. Un botón con `size="1"` mide 40 px en ambas densidades.

Los tamaños internos que asigna el propio componente, por ejemplo a la cruz de borrado de un campo, los botones de paginación o un submenú, siguen la densidad del componente.

Un contenedor con `data-sf-density="normal"` dentro de una región compacta restablece la escala normal para toda esa subregión. Puede servir, por ejemplo, para el texto de un artículo en un panel de administración.

:::example {id="guide/density/explicit-size" label="Tamaño explícito" preview=inline}
:::

## Cuando `size` representa el ancho

En algunos componentes, `size` define un ancho en lugar de un nivel de la escala. En `sf-drawer`, por ejemplo, especifica el ancho del panel. El panel mantiene la densidad compacta de su región aunque tenga `size`. Sus componentes internos sí pueden fijar su propio nivel con `size`. `sf-modal` carece de una opción de tamaño y añadirle `size` tampoco modifica su densidad.

## Elementos flotantes

Los componentes suelen insertar menús, listas desplegables, ventanas y paneles laterales al final de la página, fuera de su región original. Esos elementos conservan la densidad del lugar desde el que se abrieron: el menú de un botón compacto y el panel abierto desde una región compacta también son compactos.

:::example {id="guide/density/popups" label="Elementos flotantes"}
:::

## Véase también

- [Una escala de tamaños](/es/guide/size-and-type/size-ladder/) describe los niveles y las partes de cada componente.
- [Valores de tamaño vertical](/es/guide/size-and-type/vertical-sizing/) enumera las alturas de controles y líneas en todos los niveles.
- [Tamaños adaptables](/es/guide/size-and-type/adaptive-sizing/) explica las diferencias entre móvil y escritorio.
