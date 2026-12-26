---
title: "Lista de notificaciones"
description: "Abre las notificaciones desde la campana de la cabecera. Muestra el recuento de pendientes, agrupa los avisos por día y permite filtrar los que están sin leer o marcarlos todos como leídos."
---

# Lista de notificaciones

Usa la lista para eventos que se producen en ausencia del usuario, como un nuevo pedido, una reseña o una copia de seguridad fallida. La campana de la cabecera cuenta los avisos sin leer y abre un panel agrupado por día. Marca las novedades con «Nuevo». Abrir una fila la marca como leída y «Marcar todas como leídas» afecta a toda la lista.

## Ejemplo

Abre una fila: desaparece «Nuevo» y disminuye el contador de la campana. «Sin leer» muestra solo las pendientes. Pulsa fuera para cerrar el panel y en la campana para volver a abrirlo.

:::example {id="recipes/notifications/overview" label="Notificaciones" preview=sandbox log="sf-list-open change" log_console=true log_open=false}
:::

## Cuándo usarlo

- Los eventos ocurren sin intervención del usuario, que debe poder consultarlos aunque no estuviera presente.
- Debe ser posible leer los avisos más tarde.

Para confirmar una acción que el usuario acaba de realizar, como guardar o eliminar, muestra una [notificación](/es/smart/feedback/toast/) en una esquina. Si se necesita resolver una incidencia, añádela a [Requiere atención](/es/recipes/notify/dashboard/) en el panel de indicadores.

## Estados

Si todavía no hay notificaciones, explica qué aparecerá en la lista. Si solo se ha vaciado el filtro «Sin leer», ofrece volver a todas. La campana muestra el recuento de pendientes. Durante la carga se ven los esqueletos de las filas.

:::example {id="recipes/notifications/states" label="Estados" preview=sandbox}
:::

## En el móvil

En el móvil, las notificaciones se abren en un panel a pantalla completa. El selector «Todas / Sin leer» ocupa todo el ancho. Abre el ejemplo a pantalla completa y elige el ancho de un móvil.

:::example {id="recipes/notifications/phone" label="Móvil" preview=sandbox}
:::

## Densidad

En el panel de administración, `data-sf-density="compact"` reduce un nivel las filas, el control segmentado y los botones.

:::example {id="recipes/notifications/density" label="Densidad" preview=sandbox}
:::

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Campana | [Botón con icono](/es/smart/actions/icon-buttons/) | `icon="notifications"`, `appearance="ghost"` y `scheme="on-surface"`. `badge-count` muestra el recuento de avisos sin leer y `badge-label` lo expresa con palabras. |
| Panel | [Panel emergente](/es/smart/overlays/popover/) | Coloca la campana en `slot="trigger"` y el panel en `slot="content"`, con `width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))"` y `placement="bottom-end"`. Sitúa la campana al final de la fila. El componente emergente no corrige por sí solo su posición, y esta colocación permite que quepa en la pantalla del móvil. |
| Cabecera del panel | Título `h2` y [botón](/es/smart/actions/buttons/) | «Marcar todas como leídas» con `appearance="ghost"`, `scheme="on-surface"` y `size="1/2"`. Se desactiva cuando no quedan avisos sin leer. |
| Filtro | [Control segmentado](/es/smart/actions/segmented/) | `size="1/2"` y `full-width`. En «Sin leer», `count`. |
| Filas | [Lista](/es/smart/content/list/) | `group-by="day"` y `size="1/2"`. En cada fila, `text` indica el evento, `supporting` aporta el contexto y `date` completa la configuración. Usa `badge: {text: 'Nuevo', tone: 'info'}` para las filas sin leer. |
| Desplazamiento | Contenedor | `max-h-g4 overflow-auto` mantiene fija la cabecera y permite desplazar las filas. |

## Accesibilidad

- La campana tiene el nombre «Notificaciones» y anuncia el número de pendientes, por ejemplo «3 sin leer».
- El panel es un diálogo con título. `Escape` lo cierra y devuelve el foco a la campana.
- Añade una palabra que el lector de pantalla pueda anunciar para distinguir los avisos sin leer.
- Cada fila ocupa una parada de `Tab`. `Enter` abre el destino del aviso.

