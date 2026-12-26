---
title: "Estilo del contorno"
description: "Establece el aspecto de la línea del contorno externo: continua, rayas, puntos, doble — o elimina el contorno."
---

# Estilo del contorno

Las clases `outline-{estilo}` definen `outline-style` — apariencia del contorno externo. Úsalas para activar un contorno de un tipo específico o eliminarlo.

## Ejemplo

Para cada ejemplo — una clase de estilo; el color y el margen definen `outline-primary outline-offset-2`.

:::example {id="utilities/outline/outline-style" label="Estilos del contorno"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `outline-solid` | `outline-style: solid` | — |
| `outline-dashed` | `outline-style: dashed` | — |
| `outline-dotted` | `outline-style: dotted` | — |
| `outline-double` | `outline-style: double` | — |
| `outline-hidden` | `outline-style: hidden` | — |
| `outline-none` | `outline-style: none` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

| Clase | Línea |
| :--- | :--- |
| `outline-solid` | línea continua |
| `outline-dashed` | guiones |
| `outline-dotted` | puntos |
| `outline-double` | línea doble, visible a partir del grosor `outline-3` |
| `outline-none` | sin contorno |

Por defecto, el estilo del contorno — `none`: sin clase de estilo o clase `outline` del núcleo del contorno no se dibuja.

```html
<div class="outline-dashed outline-2 outline-outline outline-offset-4">Zona de inserción</div>
```

## Limitaciones

- `outline-hidden` en la compilación no tiene efecto: el valor `hidden` no es permitido para la propiedad `outline-style`, y el navegador ignora la declaración. Para quitar el contorno, usa `outline-none`.
- `outline-none` En el elemento con enfoque se elimina el foco visible. No quites el enfoque sin reemplazarlo por otro destacado.
- No hay prefijos de ancho de pantalla ni de estado para este grupo.

## Véase también

- [Grosor del contorno](/es/utilities/outline/outline-width/)
- [Color del contorno](/es/utilities/outline/outline-color/)
- [Foco](/es/guide/size-and-type/focus/)
