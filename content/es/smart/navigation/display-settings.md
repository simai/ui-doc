---
title: "Ajustes de visualización"
description: "Permite ajustar el tamaño del texto, el esquema de color y el espaciado, así como las imágenes y el movimiento. Puede mostrarse como botón desplegable o como panel integrado."
---

# Ajustes de visualización

:badge[sf-display-settings]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

Si los ajustes del dispositivo no bastan, los visitantes pueden ampliar el texto, cambiar el esquema de color, aumentar el espaciado, ver las imágenes en escala de grises u ocultarlas y detener el movimiento. El panel guarda cada preferencia. El núcleo SIMAI Framework la aplica en todo el sitio, incluidas las páginas que no muestran el panel. Úsalo en sitios de centros educativos, bibliotecas o administraciones con un modo para personas con baja visión, o donde convenga ofrecer ajustes de tamaño y contraste. Consulta su función en la accesibilidad del sitio en [Ajustes de visualización](/es/guide/accessibility/display-settings/).

## Ejemplo

La página de ejemplo de una biblioteca contiene una cabecera, noticias, mensajes, tarjetas, una tabla, un formulario y código. Abre los controles de visualización para baja visión que aparecen sobre la cabecera. Prueba A+, aumenta el espaciado u oculta las imágenes para ver el cambio en toda la página. Pulsa `Escape` para cerrar el panel. El código está en la pestaña JavaScript.

:::example {id="smart-components/display-settings/overview" label="Página con el panel por encima de la cabecera" preview=sandbox log="sf-display-settings-change" log_console=true log_open=false}
:::

El marco de documentación pasa sus propios colores en este ejemplo y sobrescribe sus esquemas de color. En una página de sitio, el esquema elegido se aplica al texto, a los bordes, a los botones, a los indicadores y a los enlaces.

## Marcado

```html
<sf-display-settings label="Modo para baja visión"></sf-display-settings>
```

- `label` establece el texto del botón y el nombre del panel. Por defecto es “Configuraciones de visualización”. Si los visitantes conocen el control con otro nombre, como “Versión para baja visión”, usa ese etiquete más familiar.
- El panel guarda la selección en el navegador del visitante y el núcleo la aplica a cada página automáticamente.

## Variantes

### Botón o panel