## Buenas prácticas

:::example {id="recipes/notifications/do-dont" label="Buenas prácticas"}
:::

- **Cuenta solo los avisos sin leer.** Un «128» que siempre acumula avisos antiguos deja de llamar la atención. El recuento debe llegar a cero al leerlos todos.
- **Describe el evento en la fila.** Usa un título como «Nuevo pedido 1042» y reserva la segunda línea para el contexto. «Notificación» o «Mensaje del sistema» no identifican el suceso.
- **Identifica las novedades con una palabra.** «Nuevo» también se reconoce en blanco y negro y con un lector de pantalla.
- **Conserva el historial en una lista.** Los avisos de una esquina desaparecen automáticamente y el usuario podría perderse los que aún no ha leído.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Lista de notificaciones», versión ui-1ed6b6c9a040.
Reglas:
1. Campana — sf-button-icon icon="notifications" appearance="ghost" scheme="on-surface" aria-label="Notificaciones"; badge-count — recuento de avisos sin leer, badge-label — el mismo recuento con palabras; 0 — sin distintivo.
2. Panel — sf-popover label="Notificaciones" placement="bottom-end" width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))": campana en slot="trigger", panel en slot="content". Campana — último elemento de la fila, en su extremo final: el panel emergente no corrige su posición para quedar dentro de la pantalla, esta colocación permite que quepa en el móvil.
3. Cabecera del panel: h2 class="flex-1 m-0 text-1 weight-medium" y sf-button appearance="ghost" scheme="on-surface" size="1/2" «Marcar todas como leídas» (disabled, si no quedan avisos sin leer); debajo sf-segmented size="1/2" full-width «Todas / Sin leer» con count.
4. Filas — sf-list group-by="day" size="1/2" dentro de un contenedor max-h-g4 overflow-auto: text — qué ha ocurrido, supporting — a qué se refiere, date — ISO; sin leer — badge {text: 'Nuevo', tone: 'info'}.
5. sf-list-open: abrir el evento y marcarlo como leído; actualiza el recuento badge-count y count.
6. Resultado de una acción del usuario — sf-toast, fuera de esta lista. -->
<sf-popover label="Notificaciones" placement="bottom-end" width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))">
  <sf-button-icon slot="trigger" icon="notifications" appearance="ghost" scheme="on-surface" badge-count="2" badge-label="2 sin leer" aria-label="Notificaciones"></sf-button-icon>
  <div slot="content" class="flex flex-col">
    <div class="flex items-cross-center gap-2 p-x-2 p-top-2 p-bottom-1">
      <h2 class="flex-1 m-0 text-1 weight-medium">Notificaciones</h2>
      <sf-button appearance="ghost" scheme="on-surface" size="1/2" text="Marcar todas como leídas"></sf-button>
    </div>
    <div class="p-x-2 p-bottom-1">
      <sf-segmented size="1/2" full-width aria-label="Notificaciones que se mostrarán" value="all" items='[{"value":"all","label":"Todas"},{"value":"unread","label":"Sin leer","count":2}]'></sf-segmented>
    </div>
    <div class="max-h-g4 overflow-auto p-x-1 p-bottom-1">
      <sf-list id="notifications" label="Notificaciones" group-by="day" size="1/2" empty-text="No hay avisos sin leer"></sf-list>
    </div>
  </div>
</sf-popover>
<script type="module">
  await customElements.whenDefined('sf-list');
  document.querySelector('#notifications').setItems({items: [
    {id: 'n1', text: 'Nuevo pedido 1042', supporting: 'Ana Beltrán · 34,90 €', icon: 'shopping_bag', date: '2026-11-10T09:41:00+03:00', badge: {text: 'Nuevo', tone: 'info'}},
    {id: 'n2', text: 'Pedido pagado 1039', supporting: 'Óscar Sáez · 67,50 €', icon: 'payments', date: '2026-11-09T11:30:00+03:00'},
  ], options: {hasMore: false}});
</script>
```

## Véase también

- [Panel de indicadores](/es/recipes/notify/dashboard/) para las incidencias que requieren atención
- [Eliminar un elemento](/es/recipes/remove/delete/) con una notificación que ofrece «Deshacer»
