---
title: "Disposición"
description: "La disposición distribuye los elementos en filas, columnas o cuadrículas."
---

# Disposición

La disposición distribuye los elementos en filas, columnas o cuadrículas. En el framework se define con utilidades en el marcado. Esta página describe Flex, Grid, el contenedor de página, la separación y la visibilidad.

## Quién controla la disposición del componente

**El CSS del componente da estilo a sus partes. El marcado determina cómo se distribuyen.** El componente define el color, el tamaño, el borde y el redondeo. Las utilidades aplicadas en el marcado definen el contenedor flex que organiza sus partes.

Así se puede reutilizar una misma parte en distintas composiciones. Quien construye la página elige la disposición. El componente controla el aspecto y la página, la ubicación.

Si se omite una clase, el navegador no muestra un error. El elemento deja de ser un contenedor y sus partes quedan agrupadas en una esquina.

```html
<span class="sf-radio-button-box flex">…</span>
<span class="sf-radio-button-box flex content-main-center items-cross-center">…</span>
```

En la primera línea, el punto del botón de opción aparece en una esquina del anillo. En la segunda, queda centrado.

Los componentes inteligentes generan su propio marcado y evitan este problema. Consulta [Marcado y plantillas](/es/guide/smart-components/markup/). El fallo puede aparecer en el marcado escrito a mano para páginas, ejemplos y plantillas de proyecto.

**Pistas en el código fuente.** Antes de cada regla de componente que requiere una disposición, el CSS fuente incluye un comentario `utility-hint` con las utilidades previstas en el diseño. Puedes omitir los valores por defecto (`flex-row`, `flex-nowrap`, `justify-start`). Conserva el propio `flex`, la columna, el ajuste de líneas y la alineación distinta del inicio cuando se indiquen. Para centrar en el eje transversal, la pista utiliza `.items-center`, pero en el marcado utiliza `items-cross-center`, como en los ejemplos de la referencia. `items-center` existe, pero centra en ambos ejes con `place-items: center`.

```css
/* utility-hint: display/flex (.flex) flex-direction/row (.flex-row)
   flex-wrap/nowrap (.flex-nowrap) justify-content/center (.justify-center)
   align-items/center (.items-center) */
.sf-radio-button .sf-radio-button-box { … }
```

**Comprobación en la página.** Una propiedad puede proceder de una utilidad, del CSS del proyecto, de un estilo en línea o de un modificador. Además, el CSS publicado contiene reglas anidadas con `@supports`, `@layer` y `:where()`. El análisis estático no puede determinar el resultado final. Para comprobarlo en el navegador, utiliza esta herramienta:

```html
<script src="/es/assets/tools/layout-check.js"></script>
```

También puedes pegar el contenido del archivo en la consola. La comprobación muestra una tabla y `sfLayoutCheck()` devuelve un array. Puedes pasarle un elemento raíz para limitarla a una parte de la página. La herramienta no modifica la página ni envía datos. Está destinada al desarrollo y se excluye de la compilación de producción.

La herramienta informa de dos situaciones comprobables:

- El elemento es un contenedor, pero conserva la alineación por defecto. La alineación prevista no llegó a la página.
- El elemento tiene `gap` pero no es un contenedor, por lo que sus partes no quedan separadas.

Un modificador también puede definir la disposición. Por ejemplo, `sf-menu--horizontal` distribuye el menú en una fila. La herramienta retira los modificadores de la parte y observa si cambia el valor. Si cambia, lo había establecido el modificador. La página puede conseguir el mismo resultado con `text-align`, márgenes o la cuadrícula del elemento padre. La herramienta no considera esos casos errores. Omite elementos ocultos y etiquetas sin elementos anidados.

## Flex: filas y columnas

Un contenedor flex permite distribuir elementos a lo largo de una línea.

| Tarea | Utilidades |
|:---|:---|
| Activar Flex | `flex`, `inline-flex` |
| Dirección | `flex-row`, `flex-col`, `flex-row-reverse`, `flex-col-reverse` |
| Ajuste de líneas | `flex-wrap`, `flex-nowrap`, `flex-wrap-reverse` |
| Separación entre elementos | `gap-*`, `gap-x-*`, `gap-y-*` |
| Alineación en el eje principal | `justify-start`, `justify-center`, `justify-between`… |
| Alineación en el eje transversal | `items-cross-start`, `items-cross-center`, `items-cross-stretch`… |
| Alineación en ambos ejes | `center-center`, `start-center`, `end-end`… |
| Comportamiento del elemento | `flex-1`, `flex-none`, `grow`, `shrink-none`, `basis-1/3` |
| Alineación de un solo elemento | `self-cross-center`, `self-main-end` |

```html
<div class="flex items-cross-center content-main-between gap-1">
  <span>Título</span>
  <button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
    <span class="sf-button-text-container">Acción</span>
  </button>
</div>
```

**Ejes `main` y `cross`.** El eje principal (`main`) sigue el flujo. El transversal (`cross`) lo cruza. Con `flex-col`, el eje principal es vertical y `justify-center` centra verticalmente. Los nombres `items-cross-*` y `self-cross-*` indican que se aplican al eje transversal.

Para alinear en el eje principal, utiliza `justify-*`.

Las abreviaturas de ambos ejes, como `center-center`, siguen el orden «principal, transversal». `start-center` alinea al inicio en el eje principal y centra en el transversal.

## Grid: cuadrícula

Utiliza una cuadrícula cuando necesites alinear elementos en dos ejes.

