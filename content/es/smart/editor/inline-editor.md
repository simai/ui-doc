---
title: "Editor en línea"
description: "Edita los títulos y párrafos directamente en la página y devuelve el modelo de contenido en vez de HTML."
---

# Editor en línea

:badge[sf-editor-inline]{variant=outline scheme=on-surface size=1/2} :badge[1.13.2]{variant=outline scheme=on-surface size=1/2}

El editor permite modificar directamente en la página el texto de los encabezados y párrafos (`content.heading` y `content.paragraph`). Admite las opciones del modelo content: negrita, cursiva, código, enlaces y componentes integrados (`badge`, `kbd`, `icon`, `button`). El modelo no incluye listas. Los cambios se entregan como un modelo content.

## Ejemplo

:::example {id="smart-components/inline-editor/overview" label="Editar las condiciones"}
:::

## Marcado

El elemento no tiene interfaz visible por sí mismo. Incluye `<sf-editor-inline>` en la página para que el cargador de SIMAI Framework incorpore el código del editor cuando se necesite.

```html
<sf-editor-inline></sf-editor-inline>
<p data-sf-composition-id="note">Entrega en la ciudad — <strong>gratis</strong>.</p>
```

No hay atributos obligatorios. La llamada desde JavaScript identifica el elemento que se va a editar. Inicia la edición con `SF.Composition.startInlineEdit(element, options)` o con el método `edit({element, options})` del elemento. Espera a `customElements.whenDefined('sf-editor-inline')` antes de hacerlo: si el editor aún no se ha cargado, la llamada devuelve el error `inline_editor_not_loaded`. Intentar iniciar otra sesión en un elemento que ya está en edición produce el error `inline_edit_active`.

## Comportamiento

### Opciones de edición

- `content`: modelo content actual. Si lo omites, el editor lee el texto del elemento.
- `nodeId`: `id` del nodo de Document que se incluirá en los eventos.
- `label`: nombre accesible del campo de edición, por ejemplo «Párrafo».
- `marks`: formatos permitidos. Elige un subconjunto de `strong`, `em`, `code` y `strike`.
- `links`: el valor `false` desactiva los enlaces.
- `messages`: etiquetas personalizadas de la barra de formato.
- `toolbar`: cuándo se muestra la barra de formato. `'selection'` (por defecto) la sitúa sobre el texto seleccionado y solo aparece mientras haya selección. `'session'` la mantiene sobre el elemento durante toda la edición. En teléfonos con una anchura inferior a `md`, ambas opciones muestran una fila de iconos sobre el teclado en pantalla durante toda la edición.
- `enter`: comportamiento de `Enter`. `'save'` guarda la edición por defecto. `'new-block'` permite usar Intro para crear un bloque nuevo: se guarda el texto anterior al cursor y el evento `sf-editor-inline-change` incluye el texto posterior en `next` para que la aplicación cree el bloque siguiente. `Shift+Enter` inserta un salto de línea. Al perder el foco se guardan los cambios en ambos modos.

La barra de formato agrupa botones de icono de tamaño `1/2` con una separación de 4. Un separador distingue las acciones de formato de la de enlace. Las acciones que no caben pasan al menú «⋯ Más».

La llamada devuelve `{element, commit, cancel, value}`. `commit()` y `cancel()` permiten terminar la edición desde el código, y `value()` devuelve el modelo actual.

En el ejemplo, el encabezado solo permite cursiva (`marks: ['em']`) y desactiva los enlaces (`links: false`). Por tanto, `Ctrl+B` y la acción de pegar un enlace no tienen efecto. El registro muestra los eventos del editor.

:::example {id="smart-components/inline-editor/options" label="Encabezado que solo admite cursiva" preview=sandbox log="sf-editor-inline-input sf-editor-inline-change sf-editor-inline-cancel" log_console=true log_open=false}
:::

### Eventos

El elemento en edición emite los eventos y estos se propagan hasta `document`:

- `sf-editor-inline-input`: `{id, content}` después de cada cambio.
- `sf-editor-inline-change`: `{id, content}` al pulsar `Enter` o cuando se pierde el foco. Con `enter: 'new-block'`, al pulsar `Enter` incluye `{id, content, next}`.
- `sf-editor-inline-cancel`: `{id}` al pulsar `Escape`. Se restaura el HTML original del elemento.

Guarda el resultado `commit` mediante el contrato de revisiones de tu aplicación, valida Document y vuelve a renderizar la página.

```js
await customElements.whenDefined('sf-editor-inline');
SF.Composition.startInlineEdit(element, {
  content: node.data.content,
  nodeId: node.id,
  label: 'Párrafo',
});
canvas.addEventListener('sf-editor-inline-change', (event) => {
  save(event.detail.id, event.detail.content);
});
```

Puedes consultar los eventos en el registro del ejemplo anterior.

### Componentes integrados en el texto

