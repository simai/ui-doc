---
title: "Repetición del fondo"
description: "Establece, ¿se repite la imagen de fondo y según qué ejes?"
---

# Repetición del fondo

Las clases `bg-repeat*` definen `background-repeat`: ¿se repite la imagen de fondo horizontalmente, verticalmente, en ambas direcciones o se mantiene única? Utilízalas para patrones de mosaico y para imágenes individuales que no deben reproducirse.

## Ejemplo

Una misma tesela con diferentes clases de repetición. El ancho del ejemplo no es múltiplo de la tesela: `bg-repeat` recorta las teselas extremas, `bg-repeat-space` desplaza las teselas completas, `bg-repeat-round` las escalona.

:::example {id="utilities/background/background-repeat" label="Clases de repetición"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `bg-repeat` | `background-repeat: repeat` | — |
| `bg-repeat-none` | `background-repeat: no-repeat` | — |
| `bg-repeat-x` | `background-repeat: repeat-x` | — |
| `bg-repeat-y` | `background-repeat: repeat-y` | — |
| `bg-repeat-round` | `background-repeat: round` | — |
| `bg-repeat-space` | `background-repeat: space` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:bg-repeat`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

| Clase | Distribución de la imagen |
| :--- | :--- |
| `bg-repeat` | En ambas direcciones, las tablas extremas se recortan — el valor predeterminado del navegador |
| `bg-repeat-x` | una fila horizontal |
| `bg-repeat-y` | una columna vertical |
| `bg-repeat-none` | una sola imagen sin repetición |
| `bg-repeat-space` | tiles completos con espacios iguales entre ellos |
| `bg-repeat-round` | Tarjetas completas, comprimidas o estiradas para llenar el elemento |

### Imagen individual

Para una ilustración o icono, use `bg-repeat-none` junto con la posición y el tamaño:

```html
<div class="bg-repeat-none bg-center bg-contain h-f0"
     style="background-image: url(/images/empty-state.svg)"></div>
```

Con un prefijo de ancho, la clase se aplica a partir del punto de interrupción indicado, por ejemplo `md:bg-repeat-none`.

## Limitaciones

- `bg-repeat` y `bg-repeat-space` para la imagen del elemento más grande proporcionan una baldosa recortada.
- Esta familia no admite prefijos de estado.

## Véase también

- [Tamaño del fondo](/es/utilities/background/background-size/)
- [Posición del fondo](/es/utilities/background/background-position/)
- [Patrón de fondo](/es/utilities/background/background-pattern/)
