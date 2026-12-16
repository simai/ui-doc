---
title: "Elevación"
description: "Las clases `elevation-{n}` se retirarán de SIMAI Framework el 2027-01-01. Sustituye cada clase por dos: una para el fondo del nivel de elevación y otra para su sombra."
---

# Elevación

Las clases `elevation-{n}` se retirarán de SIMAI Framework después del **2027-01-01**. Escribe dos clases, una para el fondo del nivel y otra para su sombra: usa `bg-surface-popup shadow-overlay` en lugar de `elevation-2` y `elevation-3`. Hasta esa fecha, la clase y el par tendrán el mismo aspecto. Evita introducir estas clases en código nuevo.

La altura del elemento — su ubicación: en la página, elevada, desplegable o ventana. La superficie de la ubicación define el color del texto secundario en ella. Usa un par para paneles, menús, ventanas modales y otros niveles superpuestos al contenido.

## Ejemplo

### Niveles de elevación

Paneles sobre el fondo de la zona; bajo cada uno — un par de clases. Cambie el tema del sitio: en modo claro muestra la sombra, en modo oscuro — superficie más brillante.

:::example {id="utilities/shadows/elevation" label="Cuatro posiciones"}
:::

### Sombra sin superficie

`shadow-overlay` en la superficie de la página y un par `bg-surface-popup shadow-overlay`. En el tema claro son similares; en el tema oscuro, el panel con una sombra se fusiona con el fondo.

:::example {id="utilities/shadows/elevation-compare" label="Sombra sola y con superficie"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `elevation-1` | `background-color: var(--sf-surface-card); box-shadow: var(--sf-shadow-raised); --sf-on-surface-variant: var(--sf-on-surface-card-variant)` | — |
| `elevation-2` | `background-color: var(--sf-surface-popup); box-shadow: var(--sf-shadow-overlay); --sf-on-surface-variant: var(--sf-on-surface-popup-variant)` | — |
| `elevation-3` | `background-color: var(--sf-surface-popup); box-shadow: var(--sf-shadow-overlay); --sf-on-surface-variant: var(--sf-on-surface-popup-variant)` | — |
| `elevation-4` | `background-color: var(--sf-surface-popup-nested); box-shadow: var(--sf-shadow-modal); --sf-on-surface-variant: var(--sf-on-surface-popup-nested-variant)` | — |
| `elevation-5` | `background-color: var(--sf-surface-popup-nested); box-shadow: var(--sf-shadow-modal); --sf-on-surface-variant: var(--sf-on-surface-popup-nested-variant)` | — |
| `elevation-0` | `background-color: var(--sf-surface-page); box-shadow: var(--sf-shadow-flat)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-surface-card` | `light-dark(var(--sf-surface-page), var(--sf-surface-2))` |
| `--sf-shadow-raised` | `0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color), 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-card-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-surface-popup` | `light-dark(var(--sf-surface-page), var(--sf-surface-4))` |
| `--sf-shadow-overlay` | `0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color), 0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-popup-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-80))` |
| `--sf-surface-popup-nested` | `light-dark(var(--sf-surface-page), var(--sf-surface-4))` |
| `--sf-shadow-modal` | `0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color), 0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-popup-nested-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-80))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-shadow-flat` | `none` |

## Uso

### Cómo elegir

| Lugar | Clases | Superficie | Sombra | Destino |
| :--- | :--- | :--- | :--- | :--- |
| en la página | `bg-surface-page shadow-flat` | `--sf-surface-page` | `--sf-shadow-flat` | devolver el elemento al nivel de la página |
| elevado | `bg-surface-card shadow-raised` | `--sf-surface-card` | `--sf-shadow-raised` | elemento elevado dentro del flujo |
| flotante | `bg-surface-popup shadow-overlay` | `--sf-surface-popup` | `--sf-shadow-overlay` | menú, lista desplegable, popover, sugerencia |
| ventana | `bg-surface-popup-nested shadow-modal` | `--sf-surface-popup-nested` | `--sf-shadow-modal` | diálogo y panel sobre el fondo atenuado |

La superficie del lugar define `--sf-on-surface-variant`, por lo que el texto secundario en el panel elevado permanece legible. La clase `bg-surface-*` — lugar: dentro del bloque coloreado asigna al elemento roles de tema, mientras que la clase anterior `elevation-{n}` no lo hacía. ¿Qué componentes ocupan qué lugar? En la guía [Superficie y sombra](/es/guide/colour/elevation/#nivel-de-cada-componente).

```html
<!-- antes -->
<div class="elevation-2 radius-surface p-2">Menú</div>
<!-- después -->
<div class="bg-surface-popup shadow-overlay radius-surface p-2">Menú</div>
```

Los nombres antiguos seguirán funcionando hasta el 2027-01-01. Las clases `elevation-{n}` producen el mismo resultado que los pares de clases: `0` equivale a `bg-surface-page shadow-flat`, `1` a `bg-surface-card shadow-raised`, `2` y `3` a `bg-surface-popup shadow-overlay`, y `4` y `5` a `bg-surface-popup-nested shadow-modal`. En el marcado nuevo, usa el par. Consulta las equivalencias en [Cómo actualizar el proyecto](/es/guide/connection/updating/#nuevos-nombres-de-sombras) y la entrada `utility-c20-elevation-former` del registro de cambios.

### Elevación en tu propio CSS

Cada nivel de elevación combina una superficie y una sombra. Usa siempre la superficie y la sombra juntas: la sombra sin superficie no es visible en un tema oscuro.

```css
.project-panel {
  background: var(--sf-surface-popup);
  --sf-on-surface-variant: var(--sf-on-surface-popup-variant);
  box-shadow: var(--sf-shadow-overlay);
}
```

### Configuración del tema

Los efectos de sombra se reconfiguran mediante variables de posición o con dos colores de sombra, sin modificar los componentes. Por ejemplo, eliminar la sombra del lugar emergente en un tema oscuro: allí ya la muestra la superficie.

```css
@layer project {
  .theme-dark {
    --sf-shadow-overlay: none;
  }
}
```

## Limitaciones

- Las clases `elevation-{n}` se retirarán después del 2027-01-01 (`utility-c20-elevation-former`). `sf-upgrade` localiza cada clase e indica el par equivalente. Debes sustituirla por ambas clases en el marcado.
- Dos clases de lugar definen `background-color` y `box-shadow`: otra clase de color de fondo o sombra en ese mismo elemento se opone a ellas.

## Véase también

- [Sombra del elemento](/es/utilities/shadows/element-shadow/)
- [Superficie y sombra](/es/guide/colour/elevation/)
- [Color de fondo](/es/utilities/background/background-color/)
- [Bordes](/es/guide/size-and-type/borders-and-radii/#bordes)
