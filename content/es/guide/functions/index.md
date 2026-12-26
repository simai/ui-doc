---
title: "Funciones"
description: "Funciones de SIMAI Framework para los scripts de página: carga, idioma y formato, acciones, pantalla y preferencias del usuario. Cada función tiene su guía con un ejemplo."
---

# Funciones

Los scripts de una página pueden utilizar SIMAI Framework para esperar a que termine la carga, crear un elemento, mostrar una fecha en el idioma de la página, copiar texto, mostrar una notificación o conservar la posición de lectura en una lista. Cada guía explica qué hace la función, cómo llamarla y cuándo está disponible, e incluye un ejemplo interactivo. La [referencia de la API de JavaScript](/es/guide/connection/js-api/) enumera los miembros de `window.SF` por nivel.

## Carga e inicialización

Espera a que Loader esté listo, carga un componente, crea un elemento o define tu propio componente Smart.

- [Esperar a que Loader esté listo](/es/guide/functions/loading/ready/) — `SF.ready`
- [Carga bajo demanda](/es/guide/functions/loading/loader/) — `SF.Loader`
- [Esperar a que se defina un elemento](/es/guide/functions/loading/when-defined/) — `SF.whenDefined`
- [Crear un elemento](/es/guide/functions/loading/create/) — `SF.create`, `SF.createAsync`
- [Cargar la base de los componentes Smart](/es/guide/functions/loading/smart-base/) — `SF.loadSmartBase`, `SF.smartBaseReady`
- [Crear un componente Smart](/es/guide/functions/loading/smart/) — `SF.smart`
- [API de un conjunto de componentes](/es/guide/functions/loading/package/) — `SF.package`

## Texto, idioma y valores

Da formato a un valor en el idioma de la página, recupera un texto de un componente, inserta HTML externo o aplica una máscara a un campo.

- [Fechas, números y tamaños](/es/guide/functions/text/format/) — `SF.format`
- [Idioma de la página](/es/guide/functions/text/language/) — `SF.language`
- [Textos de un componente](/es/guide/functions/text/page-text/) — `SF.pageLanguage`, `SF.pageText`
- [HTML externo](/es/guide/functions/text/sanitize-html/) — `SF.sanitizeHtml`, `SF.safeHref`
- [Máscara de entrada](/es/guide/functions/text/mask/) — `SF.Mask`

## Acciones de la página

Copia texto, comunica el resultado de una operación o cambia el tema.

- [Copiar texto](/es/guide/functions/actions/copy-text/) — `SF.copyText`
- [Copiar código en línea](/es/guide/functions/actions/code-copy/) — `SF.codeCopy`
- [Notificaciones](/es/guide/functions/actions/notify/) — `SF.notify`, `SF.notifications`
- [Tema](/es/guide/functions/actions/theme/) — `SF.Loader.setTheme`, `SF.Loader.changeTheme`

## Pantalla y desplazamiento

Consulta el ancho de la página, conserva la posición de lectura en una lista o sitúa un panel junto a su elemento de anclaje.

- [Puntos de ruptura](/es/guide/functions/screen/breakpoints/) — `SF.breakpoints`
- [Posición de lectura](/es/guide/functions/screen/reading-position/) — `SF.readingPosition`
- [Posicionamiento respecto a un anclaje](/es/guide/functions/screen/position/) — `SF.Position`
- [Dispositivo: disposición y puntero](/es/guide/functions/screen/device/) — `SF.device`
- [Pulsación prolongada](/es/guide/functions/screen/long-press/) — `SF.longPress`

## Preferencias del usuario

Guarda la vista elegida por el usuario u ofrécele una selección de iconos.

- [Preferencias de vista](/es/guide/functions/person/preferences/) — `SF.Preferences`
- [Selección de iconos](/es/guide/functions/person/icons/) — `SF.icons`

## Funciones de los conjuntos

Cada conjunto de componentes (pro, view, chat, mail, editor, effects o chart) expone sus funciones a través de [`SF.package('<conjunto>')`](/es/guide/functions/loading/package/). Consulta la documentación del conjunto para conocer las funciones disponibles.
