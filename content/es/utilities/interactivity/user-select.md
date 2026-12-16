---
title: "Selección de texto"
description: "Impide seleccionar texto, selecciona un bloque completo de un clic o restablece la selección normal."
---

# Selección de texto

Las clases `select-*` definen la propiedad `user-select`: ¿se puede seleccionar el texto de un elemento y cómo? Úsalas para que el texto de los botones y elementos arrastrables no se seleccione por accidente, mientras que el código y los números se copien con un solo clic.

## Ejemplo

Selecciona el texto con el ratón en cada bloque. Haga clic en el bloque `select-all` — se seleccionará en su totalidad. En el tercer bloque, la selección está prohibida, salvo el número de orden con `select-text`.

:::example {id="utilities/interactivity/user-select" label="select-none, select-all, select-text, select-auto"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `select-none` | `user-select: none` | — |
| `select-auto` | `user-select: auto` | — |
| `select-text` | `user-select: text` | — |
| `select-contain` | `user-select: contain` | — |
| `select-all` | `user-select: all` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

| Clase | Selección |
| :--- | :--- |
| `select-none` | deshabilitada |
| `select-text` | Permitido, incluido dentro del bloque con `select-none` |
| `select-all` | Hacer clic resalta todo el contenido del elemento |
| `select-contain` | El resaltado iniciado dentro no sale del elemento |
| `select-auto` | según el navegador y el elemento padre |

Comando que puedes copiar:

```html
<code class="select-all">npm install simai-framework</code>
```

Tarjeta que se hace clic, pero el número en ella se copia:

```html
<div class="select-none cursor-pointer">
  Pedido <span class="select-text">4815-1623</span>
</div>
```

## Limitaciones

- `select-none` no protege el texto de la copia: permanece en el código de la página. No prohíba el resaltado del texto legible normal.
- Algunos navegadores no admiten `select-contain`.
- No hay prefijos de ancho de pantalla ni de estado para este grupo.

## Véase también

- [Cursor](/es/utilities/interactivity/cursor/)
