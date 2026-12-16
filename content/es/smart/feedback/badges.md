---
title: "Insignias"
description: "Añade una etiqueta breve, sin interacción, junto a un elemento para indicar su estado, categoría, versión o cantidad."
---

# Insignias

:badge[sf-badge]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

Una insignia añade información breve junto a un elemento, como el estado de un registro, una categoría, una versión o un contador de novedades. Si el usuario debe poder seleccionar o quitar la etiqueta, utiliza [Etiquetas](/es/smart/content/tags/).

El elemento utiliza las clases de [Insignias](/es/components/feedback/badges/), que también permiten crear insignias estáticas sin JavaScript.

## Ejemplo

:::example {id="smart-components/badges/overview" label="Estados y contador"}
:::

## Marcado

Indica el texto de la insignia:

```html
<sf-badge text="Borrador"></sf-badge>
```

`text` define el texto. Los slots `text`, `icon-start` y `icon-end` permiten sustituir partes de la insignia por marcado propio.

## Variantes

Puedes definir por separado el énfasis visual (`appearance`), el rol de color (`scheme`), el estado semántico (`status`), el tamaño, la línea de texto, los iconos y el estado de ejecución.

### Apariencia

`appearance` · Predeterminado: `tonal` · [Referencia](#atributos)

`appearance` controla el énfasis visual. `tonal` aplica un fondo tonal discreto, valor predeterminado. `outline` dibuja un contorno y `main` un relleno intenso. Reserva el relleno intenso para un contador que requiera atención, con `status="error"`.

:::example {id="smart-components/badges/appearance" label="Aspectos de la insignia"}
:::

Elige el aspecto según la función de la insignia:

| Función | Apariencia |
| :--- | :--- |
| Estado o valor, como categoría, etiqueta u opción de una celda | `tonal` con `status` o un rol de color |
| Anotación junto a un nombre, como versión o tipo | `outline` |
| Cantidad | `tonal`, gris |
| Contador que requiere atención | `main` con `status="error"` |
| Fase de ejecución de una tarea | `activity` |

Adapta el tamaño a la ubicación. Los componentes de SIMAI Framework siguen estos criterios:

| Ubicación | Tamaño | Presentación |
| :--- | :--- | :--- |
| Fila de lista, celda de tabla o fila de campos de tamaño `1/2` o `1` | `1/3` | `line` del mismo tamaño. En listas y tablas, `tight` |
| Fila de tamaño `2` | `1/2` | `line="2"` |
| Título de sección de tamaño `3` | `1` | `line="text"` |
| Junto al título de la página | `1/2` | `outline` para una anotación y `tonal` gris para una cantidad |
| Entrada del índice o pestaña | — | `line="text"` conserva la altura de la línea. Un solo dígito forma un círculo |
| Variación en una tarjeta de indicador | Un nivel menor que la tarjeta | `tonal` con `status` |

### Color

`scheme`, `status` · [Referencia](#atributos)

`scheme` selecciona un rol de color: `neutral`, `primary`, `secondary`, `tertiary` o `on-surface`. `status` comunica el estado: `info`, `success`, `warning` o `error`. `status` prevalece sobre `scheme`. Utiliza el rol de color para categorías y el estado para la situación del elemento. Incluye el estado en el texto para que pueda reconocerse sin percibir el color.

:::example {id="smart-components/badges/color" label="Roles de color y estados"}
:::

### Tamaño

`size` · Predeterminado: `1/3` · [Referencia](#atributos)

`size` admite los tamaños `1/3` (predeterminado), `1/2` y `1`.

:::example {id="smart-components/badges/sizes" label="Tamaños de la insignia"}
:::

Margen del texto respecto a la derecha — `--sf-space-1/2`: 12 px en ordenador y 8 px en teléfono, como todos los márgenes de la línea; margen denso `sf-badge--tight` — margen del tamaño.

:::example {id="smart-components/badges/tight" label="Tamaño"}
:::

### Dentro de una línea de texto

`line` · [Referencia](#atributos)

En una fila de tabla o de campos, utiliza `line` (`1/2`, `1` o `2`). La insignia ocupa la línea de texto del tamaño elegido y conserva la altura de la fila.

:::example {id="smart-components/badges/line" label="Dentro de una línea de texto"}
:::

### Iconos

`icon`, `icon-position`, `icon-start` · [Referencia](#atributos)

`icon` coloca un icono antes del texto y `icon-position="end"` lo mueve después. Para mostrar un icono a cada lado, utiliza `icon-start` y `icon-end`.

:::example {id="smart-components/badges/icons" label="Iconos en la insignia"}
:::

### Estado de ejecución

`activity`, `status`, `text` · [Referencia](#atributos)

`activity` indica la fase de ejecución: `running`, `waiting`, `done`, `stopped` o `failed`. Cada fase tiene un icono y un nombre en el idioma de la página. `running` sustituye el icono por un indicador de carga. `status` expresa el resultado. Si se definen ambos, `activity` determina el icono, el texto y el color. `text` y `icon` permiten personalizar el texto y el icono.

`icon-only` deja visible solo el icono y conserva el texto como nombre accesible para que la insignia quepa en una fila estrecha. La fila no es una región activa y los cambios no se anuncian automáticamente. Con movimiento reducido, el indicador queda estático.

:::example {id="smart-components/badges/activity" label="Estado de ejecución"}
:::

## Accesibilidad

- La insignia es texto informativo. Queda fuera de la tabulación y no tiene interacción con el teclado.
- El lector anuncia el texto visible. Para un número como «3» o una abreviatura como «β», utiliza `aria-label` para proporcionar el contexto, por ejemplo, «3 errores». El lector anuncia `aria-label` en lugar del texto visible.
- Sin texto ni `aria-label`, la insignia queda oculta al lector de pantalla. Si el punto o icono comunica información, inclúyela en un texto cercano.
- Los iconos son decorativos.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `size` | cadena | `1/3` | `1/3`, `1/2`, `1` | — |
| `line` | cadena | vacío | vacío, `1/2`, `1`, `2`, `text` | Ajusta la insignia a la línea de texto del tamaño de campo elegido para conservar la altura de filas y celdas. Con text hereda el tamaño y la altura de línea del texto cercano y omite el espaciado vertical. En índices, pestañas y listas, el contador tiene la altura de la línea y un solo dígito forma un círculo. |
| `appearance` | cadena | `tonal` | `main`, `tonal`, `outline` | Aspecto de la insignia. tonal, la opción predeterminada, aplica un fondo discreto. outline sirve para una versión o un tipo junto al título. main aplica relleno intenso a un contador de atención con estado error. Con otro color, main se representa como tonal y se registra en SF.deprecations hasta el 1 de enero de 2027. |
| `scheme` | cadena | `neutral` | `neutral`, `primary`, `secondary`, `tertiary`, `on-surface` | Color de la insignia, por ejemplo, `primary`. También admite un estado como `error`. |
| `status` | cadena | vacío | vacío, `info`, `success`, `warning`, `error` | Color semántico, por ejemplo, `success` o `error`. Se admite `danger` como equivalente de `error`. |
| `hue` | cadena | vacío | vacío, `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown`, `gray` | Color de la paleta estática para categorías, etiquetas y opciones de tabla cuyo color procede de los datos. La clase `sf-badge--<hue>` aplica uno de dieciséis matices con tono 50 y nivel de relleno 24 bajo el texto `--sf-on-surface` en ambas apariencias. Si se omite, se utiliza el rol de color o el estado. El estado prevalece sobre el matiz y `outline` conserva sus propios colores. `--sf-badge-background-color` y `--sf-badge-color` tienen prioridad. |
| `activity` | cadena | vacío | vacío, `running`, `waiting`, `done`, `stopped`, `failed`, `paused`, `queued` | Estado de ejecución. `running` muestra un indicador giratorio. `waiting` (requiere intervención), `done`, `stopped`, `failed`, `paused` (en pausa) y `queued` (en cola) tienen su propio icono, texto y color. Este estado prevalece sobre `status` y `scheme`. `text` y `icon` permiten personalizar la presentación. |
| `icon-only` | booleano | ninguno | — | Muestra solo el icono y conserva el texto como nombre accesible en una insignia cuadrada. Sin icono, el texto sigue visible. Conserva el aspecto elegido. El antiguo atributo compact tiene el mismo efecto hasta el 1 de enero de 2027 y cada uso se registra en SF.deprecations. |
| `tight` | booleano | ninguno | — | Reduce el espaciado horizontal para tablas, contadores o insignias en línea: --sf-space-1/3, un nivel por debajo del valor predeterminado --sf-space-1/2 (8 en densidad normal, 4 en compacta y 8 en teléfono). |
| `text` | cadena | vacío | — | — |
| `value` | cadena | vacío | — | Segundo texto tras un separador fino, por ejemplo, «sf-wizard y versión 1.5.3». El conjunto permanece unido. El nombre largo se trunca y el valor se mantiene completo. Si se omite, se muestra solo el nombre. El slot `value` admite marcado. La propiedad `value` sigue conteniendo el objeto de estado y guarda este texto en la clave `value`. |
| `value-label` | cadena | — | — | Palabra que el lector anuncia antes del valor. Queda oculta visualmente. Por ejemplo, puede anunciar «sf-wizard, versión 1.5.3». El valor predeterminado es la palabra «valor» en el idioma de la página. |
| `icon` | cadena | vacío | — | — |
| `icon-start` | cadena | vacío | — | — |
| `icon-end` | cadena | vacío | — | — |
| `icon-position` | cadena | `start` | `start`, `end` | — |
| `aria-label` | cadena | vacío | — | — |

#### Comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre de la plantilla de renderizado. `default` es la plantilla integrada. |
| `root-class` | cadena | vacío | — | Clases CSS adicionales que se aplican al elemento renderizado. |
| `root-style` | cadena | vacío | — | Estilos personalizados para el elemento renderizado, por ejemplo, `max-width: 20rem`. |

Cada atributo tiene una propiedad de igual nombre en camelCase, por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

No expone métodos públicos.

### Actividad

El componente solo emite los eventos comunes del elemento base, descritos en [Modelo de componentes](/es/guide/smart-components/model/#interfaz-base).

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-badge>`, contrato `smart.badge`, versión `1.9.0` |
| Distribución | Versión de SIMAI Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No reserva espacio. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Carece de rol específico para el lector de pantalla. Añade una etiqueta o `aria-label` cuando haga falta contexto. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/badge` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-badge` |

## Véase también

- [Insignias](/es/components/feedback/badges/): variante basada en clases.
- [Etiquetas](/es/smart/content/tags/): elementos que se pueden seleccionar o quitar.
