---
title: "Separación del contorno"
description: "Desplaza el contorno externo fuera del borde del elemento en 1–4 píxeles."
---

# Separación del contorno

Las clases `outline-offset-{n}` definen `outline-offset` — el clearance entre el borde del elemento y su contorno externo. Utilízalas para que el contorno no se mezcle con el relleno o el borde del elemento, por ejemplo, en un botón en foco.

## Ejemplo

Contorno `outline-2 outline-primary` sin margen y con margen `1` … `4`.

:::example {id="utilities/outline/outline-offset" label="outline-offset-1 … outline-offset-4"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `outline-offset-1` | `outline-offset: var(--sf-a1)` | — |
| `outline-offset-2` | `outline-offset: var(--sf-a2)` | — |
| `outline-offset-3` | `outline-offset: var(--sf-a3)` | — |
| `outline-offset-4` | `outline-offset: var(--sf-a4)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## Uso

| Clase | Separación con `1rem = 16px` |
| :--- | :--- |
| `outline-offset-1` | 1px |
| `outline-offset-2` | 2px |
| `outline-offset-3` | 3px |
| `outline-offset-4` | 4px |

Sin clase de margen — 0: el contorno coincide con el borde.

```html
<a class="outline outline-2 outline-offset-2 outline-primary radius-ui" href="…">Enlace</a>
```

## Limitaciones

- La clase con desplazamiento cero o negativo no existe.
- No hay prefijos de ancho de pantalla ni de estado en la familia: los márgenes se definen inmediatamente, y en estado se modifican el grosor o el color del contorno.

## Véase también

- [Grosor del contorno](/es/utilities/outline/outline-width/)
- [Color del contorno](/es/utilities/outline/outline-color/)
- [Anillo de selección](/es/utilities/outline/ring/)
