---
title: "Suavizado de fuentes"
description: "Elige entre el suavizado de la fuente en escala de grises y el método predeterminado del sistema en macOS."
---

# Suavizado de fuentes

Estas clases controlan el suavizado de las fuentes en los navegadores de macOS. Usa `antialiased` para texto claro sobre fondos oscuros. El suavizado en escala de grises reduce el grosor aparente y mantiene los contornos definidos.

## Ejemplo

Ambos ejemplos muestran el mismo texto claro sobre fondo oscuro. La diferencia se aprecia en los navegadores de macOS. En otros sistemas, ambos tienen el mismo aspecto.

:::example {id="utilities/typography/font-smoothing" label="antialiased y smoothing"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `antialiased` | `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale` | — |
| `smoothing` | `-webkit-font-smoothing: auto; -moz-osx-font-smoothing: auto` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

`antialiased` activa el suavizado en escala de grises y `smoothing` restablece el método elegido por el navegador. Como el suavizado se hereda, puedes aplicar la clase a un contenedor, por ejemplo a un panel oscuro:

```html
<aside class="bg-surface-inverse color-on-surface-inverse antialiased">…</aside>
```

## Limitaciones

- Las propiedades `-webkit-font-smoothing` y `-moz-osx-font-smoothing` solo tienen efecto en macOS. En Windows, Linux, iOS y Android se conserva el aspecto original.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Grosor de la fuente](/es/utilities/typography/font-weight/)
