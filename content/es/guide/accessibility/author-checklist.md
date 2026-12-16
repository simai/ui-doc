---
title: "Lista de comprobación para autores"
description: "Revisa los encabezados, las etiquetas, el idioma, los colores, los formularios, la ampliación y el uso del teclado antes de publicar tu sitio."
---

# Lista de comprobación para autores

SIMAI Framework se ocupa de los componentes. Usa esta lista para revisar las decisiones que te corresponden como autor del sitio. Haz las comprobaciones en las páginas terminadas, con el contenido que vas a publicar.

## Estructura y texto

- La página tiene un solo encabezado `h1`. Los demás siguen una jerarquía sin saltos de nivel.
- El elemento `<html>` tiene un atributo `lang`. Cada fragmento escrito en otro idioma tiene su propio `lang`.
- La página tiene una región principal `<main>` a la que puede apuntar el enlace «Saltar al contenido» que añade el núcleo.
- El texto de cada enlace indica su destino. Sustituye expresiones como «aquí» o «más información» por un texto que tenga sentido por sí solo.
- Los botones que solo muestran un icono tienen un nombre accesible mediante `aria-label`.

## Imágenes y contenido multimedia

- En las imágenes informativas, el atributo `alt` comunica la información que aporta la imagen. En las decorativas, déjalo vacío (`alt=""`).
- Los vídeos tienen subtítulos y los audios tienen transcripción.
- Si algo empieza a moverse automáticamente y continúa más de cinco segundos, hay un botón para pausarlo.

## Color

- En ambos temas, los colores personalizados mantienen una relación de contraste de al menos 4,5:1 para el texto normal y 3:1 para el texto grande y los bordes de los controles.
- La información que se expresa mediante el color también aparece en el texto. Por ejemplo, cada estado tiene un nombre y cada error tiene un mensaje.

## Formularios

- Todos los campos tienen una etiqueta visible que sigue a la vista cuando se empieza a escribir.
- Los mensajes de error aparecen junto al campo correspondiente y explican qué ha ocurrido y cómo corregirlo.
- Los campos obligatorios se pueden identificar sin depender de un asterisco de color.

## Ampliación y pantallas estrechas

- Con el texto al 200 % y una anchura de 320 px, la página se puede leer sin desplazamiento horizontal.
- Al ampliar la página, las columnas **pasan a la línea siguiente**. Una columna de ancho fijo puede comprimir el texto contiguo hasta dejar una sola letra por línea. Comprueba su legibilidad incluso si no aparece una barra de desplazamiento.
- Con el espaciado amplio, el texto se mantiene visible y sin solapamientos. Comprueba una altura de línea de 1,5 veces el tamaño de letra, un espacio entre párrafos de 2 veces ese tamaño, un espaciado entre letras de 0,12 y entre palabras de 0,16.

## Teclado

- Todas las acciones que se realizan con el ratón están disponibles con el teclado. El orden al pulsar Tab coincide con el de lectura.
- El foco se ve en todo momento, incluso cuando hay una cabecera fija.
- Al cerrar un diálogo, el foco vuelve al control que lo abrió.

## Prueba final

- Completa las tareas principales usando solo el teclado.
- Escucha la página con un lector de pantalla como VoiceOver o NVDA.
- En las [preferencias de visualización](/es/guide/accessibility/display-settings/), selecciona texto al 200 %, amarillo sobre negro y espaciado amplio. Recorre de nuevo las páginas con esos ajustes.
