---
title: "Escala de progreso"
description: "Muestra el progreso conocido en una escala segmentada. Usa diez segmentos para un porcentaje o entre dos y diez para un nivel."
---

# Escala de progreso

:badge[sf-progress-scale]{variant=outline scheme=on-surface size=1/2} :badge[1.5.1]{variant=outline scheme=on-surface size=1/2}

La escala representa el progreso conocido mediante diez segmentos. Con `steps` puede mostrar un nivel entre 2 y 10 divisiones. Úsala para la configuración de un perfil, las fases de preparación o el espacio utilizado cuando basten pasos amplios. Para representar el progreso continuo de una carga, utiliza una [Barra de progreso](/es/smart/feedback/progress-bar/).

El componente utiliza las clases de [Escala de progreso](/es/components/feedback/progress-scale/), que también permiten mostrar una escala estática sin JavaScript.

## Ejemplo

:::example {id="smart-components/progress-scale/overview" label="Perfil y espacio en disco"}
:::

## Marcado

Asigna un valor y un nombre accesible a la escala:

```html
<sf-progress-scale label="Perfil completado" value="40"></sf-progress-scale>
```

`value` indica el avance en porcentaje, de `0` a `100`. Los valores fuera del intervalo se ajustan a sus límites. El número de segmentos completos se redondea hacia abajo. Con `41` se iluminan cuatro de diez segmentos y el quinto solo se ilumina a partir de `50`. La etiqueta y `aria-valuenow` conservan el valor exacto.

## Variantes

### Etiqueta del valor

`show-text` · [Referencia](#atributos)

`show-text` está activado por defecto y muestra el porcentaje. `show-text="false"` deja visible solo la escala.

:::example {id="smart-components/progress-scale/show-text" label="Con y sin etiqueta"}
:::

### Estado

`status` · [Referencia](#atributos)

`status` indica el estado semántico: `neutral` (gris), `info`, `success`, `warning` o `error`. Si se omite, los segmentos usan el color principal del tema. La página puede fijar los umbrales porcentuales `warning-at` y `error-at`. Al alcanzarlos, la escala indica advertencia o error, por ejemplo, `warning-at="80"` para un disco ocupado al 83 %.

:::example {id="smart-components/progress-scale/status" label="Estados de la escala"}
:::

### Tamaño

`size` · Predeterminado: `1` · [Referencia](#atributos)

`size` admite los tamaños `1/3`, `1/2`, `1`, `2` y `3`.

:::example {id="smart-components/progress-scale/sizes" label="Tamaños de la escala"}
:::

### Dentro de una línea de texto

`line` · [Referencia](#atributos)

En celdas de tabla o filas de campos, utiliza `line` (`1/2`, `1` o `2`) para que la escala y su valor ocupen una sola línea del tamaño elegido.

:::example {id="smart-components/progress-scale/line" label="Dentro de una línea de texto"}
:::

### Nivel

`steps` · [Referencia](#atributos)

Con `steps` entre 2 y 10, la escala representa un nivel. Con `steps="5"` y `value="80"` se iluminan cuatro segmentos y aparece «4 de 5» al final de la línea. El lector anuncia el mismo valor. El número de segmentos se redondea hacia abajo. `value-text` permite expresar el nivel en palabras, por ejemplo, «Buena» para la seguridad de una contraseña.

:::example {id="smart-components/progress-scale/level" label="Nivel con cinco segmentos"}
:::

## Comportamiento

### Actualizar desde JavaScript

Actualiza `value`. La escala se ajusta sin volver a renderizarse. Consulta el valor actual con `value`.

:::example {id="smart-components/progress-scale/steps" label="Progreso del perfil" preview=sandbox}
:::

## Accesibilidad

- La escala tiene el rol `role="progressbar"` y valores entre `0` y `100`. `label` le da un nombre accesible que indica qué mide.
- Usa `value-text` para expresar el valor en contexto, por ejemplo, «90 % ocupado, quedan 2 GB».
- Expresa una advertencia también con palabras en `value-text` o en un texto cercano.
- La escala queda fuera del foco y no anuncia cada cambio. Para una transición importante, como la finalización, añade texto con `role="status"`.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | — |
| `line` | cadena | vacío | vacío, `1/2`, `1`, `2` | Alinea la altura con la línea de texto del tamaño elegido para que las celdas y filas de campos conserven su altura. |
| `value` | número | `0` | de 0 a 100. Patrón: `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | — |
| `steps` | número | — | de 2 a 10 | Nivel entre N divisiones (C185 (5)). Configura entre 2 y 10 segmentos. El número de segmentos activos se redondea hacia abajo: un valor de 80 con cinco segmentos activa cuatro. Sin esta opción se utilizan diez divisiones y un porcentaje bajo la pista. Cuando se configura, se muestra «4 de 5» o `value-text` al final de la fila. `aria-valuemax` y `aria-valuenow` expresan el avance en segmentos. |
| `show-text` | booleano | sí | — | — |
| `status` | cadena | vacío | vacío, `neutral`, `info`, `success`, `warning`, `error` | Estado semántico. Por defecto se utiliza el color primary del tema. neutral usa el gris de sf-dot y sf-badge. info, success, warning y error utilizan su propio rol. Se sigue admitiendo primary como equivalente del valor predeterminado. Con warning-at o error-at prevalece el estado más grave entre el indicado y el umbral alcanzado. |
| `warning-at` | número | — | de 0 a 100 | Umbral porcentual de advertencia. Por ejemplo, warning-at 80 muestra una advertencia al 83 %. La página fija el umbral. Si se omite, no se aplica. |
| `error-at` | número | — | de 0 a 100 | Umbral porcentual de error. Por ejemplo, error-at 80 indica error al 83 %. La página lo configura. Si se utilizan ambos umbrales, este debe superar warning-at. Si se omite, no se aplica. |
| `meter` | booleano | ninguno | — | Representa una cantidad limitada, como disco ocupado o cuota consumida. Cambia el rol de progressbar a meter y mantiene el mismo aspecto. Un medidor siempre tiene valor y no admite progreso indeterminado. |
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
| `getProgress()` | número | Devuelve el valor numérico limitado a 0–100. Los valores no numéricos se interpretan como 0. |
| `setProgress(nextValue: number\|string)` | objeto | Asigna el atributo value. null o undefined lo eliminan. |

### Actividad

El componente solo emite los eventos comunes del elemento base, descritos en [Modelo de componentes](/es/guide/smart-components/model/#interfaz-base).

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-progress-scale>`, contrato `smart.progress-scale`, versión `1.5.1` |
| Distribución | Versión de SIMAI Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No reserva espacio. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se anuncia como indicador de progreso. Proporciona una etiqueta o `aria-label`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/progress-scale` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-progress-scale` |

## Véase también

- [Escala de progreso](/es/components/feedback/progress-scale/): escala basada en clases.
- [Barra de progreso](/es/smart/feedback/progress-bar/): representación continua del avance.
