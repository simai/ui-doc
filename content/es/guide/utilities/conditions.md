---
title: "Condiciones de aplicación"
description: "Una condición indica **cuándo** se aplica una utilidad según el ancho de la pantalla, el estado del elemento o el ancho de su contenedor."
---

# Condiciones de aplicación

Una condición indica **cuándo** se aplica una utilidad según el ancho de la pantalla, el estado del elemento o el ancho de su contenedor. Se escribe antes del nombre de la clase y se separa con dos puntos. Una clase sin condición se aplica a cualquier ancho y estado hasta que prevalece otra regla.

## Ancho de pantalla y puntos de interrupción

Las condiciones adaptables activan una utilidad **a partir de** cierto ancho de la ventana. Se empieza por la pantalla pequeña (*mobile first*). Define la apariencia base sin condición y luego añade las modificaciones para pantallas más anchas.

| Condición | Se aplica | Nivel de la escala | Pantalla habitual |
|:---|---:|:---|:---|
| Sin condición | Desde 0 | — | Teléfono, apariencia base |
| `sm:` | Desde 32rem | `--sf-g6` | Teléfono grande o ventana estrecha |
| `md:` | Desde 44rem | `--sf-h1` | Tableta |
| `lg:` | Desde 60rem | `--sf-h5` | Portátil u ordenador de escritorio |
| `xl:` | Desde 72rem | `--sf-h8` | Pantalla de escritorio ancha |
| `xxl:` | Desde 80rem | `--sf-i0` | Pantalla muy ancha |

Los puntos de interrupción corresponden a niveles de la [escala de tamaños](/es/guide/size-and-type/scales/) y se expresan en `rem`, de modo que respetan el tamaño de fuente que el usuario elige en el navegador. Las variables `--sf-breakpoint-sm` … `--sf-breakpoint-xxl` nombran esos mismos niveles y permiten definir anchos coherentes con ellos. La consulta de medios no puede leer la variable. En tu CSS, utiliza el valor de la tabla.

```html
<div class="flex flex-col md:flex-row gap-2 lg:gap-4">
  <aside class="w-full md:w-1/3">…</aside>
  <main class="w-full md:w-2/3">…</main>
</div>
```

Por debajo de `md`, los bloques forman una columna. A partir de `md` forman una fila y a partir de `lg` aumenta la separación.

Al usar los puntos de interrupción, ten en cuenta estas reglas.

