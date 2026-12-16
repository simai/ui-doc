---
title: "Panel de indicadores"
description: "Ordena la portada del panel de administración: primero los asuntos pendientes, después tres o cuatro indicadores con comparaciones y, al final, la actividad reciente."
---

# Panel de indicadores

En la primera pantalla de una sección o del panel, responde primero a «¿Hay algún problema?» y después a «¿Cómo van las cosas?». Muestra arriba los asuntos que requieren atención y omite el bloque cuando no haya ninguno. Debajo, presenta tres o cuatro indicadores comparados con el período anterior. Colorea una tarjeta solo cuando cruza un umbral. Termina con la actividad reciente.

## Ejemplo

Pulsa «Renovar» para retirar la incidencia de la lista. Las tarjetas y «Abrir copias de seguridad» enlazan con sus informes. En el ejemplo, el registro muestra el destino.

:::example {id="recipes/dashboard/overview" label="Resumen de la tienda" preview=sandbox log="sf-list-attention-apply" log_console=true log_open=false}
:::

## Cuándo usarlo

- Sección que se consulta a diario para comprobar si hay problemas.
- Destaca unos pocos indicadores, hasta cuatro por fila.

Si el usuario necesita saber que se ha realizado la comprobación, aplica `empty="line"` a la lista. Cuando no haya incidencias, mostrará una línea discreta: «Todo está en orden».

Usa una tabla o un gráfico para comparar muchos datos de un período. Para los detalles de un único registro, consulta [Ficha de registro](/es/recipes/edit/record-card/).

## Estados

Reserva el espacio de las tarjetas durante la carga. Si el valor es cero, muestra el número: una tarjeta en blanco parece averiada. Oculta «Requiere atención» cuando no haya incidencias. Si falla el resumen, muestra un aviso para toda la vista.

:::example {id="recipes/dashboard/states" label="Estados" preview=sandbox}
:::

## En el móvil

En el móvil, distribuye las tarjetas de dos en dos, con «Requiere atención» encima y la actividad debajo. Abre el ejemplo a pantalla completa y elige el ancho de un móvil.

:::example {id="recipes/dashboard/phone" label="Móvil" preview=sandbox}
:::

## Densidad

Usa densidad compacta en el panel de administración. `data-sf-density="compact"` reduce un nivel las tarjetas, sus cifras y las filas de actividad.

:::example {id="recipes/dashboard/density" label="Densidad" preview=sandbox}
:::

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Título | [Encabezado de página](/es/smart/composite/page-header/) | `heading="Resumen"` y ruta de navegación de la sección resumida |
| Incidencias | [Requiere atención](/es/smart/feedback/list-attention/) | Directamente en la página para que la lista vacía no ocupe espacio. Cada incidencia incluye `status`, `title` y una acción `action`. |
| Indicadores | [Tarjeta de indicador](/es/smart/content/tile-metric/) | Dentro de `div.sf-tile-metric-grid`, define el ancho de columna con `--sf-tile-metric-min-width`. Aquí `var(--sf-f6)` distribuye cuatro tarjetas en dos filas de dos. `previous` y `period-text` muestran la comparación. `max`, `warning-at` y `error-at` definen el umbral. `href` conduce al informe. |
| Actividad | [Cronología](/es/smart/content/list-timeline/) dentro de una [tarjeta](/es/components/content/card/) | `size="1/2"` `density="compact"` `group="none"` |

## Accesibilidad

- Cada tarjeta enlaza con su sección de detalle. Su nombre accesible incluye etiqueta, valor y variación expresada en palabras: «Pedidos, 214, un 9 % menos que la semana pasada».
- Describe la dirección del cambio con palabras además del color y la flecha.
- «Requiere atención» es una lista con nombre accesible. El botón de cada fila describe su acción.
- Recorrido con el teclado: «Requiere atención», tarjetas en orden y actividad.

## Buenas prácticas

