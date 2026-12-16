---
title: "Desenfoque del elemento"
description: "Aplica un desenfoque suave, medio o intenso al elemento y a su contenido."
---

# Desenfoque del elemento

Las clases `blur-*` difuminan todo el elemento: imagen, texto y fondo. Utilízalas como tapa para el lugar donde se carga la imagen, para un fondo amortiguado detrás de un diálogo o para el efecto al pasar el cursor.

## Ejemplo

### Escala

Tres niveles de desenfocadura y valor nulo. `blur` y `blur-medium` proporcionan lo mismo.

:::example {id="utilities/filters/filter-blur" label="Niveles de desenfoque"}
:::

### Al pasar el cursor

Pase el puntero sobre la imagen: se vuelve nítida.

:::example {id="utilities/filters/filter-blur-hover" label="hover:blur-none"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `blur-small` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-small))` | — |
| `blur-medium` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-medium))` | — |
| `blur-large` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-large))` | — |
| `blur-none` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-none))` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estado: `hover:`. Ejemplo: `hover:blur-small`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-blur-small` | `var(--sf-a2); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-medium` | `var(--sf-a4); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-large` | `var(--sf-a8); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-none` | `var(--sf-a0)` |

## Uso

### ¿Cómo elegir el nivel?

| Clase | Token | Radio |
| :--- | :--- | ---: |
| `blur-none` | `--sf-blur-none` | 0 |
| `blur-small` | `--sf-blur-small` | 2px |
| `blur`, `blur-medium` | `--sf-blur-medium` | 4px |
| `blur-large` | `--sf-blur-large` | 8px |

Los valores se indican en `1rem = 16px`. Los mismos tokens leen las clases de [desenfocamiento del fondo](/es/utilities/backdrop-filter/backdrop-blur/): el token modificado cambia ambos familias.

### Efecto al pasar el puntero

La clase `transition` hace que el cambio de filtro sea suave:

```html
<img class="blur-large hover:blur-none transition" src="photo.jpg" alt="Fotografía">
```

`blur-none` se necesita para eliminar el desenfoque definido por la clase con prefijo de estado o de ancho de pantalla.

## Limitaciones

- Sobre el elemento se aplica una sola clase de filtro. Cada clase de familia de filtros (`blur-*`, `brightness-*`, `contrast-*`, `grayscale`, `hue-rotate-*`, `invert`, `saturate-*`, `sepia`) define un conjunto de propiedades `filter` y anula las funciones de los demás familia, por lo que de `blur-small grayscale` solo queda la clase cuya regla aparece más tarde en CSS. Para combinar dos filtros, coloca la segunda clase en el envoltorio.
- La clase con `hover:` establece también un filtro completo: al pasar el cursor, reemplaza el filtro del elemento, no se añade al mismo.
- Cualquier valor, incluido `blur-none`, crea para el elemento un nuevo contexto de superposición y un bloque para los descendientes con `position: fixed`.

## Véase también

- [Desenfoque del fondo subyacente](/es/utilities/backdrop-filter/backdrop-blur/)
- [Opacidad](/es/utilities/filters/opacity/)
- [Modos de fusión](/es/utilities/filters/mix-blend-mode/)
