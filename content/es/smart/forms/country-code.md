---
title: "Código de país"
description: "Recoge un teléfono con selector de país, bandera, prefijo y máscara. Envía el número con el formulario."
---

# Código de país

:badge[sf-input-country]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

Este campo telefónico incluye un selector de país. La bandera y el prefijo internacional aparecen antes del número y la máscara se adapta al país seleccionado. Si no necesitas elegir el país, basta con un [campo de texto](/es/smart/forms/inputs/) con máscara.

`<sf-input-country>` genera a partir de sus atributos el marcado de [Prefijo internacional con clases CSS](/es/components/forms/country-code/).

## Ejemplo

:::example {id="smart-components/country-code/overview" label="Resultado" preview=sandbox log="change" log_console=true log_open=false}
:::

## Marcado

Dele al campo una etiqueta, un nombre de formulario y un país inicial.

```html
<sf-input-country label="Teléfono" name="phone" iso2="RU"></sf-input-country>
```

`label` es la etiqueta visible del campo. Si omites `label`, tampoco se reserva espacio para una línea vacía. Si la página muestra la etiqueta por separado, por ejemplo en un panel de registro, utiliza `aria-label` para dar un nombre al campo nativo del número sin repetir el texto visible. Si hay una etiqueta visible, se ignora `aria-label`. `hint` añade ayuda bajo el campo y `placeholder` muestra un número de ejemplo cuando el campo está vacío. `required` hace obligatorio el número.

### Ayuda junto a la etiqueta

