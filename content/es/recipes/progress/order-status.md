---
title: "Estado de un pedido o una solicitud"
description: "Muestra la etapa actual con una lista vertical de estados y fechas. Señala los retrasos y las cancelaciones mediante un aviso superior y presenta el historial debajo."
---

# Estado de un pedido o una solicitud

Al consultar un pedido o una solicitud, el usuario quiere saber en qué etapa se encuentra, cuándo terminó cada etapa anterior, cuándo llegará la siguiente y por qué hay una demora o cancelación. Debajo puede consultar quién cambió qué. Las etapas describen la evolución del trámite y se muestran como información de solo lectura.

## Ejemplo

Elige la respuesta del servidor sobre el pedido. Si hay retraso o cancelación, aparece arriba un aviso con el motivo. La etapa de cancelación se marca como error y las etapas posteriores se muestran con una línea discontinua.

:::example {id="recipes/order-status/overview" label="Pedido n.º 48.215" preview=sandbox log="sf-list-timeline-navigate sf-list-timeline-expand" log_console=true log_open=false}
:::

## Cuándo usarlo

| Situación | Solución |
| :--- | :--- |
| El trámite sigue una secuencia fija de tres a seis etapas y el usuario espera la siguiente | Esta receta |
| Importan las fechas de las etapas completadas y las previstas | Este patrón, con una fecha bajo cada etapa |
| El propio usuario completa las etapas | [Finalización de compra](/es/recipes/edit/checkout/) o asistente por pasos |
| El servidor realiza la operación y se conoce su progreso | [Operaciones de larga duración](/es/smart/feedback/progress-run/) |
| Solo hay eventos, sin etapas | Una [Cronología de eventos](/es/smart/content/list-timeline/) |

## Variantes

### Pedido cancelado

Las etapas completadas conservan su estado. La etapa en la que se canceló el pedido se marca como error y su descripción indica el motivo. Las etapas posteriores se dibujan con línea discontinua porque ya no se alcanzarán. Un aviso encima explica la causa y los siguientes pasos.

:::example {id="recipes/order-status/variants" label="Pedido cancelado" preview=sandbox}
:::

### Solicitud en una tarjeta compacta

Si el estado es uno de varios elementos de una tarjeta de solicitud, muestra las etapas como puntos de menor tamaño.

:::example {id="recipes/order-status/variants-2" label="Solicitud de vacaciones" preview=sandbox}
:::

### Estados en la lista de pedidos

