---
title: "Control segmentado"
description: "Selecciona exactamente un valor de varios: período, apariencia de la lista, filtro, tema de presentación — mediante botones o segmentos en la barra."
---

# Control segmentado

:badge[sf-segmented]{variant=outline scheme=on-surface size=1/2} :badge[1.8.6]{variant=outline scheme=on-surface size=1/2}

El interruptor segmentado permite seleccionar exactamente un valor de varios y lo aplica inmediatamente: periodo de reporte, tipo de lista, filtro, tema de presentación. Tiene dos tipos: pista, en la que sobre el segmento seleccionado se coloca un marcador, este es el tipo predeterminado, y botones enlazados, en los que el segmento seleccionado está relleno de color. La selección, el teclado, el evento y el funcionamiento en el formulario son iguales para ambos tipos.

Para acciones independientes que pueden ser pulsadas en cualquier combinación, utilice [botones en fila](/es/smart/actions/buttons/#grupo-de-botones). Botones en fila sin selección, en clases, — [Grupo de botones](/es/components/actions/button-group/).

## Ejemplo

:::example {id="smart-components/button-group/overview" label="Apariencia de la lista de tareas" preview=sandbox log_console=true log_open=false}
:::

:::example {id="smart-components/segmented/overview" label="Período de reporte"}
:::

Al interruptor le son necesarios nombre, opciones y valor seleccionado; sin `appearance` se dibuja con una trayectoria, el botón enlazado establece `appearance="buttons"`:

```html
<sf-segmented aria-label="Período de reporte" value="week"
  items="day::Día|week::Semana|month::Mes"></sf-segmented>

<sf-segmented appearance="buttons" aria-label="Período de reporte" value="week"
  items="day::Día|week::Semana|month::Mes"></sf-segmented>
```

El interruptor sin `value` no destaca nada.

## Cuándo usarlo

- **Un valor de dos de cinco.** Período de presentación, tipo de lista, modo, filtro: La selección cambia de página inmediatamente.
- ** Botones o pista.** Botones más visibles ○ úselos cuando la selección está en la pantalla. La barra de herramientas es más baja para la selección secundaria junto a la acción principal.
- **Sus firmas son breves.** Firmas largas y muchas opciones en [lista de reproducción](/es/smart/navigation/dropdown/) o [Interruptores](/es/smart/forms/radio/).
- **Las opciones cambian los paneles** ○ Esto [pestañas](/es/smart/navigation/tabs/): tienen paneles de contenido.
- **Acciones independientes** — no un interruptor, sino [botones encajados](/es/smart/actions/buttons/#grupo-de-botones).
- **Un botón.** Si los valores van en círculo (velocidad, orden de clasificación, tema), tome [botón ciclista](/es/smart/actions/buttons/#alternar-entre-varios-valores): Cada pulsación da el siguiente valor.

## Tareas habituales

### Interruptor de tema

`theme-switch` · [Referencia](#atributos)

Conmutador de tema listo: tres puntos con solo ícones — como en el sistema, claro y oscuro.

:::example {id="smart-components/segmented/theme-switch" label="Interruptor" preview=sandbox log_console=true log_open=false}
:::

El tema de los ejemplos lo define el propio sitio de documentación, por lo que aquí la opción no cambia y `change` no se aplica. En tu página, el interruptor cambia inmediatamente el tema.

`items` no es necesario: las etiquetas y el nombre «Temas» se toman del idioma de la página. Elige inmediatamente y cambia el tema de la página, quedando registrado; `change` aparece cuando ya se ha cambiado el tema. El seleccionado permanece lo que el usuario eligió: «Como en el sistema» no cambia a «Oscura» cuando el sistema es oscuro. El interruptor monitorea también el tema modificado en otro lugar de la página.

Si para el tema hay espacio para solo un botón, usa `theme-cycle` de [botón](/es/smart/actions/buttons/#alternar-entre-varios-valores) o [botón-icona](/es/smart/actions/icon-buttons/#alternar-entre-varios-valores): cada clic establece el siguiente tema.

### Dos lenguajes en la cabecera

Para dos idiomas del menú no es necesario: el interruptor muestra ambos al mismo tiempo, la selección requiere un solo clic. En el ejemplo, el interruptor cambia el idioma del menú de la cabecera.

:::example {id="smart-components/segmented/language" label="Español e inglés en la cabecera" preview=sandbox log_console=true log_open=false}
:::

Suscripciones `RU`, `EN`: son breves y no dependen del idioma de página. `change`, una página, llama a `SF.language.use(value)` y coloca el documento `lang`.

### Número en la opción

`items` • Campo `count` • [Manual](#atributos)

El número después de la etiqueta indica el número de entradas en cada opción de filtro.

:::example {id="smart-components/segmented/counts" label="Filtro con números" preview=sandbox log_console=true log_open=false}
:::

El número entra en el nombre de la opción y aparece en `event.detail.item` . Solo se especifica en el registro `items` con la matriz JSON.

## Aspecto visual

El aspecto, el color, el tamaño y la forma definen atributos independientes, como en las [botones](/es/smart/actions/buttons/#aspecto-visual).

### Apariencia

`appearance` • por defecto `track` • [guía](#atributos)

La vista decide cómo se ve el interruptor; la selección y el teclado son los mismos.

:::example {id="smart-components/button-group/appearance" label="Tipos de apariencia" preview=inline}
:::

| Valor | Cuándo usarlo |
| :--- | :--- |
| `track` | Órdenes con capa debajo de la selección: selección silenciosa, predeterminada |
| `buttons` | botones de encuadernación con el marco seleccionado por la barra: selección a la vista de los demás botones |

### Color

`scheme` • por defecto `primary` • [guía](#atributos)

El color del botón seleccionado y el color de la capa en la pista de color.

:::example {id="smart-components/button-group/scheme" label="Colores" preview=inline}
:::

| Valor | Cuándo usarlo |
| :--- | :--- |
| `primary` | La elección a la vista, no hay acción principal cerca. |
| `secondary` | Selección silenciosa junto a la acción principal; sólo en la pista (`appearance="track"`) |
| `on-surface` | Selección neutral sin color del proyecto |

### Ficha

`plate` • Predeterminado `raised` • Sólo en la pista: [Manual](#atributos)

Llorar marca el segmento seleccionado: color o superficie arriba.

:::example {id="smart-components/segmented/plate" label="Fondo y color" preview=inline}
:::

| Valor | Cuándo usarlo |
| :--- | :--- |
| `raised` | Lápiz neutral con sombra, predeterminado: el color sigue siendo la acción principal |
| `scheme` | Lápiz de color `scheme`: acento para un interruptor de ese tipo en la pantalla |

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

El tamaño del interruptor lleva el interruptor a los campos y botones de cerca: la escala es la misma que los botones.

:::example {id="smart-components/button-group/sizes" label="Tamaños" preview=inline}
:::

La misma altura que un botón de la misma talla, por lo que se pone en fila con los botones sin pegar. Los segmentos dentro de la pista están por debajo del botón, la sangría de la pista es igual a la diferencia.

:::example {id="smart-components/segmented/sizes" label="Fondo junto a los botones" preview=inline}
:::

### Altura

`height` • por defecto `default` • [guía](#atributos)

`height` selecciona uno de los niveles de altura, como en [Botones](/es/smart/actions/buttons/): `low`, `default`, `high` o `highest`. Cambian la altura y el espacio lateral, mientras que el texto y los iconos conservan su tamaño. Una pista tiene la misma altura que un botón con el mismo tamaño y ajuste de altura, de modo que ambos se alinean en la fila.

:::example {id="smart-components/segmented/height" label="Cuatro alturas" preview=inline}
:::

### Densidad

`data-sf-density` • [densidad](/es/guide/size-and-type/density/)

En la densidad compacta `data-sf-density="compact"`, el interruptor, junto con los botones y los campos, se bajará a una etapa en la raíz de la pantalla o panel. No hay ningún elemento separado de densidad en el interruptor.

:::example {id="smart-components/segmented/density" label="Normal y compacta" preview=inline}
:::

### Radio de las esquinas

`radius` · [Referencia](#atributos)

Los ángulos exteriores del interruptor reciben el redondeo. Sin el atributos, se redondean como todos los controles; `square` elimina el redondeo, `rounded` hace que los bordes sean completamente circulars.

:::example {id="smart-components/button-group/radius" label="Redondez de los botones" preview=inline}
:::

En la pista, la capa y la pista son concéntricas: `square` hace que la capa sea rectangular, `rounded`, la capa y la pista con las pastillas.

:::example {id="smart-components/segmented/radius" label="Redondez del contorno"}
:::

### Orientación

`orientation` • por defecto `horizontal` • [guía](#atributos)

Las opciones están en la fila o columna. Las flechas de ambos ejes funcionan en cualquier dirección.

:::example {id="smart-components/button-group/options" label="Orientación" preview=inline}
:::

:::example {id="smart-components/segmented/vertical" label="Ruta por columna" preview=inline}
:::

### Iconos

`items` • Campos `icon`, `icon-only` • [Manual](#atributos)

Icono está en la etiqueta o lo reemplaza.

:::example {id="smart-components/segmented/icons" label="Iconos" preview=inline}
:::

Con `icon-only`, la etiqueta está oculta en el ojo; especifique el punto y `aria-label` ° es el nombre de la opción para el distribuidor de pantalla. Sólo tome los iconos para los iconos conocidos de la lista, la cuadrícula, el tema.

### Ancho completo

`full-width` • Sólo en la pista: [Manual](#atributos)

La pista se extiende por el ancho del contenedor, los segmentos lo dividen a partes iguales: el interruptor se levanta bajo el título de la tarjeta.

:::example {id="smart-components/segmented/full-width" label="A toda la anchura de la tarjeta" preview=inline}
:::

### Contenedor estrecho

La pista no se mueve ni amplía la página: si los segmentos no se colocan, la pista se mueve dentro de sí misma.

:::example {id="smart-components/segmented/narrow" label="Cinco opciones en una columna estrecha" preview=inline}
:::

Desplazar salida de emergencia. Si las opciones no se colocan regularmente, reduzca las etiquetas, deje los iconos o tome la lista de reproducción.

### Sus colores

Los colores de las pistas, los segmentos y los abrigos fijan variables públicas en `<sf-segmented>` o en cualquier antepasado.

:::example {id="smart-components/segmented/variables" label="Sus variables"}
:::

| Variable | Qué define |
| :--- | :--- |
| `--sf-button-group-background-color` | relleno de la vía |
| `--sf-button-group-padding` | El sangrado de la pista, es el intervalo entre segmentos. |
| `--sf-button-group-radius` | Rebobinar el segmento y el caparazón; pista ○ más sangrado |
| `--sf-button-group-color` | Firma y icono del segmento no seleccionado |
| `--sf-button-group-plate-background-color` | relleno de la plantilla |
| `--sf-button-group-plate-color` | Firma, icono y número en la capa |
| `--sf-button-group-count-color` | número del segmento no seleccionado |

Seleccione las funciones del tema (`--sf-secondary-container` , `--sf-on-secondary` ) en lugar de los colores fijos: el interruptor se lee en ambos temas. La etiqueta del segmento no seleccionado es igual o superior a 4.5:1 en la relleno de la pista. El factor `radius` es más importante que la variable `--sf-button-group-radius`.

## Estados

La orientación, el pulsado y el foco del interruptor se muestran a sí mismo. Las otras estados determinan el atributos y campos de opciones.

### Inaccesible

`disabled` · [Referencia](#atributos)

`disabled` en el interruptor lo desconecta todo, la bandera `disabled` en la opción ~ es la única opción.

:::example {id="smart-components/button-group/state-disabled" label="Inaccesibles" preview=inline}
:::

No se puede elegir una opción no disponible, los tiradores la pierden.

### Carga de versión

`items` • Campo `loading` • [Manual](#atributos)

Mientras la opción se prepara, la opción muestra el indicador de carga y no se presiona.

:::example {id="smart-components/button-group/loading" label="Opciones en la carga" preview=inline}
:::

:::example {id="smart-components/segmented/disabled" label="Carga de versión" preview=inline}
:::

Spinner está parado en la parte superior del icono, y sin el icono de la etiqueta, el ancho de la opción no cambia. Para quitar la descarga, vuelva a pasar `items` sin el campo `loading`.

## Uso desde JavaScript

El interruptor crea, escucha y cambia de JavaScript como un elemento normal.

### Variantes

`items` · [Referencia](#atributos)

Las opciones se transfieren a `items` mediante un breve registro o matriz de JSON.

:::example {id="smart-components/button-group/items" label="Registros de opciones" preview=inline}
:::

Una breve entrada de la línea donde las opciones están separadas por `|` y partes de la opción `::`: valor, firma y banderas por coma, por ejemplo `day::Día|year::Año::disabled`. La bandera `icon=nombre` añade un icono.

| Campo en JSON | ¿Qué proporciona? |
| :--- | :--- |
| `value`, `label` | valor y etiqueta |
| `icon`, `icon-only` | Hipótesis antes o en su lugar |
| `count` | número después de la etiqueta |
| `aria-label` | nombre de opción sólo con icono |
| `disabled`, `loading` | opción no disponible y opción de carga |
| `lang` | Idioma de firma, si no es el idioma de página: /Deutsch se lee en alemán |

Los valores no se repiten: se pasa por alto la opción del valor ya ocupado.

### Selección

`value` · [Referencia](#eventos)

Presiona o flecha selecciona la opción y envía el evento emergente `change`. Los métodos `select({value})` y `clear()` cambian la selección del código y envían el mismo evento.

:::example {id="smart-components/button-group/events" label="Selección del código" preview=sandbox log_console=true log_open=false}
:::

| Campo `detail` | Contenido |
| :--- | :--- |
| `previous` | valor antes de cambiar; cadena vacía si no hay opción |
| `value` | nuevo valor; después de `clear()` |
| `item` | datos de la opción seleccionada; después de `clear()` X`null` |

Reiniciar la opción actual y seleccionar lo que no hay disponible no cambia nada. Guardar la opción y aplicar el tipo de tarea de la página.

```js
const group = await SF.createAsync('button-group', {
  ariaLabel: 'Período de reporte',
  appearance: 'segmented',
  items: 'day::Día|week::Semana|month::Mes',
  value: 'week',
});
document.querySelector('#report-toolbar').append(group);

group.addEventListener('change', (event) => {
  loadReport({period: event.detail.value});
});
```

### En un formulario

`name` · [Referencia](#atributos)

Con `name`, el interruptor envía el valor seleccionado junto con el formulario.

:::example {id="smart-components/button-group/form" label="Formulario" preview=sandbox log_console=true log_open=false}
:::

El formulario recibe `name=value` de la opción seleccionada, la descarga devuelve el valor con el que se escribió el interruptor y el interruptor no está incluido en el envío.

## Accesibilidad

El interruptor necesita un nombre en `aria-label`: las etiquetas de las opciones no lo sustituyen. En el interruptor de tema, el nombre ° Tema-k es predeterminado. La opción con el icono es su firma o el campo `aria-label`: la etiqueta está oculta en el ojo, pero lee el motor de pantalla.

El interruptor de interruptores `radiogroup` tiene una parada de Tab en la versión seleccionada. Las flechas, Home y End se desplazan en círculo y se seleccionan de inmediato.

La opción seleccionada no es sólo de color: el distribuidor de pantalla escucha `aria-checked="true"`. El anillo de truco de la pista se dibuja dentro del segmento y no corta a los vecinos.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `name` | cadena | vacío | — | Nombre del campo de formulario: El valor seleccionado sale con el formulario, la descarga del formulario devuelve el grupo inicial, el grupo no disponible no se envía. |
| `theme-switch` | sí/no | ninguno | — | Interruptor de tema listo: tres botones iconos de ○ tema sistémico, claro y oscuro, con firmas en el idioma de la página. Muestra el tema actual y lo cambia. `items` no es necesario. |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Tamaño de todos los botones del grupo: `1/3` ○ Los más pequeños, `3` :: Las más grandes. |
| `height` | cadena | `default` | `low`, `default`, `high`, `highest` | Altura del control, como la de `sf-button`: `size` crea texto, iconos y escala interna, `height` Seleccione la altura de los escalones del tamaño de `low`, `default`, `high`, `highest`La misma altura que `sf-button` el mismo tamaño y altura, y la vista del botón de dibujo `sf-button` el valor no se lee como `default`, con una advertencia en la consola. |
| `scheme` | cadena | `primary` | `primary`, `secondary`, `on-surface` | Esquema de color del botón de la vista `buttons` seleccionado y de los abrigos en la pista cuando la capa `scheme` es `buttons` `secondary` se dibuja como `on-surface`, el nombre sf-button para ella (C116). |
| `appearance` | cadena | `track` | `track`, `buttons` | El tipo de botón (D11c). `track` , por defecto, es una pista semivisual con el abrigo de la opción seleccionada. `buttons` ○ botón de acceso con el marco seleccionado por el borde: para formularios y paneles en el fondo normal, junto a otros botones. La selección, el teclado y los eventos son los mismos. Los valores anteriores de `segmented` y `default` son los nombres antiguos `track` y `buttons`. |
| `plate` | cadena | `raised` | `raised`, `scheme` | Llora bajo la opción seleccionada en la pista. `raised` (predeterminado) ○ Superficie neutra de sombra: en el tema de la luz blanca, en el paso oscuro de un relleno, en la pista más clara de cualquier lugar. `scheme` relleno de color del esquema: acento para el único interruptor de este tipo en la pantalla. |
| `backdrop` | cadena | `surface` | `surface`, `color`, `media` | `surface`, por defecto, página, tarjeta o panel; pista de relleno de contenedor. `color` ○ un lugar de color (base de marca, raya de color): las pistas y las etiquetas toman el color del texto del lugar y se leen en cualquier color. `media`, foto o video: pista de vidrio oscuro (negro 48% con borroso), firmas y la capa blanca, igual en ambos temas. |
| `full-width` | sí/no | ninguno | — | En la pista, el interruptor toma toda la anchura del contenedor, y las opciones lo dividen por igual. |
| `radius` | cadena | vacío | Vacio, `default`, `square`, `rounded` | Redondeo, igual que en `sf-button`. Si se omite, se usa el radio de los controles. Dentro de una pista, el segmento tiene el radio de un botón con el mismo valor. Al radio de la pista se le suma su espacio interior. Con `rounded` ambos tienen forma de píldora. |
| `orientation` | cadena | `horizontal` | `horizontal`, `vertical` | Dirección: `horizontal` ° botones en fila, `vertical`  ° columna; las flechas del teclado son las mismas. |
| `disabled` | sí/no | ninguno | — | Todo el grupo no está disponible. |
| `invalid` | sí/no | ninguno | — | Estado de error: El borde del grupo con el color del error (contorno de pista o marco de botones) y `aria-invalid` en el grupo de radionópodos. |
| `error-message` | cadena | vacío | — | El texto bajo el elemento mientras esté en estado de error, con el color del error: que no es como todos los campos de familia lo dicen (`sf-input`, `sf-input-choice`); describe el control original. Sin `invalid`, nada se dibuja. |
| `value` | cadena | vacío | — | Valor de el botón seleccionada. |
| `aria-label` | cadena | vacío | — | Nombre de la banda para la pantalla. |
| `items` | lista: objeto | `[]` | por ejemplo `[{"value":"list","label":"List","icon":"list"},{"value":"grid","label":"Grid","icon":"grid_view"}]`, `[{"value":"all","label":"Todo","count":24},{"value":"light","label":"Claras","count":17},{"value":"dark","label":"Oscuras","count":7}]` | Botones de grupo de la lista: cada `value` , `label` , a petición de `lang` , `icon` , `count` , `icon-only` , `disabled` y `loading`. |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el grupo. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `select(args: object)` | objeto | Elige el botón por valor si está disponible. |
| `clear()` | objeto | Anula la selección. |
| `focus()` | objeto o vacío | Traduce el foco al botón seleccionado, y si no hay elección, a la primera opción disponible. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `change` | `{ previous: string, value: string, item: object\|null }` | La elección ha cambiado, incluyendo `select()` o `clear()`. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-segmented>`, contrato `smart.segmented` versión `1.8.6` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | De prueba: puede cambiar en las próximas versiones; funciona en la Estudio, no ha sido verificado en los productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como grupo de interruptores; se necesita una firma o `aria-label`; del teclado: `Tab` , `←` , `→` , `↑` , `↓` , `Home` , `End`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/segmented` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-segmented` |

### Para desarrolladores

**Variantes de código.** `items` del código, entregue la cadena o matriz JSON en un atributos: la matriz que se transfiere a `SF.create` se convierte en valor a través de un espacio.

**Tema.** El interruptor del tema cambia el tema a través del cargador Framework (`SF.Loader.setTheme`); sin el cargador, la elección no cambia.

**Clases de pista.** El interruptor dibuja una pista en el bloque [grupos de botones](/es/components/actions/button-group/) `sf-button-group` y le da sus clases: `sf-button-group--segmented`, segmentos `sf-button-group-segment`, el abrigo `sf-button-group-plate`, número `sf-button-group-count`, así como esquemas, redondeos, tamaño y estado de la pista (`--primary`, `--secondary`, `--on-surface`, `--backdrop-color`, `--backdrop-media`, `--plate-raised`, `--radius-*`, `--size-*`, `--full-width`, `--folded`, `sf-button-group-narrow`Los atributos los definen `<sf-segmented>`, no el diseño manual.

** Nombres antiguos.** La etiqueta anterior `sf-button-group` funciona hasta 2027-01-01, y `appearance` toma los valores anteriores `segmented` y `default`; el nuevo diseño escribe `sf-segmented`, `track` y `buttons`.

## Véase también

- [Botones](/es/smart/actions/buttons/) ○ Los botones de los que se ha recogido el interruptor y los botones de las conexiones para la acción independiente.
- [Botón ciclista](/es/smart/actions/buttons/#alternar-entre-varios-valores) ○ Un botón que pulsa el siguiente valor.
- [Pestañas](/es/smart/navigation/tabs/) ○ cuando las opciones cambian los paneles de contenido.
- [Grupo de botones en clase](/es/components/actions/button-group/) :: La adopción de medidas independientes en el marco general de las clases.
- [Tema](/es/components/tools/theme/) Clases de tema y botones `sf-theme-button`.
- Recetas: [Personalización del color y el tema](/es/recipes/edit/brand-theme/), [Barra de herramientas de una lista](/es/recipes/find/list-toolbar/), [Período de un informe](/es/recipes/find/report-period/), [Barra de avisos del sistema](/es/recipes/notify/system-bar/), [Lista de registros](/es/recipes/find/resource-list/), [Lista de notificaciones](/es/recipes/notify/notifications/)
