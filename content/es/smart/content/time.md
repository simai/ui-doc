---
title: "Fecha y hora"
description: "Muestra el tiempo transcurrido durante la primera hora («hace 28 minutos»), la hora si es hoy, «ayer, 19:40» si fue ayer y la fecha para momentos anteriores. La ayuda muestra la fecha y la hora exactas."
---

# Fecha y hora

:badge[sf-time]{variant=outline scheme=on-surface size=1/2} :badge[1.8.4]{variant=outline scheme=on-surface size=1/2}

El formato se adapta al tiempo transcurrido: «hace 28 minutos» durante la primera hora, la hora si es hoy, «ayer, 19:40» si fue ayer, el día y el mes si es de este año y la fecha con el año si es anterior. Para consultar la fecha y la hora exactas, coloca el puntero sobre el texto o enfócalo con `Tab`. Puedes usarlo para fechar mensajes, mostrar «Modificado…» en la cabecera de un registro, indicar cuándo se anotó un evento en un historial o fechar versiones de archivos y notificaciones. SIMAI Framework utiliza los mismos formatos en toda la página y los adapta a su idioma.

## Ejemplo

:::example {id="smart-components/time/overview" label="Cinco instantes con la misma referencia temporal" preview=sandbox}
:::

## Marcado

Indica el instante en `datetime` mediante una fecha ISO 8601 con desplazamiento horario o un valor en milisegundos. El componente genera un elemento `<time>` cuyo atributo `datetime` contiene el instante exacto. El texto visible utiliza el formato que corresponda:

```html
<p>Solicitud abierta <sf-time datetime="2026-11-09T14:32:00+03:00">14:32</sf-time></p>
```

El servidor escribe dentro del elemento el mismo texto que mostrará el componente. Ese texto ocupa su espacio hasta que se carga el código. El componente lo sustituye en el mismo fotograma para evitar que la línea se desplace. Un elemento vacío solo reserva el ancho de «00:00». Para reservar el ancho de una fecha o de «hace 5 minutos», incluye ese texto en el HTML del servidor.

Si `datetime` no contiene una fecha válida, el elemento recibe el atributo `data-empty` y no muestra contenido.

## Variantes

### Formato

