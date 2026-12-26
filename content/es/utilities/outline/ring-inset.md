---
title: "Anillo interior"
description: "Dibuja el anillo dentro del elemento para que un contenedor que recorta el contenido no lo oculte."
---

# Anillo interior

La clase `ring-inset` dibuja [anillo](/es/utilities/outline/ring/) dentro del elemento, no fuera de él. Utilízala para elementos de lista, celdas y pestañas dentro de un contenedor con `overflow-hidden`: el anillo externo de dicho contenedor lo recorta.

## Ejemplo

Punto 2 está resaltado con un anillo en el contenedor con desbordamiento oculto. Fuera, el anillo está recortado por los bordes del contenedor; dentro, está completamente visible.

:::example {id="utilities/outline/ring-inset" label="ring-2 y ring-2 ring-inset"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `ring-inset` | `--sf-ring-inset: inset` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estados: `focus-visible:`, `focus:` y `hover:`. Ejemplo: `focus-visible:ring-inset`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

`ring-inset` cambia solo la posición del anillo; el grosor y el color los definen las clases `ring-{n}` y `ring-{color}`. Con el prefijo de estado, el anillo se sitúa hacia adentro solo en este estado.

```html
<ul class="overflow-hidden radius-surface border border-outline-variant">
  <li tabindex="0" class="p-2 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset">Elemento</li>
</ul>
```

## Limitaciones

- El anillo interno se sitúa sobre los márgenes internos y puede cerrar el borde del contenido sin margen.
- No existe un prefijo de ancho de pantalla para este grupo; existen estados `hover:`, `focus:` y `focus-visible:`.

## Véase también

- [Anillo de selección](/es/utilities/outline/ring/)
- [Desbordamiento](/es/utilities/layout/overflow/)