En la lista de pedidos, una [insignia](/es/components/feedback/badges/) tonal indica el estado. Las ocho etapas se agrupan por significado en cuatro colores. Usa advertencia cuando se requiera intervención, información durante el trámite, éxito tras la entrega y error para la cancelación. El texto identifica la etapa y el color lo refuerza. Para una categoría del catálogo, elige un color distinto de la paleta estática mediante `--sf-badge-background-color`, como en las [insignias con colores de la paleta](/es/components/feedback/badges/#color-de-la-paleta). Reserva los colores de estado para su función.

| Etapa | Color |
| :--- | :--- |
| Pendiente de pago, Devolución | `warning` |
| Pagado, En preparación, Entregado al transportista, En tránsito | `info` |
| Entregado | `success` |
| Cancelado | `error` |

:::example {id="recipes/order-status/list-badges" label="Lista de pedidos"}
:::

## Estados

:::example {id="recipes/order-status/states" label="Estados" preview=sandbox}
:::

## En el móvil

Las etapas y el historial se apilan. Las etapas mantienen la disposición vertical del escritorio. Abre el ejemplo a pantalla completa y elige el ancho de un teléfono.

:::example {id="recipes/order-status/phone" label="Móvil" preview=sandbox}
:::

## Densidad

La ficha del pedido en administración usa densidad compacta. `data-sf-density="compact"` en el elemento raíz reduce el tamaño de las etapas junto con los demás elementos.

:::example {id="recipes/order-status/density" label="Densidad" preview=sandbox}
:::

## Redacción

| Ubicación | Solución | Evita |
| :--- | :--- | :--- |
| Etapa | «Entregado al transportista» | «SHIPPED», «Estado 3» |
| Fecha de una etapa completada | «12 de noviembre, 15:40» | «12.11.2026 15:40:07» |
| Fecha prevista | «previsto para el 15 de noviembre» | «ETA 15.11» |
| Retraso | «La entrega se retrasa hasta el 17 de noviembre porque el almacén del transportista está lleno». | «Puede haber retrasos» |
| Cancelar | «Pedido cancelado el 12 de noviembre» · «Recibirás el reembolso en tu tarjeta en 3 días» | «Pedido anulado» |

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Etapas en una columna con la fecha debajo de cada una | [Pasos](/es/smart/navigation/steps/) | `layout="column"`, `items[].text`. Indica «previsto para…» en las fechas futuras |
| Completada, actual, pendiente, error, omitida | [Pasos](/es/smart/navigation/steps/) | `current`, `items[].state`: `error`, `skipped` |
| Etapas de solo lectura | [Pasos](/es/smart/navigation/steps/) | sin `navigation` |
| Estado representado por puntos en una tarjeta compacta | [Pasos](/es/smart/navigation/steps/) | `marker="dot"`, `size="1/2"` |
| Historial con autor, acción y fecha. Indica «antes → después» y contrae las series largas | [Cronología de eventos](/es/smart/content/list-timeline/) | `items[].actor`, `change`, `collapse` |
| Aviso de retraso o cancelación encima de las etapas | [Notificación](/es/smart/feedback/alert/) | `status="warning"` o `"error"`, con el motivo en `supporting-text` |
| Estado en la lista de pedidos y color propio para la categoría | [Insignias](/es/components/feedback/badges/) | `sf-badge--tonal` y la clase de estado. Para la categoría usa `--sf-badge-background-color: var(--sf-<tono>-50--alfa-24)` |

## Accesibilidad

- Expón las etapas como una lista numerada con el nombre «Estado del pedido». Identifica la etapa actual como el paso actual e incluye una palabra para cada estado: «completada», «actual», «pendiente», «error» u «omitida».
- Las etapas son informativas y quedan fuera del recorrido de tabulación.
- El historial es una lista con nombre. Cada marca temporal se lee como fecha completa.
- Coloca el aviso de retraso o cancelación antes de las etapas para que se lea primero sin mover el foco.

## Buenas prácticas

- **Destaca la cancelación.** Muestra arriba un aviso con el motivo y el destino del pago. Marca la etapa de cancelación como error.
- **Dibuja con línea discontinua las etapas futuras de un pedido cancelado.** Una etapa vacía podría dar a entender que aún se alcanzará.
- **Las etapas informan del progreso.** Sitúa las acciones sobre el pedido en botones independientes de la ficha.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Estado de un pedido o una solicitud», versión ui-1ed6b6c9a040.
Reglas:
1. Etapas — sf-steps layout="column" evita navigation; items[].text — fecha de finalización o «pendiente <fecha>».
2. current — índice de la etapa actual; todas completadas — current equivale al número de etapas.
3. Retraso: items[current].state = 'error', encima de las etapas sf-alert status="warning" con nueva fecha y motivo.
4. Cancelar: etapa de cancelación state: 'error' con el motivo en text, las siguientes state: 'skipped' (línea discontinua); encima de las etapas sf-alert status="error" «Pedido cancelado <fecha>» con el motivo y una explicación de, qué ocurrirá con el pago. Conserva los estados existentes.
5. En una tarjeta compacta — marker="dot" size="1/2".
6. Historial — sf-list-timeline: actor, time, title, text o change {label, before, after}; collapse para series.
7. En la lista de pedidos, el estado — insignia sf-badge sf-badge--tonal con una clase acorde con el significado del estado: requiere intervención — warning, en curso — info, entregado — success, cancelado — error. Sección — color de la paleta: --sf-badge-background-color: var(--sf-<tono>-50--alfa-24); --sf-badge-color: var(--sf-on-surface); evita códigos de color personalizados. -->
<sf-alert status="error" heading="Pedido cancelado el 12 de noviembre"
  supporting-text="Productos «Tetera de barro» se agotó en el almacén. Recibirás el reembolso en tu tarjeta en 3 días."></sf-alert>
<sf-steps layout="column" aria-label="Estado del pedido" current="1" items='[
  {"label":"Pedido recibido","text":"12 de noviembre, 10:14"},
  {"label":"Preparado en el almacén","text":"cancelado: producto agotado","state":"error"},
  {"label":"Entregado al transportista","state":"skipped"},
  {"label":"Recibido","state":"skipped"}]'></sf-steps>
<sf-list-timeline id="history" label="Historial del pedido" collapse="3"></sf-list-timeline>
<script type="module">
  const answer = await fetch('/api/orders/48215/history').then((response) => response.json());
  document.querySelector('#history').items = answer.items; // {id, icon, actor, time, title, text | change}
</script>
```

## Dónde se utiliza

- Ficha del pedido de una tienda Larena para compradores y gestores.
- Solicitudes del portal, como vacaciones, accesos o compras.

## Véase también

- [Finalización de la compra](/es/recipes/edit/checkout/)
- [Pasos](/es/smart/navigation/steps/), [Cronología de eventos](/es/smart/content/list-timeline/)
- [Elegir el tipo de mensaje](/es/recipes/notify/which-message/)
