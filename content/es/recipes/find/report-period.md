---
title: "Período de un informe"
description: "Selecciona el período de un informe en un solo campo, con un intervalo predefinido o dos fechas. En una reserva, utiliza campos distintos para la llegada y la salida."
---

# Período de un informe

Elige el período del informe mediante una opción como «7 días» o «Mes pasado», o introduce tus propias fechas. Un solo campo recoge el inicio y el fin del período. Utiliza dos campos cuando cada fecha corresponda a una decisión distinta, como la llegada y la salida en un hotel.

## Ejemplo

El informe de pedidos de la tienda aparece en la administración de Larena. Abre «Período» y selecciona una opción rápida o dos fechas en el calendario para recalcular las cifras. «Por días», «Por semanas» y «Por meses» cambian la agrupación.

:::example {id="recipes/report-period/overview" label="Informe de pedidos" preview=sandbox log="sf-input-date-change change" log_console=true log_open=false}
:::

## Cuándo usarlo

| Situación | Solución |
| :--- | :--- |
| Informe, registro de actividad o filtro de una lista por fechas | Un campo de período con opciones rápidas, como en este ejemplo |
| Reserva en la que el huésped decide por separado la llegada y la salida | Dos campos de fecha. La salida debe ser posterior a la llegada. Muestra «3 noches» bajo los campos |
| Una fecha | [Selector de fecha](/es/smart/forms/datepicker/) sin `range` |
| Solo un mes o un año | `context="month"` o `context="year"` |

Ofrece «Hoy», «Ayer», «7 días», «30 días», «Este mes» y «Mes pasado». La opción inicial es «7 días». Evita «Esta semana» en este informe, porque el lunes apenas tendría datos.

## Variantes

### Llegada y salida

Elige una fecha de llegada. La primera salida disponible será el día siguiente y bajo los campos aparecerá el número de noches.

:::example {id="recipes/report-period/variants" label="Reserva de habitación" preview=sandbox log="sf-input-date-change" log_console=true log_open=false}
:::

## Estados

:::example {id="recipes/report-period/states" label="Estados del período" preview=sandbox}
:::

## En el móvil

Abre el primer ejemplo con el ancho de un teléfono y pulsa el campo. El período se elige en un panel inferior. Los días de la semana quedan fijos, los meses se apilan y en la parte inferior aparecen el período seleccionado y «Listo».

## Densidad

La administración utiliza densidad compacta para los informes. El sitio de reservas utiliza la densidad normal.

:::example {id="recipes/report-period/density" label="Normal y compacta" preview=sandbox}
:::

## Redacción

- Llama «Período» al campo del informe y «Llegada» y «Salida» a los de la reserva.
- Utiliza opciones rápidas breves, como «7 días» y «30 días».
- El mensaje de error indica el límite y cómo proceder. «Elige un período máximo de un año. Para consultar dos años, abre el resumen».
- El estado vacío indica qué hacer. «Amplía el período o elige “Mes pasado”».
- Bajo las fechas de la reserva, escribe la unidad, por ejemplo, «3 noches».

## Componentes utilizados

| Elemento | Componente | Configuración |
| :--- | :--- | :--- |
| Período | [Selector de fecha](/es/smart/forms/datepicker/) | `range` con `start-value` y `end-value`. Se puede escribir con el formato de fecha del idioma. Los fines de semana aparecen en rojo |
| Festivos y traslados | [Calendario](/es/smart/forms/datepicker/) | `holidays` son los días especiales del sitio `{date, kind, name?}`: `holiday` y `day-off` con el color de día libre, `working-day` con el de día laborable; cada uno con un punto bajo el número y su nombre bajo la cuadrícula; Framework no incluye calendarios de países |
| Opciones rápidas | [Selector de fecha](/es/smart/forms/datepicker/) | La propiedad `presets` contiene elementos `{id, label, relative}` con etiquetas breves como «7 días» y «30 días». `preset="last-7-days"` |
| Agrupación del informe | [Control segmentado](/es/smart/actions/segmented/) | «Por días», «Por semanas» y «Por meses», a la misma altura que el campo |
| Límite | [Selector de fecha](/es/smart/forms/datepicker/) | `max-date` indica el día de hoy. Usa `invalid` y `error-message` cuando el período sea demasiado largo |
| Cifras del informe | [Tarjeta de indicador](/es/smart/content/tile-metric/) | `label` y `value`. `aria-live` anuncia el resultado |
| Llegada y salida | [Selector de fecha](/es/smart/forms/datepicker/) | Dos campos. Al elegir la llegada se establece `min-date` para la salida |

