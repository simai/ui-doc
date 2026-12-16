---
title: "Formularios: fondo y agrupación"
description: "Dónde colocar un formulario, qué apariencia elegir para los campos y cómo agruparlos, alinearlos y ajustar su ancho."
---

# Formularios: fondo y agrupación

Un formulario toma el fondo de la página, la tarjeta o el panel lateral que lo contiene. Utiliza campos con borde y separa los grupos con espacio y un título. Este formulario breve ilustra las reglas de la página.

## Ejemplo

:::example {id="guide/colour/forms/page" label="Formulario breve en la página"}
:::

Observa cómo se construye:

- El formulario está directamente bajo el título de la página, sin tarjeta ni fondo propios. Consulta [Dónde colocar el formulario](#dónde-colocar-el-formulario).
- Todos los campos tienen borde. Consulta [Qué apariencia de campo elegir](#qué-apariencia-de-campo-elegir).
- El espacio entre campos es pequeño y antes de los botones es mayor. Un grupo único no necesita título. Consulta [Espaciado y grupos](#espaciado-y-grupos).
- El código es más corto que el nombre y su campo también. Consulta [Filas y ancho](#filas-y-ancho).

## Dónde colocar el formulario

Coloca un formulario breve con un solo propósito (crear un proyecto, iniciar sesión o enviar una solicitud) directamente en la página, como en el ejemplo anterior. Una tarjeta alrededor añadiría un borde sin separar contenidos distintos.

Las secciones de configuración se modifican de forma independiente. Coloca cada sección en una tarjeta con título. Utiliza un único grupo de botones para el formulario, debajo de la última tarjeta.

:::example {id="guide/colour/forms/cards" label="Página de configuración con una tarjeta por sección"}
:::

Los paneles laterales y los diálogos ya delimitan el contenido. Dentro de ellos, separa los grupos mediante títulos y, si hace falta, una línea.

:::example {id="guide/colour/forms/panel" label="Formulario en un panel lateral"}
:::

En una región gris, como una columna lateral o un fondo secundario, coloca el formulario dentro de una tarjeta. Consulta [Fondos](/es/guide/colour/surfaces/).

:::example {id="guide/colour/forms/do-place" label="Dónde colocar el formulario"}
:::

## Qué apariencia de campo elegir

El campo con borde es la opción predeterminada en cualquier formulario y superficie. Su contorno se distingue sobre fondos blancos, grises y de color.

Reserva el campo relleno (`appearance="filled"`) para la búsqueda y los filtros sobre una tabla o lista, y solo sobre una superficie blanca: página, tarjeta o panel emergente. El relleno se confunde con una región gris, un contenedor gris o un fondo de color.

:::example {id="guide/colour/forms/filter" label="Filtros sobre una tabla"}
:::

Utiliza la misma apariencia de campo en todo el formulario.

:::example {id="guide/colour/forms/do-field" label="Cómo elegir la apariencia del campo"}
:::

## Espaciado y grupos

| Elementos que se separan | Espaciado |
|:---|:---|
| Campos del mismo grupo | `--sf-space-1` (`gap-1`) |
| Opciones de una misma pregunta | `--sf-space-1/2` (`gap-1/2`) |
| Título de un grupo y primer campo | `--sf-space-1` |
| Grupos entre sí, y último grupo y botones | `--sf-space-3` (`gap-3`) |
| Tarjetas de secciones | `--sf-space-3` (`gap-3`) |

El espaciado utiliza tokens y se reduce automáticamente al aumentar la [densidad](/es/guide/size-and-type/density/). Si hay varios grupos, añade un título a cada uno. Evita enmarcarlos. Para una pregunta con opciones (botones de opción, casillas o las partes de una fecha o dirección), utiliza `fieldset` sin borde y escribe la pregunta en `legend`. Puedes añadir una línea junto al título para separar grupos dentro de un panel lateral, un diálogo o una sola tarjeta.

:::example {id="guide/colour/forms/do-groups" label="Cómo agrupar los campos"}
:::

## Filas y ancho

Coloca en una fila solo partes de una misma respuesta, como nombre y apellido, ciudad y código postal o fecha inicial y final. El ancho sugiere la longitud esperada. Utiliza campos cortos para códigos postales o identificadores (`w-e6`, 8rem), medianos para fechas o teléfonos (`w-f6`, 16rem) y el ancho de la columna para nombres, correos y direcciones. Limita la columna a `max-w-h0` (40rem). Define el ancho en el contenedor del campo: `<div class="w-e6"><sf-input …></sf-input></div>`. Coloca la etiqueta encima del campo para mantener la lectura alineada también en el teléfono.

:::example {id="guide/colour/forms/widths" label="Filas y ancho"}
:::

:::example {id="guide/colour/forms/do-widths" label="Cómo distribuir los campos en filas"}
:::

En el teléfono, las filas pasan a una sola columna. Las etiquetas permanecen sobre los campos, las tarjetas conservan sus márgenes interiores y los botones quedan al final.

## Comprueba el formulario

- **Ubicación.** Coloca el formulario en la página, una tarjeta de sección o un panel lateral. Si la región es gris, utiliza una tarjeta. El formulario comparte el fondo. [Dónde colocar el formulario](#dónde-colocar-el-formulario)
- **Campos.** Utiliza campos con borde. Reserva los rellenos para búsqueda y filtros sobre una tabla. [Qué apariencia de campo elegir](#qué-apariencia-de-campo-elegir)
- **Espaciado.** Usa `gap-1` entre campos y `gap-3` entre grupos y antes de los botones. [Espaciado y grupos](#espaciado-y-grupos)
- **Grupos.** Si hay varios, dales un título. Evita bordes alrededor de los grupos y usa `fieldset` sin borde para una pregunta con opciones. [Espaciado y grupos](#espaciado-y-grupos)
- **Ancho.** Ajusta el campo a la longitud de la respuesta y limita la columna a 40rem. Coloca en la misma fila solo partes de una respuesta. [Filas y ancho](#filas-y-ancho)
- **Teléfono.** Utiliza una columna, con las etiquetas sobre los campos y los botones al final. [Filas y ancho](#filas-y-ancho)

## Véase también

- [Formulario de configuración](/es/recipes/edit/settings-form/) muestra una página de configuración completa.
- [Fondos](/es/guide/colour/surfaces/) describe las superficies.
- [Campo de texto](/es/smart/forms/inputs/) describe las apariencias del campo.
- [Tarjeta](/es/components/content/card/)