`layout` • `disclosure` predeterminado • [referencia de atributos](#atributos)

| Valor | Cuándo usarlo |
|:---|:---|
| `disclosure` | Coloca un botón en el encabezado o pie de página. El panel se expande debajo de él. |
| `panel` | Muestra el panel abierto sin un botón, por ejemplo en una página de configuración o en un pie de página. |

:::example {id="smart-components/display-settings/panel" label="Panel en la página" preview=sandbox}
:::

### Fuente y enlaces

`show-font`, `show-links` • apagado por defecto • [referencia de atributos](#atributos)

El autor del sitio puede habilitar dos grupos adicionales. Font ofrece la fuente del sitio, sin serif o serif. Links ofrece subrayado. Los enlaces siempre tienen subrayado cuando un esquema de colores está activo.

:::example {id="smart-components/display-settings/extra" label="Opciones de fuente y enlaces" preview=sandbox}
:::

## Comportamiento

### Contenido del panel

| Grupo | Opciones |
|:---|:---|
| Texto | 100%, 125%, 150%, 175% o 200% del tamaño de texto del navegador. La configuración del navegador permanece como referencia. |
| Color | Los colores del sitio, negro sobre blanco, blanco sobre negro, amarillo sobre negro, azul sobre azul claro, o marrón sobre crema. |
| Espaciado | Línea normal o más ancha, párrafo, espaciado entre letras y entre palabras, siguiendo WCAG 1.4.12. |
| Imágenes | Color, escala de grises o oculto. Cuando una imagen está oculta, su `alt` texto toma su lugar. |
| Movimiento | Siga el sistema o detener animaciones y transiciones. |
| Vista estándar | Restaurar la propia apariencia del sitio y claras opciones guardadas. |

Cuando el sistema operativo utiliza colores forzados (`forced-colors`), el grupo de Colores está desactivado y explica que el sistema controla los colores. El grupo de Movimiento indica cuándo el dispositivo ya solicitó reducción de movimiento.

### Dónde se guardan las preferencias

Las preferencias se guardan en el navegador del visitante mediante `localStorage`. El panel no establece cookies ni envía datos al servidor. El núcleo aplica `data-sf-scheme`, `data-sf-text-scale`, `data-sf-text-spacing`, `data-sf-images`, `data-sf-motion`, `data-sf-font` y `data-sf-links` a `<html>`. El sitio también puede establecer estos atributos directamente. Usa [`SF.displaySettings`](/es/guide/functions/person/display-settings/) para leer y modificar las preferencias desde JavaScript.

### Evento de cambio y restablecimiento

Cuando el usuario cambia un ajuste y la página refleja el cambio, se emite `sf-display-settings-change` con `{settings, previous, setting}`. El campo `setting` indica qué ha cambiado: `scheme`, `textScale`, `textSpacing`, `images`, `motion`, `font`, `links` u `reset`. La propiedad de solo lectura `settings` contiene los valores actuales. Llama a `reset()` para obtener el mismo resultado que al elegir «Vista estándar».

```js
const panel = document.querySelector('sf-display-settings');
panel.addEventListener('sf-display-settings-change', (event) => {
  console.log(event.detail.setting, event.detail.settings);
});
```

### Apariencia

Las variables públicas incluyen `--sf-display-settings-background` para la superficie del panel, `--sf-display-settings-border-color` para su borde, `--sf-display-settings-label-color` para las etiquetas del grupo, `--sf-display-settings-gap` para el espacio entre grupos y `--sf-display-settings-group-gap` para el espacio dentro de un grupo.

## Accesibilidad

- El botón nativo expone `aria-expanded`. Al presionar `Escape`, se cierra el panel y se vuelve a dar foco al botón.
- El panel es un grupo nombrado por `label`. Cada configuración tiene un grupo etiquetado y sus opciones utilizan botones de interruptor con `aria-pressed`. Los botones A− y A+ tienen nombres descriptivos como “Disminuir el tamaño del texto” y “Aumentar el tamaño del texto”.
- El panel ofrece a los visitantes controles adicionales. Su etiqueta y el texto cercano no deben prometer conformidad con un estándar de accesibilidad. El sitio en sí debe cumplir WCAG.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `label` | string | — | — | Texto del botón y nombre del panel. Por defecto, “Configuración de visualización”. Usa un etiquete local conocido si los usuarios esperan uno. |
| `layout` | string | `disclosure` | `disclosure`, `panel` | Con disclosure aparece un botón que abre un panel debajo e indica su estado mediante aria-expanded. Escape cierra el panel y devuelve el foco al botón. Con panel, los ajustes permanecen visibles sin botón de apertura, por ejemplo en una página propia o en un pie de página. |
| `open` | boolean | false | — | ¿Está abierto el panel de despliegue de diseño? El botón lo activa, Escape lo cierra. |
| `show-font` | boolean | false | — | Ofrece el grupo de fuentes: la fuente del sitio, sin serif o serif (las del sistema --sf-sans y --sf-serif). Por defecto desactivado: el autor del sitio la activa. |
| `show-links` | boolean | false | — | Ofrece “Enlaces subrayados”. El autor debe activar esta opción. Los enlaces en un esquema de colores siempre estarán subrayados. |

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
| `reset()` | object | Restaura el aspecto del sitio, elimina las opciones guardadas y emite un cambio con `setting` establecido en `reset`. Devuelve un rechazo con `{reason: unchanged}` si no hubo cambios. |

### Eventos

Los eventos se emiten en el elemento y se propagan. Sus nombres siguen el [vocabulario compartido](/es/guide/smart-components/names/). Para los eventos del elemento base, consulta [Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

| Event | `detail` | Cuándo se emite |
|:---|:---|:---|
| `sf-display-settings-change` | `{ settings: object, previous: object, setting: string }` | Enciende después de que un visitante cambie un ajuste o restablezca la vista estándar, una vez que el nodo raíz refleje el cambio y el navegador lo haya guardado. La página puede escuchar localmente. No se envía ningún dato. |

### Acerca del componente

| | |
|:---|:---|
| Etiqueta | `<sf-display-settings>`, contrato `smart.display-settings` versión `1.3.0` |
| Distribución | Versión del framework `ui-da57c86bfa12` |
| [Estado](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Está documentado y probado en su propio escenario. Sigue pendiente su validación en productos y puede cambiar en versiones futuras. |
| Antes de cargar el código | Sin bloque provisional. Véase [Espacio reservado antes de que se cargue el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Exponido como un grupo. Proporciona una etiqueta o `aria-label`. El botón de pestaña llega al control de apertura y a cada botón del panel. Presionar Enter o Space activa el elemento. En modo `disclosure`, Escape cierra el panel abierto y restablece el foco en su control de apertura. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/display-settings` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-display-settings` |

## Véase también

- [Ajustes de visualización](/es/guide/accessibility/display-settings/) explica el propósito y el alcance del panel.
- [`SF.displaySettings`](/es/guide/functions/person/display-settings/) lee y escribe preferencias desde JavaScript.
- [Ajustes](/es/smart/navigation/settings/) proporciona un menú de configuración de producto para tema, idioma y tamaño de texto.
- [Selector de idioma](/es/smart/navigation/language/)
