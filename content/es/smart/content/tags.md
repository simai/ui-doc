---
title: "Etiquetas"
description: "Identifica una categoría, un filtro, un valor seleccionado o un estado mediante una etiqueta breve que se puede activar, desactivar o quitar."
---

# Etiquetas

:badge[sf-tag]{variant=outline scheme=on-surface size=1/2} :badge[1.13.2]{variant=outline scheme=on-surface size=1/2}

Una etiqueta expresa un dato breve: una categoría, un valor seleccionado, un filtro o un estado. Puede ser estática, alternar al pulsarla o incluir un botón independiente para quitarla. Para una marca sin interacción junto a un objeto, utiliza [Insignias](/es/smart/feedback/badges/).

El elemento utiliza las clases de [Etiquetas](/es/components/content/tags/), que también puedes usar para crear marcado estático sin JavaScript.

## Ejemplo

:::example {id="smart-components/tags/overview" label="Filtros" preview=sandbox log="change sf-tag-close" log_console=true log_open=false}
:::

## Marcado

Al etiqueta se le necesita una firma:

```html
<sf-tag text="Diseño"></sf-tag>
```

`text` — etiqueta visible. Los slots `leading`, `text`, `count`, `avatar` y `close` reemplazan la parte correspondiente mediante su marcado; la parte decorativa no debe entrar en el orden `Tab`, y el slot `close` contiene exactamente un botón nativo con nombre accesible.

## Variantes

### Contenido

