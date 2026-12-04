---
title: "Ancho máximo del contenedor"
description: "Define un ancho máximo propio para los contenedores anidados en pantallas grandes."
---

# Ancho máximo del contenedor

La clase `max-container-{1–8}` se aplica a los antepasados, y cambia el límite de anchura de los elementos anidados con la clase [`container`](/es/utilities/layout/container/). Utilízala cuando la página o su sección en pantallas anchas deben ser ya o más anchas que los pasos del contenedor.

## Ejemplo

Punteado — elemento con clase `max-container-*`, relleno — contenido del `container m-inline-auto`. El límite se aplica desde la anchura `lg`: amplíe la ventana gráfica. En pantallas más estrechas, todos los tres contenedores son iguales.

:::example {id="utilities/layout/max-container" label="container dentro de max-container-1 y max-container-8"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `max-container-1` (`.max-container-1 .container`) | `width: 100%; a partir del ancho lg: max-width: var(--sf-container-1--size-max)` | — |
| `max-container-2` (`.max-container-2 .container`) | `width: 100%; a partir del ancho lg: max-width: var(--sf-container-2--size-max)` | — |
| `max-container-3` (`.max-container-3 .container`) | `width: 100%; a partir del ancho lg: max-width: var(--sf-container-3--size-max)` | — |
| `max-container-4` (`.max-container-4 .container`) | `width: 100%; a partir del ancho lg: max-width: var(--sf-container-4--size-max)` | — |
| `max-container-5` (`.max-container-5 .container`) | `width: 100%; a partir del ancho lg: max-width: var(--sf-container-5--size-max)` | — |
| `max-container-6` (`.max-container-6 .container`) | `width: 100%; a partir del ancho lg: max-width: var(--sf-container-6--size-max)` | — |
| `max-container-7` (`.max-container-7 .container`) | `width: 100%; a partir del ancho lg: max-width: var(--sf-container-7--size-max)` | — |
| `max-container-8` (`.max-container-8 .container`) | `width: 100%; a partir del ancho lg: max-width: var(--sf-container-8--size-max)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-container-1--size-max` | `a partir del ancho lg: var(--sf-h5)` |
| `--sf-container-2--size-max` | `a partir del ancho lg: var(--sf-h6)` |
| `--sf-container-3--size-max` | `a partir del ancho lg: var(--sf-h8)` |
| `--sf-container-4--size-max` | `a partir del ancho lg: var(--sf-i0)` |
| `--sf-container-5--size-max` | `a partir del ancho lg: var(--sf-i1)` |
| `--sf-container-6--size-max` | `a partir del ancho lg: var(--sf-i2)` |
| `--sf-container-7--size-max` | `a partir del ancho lg: var(--sf-i3)` |
| `--sf-container-8--size-max` | `a partir del ancho lg: var(--sf-i4)` |

## Uso

### Cómo funciona la clase

`max-container-{N}` nada cambia en el elemento sobre el que se encuentra. Actúa en todos los elementos anidados con la clase `container`:

- A cualquier anchura de pantalla establece el valor `width: 100%`;
- De la anchura `lg` define `max-width: var(--sf-container-{N}--size-max)` en lugar de limitar el paso del contenedor.

Los márgenes internos del contenedor permanecen iguales. Hasta la anchura `lg`, el contenedor avanza según sus pasos.

```html
<body class="max-container-4">
  <header class="container m-inline-auto">…</header>
  <main class="container m-inline-auto">…</main>
</body>
```

### Cómo elegir un valor

Cuanto mayor sea el número, más estricto será el límite. Un valor menor que el tamaño del contenedor lo reduce, mientras que un valor mayor lo amplía hasta que el contenedor alcance el tamaño del paso. `max-container-1` coincide con el límite del paso `lg`, `max-container-3` — con el límite del paso `xl`, `max-container-4` — con el límite del paso `xxl`. En valores predeterminados, la anchura está limitada así: `1` — 60rem, `2` — 64rem, `3` — 72rem, `4` — 80rem, `5` — 88rem, `6` — 96rem, `7` — 104rem, `8` — 112rem. Los tamaños definen las variables `--sf-container-{N}--size-max` de la tabla anterior; para modificarlas para todo el proyecto, establezca las variables en el tema.

## Limitaciones

- La clase busca solo elementos con la clase `container`. En contenedores con prefijo de anchura, por ejemplo `md:container`, no tiene efecto.
- La clase no tiene prefijos de ancho de pantalla ni de estado: `md:max-container-4` no existe.
- Paso `lg` aquí: el ancho de la ventana, no el ancho del padre.

## Véase también

- [Contenedor](/es/utilities/layout/container/)
- [Ancho máximo](/es/utilities/sizes/max-width/)
