---
title: "Tipo de relleno"
description: "Establece la regla de relleno SVG: cómo se llenan los contornos anidados y que se superponen."
---

# Tipo de relleno

Las clases `fill-nonzero` y `fill-evenodd` definen `fill-rule` — la regla que determina el navegador sobre qué contenido está dentro de la figura. Usa `fill-evenodd` para que el contorno anidado sea un agujero, no un relleno.

## Ejemplo

### Reglas

Un cuadrado con un cuadrado anidado y una estrella de cinco puntas dibujada con un solo contorno.

:::example {id="utilities/svg/svg-fill-rule" label="fill-nonzero y fill-evenodd"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `fill-nonzero` | `fill-rule: nonzero` | — |
| `fill-evenodd` | `fill-rule: evenodd` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Qué regla elegir

| Clase | Qué área rellena |
| :--- | :--- |
| `fill-nonzero` | Todo lo encerrado por un contorno, teniendo en cuenta la dirección de recorrido — valor predeterminado |
| `fill-evenodd` | Áreas rodeadas por un número impar de contornos: un contorno anidado se convierte en orificio |

```html
<svg class="svg-4 fill-primary fill-evenodd" viewBox="0 0 120 120" aria-hidden="true">
  <path d="M10 10h100v100h-100z M40 40h40v40h-40z"/>
</svg>
```

La propiedad se hereda: la clase de `<svg>` se aplica a todas las figuras dentro.

## Limitaciones

- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Color de relleno](/es/utilities/svg/svg-fill-color/)
