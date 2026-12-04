---
title: "Pasos"
description: "Muestra las etapas de un proceso en orden, con los pasos completados, el actual y los que contienen errores."
---

# Pasos

:badge[sf-steps]{variant=outline scheme=on-surface size=1/2} :badge[1.5.1]{variant=outline scheme=on-surface size=1/2}

Usa los pasos para las etapas de un proceso que se completa en orden, como una compra, la configuración de un dominio o un asistente de instalación. Los pasos completados muestran una marca, el actual aparece resaltado y a continuación se muestran los pendientes. Para tareas que ejecuta un servidor, usa [Progreso de una ejecución](/es/smart/feedback/progress-run/). Para tareas que pueden completarse en cualquier orden, usa una lista.

Consulta el marcado subyacente en [indicador de pasos con clases CSS](/es/components/navigation/step/). El componente Smart lo genera a partir de la lista de etapas.

## Ejemplo

:::example {id="smart-components/steps/overview" label="Resultado" preview=sandbox log="sf-steps-change" log_console=true log_open=false}
:::

## Marcado

Proporciona los estadios como un array JSON y identifica el estadio actual por número.

```html
<sf-steps aria-label="Pasos de la compra" current="2"
  items='[{"label": "Carrito"}, {"label": "Entrega"}, {"label": "Pago"}, {"label": "Confirmación"}]'></sf-steps>
```

Cada paso tiene la forma `{label, text?, state?, disabled?}`. Indica su nombre en `label` y, si procede, añade en `text` una segunda línea con la fecha, la hora, la indicación «opcional» o el motivo de un error. El índice `current` empieza en cero e identifica el paso actual. Los pasos anteriores aparecen como completados y los siguientes, como pendientes. Para marcarlos todos como completados, asigna a `current` el número total de pasos. Pasa el array como atributo, mediante la propiedad `items` o en un bloque JSON generado en el servidor.

Una línea conecta los pasos. Utiliza el color primario hasta la etapa actual y una delgada línea gris más allá de ella.

## Variantes

### Disposición

