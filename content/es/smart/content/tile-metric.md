---
title: "Tarjeta de indicador"
description: "Destaca una cifra en un panel con su etiqueta, valor, variación durante un periodo, límite con escala y estado con una explicación breve."
---

# Tarjeta de indicador

:badge[sf-tile-metric]{variant=outline scheme=on-surface size=1/2} :badge[1.6.4]{variant=outline scheme=on-surface size=1/2}

Esta tarjeta destaca una cifra en un panel de administración o una página de resumen: carga del servidor, espacio ocupado respecto de la cuota, visitas en comparación con la semana anterior, longitud de una cola o puestos de una licencia. Incluye la etiqueta, el valor y su unidad, la variación durante un periodo, un límite con su escala y un estado con una explicación breve.

Para varias cifras de un mismo registro, utiliza una [lista](/es/smart/content/list/) o una tabla en lugar de una fila de tarjetas.

## Ejemplo

:::example {id="smart-components/tile-metric/overview" label="Tarjetas de indicadores" preview=sandbox}
:::

## Marcado

La baldosa toma todo de los atributos. El número de página se transmite a `value` y cómo escribirlo con la palabra `format`:

```html
<sf-tile-metric label="Disco" value="45.3" max="100" format="unit-gigabyte"
  warning-at="80" error-at="95"></sf-tile-metric>
```

Coloca las tarjetas dentro de un contenedor con la clase `sf-tile-metric-grid`. La cuadrícula genera columnas de al menos `--sf-tile-metric-min-width` (14rem) y utiliza una sola columna en móviles.

```html
<div class="sf-tile-metric-grid">
  <sf-tile-metric label="Visitantes" value="12480" previous="11020"
    format="integer" period-text="La semana pasada."></sf-tile-metric>
  <sf-tile-metric label="Disco" value="45.3" max="100"
    format="unit-gigabyte"></sf-tile-metric>
</div>
```

`format` da formato al valor en el idioma de la página. Admite `number`, `integer`, `decimal-2`, `percent` (fracción entre 0 y 1), `compact` («1,2 millones»), `currency-RUB` y `unit-gigabyte`. Para otras unidades, pasa su nombre en `unit`, por ejemplo «solicitudes/s» o «sitios». Si la página ya ha formateado el valor visible, pásalo en `value-text` y conserva el número en `value` para calcular la variación y la escala.

## Variantes

### Variación durante el período

