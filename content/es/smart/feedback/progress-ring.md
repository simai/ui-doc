---
title: "Anillo de progreso"
description: "Indica la fracción completada con un anillo del tamaño de un control, dentro de un panel, en una fila o alrededor de un avatar."
---

# Anillo de progreso

:badge[sf-progress-ring]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

El anillo indica un valor de 0 a 100 en el espacio de un control. Puede ir en una barra de herramientas, en un panel lateral o alrededor de un avatar. Para una tarea larga en el cuerpo de la página, utiliza una [Barra de progreso](/es/smart/feedback/progress-bar/). Si solo se sabe que hay actividad, utiliza un [Indicador de carga](/es/smart/feedback/spinner/).

El componente utiliza las clases de [Anillo de progreso](/es/components/feedback/progress-ring/), que permiten presentar un anillo estático sin JavaScript.

## Ejemplo

:::example {id="smart-components/progress-ring/overview" label="Carga de archivos"}
:::

## Marcado

Basta con un elemento `<sf-progress-ring>` con `label` y `value`. La página aporta el valor y el nombre accesible.

```html
<sf-progress-ring label="Carga de archivos" value="62"></sf-progress-ring>
```

- `value` es el porcentaje, un número de 0 a 100. Los valores fuera del intervalo se ajustan al extremo más cercano.
- `label` identifica la operación para el lector de pantalla. Si se omite, el nombre se toma de `aria-label` en el propio elemento.
- `value-text` expresa el valor en palabras, por ejemplo, «3 de 5 archivos». El lector lo anuncia en lugar del porcentaje.
- `show-text` muestra el porcentaje en el centro a partir del tamaño `2`. En tamaño `1` o inferior, aparece en una ayuda al pasar el puntero («62 %») y el lector sigue obteniendo el valor de `aria-valuenow` y `aria-valuetext`. Un valor de cuatro caracteres («100%») reduce el texto un nivel. En un contenedor compacto de escritorio también pasa a la ayuda cuando el anillo tiene tamaño `2`.
- El slot `content` ocupa el centro en lugar del porcentaje. La línea y la separación reservan 2 px cada una a cada lado para evitar que la imagen toque el anillo. Un avatar de un nivel inferior encaja en el centro, por ejemplo, `size="1/2"` en un anillo `1` o `size="1"` en uno `2`.

## Variantes

### Tamaño

