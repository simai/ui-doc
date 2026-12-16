---
title: "Desenfoque del fondo subyacente"
description: "Difumina el fondo que se ve detrás del elemento para crear un efecto de vidrio esmerilado."
---

# Desenfoque del fondo subyacente

Las clases `backdrop-blur-*` difuminan todo lo que está detrás del elemento, mientras que el propio elemento y su contenido permanecen nítidos. Utilízalas para paneles y cabezales sobre imágenes y contenido recorrido.

## Ejemplo

### Escala

En cada ejemplo, el marco en el centro es un elemento con clase; la imagen debajo de él cambia solo dentro del marco. `backdrop-blur` y `backdrop-blur-medium` proporcionan lo mismo.

:::example {id="utilities/backdrop-filter/backdrop-blur" label="Niveles de desenfoque del fondo"}
:::

### Al pasar el cursor

Pase el puntero sobre la imagen: el fondo detrás del borde se vuelve transparente.

:::example {id="utilities/backdrop-filter/backdrop-blur-hover" label="hover:backdrop-blur-large"}
:::

### Panel de vidrio esmerilado

Fondo parcialmente transparente de la etiqueta, desenfoque y saturación del fondo en una misma panel.

:::example {id="utilities/backdrop-filter/backdrop-blur-combined" label="Combinación de clases del filtro de fondo"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `backdrop-blur-small` | `--sf-backdrop-blur: blur(var(--sf-blur-small)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-medium` | `--sf-backdrop-blur: blur(var(--sf-blur-medium)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-large` | `--sf-backdrop-blur: blur(var(--sf-blur-large)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-none` | `--sf-backdrop-blur: blur(var(--sf-blur-none)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estado: `hover:`. Ejemplo: `hover:backdrop-blur-small`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-blur-small` | `var(--sf-a2); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-backdrop-brightness` | lo define el tema |
| `--sf-backdrop-contrast` | lo define el tema |
| `--sf-backdrop-grayscale` | lo define el tema |
| `--sf-backdrop-hue-rotate` | lo define el tema |
| `--sf-backdrop-invert` | lo define el tema |
| `--sf-backdrop-opacity` | lo define el tema |
| `--sf-backdrop-saturate` | lo define el tema |
| `--sf-backdrop-sepia` | lo define el tema |
| `--sf-blur-medium` | `var(--sf-a4); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-large` | `var(--sf-a8); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-none` | `var(--sf-a0)` |

## Uso

### ¿Cómo elegir el nivel?

| Clase | Token | Radio |
| :--- | :--- | ---: |
| `backdrop-blur-none` | `--sf-blur-none` | 0 |
| `backdrop-blur-small` | `--sf-blur-small` | 2px |
| `backdrop-blur`, `backdrop-blur-medium` | `--sf-blur-medium` | 4px |
| `backdrop-blur-large` | `--sf-blur-large` | 8px |

Los valores se indican en `1rem = 16px`. Los mismos tokens leen las clases [desenfocados del elemento](/es/utilities/filters/filter-blur/).

### Panel de vidrio esmerilado

El desenfoque necesita un fondo semitransparente: mantiene el contraste del texto, mientras que el desenfoque elimina los detalles pequeños debajo.

```html
<header class="sticky top-0 bg-surface-container-strong backdrop-blur-large backdrop-saturate-3">…</header>
```

Las clases de diferentes familias de filtro de fondo se combinan en un mismo elemento; la clase con `hover:` se agrega a las demás, y no las reemplaza.

## Limitaciones

- El efecto se ve solo a través de un fondo transparente o parcialmente transparente: un fondo opaco oculta lo que está detrás de él.
- Las clases de filtro de fondo se heredan: un elemento con la clase `backdrop-*` dentro de otro elemento similar hereda las funciones del padre. Por ejemplo, `backdrop-sepia` dentro de `backdrop-blur` proporciona tanto sepia como desenfoque.
- Cualquier valor crea para el elemento un nuevo contexto de superposición y un bloque para los descendientes con `position: fixed`.

## Véase también

- [Desenfoque del elemento](/es/utilities/filters/filter-blur/)
- [Brillo del fondo subyacente](/es/utilities/backdrop-filter/backdrop-brightness/)
- [Saturación del fondo subyacente](/es/utilities/backdrop-filter/backdrop-saturate/)
