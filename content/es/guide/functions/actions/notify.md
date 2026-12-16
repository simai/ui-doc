---
title: "Notificaciones"
description: "Usa SF.notify y SF.notifications para mostrar avisos de página con estado, título, texto, acciones y duración."
---

# Notificaciones

Llama a `SF.notify` para informar de que se ha guardado un cambio, se ha enviado un mensaje o ha fallado una operación. Los avisos comparten un área en el borde de la ventana y se ponen en cola para evitar solapamientos. Con `SF.notifications` puedes configurar el área y consultar el historial.

## Uso

```js
const handle = SF.notify({status: 'success', title: 'Cambios guardados', text: 'Ya están visibles para todos.'});
SF.notify('Enlace copiado');         // Una cadena proporciona el texto del aviso.
handle.close();

SF.notifications.configure({placement: 'top-end', max: 3});
SF.notifications.history();          // Hasta 50 avisos, del más reciente al más antiguo.
```

| Parámetro | Función |
|:---|:---|
| `status` | Admite `neutral` (predeterminado), `info`, `success`, `warning` y `error`. Un valor desconocido se trata como `neutral`. |
| `title`, `text` | Título y texto del aviso. Debes proporcionar al menos uno. |
| `action` | Añade un botón con `{label, onSelect(record)}`. El aviso se cierra al pulsarlo. |
| `actions` | Añade dos botones mediante la lista `[{label, onSelect}, …]`. |
| `duration` | Tiempo de visualización en milisegundos. Con `0`, el aviso permanece hasta que se cierre. El valor predeterminado es de 5 segundos, salvo para advertencias y errores, que permanecen hasta su cierre. |
| `icon` | Sustituye el icono del estado por uno propio. |
| `key` | Agrupa los avisos con la misma clave e incrementa el contador del aviso visible. Sin clave, se agrupan si coinciden el estado, el título y el texto. |
| `source` | Identifica el origen del aviso en el historial. |
| `silent` | Con `true`, registra el aviso y emite su evento sin mostrarlo. |

`SF.notify` devuelve `{id, close()}`. Usa `SF.notifications.configure({placement, max})` para elegir la esquina (`top-start`, `top-end`, `bottom-start` o `bottom-end`, predeterminada) y el número máximo de avisos visibles (4 de forma predeterminada). `close(id)` cierra un aviso e `history()` devuelve registros con la estructura `{id, status, title, text, source, time}`.

## Disponibilidad

La API está disponible en cuanto se ejecuta `core.js`. La primera llamada carga el componente que muestra los avisos.

## Ejemplo

Los botones generan avisos con tres estados distintos. El tercero incluye una acción. El registro muestra el evento `sf-notification` antes de que aparezca cada aviso y también registra cuándo se pulsa la acción.

:::example {id="guide/functions/notify" label="Notificaciones" preview=sandbox log_console=true}
:::

## Casos especiales

- Si faltan el título y el texto, `SF.notify` devuelve `null` y escribe una advertencia en la consola.
- Antes de mostrar el aviso, se emite el evento `sf-notification` en el documento con el registro en `detail`. Un centro de notificaciones puede guardarlo y cancelar el evento con `preventDefault()`. En ese caso, el aviso queda registrado sin aparecer en pantalla.
- Los lectores de pantalla anuncian los errores de inmediato. Los demás estados se anuncian cuando el lector puede hacerlo sin interrumpir.
- El temporizador se detiene mientras el puntero o el foco se encuentran en el aviso.

## Véase también

- [Avisos de la página](/es/components/feedback/toast/#avisos-de-la-página) describe su aspecto y sus parámetros.
- [Ventanas y paneles](/es/guide/smart-components/layers/) explica cómo se sitúa el área de avisos por encima de las ventanas.
