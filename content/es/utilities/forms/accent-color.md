---
title: "Color de acento"
description: "Aplica un color del tema a la marca de selección de los controles nativos y a la parte rellena del control deslizante."
---

# Color de acento

Las clases `accent-*` definen la propiedad `accent-color` — el color con el que el navegador dibuja la marca de la casilla, el botón de opción seleccionado, la parte rellenada del deslizador y la barra de progreso. Utilízalas cuando un elemento de formulario estándar sin diseño propio debe coincidir con el color de la interfaz.

## Ejemplo

### Funciones

Bajo cada par — una clase en el indicador y en el interruptor. `accent-current` toma el color del texto del propio elemento del formulario, por lo que junto a él se coloca la clase de color.

:::example {id="utilities/forms/accent-color" label="Color de acento según el rol"}
:::

### Al pasar el puntero

El prefijo `hover:` cambia el color mientras el indicador se encuentra sobre el elemento. Pasa el puntero sobre el botón y el deslizador.

:::example {id="utilities/forms/accent-color-states" label="hover:accent-*"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `accent-transparent` | `accent-color: var(--sf-transparent)` | — |
| `accent-current` | `accent-color: var(--sf-current)` | — |
| `accent-on-surface` | `accent-color: var(--sf-on-surface)` | — |
| `accent-primary` | `accent-color: var(--sf-primary)` | — |
| `accent-secondary` | `accent-color: var(--sf-secondary)` | — |
| `accent-tertiary` | `accent-color: var(--sf-tertiary)` | — |
| `accent-error` | `accent-color: var(--sf-error)` | — |
| `accent-warning` | `accent-color: var(--sf-warning)` | — |
| `accent-success` | `accent-color: var(--sf-success)` | — |
| `accent-info` | `accent-color: var(--sf-info)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estado: `hover:`. Ejemplo: `hover:accent-transparent`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Uso

La propiedad se hereda: la clase en el elemento del formulario solo afecta a éste, mientras que la clase en el envoltorio afecta a todos los botones de opción y switches internos. El color de la marca de verificación lo elige el navegador para que sea legible sobre el enfoque seleccionado.

```html
<label class="flex gap-2 items-center">
  <input type="checkbox" class="accent-primary" checked>
  Recibir notificaciones
</label>
```

Los roles de estado son adecuados para el acuerdo con condiciones (`accent-success`) o con una acción peligrosa (`accent-error`); la selección principal la dejas para `accent-primary`. Los roles se alternan junto con el tema, por lo que una clase se carga tanto en tema claro como en tema oscuro.

## Limitaciones

- `accent-color` solo afecta a los elementos que dibuja el propio navegador: `checkbox`, `radio`, `range` y `progress`. Define el color por separado para los elementos con `appearance-none` y los componentes de SIMAI Framework que usan su propio marcado.
- La forma del icono, el grosor del borde y el tamaño de la clase no se modifican: esto lo decide el navegador.
- `accent-transparent` hace que la marca sea transparente y el estado del marcador deja de ser visible. No lo usa sin otro indicador de selección.

## Véase también

- [Restablecer la apariencia nativa](/es/utilities/forms/appearance/)
- [Color del cursor de inserción](/es/utilities/forms/caret-color/)
- [Color del texto](/es/utilities/text-formatting/text-color/)
- [Casilla de verificación](/es/components/forms/checkbox/)
