---
title: "Niveles de un diseño"
description: "Cómo se divide un diseño en página, secciones y componentes, y qué tipos de nodo incluye el Framework."
---

# Niveles de un diseño

Este capítulo presenta los niveles de responsabilidad de un diseño, el concepto de tipo de nodo y los tipos integrados del Framework.

## Tres niveles de responsabilidad

El diseño se lee de arriba abajo.

| Nivel | Responsabilidad | Límite |
|:---|:---|:---|
| **Página** | Delimita un documento y proporciona el contenedor general | No se inserta dentro de otra página |
| **Sección** | Agrupa un tema de la página: introducción, ventajas, resultados o contacto | No obtiene datos ni ejecuta acciones |
| **Componente** | Representa un elemento concreto de una sección, como un botón, una tarjeta o un campo | No controla los componentes vecinos |

Para elegir un nivel:

- Para agrupar elementos contiguos que comparten un tema, utiliza una **sección**.
- Si un grupo con el mismo tema se repite en varias páginas, guárdalo como un [**bloque**](/es/guide/layouts/building/block/), es decir, una plantilla de Recipe.
- Para un elemento de interfaz reutilizable, elige un **componente** del catálogo.
- Si el elemento tiene comportamiento y estado, utiliza un **componente inteligente** (consulta [Componentes inteligentes y compuestos en el diseño](/es/guide/layouts/building/smart-component/#contrato-declarativo)).

Evita envolver cada párrafo en su propia sección. El anidamiento adicional complica el documento sin aportar estructura útil.

Por ejemplo, una sección de una página de catálogo contiene un título y dos columnas: una para los filtros y otra para las tarjetas de productos. El botón que restablece los filtros sigue siendo un componente. Este es el documento de esa estructura:

:::code {src="../../../../../examples/guide/layout-inspector/assets/catalog.es.json" lang="json" title="Página, sección y columnas del catálogo"}
:::

## Tipo de nodo

Cada nodo tiene un **tipo**, cuyo contrato define los datos y ajustes que acepta, sus slots, el renderizado y los recursos necesarios. El contrato se declara en el [**manifiesto del tipo**](/es/guide/layouts/reference/type-manifest/). El conjunto de manifiestos forma el **registro de tipos**. El Framework rechaza los nodos de tipos desconocidos.

El nombre de un tipo incluye un espacio de nombres y un nombre, por ejemplo `layout.section`, `content.paragraph`, `smart.button` o `project.product-card`.

## Tipos integrados

El Framework incluye tipos básicos que permiten construir una página completa sin definir tipos propios:

| Tipo | Uso | Renderizado |
|:---|:---|:---|
| `layout.page` | Raíz del documento, slot `default` | `<main>` |
| `layout.section` | Sección temática, slot `default` | `<section>` |
| `layout.columns` | Columnas, slot `columns`, ajuste `columns` entre 1 y 12 | Cuadrícula de columnas |
| `layout.container` | Parte de una sección con ancho propio, slot `default` | `<div>` contenedor |
| `layout.grid` | Cuadrícula de bloques (así se llama en el catálogo): celdas iguales, slot `default`, por defecto tres columnas en todas las pantallas con separación 5; un bloque que no dibuja nada no recibe celda | `<div>` con cuadrícula |
| `layout.spacer` | Espacio vertical, ajuste `size` entre 1 y 8 | `<div>` vacío |
| `layout.area` | Espacio de autoría dentro de la distribución | `<div>` |
| `content.heading` | Título de nivel 1–6 con texto estructurado | `<h1>`–`<h6>` |
| `content.paragraph` | Párrafo con texto estructurado | `<p>` |
| `layout.regions`, `layout.region` | [Regiones con nombre](/es/guide/layouts/building/slots/#regiones-de-la-página) de la página | Puntos de referencia como `header`, `main` y `aside` |
| `layout.scope` | Padre común para conectar componentes mediante rutas (consulta [Componentes compuestos en el diseño](/es/guide/layouts/building/composite-smart-component/)) | `<sf-composition-scope>` |
| `element.button`, `element.button-icon`, `element.badge`, `element.icon` | Botón (enlace con aspecto de botón si recibe `href`), botón de icono, insignia e icono | `<sf-button>`, `<sf-button-icon>`, `<sf-badge>`, `<sf-icon>` |
| `form.form`, `form.input`, `form.textarea`, `form.checkbox`, `form.switch`, `form.select`, `form.button-submit` | Formulario que envuelve sus bloques (con `method` igual a `post` o `get`) y sus campos. Si un campo no tiene etiqueta, se utiliza su nombre (`name`, `phone`, `email` o `message`) o «Campo» en el idioma del documento | `<form>`, `<sf-input>`, `<sf-input-textarea>`, `<sf-checkbox>`, `<sf-switch>`, `<sf-dropdown>` y `<sf-button>` para enviar |

En el catálogo del editor no hay dos bloques con el mismo nombre, y la búsqueda
por nombre inserta exactamente ese bloque: `layout.grid` es «Cuadrícula de
bloques», `form.select` es «Lista desplegable» y `form.textarea` es «Campo
de varias líneas».

La variante `accent` de `layout.section` aplica el fondo `accent` con `bg-primary color-on-primary`. Su texto utiliza los roles `on-primary`.

La lista completa con los valores permitidos está en el registro de tipos (`distr/core/contracts/composition-types.v1.json` de la distribución `ui`).

Cada nodo de un tipo integrado lleva el atributo `data-sf-composition-id` con su identificador. El editor lo utiliza para localizarlo en el lienzo (consulta [Lienzo y capa de edición](/es/guide/layouts/editor/overview/#lienzo-y-capa-de-edición)). Los nodos inteligentes se renderizan con la etiqueta del componente, sin este atributo. Si un tipo propio debe poder seleccionarse en el editor, su renderizador añade el atributo.

Datos y ajustes de los tipos integrados:

| Tipo | Campos del nodo | Variantes de `presentation` |
|:---|:---|:---|
| `layout.page` | Slot `default` | — |
| `layout.section` | Slot `default` | Preajustes `surface` y `contrast`, modificadores `contained` y `spacious` |
| `layout.columns` | `props.columns`: entero entre 1 y 12. El slot `columns` admite de 1 a 12 hijos | Modificadores `equal` y `responsive` |
| `content.heading` | `data.level`: de 1 a 6. `data.content`: texto estructurado. `props.align` y `props.hidden`: configurables por tamaño de pantalla | — |
| `content.paragraph` | `data.content`: texto estructurado. `props.align` y `props.hidden`: configurables por tamaño de pantalla | Modificadores `lead` y `muted` |

Los slots `default` y `columns` aceptan nodos de las categorías `layout`, `content` y `smart`.

Salida de los renderizadores integrados:

- `layout.columns` (1.1.0) utiliza la cuadrícula de SIMAI Framework: `<div class="sf-composition-columns grid gap-4 grid-col-N" data-composition-columns="N">`. Cada hijo del slot `columns` se envuelve en `<div class="sf-composition-column">` y constituye una columna. Puedes ajustar `columns` y `gap` por pantalla: `"columns": {"xs": 1, "md": 2}` produce `grid-col-1 md:grid-col-2`. Un número como `"columns": 2` se aplica también en móviles. Para colocar varios nodos en una columna, agrúpalos en el slot `default` de una `layout.section` que sea hija de `columns`. Aquí la sección agrupa contenido relacionado. El número de hijos no tiene que coincidir con `columns`: con `columns: 2`, un tercer hijo se convierte en una tercera columna sin producir un diagnóstico.
- `presentation` se valida con el manifiesto del tipo. Los preajustes y modificadores de secciones y columnas no aparecen en el HTML. Los modificadores de párrafo sí generan utilidades: `lead` produce `text-large color-on-surface-variant` y `muted` produce `color-on-surface-variant`.
- `content.heading` y `content.paragraph` producen `<h1>`–`<h6>` y `<p>`. Sin ajustes no tienen clases y dependen de los estilos de texto predeterminados. `align` genera `text-start`, `text-center` o `text-end`; `hidden` genera `hidden` o `block`. Ambos admiten valores por pantalla: `"align": {"xs": "center", "md": "start"}` produce `text-center md:text-start`. Para las marcas y los enlaces, consulta [Texto estructurado](/es/guide/layouts/content-and-data/structured-text/).
- `layout.section` (1.2.0) sin ajustes genera un contenedor de página con espaciado: `<section class="p-y-8">` con las partes `frame` y `content` (consulta [Sección](/es/guide/layouts/building/section/)).
- `layout.page` siempre genera `<main>`. Si la página del proyecto ya tiene un `<main>`, utiliza `layout.section` u otro tipo como raíz del documento. La raíz no tiene por qué ser una página.
- Para las columnas, `render()` incluye `composition/layout` en `assets`. No hay un archivo con ese nombre en la distribución: el CSS de la página cumple esa función.

### Columnas en pantallas estrechas

Desde `layout.columns` 1.1.0, las columnas utilizan las utilidades de SIMAI Framework y no necesitan CSS propio. Un número en `columns` se aplica a todas las pantallas. Para que las columnas se apilen en móviles, especifica el valor para cada tamaño:

```text
"props": {"columns": {"xs": 1, "md": 3}, "gap": 4}
```

Los puntos de interrupción son los mismos que utilizan las utilidades (consulta [Ancho de pantalla y puntos de interrupción](/es/guide/utilities/conditions/)). `gap` sigue la [escala de espaciado](/es/guide/size-and-type/spacing-scale/). Los modificadores `equal` y `responsive` no aparecen en el HTML.
