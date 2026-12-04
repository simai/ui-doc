---
title: "Cálculo del tamaño de la caja"
description: "Determina si el ancho y la altura especificados incluyen el borde y el relleno del elemento."
---

# Cálculo del tamaño de la caja

Las clases `box-border` y `box-content` definen la propiedad `box-sizing`: ¿se consideran la cuadricula y los márgenes internos parte de la anchura y altura definidas o se suman a ellas?. Utilízalas cuando el tamaño del elemento debe describir solo la zona de contenido o cuando se desea restaurar el cálculo habitual del marco.

## Ejemplo

Ambos ejemplos tienen la misma anchura, altura, margen interno y borde. La línea de punteado muestra el tamaño definido. La etiqueta encima del ejemplo es la clase que se aplica en él.

:::example {id="utilities/layout/box-sizing" label="box-border y box-content"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `box-border` | `box-sizing: border-box` | — |
| `box-content` | `box-sizing: content-box` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cálculo predeterminado

Los estilos básicos del marco definen `box-sizing: border-box` para todos los elementos y pseudoelementos `::before` y `::after`. El ancho o alto especificado ya incluye el borde y los márgenes internos, por lo que `box-border` se requiere únicamente en aquellos casos en que el estilo más específico haya modificado el cálculo — por ejemplo, dentro de un widget externo.

### Tamaño del área de contenido

`box-content` Asigna solo la anchura y altura al contenido: el borde y los márgenes internos se suman desde el exterior, y el elemento se vuelve más grande que el tamaño especificado. Esto es conveniente cuando el contenido necesita un tamaño exacto, por ejemplo, en un lienzo o en una imagen dentro del borde.

```html
<div class="box-content w-f2 h-e6 p-3 border-8 border-primary">
  El contenido ocupa exactamente w-f2 × h-e6
</div>
```

## Limitaciones

- Familia no tiene prefijos de ancho de pantalla ni de estado: la clase se aplica en todos los pantallas.
- `box-content` en el elemento con `w-full` lo hace más ancho que el padre por el borde y los márgenes internos.

## Véase también

- [Ancho](/es/utilities/sizes/width/)
- [Altura](/es/utilities/sizes/height/)
- [Espaciado interior](/es/utilities/indents/padding/)
