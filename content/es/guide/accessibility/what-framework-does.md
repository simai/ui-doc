---
title: "Qué ofrece SIMAI Framework"
description: "Cómo gestiona SIMAI Framework el foco, el teclado, los roles, el tamaño del texto, el movimiento, el contraste y el idioma sin configuración adicional."
---

# Qué ofrece SIMAI Framework

Estas funciones están disponibles desde el primer momento. Las pruebas de SIMAI Framework comprueban su comportamiento en cada versión.

| Función | Cómo funciona |
|:---|:---|
| Tamaño del texto | El texto y los elementos se dimensionan en `rem`. Al cambiar el tamaño de letra del navegador o ampliar la página, el sitio se ajusta sin recortar el contenido. |
| Foco visible | Cada elemento al que se llega con Tab muestra un indicador de foco con `:focus-visible` y el color `--sf-focus` en ambos temas. |
| Teclado | Los componentes inteligentes se manejan con Tab, Intro, la barra espaciadora y Escape. Las flechas permiten desplazarse dentro de listas y menús. Consulta las teclas de cada uno en [Componentes](/es/guide/accessibility/components/). |
| Roles y nombres | Cada componente asigna su rol, nombre y estado (`aria-expanded`, `aria-pressed`, `aria-current`) y anuncia los cambios en una región con `role="status"`. |
| Temas de contraste del sistema | Con `forced-colors: active`, por ejemplo en los temas de contraste de Windows, los componentes conservan su forma, sus bordes y su indicador de foco usando los colores del sistema. |
| Reducción del movimiento | Tanto `prefers-reduced-motion` como la opción de detener el movimiento desactivan las animaciones, el desplazamiento automático y los efectos. |
| Aumento del contraste | Con `prefers-contrast: more`, los bordes sutiles y el texto secundario adoptan el color del texto principal. |
| Reducción de la transparencia | Con `prefers-reduced-transparency`, un fondo opaco sustituye los efectos de cristal y desenfoque. |
| Tema oscuro | Los colores se definen en pares con `light-dark()`. El tema sigue las preferencias del sistema o de la persona y conserva el contraste en ambas variantes. |
| Idioma | Los componentes eligen sus etiquetas según el atributo `lang` más cercano. El registro incluye once idiomas y admite traducciones personalizadas. |
| Escritura de derecha a izquierda | Los lados y los márgenes se definen con propiedades lógicas, de modo que la distribución se invierte con `dir="rtl"`. |
| Enlace para saltar al contenido | Si la página tiene una región principal y carece de enlace para saltar a ella, el núcleo añade uno al principio de `<body>`. |
| Preferencias de visualización | Con `SF.displaySettings` y el panel de [preferencias de visualización](/es/guide/accessibility/display-settings/) se puede ampliar el texto hasta el 200 %, elegir entre cinco esquemas de color y ajustar el espaciado, las imágenes y el movimiento. Las preferencias se guardan solo en el navegador de la persona. |

## Qué corresponde a quien crea el sitio

Solo quien crea el contenido conoce su significado. Le corresponde ordenar los encabezados, proporcionar alternativas de texto para las imágenes, redactar enlaces y mensajes de error que se entiendan, comprobar el contraste de los colores propios y asegurarse de que el contenido se redistribuya al ampliar la página. Consulta la [lista de comprobación para autores](/es/guide/accessibility/author-checklist/).

## Véase también

- [Superficies y accesibilidad](/es/guide/components/surfaces-and-accessibility/) — función de los bordes, la elevación y el color de los iconos en los componentes.
- [Contraste](/es/guide/colour/contrast/) — umbrales de contraste para texto y bordes.
