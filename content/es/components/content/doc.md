---
title: "Documentación"
description: "Aplica superficies auxiliares de la documentación técnica: ejemplo, origen, párrafo introductorio y fondos."
profile: reference
---

# Documentación

:badge[sf-doc]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

Este componente organiza los elementos auxiliares de una página de documentación técnica: la zona de demostración, el código fuente, el párrafo introductorio y los fondos que permiten apreciar la transparencia. Úsalo en la documentación y en catálogos de componentes. Para fichas de documentos dentro de una aplicación, combina superficies normales con controles de acción.

## Ejemplo

:::example {id="components/doc/overview" label="Zona de ejemplo"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: el bloque `sf-doc-example` con el contenido del ejemplo. Las clases de componente son independientes, y cada uno se aplica a su elemento:

- `sf-doc-example` — área de ejemplo: relleno, frontera, radio de superficie y margen interno. Si hay contenido antes de ella, obtiene un margen superior.
- `sf-doc-pair` — envoltura de un par «ejemplo y código fuente»: no permite que el contenido salga fuera de la anchura de la columna.
- `sf-doc-source` — bloque de código fuente en su superficie con desplazamiento.
- `sf-doc-lead` — párrafo introductorio.
- `sf-doc-checkerboard` y `sf-doc-stripes` — fondos auxiliares.
- `sf-doc-code` — solo una fuente monoespaciada para el fragmento de código incorporado: sin marca, márgenes ni reducción que proporcione el elemento `code`.
- Los nombres anteriores `.example`, `.source`, `.t-lead`, `.t-source`, `.bg-stripes`, `.bg-stripes-white`, `.bg-stripes-blue` y `.bg-checkered` del listado de liberación aún se dibujan; en la nueva marcación escriba las clases `sf-doc-*`.

El componente no tiene su propio JavaScript: la resaltado de código la realiza [Highlight](/es/components/content/highlight/), el copiado — [Clipboard](/es/components/actions/clipboard/).

## Variantes

### Introducción del texto

`sf-doc-lead` toma un párrafo en tamaño grande con color secundario: así se destaca el propósito del apartado antes del contenido detallado.

:::example {id="components/doc/lead" label="Primer párrafo"}
:::

### Resultado y código fuente

Dentro de `sf-doc-pair`, coloca `<pre class="sf-doc-source">` después de `sf-doc-example`. Las esquinas inferiores del ejemplo y las superiores del código fuente pasan a ser rectas y los dos bloques forman una sola unidad visual.

:::example {id="components/doc/source-pair" label="Ejemplo y código fuente"}
:::

### Fondo de trabajo

`sf-doc-checkerboard` — fondo ajedrecista, en el que se observa la transparencia de la imagen o el color; `sf-doc-stripes` — fondo rayado que marca una zona de servicio o vacía. Ambos fondos se construyen a partir de niveles de superficie y se leen en ambas temáticas.

:::example {id="components/doc/patterns" label="Fondo ajedrecista y rayado"}
:::

## Accesibilidad

- El componente solo proporciona: títulos, etiquetas y el orden de lectura está definido por el marcado de la página.
- El código largo se desplaza dentro del bloque; déle una etiqueta o encabezado visible si en la página hay varios ejemplos.
- Fondo auxiliar decorativo: no transmita el sentido que se debe leer.
- En modo de alta contraste, los áreas y los fondos obtienen un borde del color del sistema, y el patrón se reemplaza por el fondo del sistema.

## Clases

| Tipo | Clases |
| :--- | :--- |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

La tabla muestra cómo se define el aspecto del componente. Los modificadores asignan valores a las variables y el componente los lee. Estas variables son internas y tanto sus nombres como su funcionamiento pueden cambiar. Para personalizar el aspecto del proyecto, usa los tokens compartidos. Para modificar en profundidad el aspecto de un componente Smart, usa su plantilla (consulta [Variables del componente](/es/guide/components/what-is/#variables-del-componente)). El valor predeterminado procede de la regla base del bloque (`.sf-doc`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-doc-pattern-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-doc-stripes`: `var(--sf-surface-area)` | `background-image` |

## Véase también

- [Resaltado de código](/es/components/content/highlight/)
- [Copiar al portapapeles](/es/components/actions/clipboard/)
