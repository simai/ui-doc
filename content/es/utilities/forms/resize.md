---
title: "Cambio de tamaño"
description: "Controla si el usuario puede cambiar el tamaño del área de texto o de un bloque arrastrando su esquina."
---

# Cambio de tamaño

Las clases `resize-*` controlan la propiedad `resize`, que permite cambiar el tamaño de un elemento arrastrando su esquina inferior derecha y elegir en qué dirección hacerlo. Úsalas en áreas de texto y bloques con desplazamiento.

## Ejemplo

### Área de texto

Arrastre por el ángulo inferior derecho del campo. Debajo de cada campo está una clase.

:::example {id="utilities/forms/resize" label="resize, resize-x, resize-y, resize-none"}
:::

### Bloque

Un bloque normal se estira, solo si tiene `overflow` con un valor distinto de `visible`. Sin él, no hay ángulos.

:::example {id="utilities/forms/resize-block" label="resize en un bloque con overflow-auto y sin él"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `resize-none` | `--sf-resize: none; resize: var(--sf-resize)` | — |
| `resize-y` | `--sf-resize: vertical; resize: var(--sf-resize)` | — |
| `resize-x` | `--sf-resize: horizontal; resize: var(--sf-resize)` | — |
| `resize` | `--sf-resize: both; resize: var(--sf-resize)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

| Clase | Dirección |
| :--- | :--- |
| `resize` | en ambos ejes |
| `resize-y` | solo en altura |
| `resize-x` | solo en anchura |
| `resize-none` | no se puede cambiar el tamaño |

La zona de texto en el formulario suele dejarse escalable en altura: la anchura la define la cuadrícula del formulario.

```html
<textarea class="resize-y w-full" rows="4"></textarea>
```

La clase guarda el valor seleccionado en la variable `--sf-resize` en el propio elemento y la lee de allí.

## Limitaciones

- Al bloque, además de la clase, le falta [`overflow-*`](/es/utilities/layout/overflow/) con valor `auto`, `hidden` o `scroll`; al `textarea` ya se le asignó.
- El elemento con `resize-x` o `resize` puede estirarse más allá del padre. Limitar la anchura con la clase `max-w-*`.
- El ángulo para estirar con el ratón no existe en todos los navegadores móviles.
- No hay prefijos de ancho de pantalla ni de estado para este grupo.

## Véase también

- [Desbordamiento](/es/utilities/layout/overflow/)
- [Campos de texto](/es/components/forms/inputs/)
