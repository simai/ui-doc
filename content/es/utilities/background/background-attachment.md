---
title: "Desplazamiento del fondo"
description: "Determina si la imagen de fondo permanece fija o se desplaza con la página o con el contenido del elemento."
---

# Desplazamiento del fondo

Las clases `bg-scroll`, `bg-local` y `bg-fixed` definen `background-attachment`: a qué elemento está vinculado el fondo — a la caja del elemento, a su contenido o a la ventana del navegador. Utilízalas en bloques con fondo de imagen y desplazamiento propio, o para el efecto de fondo fijo bajo una página desplazable.

## Ejemplo

Desplácese cada panel con la rueda, gesto o teclas después de enfocar con Tab. `bg-scroll` mantiene el fondo en su lugar dentro del panel, `bg-local` desplaza el fondo junto con el contenido, `bg-fixed` lo vincula al marco del navegador.

:::example {id="utilities/background/background-attachment" label="bg-scroll, bg-local y bg-fixed"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `bg-fixed` | `background-attachment: fixed` | — |
| `bg-local` | `background-attachment: local` | — |
| `bg-scroll` | `background-attachment: scroll` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:bg-fixed`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

| Clase | Fondo cuando se desplaza el contenido del elemento | Fondo durante el desplazamiento de la página |
| :--- | :--- | :--- |
| `bg-scroll` | permanece en su lugar | Se mueve junto con el elemento |
| `bg-local` | Se mueve junto con el contenido. | Se mueve junto con el elemento |
| `bg-fixed` | permanece en su lugar | Permanece en el mismo lugar respecto a la ventana |

`bg-scroll` — valor predeterminado del navegador; la clase es necesario para restablecerlo en una pantalla más amplia tras otro clase.

### Junto con el tamaño y la posición

Las clases de anclaje definen solo la vinculación. El tamaño, la posición y el repetición se definen mediante las clases de sus secciones, la imagen mediante la propiedad `background-image` en CSS del proyecto o en el atributo `style`.

```html
<section class="bg-fixed bg-cover bg-center"
         style="background-image: url(/images/hero.jpg)">
  …
</section>
```

### Ancho de la ventana

Con el prefijo de ancho, la clase actúa a partir de un ancho especificado y mayor: `md:bg-fixed` incluye un fondo fijo solo en pantallas anchas.

```html
<section class="bg-scroll md:bg-fixed bg-cover">…</section>
```

## Limitaciones

- Los navegadores móviles ignoran frecuentemente `bg-fixed` y dibujan el fondo como en `bg-scroll`; activa el efecto usando el prefijo de anchura.
- `bg-fixed` vuelve a dibujar el fondo en cada paso de desplazamiento y puede ralentizar páginas largas.
- Esta familia no admite prefijos de estado.

## Véase también

- [Tamaño del fondo](/es/utilities/background/background-size/)
- [Posición del fondo](/es/utilities/background/background-position/)
- [Desbordamiento](/es/utilities/layout/overflow/)
