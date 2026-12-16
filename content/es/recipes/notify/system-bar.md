---
title: "Barra de avisos del sistema"
description: "Comunica incidencias que afectan a todo el producto, como problemas de licencia, espacio, disponibilidad o mantenimiento. Destaca el aviso más grave sobre la cabecera y agrupa el resto en «N más»."
---

# Barra de avisos del sistema

Algunos avisos afectan a cualquier página del producto: una licencia próxima a caducar, un disco casi lleno, un sitio sin respuesta o una intervención programada. Coloca una barra sobre la cabecera con el aviso más grave y un botón para resolverlo. «N más» despliega los demás. Mantén la barra mientras persista la causa.

## Ejemplo

Selecciona la respuesta del servidor. La barra destaca el mensaje más grave y adopta el color correspondiente. «3 más» despliega los demás avisos y «Leído» descarta la advertencia.

:::example {id="recipes/system-bar/overview" label="Panel del servidor" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-minimize" log_console=true log_open=false}
:::

## Cuándo usarlo

| Qué ha ocurrido | Dónde comunicarlo |
| :--- | :--- |
| Incidencias del producto o del servidor que requieren actuar: licencia, espacio en disco o sitio sin respuesta | Barra sobre la cabecera |
| Estado de una sola página o sección, como el modo de solo lectura o los registros ocultos por un filtro | [Aviso](/es/smart/feedback/alert/) al principio de la página |
| Resultado de una acción del usuario, por ejemplo guardar o enviar | [Notificación emergente](/es/smart/feedback/toast/) |
| Eventos del día y quién hizo cada acción | Centro de notificaciones en el menú de administración |

La barra permanece mientras persista la causa. Si el disco sigue lleno, el aviso sigue visible. Reserva un mecanismo específico para el consentimiento de cookies. Consulta [Elegir el tipo de mensaje](/es/recipes/notify/which-message/) para los demás casos.

## Variantes

### Mantenimiento programado

Anuncia el mantenimiento con antelación mediante un aviso informativo. «Leído» lo oculta durante un día como máximo. Una hora antes del inicio vuelve a mostrarse y ya no se puede descartar. Pulsa «Leído» y adelanta el reloj del ejemplo.

:::example {id="recipes/system-bar/variants" label="Mantenimiento programado" preview=sandbox log="sf-alert-bar-acknowledge" log_console=true log_open=false}
:::

## Estados

Cada estado usa la misma barra con una lista distinta. Mientras el servidor no haya entregado la lista, la barra permanece oculta. Cuando aparece sobre la cabecera, conserva la posición del contenido inferior.

- **Todo en orden.** Con la lista vacía, omite la barra y deja libre su espacio. No hace falta otro mensaje de confirmación.
- **Primera vista.** Si el servidor incluye la lista en el HTML, la barra aparece desde el principio. Si la lista llega después, la barra aparece entonces y el lector de pantalla la anuncia.
- **Estado desconocido.** Si falla la consulta, registra el fallo en el registro de la página. Un error de carga no justifica mostrar una incidencia del producto.

:::example {id="recipes/system-bar/states" label="Estados" preview=sandbox}
:::

## En el móvil

Los botones pasan debajo del texto y se alinean con su inicio. Deja debajo del último botón tanto espacio como encima del icono. Abre el ejemplo a pantalla completa y prueba el ancho de un móvil.

:::example {id="recipes/system-bar/phone" label="Móvil" preview=sandbox}
:::

## Densidad

En el panel de administración, la barra sigue la densidad de la pantalla: `data-sf-density="compact"` en la raíz reduce un nivel el texto, los campos y los botones junto con los demás componentes.

:::example {id="recipes/system-bar/density" label="Densidad" preview=sandbox}
:::

## Redacción

| Situación | Solución | Evita |
| :--- | :--- | :--- |
| Licencia | «La licencia de SIMAI Pro caduca el 30 de noviembre. A partir de esa fecha dejarás de recibir actualizaciones». · «Renovar» | «¡Atención! ¡La licencia!» |
| Disco | «El disco está ocupado al 98 %. Los sitios dejarán de guardar archivos y bases de datos». · «Liberar espacio» | «Error de disco» |
| Sitio | «tienda.example lleva 12 minutos sin responder». · «Abrir sitio» | «Sitio no disponible (código 502)» |
| Mantenimiento | «Mantenimiento programado el 16 de noviembre de 02:00 a 03:00, hora de Madrid. El panel no estará disponible». | «¡¡¡Mantenimiento técnico!!!» |
| Confirmación de lectura | «Leído» | «Marcar como visto» |

Describe el problema y sus consecuencias. El botón indica la acción que se puede realizar. Evita exclamaciones y códigos de error.

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Barra a todo el ancho sobre la cabecera, con un fondo destacado | [Barra de avisos del sistema](/es/smart/feedback/alert-bar/) | `size="1/2"` en el panel de administración y `size="1"` en el sitio. `label` da nombre a la región. |
| Primero el aviso de mayor gravedad | [Barra de avisos del sistema](/es/smart/feedback/alert-bar/) | `items[].level` ordena por `error`, `warning` y `info`. Dentro de cada nivel, usa `time` para mostrar primero los avisos recientes. |
| Botón de acción y «Leído» | [Barra de avisos del sistema](/es/smart/feedback/alert-bar/) | `action: {label, href}` y `acknowledge: {label: 'Leído'}` con botones de altura reducida |
| «N más» | [Barra de avisos del sistema](/es/smart/feedback/alert-bar/) | Aparece automáticamente cuando hay más de un aviso. |
| Un error permanece visible | [Barra de avisos del sistema](/es/smart/feedback/alert-bar/) | Para `level: 'error'`, muestra solo «Contraer». Omite «Leído» y el botón de cierre. |
| Ocultar durante un día el aviso de mantenimiento | Página | Con `sf-alert-bar-acknowledge`, guarda el vencimiento: un día como máximo y siempre hasta una hora antes del inicio. |
| Selector del ejemplo | [Control segmentado](/es/smart/actions/segmented/) | Solo sirve para probar los estados. |

## Accesibilidad

- La barra es una región llamada «Avisos importantes» (`label`). No se anuncia durante la carga inicial de la página.
- Si aparece después, anuncia los errores de inmediato y los demás mensajes sin interrumpir. Conserva el foco donde estaba.
- Con el teclado, recorre el botón de acción, «Leído», «N más» y «Contraer». Intro y la barra espaciadora activan el control. Esc cierra la lista «N más» y devuelve el foco al botón.
- Expresa la gravedad con palabras como «Error» y «Advertencia», además del color.

## Buenas prácticas

- **Una sola barra por producto.** Destaca el aviso más grave y agrupa los demás en «N más».
- **Reserva la barra para el estado del producto.** Usa una notificación emergente para respuestas a una acción, como «Guardado» o «No se ha enviado».
- **Mantén visibles los errores.** Mientras el disco siga lleno, la barra solo podrá contraerse.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Barra de avisos del sistema», versión ui-1ed6b6c9a040.
Reglas:
1. sf-alert-bar — solo el estado de todo el producto, que requiere una acción; permanece visible, mientras persista la causa. Página — sf-alert, respuesta a una acción — sf-toast.
2. Una barra sobre la cabecera; size="1/2" en el panel de administración, size="1" en el sitio; label="Avisos importantes".
3. items: {id, level: error|warning|info, text, source, time, action: {label, href}, acknowledge: {label: 'Leído'}}. Primero — el más grave, los demás en «Más N».
4. Los errores no tienen acknowledge: solo se pueden contraer.
5. Mantenimiento programado: con sf-alert-bar-acknowledge ocultar hasta min(ahora + 24 h, inicio − 1 h); desde una hora antes del inicio — mostrar sin acknowledge.
6. Texto — qué ha sucedido y cuáles son las consecuencias; botón — verbo de acción. Evita «!» y códigos de error. -->
<sf-alert-bar id="system-bar" size="1/2" label="Avisos importantes"></sf-alert-bar>
<script type="module">
  const HOUR = 3600000;
  const bar = document.querySelector('#system-bar');
  const start = Date.parse('2026-11-16T02:00:00+01:00');
  const hiddenUntil = Number(localStorage.getItem('work-hidden-until') || 0);
  const soon = Date.now() >= start - HOUR;
  const work = {id: 'work', level: 'info', text: 'El 16 de noviembre, de las 02:00 a las 03:00 hora de Madrid: mantenimiento programado: el panel no estará disponible.'};
  bar.items = [
    {id: 'disk', level: 'error', text: 'Ocupación del disco: 98 %: los sitios dejarán de guardar archivos y bases de datos.', source: 'Servidor', action: {label: 'Liberar espacio', href: '/server/disk'}},
    {id: 'licence', level: 'warning', text: 'La licencia de SIMAI Pro caduca el 30 de noviembre.', action: {label: 'Renovar', href: '/licence'}, acknowledge: {label: 'Leído'}},
    ...(soon ? [work] : Date.now() >= hiddenUntil ? [{...work, acknowledge: {label: 'Leído'}}] : []),
  ];
  bar.addEventListener('sf-alert-bar-acknowledge', (event) => {
    if (event.detail?.id === 'work') localStorage.setItem('work-hidden-until', String(Math.min(Date.now() + 24 * HOUR, start - HOUR)));
  });
</script>
```

## Dónde se utiliza

- Panel del servidor de SIMAI Pro: licencia, disco o sitio sin respuesta.
- Panel de administración de Larena: licencia, período de prueba o mantenimiento programado.
- Sitios de clientes: mantenimiento e interrupciones, `size="1"`.

## Detalles de implementación

«N más» despliega la lista debajo de la barra y desplaza el contenido hacia abajo dentro del flujo de la página. Para muchos eventos que se leerán más tarde, usa el centro de notificaciones superpuesto.

## Véase también

- Componente [Barra de avisos del sistema](/es/smart/feedback/alert-bar/)
- [Elegir el tipo de mensaje](/es/recipes/notify/which-message/)
- [Aviso](/es/smart/feedback/alert/) y [Notificación emergente](/es/smart/feedback/toast/)
