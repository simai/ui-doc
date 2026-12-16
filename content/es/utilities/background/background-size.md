---
title: "Tamaño del fondo"
description: "Escala la imagen de fondo: según el tamaño del elemento, completamente dentro del elemento o hasta la anchura de la escala."
---

# Tamaño del fondo

Las clases `bg-auto`, `bg-cover`, `bg-contain` y `bg-size-*` definen `background-size`: a qué escala se dibuja la imagen de fondo. Utiliza `bg-cover` para portadas al tamaño completo, `bg-contain` para que la imagen se ajuste enteramente, `bg-size-*` para una anchura exacta de la ficha o icono.

## Ejemplo

### Palabras clave

`bg-auto` dibuja la imagen en su tamaño original, `bg-cover` rellena el elemento y recorta lo excesivo, `bg-contain` coloca la imagen enteramente y deja márgenes vacíos.

:::example {id="utilities/background/background-size" label="bg-auto, bg-cover y bg-contain"}
:::

### Porcentajes y escala

`bg-size-{porcentaje}` define la anchura de la imagen en porcentajes respecto a la anchura del elemento, `bg-size-{nivel}` — la anchura según la escala de tamaños. La altura se ajusta según las proporciones de la imagen.

:::example {id="utilities/background/background-size-scale" label="bg-size-25 … bg-size-100, bg-size-e0, bg-size-f0"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `bg-auto` | `background-size: auto` | — |
| `bg-cover` | `background-size: cover` | — |
| `bg-contain` | `background-size: contain` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:bg-auto`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-b1` | `0.6875rem` |
| `--sf-b2` | `0.75rem` |
| `--sf-b3` | `0.8125rem` |
| `--sf-b4` | `0.875rem` |
| `--sf-b5` | `0.9375rem` |
| `--sf-b6` | `1rem` |
| `--sf-b7` | `1.0625rem` |
| `--sf-b8` | `1.125rem` |
| `--sf-b9` | `1.1875rem` |
| `--sf-c0` | `1.25rem` |
| `--sf-c1` | `1.375rem` |
| `--sf-c2` | `1.5rem` |
| `--sf-c3` | `1.625rem` |
| `--sf-c4` | `1.75rem` |
| `--sf-c5` | `1.875rem` |
| `--sf-c6` | `2rem` |
| `--sf-c7` | `2.125rem` |
| `--sf-c8` | `2.25rem` |
| `--sf-c9` | `2.375rem` |
| `--sf-d0` | `2.5rem` |
| `--sf-d1` | `2.75rem` |
| `--sf-d2` | `3rem` |
| `--sf-d3` | `3.25rem` |
| `--sf-d4` | `3.5rem` |
| `--sf-d5` | `3.75rem` |
| `--sf-d6` | `4rem` |
| `--sf-d7` | `4.25rem` |
| `--sf-d8` | `4.5rem` |
| `--sf-d9` | `4.75rem` |
| `--sf-e0` | `5rem` |
| `--sf-e1` | `5.5rem` |
| `--sf-e2` | `6rem` |
| `--sf-e3` | `6.5rem` |
| `--sf-e4` | `7rem` |
| `--sf-e5` | `7.5rem` |
| `--sf-e6` | `8rem` |
| `--sf-e7` | `8.5rem` |
| `--sf-e8` | `9rem` |
| `--sf-e9` | `9.5rem` |
| `--sf-f0` | `10rem` |
| `--sf-f1` | `11rem` |
| `--sf-f2` | `12rem` |
| `--sf-f3` | `13rem` |
| `--sf-f4` | `14rem` |
| `--sf-f5` | `15rem` |
| `--sf-f6` | `16rem` |
| `--sf-f7` | `17rem` |
| `--sf-f8` | `18rem` |
| `--sf-f9` | `19rem` |
| `--sf-g0` | `20rem` |
| `--sf-g1` | `22rem` |
| `--sf-g2` | `24rem` |
| `--sf-g3` | `26rem` |
| `--sf-g4` | `28rem` |
| `--sf-g5` | `30rem` |
| `--sf-g6` | `32rem` |
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h1` | `44rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h5` | `60rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h8` | `72rem` |
| `--sf-h9` | `76rem` |
| `--sf-i0` | `80rem` |
| `--sf-i1` | `88rem` |
| `--sf-i2` | `96rem` |
| `--sf-i3` | `104rem` |
| `--sf-i4` | `112rem` |
| `--sf-i5` | `120rem` |
| `--sf-i6` | `128rem` |
| `--sf-i7` | `136rem` |
| `--sf-i8` | `144rem` |
| `--sf-i9` | `152rem` |

## Uso

### Cómo elegir

| Clase | Función |
| :--- | :--- |
| `bg-auto` | Tamaño propio de la imagen — valor predeterminado del navegador |
| `bg-cover` | Rellena completamente el elemento, los bordes de la imagen son recortados. |
| `bg-contain` | La imagen se ve por completo, con márgenes que permanecen. |
| `bg-size-0` … `bg-size-100` | ancho en porcentajes respecto al ancho del elemento |
| `bg-size-a0` … `bg-size-i9` | ancho según la escala de tamaños |

### Portada

```html
<div class="bg-cover bg-center h-f8"
     style="background-image: url(/images/cover.jpg)"></div>
```

### Mosaico del patrón

El tamaño de la escala define el paso de la tesela independientemente del tamaño del archivo:

```html
<div class="bg-repeat bg-size-c6" style="background-image: url(/images/tile.svg)"></div>
```

### Ancho de la ventana

Con el prefijo de ancho, la clase se aplica a partir de un ancho especificado y más ancho: `bg-contain md:bg-cover` muestra la imagen enteramente en pantallas estrechas y rellena el bloque en pantallas anchas.

## Limitaciones

- `bg-size-*` establece un valor — la anchura; no hay una altura separada para las clases.
- Escala `bg-size-a0` … `bg-size-i9` definida en `rem` y crece junto con el tamaño de letra del elemento raíz.
- Esta familia no admite prefijos de estado.

## Véase también

- [Posición del fondo](/es/utilities/background/background-position/)
- [Repetición del fondo](/es/utilities/background/background-repeat/)
- [Origen del fondo](/es/utilities/background/background-origin/)
