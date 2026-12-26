---
title: "Contenido"
description: "Muestra u oculta los pseudoelementos ::before y ::after configurando una cadena vacía o suprimiendo su contenido."
---

# Contenido

Estas clases definen la propiedad `content` de los pseudoelementos `::before` y `::after`. Usa `*-none` para quitar un pseudoelemento decorativo de un componente y `*-empty` para crear uno cuyo aspecto dependa solo de su fondo, borde o dimensiones.

## Ejemplo

Los estilos `demo-badge` y `demo-dot` dibujan el pseudoelemento `::before`. `before-none` quita la etiqueta «Nuevo» y `before-empty` muestra el punto. Sin la propiedad `content`, el pseudoelemento permanece oculto.

:::example {id="utilities/typography/content" label="before-none y before-empty"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `before-none` (`.before-none::before`) | `content: none` | — |
| `after-none` (`.after-none::after`) | `content: none` | — |
| `before-empty` (`.before-empty::before`) | `content: ''` | — |
| `after-empty` (`.after-empty::after`) | `content: ''` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

El pseudoelemento aparece cuando se especifica `content`. La cadena vacía `''` lo crea sin texto para que puedas definir su aspecto mediante estilos:

```css
.status::before {
  display: inline-block;
  inline-size: 0.5rem;
  block-size: 0.5rem;
  border-radius: 50%;
  background-color: var(--sf-success);
}
```

```html
<span class="status before-empty">En línea</span>
```

`before-none` y `after-none` quitan el pseudoelemento que añade un estilo del componente o del proyecto y conservan la definición de ese estilo.

## Limitaciones

- Las clases solo definen `content`. Especifica el tamaño, el color y la posición del pseudoelemento en tus estilos.
- Los lectores de pantalla pueden leer el texto de `content`. Escribe en el marcado el texto que aporta significado y reserva los pseudoelementos para la decoración.
- Si defines `content` fuera de las capas de la cascada, ese estilo prevalece sobre las clases de la capa de utilidades.

## Véase también

- [Capas de la cascada](/es/guide/colour/cascade-layers/)