- Cada condición afecta solo a su clase. El prefijo `md:` de una clase no modifica las adyacentes.
- Una condición de mayor ancho prevalece sobre otra de menor ancho en su intervalo. El orden de carga es «sin condición → `sm` → `md` → `lg` → `xl` → `xxl`». El orden en el atributo `class` no influye.
- Hay variantes adaptables para las utilidades de visualización, disposición, tamaño, espaciado, alineación y posición. Las de color de texto y fondo carecen de esas variantes. Consulta las admitidas en la [línea «Condiciones» de la referencia](#la-línea-condiciones-en-la-referencia).

## Modos móvil y de escritorio

Además de los cinco puntos de interrupción, el framework distingue dos modos. El modo **móvil** se aplica por debajo de 60rem y el de **escritorio**, a partir de 60rem (equivalente a `lg`). Los nombres de clase no incluyen `mobile:` ni `desktop:`. El modo cambia los **valores de los tokens**. En el escritorio aumentan el espaciado, el tamaño del texto y la altura de los controles.

Así, el mismo marcado `p-2 gap-1 text-3` resulta más compacto en un teléfono y más espacioso en el escritorio, sin condiciones adicionales. Utiliza las condiciones de ancho para cambiar la **estructura**, por ejemplo pasar de columna a fila o mostrar algo que estaba oculto. Los tamaños ya se adaptan. Consulta [Tamaños adaptables](/es/guide/size-and-type/adaptive-sizing/).

## Estados del elemento

Una condición de estado activa la utilidad cuando el elemento alcanza ese estado.

| Condición | Cuándo se aplica |
|:---|:---|
| `hover:` | El puntero está sobre el elemento |
| `focus-visible:` | El elemento recibe foco mediante el teclado |
| `focus:` | El elemento tiene foco, sea cual sea el método, incluido un clic |
| `active:` | El elemento está pulsado |

```html
<button class="bg-primary color-on-primary hover:bg-primary active:bg-primary
               focus-visible:ring-2 focus-visible:ring-primary">
  Guardar
</button>
```

En `bg-primary hover:bg-primary`, cada clase cumple una función distinta. En un estado, la utilidad de fondo utiliza el **token de estado** del rol. `hover:bg-primary` aplica `var(--sf-primary-hover)` y `active:bg-primary` aplica `var(--sf-primary-active)`. El tema selecciona los colores al pasar el puntero o pulsar. Las utilidades de texto y borde conservan sus roles: `hover:color-primary` aplica `var(--sf-primary)` y `hover:border-primary` aplica `var(--sf-primary-outline)`.

Las variantes de estado están disponibles para el color del texto, fondo y borde, el relleno y trazo de SVG, las sombras, la opacidad, los filtros, las transformaciones, el peso de la fuente, el contorno y el anillo de foco. Algunas familias solo admiten `hover:`. Otras incluyen `focus:`, `focus-visible:` y `active:`. Las utilidades geométricas de espaciado, tamaño o disposición carecen de estados para evitar que un elemento cambie de tamaño y desplace a sus vecinos al pasar el puntero.

**Utiliza `focus-visible:` para el indicador de foco.** Los componentes del framework muestran el anillo cuando se usa el teclado. `focus:` también se activa al hacer clic. Aplica el contorno y el anillo con `focus-visible:`, por ejemplo `focus-visible:ring-2` y `focus-visible:outline-primary`. Consulta [Foco](/es/guide/size-and-type/focus/).

En una pantalla táctil no se puede pasar el puntero. Ofrece otra forma de acceder a la información importante. Para comunicar un estado importante, acompaña el color con texto, una forma o un icono.

## Ancho del contenedor

Los puntos de interrupción usan el ancho de la **ventana**. Un mismo bloque, sin embargo, puede ocupar una región principal amplia o una columna lateral estrecha. Para adaptarlo a ambos lugares, utiliza condiciones de **ancho del contenedor**.

Declara el contenedor con la clase `query-container`. Después aplica a sus descendientes las condiciones `cq-sm:`, `cq-md:`, `cq-lg:` y `cq-xl:`. Utilizan los mismos umbrales que `sm`, `md`, `lg` y `xl`, pero miden el ancho del contenedor.

```html
<section class="query-container">
  <div class="flex flex-col cq-md:flex-row gap-2">…</div>
</section>
```

Si anidas contenedores, puedes dar nombre al que debe medir la condición. Con `query-container/sidebar`, la condición `cq-md/sidebar:flex-row` mide ese contenedor concreto. El contrato del framework define una lista cerrada de nombres. Actualmente solo admite `sidebar`.

Las condiciones de contenedor están disponibles para las utilidades de disposición: visualización, dirección y ajuste de líneas de Flex, espaciado, columnas de cuadrícula, `justify-*` e `items-cross-*`. En el marcado, escribe `cq-sm:justify-between`. En la hoja de estilos, la clase se llama `cq-sm:content-main-between` y Loader traduce el nombre del marcado. Estas utilidades permiten que el bloque se adapte al espacio disponible.

Estas condiciones también sirven para una región situada junto a un panel de ancho ajustable, como un menú con [tirador de tamaño](/es/smart/overlays/resizer/). El ancho de la ventana permanece constante y una condición `md:` no detecta que ha disminuido el espacio para el contenido. Declara la región como contenedor (`<main class="query-container">`) y utiliza `cq-*` para la disposición interior.

## La línea «Condiciones» en la referencia

En la referencia de cada utilidad, la línea «Condiciones» bajo la tabla de clases enumera las condiciones admitidas por esa familia.

```text
Condiciones: ancho de pantalla: sm:, md:, lg:, xl:, xxl:. Estados: ninguno. Ejemplo: sm:svg-1/4.
Condiciones: ancho de pantalla: ninguno. Estados: active:, hover:. Ejemplo: active:bg-surface-container.
```

- **Ancho de pantalla** enumera los [puntos de interrupción](#ancho-de-pantalla-y-puntos-de-interrupción). Si aparecen `sm:` … `xxl:`, puedes combinarlos con cualquier clase de la familia, como `md:p-2` o `xl:hidden`. «Ninguno» significa que la clase se aplica a cualquier ancho. En ese caso no existe una forma como `md:bg-primary`.
- **Estados** enumera los [estados del elemento](#estados-del-elemento) admitidos. Si solo aparece `hover:`, la familia no incluye `focus:` ni `active:`.
- **Ejemplo** muestra una clase de la familia escrita con una de sus condiciones.

En [Adaptación al tamaño del contenedor](/es/utilities/layout/query-layout/), la misma línea enumera `cq-sm:` … `cq-xl:` y sus variantes con el nombre `/sidebar`. Consulta [Ancho del contenedor](#ancho-del-contenedor).

Si la línea «Condiciones» omite una variante, esa clase tampoco existe en las hojas de estilos. Loader no encontrará un módulo y la clase no tendrá efecto. Consulta [Reglas exactas](/es/guide/utilities/loading/#reglas-exactas).

## Una condición por clase

Cada clase admite una única condición. Loader no reconoce combinaciones como `md:hover:bg-primary` o `cq-sm:hover:flex-row`. Para activar un efecto de puntero solo en pantallas anchas, utiliza un componente o CSS propio del proyecto. Consulta [Utilidades y componentes](/es/guide/utilities/utilities-and-components/#qué-controla-una-utilidad-y-qué-controla-un-componente).

## Tema y dirección de escritura

Los temas y la dirección de escritura se gestionan sin prefijos condicionales.

**Tema.** Aplica `theme-light` o `theme-dark` a la raíz de la página o a un contenedor. Los roles de color cambian dentro de él, por lo que `bg-surface-container` funciona en ambos temas. No hacen falta clases como `dark:bg-…`. Consulta [Temas](/es/guide/colour/themes/#temas).

**Dirección de escritura.** Las utilidades de lado y alineación son lógicas (`inline-start`, `inline-end`, `start`, `end`). La dirección del documento o del contenedor se establece mediante `dir`. Así, las mismas clases invierten su orientación automáticamente. La compilación añade reglas físicas de respaldo que respetan `dir` en navegadores antiguos. Por eso no se utilizan clases `rtl:…`.

Las coordenadas y los gestos de arrastre son casos en los que puede importar un lado físico de la pantalla. Para esos casos escribe CSS propio.

**Consulta también:** [Temas](/es/guide/colour/themes/#temas), [Tamaños adaptables](/es/guide/size-and-type/adaptive-sizing/), [Foco](/es/guide/size-and-type/focus/) y [Utilidades y componentes](/es/guide/utilities/utilities-and-components/#qué-controla-una-utilidad-y-qué-controla-un-componente).