:::example {id="recipes/dashboard/do-dont" label="Buenas prácticas"}
:::

- **Usa el color como señal.** La tarjeta cambia de color cuando el valor cruza un umbral (`warning-at` y `error-at`). Si todas son verdes y dicen «Todo bien», el color pierde su utilidad.
- **Acompaña la cifra de una comparación.** «214 pedidos, un 9 % menos que la semana pasada» aporta un contexto que «214 pedidos» por sí solo no ofrece. Usa `better="down"` cuando una subida sea desfavorable, como ocurre con la carga, los errores o la cola.
- **Reúne las incidencias en una lista.** Coloca las más graves al principio de «Requiere atención». Una pila de avisos de colores empuja el contenido hacia abajo cada vez que aparece otra incidencia.
- **Limita cada fila a cuatro indicadores.** Un quinto dato encaja mejor en el informe detallado.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Panel de indicadores», versión ui-1ed6b6c9a040.
Reglas:
1. Orden: sf-header-page, sf-list-attention, una fila de tarjetas, actividad reciente.
2. sf-list-attention — en la página, fuera de una tarjeta: si no hay incidencias, se omite. Cada incidencia incluye status (error, warning, info), title, una sola action: {label, href} o {label, event}.
3. Tarjetas — sf-tile-metric en div.sf-tile-metric-grid, hasta cuatro; --sf-tile-metric-min-width: var(--sf-f6), para distribuir cuatro tarjetas en dos filas de dos. En cada una previous y period-text; para los límites — max, warning-at, error-at. Si una subida es desfavorable — better="down". status de forma manual — solo con hint que explique la incidencia. href — informe.
4. Actividad — sf-list-timeline size="1/2" density="compact" group="none" en section.sf-card con h2 class="m-0 text-1 weight-medium".
5. Evita acumular avisos sf-alert sobre la pantalla ni todos los indicadores en verde. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="Resumen"></sf-header-page>
    <sf-list-attention label="Requiere atención">
      <script type="application/json" data-sf-settings>{"items": [
        {"id": "backup", "status": "error", "title": "No se ha creado la copia de seguridad", "text": "Hoy, 04:00 · espacio insuficiente en disco", "action": {"label": "Abrir copias de seguridad", "href": "/backups/"}}
      ]}</script>
    </sf-list-attention>
    <div class="sf-tile-metric-grid" style="--sf-tile-metric-min-width: var(--sf-f6)">
      <sf-tile-metric label="Visitantes" value="12480" previous="11020" format="integer" period-text="respecto a la semana pasada" href="/reports/visitors/"></sf-tile-metric>
      <sf-tile-metric label="Pedidos" value="214" previous="236" format="integer" period-text="respecto a la semana pasada" href="/reports/orders/"></sf-tile-metric>
      <sf-tile-metric label="Ingresos" value="12840" previous="11900" format="currency-EUR" period-text="respecto a la semana pasada" href="/reports/revenue/"></sf-tile-metric>
      <sf-tile-metric label="Disco" value="91" max="100" format="integer" unit="GB" warning-at="80" error-at="95" hint="Espacio insuficiente para las copias de seguridad" href="/disk/"></sf-tile-metric>
    </div>
    <section class="sf-card" aria-labelledby="overview-events">
      <h2 id="overview-events" class="m-0 text-1 weight-medium">Actividad reciente</h2>
      <sf-list-timeline size="1/2" density="compact" group="none" label="Actividad reciente">
        <script type="application/json" data-sf-settings>{"items": [
          {"id": "e1", "time": "2026-11-10T11:42:00+03:00", "title": "Nuevo pedido 1042", "text": "34,90 €"}
        ]}</script>
      </sf-list-timeline>
    </section>
  </div>
</div>
```

## Véase también

- [Ficha de registro](/es/recipes/edit/record-card/)
- [Lista de notificaciones](/es/recipes/notify/notifications/) para los eventos dirigidos a la persona