`size` · Predeterminado: `1` · [Referencia](#atributos)

`size` sigue la escala común: `1/2`, `1` (predeterminado) y `2`. Cada nivel ocupa lo mismo que un botón con icono o un avatar del mismo tamaño para que puedan alinearse en una fila.

:::example {id="smart-components/progress-ring/sizes" label="Tres tamaños"}
:::

### Estado

`status` · Predeterminado: `neutral` · [Referencia](#atributos)

`status` expresa un estado del vocabulario común: `neutral` (predeterminado), `info`, `success`, `warning` o `error`. La página define el criterio, por ejemplo, una advertencia al llegar al 80 %, y configura `status`.

:::example {id="smart-components/progress-ring/statuses" label="Cinco estados"}
:::

### Progreso y medición

`meter` · [Referencia](#atributos)

`meter` indica una cantidad dentro de un intervalo conocido, por ejemplo, la parte consumida de una cuota. El rol pasa de `progressbar` a `meter`.

:::example {id="smart-components/progress-ring/meter" label="Cuota y avatar en el centro"}
:::

## Estados

### Valor desconocido

`indeterminate` · [Referencia](#atributos)

`indeterminate` indica una tarea en curso cuya parte completada se desconoce. Un arco recorre el anillo y no se anuncia un valor numérico.

:::example {id="smart-components/progress-ring/indeterminate" label="Preparación con progreso desconocido"}
:::

## Comportamiento

### Actualizar el valor desde JavaScript

Modifica `value` durante la operación. El anillo actualiza el relleno y `aria-valuenow`. La acción `chunk({done, total})` representa la parte completada: `value` recibe el porcentaje que representa `done` respecto a `total` (`total` vale por defecto
100) y devuelve `applied` o `refused`.

```js
const ring = document.querySelector('sf-progress-ring');
for (const [index, file] of files.entries()) {
  await upload(file);
  ring.chunk({done: index + 1, total: files.length});
}
ring.setAttribute('status', 'success');
ring.setAttribute('value-text', 'Archivos cargados');
```

:::example {id="smart-components/progress-ring/upload" label="Archivo por archivo" preview=sandbox}
:::

### Anillo alrededor de una imagen

El anillo puede representar el progreso alrededor de un avatar sin sustituir la imagen. El anillo expone el rol y el valor y el contenido del slot queda junto a él en el árbol de accesibilidad, de modo que la imagen conserva su nombre. Si el anillo está dentro de un botón, incluye también el valor en el nombre de ese botón.

```html
<button type="button" class="account" aria-label="Ana Kim, utilizado 62 % del límite">
  <sf-progress-ring value="62" meter label="Utilizado">
    <sf-avatar slot="content" size="1/2" text="AK"></sf-avatar>
  </sf-progress-ring>
</button>
```

### Sin JavaScript

Si el valor se mantiene tras cargar la página, puedes usar clases, como hace el componente antes de inicializarse. El bloque `sf-progress-ring` con tamaño `sf-progress-ring--size-*` y estado `sf-progress-ring--success`, `--warning`, `--error` o `--info` recibe el porcentaje (0–100) mediante `--sf-progress-ring--value`. Dentro lleva `sf-progress-ring-indicator` con rol `progressbar` y un valor accesible. El texto visual opcional `sf-progress-ring-content` queda oculto al lector para evitar repetir el dato. `sf-progress-ring--indeterminate` muestra una espera sin porcentaje.

```html
<div class="sf-progress-ring sf-progress-ring--size-1" style="--sf-progress-ring--value: 62">
  <span class="sf-progress-ring-indicator" role="progressbar" aria-valuemin="0"
        aria-valuemax="100" aria-valuenow="62" aria-label="Carga de archivos"></span>
  <span class="sf-progress-ring-content" aria-hidden="true">62%</span>
</div>
```

En la variante basada en clases debes actualizar tanto la variable como `aria-valuenow`. Si el valor cambia, utiliza `<sf-progress-ring>`.

:::example {id="smart-components/progress-ring/static" label="Anillo basado en clases"}
:::

### Aspecto

Variables personalizables: `--sf-progress-ring-size`, `--sf-progress-ring-line-width` (2 px), `--sf-progress-ring-gap` (2 px), `--sf-progress-ring-fill-color`, `--sf-progress-ring-track-color` y `--sf-progress-ring-color` para el color del porcentaje. La línea y la separación admiten cero. El relleno se anima entre valores. Con movimiento reducido se suprimen la transición y el movimiento del arco indeterminado.

## Accesibilidad

- El anillo tiene el rol `progressbar` o, con `meter`, `meter`. Expone `aria-valuemin="0"`, `aria-valuemax="100"` y el valor actual `aria-valuenow`. Con `indeterminate` omite el valor.
- `label` identifica la operación. Si se especifica `value-text`, se anuncia en lugar del porcentaje.
- El anillo no recibe el foco ni responde al teclado. Si está en un botón, da al botón un nombre accesible.
- Comunica la finalización o el error mediante texto con `role="status"` o un [Aviso](/es/smart/feedback/alert/), ya que el lector no anuncia cada cambio de valor.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `size` | cadena | `1` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3` | El anillo sigue la escala del avatar y ocupa el marco sf-avatar del mismo tamaño. De 1/4 a 3, mide 16 / 24 / 32 / 40 / 48 / 56 px en escritorio, 16 / 20 / 28 / 36 / 44 / 52 en teléfono y 16 / 20 / 24 / 32 / 40 / 48 en densidad compacta. El tamaño 1/4 siempre mide 16. Cabe un avatar del nivel inferior a partir de 1/3 en escritorio y de 1/2 en teléfono y densidad compacta (el tamaño 1/3 mide 20 y su centro, 12). No existe un avatar inferior a 1/4. El tamaño 3 se usa también en estados vacíos de página completa. El porcentaje central aparece a partir de 1. |
| `value` | número | `0` | de 0 a 100. Patrón: `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | Porcentaje de 0 a 100. Los valores fuera del intervalo se ajustan al extremo más cercano. |
| `status` | cadena | vacío | vacío, `neutral`, `info`, `success`, `warning`, `error` | Estado semántico. Si se omite, se usa primary del tema. neutral aplica el gris de sf-dot y sf-badge. info, success, warning y error usan sus colores de estado. Se sigue admitiendo primary con el sentido predeterminado. Con warning-at o error-at prevalece el estado más grave entre el explícito y el umbral alcanzado. |
| `warning-at` | número | — | de 0 a 100 | Umbral porcentual de advertencia. Por ejemplo, warning-at 80 muestra una advertencia al 83 %. La página fija el umbral. Si se omite, no se aplica. |
| `error-at` | número | — | de 0 a 100 | Umbral porcentual de error. Por ejemplo, error-at 80 indica error al 83 %. La página lo configura. Si se utilizan ambos umbrales, este debe superar warning-at. Si se omite, no se aplica. |
| `indeterminate` | booleano | ninguno | — | Valor desconocido. Un arco recorre el anillo y se oculta el número. |
| `meter` | booleano | ninguno | — | Representa una cantidad con límites conocidos, como la cuota usada. Aplica el rol `meter` en lugar de `progressbar`. |
| `show-text` | booleano | ninguno | — | Muestra el porcentaje en el centro a partir del tamaño `2`. Hasta el tamaño `1` lo presenta en una ayuda. Un valor de cuatro caracteres («100%») utiliza texto un nivel más pequeño en `2` y `3`. En `2` con densidad compacta de escritorio pasa a la ayuda, igual que en los tamaños inferiores a `1`. El contenido del slot sustituye al porcentaje central. |
| `label` | cadena | vacío | — | Nombre accesible. Si se omite, se utiliza `aria-label` en el propio elemento. |
| `value-text` | cadena | vacío | — | Valor en palabras, como «3 de 5 archivos». Se anuncia en lugar del porcentaje. |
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
| `chunk(args: object)` | objeto | Representa una parte del trabajo (`chunk {done, total}`). `value` recibe el porcentaje que representa `done` respecto de `total`. `total` vale 100 por defecto. Admite `chunk({done, total})` o `chunk(done, total)`. |

### Actividad

El componente solo emite los eventos comunes del elemento base, descritos en [Modelo de componentes](/es/guide/smart-components/model/#interfaz-base).

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-progress-ring>`, contrato `smart.progress-ring`, versión `1.8.0` |
| Distribución | Versión de SIMAI Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No reserva espacio. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se anuncia como escala. Proporciona una etiqueta o `aria-label`. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/progress-ring` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-progress-ring` |

## Véase también

- [Barra de progreso](/es/smart/feedback/progress-bar/): tareas largas en el cuerpo de la página.
- [Escala de progreso](/es/smart/feedback/progress-scale/): avance por segmentos.
- [Indicador de carga](/es/smart/feedback/spinner/): progreso desconocido en un espacio reducido.
- Receta: [Carga de archivos con progreso](/es/recipes/progress/file-upload-progress/)