## Accesibilidad

Recorrido con el teclado:

1. Usa Tab para llegar al campo. Puedes escribir las fechas con el formato del idioma, por ejemplo, «08/11/2026 – 14/11/2026». Alt+↓ o el botón del calendario abre el selector.
2. El selector muestra primero las opciones rápidas y después la cuadrícula de días. Las flechas recorren los días y RePág y AvPág cambian el mes. Pulsa Entrar para elegir el inicio y de nuevo para elegir el fin. Esc cierra el selector y devuelve el foco al campo.
3. Las cifras actualizadas se anuncian automáticamente y el mensaje de error se lee como descripción del campo.

| Elemento | Qué anuncia el lector de pantalla | Origen |
| :--- | :--- | :--- |
| Campo | «Período, del 8 al 14 de noviembre de 2026» | `label`, valor |
| Día del calendario | «Sábado, 15 de noviembre, fin de semana» | selector de fecha |
| Nuevo cálculo | «Pedidos: 217» | región `aria-live="polite"` |
| Número de noches | «3 noches» | Línea con `role="status"` |

## Buenas prácticas

:::example {id="recipes/report-period/do-dont" label="Buenas prácticas" preview=sandbox}
:::

- **Usa un campo para el período del informe.** Usa dos cuando las fechas se elijan por separado, como la llegada y la salida.
- **El informe solo incluye fechas hasta hoy.** Establece `max-date` en el día de hoy para evitar que se seleccionen días futuros sin datos.
- **El campo de solo lectura conserva el calendario cerrado.** El usuario puede leer el valor directamente.

## Bloque para el asistente de IA

```html
<!-- Receta SIMAI Framework «Período de un informe», versión ui-1ed6b6c9a040.
Reglas:
1. Período del informe — un campo sf-input-date range con label="Período"; entrada por teclado con el formato de fecha del idioma (locale).
2. Opciones rápidas del informe — propiedad presets: Hoy, Ayer, 7 días, 30 días, Este mes, Mes pasado ({id, label, relative}); por defecto preset="last-7-days". «Esta semana» omitir.
3. max-date — hoy; período superior a un año — invalid y error-message con indicaciones sobre, cómo continuar.
4. Agrupación del informe — sf-segmented «Por días / Por semanas / Por meses» junto al campo.
5. Cifras del informe en la región aria-live="polite"; nuevo cálculo — marcadores de posición de su mismo tamaño; vacío — sf-empty-state kind="nothing-found".
6. Reserva — dos campos sf-input-date «Llegada» y «Salida»; al elegir la llegada se establece min-date la salida a partir del día siguiente; debajo de los campos — número de noches con la unidad.
7. Densidad compacta en la administración — data-sf-density="compact". -->
<div data-sf-density="compact">
  <sf-input-date range label="Período" presets="today,yesterday,last-7-days,last-30-days,this-month,last-month" preset="last-7-days" locale="es"></sf-input-date>
  <sf-segmented aria-label="Agrupación del informe" value="day" items="day::Por días|week::Por semanas|month::Por meses"></sf-segmented>
  <div aria-live="polite">
    <sf-tile-metric label="Pedidos" value="217"></sf-tile-metric>
    <sf-tile-metric label="Ingresos" value="9504.60" unit="€"></sf-tile-metric>
  </div>
</div>
<script>
  document.querySelector('sf-input-date[range]').presets = [
    {id: 'today', label: 'Hoy', relative: 'today'}, {id: 'yesterday', label: 'Ayer', relative: 'yesterday'},
    {id: 'last-7-days', label: '7 días', relative: 'last-7-days'}, {id: 'last-30-days', label: '30 días', relative: 'last-30-days'},
    {id: 'this-month', label: 'Este mes', relative: 'this-month'}, {id: 'last-month', label: 'Mes pasado', relative: 'last-month'}];
</script>
```

## Dónde se utiliza

| Producto | Pantalla |
| :--- | :--- |
| Panel de administración de Larena | informes de pedidos, registro de actividad y filtro por fechas |
| Sitios de hoteles en Larena y Bitrix | reservas con llegada y salida |
| SIMAI Pro | registros y exportaciones de un período |

## Detalles de implementación

El calendario marca los fines de semana. Por defecto son sábado y domingo. Usa `weekend` para configurarlos.

## Véase también

- [Selector de fecha](/es/smart/forms/datepicker/): configuración del campo y del calendario
- [Control segmentado](/es/smart/actions/segmented/): agrupación del informe
- [Resumen](/es/recipes/notify/dashboard/): ubicación de las cifras del informe
