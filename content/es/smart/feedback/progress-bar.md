---
title: "Barra de progreso"
description: "Indica el avance de un proceso con una barra continua del 0 al 100 %."
---

# Barra de progreso

:badge[sf-progress-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.7]{variant=outline scheme=on-surface size=1/2}

La barra indica cuánto se ha completado de un proceso con un total conocido, como una carga, una importación o una verificación. Si se desconoce la parte completada, utiliza un [Indicador de carga](/es/smart/feedback/spinner/). Para expresar el avance en pasos más amplios, utiliza una [Escala de progreso](/es/smart/feedback/progress-scale/).

El componente utiliza las clases de [Progreso](/es/components/feedback/progress-bar/), que también permiten representar una barra estática sin JavaScript.

## Ejemplo

:::example {id="smart-components/progress-bar/overview" label="Carga y finalización"}
:::

## Marcado

Asigna a la barra un valor y un nombre accesible:

```html
<sf-progress-bar label="Carga de archivos" value="40"></sf-progress-bar>
```

`value` indica el porcentaje completado, de `0` a `100`. Los valores fuera del intervalo se ajustan al extremo más cercano. `label` identifica la operación y `value-text` permite expresar el valor en palabras.

## Variantes

### Estado

`status` · Predeterminado: vacío · [Referencia](#atributos)

Si se omite `status`, la barra usa el color principal del tema. `status` indica el estado: `neutral` la muestra en gris, como el punto y la insignia. También admite `info`, `success`, `warning` y `error`. La aplicación indica cuándo hay un error o se completa la operación. Para una cuota, `warning-at` y `error-at` permiten aplicar estados según el umbral. Consulta [Medidor](#medidor).

:::example {id="smart-components/progress-bar/status" label="Estados de la barra"}
:::

### Tamaño

`size` · Predeterminado: `1` · [Referencia](#atributos)

`size` determina el grosor. `1/3` y `1/2` miden 4 píxeles, `1` (predeterminado) y `2` miden 8 y `3` mide 12. Los extremos son redondeados y el grosor se conserva en teléfono.

:::example {id="smart-components/progress-bar/sizes" label="Grosor de la barra"}
:::

### Posición del valor

`text-position` · Predeterminado: `none` · [Referencia](#atributos)

`text-position` controla la posición de la cifra. `top` la coloca sobre la barra, al final de la línea y con la etiqueta al inicio. `inline-end` la coloca al final de la línea de la barra y `none` (predeterminado) la oculta.

:::example {id="smart-components/progress-bar/text-position" label="Número junto a la barra"}
:::

### Medidor

`meter`, `warning-at`, `error-at` · [Referencia](#atributos)

`meter` representa una cantidad dentro de límites conocidos, como el espacio usado o la cuota consumida. Conserva el aspecto de la barra, pero el lector lo anuncia como medidor. Los umbrales `warning-at` y `error-at` cambian el color, por ejemplo, a advertencia a partir del 80 % y a error a partir del 95 %. Si también se asigna `status`, prevalece el estado más grave.

:::example {id="smart-components/progress-bar/meter" label="Espacio utilizado"}
:::

## Estados

### Volumen de trabajo desconocido

`indeterminate` · [Referencia](#atributos)

`indeterminate` indica que la operación está en curso pero el total aún se desconoce. Un segmento recorre la pista sin anunciar una cifra. Al conocer el total, la página retira el atributo y la misma barra muestra el valor.

:::example {id="smart-components/progress-bar/indeterminate" label="Volumen de trabajo desconocido"}
:::

### Pausa

`paused` · [Referencia](#atributos)

`paused` indica que la operación está en pausa. La barra toma el color de advertencia y el lector puede anunciar «35 %, en pausa».

:::example {id="smart-components/progress-bar/states" label="Pausa"}
:::

## Comportamiento

### Actualizar desde JavaScript

Modifica `value` a medida que avanza el proceso. El componente actualiza la barra y `aria-valuenow` sin volver a renderizarla. Si conoces la cantidad completada y el total, utiliza `chunk({done, total})` para mostrar `done` de `total` como porcentaje (`total` vale 100 por defecto). Consulta el valor actual con `value`.

```js
const progress = document.querySelector('sf-progress-bar');
upload.addEventListener('progress', (event) => {
  progress.chunk({done: event.loaded, total: event.total});
});
upload.addEventListener('load', () => {
  progress.setAttribute('status', 'success');
  progress.setAttribute('value-text', 'Archivos cargados');
});
```

El ejemplo simula una carga que proporciona `progress` y `load`, y los pasa a la barra mediante `chunk()`.

:::example {id="smart-components/progress-bar/upload" label="Progreso de la carga" preview=sandbox}
:::

## Accesibilidad

- Con `meter` la barra tiene el rol `role="meter"` y el lector la anuncia como medidor.
- La barra tiene rol `role="progressbar"` con `aria-valuemin="0"`, `aria-valuemax="100"` y el valor actual `aria-valuenow`. Usa `label` para identificar qué operación se está realizando. Sin nombre, el lector solo anunciará el número.
- `value-text` expresa el valor en palabras, por ejemplo, «Se han cargado 3 de 5 archivos» o «Comprobación completada».
- La barra queda fuera de la tabulación y el lector no anuncia cada cambio. Comunica la finalización o un error mediante texto con `role="status"` o un [Aviso](/es/smart/feedback/alert/).
- Marca con `aria-busy="true"` la región que espera los datos hasta que termine el proceso.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | — |
| `value` | número | `0` | de 0 a 100. Patrón: `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | — |
| `text-position` | cadena | `none` | `none`, `top`, `inline-end` | Posición del porcentaje. top coloca la etiqueta al inicio y el valor al final de una línea sobre la barra. inline-end sitúa el valor al final de la línea de la barra y none lo oculta. Hasta el 1 de enero de 2027, bottom y right se interpretan como top e inline-end. |
| `status` | cadena | vacío | vacío, `neutral`, `info`, `success`, `warning`, `error` | Estado semántico. Si se omite, usa el color primary del tema. neutral aplica el gris de sf-dot y sf-badge. info, success, warning y error aplican sus colores de estado. El valor anterior primary sigue admitido y equivale al predeterminado. Con warning-at o error-at prevalece el estado más grave entre el explícito y el umbral alcanzado. |
| `warning-at` | número | — | de 0 a 100 | Umbral porcentual a partir del cual la barra indica advertencia, por ejemplo, un disco al 83 % con `warning-at="80"`. Si se omite, no hay umbral de advertencia. |
| `error-at` | número | — | de 0 a 100 | Umbral porcentual a partir del cual la barra indica error. Si se definen ambos, este valor debe ser mayor que `warning-at`. Si se omite, no hay umbral de error. |
| `indeterminate` | booleano | ninguno | — | Operación con un total todavía desconocido. Un segmento recorre la pista y se omite `aria-valuenow`. Cuando se conoce el total, la página retira el atributo y la barra pasa a mostrar el valor. Con movimiento reducido el segmento permanece quieto. |
| `paused` | booleano | ninguno | — | La tarea está en pausa. La barra indica advertencia salvo que el estado o el umbral indiquen error. Si no se proporciona `value-text`, el lector anuncia, por ejemplo, «35 %, en pausa» (C34). Activa el atributo cuando la operación realmente se haya detenido. |
| `meter` | booleano | ninguno | — | Representa una cantidad limitada, como disco ocupado o cuota consumida. Cambia el rol de progressbar a meter y mantiene el mismo aspecto. Un medidor siempre tiene valor y no admite progreso indeterminado. |
| `inline` | booleano | ninguno | — | Medidor en línea para ajustes, celdas y filas de lista (C203, 15 de noviembre de 2026). La pista mide 64 de ancho, modificable con `--sf-progress-bar-track-size`, y mantiene un grosor de 4 en todos los tamaños y densidades. El porcentaje aparece antes de la pista sin restarle espacio, permanece visible y adopta el color del estado al alcanzar un umbral. `text-position` no tiene efecto. Utilízalo con `meter`. Las barras de ancho completo siguen C131. |
| `label` | cadena | vacío | — | — |
| `value-text` | cadena | vacío | — | — |
| `aria-label` | cadena | vacío | — | — |

#### Comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre de la plantilla de renderizado. `default` es la plantilla integrada. |
| `root-class` | cadena | vacío | — | Clases CSS adicionales que se aplican al elemento renderizado. |
| `root-style` | cadena | vacío | — | Estilos personalizados para el elemento renderizado, por ejemplo, `max-width: 20rem`. |

Cada atributo tiene una propiedad de igual nombre en camelCase, por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `chunk(args: object)` | objeto | Acción chunk. |
| `getProgress()` | número | Devuelve el atributo value como número, o 0 si no existe. Devuelve el valor sin limitarlo al intervalo. |
| `setProgress(nextValue: number\|string)` | objeto | Asigna el atributo value. null o undefined lo eliminan. |
| `setTextPosition(nextValue: string)` | objeto | Asigna text-position. null o undefined lo eliminan. |

### Actividad

El componente solo emite los eventos comunes del elemento base, descritos en [Modelo de componentes](/es/guide/smart-components/model/#interfaz-base).

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-progress-bar>`, contrato `smart.progress-bar`, versión `1.5.7` |
| Distribución | Versión de SIMAI Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No reserva espacio. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se anuncia como indicador de progreso. Proporciona una etiqueta o `aria-label`. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/progress-bar` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-progress-bar` |

## Véase también

- [Progreso](/es/components/feedback/progress-bar/): barra basada en clases.
- [Escala de progreso](/es/smart/feedback/progress-scale/): avance en diez segmentos.
- [Indicador de carga](/es/smart/feedback/spinner/): espera con duración desconocida.
- Receta: [Primeros pasos](/es/recipes/progress/onboarding-checklist/)
