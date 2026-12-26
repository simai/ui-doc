---
title: "Flexibilidad de los elementos"
description: "Una clase define si el elemento flex crece, se comprime y desde qué tamaño lo hace."
---

# Flexibilidad de los elementos

Las clases `flex-*` definen un propiedad reducida `flex`: crecimiento, compresión y tamaño base del elemento flex inmediatamente. Utilízalas en lugar de los individuales `grow`, `shrink` y `basis-*` cuando se necesite una de las combinaciones típicas.

## Ejemplo

### Crecimiento

Tres elementos con longitudes de texto diferentes, cada uno recibe la clase. Con `flex-1` los elementos tienen anchura igual, con `flex-auto` el largo hace que el elemento sea más ancho, con `flex-initial` los elementos no crecen y el espacio permanece libre.

:::example {id="utilities/flex/flexibility" label="flex-1, flex-auto y flex-initial"}
:::

### Contracción

El contenedor es más grande que los elementos juntos. El elemento con `flex-none` o `flex-content` mantiene el ancho de su texto, mientras que el elemento con `flex-initial` se comprime y pasa a la línea siguiente.

:::example {id="utilities/flex/flexibility-none" label="flex-none, flex-content y flex-initial en un contenedor estrecho"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `flex-1` | `flex: 1 1 0%` | — |
| `flex-auto` | `flex: 1 1 auto` | — |
| `flex-content` | `flex: 1 0 auto` | — |
| `flex-initial` | `flex: 0 1 auto` | — |
| `flex-none` | `flex: none` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:flex-1`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

| Clase | Crece | Se contrae | Tamaño inicial |
| :--- | :--- | :--- | :--- |
| `flex-1` | sí | sí | cero — los elementos dividen el espacio por partes iguales |
| `flex-auto` | sí | sí | su propio tamaño |
| `flex-content` | sí | ninguno | su propio tamaño |
| `flex-initial` | ninguno | sí | su propio tamaño |
| `flex-none` | ninguno | ninguno | su propio tamaño |

`flex-initial` repite el valor predeterminado del elemento flex; la clase se necesita para restablecerlo en otro ancho de pantalla.

### Columnas de igual ancho

```html
<div class="flex gap-2">
  <div class="flex-1">Columna</div>
  <div class="flex-1">Columna con texto largo</div>
  <div class="flex-1">Columna</div>
</div>
```

### Barra lateral y área principal

```html
<div class="flex gap-2">
  <aside class="flex-none w-g0">Panel de ancho fijo</aside>
  <main class="flex-1 min-w-0">Área principal</main>
</div>
```

## Limitaciones

- Las clases se aplican solo a los descendientes directos del contenedor flex.
- `flex-1` no hace que el elemento tenga ya como palabra más larga su propio nombre o imagen; para ello, añade `min-w-0`.
- `flex` en esta página — valor de la propiedad del elemento. La clase `flex`, que convierte al elemento en contenedor flex, se describe en la página [Método de visualización del elemento](/es/utilities/layout/display/).

## Véase también

- [Factor de crecimiento](/es/utilities/flex/flex-grow/)
- [Factor de contracción](/es/utilities/flex/flex-shrink/)
- [Tamaño base flexible](/es/utilities/flex/flex-basis/)
- [Modo de visualización](/es/utilities/layout/display/)
