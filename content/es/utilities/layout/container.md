---
title: "Contenedor"
description: "Limita el ancho del contenido de una página según el punto de interrupción y añade espaciado horizontal."
---

# Contenedor

La clase `container` ocupa el ancho disponible hasta el límite del punto de interrupción actual y añade espaciado interior a ambos lados. Úsala en la columna principal, la cabecera y el pie de página para que el contenido no se extienda demasiado en pantallas grandes ni toque los bordes en las pequeñas.

## Ejemplo

### Centrar el contenedor

La línea discontinua indica el ancho disponible. El fondo claro representa el contenedor con su espaciado interior y el oscuro, el contenido. Cambia el ancho de la vista previa para ver cómo se ajustan el límite y el espaciado en cada punto de interrupción. Sin `m-inline-auto`, el contenedor se alinea al inicio de la línea.

:::example {id="utilities/layout/container" label="container y m-inline-auto"}
:::

### Activar el contenedor a partir de un ancho

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: por debajo de `md`, el elemento carece de relleno y de un límite de ancho. A partir de `md` se convierte en un contenedor.

:::example {id="utilities/layout/container-responsive" label="md:container"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `container` | `width: 100%; padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-1))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-1))); a partir del ancho sm: width: 100%; max-width: var(--sf-breakpoint-sm); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-2))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-2))); a partir del ancho md: width: 100%; max-width: var(--sf-breakpoint-md); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-3))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-3))); a partir del ancho lg: width: 100%; max-width: var(--sf-breakpoint-lg); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-4))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-4))); a partir del ancho xl: width: 100%; max-width: var(--sf-breakpoint-xl); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-5))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-5))); a partir del ancho xxl: width: 100%; max-width: var(--sf-breakpoint-xxl); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-6))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-6)))` | — |
| `container-flush` | `--sf-container--inset: 0px` | — |
| `container-breakout` | `width: auto; max-width: none; margin-inline-start: calc(50% - var(--sf-container-breakout-page, var(--sf-container-breakout--page, 100vw)) / 2); margin-inline-end: calc(50% - var(--sf-container-breakout-page, var(--sf-container-breakout--page, 100vw)) / 2); html:has(.container-breakout) { container-type: inline-size }; html:has(.container-breakout) body { --sf-container-breakout--page: 100cqi }` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:container`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-container-gutter` | lo define el tema |
| `--sf-space-1` | `var(--sf-b2); a partir del ancho lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); a partir del ancho lg: var(--sf-c0)` |
| `--sf-breakpoint-sm` | `a partir del ancho sm: var(--sf-g6)` |
| `--sf-space-3` | `var(--sf-b6); a partir del ancho lg: var(--sf-c2)` |
| `--sf-breakpoint-md` | `a partir del ancho md: var(--sf-h1)` |
| `--sf-space-4` | `var(--sf-c2); a partir del ancho lg: var(--sf-c6)` |
| `--sf-breakpoint-lg` | `a partir del ancho lg: var(--sf-h5)` |
| `--sf-space-5` | `var(--sf-c6); a partir del ancho lg: var(--sf-d0)` |
| `--sf-breakpoint-xl` | `a partir del ancho xl: var(--sf-h8)` |
| `--sf-space-6` | `var(--sf-c6); a partir del ancho lg: var(--sf-d2)` |
| `--sf-breakpoint-xxl` | `a partir del ancho xxl: var(--sf-i0)` |
| `--sf-container-breakout-page` | lo define el tema |

## Uso

### Puntos de interrupción del contenedor

`container` siempre ocupa `width: 100%` sin superar el ancho de su elemento padre. El punto de interrupción determina las demás dimensiones:

| Ancho de la ventana | Ancho máximo | Espaciado al inicio y al final de la línea |
| :--- | :--- | :--- |
| inferior a `sm` | ninguno | `--sf-space-1` |
| a partir de `sm` | `--sf-breakpoint-sm` | `--sf-space-2` |
| a partir de `md` | `--sf-breakpoint-md` | `--sf-space-3` |
| a partir de `lg` | `--sf-breakpoint-lg` | `--sf-space-4` |
| a partir de `xl` | `--sf-breakpoint-xl` | `--sf-space-5` |
| a partir de `xxl` | `--sf-breakpoint-xxl` | `--sf-space-6` |

Con el tamaño de fuente predeterminado del navegador, el límite de cada nivel es igual o superior al ancho en el que se activa. Al pasar a ese nivel, el contenedor sigue ocupando todo el ancho disponible. Deja de crecer cuando la ventana supera el límite.

### Centrado

El contenedor no define márgenes exteriores. Para centrarlo, añade `m-inline-auto`:

```html
<main class="container m-inline-auto">
  <!-- contenido de la página -->
</main>
```

### Contenedor con prefijo de ancho

Las clases `sm:container` … `xxl:container` activan el contenedor a partir del ancho indicado, con el límite y el espaciado de ese nivel. Estos valores se mantienen en los niveles superiores: en `xl`, `md:container` conserva el límite `--sf-breakpoint-md`. Usa un prefijo si el bloque debe ocupar todo el ancho en pantallas pequeñas, como en una galería a pantalla completa.

```html
<section class="md:container m-inline-auto">
  <!-- de borde a borde por debajo del ancho md -->
</section>
```

### Espaciado personalizado

Para personalizar el espaciado, define `--sf-container-gutter` en el tema del proyecto o en un antecesor común. La variable se aplica a todos los contenedores, incluidos los que tienen prefijo de ancho. Así se alinean la cabecera, el contenido y el pie. Sin la variable, el espaciado sigue los valores de la tabla anterior.

```css
:root {
  --sf-container-gutter: var(--sf-space-4);
}
```

La variable define un valor común para todos los anchos. Si quieres que el espaciado aumente con el ancho de la ventana, asígnale un valor para cada punto de interrupción en el tema o conserva los valores predeterminados.

### Contenedor anidado

El contenedor exterior ya separa el contenido del borde. Para evitar duplicar el espaciado en un contenedor interior, por ejemplo en un bloque o una franja de ancho completo, aplica `container-flush` a ese contenedor. Solo se elimina su propio espaciado. Los contenedores más profundos conservan el suyo.

```html
<main class="container m-inline-auto">
  <section class="bg-surface-container">
    <div class="container container-flush m-inline-auto">
      <!-- contenido del bloque alineado con el resto de la página -->
    </div>
  </section>
</main>
```

### Cambiar el ancho máximo

Para usar otro ancho máximo en pantallas grandes, aplica la clase [`max-container-{1–8}`](/es/utilities/layout/max-container/) a un antecesor.

## Limitaciones

- El contenedor usa espaciado lógico. En los idiomas que se escriben de derecha a izquierda se aplica igualmente al inicio y al final de la línea.
- `container` asigna `max-width` y espaciado interior. Una clase de ancho o espaciado interior aplicada al mismo elemento puede sobrescribirlos.
- Los puntos de interrupción del contenedor dependen del ancho de la ventana. Para que un bloque responda al espacio que ocupa dentro de la página, usa [consultas de contenedor](/es/utilities/layout/query-container/).

## Véase también

- [Ancho máximo del contenedor](/es/utilities/layout/max-container/)
- [Consultas de contenedor](/es/utilities/layout/query-container/)
- [Margen exterior](/es/utilities/indents/margin/)
