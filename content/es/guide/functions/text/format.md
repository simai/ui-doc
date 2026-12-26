---
title: "Fechas, números y tamaños"
description: "Usa SF.format para mostrar fechas, tiempos relativos, números, importes y tamaños de archivo en el idioma del lector con Intl."
---

# Fechas, números y tamaños

`SF.format` adapta los valores al idioma de cada parte de la página. Por ejemplo, una misma fecha puede aparecer como «3 de noviembre de 2026» en español y «November 3, 2026» en inglés. El idioma se obtiene del nodo junto al que se muestra el valor. Así, un bloque en inglés dentro de una página en español usa el mismo formato que los componentes de SIMAI Framework de ese bloque.

## Uso

```js
const {format} = window.SF;
format.date(at, {node});                               // Fecha en el idioma del nodo
format.date(at, {node, date: 'long', time: 'short'});  // Fecha completa y hora
format.relativeDay(at, {node});                        // Hoy, ayer, viernes o una fecha
format.relativeTime(at, {node});                       // Por ejemplo, «hace 5 minutos»
format.number(1234.5, 'currency-EUR', {node});          // Importe en euros
format.fileSize(1468006, {node});                      // Tamaño en megabytes
```

Las funciones que dan formato aceptan `{locale, node}`. Si se indica `locale`, se usa ese idioma. En caso contrario, se consulta el idioma de `node` a partir del atributo `[lang]` más cercano.

| Método | Descripción |
|:---|:---|
| `date(value, {date, time, intl})` | Da formato a la fecha y la hora. Tanto `date` como `time` admiten `'short'`, `'medium'`, `'long'` y `null` para omitir esa parte. La fecha usa `'medium'` por defecto. Con `intl` puedes pasar opciones de Intl directamente. |
| `relativeDay(value, {now, today, yesterday, tomorrow, weekday, capital})` | Muestra «hoy», «ayer», «mañana», un día de la semana para fechas próximas o la fecha. Cuenta días naturales en la zona horaria del lector. Usa `weekday: false` para omitir el nombre del día, `capital: true` para empezar con mayúscula o `today`, `yesterday` y `tomorrow` para personalizar esas palabras. |
| `msUntilNextDay(now)` | Devuelve los milisegundos que faltan para la medianoche del lector, cuando «hoy» pasa a ser «ayer». |
| `relativeTime(value, {now})` | Muestra expresiones como «hace 5 minutos» o «dentro de 2 horas». |
| `dayOffset(value, {now})` | Devuelve la diferencia en días naturales. Hoy corresponde a `0` y ayer a `-1`. |
| `number(value, format, {step, grouping, gap})` | Admite `number`, `integer`, `decimal-<n>`, `percent`, `compact`, `currency-<código>` y `unit-<unidad>`. Con `grouping: false` se omite el separador de grupos de dígitos. |
| `numberOptions(format, step)` | Devuelve las opciones de Intl correspondientes al formato. |
| `fileSize(size, {units})` | Muestra el tamaño en bytes, KB, MB o GB. Puedes pasar tus propias etiquetas en el array `units`. |
| `locale({locale, node})` | Devuelve el idioma y, si procede, la región que se usarán para mostrar el valor. |

## Disponibilidad

La API forma parte del núcleo y está disponible en cuanto termina de ejecutarse `core.js`.

## Ejemplo

El script muestra los mismos valores en dos bloques con idiomas distintos. El bloque en inglés tiene su propio atributo `lang="en"`.

:::example {id="guide/functions/format" label="Fechas, números y tamaños" preview=sandbox log_console=true}
:::

## Casos especiales

- Una fecha ausente, `NaN` o `null` produce una cadena vacía. Para mostrar otro marcador, usa `gap`, por ejemplo `format.number(NaN, 'number', {gap: '—'})`.
- Un formato desconocido se interpreta como `number`. Si no se reconoce la moneda o la unidad, se muestra un número sin ella.
- Las etiquetas de día cambian a medianoche. Los componentes que las muestran pueden programar su actualización con `msUntilNextDay()` más un segundo de margen.
- Los componentes que se compilan con SIMAI Framework importan solo las funciones necesarias de `core/js/format-number.js`, `core/js/format-date.js`, `core/js/format-relative.js` y `core/js/format-file-size.js`. La importación por sí sola no modifica la página.

## Véase también

- [Idioma de la interfaz](/es/guide/size-and-type/language/) — cómo se determina el idioma de un bloque.
- [Textos de un componente](/es/guide/functions/text/page-text/) — cómo obtener una etiqueta en el idioma del nodo.
