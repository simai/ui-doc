---
title: "Propiedad abreviada de transición"
description: "Selecciona qué propiedades cambian gradualmente, como el color, la sombra, el tamaño o la transformación."
---

# Propiedad abreviada de transición

Las clases `transition-*` seleccionan qué propiedades del elemento cambian de forma suave y establecen inmediatamente la duración y la curva de transición. Utilízalas cuando el elemento cambia de color, sombra, transformación o tamaño al pasar el ratón, al obtener enfoque o al cambiar de clase.

## Ejemplo

### Grupos de propiedades

Pase el puntero sobre los ejemplos: en todos los casos cambian el color del texto, el borde, la sombra y el escalado. Etiqueta — clase; solo cambia de forma suave lo que incluye, el resto cambia de forma abrupta.

:::example {id="utilities/animation/animation-transition-property" label="¿Qué propiedades cambian de forma suave?"}
:::

### Dimensiones

Pase el puntero por encima de la barra o presione Tecla Tab para acceder a ella: crece en anchura y en altura. Solo el tamaño indicado en la clase cambia de forma suave.

:::example {id="utilities/animation/animation-transition-property-size" label="Transición de ancho y altura"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: en pantallas estrechas, el color cambia de golpe. A partir de `md`, la transición es gradual.

:::example {id="utilities/animation/animation-transition-property-responsive" label="Transición por ancho de pantalla"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `transition-none` | `transition-property: none` | — |
| `transition-all` | `transition-property: all; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition` | `transition-property: color, background-color, border-color, fill, stroke, opacity, box-shadow, -webkit-text-decoration-color, -webkit-transform, -webkit-filter, -webkit-backdrop-filter; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter, -webkit-text-decoration-color, -webkit-transform, -webkit-filter, -webkit-backdrop-filter; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-colors` | `transition-property: color, background-color, border-color, fill, stroke, -webkit-text-decoration-color; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, -webkit-text-decoration-color; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-opacity` | `transition-property: opacity; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-shadow` | `transition-property: box-shadow; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-transform` | `transition-property: -webkit-transform; transition-property: transform; transition-property: transform, -webkit-transform; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-width` | `transition-property: width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-height` | `transition-property: height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-size` | `transition-property: width, height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-width` | `transition-property: max-width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-height` | `transition-property: max-height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-size` | `transition-property: max-width, max-height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-flex` | `transition-property: flex, flex-basis; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-flex-basis` | `transition-property: flex-basis; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-layout` | `transition-property: flex-grow, flex-shrink, flex-basis, width, min-width, max-width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:transition-none`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` |
| `--sf-duration-normal` | `0.3S` |

## Uso

### Selección de grupo

Además de `transition-none`, cada clase define la duración `--sf-duration-normal` (0,3 s) y la curva `--sf-ease-move`.

| Clase | Lo que cambia suavemente |
| :--- | :--- |
| `transition` | colores, transparencia, sombra, transformación y filtros |
| `transition-colors` | color del texto, fondo, bordes, subrayado, relleno y trazo |
| `transition-opacity` | transparencia |
| `transition-shadow` | sombra |
| `transition-transform` | transformación |
| `transition-all` | todas las propiedades |
| `transition-none` | nada: desactiva el cambio |

Un grupo estrecho es más económico para el navegador y más predecible que `transition-all`: cambia suavemente solo lo que se haya pensado.

```html
<button type="button" class="transition-colors hover:color-primary">Botón</button>
<div class="transition hover:shadow-overlay hover:scale-105">Tarjeta</div>
```

### Tamaños y flexibilidad

| Clase | Lo que cambia suavemente |
| :--- | :--- |
| `transition-width`, `transition-height`, `transition-size` | ancho, alto o ambos |
| `transition-max-width`, `transition-max-height`, `transition-max-size` | limitaciones `max-*` |
| `transition-flex`, `transition-flex-basis` | `flex` y `flex-basis` |
| `transition-layout` | `flex-grow`, `flex-shrink`, `flex-basis`, `width`, `min-width`, `max-width` |

`transition-layout` se adapta a paneles que cambian entre una anchura fija y `flex-1`.

### Otra duración

La duración y la curva de clase definen los tokens. Para modificarlos en un bloque, redefina el token en él:

```css
.my-panel {
  --sf-duration-normal: var(--sf-duration-slow);
}
```

## Limitaciones

- Las clases `duration-*` y `ease-*` definen las mismas propiedades que `transition-*`, con la misma especificidad; el resultado depende del orden de las tablas de estilo. En un elemento con `transition-*`, cambia la duración y la curva mediante tokens.
- Una transición suave requiere valores numéricos en ambos extremos. El cambio hacia `auto`, `fit-content`, `max-content` y de regreso se produce de inmediato.
- Las clases no consideran la configuración del sistema para reducir el movimiento (`prefers-reduced-motion`).
- El prefijo de estado no existe en la familia.

## Véase también

- [Duración de la transición](/es/utilities/animation/animation-transition-duration/)
- [Función de temporización de la transición](/es/utilities/animation/animation-transition-timing-function/)
- [Retardo de la transición](/es/utilities/animation/animation-transition-delay/)
- [Escala](/es/utilities/transform/transform-scale/)
