---
title: "Opacidad"
description: "Hace que todo el elemento junto con su contenido sea parcialmente transparente."
---

# Opacidad

Las clases `opacity-*` definen la transparencia del elemento completo: fondo, texto, borde y elementos hijos. Utilízalas para elementos desvanecidos y para el efecto al pasar el mouse.

## Ejemplo

### Escala

Número de nivel — decenas de porcentajes de opacidad: `opacity-3` — 30%, `opacity-full` — 100%.

:::example {id="utilities/filters/opacity" label="Niveles de opacidad"}
:::

### Al pasar el cursor

Pase el puntero sobre el botón: se vuelve opaco.

:::example {id="utilities/filters/opacity-hover" label="hover:opacity-full"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `opacity-1` | `opacity: var(--sf-opacity-10, 0.1)` | — |
| `opacity-2` | `opacity: var(--sf-opacity-20, 0.2)` | — |
| `opacity-3` | `opacity: var(--sf-opacity-30, 0.3)` | — |
| `opacity-4` | `opacity: var(--sf-opacity-40, 0.4)` | — |
| `opacity-5` | `opacity: var(--sf-opacity-50, 0.5)` | — |
| `opacity-6` | `opacity: var(--sf-opacity-60, 0.6)` | — |
| `opacity-7` | `opacity: var(--sf-opacity-70, 0.7)` | — |
| `opacity-8` | `opacity: var(--sf-opacity-80, 0.8)` | — |
| `opacity-9` | `opacity: var(--sf-opacity-90, 0.9)` | — |
| `opacity-full` | `opacity: 1` | — |
| `opacity-0` | `opacity: 0` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estado: `hover:`. Ejemplo: `hover:opacity-1`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-opacity-10` | `10%` |
| `--sf-opacity-20` | `20%` |
| `--sf-opacity-30` | `30%` |
| `--sf-opacity-40` | `40%` |
| `--sf-opacity-50` | `50%` |
| `--sf-opacity-60` | `60%` |
| `--sf-opacity-70` | `70%` |
| `--sf-opacity-80` | `80%` |
| `--sf-opacity-90` | `90%` |

## Uso

### Escala

| Clase | Token | Opacidad |
| :--- | :--- | ---: |
| `opacity-0` | — | 0 |
| `opacity-1` … `opacity-9` | `--sf-opacity-10` … `--sf-opacity-90` | 10% … 90% |
| `opacity-full` | — | 1 |

### Opacidad del elemento o del color

`opacity-*` hace transparente todo el contenido inmediatamente, incluido el texto. Si solo el fondo debe ser parcialmente transparente, asigna un rol parcialmente transparente al fondo (`bg-*-state-*`, `bg-*-container`), y deja el texto sin transparencia — así mantiene el contraste.

```html
<button class="opacity-6 hover:opacity-full transition" type="button">Más información</button>
```

## Limitaciones

- Un elemento transparente, incluso `opacity-0`, ocupa espacio, recibe clics y foco y es leído por el hablador de pantalla. Para que el elemento no reciba clics, agrega [`pointer-events-none`](/es/utilities/forms/pointer-events/); para ocultarlo completamente, elimínalo del flujo y del árbol de accesibilidad.
- El texto en un elemento semitransparente pierde contraste: verifíquelo en los temas claro y oscuro.
- El valor menor a `1` crea para el elemento un nuevo contexto de superposición.

## Véase también

- [Opacidad del elemento](/es/utilities/filters/filter-opacity/)
- [Opacidad](/es/guide/colour/transparency/)
- [Modos de fusión](/es/utilities/filters/mix-blend-mode/)
