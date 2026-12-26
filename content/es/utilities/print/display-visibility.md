---
title: "Visibilidad del elemento al imprimir"
description: "Hace que el elemento sea invisible o visible solo en impresión, sin modificar la pantalla."
---

# Visibilidad del elemento al imprimir

Las clases `print-invisible` y `print-visible` definen la propiedad `visibility` solo en impresión; en pantalla, el elemento no cambia. Utilízalas para eliminar del papel el menú, los botones y las explicaciones, sin modificar el resto de la distribución.

## Ejemplo

### Ocultar conservando el espacio

En la pantalla se ve todo. Abra la vista previa de impresión (`Ctrl`+`P` o `Cmd`+`P`): el elemento 2 con `print-invisible` desaparece, pero su lugar queda vacío. En el segundo ejemplo, el recuadro con `print-invisible` desaparece completamente, excepto su descendiente con `print-visible`.

:::example {id="utilities/print/display-visibility" label="print-invisible y print-visible"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `print-visible` | `al imprimir: visibility: visible` | — |
| `print-hidden` | `al imprimir: display: none` | — |
| `print-invisible` | `al imprimir: visibility: hidden` | — |
| `print-only` | `en pantalla: display: none` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Ocultar al imprimir

Al imprimir, `print-hidden` elimina el elemento y sus descendientes de la distribución. Para ocultarlo y conservar su espacio, use `print-invisible` o su alias `print-visible-none`.

```html
<header>
  <nav class="print-hidden">Menú del sitio</nav>
</header>
```

### Mostrar un descendiente de un bloque oculto

`print-visible` devuelve la visibilidad del hijo del bloque con `print-invisible`: en papel queda solo él.

```html
<aside class="print-invisible">
  <p>Explicación para la pantalla</p>
  <p class="print-visible">Datos para la versión impresa</p>
</aside>
```

## Limitaciones

- El elemento invisible mantiene su posición en la página. Las clases del grupo que modifican `display` (`print-block` y otros) ocultan el elemento en la pantalla — véase [mostrar el elemento en la impresión](/es/utilities/print/display-print/).
- No hay prefijos de ancho de pantalla ni de estado para este grupo.

## Véase también

- [Visualización del elemento al imprimir](/es/utilities/print/display-print/)
- [Visibilidad](/es/utilities/layout/visibility/)
