---
title: "Enlace de referencia"
description: "Enlaza a una dirección real y añade una referencia breve a su ruta, origen o sección."
---

# Enlace de referencia

:badge[sf-reference-link]{value=1.3.6 variant=outline scheme=on-surface size=1/2}

El enlace de referencia lleva a una dirección real y muestra un dato breve a su lado, como la ruta, la fuente o el número de documento. Úsalo cuando el lector necesite conocer el destino antes de abrir el enlace. Para enlazar texto corriente o ejecutar una acción sin URL, prescinde de este componente.

El elemento utiliza las clases de [Enlace de referencia](/es/components/content/reference-link/), que también puedes usar en marcado estático sin JavaScript.

## Ejemplo

:::example {id="smart-components/reference-link/overview" label="Tarjeta y enlace sin marco"}
:::

## Marcado

La referencia necesita etiqueta y dirección:

```html
<sf-reference-link label="Guía" text="ui.simai.io/es/guide/" href="https://ui.simai.io/es/guide/"></sf-reference-link>
```

`label` es el texto visible del enlace. Utilízalo para identificar el destino. `text` añade información junto al enlace, por ejemplo una ruta, un dominio o un número de sección. Define `href` para crear un enlace accesible. Si lo omites, la etiqueta aparece como texto sin destino. Los slots `label` y `text` permiten sustituir la etiqueta y la información adicional por marcado.

`target` define la ventana de destino, por defecto `_self`. Para otra ventana, el componente añade automáticamente `rel="noopener noreferrer"`. Con `target="_blank"`, después de la etiqueta aparece el icono de pestaña nueva, y al nombre accesible se añaden las palabras «(se abre en una pestaña nueva)» en el idioma de la página.

## Variantes

### Sin borde