`help` · [Referencia](#atributos)

`help` Después de la etiqueta, pone la etiqueta??? con una explicación que no es necesaria para todos: se abre pulsando, pero la etiqueta de la marca no se eleva. La señal se llama firma? Más detallada: Teléfono para mensajero. `hint` - Una línea de ayuda bajo el campo, siempre se ve.

:::example {id="smart-components/country-code/help" label="Signo de interrogación junto a la etiqueta"}
:::

## Variantes

### Selección de país

`iso2`, `dial-code`, `fixed-country` · [Referencia](#atributos)

Establecer el país inicial con un código de dos letras en `iso2` o un código de llamada en `dial-code`. Por defecto, el botón de la bandera permite al usuario cambiar de país. Una flecha pequeña hacia abajo después de la bandera indica que se abre una lista. Con `fixed-country`, el país se fija. La flecha y la lista se omiten y el código de llamada se mantiene antes del número.

:::example {id="components/country-code/smart-modes" label="Selección de país"}
:::

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

Ajuste `size` a `1/2`, `1`, o `2`. La etiqueta, el campo y la pista conservan la misma estructura en cada tamaño.

:::example {id="components/country-code/smart-sizes" label="Tamaños 1/2, 1 y 2"}
:::

### Máscara

`use-mask`, `fixed-mask`, `mask-pattern` · [Referencia](#atributos)

`use-mask="true"` permite una máscara numérica. Utiliza los datos del país seleccionado y los cambios con el país. `fixed-mask` desactiva máscaras específicas del país y utiliza el patrón compartido de `mask-pattern`. Una máscara ayuda a la entrada. La aplicación y el servidor deben verificar el número.

:::example {id="smart-components/country-code/masks" label="Máscara"}
:::

### A menudo se elige

`preferred` · [Referencia](#atributos)

Establecer `preferred` a códigos ISO separados por comas, como `RU,KZ,BY`, para mostrar un grupo “Frecuentemente seleccionado” en la parte superior de la lista. El grupo comienza con hasta dos opciones recientes y contiene como máximo seis filas. Sin `preferred`, la lista es alfabética sin grupo, independientemente del idioma de la página. Un `preferred=""` vacío muestra sólo opciones recientes.

:::example {id="smart-components/country-code/preferred" label="Grupo «Más frecuentes»" preview=sandbox}
:::

### Lista de países personalizada

`iso2`, `label`, `max-items` · [Referencia](#atributos)

La propiedad `countries` acepta una matriz de objetos con `iso2`, `code` o `dialCode`, `label`, y opcional `maskPattern`. Para los códigos ISO conocidos, el directorio integrado rellena los campos omitidos. `max-items` limita el número de países en la lista. Establezca la propiedad después del registro de elementos usando `await customElements.whenDefined('sf-input-country')`.

:::example {id="components/country-code/smart-countries" label="Lista de dos países"}
:::

### Apariencia

`root-class` añade clases de utilidad de SIMAI Framework al elemento raíz. Permite ajustar la superficie, el espaciado y el radio del contenedor sin definir estilos propios. El campo interior conserva el radio del sistema.

:::example {id="components/country-code/smart-customization" label="Apariencia"}
:::

## Estados

### Lista desplegada

`open` · [Referencia](#atributos)

`open` muestra la lista de países abierta. Llame a `setState({open: true})` para abrirlo programáticamente.

:::example {id="smart-components/country-code/state-open" label="Lista de países desplegada" preview=sandbox}
:::

### Deshabilitado

`disabled` · [Referencia](#atributos)

`disabled` desactiva el campo e impide que se abra su lista.

:::example {id="smart-components/country-code/state-disabled" label="Campo deshabilitado"}
:::

## Comportamiento

### Valor en el formulario

El `<input type="tel">` nativo contiene el número con el suministrado `name`, `form` y `required`. El número aparece en `FormData`, participa en la validación de campo requerido nativo, y se reinicia a su valor original y país en el restablecimiento de forma.

:::example {id="components/country-code/smart-form" label="Valor en el formulario"}
:::

### Banderas e idiomas

Por defecto, la bandera es un emoji de país. Establezca `flag-base` en una carpeta de imágenes de bandera. El componente carga `<iso2>.svg` de ella.

Los nombres de los países y las etiquetas del campo usan el idioma de la página. Para cambiarlo, indique, por ejemplo, `locale="es"`. Para un nombre en español, el componente busca primero la traducción `country-<ISO2>` registrada para `sf-input-country` y después consulta `Intl.DisplayNames` en el navegador. Si no encuentra una traducción, utiliza un nombre de los datos del país o su código.

### Cambiar el estado desde el código y escuchar el evento

Cuando se compromete un número o selección de país, un evento `change` nativo burbujas de la entrada interna a través de `<sf-input-country>` sin `detail`. Lea el número de `event.target.value`. Para el país y código de llamada, leer `state`, que incluye `value`, `iso2`, `dialCode`, `open`, y `disabled`.

`setState()` acepta los mismos campos. `iso2` cambia de país mientras conserva la parte local del número, `value` reemplaza el número, y `open` abre la lista. Cambiar el número o país a través de `setState()` también envía `change`.

```js
const phone = document.querySelector('sf-input-country[name="phone"]');
phone.addEventListener('change', () => {
  const {value, iso2, dialCode} = phone.state;
  savePhone({value, iso2, dialCode});
});
phone.setState({iso2: 'KZ'});
```

:::example {id="components/country-code/smart-state" label="Número y país de código" preview=sandbox log="change" log_open=false}
:::

## Accesibilidad

- Proporcione un `label` visible y deje que el componente lo asocie con la entrada del teléfono. Si la página suministra la etiqueta, utilice `aria-label`.
- El botón de la bandera abre una lista de países de selección única. Las teclas de flecha, `Home`, `End`, y las letras iniciales de escritura navegan sin cambiar el número. `Enter` o `Space` selecciona un país. `Escape` cierra la lista sin seleccionar. En cualquier caso, el enfoque vuelve al botón.
- `Tab` se mueve fuera del componente sin atrapar el foco en la lista. Un campo desactivado no puede abrir su lista.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | El escalón de la escalera de campo, como sf-input 's (1/3, 1/2, 1, 2, 3): el marco, la bandera y el número del mismo tamaño. |
| `width` | cadena | vacío | Vacio, `short`, `medium`, `long` | Anchura para el valor esperado: `short` para 20 caracteres (`--sf-field--width-short`, fechas, números, códigos), `medium` para 28 (nombres, números de teléfono), o `long` para 44 (rutas, correos electrónicos, direcciones). La anchura está cubierta por el contenedor y las escalas con tamaño y densidad de texto: 160/224/352 px con 16 px texto o 140/196/308 px en diseños compactos y en teléfonos. Vacío utiliza el ancho completo del contenedor. |
| `label` | cadena | vacío | — | — |
| `required` | sí/no | ninguno | — | El prefijo del país por sí solo no satisface el requisito. |
| `name` | cadena | vacío | — | Nombre de entrada nativo utilizado por FormData y envío de formulario. |
| `hint` | cadena | vacío | — | — |
| `help` | cadena | vacío | — | Ayuda que se abre con el signo «?» (sf-help-mark, variante C133), colocado después del texto de la etiqueta (C153 (8)). Tiene el tamaño de una etiqueta, un nivel por debajo del valor. La fila conserva su altura. El nombre accesible del botón identifica el tema («Más información: `<etiqueta>`»). Si se omite el texto, el botón no aparece. |
| `invalid` | sí/no | ninguno | — | El estado de error: el borde y la línea bajo el campo toman el color del error y el campo número lleva aria-inválido. |
| `error-message` | cadena | vacío | — | El error mostrado bajo el campo en lugar de la pista mientras el campo no es válido. |
| `placeholder` | cadena | — | — | — |
| `disabled` | sí/no | ninguno | — | — |
| `locale` | cadena | vacío | — | Idioma de los nombres de los países y de las etiquetas del campo. Por defecto se usa el idioma de la página. |
| `use-mask` | sí/no | ninguno | — | — |
| `fixed-mask` | sí/no | ninguno | — | A `use-mask`, una máscara para todos los países `mask-pattern`, en lugar de la suya en cada país. |
| `hide-code` | sí/no | ninguno | — | El código del país no se escribe antes del número. |
| `mask-style` | cadena | `native` | — | — |
| `fixed-country` | sí/no | ninguno | — | Sólo un país de `iso2` o `dial-code`: bandera y código de imagen, no una lista. |
| `iso2` | cadena | vacío | — | — |
| `dial-code` | cadena | vacío | — | — |
| `mask-pattern` | cadena | vacío | — | — |
| `flag-base` | cadena | vacío | — | — |
| `eager-flags` | sí/no | ninguno | — | Cada bandera de la lista se obtiene cuando se construye la lista, no como su fila viene a la vista. La forma de presencia de banderas perezosas="falsa". |
| `show-mask-placeholder` | sí/no | ninguno | — | — |
| `mask-placeholder-char` | cadena | `_` | — | — |
| `max-items` | número | `0` | — | — |
| `preferred` | cadena | vacío | — | Opcional. Países en la parte superior de la lista bajo “Frecuentemente elegido”, como códigos ISO: RU,KZ,BY. Hasta dos de las últimas opciones de la persona vienen primero, seis filas como máximo. Sin el atributo no hay grupo y no hay predeterminado locale; un valor vacío muestra las opciones recientes por sí solo. |
| `value` | cadena | vacío | — | — |
| `open` | sí/no | ninguno | — | — |
| `aria-label` | cadena | vacío | — | Nombre accesible para un campo telefónico representado sin etiqueta visible. |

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
| `setState(nextState?: object)` | sí/no | Especifica `disabled`, `open` (o `active`), `value`, `iso2` y `dialCode`; el nuevo `value` envía `input` y `change`. Devuelve `true`, o `false` hasta que el campo esté dibujado. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `change` | `null` | El número o país se ha seleccionado definitivamente; `detail` no está disponible. Para este evento, firme. |
| `input` | `null` | — |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-input-country>`, contrato `smart.input-country` versión `1.11.1` |
| Distribución | Lanzamiento de Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | Mientras se carga el código, en el lugar del componente se muestra una plantilla «bloque» (el servidor escribe `data-sf-skeleton="block"`). Más detalles — [Caja antes del código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como campo de texto; se desea firmar o `aria-label`; del teclado: `Tab`, `Enter`, `Barra espaciadora`, `Esc`, `↓`, `↑`, `Home`, `End`; búsqueda en primera letra. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-country` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-country` |

## Véase también

- [Campo de texto](/es/smart/forms/inputs/) para un número de teléfono enmascarado sin selección de país.
- [Código de llamada de país basado en clases](/es/components/forms/country-code/) para el mismo campo en marcado estático.
- Recetas: [Finalización de la compra](/es/recipes/edit/checkout/)
