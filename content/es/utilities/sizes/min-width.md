---
title: "Ancho mínimo"
description: "No permite que el elemento se convierta en padre o en su contenido y elimina el mínimo automático en la distribución flex."
---

# Ancho mínimo

Las clases de ancho mínimo definen la propiedad `min-width`. El elemento puede crecer, pero no ser más estrecho que el valor indicado. La opción más habitual es `min-w-0`, que permite reducir un elemento flex lo suficiente para truncar texto largo con puntos suspensivos.

## Ejemplo

### Truncamiento de texto en una fila flex

Por defecto, un elemento flex conserva el ancho mínimo de su contenido. Un nombre de archivo largo puede empujar la etiqueta fuera del borde. Con `min-w-0`, el elemento se estrecha y el nombre se trunca con puntos suspensivos.

:::example {id="utilities/sizes/min-width" label="min-w-0 en una fila flex"}
:::

### Ancho del contenido y del elemento padre

El borde discontinuo delimita el elemento padre. Todos los ejemplos tienen un ancho de `w-0` y el mínimo determina su ancho efectivo. `min-w-min` usa el de la palabra más larga, `min-w-max` el de toda la línea aunque desborde el contenedor, `min-w-fit` el de la línea hasta el límite del contenedor y `min-w-full` el ancho del contenedor.

:::example {id="utilities/sizes/min-width-content" label="min-w-min, min-w-max, min-w-fit y min-w-full"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `min-w-min` | `min-width: -webkit-min-content; min-width: -moz-min-content; min-width: min-content` | — |
| `min-w-max` | `min-width: -webkit-max-content; min-width: -moz-max-content; min-width: max-content` | — |
| `min-w-fit` | `min-width: -webkit-fit-content; min-width: -moz-fit-content; min-width: fit-content` | — |
| `min-w-full` | `min-width: 100%` | — |
| `min-w-0` | `min-width: 0` | — |
| `min-w-measure-20` | `min-width: var(--sf-measure-20)` | — |
| `min-w-measure-28` | `min-width: var(--sf-measure-28)` | — |
| `min-w-measure-36` | `min-width: var(--sf-measure-36)` | — |
| `min-w-measure-44` | `min-width: var(--sf-measure-44)` | — |
| `min-w-measure-52` | `min-width: var(--sf-measure-52)` | — |
| `min-w-measure-64` | `min-width: var(--sf-measure-64)` | — |
| `min-w-measure-80` | `min-width: var(--sf-measure-80)` | — |
| `min-w-measure-96` | `min-width: var(--sf-measure-96)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:min-w-min`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |

## Uso

### Cómo elegir un valor

- Elemento de flex o de cuadrícula con texto que debe recortarse o trasladarse, — `min-w-0`.
- Botón o etiqueta, cuyo texto no debe llevar salto de línea, — `min-w-max`.
- El elemento no es ya el padre, por ejemplo, una tabla en una caja desplazable, — `min-w-full`.

```html
<div class="flex items-center gap-2">
  <img class="w-c0 h-c0" src="file.svg" alt="">
  <div class="flex-1 min-w-0">
    <p class="truncate">Nombre de archivo muy largo.pdf</p>
  </div>
  <span>PDF</span>
</div>

<div class="overflow-x-auto">
  <table class="min-w-full">…</table>
</div>
```

### Mínimo según el ancho de pantalla

Con un prefijo de ancho, la clase se aplica a partir del punto de interrupción indicado.

```html
<div class="min-w-0 md:min-w-max">…</div>
```

## Limitaciones

- Los niveles de tamaño del grupo no existen: la anchura exacta la definen las clases [anchura](/es/utilities/sizes/width/).
- La anchura mínima es más fuerte que la anchura y la anchura máxima.
- `min-w-max` y `min-w-full` pueden desplazar el elemento fuera del padre; en pantallas estrechas esto provoca desplazamiento horizontal.
- Esta familia no admite prefijos de estado.

## Véase también

- [Ancho](/es/utilities/sizes/width/)
- [Ancho máximo](/es/utilities/sizes/max-width/)
- [Altura mínima](/es/utilities/sizes/min-height/)
- [Truncamiento del texto](/es/utilities/typography/text-overflow/)
- [Flexibilidad de los elementos](/es/utilities/flex/flexibility/)