`previous`, `delta`, `delta-format`, `period-text`, `better` • Predeterminado `percent` y `up` • [Manual](#atributos)

`previous` indica el valor del periodo anterior. La tarjeta calcula la variación y la muestra con una flecha y una palabra: «aumento», «descenso» o «sin cambios». Si ya la has calculado, pásala en `delta`. `delta-format` permite presentarla como porcentaje (`percent`), diferencia (`absolute`) o ambas (`both`). `period-text` identifica el periodo de comparación.

El significado determina el color de la variación. Usa `better="up"` si aumentar es positivo (visitas), `better="down"` si es negativo (carga, errores, cola) y `better="none"` si no implica ninguna valoración.

:::example {id="smart-components/tile-metric/change" label="Variación durante el período" preview=sandbox}
:::

### Superficie

`max`, `limit-text`, `warning-at`, `error-at` · [Referencia](#atributos)

Con `max`, el valor aparece como «45 GB de 100 GB» con una escala debajo. Úsalo para espacio de disco, cuotas o puestos de una licencia. `limit-text` sustituye el texto bajo la escala. `warning-at` y `error-at` establecen los umbrales como porcentajes de `max`. Al alcanzarlos, la escala y la tarjeta adoptan el estado de advertencia o de error. La página establece los umbrales y la tarjeta compara los valores.

:::example {id="smart-components/tile-metric/limit" label="Superficie" preview=sandbox}
:::

### Estado y pista

`status`, `hint` • por defecto `neutral` • [guía](#atributos)

`status` indica cómo interpreta la página la cifra: `success`, `info`, `warning`, `error` o `neutral`. Ante la explicación `hint` aparece el icono correspondiente. Si hay umbrales, la tarjeta utiliza el estado más grave entre `status` y el que indique el umbral alcanzado.

:::example {id="smart-components/tile-metric/status" label="Estado y pista" preview=sandbox}
:::

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

`size` selecciona un nivel de la escala. `1/2` sirve para una fila densa, `1` es el predeterminado y `2` destaca la cifra principal de la página. La etiqueta y las líneas secundarias utilizan un nivel menor y el valor principal, dos niveles más.

:::example {id="smart-components/tile-metric/sizes" label="Niveles 1/2, 1 y 2" preview=sandbox}
:::

### Referencia o botón

`href`, `openable` · [Referencia](#atributos)

`href` convierte toda la tarjeta en un enlace. `openable` la convierte en un botón que emite `sf-tile-metric-open` al pulsarlo. La tarjeta no contiene otros enlaces ni botones.

:::example {id="smart-components/tile-metric/target" label="Tarjeta con enlace" preview=sandbox log_console=true log_open=false}
:::

### Gráfico

Eslote `chart`

El slot `chart` reserva espacio para un gráfico pequeño debajo de las cifras, por ejemplo `sf-chart-sparkline` del paquete de gráficos. La tarjeta mueve el elemento original, por lo que la página puede seguir actualizándolo.

```html
<sf-tile-metric label="Solicitudes" value="320" format="integer">
  <sf-chart-sparkline slot="chart"></sf-chart-sparkline>
</sf-tile-metric>
```

Un ejemplo en el lugar de la gráfica es la línea SVG simple.

:::example {id="smart-components/tile-metric/chart" label="Estilo de gráficos" preview=sandbox}
:::

## Estados

`loading` es un valor todavía en marcha: la etiqueta es visible, en el lugar del valor, los cambios y la escala de la barra de barras, y la baldosa no salta cuando los números llegan. Sin `value`, la baldosa muestra.

:::example {id="smart-components/tile-metric/states" label="Carga y ausencia de valor" preview=sandbox}
:::

## Accesibilidad

- Un grupo normal de baldosas `label`; sin él, el índice en la página rusa y el resto.
- Una tarjeta de enlace o botón ocupa una sola parada de `Tab`. `Enter` abre el enlace y `Enter` o `Barra espaciadora` activan el botón. El anillo de foco rodea toda la tarjeta.
- La variación también se expresa con palabras para que pueda entenderse sin ver la flecha ni el color. El límite se anuncia como una escala con un valor del tipo «45 GB de 100 GB».
- Durante la descarga, la baldosa dice que está ocupada.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `label` | cadena | vacío | — | ¿Qué número es este, en dos o tres palabras: Disco, Rebobina, Visitantes, este también es el nombre de la baldosa para la pantalla; sin ella, el indicador. |
| `value` | número | — | — | El número, sin él, muestra el azulejo. |
| `value-text` | cadena | vacío | — | Texto del valor tal como lo proporciona la página, por ejemplo «83 %» o «1,2 millones». Sustituye al número formateado, pero la variación y la escala se siguen calculando a partir de `value`. |
| `format` | cadena | `number` | — | Formato del valor, la variación y el límite en el idioma de la página (opciones de `SF.format.number`). Admite `number`, `integer`, `decimal-<n>`, `percent` (fracción entre 0 y 1), `compact`, `currency-<CODE>` o `unit-<Unidad Intl>` (`unit-gigabyte`, `unit-percent`). Separa el formato y la precisión con un espacio. Por defecto, los importes se muestran sin decimales (`currency-RUB`, por ejemplo «1 111 111 ₽»). Usa `decimal-2` (`currency-RUB decimal-2`) para mostrar céntimos y `compact` (`currency-RUB compact`) para abreviar como «1,1 millones ₽». En una tarjeta estrecha, utiliza `1/2` (C168 (2)). |
| `unit` | cadena | vacío | — | Palabra después de un valor para una unidad que no existe en `format`, como por ejemplo, consultas/cons. |
| `previous` | número | — | — | El valor del período anterior; el cambio se considera si no hay `delta`. |
| `delta` | número | — | — | Cambio si la página ya la ha contado; más importante que `previous`. |
| `delta-format` | cadena | `percent` | `percent`, `absolute`, `both` | Formato de la variación: `percent` para el porcentaje respecto del valor anterior, `absolute` para la diferencia y `both` para ambos. Si se omite el valor anterior, se muestra la diferencia. |
| `period-text` | cadena | vacío | — | Lo comparamos con el cambio de la semana pasada, por ejemplo. |
| `better` | cadena | `up` | `up`, `down`, `none` | Si el crecimiento es bueno: `up` es bueno, `down` es malo (carga, errores, cola), `none` no es nada. El color del cambio es el significado y no el signo. |
| `max` | número | — | — | Prefijo: La baldosa muestra un valor de `max` con una escala, por ejemplo, para un disco, un cupo o un espacio en la licencia. |
| `limit-text` | cadena | vacío | — | Palabras bajo una escala de 45 HB de 100 HB. |
| `warning-at` | número | — | de 0; a 100 | El umbral como porcentaje de `max`: la escala y la baldosa se convierten en una advertencia. El umbral fija una página, la baldosa sólo compara. |
| `error-at` | número | — | de 0; a 100 | Un umbral como porcentaje de `max`: la escala y la baldosa se convierten en un error. |
| `status` | cadena | `neutral` | `neutral`, `success`, `warning`, `error`, `info` | Lo que la página indica es el número: `success`, `info`, `warning`, `error` o `neutral`. Antes de que se lea la pista, se levanta el icono de este estado. Con los umbrales se toma el más serio del estado y el umbral alcanzado. |
| `hint` | cadena | vacío | — | Explicación breve del estado, por ejemplo «El servidor se está quedando sin memoria». Si no se indica y el estado difiere de neutral, la tarjeta muestra la palabra correspondiente («Atención», «Error»; claves status-*). |
| `href` | cadena | vacío | — | Hace que todo el baldoso sea una referencia a esta dirección. |
| `openable` | sí/no | ninguno | — | Sin `href`, el único botón que envía el `sf-tile-metric-open` hace todo el azulejo. |
| `loading` | sí/no | ninguno | — | Indica que el valor se está cargando. La etiqueta permanece visible y el esqueleto reserva espacio con líneas y bloques animados para cada dato pendiente: el valor, el indicador de variación (con `previous`, `delta` o `period-text`, o sin `max`), el contador y su texto (con `max`) y el estado (con `status` o `hint`). `aria-busy` queda en `true`. |
| `size` | cadena | `1` | `1/2`, `1`, `2` | Tamaño de la tarjeta: `1/2` para una fila densa, `1` para un indicador normal y `2` para la cifra principal de la página. Controla la etiqueta, el valor y el espaciado. |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento dibujado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

No hay métodos públicos.

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-tile-metric-open` | `{ id: string }` | El hombre ha pulsado la baldosa con `openable` (pulse, `Enter` o `Barra espaciadora`); en `id` X`id` elemento. Los detalles abren la página. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-tile-metric>`, contrato `smart.tile-metric` versión `1.6.4` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | Mientras se carga el código, en el lugar del componente se muestra una plantilla «bloque» (el servidor escribe `data-sf-skeleton="block"`). Más detalles — [Caja antes del código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como grupo; se necesita una firma o `aria-label`; desde el teclado: pizarra-relacionada o plaqueta-búsqueda--una parada `Tab`: `Enter` abre un enlace, `Enter` o `Barra espaciadora` pulsa el botón. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/tile-metric` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-tile-metric` |

## Véase también

- [Progreso](/es/smart/feedback/progress-bar/): la misma escala con umbrales, fuera de la tarjeta.
- [Insignias](/es/smart/feedback/badges/) - Marca de cambio en la placa.
- Recetas: [Panel de indicadores](/es/recipes/notify/dashboard/), [Período de un informe](/es/recipes/find/report-period/)
