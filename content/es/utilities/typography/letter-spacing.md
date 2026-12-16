---
title: "Espaciado entre letras"
description: "Reduce o aumenta el espacio entre las letras."
---

# Espaciado entre letras

Las clases `tracking-*` definen el espaciado entre letras. Auméntalo en etiquetas breves en mayúsculas y redúcelo en títulos grandes cuando el espaciado normal deje demasiada separación.

## Ejemplo

La etiqueta sobre cada ejemplo indica la clase aplicada.

:::example {id="utilities/typography/letter-spacing" label="Escala de espaciado entre letras"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `tracking-tighter` | `letter-spacing: var(--sf-text--tracking-tighter)` | — |
| `tracking-tight` | `letter-spacing: var(--sf-text--tracking-tight)` | — |
| `tracking-wide` | `letter-spacing: var(--sf-text--tracking-wide)` | — |
| `tracking-wider` | `letter-spacing: var(--sf-text--tracking-wider)` | — |
| `tracking-widest` | `letter-spacing: var(--sf-text--tracking-widest)` | — |
| `tracking-normal` | `letter-spacing: var(--sf-text--tracking-no-tracking)` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-text--tracking-tighter` | `-0.05em` |
| `--sf-text--tracking-tight` | `-0.025em` |
| `--sf-text--tracking-wide` | `0.025em` |
| `--sf-text--tracking-wider` | `0.05em` |
| `--sf-text--tracking-widest` | `0.1em` |
| `--sf-text--tracking-no-tracking` | `0em` |

## Uso

El espaciado se expresa en `em`, por lo que aumenta con el tamaño de la fuente.

```html
<p class="uppercase tracking-wider text-1/2">Sección</p>
<h1 class="text-12 tracking-tight">Título grande</h1>
```

`tracking-no-tracking` establece el espaciado en cero, por ejemplo para anular el espaciado heredado del elemento padre.

## Limitaciones

- Una separación excesiva en párrafos largos dificulta reconocer las palabras completas. Reserva el espaciado amplio para las etiquetas.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Formato de texto](/es/utilities/text-formatting/text-formatting-text/)
- [Tamaño del texto](/es/utilities/typography/text-size/)
