---
title: "Cuadro de entrada del chat"
description: "Campo para enviar preguntas y archivos: envío con Intro, contador de caracteres y etiquetas con el progreso de carga o los errores de cada archivo."
---

# Cuadro de entrada del chat

:badge[sf-chat-composer]{variant=outline scheme=on-surface size=1/2} :badge[1.3.1]{variant=outline scheme=on-surface size=1/2}

El cuadro de entrada permite escribir un mensaje y adjuntar archivos. El campo de texto crece hasta ocho líneas. Pulsa Intro para enviar o Mayús+Intro para insertar un salto de línea. El componente valida los archivos y comunica la selección. La aplicación los sube y decide cuáles acepta. Usa este componente para construir un chat a medida. La ventana de chat ya lo incluye.

**Componente del conjunto `chat`.** Se distribuye con [SIMAI Chat](/es/sets/chat/) (`simai/ui-chat`, npm `@simai-studio/chat`) bajo la licencia [Pro](/es/sets/licence/). El conjunto tiene su propio ciclo de versiones. El ejemplo y la referencia corresponden a la versión del conjunto que carga este sitio. La insignia muestra la versión del componente. Consulta las versiones de todos sus componentes en [Chat](/es/sets/chat/#versión-del-conjunto).

## Ejemplo

:::example {id="smart-components/chat-composer/overview" label="Campo vacío con archivos"}
:::

## Marcado

Define los límites en el marcado con `maxlength`, `attachments`, `accept`, `max-files` y `max-bytes`. La aplicación pasa el texto y las etiquetas de los archivos mediante propiedades.

- `placeholder` — sugerencia en un campo vacío, `maxlength` — límite de longitud.
- `attachments` permite archivos, `accept` lista las extensiones separadas por comas, `max-files` y `max-bytes` limitan el número y el tamaño.
- `value` — texto del campo: el atributo establece el valor inicial, la propiedad lee y escribe este valor, como si el texto fuera introducido manualmente.
- `files` contiene las etiquetas de los archivos con el formato `[{id, localId, name, bytes, progress, error}]`. Durante la carga, `progress` toma valores entre 0 y 1. El campo `error` indica si el servidor ha rechazado el archivo.

## Variantes

### Archivos

Los archivos se añaden haciendo clic, arrastrando o pegando. El campo verifica la extensión según `accept`, el tamaño según `max-bytes` y el número según `max-files`, excluyendo los ya cargados; los rechazos se enumeran debajo del campo, los aceptados pasan al evento `attach`. El chip muestra el nombre, el tamaño, el progreso de carga, el error del servidor en la segunda línea y el botón «Eliminar archivo».

:::example {id="smart-components/chat-composer/files" label="Archivo listo, en proceso de carga y rechazado"}
:::

## Estados

### A la espera de una respuesta

Mientras espera respuesta, `busy` convierte «Enviar» en «Detener espera»: pulsar Enter con texto no envía nada, y la sugerencia bajo el campo explica el porqué. «Detener espera» devuelve el foco al campo.

:::example {id="smart-components/chat-composer/busy" label="Respuesta en curso"}
:::

### Entrada deshabilitada

`disabled` deshabilita la entrada de texto, por ejemplo hasta que se obtenga el consentimiento. El botón de envío también queda deshabilitado si el campo está vacío, hay un archivo en proceso de carga o el mensaje supera el límite de `maxlength`.

:::example {id="smart-components/chat-composer/disabled" label="Campo deshabilitado"}
:::

## Uso

### Conexión

```html
<sf-chat-composer maxlength="4000" attachments accept=".pdf,.docx" max-files="5" max-bytes="10485760"></sf-chat-composer>
```

### Enviar y limpiar el campo

El campo no carga nada y no se limpia a sí mismo después de la entrega: el host llama a `clear()` cuando recibe el mensaje. La acción `setFiles(files)` realiza lo mismo que la propiedad `files`.

```js
const composer = document.querySelector('sf-chat-composer');
composer.addEventListener('sf-chat-composer-submit', async (event) => {
  event.preventDefault();
  if (await send(event.detail.text, event.detail['attachment-ids'])) composer.clear();
});
composer.addEventListener('sf-chat-composer-attach', (event) => upload(event.detail.files));
composer.addEventListener('sf-chat-composer-detach', (event) => remove(event.detail.id));
composer.files = [{id: 'att_1', name: 'Contrato.pdf', bytes: 48213}];
```

En el ejemplo, el host «envía» un mensaje después de una pausa breve, lo muestra encima del campo y activa `clear()`; también «carga» los archivos adjuntos y los devuelve en forma de chips.

:::example {id="smart-components/chat-composer/send" label="Enviar y limpiar el campo" preview=sandbox log="sf-chat-composer-submit sf-chat-composer-attach sf-chat-composer-detach" log_open=true}
:::

### Contador de caracteres

Después del 80 % de `maxlength` aparece el contador de caracteres; cuando se supera el límite, el marco y el contador se vuelven rojos y el envío queda bloqueado.

### Apariencia

Variables abiertas: `--sf-chat-composer-background-color`, `--sf-chat-composer-border-color`, `--sf-chat-composer-hint-color` y `--sf-chat-composer-height`. Los chips de los archivos se dibujan mediante clases del grupo `sf-chat-attachment…`.

## Accesibilidad

- El elemento raíz es `form`. El campo tiene el nombre accesible «Mensaje» y el contador de caracteres proporciona su descripción. La región dinámica anuncia los cambios al cruzar un umbral.
- Los errores de validación de archivos y los errores del servidor que aparecen en las etiquetas se anuncian mediante `role="alert"`. La indicación bajo el campo utiliza una región dinámica con prioridad baja.
- Al navegar con el teclado, el contorno del campo indica el foco. En pantallas táctiles, los botones miden 44 px y se oculta la indicación sobre la tecla Intro.
- Pulsar Intro durante la composición de texto con un editor de métodos de entrada (IME) no envía el mensaje.

## Referencia de la API

Esta referencia se genera a partir del manifiesto del componente del paquete `chat` en la versión `chat-1b76c55e12c8`, que usa SIMAI Framework `ui-22467e65a6a9`. Se actualiza con cada versión. Para corregir una descripción, modifica el manifiesto.

Cada atributo tiene una propiedad equivalente en camelCase. Por ejemplo, `search-placeholder` corresponde a `searchPlaceholder`. La propiedad de `template` se llama `templateName`.

|  |  |
| :--- | :--- |
| Etiqueta | `<sf-chat-composer>` |
| Finalidad | Lugar donde se escribe la pregunta y se añaden archivos: al presionar Enter se envía, Shift+Enter realiza un salto de línea, el conjunto mediante IME nunca se interrumpe, la tecla de envío se convierte temporalmente en «detener espera» durante el tiempo de espera de la respuesta, y los archivos solo se informan — la aplicación los carga; los indicadores de los archivos regresan a través de `files`. |
| Contrato | `smart.chat-composer`, versión `1.3.1` |
| Distribución | conjunto `chat` (`SF_BOOT_CONFIG.packages.chat`) |
| [Ciclo de vida](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | experimental: la API puede cambiar entre versiones |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | `host-required` |

### Atributos

- `template` — `string`, por defecto `default`, valores: `default`. Nombre del conjunto de marcado; `default` — incorporado.
- `root-class` — `string`, por defecto vacío. Clases CSS propias para el elemento dibujado.
- `root-style` — `string`, por defecto vacío. Estilos propios para el elemento dibujado, por ejemplo `max-width: 20rem`.
- `placeholder` — `string`. Vacío — el campo toma el valor «Pregunte algo».
- `maxlength` — `integer`, por defecto `4000`, valores: desde 1. `bootstrap.limits.message_chars`.
- `max-files` — `integer`, por defecto `5`, valores: desde 1.
- `max-bytes` — `integer`, por defecto `0`, valores: desde 0. 0 — el tamaño no se verifica.
- `accept` — `string`, por defecto vacío. Extensiones separadas por comas, por ejemplo `.pdf,.docx`.
- `attachments` — `boolean`, por defecto `false`. Se pueden agregar archivos.
- `busy` — `boolean`, por defecto `false`. Espera respuesta: «Enviar» se convierte en «Detener espera».
- `queue` — `boolean`, por defecto `false`. Mientras se está respondiendo, el mensaje del texto se envía igualmente: la aplicación lo mantiene hasta el final de la respuesta. El mensaje con archivos espera, como antes.
- `disabled` — `boolean`, por defecto `false`. No se puede escribir, por ejemplo, hasta que no se obtenga el consentimiento.
- `no-stop` es de tipo `boolean` y su valor predeterminado es `false`. Oculta el botón de detención mientras se genera la respuesta. Úsalo si la aplicación ya ofrece este control en otro lugar.
- `value` es de tipo `string` y empieza vacío. Contiene el borrador del mensaje. Al asignarlo, el campo crece igual que al escribir. El atributo establece el texto inicial y la propiedad permite leer el contenido actual.
- `files` — `array` de `object`, por defecto `[]`. Chips en el formato en que lo conoce la aplicación: propiedad, acción `set-files` o isla JSON.

### Métodos

- `setFiles(args: object)` — devuelve `object`. Chips, como propiedad `files` (acción `set-files`).
- `clear()` — devuelve `object`. Limpia el campo y la advertencia (acción `clear`).
- `focus(options?: object)` devuelve `null`. Mueve el foco al campo de texto. El elemento base delega el foco en ese campo.

### Eventos

Todos los eventos llegan al elemento mismo y luego se propagan. El verbo en el nombre del evento lo explica el diccionario general: [Nombres y palabras comunes](/es/guide/smart-components/names/). Los eventos básicos del componente se enumeran en el capítulo [Modelo de componente → Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

- `sf-chat-composer-submit` — `detail`: `{ text: string, attachmentIds: array }`. Envía el texto sin espacios iniciales ni finales y los identificadores de los archivos listos. Mientras se espera una respuesta, el envío solo se permite con la opción queue y para mensajes de texto sin adjuntos. Cancelar el evento conserva el aviso.
- `sf-chat-composer-stop` — no transmite nada. Presionaron «Detener espera».
- `sf-chat-composer-attach` — `detail`: `{ files: array, rejected: array }`. Los archivos se proponen mediante un botón, arrastrando o pegado; los rechazados por tipo, tamaño o cantidad, cada uno con su causa respectiva.
- `sf-chat-composer-detach` — `detail`: `{ id: any, name?: string }`. Presionaron «Eliminar archivo» en el chip.
- `sf-chat-composer-retry` — `detail`: `{ id: any, name?: string }`. Al presionar «Reintentar» en el chip que no se cargó: el host envía el archivo nuevamente (`id` — `id` del chip, de lo contrario su `localId`).

### Accesibilidad

- Rol: formulario (`form`).
- Nombre accesible: interno.
- Teclas: `Enter`, `Shift+Enter`, `Tab`.
- Foco: el campo tiene un nombre accesible. El contador lo describe y aparece al superar el 80 % del límite. Una región dinámica de prioridad baja anuncia solo los cambios de umbral. Los archivos rechazados generan un aviso con role=alert. Al pulsar Intro mientras se espera una respuesta, se explica por qué no se envió el mensaje o, si se activó queue, que se enviará al terminar la respuesta. «Dejar de esperar» devuelve el foco al campo.

### Marcado mínimo

```html
<sf-chat-composer maxlength="4000" attachments accept=".pdf,.docx" max-files="5"></sf-chat-composer>
```

### Código fuente

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-composer`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-composer/rule.js#name=cl-chat-composer`

## Véase también

- [Mensaje de chat](/es/sets/chat/chat-message/) — un mensaje de la lista.
- [Ventana de chat](/es/sets/chat/chat-window/) — ventana completa en el puerto del host.
- [Cronología](/es/smart/content/list-feed/): lista en la que se inserta el mensaje.
