---
title: "Tipografía"
description: "Los roles de texto de Framework determinan el tamaño de letra, la altura de línea y el estilo según la función que elijas en el marcado."
---

# Tipografía

La tipografía de Framework se basa en roles. Al escribir el marcado, eliges la función del texto y el rol proporciona su tamaño de letra, altura de línea y estilo. Esto permite ajustar las fuentes y los tamaños en toda la interfaz cambiando una variable.

## Elegir el rol del texto

Elige en el marcado la **función del texto**: título, texto principal o etiqueta. El rol determina la familia, el tamaño, el estilo y la altura de línea y adapta esas medidas al modo de pantalla. Si el proyecto redefine la fuente o el tamaño de un rol, el cambio llega a todos sus usos.

Hay cuatro familias de roles:

| Rol | Uso | Niveles | Clase | Niveles de la escala |
|:---|:---|:---|:---|:---|
| Label (etiqueta) | Etiquetas de controles, anotaciones y texto auxiliar | small, medium, large | `.sf-label-small`…`.sf-label-large` | 1/4, 1/3, 1/2, fijos (consulta [Comportamiento de etiquetas y párrafos](#comportamiento-de-etiquetas-y-párrafos)) |
| Body (texto principal) | Párrafos | small, medium, large | `.sf-body-small`…`.sf-body-large` | 1/2, 1, 2 |
| Heading (título) | Encabezados | 1–6 | `.sf-h-1`…`.sf-h-6` y `h1`–`h6` | 6, 5, 3, 2, 1, 1 (consulta [Escala de títulos](#escala-de-títulos)) |
| Display (gran formato) | Textos breves y cifras destacadas | 1–6 | `.sf-display-1`…`.sf-display-6` | 12, 11, 10, 9, 8, 7 |

Los niveles de etiquetas y párrafos utilizan palabras para distinguirlos de la numeración de los títulos. Los títulos se numeran en orden inverso al tamaño: `h1` es el mayor y corresponde al nivel `6`.

## Escala de títulos

Un título de nivel inferior nunca es mayor que el de nivel superior. La escala es irregular: los dos primeros son grandes, luego los incrementos se reducen. `h5` y `h6` tienen el tamaño del texto principal y se distinguen por el peso.

| Encabezado | Nivel | Letra / línea, escritorio | Letra / línea, móvil |
|:---|:---|---:|---:|
| `h1`, `.sf-h-1` | `6` | 36 / 40 | 24 / 28 |
| `h2`, `.sf-h-2` | `5` | 32 / 36 | 22 / 26 |
| `h3`, `.sf-h-3` | `3` | 24 / 28 | 18 / 24 |
| `h4`, `.sf-h-4` | `2` | 20 / 24 | 16 / 18 |
| `h5`, `.sf-h-5` | `1` | 16 / 18 | 14 / 16 |
| `h6`, `.sf-h-6` | `1` | 16 / 18 | 14 / 16 |

La altura de línea de los títulos procede de la familia `title`. En móviles, `h3` usa el nivel 3 para el tamaño de letra y el nivel 4 para la altura de línea (consulta [Altura de línea](#altura-de-línea)). Los márgenes anterior y posterior son independientes del nivel y están definidos en `--sf-heading--space-top` y `--sf-heading--space-bottom` (consulta [Texto predeterminado](/es/guide/size-and-type/default-text/)).

:::example {id="guide/fundamentals/heading-ladder" label="Títulos h1–h6"}
:::

Elige el encabezado según la estructura del documento. Si necesitas que se vea de otro tamaño, utiliza una clase (consulta [Tamaño del título](/es/utilities/typography/title-size/)).

Ejemplo de tres roles en el marcado:

```html
<h2 class="sf-h-2">Título de la sección</h2>
<p class="sf-body-medium">Texto principal de la interfaz.</p>
<span class="sf-label-small">Etiqueta auxiliar</span>
```

Para ajustar el tamaño con precisión, utiliza las clases numéricas `.sf-text-1/4`…`.sf-text-12` o las utilidades `text-N` (consulta [Escala de la interfaz: `0`, `1/4`, `1/3`, `1/2`, `1`…`8`](/es/guide/utilities/values/#escala-de-la-interfaz-0-1-4-1-3-1-2-1-8)). Cada una aplica el tamaño y la altura de línea de un mismo nivel.

## Escala de tamaños de letra

La escala adaptable de texto comprende los niveles `1/4` a `12`. En escritorio se distinguen tres tramos por su incremento:

| Tramo | Niveles | Incremento | Ejemplo en escritorio |
|:---|:---|---:|:---|
| Pequeño | `1/4`–`1/2` | 2 px | 10, 12, 14 |
| Normal | `1`–`6` | 4 px | 16, 20 … 36 |
| Grande | `7`–`12` | 8 px | 40, 48 … 80 |

En móvil, los incrementos de los tramos normal y grande se reducen a la mitad. En los niveles altos se aprecia más la diferencia: el nivel `12` mide 48 px en móvil y 80 px en escritorio. El tramo pequeño en móvil utiliza 10, 12 y 12 px.

Consulta el tamaño de letra y la altura de línea de cada nivel en ambos modos en [Valores de tamaño vertical](/es/guide/size-and-type/vertical-sizing/).

El nivel mínimo de texto es `1/4`. Las variables `--sf-text--size-1/5`, `1/6` y `1/7` se retiran de la escala porque carecen de altura de línea y rol de texto. Evita utilizarlas en código nuevo. Consulta los plazos en [Nombres anteriores de variables](/es/guide/connection/updating/#nombres-anteriores-de-variables).

Framework no utiliza un tamaño de letra de 13 px. Aunque existe la primitiva `b3`, ningún rol de texto la utiliza.

## Altura de línea

El texto tiene dos familias de altura de línea:

- **Texto principal:** `--sf-text--height-*`, aproximadamente 1,5 veces el tamaño de letra.
- **Títulos:** `--sf-title--height-*`, aproximadamente 1,2 veces el tamaño de letra.

El resultado se redondea **hacia abajo** al múltiplo de 4 px más cercano, o al de 8 px a partir de 80 px. Hay tres excepciones en títulos: 18 px para `--sf-title--height-1` en escritorio y `--sf-title--height-2` en móvil, y 26 px para `--sf-title--height-5` en móvil. Por ejemplo, para el nivel `6` de escritorio, con letra de 36 px, el texto principal utiliza 36 × 1,5 = 54 → 52 px y el título 36 × 1,2 = 43,2 → 40 px. En un párrafo largo conviene dejar aire entre líneas. En un título de dos líneas, la misma separación haría que parecieran fragmentos independientes.

Los títulos y textos de gran formato utilizan la familia `title`. Las etiquetas y los párrafos utilizan `text`. La clase numérica `text-N` utiliza por defecto la altura de línea del texto principal. Añade `.heading` para usar la altura de título sin cambiar el tamaño de letra:

```html
<div class="text-6 heading">Texto destacado en dos líneas</div>
```

Las utilidades también admiten valores relativos: `line-none` (1), `line-tight` (1.25), `line-snug` (1.375), `line-normal` (1.5), `line-relaxed` (1.625) y `line-loose` (2). Consulta [Altura de línea](/es/utilities/typography/line-height/).

## Comportamiento de etiquetas y párrafos

Las etiquetas y los párrafos comparten algunos tamaños de letra. Elige el rol por su comportamiento:

| | `body` | `label` |
|:---|:---|:---|
| Crece en pantallas anchas | Sí | No |
| Incluye margen inferior de párrafo | Sí | No |

El párrafo crece con el ancho de composición y se separa del párrafo siguiente. La etiqueta acompaña a un control y mantiene el tamaño propio de su rol. Los tres niveles de etiqueta conservan el mismo tamaño de letra y altura de línea en ambos modos: `small`, 10/12; `medium`, 12/16; y `large`, 14/20. En cambio, `.sf-body-small` pasa de 12/16 en pantallas estrechas a 14/20 en anchas.

- Si necesitas que el texto crezca con el ancho de pantalla, utiliza `body`.

## Familias y pesos

Los tres grupos de roles utilizan sus propias variables: `--sf-text--family`, `--sf-heading--family` y `--sf-display--family`. Por defecto, los tres utilizan **Inter Variable** con la misma lista de fuentes alternativas:

```css
--sf-text--family: "Inter Variable", "Inter Fallback", system-ui, -apple-system,
  Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif, "Segoe UI", sans-serif;
```

La fuente se distribuye con Framework. Los archivos se dividen por sistema de escritura mediante `unicode-range`. El navegador solo descarga los necesarios, sin consultar servicios externos. Por ejemplo, para una página en ruso suelen bastar los archivos latinos y cirílicos.

Mientras Inter no esté disponible, se utiliza la alternativa local `Inter Fallback`, una Arial con métricas ajustadas. Admite dos variantes: Arial normal para los pesos 100–549 y Arial Bold para los pesos 550–1000. Así se conservan las negritas. Inter utiliza `font-display: optional`. En una primera visita sin caché, la página puede quedarse con la fuente alternativa sin saltos de diseño. En visitas posteriores utiliza Inter directamente desde la caché. El proyecto no necesita reservar altura ni precargar la fuente.

Los tokens de peso determinan las variantes:

| Token | Peso | Token | Peso |
|:---|---:|:---|---:|
| `--sf-weight--thin` | 100 | `--sf-weight--semi-bold` | 600 |
| `--sf-weight--extra-light` | 200 | `--sf-weight--bold` | 700 |
| `--sf-weight--light` | 300 | `--sf-weight--extra-bold` | 800 |
| `--sf-weight--regular` | 400 | `--sf-weight--black` | 900 |
| `--sf-weight--medium` | 500 | | |

Las utilidades y elementos básicos también ofrecen nombres abreviados: `--sf-font-weight-light` (300), `--sf-font-weight-regular` (400), `--sf-font-weight-medium` (500) y `--sf-font-weight-bold` (700). Por defecto, el texto principal usa 400, los títulos 700 y el texto de gran formato 300. Los componentes utilizan 400 y 500 en etiquetas, botones y campos, con usos puntuales de 600 y 700, y 300 en títulos `sf-display-*`. La fuente del proyecto debe ofrecer 300, 400, 500, 600 y 700 o un eje variable de peso. Si falta un peso, el navegador lo sintetiza a partir del más cercano y puede cambiar el aspecto. Las familias del sistema para monoespaciada, sin remates y con remates son `--sf-mono`, `--sf-sans` y `--sf-serif`. El código utiliza `--sf-mono`.

La versión incluida de Inter cubre el alfabeto latino y sus extensiones, el cirílico, el griego y el vietnamita. Para árabe, hebreo y sistemas de escritura asiáticos, el navegador utiliza la fuente del sistema indicada en la lista de alternativas. Puedes incorporar una fuente propia para esos idiomas, como en el ejemplo siguiente.

Campos, botones, listas y otros componentes, incluidos los Smart, leen `--sf-text--family`. Cambiar esa variable también modifica la tipografía de los controles.

Para cambiar de fuente en todo el proyecto, redefine las variables de familia y peso. Los roles, la adaptación y el ritmo se mantienen. En este ejemplo se carga una fuente propia y se aplica a los tres grupos:

```css
@font-face {
  font-family: "Project Sans";
  src: url("/assets/fonts/project-sans.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

@layer project {
  :root {
    --sf-text--family: "Project Sans", system-ui, sans-serif;
    --sf-heading--family: "Project Sans", system-ui, sans-serif;
    --sf-display--family: "Project Sans", system-ui, sans-serif;
  }
}
```

Las reglas `@font-face` de Inter permanecen en `core.css`, pero el navegador solo descarga un archivo de fuente si se utiliza para mostrar texto. Si ninguna familia menciona Inter, sus archivos no se descargarán.

Para mantener Inter y añadir un sistema de escritura que no cubra, coloca la nueva fuente inmediatamente después de Inter en la lista. El navegador usa cada fuente para los glifos que contiene. Así, el texto latino y cirílico se mantiene en Inter y el árabe pasa a la segunda fuente:

```css
@font-face {
  font-family: "Project Arabic";
  src: url("/assets/fonts/project-arabic.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

@layer project {
  :root {
    --sf-text--family: "Inter Variable", "Project Arabic", "Inter Fallback", system-ui, sans-serif;
  }
}
```

Consulta [Texto predeterminado](/es/guide/size-and-type/default-text/) para conocer las variables y los estilos que el núcleo asigna a párrafos, listas y títulos sin clases.

## Longitud de línea

La escala de anchos se expresa en caracteres: `--sf-measure-20`, `-28`, `-36`, `-44`, `-52`, `-64`, `-80` y `-96`. Un carácter equivale a la mitad del tamaño de letra principal (`--sf-measure--char`) y cada nivel equivale a N caracteres. Con texto de 16 px, los anchos son 160, 224, 288, 352, 416, 512, 640 y 768 px. Se ajustan con la densidad compacta, la pantalla móvil y el tamaño de letra del navegador para conservar la longitud de línea en caracteres.

| Nivel | Uso |
|:---|:---|
| `--sf-measure-20` | Menú estrecho y valores breves como fechas, números y códigos |
| `--sf-measure-28` | Valores medios como nombres o teléfonos |
| `--sf-measure-36` | Menú de mayor anchura |
| `--sf-measure-44` | Lista, panel o formulario flotante, ayuda emergente, referencia o etiqueta, panel `1/2` y valores largos como rutas, correos electrónicos o direcciones |
| `--sf-measure-52` | Formulario flotante ancho, diálogo de pregunta, área de notificaciones o panel `1` |
| `--sf-measure-64` | Panel `2` y saludo de un chat |
| `--sf-measure-80` | Ventana con formulario o columna de lectura |
| `--sf-measure-96` | Ventana ancha o columna de lectura ancha |

Las utilidades `measure-narrow`, `measure` y `measure-wide` limitan la columna de lectura a 52, 80 y 96 caracteres (consulta [Longitud de línea](/es/utilities/typography/text-max-width/)). Para cualquier otro nivel, usa `w-measure-*` o `max-w-measure-*` (consulta [Ancho](/es/utilities/sizes/width/)). Los campos pueden dimensionarse según el valor: `short` para 20 caracteres, `medium` para 28 y `long` para 44 (consulta [Ancho de los campos de texto](/es/components/forms/inputs/#ancho)).

## Enlaces

Un enlace sin clases utiliza `--sf-link`. Al pasar el puntero, pulsarlo o visitarlo utiliza `--sf-link-hover`, `--sf-link-active` o `--sf-link-visited` (consulta [Roles de servicio](/es/guide/colour/colour-roles/#roles-auxiliares)). El subrayado se separa del texto en `--sf-a3`. El contorno de foco se conserva para poder navegar con el teclado (consulta [Foco](/es/guide/size-and-type/focus/)).

## Nombres de variables

Las escalas de texto utilizan un guion doble en `--sf-text--size-*`, `--sf-text--height-*` y `--sf-title--height-*`. Conserva esta notación en tu código.

## Véase también

- [Roles de servicio](/es/guide/colour/colour-roles/#roles-auxiliares) describe los colores de enlaces y foco.
- [Flujo del texto](/es/guide/size-and-type/spacing/#flujo-del-texto) explica el ritmo de la página.
- [Escala de la interfaz: `0`, `1/4`, `1/3`, `1/2`, `1`…`8`](/es/guide/utilities/values/#escala-de-la-interfaz-0-1-4-1-3-1-2-1-8) describe las utilidades `text-N`.
- [Texto predeterminado](/es/guide/size-and-type/default-text/) describe los estilos del núcleo para elementos sin clases.
- [Valores de tamaño vertical](/es/guide/size-and-type/vertical-sizing/) enumera el tamaño de letra y la altura de línea de cada nivel.