Un componente integrado ocupa una posición de cursor. Su interior no se puede editar, no admite formato y no forma parte de un enlace. Las flechas lo atraviesan de una vez. `Backspace` y `Delete` lo eliminan por completo. Puede formar parte de una selección. Al copiarlo y pegarlo en el editor se recupera el mismo componente. Al pegar `<kbd>`, `<sf-badge>`, `<sf-icon>` y `<sf-button>` con los atributos declarados, también se convierten en componentes. Si el editor no reconoce una entrada, la conserva intacta y muestra un marcador de posición durante la edición. Consulta [Componentes integrados](/es/guide/layouts/content-and-data/structured-text/#componentes-en-línea) para conocer los tipos y las opciones admitidos.

Elimina la tecla `Ctrl+S` con una sola pulsación de `Backspace` o copia el icono y pégalo al final del párrafo. El elemento pegado conserva su tipo de componente.

:::example {id="smart-components/inline-editor/components" label="Una tecla y un icono dentro de un párrafo" preview=sandbox log="sf-editor-inline-change" log_console=true log_open=false}
:::

### Seguridad

- Se admiten enlaces relativos, fragmentos de la página y direcciones con los protocolos `http`, `https`, `mailto` y `tel`. El editor rechaza las demás direcciones.
- Al pegar desde Word o una página web, se conserva solo el formato permitido. Se descarta lo que el modelo content o `marks` no admitan.
- Los eventos entregan el modelo de contenido. De este modo, Document solo recibe el marcado admitido por el modelo.

## Accesibilidad

- Durante la edición, el elemento se convierte en un campo `role="textbox"` con borde visible y un nombre accesible obtenido de `label`. Proporciona `label` en el idioma de la página.
- `Ctrl+B`, `Ctrl+I` y `Ctrl+E` (`Cmd` en Mac) alternan la negrita, la cursiva y el código. `Ctrl+K` abre el campo de dirección del enlace.
- `Ctrl+Z` deshace un cambio de edición. `Ctrl+Shift+Z` y `Ctrl+Y` permiten rehacerlo.
- Los botones de la barra de formato tienen `aria-pressed` y una ayuda que indica su atajo de teclado.
- La barra de formato ocupa una sola parada de `Tab`. `Tab` devuelve el foco al último botón utilizado. `←` y `→` recorren los botones siguiendo la dirección de la línea. `Home` y `End` llevan a los extremos. Desde el último botón se vuelve al primero. `Escape` en la barra devuelve el foco al texto. El campo y los botones del diálogo de enlace conservan su comportamiento habitual.
- `Enter` guarda los cambios. Con `enter: 'new-block'`, guarda el texto anterior al cursor y entrega el resto en `next`. `Escape` cancela la edición y perder el foco guarda los cambios. Las secuencias de entrada mediante IME no se interrumpen.
- Las etiquetas de la barra utilizan el idioma de la página (ruso o inglés en la configuración descrita).

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento dibujado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `edit(args: object)` | objeto | Inicia la edición del elemento en el lienzo (`SF.Composition.startInlineEdit`). Opciones: `content`, `nodeId`, `label`, `marks`, `links`, `messages` y `toolbar`. El valor predeterminado `selection` muestra la barra sobre la selección solo mientras haya texto seleccionado. `session` la muestra sobre el elemento durante toda la edición. `enter` controla Intro: `save` guarda los cambios por defecto y `new-block` guarda lo anterior al cursor y entrega el resto como `next` para crear un nuevo bloque. En el teléfono, la barra permanece sobre el teclado en pantalla durante toda la edición. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-editor-inline-input` | `{ id: string\|null, content: array }` | El texto ha cambiado durante la edición. El evento se emite en el elemento que se está editando. |
| `sf-editor-inline-change` | `{ id: string\|null, content: array }` | Se ha guardado la edición al pulsar Intro o perder el foco. El evento se emite en el elemento editado con el contenido que debe guardarse. Con `enter: 'new-block'`, Intro guarda el texto anterior al cursor y `detail` incluye también `next`, el texto posterior para el siguiente bloque de la aplicación. |
| `sf-editor-inline-cancel` | `{ id: string\|null }` | Se ha cancelado la edición con Escape. El elemento recupera su HTML original y emite el evento. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-editor-inline>`, contrato `smart.editor-inline` versión `1.13.2` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | De prueba: puede cambiar en las próximas versiones; funciona en la Estudio, no ha sido verificado en los productos. |
| Antes de cargar el código | Mientras se carga el código, en el lugar del componente se muestra una plantilla «bloque» (el servidor escribe `data-sf-skeleton="block"`). Más detalles — [Caja antes del código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | El componente proporciona su nombre accesible y no añade un rol específico. Teclas admitidas: `Ctrl/Cmd+B`, `Ctrl/Cmd+I`, `Ctrl/Cmd+E`, `Ctrl/Cmd+K`, `Ctrl/Cmd+Z`, `Ctrl/Cmd+Shift+Z`, `Ctrl/Cmd+Y`, `Enter`, `Shift+Enter` y `Esc`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/editor-inline` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-editor-inline` |

## Véase también

- [Capa del editor](/es/smart/editor/composition-overlay/): selección del nodo cuyo texto se va a editar.
- [Editar texto directamente](/es/guide/layouts/editor/inline-text/): cómo inicia la edición el editor de páginas y cómo guarda el resultado.
