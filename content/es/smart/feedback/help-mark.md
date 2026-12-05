---
title: "Icono de ayuda"
description: "Añade un signo de interrogación junto a una etiqueta. Al pulsarlo se abre una explicación breve que admite enlaces y funciona en pantallas táctiles."
---

# Icono de ayuda

:badge[sf-help-mark]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

El icono «?» se coloca junto a una etiqueta y abre una explicación breve del campo o ajuste. Para el texto que aparece al pasar el puntero sobre un botón que solo tiene icono, utiliza las clases de [Información sobre herramientas](/es/components/overlays-media/tooltip/).

## Ejemplo

:::example {id="smart-components/help-mark/overview" label="Ayuda para los campos"}
:::

## Marcado

Define el texto de ayuda y el nombre accesible del botón:

```html
<sf-help-mark label="Más información: código de la solución"
  text="Nombre único del módulo en caracteres latinos, por ejemplo simai.billing."></sf-help-mark>
```

- `text` contiene la explicación. También puedes pasar enlaces o una lista al slot `content`.
- `heading` añade un título breve sobre la explicación.
- `label` define el nombre accesible del botón. Su valor predeterminado es «Más información».

```html
<sf-help-mark label="Más información: niveles de acceso">
  <div slot="content">Los permisos se asignan por rol. Más información — en <a class="sf-link" href="/help/access">guía de acceso</a>.</div>
</sf-help-mark>
```

La explicación tiene un ancho máximo de 20 rem.

## Variantes

### Apariencia

El icono «?» aparece sin fondo ni borde, con el color del texto de ayuda, más discreto que la etiqueta. Al pasar el puntero adquiere el color del texto y, al recibir el foco con el teclado, aparece un anillo.

:::example {id="smart-components/help-mark/look" label="Icono junto a la etiqueta de un campo o en una línea de texto"}
:::

### Tamaño

`size` · Predeterminado: `1/2` · [Referencia](#atributos)

`size` admite `1/3`, `1/2` (predeterminado) y `1`. El botón se centra verticalmente y puede sobresalir sin modificar la altura de la línea ni de la etiqueta del campo. Para una etiqueta de campo resulta adecuado `1/3`.

:::example {id="smart-components/help-mark/sizes" label="Tamaños del icono"}
:::

### Posición

`placement` · Predeterminado: `auto` · [Referencia](#atributos)

`placement` admite `auto` (predeterminado, debajo y con cambio de lado si falta espacio), `top`, `bottom`, `start` y `end`.

:::example {id="smart-components/help-mark/placement" label="Posición"}
:::

## Comportamiento

### Icono de ayuda o información sobre herramientas

| | [Información sobre herramientas](/es/smart/feedback/tooltip/) | Icono de ayuda |
| :--- | :--- | :--- |
| Finalidad | Nombre breve de un botón con icono, por ejemplo, «Eliminar» o «Copiar» | Explicación del significado de un campo o un ajuste |
| Apertura | Al pasar el puntero o recibir el foco. Desaparece automáticamente | Al pulsar. Permanece abierta hasta que se cierra |
| Pantalla táctil | Sin activación al pasar el puntero | Se activa al tocar |
| Enlaces en el contenido | No se admiten | Se admiten |

### Abrir y cerrar

Abre la explicación con un clic, un toque, `Enter` o Espacio. Pasar el puntero no la abre. Vuelve a pulsar, usa `Escape` o haz clic fuera para cerrarla. Desde JavaScript, abre con `open()` y cierra con `close()`. Al abrir y cerrar se emiten `sf-help-mark-opened` y `sf-help-mark-closed`, respectivamente.

### Junto a la etiqueta de un campo

```html
<label for="solution-code">Código de la solución</label>
<sf-help-mark label="Más información: código de la solución" heading="Código de la solución" size="1/3"
              text="Nombre único del módulo en caracteres latinos, por ejemplo simai.billing."></sf-help-mark>
<input id="solution-code" name="code">
```

Coloca el icono al lado de `<label>`, fuera de la etiqueta. Si lo anidas, pulsar el texto podría abrir la ayuda en lugar de enfocar el campo. Consulta [Campos de texto → Campo con ayuda en la etiqueta](/es/components/forms/inputs/#campo-con-texto-de-ayuda-para-la-etiqueta) para ver el marcado completo.

## Accesibilidad

- `label` define el nombre accesible del botón. El predeterminado es «Más información». Especifica el tema, por ejemplo, «Más información sobre el código de la solución». El nombre se proporciona solo mediante `aria-label`. El botón omite `title` para que el lector no lo repita como descripción.
- El botón comunica `aria-expanded`. Al abrirlo, el lector anuncia la explicación con prioridad normal y el foco permanece en el botón.
- Si la explicación contiene un enlace u otro control, `Tab` lleva el foco del botón a la explicación. Esta se cierra cuando el foco sale de ambos. Si solo contiene texto, `Tab` continúa el recorrido habitual y la ayuda sigue abierta hasta que se pulsa `Escape`, se activa de nuevo el botón o se hace clic fuera.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `text` | cadena | vacío | — | Texto de la explicación. El slot `content` permite incluir enlaces y listas en su lugar. |
| `heading` | cadena | vacío | — | Título breve situado sobre la explicación, que se lee primero al abrirla. Se omite por defecto. `title` era su nombre anterior hasta el 1 de diciembre de 2026. |
| `label` | cadena | — | — | Nombre accesible del botón. El predeterminado es «Más información». Indica el tema cuando sea posible, por ejemplo, «Más información sobre el código de la solución». |
| `size` | cadena | `1/2` | `1/3`, `1/2`, `1` | Tamaño del icono en su escala: `1/3`, `1/2` (predeterminado) o `1`. El área de activación mide al menos 24, o 28 con `1/3` en escritorio. |
| `placement` | cadena | `auto` | `auto`, `top`, `bottom`, `start`, `end` | Posición de la explicación respecto al icono. `auto` la sitúa debajo por defecto y la cambia de lado si falta espacio. También admite `top`, `bottom`, `start` y `end`. |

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
| `open()` | objeto | Abre la explicación. |
| `close()` | objeto | Cierra la explicación. |

### Actividad

Los eventos se emiten desde el elemento y se propagan. Sus nombres usan los verbos del [vocabulario común](/es/guide/smart-components/names/). Consulta los eventos del elemento base en [Modelo de componentes](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-help-mark-opened` | objeto vacío | — |
| `sf-help-mark-closed` | objeto vacío | — |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-help-mark>`, contrato `smart.help-mark`, versión `1.7.1` |
| Distribución | Versión de SIMAI Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en próximas versiones. Funciona en Studio y está pendiente de pruebas en productos. |
| Antes de cargar el código | No reserva espacio. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se anuncia como botón. Dale una etiqueta o `aria-label`. Teclado: `Enter`, `Barra espaciadora`, `Esc` y `Tab`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/help-mark` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-help-mark` |

## Véase también

- [Información sobre herramientas](/es/smart/feedback/tooltip/)
- [Panel emergente](/es/smart/overlays/popover/)