`layout` • `auto` predeterminado • [referencia de atributos](#atributos)

- `row` organiza las etapas en fila con etiquetas debajo de sus marcadores.
- `column` apila etapas con una etiqueta y una segunda `text` línea para cada uno.
- `count` muestra una línea como “Paso 2 de 4 · Entrega” encima de un indicador de progreso para tarjetas estrechas o teléfonos.
- `auto` (predeterminado) muestra una fila mientras los pasos caben en una línea, luego una columna. Debajo de 20rem muestra el conteo.

:::example {id="smart-components/steps/layout" label="Fila, columna y contador"}
:::

### Indicador

`marker` • `number` predeterminado • [referencia de atributos](#atributos)

Usa `marker="number"` (predeterminado) para etapas numeradas, un signo de verificación para etapas completadas y un punto de exclamación para errores. Usa `marker="dot"` para un estado simple o una tarjeta compacta. Ambos usan un marcador relleno para una etapa completada, un marcador relleno con anillo para la etapa actual y un marcador vacío para una etapa futura.

:::example {id="smart-components/steps/marker" label="Números y puntos"}
:::

### Tamaño

`size` • valor predeterminado `1` • [referencia de atributos](#atributos)

Usa `size` de `1` (predeterminado) o `1/2` para tarjetas y paneles compactos. El marcador coincide con la altura de línea en ese tamaño, 24 o 20 píxeles respectivamente.

:::example {id="smart-components/steps/sizes" label="Dos tamaños"}
:::

## Estados

### Posición del paso

`current` • `0` predeterminado • [referencia de atributos](#atributos)

Por defecto, la posición determina el estado. Un paso antes del actual se completa, el paso actual se marca como tal, y los pasos siguientes son futuros.

:::example {id="smart-components/steps/current" label="Primer paso y todos los pasos completados"}
:::

### Estado explícito de un paso

`items` • [referencia de atributos](#atributos)

Usa `state` en el elemento para sobrescribir su estado posicional. Elige `done`, `skipped`, `running`, `error` o `ahead` para un paso anterior al actual que aún no esté completado. Describa un error en la segunda línea con `text`.

:::example {id="smart-components/steps/error" label="Pasos fallidos, omitidos y en curso"}
:::

### Desactivado

`items` • [referencia de atributos](#atributos)

Coloca `disabled: true` para evitar activar un paso aunque la navegación esté habilitada.

:::example {id="smart-components/steps/disabled" label="Paso desactivado"}
:::

## Comportamiento

### Navegación entre pasos

`navigation` • vacío por defecto • [referencia de atributos](#atributos)

Sin `navigation`, los pasos forman una lista pasiva. La página avanza el proceso usando sus propios botones Atrás y Siguiente. Con `navigation="visited"`, cada paso anterior se convierte en un botón, ya sea completado, saltado o fallido. Con `navigation="free"`, cada paso disponible puede activarse. El paso actual nunca es un botón.

Cuando el usuario activa un paso, este pasa a ser el actual y se propaga el evento `sf-steps-change`. Los índices `detail.previous` y `detail.current` empiezan en cero. `detail.item` contiene el paso seleccionado y `detail.items`, todos los pasos. Una llamada a `goToStep(index)` desde el código no emite el evento. Si devuelve `outcome: "applied"`, muestra el panel del paso actual.

:::example {id="smart-components/steps/navigation" label="Volver a un paso anterior" log="sf-steps-change" log_open=false}
:::

```js
const steps = document.querySelector('sf-steps');
steps.addEventListener('sf-steps-change', (event) => showPanel(event.detail.current));

document.querySelector('#next').addEventListener('click', () => {
  if (!validateCurrentPanel()) return;
  const result = steps.goToStep(Number(steps.getAttribute('current')) + 1);
  if (result.outcome === 'applied') showPanel(steps.current);
});
```

## Accesibilidad

- Da a `<sf-steps>` un nombre grupo accesible con `aria-label`. Por defecto utiliza el nombre localizado “Pasos”.
- El paso actual tiene `aria-current="step"`. Los lectores de pantalla anuncian cada etiqueta con su estado: completado, actual, próximo, error, saltado o en curso. Estos términos siguen el idioma de la página. Sustitúyelos por `completed-label`, `current-label` y los demás atributos en la referencia.
- Con `navigation`, un paso que el usuario puede volver es un botón nativo. `Tab` lo enfoca y `Enter` o `Space` lo activa.
- Los marcadores y las líneas que los conectan están ocultos para tecnologías de apoyo. El texto comunica el estado independientemente del color.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `size` | string | `1` | `1`, `1/2` | La barra: 1, o 1/2 para tarjetas y paneles densos. El marcador es la línea de texto de la barra (24 en 1, 20 en 1/2 en una computadora). |
| `marker` | string | `number` | `number`, `dot` | Con number se muestra el número del paso, una marca de verificación si está completado y «!» si hay un error. Con dot se usa un punto, adecuado para estados de solo lectura o tarjetas compactas. En ambos modos el marcador del paso completado está relleno, el del actual tiene relleno y anillo y el del pendiente queda vacío. |
| `layout` | string | `auto` | `auto`, `row`, `column`, `count` | En modo automático, los pasos se distribuyen en una fila si caben en una línea. Si no caben, se muestran en una columna con etiquetas de dos líneas. Cuando la lista mide menos de 30rem, CSS la dispone en columna antes de que el script mida su anchura (1.5.0). Por debajo de 20rem aparece el contador «Paso N de M · etiqueta» sobre sf-progress-bar. Los modos explícitos conservan la disposición elegida. Si una fila explícita supera el espacio disponible, se desplaza dentro del componente. |
| `navigation` | string | vacío | vacío, `visited`, `free` | Si se deja vacío, la lista es de solo lectura. Con visited, un paso anterior, completado, omitido o fallido se convierte en un botón de navegación. Con free se puede elegir cualquier paso habilitado. Al igual que en sf-wizard, el paso actual nunca se muestra como botón. |
| `error-step` | integer | — | 0 o superior | La forma anterior de marcar un paso fallido (sf-steps  1.3 y antes): leer hasta 2027-01-01 y anotar en SF.deprecations. Hoy un elemento indica el estado "error". |
| `completed-label` | string | — | — | Palabra que anuncia el lector de pantalla tras el nombre de un paso completado. Si se deja vacío, se usa el texto del idioma de la página («Completed» en inglés). |
| `current-label` | string | — | — | Palabra que anuncia el lector de pantalla tras el nombre del paso actual. Si se deja vacío, se usa el texto del idioma de la página («Current» en inglés). |
| `ahead-label` | string | — | — | Palabra que anuncia el lector de pantalla tras el nombre de un paso pendiente. Si se deja vacío, se usa el texto del idioma de la página («Upcoming» en inglés). |
| `error-label` | string | — | — | Palabra que anuncia el lector de pantalla tras el nombre de un paso que ha fallado. Si se deja vacío, se usa el texto del idioma de la página («Error» en inglés). |
| `skipped-label` | string | — | — | Palabra que anuncia el lector de pantalla tras el nombre de un paso omitido. Si se deja vacío, se usa el texto del idioma de la página («Skipped» en inglés). |
| `running-label` | string | — | — | Palabra que anuncia el lector de pantalla tras el nombre de un paso en curso. Si se deja vacío, se usa el texto del idioma de la página («In progress» en inglés). |
| `count-label` | string | — | — | Posición del paso en el contador. Se sustituyen {n} y {count} por sus valores. Si se deja vacío, se usa el texto del idioma de la página («Step {n} of {count}» en inglés). |
| `current` | integer | `0` | 0 o superior | El paso actual, desde 0. Igual al número de pasos: todos están completados y ninguno es actual. |
| `aria-label` | string | vacío | — | Si se deja vacío, se usa el texto del idioma de la página («Steps» en inglés). |
| `items` | array | `[]` | — | Pasos en orden como JSON: {label, text?, state?, disabled?}. El campo text proporciona la segunda línea de la columna (fecha, hora, indicación de que el paso es opcional o motivo de un error). state permite fijar el estado de un paso: done, skipped, running o error. Usa ahead para un paso anterior al actual que sigue pendiente. Si se omite el estado, lo determina la posición: done antes del paso actual, current en el paso actual y ahead después. Los nombres anteriores completed y default, equivalentes a done y ahead, se admiten hasta el 1 de enero de 2027. |

#### Común a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nombre de la variante de plantilla. |
| `root-class` | string | vacío | — | Clases que se añaden al elemento raíz renderizado por el componente. |
| `root-style` | string | vacío | — | Estilos en línea del elemento raíz renderizado por el componente, incluidas las propiedades personalizadas. |

Cada atributo tiene una propiedad en camelCase en el elemento. Por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad de `template` es `templateName`.

### Métodos

| Método | Devuelve | Descripción |
|:---|:---|:---|
| `goToStep(args: object\|number)` | object | Mueve el actual al paso en el índice, limitado a la lista; rechaza un deshabilitado o el paso actual. Mueve lo que indique la navegación (la navegación es lo que puede presionar un usuario). No envía sf-steps-change: que sea una presión del usuario. |
| `setState(nextState: object)` | object | Escribe cada clave como su atributo en kebab-case; un array (items) se escribe como JSON. false, null, undefined o vacía el atributo, true lo deja vacío. |
| `onStepChange(handler: function, options?: object\|boolean)` | object | Agrega un listener para sf-steps-change; el manejador se llama con (current, detail, event). Ignora un manejador que no sea una función. |

### Eventos

Los eventos se emiten en el elemento y se propagan. Sus nombres siguen el [vocabulario compartido](/es/guide/smart-components/names/). Para los eventos del elemento base, consulta [Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

| Event | `detail` | Cuándo se emite |
|:---|:---|:---|
| `sf-steps-change` | `{ previous: number, current: number, item: object, items: array }` | — |

### Acerca del componente

| | |
|:---|:---|
| Etiqueta | `<sf-steps>`, contrato `smart.steps` versión `1.5.1` |
| Distribución | Versión del framework `ui-da57c86bfa12` |
| [Estado](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Está documentado y probado en su propio escenario. Sigue pendiente su validación en productos y puede cambiar en versiones futuras. |
| Antes de cargar el código | El servidor reserva espacio mediante un bloque provisional (`data-sf-skeleton="block"`). Véase [Espacio reservado antes de que se cargue el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Exponido como una lista. Proporciona una etiqueta o `aria-label`. Soporta `Tab`, `Enter` y `Space`. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/steps` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-steps` |

## Véase también

- [Indicador de pasos con clases CSS](/es/components/navigation/step/) muestra etapas en marcado estático.
- [Ruta de navegación](/es/smart/navigation/breadcrumbs/) muestra una ruta a través de la jerarquía de páginas.
- [Pestañas](/es/smart/navigation/tabs/) muestra paneles que se pueden visitar en cualquier orden.
- Recetas: [Finalización de la compra](/es/recipes/edit/checkout/), [Estado del pedido o de la solicitud](/es/recipes/progress/order-status/)