`kind`, `count`, `icon` · [Referencia](#atributos)

`kind` Elige el contenido y el comportamiento:

- `default` — etiqueta y número opcional `count`, apariencia predeterminada: sin fondo `<sf-tag>` — etiqueta normal, como un doble de clase;
- `checkbox` — interruptor con marca; se activa de forma visible;
- `icon` — icono de `icon` antes de la etiqueta;
- `color` — marcador de color; el color define la utilidad del fondo en `color-class`;
- `avatar` — avatar de `avatar-image-url` o iniciales de `avatar-text`.

:::example {id="smart-components/tags/kinds" label="Cinco valores de kind"}
:::

### Estado

`status` · [Referencia](#atributos)

`status` comunica el significado del diccionario general: `info`, `success`, `warning`, `error`; sin él, la etiqueta es neutro.

:::example {id="smart-components/tags/status" label="Estado"}
:::

### Apariencia

`appearance` • por defecto `default` • [guía](#atributos)

`appearance` controla la apariencia de una etiqueta neutra sobre un fondo desconocido. `default` y `surface` aplican un fondo tenue con borde. Con `ghost`, el fondo aparece solo al pasar el puntero. Las etiquetas de estado comunican su significado mediante el color y no necesitan esta opción.

:::example {id="smart-components/tags/appearance" label="Apariencias default, surface y ghost"}
:::

### Tamaño

`size` • por defecto `1/2` • [guía](#atributos)

`size` admite los tamaños `1/3`, `1/2`, `1`, `2` y `3`. El valor predeterminado es `1/2`. El botón para quitar la etiqueta se ajusta a la altura del texto. Su área de pulsación siempre mide 24 por 24 píxeles y el icono de cierre aumenta con el tamaño de la etiqueta.

:::example {id="smart-components/tags/sizes" label="Tamaños de 1/3 a 3"}
:::

### Densidad

`spacing` • por defecto `normal` • [guía](#atributos)

`spacing` (`compact`, `normal`, `comfortable`, `spacious`) cambia los márgenes verticales, como en los botones.

:::example {id="smart-components/tags/spacing" label="Cuatro valores de spacing"}
:::

### Contador y eliminación

`count`, `closable`, `icon` · [Referencia](#atributos)

`count` muestra un número después del texto en una etiqueta `default`. `closable` añade un botón independiente para quitarla. Las etiquetas `icon`, `color` y `avatar` lo incluyen por defecto. Usa `closable="false"` para ocultarlo. En `checkbox` y `default` solo aparece con `closable`.

:::example {id="smart-components/tags/count-close" label="Contador y eliminación"}
:::

### En una línea

`inline`, `line` · [Referencia](#atributos)

`inline` alinea la etiqueta con otro control en la misma fila y elimina el espaciado vertical. En una celda, define `line` (`1/2`, `1` o `2`): la etiqueta adopta el nivel inmediatamente inferior y cabe en una línea de ese tamaño sin aumentar la altura de la fila.

:::example {id="smart-components/tags/inline" label="En una línea"}
:::

## Estados

### Seleccionado

`active`, `kind` · [Referencia](#atributos)

`active` establece el estado seleccionado del etiquete `kind="checkbox"`.

:::example {id="smart-components/tags/state-active" label="Etiqueta seleccionable con y sin active"}
:::

### Deshabilitado

`disabled` · [Referencia](#atributos)

`disabled` prohíbe el clic, el cambio, la eliminación y sus eventos.

:::example {id="smart-components/tags/state-disabled" label="Etiquetas deshabilitadas"}
:::

## Comportamiento

### Selección

Etiqueta `kind="checkbox"` — botón de interruptor. Al hacer clic, cambia `active` y dispara un evento pop-up `change`; en `event.detail.active` — el nuevo estado, el propio elemento etiqueta — `event.target`.

:::example {id="smart-components/tags/filter" label="Filtro de artículos" preview=sandbox log="change" log_open=false}
:::

### Eliminación

Al hacer clic en el botón de eliminación se dispara un evento pop-up `sf-tag-close`; `event.detail` vacío, el propio elemento es `event.target`. El elemento no desaparece: el aplicativo lo elimina cuando se acepta la eliminación.

```js
tags.addEventListener('sf-tag-close', (event) => {
  removeValue(event.target.getAttribute('text'));
  event.target.remove();
});
```

Así está estructurado el segundo renglón [ejemplo](#ejemplo): el signo de cruz elimina el etiquete, y el foco pasa al etiquete más cercano con el botón.

Los métodos `onToggle()` y `onClose()` ejecutan las mismas acciones del script: cambian el etiquete o envían el evento de eliminación.

### Etiqueta que abre algo

`interactive` (para todos los tipos, excepto `checkbox`) convierte la etiqueta en un botón, y el botón de eliminación permanece junto a él. Así son los chips de filtro: la etiqueta abre el menú de condiciones, el círculo rojo elimina el filtro. El manejador `click` en el elemento obtiene clics sobre la etiqueta; el clic en el círculo rojo llega como `sf-tag-close`.

## Accesibilidad

- El texto estático no recibe el truco. `Tab` solo incluye botones nativos: interruptor, firma de la etiqueta interactiva y botón de eliminación.
- El interruptor transmite su estado a través de `aria-pressed`. Su nombre es la etiqueta visible; `aria-label` la especifica si la etiqueta está acortada.
- A el botón de eliminación le corresponde un nombre específico: «Eliminar: Kazán», y no simplemente «Eliminar». Páselo a `close-label`; por defecto, el botón se llama «Eliminar» en la página en ruso y «Remove» en las demás.
- `Enter` y espacio presionan el botón en foco. El foco es visible durante la navegación por teclado y no cambia el tamaño del elemento.
- Después de eliminar el etiquete, transfiera el foco al etiquete vecino o al campo donde se elige el valor.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `kind` | cadena | `default` | `checkbox`, `icon`, `default`, `color`, `avatar` | Lo que lleva la etiqueta: sólo la etiqueta`default`, una marca simple como un doble de clase: C280), la casilla de selección (el interruptor de filtro se especifica claramente), el icono, el color o el avatar `quantity` y se acepta y significa `default`Antes 2027-01-01 marca sin marca `kind`, que la página usa como interruptor `change` o mantiene en sf-tag-group ), sigue cambiando y se observa en `SF.deprecations`. |
| `status` | cadena | vacío | Vacio, `info`, `success`, `warning`, `error` | Estado que comunica la etiqueta según el vocabulario común. Una etiqueta que puede pulsarse o quitarse (interactive o closable) utiliza el mismo tono que la insignia de ese estado. Una etiqueta estática muestra en su lugar una insignia tonal. Deja el valor vacío si la etiqueta no comunica un estado. |
| `appearance` | cadena | `default` | `default`, `outline`, `ghost`, `surface` | Apariencia en la escala neutra de opacidad, independiente de kind. outline añade un fondo tenue y un borde fino. ghost permanece transparente hasta que se pasa el puntero. surface es el nombre anterior de outline, admitido hasta el 2027-01-01 con la misma apariencia. Estas variantes solo se aplican a las etiquetas neutras. Las de estado utilizan su propio color. |
| `size` | cadena | `1/2` | `1/3`, `1/2`, `1`, `2`, `3` | Tamaño: de él dependen el tamaño del texto y los márgenes. |
| `line` | cadena | vacío | Vacio, `1/2`, `1`, `2` | El tag tiene una altura igual a la altura de la línea de texto de este tamaño y un tamaño menor, para la celda de la tabla, para que la fila no sea más alta. Lo más importante `size` y `inline`. |
| `height` | cadena | `default` | `low`, `default`, `high`, `highest` | La altura del etiquete, como en sf-button: densidad del nivel — baja, predeterminada, alta, más alta, es decir, el nivel estándar de tamaño y sus vecinos en la escalera de alturas — a través de la clase sf-tag--height-&lt;height&gt; (para el nivel predeterminado no hay clase). Un valor no en la lista se interpreta como predeterminado. |
| `inline` | sí/no | ninguno | — | Etiqueta en la línea de texto de otro campo: sin márgenes superior e inferior, botón de eliminación con altura de una línea. La altura de la línea se puede establecer mediante `--sf-tag--line`. |
| `text` | cadena | vacío | — | Etiqueta visible. |
| `href` | cadena | vacío | — | Dirección a la que apunta la etiqueta: la etiqueta es un enlace normal, sin marca de verificación ni cruz, la etiqueta se destaca al pasar el cursor (C145 (6)). La dirección relativa se conserva; con el esquema — solo `http`, `https`, `mailto` y `tel`. |
| `key` | cadena | vacío | — | id marcas en sf-tag-group (sus `selected` y `selected-ids`); texto de etiqueta vacío. |
| `count` | cadena | vacío | — | Texto del contador después de la etiqueta: número o limitado, por ejemplo 99+. |
| `icon` | cadena | vacío | — | Nombre del icono decorativo Framework. |
| `color-class` | cadena | vacío | — | El color del marcador es la clase de fondo, como `bg-primary`. |
| `color` | cadena | vacío | — | Color procedente de los datos para `kind` `color`. Admite un tono de la paleta estática por nombre (`red`, `teal`, `violet`…) o un color hexadecimal, que se aproxima al tono más cercano de la paleta. La etiqueta permanece neutra y muestra el color como un punto antes del texto, según la escala de puntos (8 en la etiqueta `1/2` predeterminada; C145 (7)). |
| `avatar-image-url` | cadena | vacío | — | URL de imágenes de avatar; el texto visible sigue siendo accesible. |
| `avatar-text` | cadena | vacío | — | Iniciales del avatar en caso de que no se hayan tomado imágenes. |
| `avatar-status` | cadena | vacío | — | Estado del avatar para sus propias plantillas; la plantilla incorporada no lo dibuja. |
| `disabled` | sí/no | ninguno | — | Desactiva las acciones interactivas de cambio y cierre. |
| `closable` | sí/no | ninguno | — | Sin el atributo, los tipos icon, color y avatar permiten quitar la etiqueta, mientras que checkbox y default no lo permiten. Con el atributo, cualquier tipo admite la acción de quitar. |
| `interactive` | sí/no | ninguno | — | Muestra el texto como un botón junto a la acción de quitar. Sirve para una etiqueta que abre algo, como el menú de un filtro. Se ignora en las etiquetas con casilla. Una etiqueta interactiva sin `kind` nunca cambia entre activada y desactivada, aunque esté en `sf-tag-group` con selección o use un controlador `change`. |
| `close-label` | cadena | — | — | Nombre de acción de eliminación. De forma predeterminada, el nombre de la etiqueta en las palabras `sf-input-lookup`: Remove Moscow o & &quot; Eliminar Moscú &quot; en la página rusa (la palabra &quot; `remove-named` &quot;); la etiqueta sin texto; y `aria-label` dice Remove, & &quot; Eliminar &quot;. |
| `active` | sí/no | ninguno | — | Selecciona la casilla de etiqueta; la etiqueta la cambia y la comunica a través de `change`. |
| `aria-label` | cadena | vacío | — | Redefinición no obligatoria del nombre disponible para la etiqueta seleccionada. |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre de la plantilla. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `onToggle()` | — | Cambia la casilla de la etiqueta activa y envía su nuevo estado de actividad. |
| `onClose()` | — | Envía la intención de eliminar para una tega cerrada accesible. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `change` | `{ active: boolean }` | El estado activo de la bandera tega ha cambiado. |
| `sf-tag-close` | objeto vacío | — |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-tag>`, contrato `smart.tag` versión `1.13.2` |
| Distribución | Lanzamiento de Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | De prueba: puede cambiar en las próximas versiones; se utiliza en productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Necesito una firma o `aria-label`; del teclado: `Tab`, `Enter`, `Barra espaciadora`. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/tag` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-tag` |

## Véase también

- [Etiquetas](/es/components/content/tags/) - Etiquetas en las clases.
- [Insignias](/es/smart/feedback/badges/) - Marca de estado o número no interactivo.
- Recetas: [Filtros en un panel lateral](/es/recipes/find/filter-drawer/)
