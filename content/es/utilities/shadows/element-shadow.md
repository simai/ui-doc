---
title: "Sombra del elemento"
description: "Asigna al elemento su sombra según su ubicación: en la página, elevado, desplegable o ventana."
---

# Sombra del elemento

Las clases `shadow-{superficie}` asignan al elemento una sombra de uno de cuatro niveles: en la página, elevado, emergente, ventana. Utilízalas cuando se necesita solo sombra; si el elemento se eleva sobre la página, añade fondo de este nivel: `bg-surface-popup shadow-overlay` (véase [fondos](/es/guide/colour/surfaces/)).

## Ejemplo

### Cuatro posiciones

Por cada ejemplo — una clase de sombra. Cambie el tema del sitio: en el modo oscuro, la sombra es más corta, y el lugar muestra la superficie.

:::example {id="utilities/shadows/element-shadow" label="shadow-flat … shadow-modal"}
:::

### Al pasar el puntero

Con el prefijo `hover:`, la sombra cambia al pasar el puntero por encima. Pasa el puntero sobre la tarjeta: ésta se eleva.

:::example {id="utilities/shadows/element-shadow-hover" label="hover:shadow-raised"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `shadow-flat` | `--sf-place-shadow: 0 0 transparent; box-shadow: var(--sf-ring-shadow, var(--sf-shadow-flat))` | — |
| `shadow-raised` | `--sf-place-shadow: 0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color), 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |
| `shadow-overlay` | `--sf-place-shadow: 0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color), 0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |
| `shadow-modal` | `--sf-place-shadow: 0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color), 0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estado: `hover:`. Ejemplo: `hover:shadow-flat`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-ring-shadow` | lo define el tema |
| `--sf-shadow-flat` | `none` |
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-shadow-key-color` | `light-dark(var(--sf-black--alfa-16), var(--sf-black--alfa-28))` |
| `--sf-a8` | `0.5rem` |
| `--sf-shadow-ambient-color` | `light-dark(var(--sf-black--alfa-8), var(--sf-transparent))` |
| `--sf-a4` | `0.25rem` |
| `--sf-b6` | `1rem` |
| `--sf-c6` | `2rem` |

## Uso

| Clase | Lugar | Destino |
| :--- | :--- | :--- |
| `shadow-flat` | en la página | Quitar sombra; borde del elemento — línea `--sf-outline-variant` |
| `shadow-raised` | elevado | tarjeta de enlace bajo el indicador, encabezado durante el desplazamiento, manija, etiqueta |
| `shadow-overlay` | flotante | menú, lista desplegable, popover, sugerencia, aviso |
| `shadow-modal` | ventana | diálogo y panel sobre el fondo atenuado |

Cada clase dibuja la sombra con dos colores del tema: un breve clave `--sf-shadow-key-color` y un amplio difuso `--sf-shadow-ambient-color`. Los desplazamientos y desenfocados son niveles de escala de tamaño; los valores y qué componentes están en qué posición se encuentran en la guía [Superficie y sombra](/es/guide/colour/elevation/).

```html
<a class="block bg-surface-card radius-surface p-3 border border-outline-variant hover:shadow-raised transition" href="/catalog/">…</a>
```

## Limitaciones

- En el tema oscuro, la sombra difusa no está presente, queda solo la clave corta. Para paneles elevados, reserva un espacio — `bg-surface-popup shadow-overlay`: en el tema oscuro, el espacio muestra una superficie más clara.
- Sombra y [anillo](/es/utilities/outline/ring/) — una propiedad `box-shadow`: en un elemento permanece lo definido más adelante en CSS.
- No existe un prefijo de ancho de pantalla para este grupo.

## Véase también

- [Color de fondo](/es/utilities/background/background-color/)
- [Sombra proyectada](/es/utilities/shadows/drop-shadow/)
- [Superficie y sombra](/es/guide/colour/elevation/)
