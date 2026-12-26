---
title: "Ajuste del contenido del objeto"
description: "Establece cómo la imagen o el video se adapta al área de tamaño definido: enteramente, recortado, estirado o en el tamaño original."
---

# Ajuste del contenido del objeto

Las clases `object-*` definen la propiedad `object-fit` para los elementos reemplazables — `<img>`, `<video>` y similares. Utilízalas cuando la imagen tiene dimensiones fijas de anchura y altura, pero las proporciones del archivo no coinciden con ellas.

## Ejemplo

### Modos de ajuste

La misma imagen en relación 4:3 se muestra en áreas análogas; cambia solo la clase. La línea punteada es el borde del elemento.

:::example {id="utilities/objects/object-fit" label="contain, cover, fill, none, scale-down"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: a partir de `md`, la imagen pasa de mostrarse completa a llenar el área, con el recorte necesario.

:::example {id="utilities/objects/object-fit-responsive" label="object-contain md:object-cover"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `object-contain` | `object-fit: contain` | — |
| `object-cover` | `object-fit: cover` | — |
| `object-fill` | `object-fit: fill` | — |
| `object-none` | `object-fit: none` | — |
| `object-scale-down` | `object-fit: scale-down` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:object-contain`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `object-cover` — portadas, vistas previas e iconos: la zona está rellenada sin distorsión y los bordes adicionales se recortan.
- `object-contain` — logotipos, esquemas y artículos que no se pueden recortar: la imagen se ve por completo, con márgenes que permanecen en los bordes.
- `object-fill` estira la imagen para adaptarla al área y distorsiona las proporciones.
- `object-none` muestra la imagen en el tamaño original; la parte visible se selecciona mediante clases de [posicionamiento del objeto](/es/utilities/objects/object-position/).
- `object-scale-down` reduce la imagen, como `object-contain`, pero no aumenta un tamaño pequeño por encima del tamaño original.

La clase se aplica solo cuando al elemento se le han definido tanto la anchura como la altura:

```html
<img class="w-full h-e6 object-cover" src="cover.jpg" alt="Portada del artículo">
<img class="w-e6 h-e6 object-contain" src="logo.svg" alt="Logotipo">
```

### Combinar con la posición

Por defecto, la imagen está centrada en el área. Para mantener la parte deseada al recortar, agrega la clase de posición:

```html
<img class="w-full h-e6 object-cover object-top" src="portrait.jpg" alt="Retrato">
```

## Limitaciones

- Las clases se aplican a los elementos reemplazables (`<img>`, `<video>`, `<object>` y similares), y no a los fondos de imagen ni a los bloques comunes.
- Esta familia no admite prefijos de estado.

## Véase también

- [Posición del contenido del objeto](/es/utilities/objects/object-position/)
