---
title: "Altura mínima"
description: "Impide que un elemento sea más bajo que su padre, su ventana gráfica o su contenido. También permite eliminar la altura mínima automática de un elemento flex."
---

# Altura mínima

Las clases de altura mínima definen la propiedad `min-height`. El elemento puede crecer, pero no puede ser más bajo que el valor indicado. Úsalas para que un bloque ocupe al menos la altura de su contenedor o de la ventana y siga creciendo con su contenido.

## Ejemplo

### Altura del elemento padre

Rama punteada — padre con altura `h-e6`. `min-h-full` estira el elemento a la altura del padre y supera su propia altura `h-c0`.

:::example {id="utilities/sizes/min-height" label="min-h-full"}
:::

### Altura del contenido

Todos los ejemplos tienen una altura de `h-a8`, insuficiente para el texto. Sin altura mínima, el texto sobresale del fondo. `min-h-min`, `min-h-max` y `min-h-fit` amplían el elemento hasta la altura del contenido.

:::example {id="utilities/sizes/min-height-content" label="min-h-min, min-h-max y min-h-fit"}
:::

### Desplazamiento en una columna flex

Por defecto, un elemento flex conserva la altura mínima de su contenido. Por eso la lista anidada queda recortada por el marco y no se desplaza. `min-h-0` elimina ese mínimo para que el elemento ocupe el espacio restante y la lista se desplace en su interior.

:::example {id="utilities/sizes/min-height-flex" label="min-h-0 en una columna flex"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `min-h-full` | `min-height: 100%` | — |
| `min-h-screen` | `min-height: 100vh` | — |
| `min-h-min` | `min-height: -webkit-min-content; min-height: -moz-min-content; min-height: min-content` | — |
| `min-h-max` | `min-height: -webkit-max-content; min-height: -moz-max-content; min-height: max-content` | — |
| `min-h-fit` | `min-height: -webkit-fit-content; min-height: -moz-fit-content; min-height: fit-content` | — |
| `min-h-0` | `min-height: 0` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:min-h-full`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir un valor

- La página o el primer pantalla no es más pequeña que la ventana, pero crece según el contenido — `min-h-screen`.
- El bloque no tiene una altura inferior a la del padre con altura especificada — `min-h-full`.
- Elemento de flex o de cuadrícula, dentro del cual se realiza el desplazamiento del contenido, — `min-h-0`.
- Elemento con altura fija que no debe recortar el texto — `min-h-fit`.

```html
<body class="flex flex-col min-h-screen">
  <header>…</header>
  <main class="flex-1">…</main>
  <footer>…</footer>
</body>

<div class="flex flex-col h-screen">
  <header>…</header>
  <div class="flex-1 min-h-0 flex flex-col">
    <div class="flex-1 overflow-auto">Área desplazable</div>
  </div>
</div>
```

### Mínimo según el ancho de pantalla

Con un prefijo de ancho, la clase se aplica a partir del punto de interrupción indicado.

```html
<section class="md:min-h-screen">Primera pantalla</section>
```

## Limitaciones

- El número de pasos de la escala de tamaños del grupo no existe: la altura exacta la definen las clases [altura](/es/utilities/sizes/height/).
- `min-h-full` no tiene efecto si la altura del padre no está definida.
- `min-h-screen` — altura de la ventana (`100vh`). En navegadores móviles puede ser mayor que el área visible mientras esté mostrada la barra de direcciones.
- La altura mínima es más grande que la altura y la altura máxima.
- Esta familia no admite prefijos de estado.

## Véase también

- [Altura](/es/utilities/sizes/height/)
- [Altura máxima](/es/utilities/sizes/max-height/)
- [Ancho mínimo](/es/utilities/sizes/min-width/)
- [Desbordamiento](/es/utilities/layout/overflow/)
