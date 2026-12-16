---
title: "Control de intervalo"
description: "Permite seleccionar un valor o dos extremos arrastrando los controles dentro de una escala con límites definidos."
---

# Control de intervalo

:badge[sf-slider-range]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

El control deslizante presenta una escala con uno o dos tiradores para ajustar de forma aproximada un precio, volumen o distancia. Si necesitas un valor exacto, añade un [campo de texto](/es/smart/forms/inputs/) junto a la escala.

`<sf-slider-range>` genera a partir de sus atributos el marcado del [control deslizante con clases CSS](/es/components/forms/range-slider/).

## Ejemplo

:::example {id="smart-components/range-slider/overview" label="Resultado" preview=sandbox log="change" log_console=true log_open=false}
:::

## Marcado

Asigna al deslizador un nombre accesible y un valor.

```html
<sf-slider-range aria-label="Volumen" value="30"></sf-slider-range>
```

El tirador recibe `aria-label` o `aria-labelledby` de `<sf-slider-range>`. Define los límites con `min` y `max`; sus valores predeterminados son 0 y 100. `value` mantiene el valor actual. Para dos tiradores, utiliza dos números separados por comas. Los valores fuera de rango se ajustan al límite más cercano.

## Variantes

### Un valor o un intervalo

`value`, `multiple`, `margin` · [Referencia](#atributos)

Dos números en `value` o el atributo `multiple` crean dos tiradores para los límites inferior y superior. `margin` establece su separación mínima. Asigna a cada tirador su propio nombre accesible usando `lower-label` y `upper-label`.

:::example {id="smart-components/range-slider/handles" label="Uno o dos tiradores"}
:::

### Nombre y valor

`label`, `value-display`, `prefix-text`, `suffix` · [Referencia](#atributos)

`label` es la etiqueta visible sobre el control y también identifica los tiradores. `value-display` determina cómo se presenta el valor: `none` (predeterminado) lo oculta visualmente, pero cada tirador lo anuncia; `text` lo muestra al final de la fila de la etiqueta; `tooltip` lo muestra en una burbuja sobre el tirador al arrastrarlo o enfocarlo con el teclado. `prefix-text` y `suffix` añaden unidades.

:::example {id="smart-components/range-slider/labels" label="Nombre y valor"}
:::

### Entrada de rango

`field` · [Referencia](#atributos)

`field` añade un campo al final de la fila de la pista. Muestra un número para un tirador o un rango como «+5000–+20 000» para dos. Coincide con la altura de un campo del mismo tamaño, alineando el deslizador con los campos de formulario vecinos. Escribiendo un valor y presionando `Enter` o dejando el campo mueve el tirador. Arrastrando el tirador actualiza el campo.

:::example {id="smart-components/range-slider/field" label="Entrada de rango"}
:::

### Marcas y etiquetas de escala

`ticks`, `scale`, `marks` · [Referencia](#atributos)

`ticks` Pone un punto en la pista en cada paso, cuando no más de 20 pasos. `scale` Firma dos extremos de la escala bajo la pista. `marks` Firma los valores seleccionados: `"1:No muy bien.,3:Está bien.,5:Genial."`.

:::example {id="smart-components/range-slider/ticks" label="Diferencias y firmas"}
:::

### Relleno de la escala

`connect` · [Referencia](#atributos)

`connect` controla el segmento que se llena. Para un tirador, `lower` (el predeterminado) se llena desde el mínimo hasta el tirador. `upper` se llena desde el tirador hasta el máximo para ajustes como “al menos”. Para dos tiradores, el relleno abarca la distancia entre ellos. `connect="false"` elimina el relleno.

:::example {id="smart-components/range-slider/connect" label="Relleno de la escala"}
:::

### Incremento y precisión

`step`, `page-step`, `precision` · [Referencia](#atributos)

`step` define el paso. Si se omite, el valor cambia de forma continua. `page-step` controla cuánto avanzan `PageUp` y `PageDown` (diez pasos por defecto). `precision` indica el número de decimales. Si se omite, se usa la precisión de `step`. Los miles se agrupan según el idioma de la página, por ejemplo «20 000».

:::example {id="smart-components/range-slider/step" label="Incremento y precisión"}
:::

## Estados

### Deshabilitado

`disabled` · [Referencia](#atributos)

`disabled` desactiva el control deslizante. Llame a `setDisabled()` para hacer lo mismo programáticamente.

:::example {id="smart-components/range-slider/state-disabled" label="Diapositiva no disponible"}
:::

### Solo lectura

`readonly` · [Referencia](#atributos)

`readonly` muestra el valor sin permitir ediciones. Un borde ligero de sólo lectura coincide con la altura del campo, y el tirador y el relleno son grises. Los tiradores permanecen en el orden `Tab` y anuncian sus valores.

:::example {id="smart-components/range-slider/readonly" label="Sólo lectura"}
:::

## Comportamiento

### Valor y evento

Liberar un tirador, hacer clic en la pista o mover un tirador por teclado envía un evento `change` burbujeante. Su `event.detail` contiene:

| Campo | Contenido |
| :--- | :--- |
| `value` | Número o, con dos tiradores, un array de dos números. |
| `values` | Array de todos los valores del tirador |
| `handleCount` | Número de tiradores: 1 o 2 |
| `handle` | Índice basado en cero del tirador que se movió |

Establecer un valor programáticamente no envía `change`. Mientras se arrastra, el valor cambia continuamente. `onUpdateValue(handler)` llama al controlador en cada paso con el valor actual como su primer argumento.

:::example {id="smart-components/range-slider/range" label="Variación del precio"}
:::

### Valores programáticos y de forma

La propiedad `value` devuelve el valor actual como una cadena, separada por coma para dos tiradores. La asignación o `setValue()` acepta una cadena, número o matriz. El atributo `value` rastrea los tiradores.

Establecer `name` para enviar el deslizador con un formulario. Un solo tirador envía un número. Dos tiradores envían dos entradas con el mismo nombre (`price=5000&price=20000`). Un deslizador desactivado no envía nada.

```js
const price = document.querySelector('sf-slider-range[name="price"]');
price.addEventListener('change', (event) => {
  console.log(event.detail.values);
});
price.setValue([10000, 30000]);
```

### Control con el teclado

Las flechas desplazan el tirador un paso. `PageUp` y `PageDown` lo desplazan en `page-step`. `Home` y `End` llevan al menor y al mayor valor disponible. `keyboard="false"` desactiva el teclado. Conserva la navegación por teclado si no hay otro modo de introducir el valor.

## Accesibilidad

- Dar al deslizador un `label` visible o poner `aria-label` en `<sf-slider-range>` para nombrar el tirador. Para dos tiradores, proporcionar nombres separados usando `lower-label` y `upper-label`.
- Cada tirador tiene su propia parada de `Tab` y el rol `slider`. Anuncia su valor actual con `prefix-text` y `suffix` y los límites permitidos teniendo en cuenta la posición del otro tirador.
- Las flechas desplazan el tirador un paso. `Home` y `End` llevan al menor y al mayor valor disponible. `keyboard="false"` desactiva el teclado. Conserva la navegación por teclado si el control es el único medio de introducir el valor.
- En diseños de derecha a izquierda, el mínimo está a la derecha.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `min` | número | `0` | — | — |
| `max` | número | `100` | — | — |
| `start` | cadena | vacío | — | — |
| `multiple` | sí/no | ninguno | — | — |
| `step` | número | — | — | — |
| `page-step` | número | — | — | Distancia que recorre el tirador al pulsar PageUp, PageDown o Mayús con una flecha. El valor predeterminado equivale a diez pasos, como en `sf-input-quantity`. |
| `ticks` | sí/no | ninguno | — | Dibuja un punto en cada paso cuando haya como máximo veinte pasos, usando el color de la superficie subyacente del deslizador. |
| `scale` | sí/no | ninguno | — | Mostrar el mínimo y máximo por debajo de la pista utilizando la localización y los dígitos del deslizador. |
| `marks` | cadena | vacío | — | Etiquetas debajo de la pista en valores seleccionados. Suministrar valores separados por comas: pares de texto como "1:poor,3:promedio,5:excelente". Un valor sin texto muestra el número. Reemplaza las etiquetas de endpoint. |
| `field` | sí/no | ninguno | — | Campos de mínimo y máximo (C80, C202, C261). A partir de 26rem de anchura del propio control, aparece un campo al final de la pista con un valor como «5000 – 20 000 ₽» o con un solo número. Por debajo de esa anchura, aparecen dos campos debajo de la pista, «desde…» y «hasta…», que aprovechan todo el ancho disponible. Cada número cabe por completo. Si ambos campos no caben juntos, el segundo pasa a la línea siguiente (C261). Indica la unidad en la etiqueta («Precio, ₽»). La altura sigue la escala de tamaños. Escribe un número con o sin unidad y confirma con Intro o sal del campo para actualizar el tirador. Arrastrar el tirador actualiza el número. Esta variante oculta el valor al final de la etiqueta. |
| `margin` | cadena | vacío | — | — |
| `connect` | cadena | vacío | — | — |
| `keyboard` | sí/no | sí | — | — |
| `label` | cadena | vacío | — | Etiqueta visible sobre el control. Da nombre a los tiradores salvo que se indique mediante `aria-label`, `aria-labelledby` o `lower-label` y `upper-label`. Hasta el 2027-01-01, los valores `none`, `text` y `tooltip` conservan el significado de `value-display`. |
| `hint` | cadena | vacío | — | Texto de ayuda bajo el campo, como en `sf-input` (C153). Usa el color de ayuda y un tamaño inferior al valor. Cada tirador y cada campo del intervalo lo referencia mediante `aria-describedby`. |
| `help` | cadena | vacío | — | Muestra la ayuda mediante un signo de interrogación (`sf-help-mark`, C133) después de la etiqueta, como `help` en `sf-input` (C153 (8)). Mantiene la altura de la línea y el tamaño de la etiqueta. El signo queda fuera del nombre accesible de los tiradores. |
| `value-display` | cadena | `none` | `none`, `text`, `tooltip` | Con `none` el valor queda oculto, aunque los tiradores siguen anunciándolo. Con `text` aparece al final de la etiqueta y con `tooltip`, sobre el tirador al arrastrarlo o enfocarlo con el teclado. El nombre antiguo del atributo, `label`, se admite hasta el 2027-01-01. |
| `size` | cadena | `1` | `1/2`, `1`, `2` | La altura de la fila sigue la escala de los campos del formulario: 32, 40 o 48 px (28, 36 o 44 px en teléfonos). Los tiradores miden 20, 24 o 28 px, respectivamente. |
| `prefix-text` | cadena | vacío | — | — |
| `suffix` | cadena | vacío | — | — |
| `lower-label` | cadena | vacío | — | — |
| `upper-label` | cadena | vacío | — | — |
| `precision` | entero | — | 0; a 20 | Dígitos después de la marca decimal en el valor mostrado y leído; vacía los toma de `step` (0,5 tiene uno), como sf-input-quantity, y menos que el paso nunca se muestran, por lo que un valor no se redondea su paso. Anteriormente `decimals`, un alias hasta 2027-01-01. |
| `grouping` | sí/no | sí | — | Agrupar miles de lenguajes de la página (“20.000”); `grouping="false"` escribe los dígitos juntos, durante un año o un código. |
| `locale` | cadena | vacío | — | Idioma en el que se escribe el valor; no se especifica el idioma de página (en inglés)`lang`), por lo que la página rusa lee2,5 kg-kg. |
| `tooltip-position` | cadena | vacío | — | Posición del indicador de valor al arrastrar un tirador: `top` (predeterminada) o `bottom`. |
| `label-position` | cadena | vacío | — | — |
| `disabled` | sí/no | ninguno | — | — |
| `readonly` | sí/no | ninguno | — | Muestra un borde claro y un color neutro en los tiradores y la pista rellena. Los tiradores conservan el foco, exponen `aria-readonly` y anuncian el valor. El teclado y el puntero no pueden modificarlo. El formulario sigue enviándolo. |
| `name` | cadena | vacío | — | Nombre con el que se envía el valor. Un tirador envía un número y dos tiradores envían dos entradas con el mismo nombre (`price=5000&price=20000`). El control deshabilitado se excluye del envío. |
| `value` | cadena | vacío | — | — |
| `aria-label` | cadena | vacío | — | — |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento dibujado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `getSliderRoot()` | objeto o vacío | Devuelve la raíz del control deslizante interno (. sf-range-slider), o nulo antes de renderizar. |
| `getValue()` | número, matriz o null | Devuelve el valor actual del deslizador: un número con un tirador, un array de dos números con dos; nulo antes de que se construya el deslizador. |
| `setValue(nextValue: number\|string\|array)` | objeto | Establece el valor a partir del código (un número, una cadena separada por comas o un array). El conteo de manillar sigue el valor a menos que el múltiplo se establezca explícitamente; el valor admitido por rango, paso y margen se refleja en el atributo valor. No cambia el envío. |
| `setDisabled(nextValue?: boolean)` | objeto | Establece o elimina el atributo desactivado y vuelve a renderizar. |
| `setState(nextState: object)` | objeto | Aplica las opciones. value utiliza setValue, multiple define explícitamente el número de tiradores y disabled utiliza setDisabled. Las demás claves se escriben como atributos en kebab-case: false, null, undefined o un valor vacío eliminan el atributo. true lo establece sin valor. |
| `onUpdateValue(handler: function, options?: object\|boolean)` | objeto | Añade un oyente para sf-range-slider-update; el manejador se llama con (valor, detalle, evento). Ignora un manejador no funcional. |
| `onSliderUpdate(handler: function, options?: object\|boolean)` | objeto | Igual que enUpdateValue. |
| `onChange(handler: function, options?: object)` | — | Cambio de enlace, el valor comprometido: handler(valor, detalle, evento). Devuelve el elemento. |
| `onSliderChange(handler: function, options?: object\|boolean)` | objeto | Lo mismo que enChange: escucha el cambio, el nombre canónico. |
| `onSet(handler: function, options?: object\|boolean)` | objeto | Añade un oyente para sf-range-slider-set; el manejador se llama con (valor, detalle, evento). Ignora un manejador no funcional. |
| `onSliderSet(handler: function, options?: object\|boolean)` | objeto | Lo mismo que en Set. |
| `onStart(handler: function, options?: object\|boolean)` | objeto | Añade un oyente para sf-range-slider-start; el manejador se llama con (valor, detalle, evento). Ignora un manejador no funcional. |
| `onSliderStart(handler: function, options?: object\|boolean)` | objeto | Igual que en Start. |
| `onEnd(handler: function, options?: object\|boolean)` | objeto | Añade un oyente para sf-range-slider-end; el manejador se llama con (valor, detalle, evento). Ignora un manejador no funcional. |
| `onSliderEnd(handler: function, options?: object\|boolean)` | objeto | Lo mismo que en Fin. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `change` | `{ values: array, value: object, handleCount: number, handle: number }` | El hombre eligió el valor: soltó el deslizador, hizo clic en la tecla o pulsado; en `detail` `values`, `value`, `handleCount` y `handle`. El valor de código no envía el evento. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-slider-range>`, contrato `smart.slider-range` versión `1.8.1` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | Mientras se carga el código, en el lugar del componente se muestra una plantilla «bloque» (el servidor escribe `data-sf-skeleton="block"`). Más detalles — [Caja antes del código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Suministrar una etiqueta o `aria-label`. Soporte de teclado: `Tab`, `←`, `→`, `↑`, `↓`, `PageUp`, `PageDown`, `Home`, y `End`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/slider-range` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-slider-range` |

## Véase también

- [Cantidad](/es/smart/forms/quantity/): valor numérico exacto con botones «−» y «+».
- [Campo de texto](/es/smart/forms/inputs/): introducir un número exacto junto a la escala.
- [Slider de rango basado en clases](/es/components/forms/range-slider/) para el mismo control en el marcado estático.