`format` • por defecto `auto` • [guía](#atributos)

- `auto`: dentro del umbral, muestra un tiempo relativo («hace 28 minutos», «ahora mismo» si ha pasado menos de un minuto o «dentro de 20 minutos» para un momento futuro). Para hoy muestra la hora («14:32») o, si aún no ha llegado, «hoy, 18:00». Para ayer o mañana añade el día («ayer, 19:40», «mañana, 10:00»). Para otras fechas de este año indica el día y el mes («5 de noviembre»). Para años anteriores incluye el año.
- `time`: solo la hora. Úsalo en grupos que ya indiquen el día.
- `date`: el día y el mes. Añade el año si difiere del actual.
- `datetime`: la fecha y la hora completas. Prescinde de la ayuda porque toda la información ya está a la vista.
- `relative`: siempre indica el tiempo transcurrido. Úsalo para comunicar lo reciente que es algo.

Evita el tiempo relativo en tablas e historiales. Expresiones como «hace 3 días» dificultan comparar fechas u ordenarlas a simple vista. Por eso `auto` solo utiliza este formato durante la primera hora.

:::example {id="smart-components/time/formats" label="Cinco formatos de un punto" preview=sandbox}
:::

### Umbral

`threshold` • por defecto `PT1H` • [guía](#atributos)

En `auto`, el umbral determina durante cuánto tiempo se usa el formato relativo. Se expresa como una duración ISO 8601: `PT1H` equivale a una hora, `PT15M` a 15 minutos y `P1D` a un día. Pasado el umbral, `auto` muestra la hora o la fecha.

:::example {id="smart-components/time/threshold" label="Umbrales de una hora y de 15 minutos" preview=sandbox}
:::

### Información sobre herramientas

`tooltip` • por defecto `auto` • [guía](#atributos)

`auto`: si el texto visible abrevia la fecha o la hora, la ayuda muestra ambas al pasar el puntero o enfocar el elemento con el teclado. `Escape` cierra la ayuda. Usa `none` para omitirla, por ejemplo en la cabecera de un día o junto a un texto que ya contenga la fecha y la hora completas. Pasa el puntero sobre una hora del ejemplo.

La ayuda indica la zona horaria, por ejemplo «13 de noviembre de 2026, 19:40, Moscú (UTC+3)». Si el perfil del usuario contiene su zona, puedes pasar a `time-zone` su nombre IANA (`Europe/Moscow`). El componente calculará «hoy», «ayer» y «mañana» en esa zona. Si la omites, utilizará la zona del lector.

:::example {id="smart-components/time/tooltip" label="Con una pista y sin ella" preview=sandbox}
:::

## Comportamiento

### Hora actual y actualización

`now` • Por defecto: [Manual](#atributos)

Si omites `now`, el componente usa el reloj del lector y actualiza el texto cada minuto mientras muestre tiempo relativo. También lo actualiza a medianoche, cuando «hoy» pasa a ser «ayer». Las actualizaciones cesan al salir de la página. Con `now` puedes fijar el momento de referencia para pruebas y documentación. Los demás ejemplos de esta página lo fijan para que el texto permanezca estable. El ejemplo siguiente toma como referencia el momento en que abres la página. Al cabo de un minuto verás cómo cambia.

:::example {id="smart-components/time/live" label="Hora sin now" preview=sandbox}
:::

## Uso

### Dentro de una línea de texto

La fecha se muestra en línea y hereda la tipografía, el tamaño y el color del texto que la rodea. Así puede integrarse tanto en una línea de información secundaria como en un título. Los dígitos tienen el mismo ancho y el texto se mantiene en una sola línea: las horas se alinean en la columna y «14:32» permanece unido. Dentro de un enlace o botón, `Tab` enfoca el elemento interactivo. La ayuda sigue apareciendo al pasar el puntero sobre la hora.

:::example {id="smart-components/time/inline" label="En un título, en una fila de detalles y en un enlace" preview=sandbox}
:::

### Fecha de página

Para fechar una página de documentación, usa `format="date"` con ayuda contextual. El lector verá «Actualizado el 11 de noviembre» y podrá consultar la hora exacta y la zona horaria con el puntero o el teclado. El servidor escribe la fecha dentro del elemento para evitar desplazamientos durante la carga.

:::example {id="smart-components/time/page-date" label="Fecha de actualización" preview=sandbox}
:::

## Accesibilidad

- Elemento `<time>`: `datetime` contiene el instante exacto. El texto visible presenta la información con el formato que corresponda.
- La ayuda describe el instante (`aria-describedby`). El lector de pantalla anuncia primero el texto y, si el usuario permanece en él, la fecha y la hora completas. El componente omite el atributo `title` porque el teclado y muchos lectores de pantalla no pueden acceder a él.
- Cuando aparece por separado y tiene ayuda, la hora recibe el foco con `Tab`. `Escape` cierra la ayuda. Dentro de un enlace o botón, el propio control recibe el foco.
- Dentro de una lista, un feed o una celda de tabla, la hora no añade una parada de `Tab`. La fecha y la hora completas se incluyen como texto visualmente oculto para que el lector de pantalla las anuncie al leer la fila.
- Se evitan abreviaturas como «5 m» porque el lector de pantalla podría leer «5 metros».

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `datetime` | cadena | vacío | — | Instante expresado en ISO 8601 con desplazamiento horario (`2026-11-09T14:32:00+03:00`) o en milisegundos. Un valor vacío o una fecha no válida dejan el elemento vacío. |
| `format` | cadena | `auto` | `auto`, `time`, `date`, `datetime`, `relative` | `auto`: dentro del umbral, expresa el tiempo relativo («hace 28 minutos», «dentro de 20 minutos», «ahora mismo» si pasó menos de un minuto o el equivalente local de «ahora» si falta menos de un minuto). No muestra segundos. Para hoy indica la hora («14:32») o «hoy, 14:00» si aún no ha llegado. Para ayer o mañana añade el día («ayer, 19:40», «mañana, 10:00»). Para fechas futuras más lejanas añade la hora a la fecha («17 de noviembre, 10:00»). Para fechas anteriores de este año indica el día y el mes («5 de noviembre») e incluye el año si procede («30 de diciembre de 2025»). `time`: «14:32». `date`: «9 de noviembre», con el año si difiere del actual. `datetime`: fecha y hora completas («9 de noviembre de 2026, 14:32»). `relative`: siempre en formato relativo («ahora mismo» si ha pasado menos de un minuto). `Intl` proporciona las expresiones del idioma de la página («gestern, 19:40» en alemán). La excepción es «ahora mismo»: el componente la incluye en ruso e inglés y admite el texto que registre el producto. Los demás idiomas usan su equivalente de «ahora». |
| `now` | cadena | vacío | — | Instante ISO 8601 que sirve de referencia para `auto` y `relative`. Si se omite, se usa el reloj del lector. El elemento actualiza el texto cuando cambia la expresión («hace 1 minuto» → «hace 2 minutos»), al alcanzar su umbral y a medianoche en la zona del lector. La página utiliza un único temporizador que se detiene mientras está oculta. Para pruebas y documentación, puedes fijar un instante. |
| `threshold` | cadena | `PT1H` | — | En `auto`, duración ISO 8601 que limita el formato relativo (`PT1H`, `PT15M`, `P1D`). Al superar el umbral, `auto` muestra la hora o la fecha. |
| `time-zone` | cadena | vacío | — | Nombre IANA de la zona horaria (`Europe/Moscow`). Úsalo si el producto conoce la zona del usuario por su perfil. Si el valor está vacío o el navegador no reconoce el nombre, se utiliza la zona del lector. La ayuda indica siempre la zona («…, Moscú (UTC+3)»), y el componente calcula «hoy», «ayer» y «mañana» en ella (C183 (3)). |
| `tooltip` | cadena | `auto` | `auto`, `none` | `auto`: si el texto visible está abreviado, pasar el puntero o enfocar el elemento con el teclado muestra la fecha, la hora y la zona completas («13 de noviembre de 2026, 19:40, Moscú (UTC+3)»). Escape cierra la ayuda. Tab enfoca la hora si aparece por separado. Dentro de un enlace, un botón, un elemento de lista, un feed o una celda de tabla, la fecha y la hora completas se incluyen como texto visualmente oculto para que el lector de pantalla las anuncie con la fila (C183 (2)). `none`: sin ayuda ni parada de Tab. Úsalo en la cabecera de un día o donde el texto ya indique el instante completo. |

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

No tiene sus propios eventos. Los eventos generales del elemento básico están en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-time>`, contrato `smart.time` versión `1.8.4` |
| Distribución | Lanzamiento de Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Rol `time`. Se recomienda una etiqueta o `aria-label`. `Tab` enfoca la hora cuando tiene ayuda y aparece fuera de un enlace o botón. Al recibir el foco, muestra el instante completo. `Escape` cierra la ayuda. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/time` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-time` |

## Véase también

- [Cronología](/es/smart/content/list-timeline/): cada evento muestra su hora en la línea temporal.
- [Cambio](/es/smart/content/change/): presenta el valor anterior y el nuevo como texto.
- [Ayuda contextual](/es/smart/feedback/tooltip/): la fecha y la hora completas al pasar el puntero o enfocar el elemento.
