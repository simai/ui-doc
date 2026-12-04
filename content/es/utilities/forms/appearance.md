---
title: "Restablecer la apariencia nativa"
description: "Quita la apariencia nativa de los controles de formulario para aplicarles estilos propios."
---

# Restablecer la apariencia nativa

La clase `appearance-none` define `appearance: none`: el navegador deja de dibujar el elemento de formulario de forma independiente — sin flecha en la lista, sin marco sistema en el campo de búsqueda, sin marca en el botón de opción. Utilízala cuando el elemento se estiliza completamente mediante clases del framework.

## Ejemplo

A la izquierda, los elementos del diseño del navegador; a la derecha — con `appearance-none` y con su propia barra. Al lado del marcador desaparece la marca: solo su diseño dibuja la marca.

:::example {id="utilities/forms/appearance" label="Controles de formulario con appearance-none"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `appearance-none` | `appearance: none` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

Después del reset, el elemento se muestra como un bloque normal: la cuadricula, los márgenes, el fondo y el color del texto definen las clases.

```html
<select class="appearance-none w-full p-x-2 p-y-1 border border-outline radius-ui bg-surface-area color-on-surface">
  <option>Madrid</option>
  <option>Valencia</option>
</select>
```

La lista sin flecha debe restablecer el indicador de despliegue — por ejemplo, el icono a la derecha del campo. Al botón de opción y al interruptor, tras el restablecimiento, se necesitan estilos específicos para los estados marcado, en foco y no accesible.

## Limitaciones

- La clase uno no tiene pareja, devuelve el estilo del navegador y no incluye prefijos de ancho de pantalla ni de estado.
- El reset elimina los indicadores visibles del estado — la marca, el punto, la flecha. Sin reemplazo, el usuario no ve que esté seleccionado.
- El color del marcador definido a través de [`accent-*`](/es/utilities/forms/accent-color/), en el elemento con `appearance-none`, no tiene efecto.

## Véase también

- [Color de acento](/es/utilities/forms/accent-color/)
- [Campos de texto](/es/components/forms/inputs/)