`appearance` • por defecto `card` • [guía](#atributos)

`appearance` elige el aspecto:

- `card` — enlace en su propia marco con fondo y márgenes, apariencia predeterminada;
- `plain` muestra un enlace que ocupa el ancho de su texto. Úsalo dentro de una zona que ya tenga un marco, como el campo de una ficha o una celda de tabla.

:::example {id="smart-components/reference-link/plain" label="Apariencias card y plain"}
:::

### Icono

`icon` • por defecto `arrow_forward` • [guía](#atributos)

`icon` añade un icono antes de la etiqueta. Por defecto, se utiliza la flecha `arrow_forward`. Un valor vacío en `icon=""` oculta el icono, por ejemplo junto a una etiqueta independiente.

:::example {id="smart-components/reference-link/icon" label="Icono"}
:::

### Tamaño

`size` · [Referencia](#atributos)

`size` (`1/2`, `1`, `2`) convierte el enlace en un elemento de formulario de este tamaño — para una serie de campos.

:::example {id="smart-components/reference-link/sizes" label="Tamaños 1/2, 1 y 2"}
:::

### Alineación con el texto

`line` · [Referencia](#atributos)

`line` (`1/2`, `1` o `2`) adapta un enlace sin marco a la altura de una línea de ese tamaño. Úsalo en una celda para conservar la altura de la fila.

:::example {id="smart-components/reference-link/line" label="Alineación con el texto"}
:::

## Estados

### Deshabilitada

`disabled`, `href` · [Referencia](#atributos)

Con `disabled`, la etiqueta aparece como texto sin enlace. No recibe el foco y los clics no producen ninguna acción. Omite `href` cuando no haya un destino.

:::example {id="smart-components/reference-link/state-disabled" label="Enlace no accesible sin dirección"}
:::

## Comportamiento

### Activación

`onClick(handler)` suscribe un manejador al evento `click` normal; el
componente no tiene eventos propios. Pulsa el enlace: el manejador del ejemplo
cancela la navegación y escribe la dirección en el registro.

:::example {id="smart-components/reference-link/click" label="Manejador de clic" preview=sandbox log_console=true log_open=false}
:::

## Accesibilidad

- El nombre accesible del enlace procede de `label`. La información que proporciona `text` aparece al lado y queda fuera del nombre. Si necesitas ambos textos para identificar el destino, define `aria-label` con la información completa.
- Un enlace en una pestaña nueva (`target="_blank"`) lo indica por sí mismo: a
  su nombre se añaden las palabras «(se abre en una pestaña nueva)».
- El icono es decorativo y oculto para el dictador de pantalla.
- Enlace — una interrupción `Tab`, transición — `Enter`. Enlace no accesible en orden `Tab` no se incluye y está marcado `aria-disabled="true"`.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `appearance` | cadena | `card` | `card`, `inline`, `plain` | `card`: enlace como bloque independiente, con borde, fondo y espaciado. El nombre admite dos líneas y se subraya al recibir el foco o al pasar el puntero. `inline`: enlace en el texto (C147). Mantiene el tamaño de la frase, admite saltos de línea y siempre aparece subrayado. El icono de tipo (`icon`, omitido por defecto) y el número de registro (`text`) se muestran junto al nombre en un color secundario. `plain`: enlace en una fila del ancho de su texto, adecuado para un campo de registro o una celda que ya tenga su propio bloque. Se subraya al pasar el puntero. Con `line` o `size`, ocupa una sola línea y termina en puntos suspensivos si no cabe. |
| `copy` | sí/no | ninguno | — | Solo en la tarjeta. Añade al final el botón de icono «Copiar enlace», que copia la dirección completa utilizando `data-sf-copy` del componente de copia (C48). Está desactivado por defecto. |
| `disabled` | sí/no | ninguno | — | Muestra un enlace no accesible sin foco y sin navegación. |
| `href` | cadena | vacío | — | Lugar real de navegación. Obligatorio para enlaces accesibles. |
| `icon` | cadena | `arrow_forward` | — | Icono de tipo antes del nombre. Si se omite, se muestra una flecha en la tarjeta, en el tamaño especificado y en la fila. El enlace en el texto (`inline`) no lleva icono. Un valor explícitamente vacío elimina el icono en todos los casos. |
| `label` | cadena | vacío | — | Etiqueta visible del enlace que describe el destino. |
| `line` | cadena | vacío | Vacio, `1/2`, `1`, `2` | Enlace con altura igual a la altura de la línea de texto de este tamaño, sin tarjeta — para la celda de una tabla, para que la línea no sea más alta. |
| `size` | cadena | vacío | Vacio, `1/2`, `1`, `2` | Tamaño de la etiqueta junto a los campos o en la celda de la tabla, por ejemplo `1`. Vacío — márgenes de la tarjeta. |
| `state` | cadena | vacío | Vacio, `missing`, `forbidden` | Indica que el destino ya no está disponible: `missing` si se eliminó o `forbidden` si se denegó el acceso. El texto se muestra en un color secundario, con un icono de enlace roto y el motivo junto al nombre en el idioma de la página. Al pulsar `href` no se navega. |
| `target` | cadena | `_self` | — | Destino de navegación del navegador. `_blank` añade el icono `arrow_outward` tras el texto y la indicación «(se abre en una pestaña nueva)» al nombre accesible en el idioma de la página. |
| `text` | cadena | vacío | — | Ruta breve, fuente o número junto al nombre. En una tarjeta o fila, se sitúa al final. En texto corrido, aparece tras el nombre en un color secundario, por ejemplo para un número de registro. |
| `aria-label` | cadena | vacío | — | Nombre accesible que sustituye a la etiqueta visible cuando esta necesita contexto adicional. Si se omite, la propia etiqueta proporciona el nombre. |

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
| `onClick(handler: function, options?: object\|boolean)` | objeto | Etiqueta en `click` del elemento. |

### Eventos

No tiene sus propios eventos. Los eventos generales del elemento básico están en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-reference-link>`, contrato `smart.reference-link` versión `1.3.6` |
| Distribución | Lanzamiento de Framework `ui-87018fb0417e` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como un enlace; se recomienda una etiqueta o `aria-label`; mediante teclado: `Tab`. |
| Código fuente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/reference-link` |
| Regla de clases | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-reference-link` |

## Véase también

- [Enlace de referencia](/es/components/content/reference-link/) — la misma referencia a las clases.
