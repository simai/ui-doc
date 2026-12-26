---
title: "Desplazamiento suave"
description: "Habilita o deshabilita el desplazamiento suave al navegar por enlaces y al desplazar mediante script."
---

# Desplazamiento suave

Las clases `scroll-smooth` y `scroll-auto` definen `scroll-behavior` para determinar si el navegador se desplaza suavemente o salta directamente al destino cuando un enlace de ancla o un script inicia el desplazamiento. Los estilos base de SIMAI Framework ya aplican el desplazamiento suave a todos los elementos. Lo habitual es usar `scroll-auto` para desactivarlo.

## Ejemplo

Haga clic en «Hacia abajo en un 75%» en ambas áreas: el script desplaza ambas de forma idéntica, y el contador indica cuánto se desplazó.

:::example {id="utilities/overscroll/overscroll-behavior-smooth" label="Desplazamiento instantáneo y suave"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `scroll-smooth` | `scroll-behavior: smooth` | — |
| `scroll-auto` | `scroll-behavior: auto` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cuándo desactivar el desplazamiento suave

El desplazamiento suave ayuda al lector a orientarse al seguir un enlace del índice. El salto inmediato resulta más adecuado cuando un script cambia la posición con frecuencia, por ejemplo en una conversación que mantiene visible el último mensaje, un registro o una tabla larga que permite saltar a una fila concreta.

```html
<div class="max-h-f4 overflow-auto scroll-auto">
  <!-- lista de contenido, que el script mantiene en la parte inferior -->
</div>
```

### Página completa

Para el cambio de enlaces de página, se aplica la clase al elemento raíz:

```html
<html class="scroll-auto">
```

`scroll-smooth` restablece la suavidad allí donde fue desactivada anteriormente.

## Limitaciones

- La clase no afecta el desplazamiento con el ratón, teclas ni gestos: su suavidad la definen el navegador y el sistema.
- El script que transmite `behavior` a `scrollTo` o `scrollIntoView` elige su comportamiento por sí mismo, y la clase no tiene efecto sobre él.
- El desplazamiento suave no se desactiva automáticamente durante la configuración del sistema para reducir el movimiento (`prefers-reduced-motion`). Para estos usuarios, establezca `scroll-behavior: auto` en los estilos del proyecto según el medio `prefers-reduced-motion: reduce`.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Comportamiento al alcanzar el límite de desplazamiento](/es/utilities/overscroll/overscroll-behavior/)
- [Margen de desplazamiento](/es/utilities/overscroll/scroll-margin/)