| Tarea | Utilidades |
|:---|:---|
| Activar Grid | `grid`, `inline-grid` |
| Número de columnas | `grid-col-1`…`grid-col-12`, `grid-col-none`, `grid-col-subgrid` |
| Posición del elemento | `col-span-2`, `col-span-full`, `col-start-3`, `row-span-2` |
| Pistas automáticas | `auto-cols-fr`, `auto-rows-min`, flujo `grid-flow-*` |
| Separación | `gap-*`, `col-gap-*`, `row-gap-*` |

`grid-col-3` crea tres columnas iguales que el contenido no puede ensanchar (`repeat(3, minmax(0, 1fr))`). `subgrid` permite alinear las columnas de una cuadrícula anidada con las de su elemento padre.

```html
<ul class="grid grid-col-1 md:grid-col-2 lg:grid-col-3 gap-3">
  <li>…</li>
  <li class="md:col-span-2">…</li>
</ul>
```

## Contenedor de página

`container` crea un bloque que ocupa todo el ancho disponible y tiene espaciado interior lateral. Su ancho máximo y su espaciado lateral aumentan en cada punto de interrupción. Suele envolver el contenido principal de la página. Para centrarlo, añade `m-inline-auto`, ya que el contenedor no define márgenes exteriores.

`sm:container`, `md:container` y las demás variantes condicionales ocupan todo el ancho por debajo de su punto de interrupción. A partir de ese punto, limitan el ancho a ese nivel y dejan de crecer.

En el escritorio, `max-container-1`…`max-container-8` en un antecesor limitan el ancho de todos los `container` anidados. Los niveles hacen referencia a la escala de tamaños, de `--sf-h5` a `--sf-i4`. Así, una sola clase en el elemento envolvente fija el ancho del contenido de toda una sección.

```html
<body class="max-container-3">
  <main class="container m-inline-auto">…</main>
</body>
```

[Diseños y composición](/es/guide/layouts/) explica cómo ensamblar cabeceras, columnas laterales y regiones completas a partir de utilidades de disposición. Consulta [Regiones de la página](/es/guide/layouts/building/slots/#regiones-de-la-página).

### Ejemplo de cabecera, sección inicial y tarjetas

Puedes construir una página sencilla con utilidades y componentes existentes, sin un documento de composición:

```html
<header class="border-bottom-1 border-outline-variant">
  <div class="container m-inline-auto p-y-2 flex flex-wrap items-cross-center content-main-between gap-2">
    <a href="/">Nombre del proyecto</a>
    <nav aria-label="Menú principal">
      <ul class="list-none m-0 p-0 flex flex-wrap gap-2">
        <li><a href="/catalog/">Catálogo</a></li>
        <li><a href="/contacts/">Contacto</a></li>
      </ul>
    </nav>
  </div>
</header>

<main class="container m-inline-auto flex flex-col gap-4 p-y-4">
  <section class="flex flex-col gap-2 md:w-2/3">
    <h1 class="sf-h-1 m-0">Título de la sección inicial</h1>
    <p class="sf-body-large m-0 color-on-surface-variant">Una frase sobre lo que encontrará el visitante.</p>
    <a href="/start/" class="sf-button sf-button--default sf-button--primary sf-button--size-2 self-cross-start">
      <span class="sf-button-text-container">Empezar</span>
    </a>
  </section>

  <ul class="list-none m-0 p-0 grid grid-col-1 md:grid-col-2 lg:grid-col-3 gap-3">
    <li class="p-2 radius-surface bg-surface-container flex flex-col gap-1">
      <h2 class="sf-h-4 m-0">Primera tarjeta</h2>
      <p class="m-0 color-on-surface-variant">Descripción breve.</p>
    </li>
    <!-- Resto de las tarjetas -->
  </ul>
</main>
```

El contenedor centra el contenido. En una pantalla estrecha, la cabecera permite que el menú pase a otra línea. La sección inicial ocupa dos tercios del ancho a partir de `md`. Las tarjetas forman una columna en el teléfono, dos a partir de `md` y tres a partir de `lg`. El espaciado interior y las separaciones siguen la escala de la interfaz y aumentan en el escritorio. La llamada a la acción es un enlace con clases de botón porque lleva a otra página. Consulta [Accesibilidad y responsabilidades del autor](/es/guide/components/surfaces-and-accessibility/#accesibilidad-y-responsabilidades-del-autor).

Un menú que se contrae en un botón en pantallas estrechas requiere comportamiento además de disposición. Usa un componente o un script del proyecto, como un [panel lateral](/es/smart/overlays/drawer/) que contenga el menú.

## Separación con `gap`, `space` o márgenes

Para separar elementos adyacentes, elige el mecanismo según la disposición:

- **`gap-*`** es la opción habitual en Flex y Grid. El contenedor establece el espacio con `gap-*`, `gap-x-*` o `gap-y-*`. Los hijos no necesitan clases adicionales.
- **`space-x-*` y `space-y-*`** sirven para el flujo normal fuera de Flex y Grid. Aplican un margen a cada hijo excepto al primero.
- **`m-*`** define el margen de un elemento concreto cuando el espacio pertenece a ese elemento y no a toda la fila.

## Visibilidad e impresión

`hidden` retira el elemento de la disposición. `invisible` lo oculta y conserva su espacio. Combina clases y condiciones para adaptar la visibilidad. Por ejemplo, `hidden lg:block` solo muestra el elemento en el escritorio.

`sr-only` oculta visualmente el elemento y lo mantiene accesible para lectores de pantalla. `not-sr-only` restablece su visibilidad. Para imprimir, utiliza `print-hidden`, `print-block` y `print-flex`.

**Consulta también:** [Anatomía del componente](/es/guide/components/what-is/#anatomía-del-componente), [Marcado y plantillas](/es/guide/smart-components/markup/) y [Regiones de la página](/es/guide/layouts/building/slots/#regiones-de-la-página).
