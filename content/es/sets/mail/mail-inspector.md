---
title: "Panel de propiedades del correo"
description: "Encabezado con acciones, ruta, pestañas, secciones y campos del editor a partir de los datos de la aplicación."
---

# Panel de propiedades del correo

:badge[sf-mail-inspector]{variant=outline scheme=on-surface size=1/2} :badge[1.1.5]{variant=outline scheme=on-surface size=1/2}

El panel de propiedades ocupa la columna derecha del editor de correos. Permite configurar el bloque seleccionado mediante un encabezado con acciones, una ruta de navegación, pestañas, secciones y los distintos tipos de campo. El panel `<sf-mail-inspector>` genera el formulario a partir de datos. La aplicación conoce el correo, su almacenamiento y las reglas de validación. Proporciona los valores, los errores, las indicaciones y los textos de ejemplo en el idioma del usuario, recibe sus acciones y devuelve el formulario actualizado.

**Componente del conjunto `mail`.** Se distribuye con [SIMAI Mail](/es/sets/mail/) (`simai/ui-mail`, npm `@simai-studio/mail`) bajo la licencia [Pro](/es/sets/licence/). Consulta las versiones de los componentes en [Correo](/es/sets/mail/#versión-del-conjunto).

## Ejemplo

:::example {id="smart-components/mail-inspector/overview" label="Botón con campos de todos los tipos"}
:::

## Marcado

Escribe la etiqueta y los atributos en el marcado. El script pasa los datos mediante propiedades y proporciona las cadenas en el idioma del usuario.

## Variantes

### Correo con pestañas y campos en la primera

:::example {id="smart-components/mail-inspector/letter" label="Correo con pestañas y campos en la primera"}
:::

### Elemento de lista con ruta y acceso al nivel superior

:::example {id="smart-components/mail-inspector/item" label="Elemento de lista con ruta y acceso al nivel superior"}
:::

## Comportamiento

### Datos

```js
panel.setAttribute('heading', 'Botón');
panel.setAttribute('heading-icon', 'smart_button');
panel.setAttribute('form-key', 'b7');        // a quién pertenece el formulario: id conjunto
panel.headActions = ['duplicate', 'delete']; // o ['replace'] en la cabecera y el pie de página
panel.levels = [{text: 'Botón'}, {text: 'Avanzado'}];
panel.notice = {text: 'La razón del recibido y la referencia de desinscripción están en los parámetros del correo.', action: 'Abrir los parámetros del correo'};
panel.sections = [
  {key: 'button:content', title: 'Contenido', fields: [
    {kind: 'text', path: '/text', label: 'Texto', value: 'Más información', required: true},
    {kind: 'link', path: '/url', label: 'Enlace', value: 'htt', placeholder: 'https://', error: 'Se necesita una dirección https://'},
  ]},
  {key: 'button:look', title: 'Diseño visual', fields: [
    {kind: 'select', path: '/tone', label: 'Matiz', value: '', options: [{value: '', text: '— No —'}, {value: 'accent', text: 'Acento'}]},
  ]},
];
```

La ruta `path` identifica el campo en los eventos. El componente la transmite tal como la recibe. Para que el componente detecte la respuesta, pasa el formulario como un nuevo array.

### Campos

General: `kind`, `path`, `label`, `value`, `error`, `hint`, `placeholder`, `required`, `disabled`.

| `kind` | Propósito | Personalizado |
| :--- | :--- | :--- |
| `text` | `sf-input` | `inputmode`, `inheritedValue`, `ariaLabel` |
| `multiline` | `sf-input-textarea`, crece desde dos filas hasta doce | `inheritedValue`, `ariaLabel` |
| `link` | `sf-input` para la dirección | igual que en `text` |
| `number` | `sf-input` con teclado numérico | como `text`; `inputmode: 'decimal'` para el precio |
| `select` | `sf-dropdown` | `options: [{value, text}]`; `value: ''` — elección de «nada» |
| `switch` | `sf-switch` | `value` es un valor booleano |
| `group` | campos bajo un mismo nombre, por ejemplo precio | `rows: [[campo, campo], [campo]]`; par de dos elementos |
| `image` | `sf-input-image` | `value: {value, label, mime, size, href}` o `null`, `accept`, `emptyText`, `ariaLabel`, `choices: [{value, text}]`, `chooseLabel`, `choosePlaceholder` |
| `items` | lista en `sf-sortable` | `items: [{label, problem, fields}]`, `open`, `min`, `max` |

`hint` se muestra como texto bajo el campo. Así, los lectores de pantalla también anuncian el valor de la marca. En un campo vacío, el valor heredado de la marca se indica con `inheritedValue`.

### Texto introducido

`change` contiene el texto introducido, tal como se escribió. Si la aplicación lo rechaza, asigna `error` al campo. El componente conserva el texto mientras siga presente `error`. Al volver a dibujar el formulario, respeta el foco y la posición del cursor, sin sobrescribir el campo activo. Cuando el usuario sale de un campo sin errores, se muestra el valor de la aplicación. El texto introducido no se guarda en `value`. Si la aplicación conserva el borrador al cambiar de bloque y volver, debe proporcionarlo mediante `value` junto con `error`.

`form-key` identifica a qué elemento pertenece el formulario. Si cambia, se crea un nuevo formulario y se descarta lo escrito en el anterior. De este modo, el campo `/title` de un bloque no conserva el texto del otro.

### Secciones

Una sección única presenta sus campos sin encabezado. Si hay varias, el componente controla su apertura, emite `toggle` y guarda en `closedSections` la lista de secciones cerradas. El estado se recuerda por clave. Una clave común, como `button:look`, conserva ese estado para todos los botones. Para mantenerlo más tiempo, la aplicación puede volver a pasar la lista.

### Pestañas y paneles del host

Define las pestañas mediante `tabs: [{id, label, slot}]` e indica la pestaña visible con `tab`. El elemento guarda la selección del usuario en `tab` y emite un evento. La aplicación también puede elegir otra pestaña. Una pestaña sin `slot` muestra el formulario (`sections`). Si incluye `slot`, muestra un panel de la aplicación. Por ejemplo, «Marca», «Imágenes» y «Versiones» son paneles propios del editor.

```html
<sf-mail-inspector id="panel">
  <div slot="brand" class="brand-panel">…</div>
</sf-mail-inspector>
```

La nueva panel se carga a través de `panel.setSlot('brand', node)`.

### Ruta y tecla Escape

`levels` indica la ruta de arriba abajo. El último nivel representa la posición actual. La ruta se muestra a partir de dos niveles, ya que uno solo tiene su propio encabezado. Escape solicita el nivel superior al actual. Con un único nivel, el valor de `index` es `-1`. Por ejemplo, se pasa del bloque a las opciones del correo. Sin niveles, el formulario ignora Escape. Las listas desplegadas, los menús, las ventanas y las operaciones de arrastre gestionan Escape por su cuenta.

### Imagen

La aplicación se encarga de la carga. Al recibir `attach`, guarda el archivo y proporciona el `value` resultante. Si lo rechaza, devuelve el `value` anterior y `error` para restaurar la imagen. Si el campo requiere una imagen y se pulsa el botón de quitar, el componente la restaura y explica el motivo sin emitir un evento. También indica si el formato es incompatible. El selector de `choices` genera `change` con el valor seleccionado.

### Eventos

| Evento | Cuando | `detail` |
| :--- | :--- | :--- |
| `change` | Campo. `typed` identifica el texto introducido con el teclado. El evento usa el nombre nativo y se emite en el componente. Los eventos `input` y `change` de los campos internos no se propagan al exterior. | `{path, value, typed}` |
| `sf-mail-inspector-attach` | Se seleccionó el archivo o se soltó sobre la imagen | `{path, files}` |
| `sf-mail-inspector-detach` | Se pulsa «Quitar» en una imagen opcional | `{path}` |
| `sf-mail-inspector-toggle` | Se abre o se cierra el apartado | `{key, open}` |
| `sf-mail-inspector-level` | presionar en el camino, Escape | `{index}` |
| `sf-mail-inspector-tab` | se ha seleccionado la pestaña | `{id}` |
| `sf-mail-inspector-notice-action` | botón de mensaje | `{}` |
| `sf-mail-inspector-duplicate` | «Duplicar» junto al encabezado | `{}` |
| `sf-mail-inspector-delete` | «Eliminar» junto al título | `{}` |
| `sf-mail-inspector-replace` | «Cambiar opción…» al encabezado | `{}` |
| `sf-mail-inspector-item-toggle` | Expansión de elemento; el host envía de nuevo `open` | `{path, index, open}` |
| `sf-mail-inspector-item-add` | «Añadir elemento» | `{path}` |
| `sf-mail-inspector-item-move` | arrastre, Alt+flechas, ⋯ | `{path, from, to}` |
| `sf-mail-inspector-item-duplicate` | «Duplicar» en el menú ⋯ | `{path, index}` |
| `sf-mail-inspector-item-delete` | «Eliminar» en el menú ⋯ | `{path, index}` |

### Acciones

| Acción | Función | Respuesta |
| :--- | :--- | :--- |
| `duplicate`, `delete`, `replace` | igual que el botón junto al encabezado | `applied`; `refused unknown` |
| `level-up` | ¿Cómo escapar? | `applied`; `refused top` |
| `go-to-level {index}` | equivale a pulsar la ruta | `applied`; `refused unknown` |
| `open-tab {id}` | solicita abrir una pestaña | `applied`; `refused unknown` |
| `toggle-section {key}` | igual que al pulsar el encabezado de sección | `applied`; `refused unknown` |
| `item-toggle {path, index}` | cómo expandir un elemento | `applied`; `refused unknown` |
| `item-add {path}` | como «Añadir elemento» | `applied`; `refused unknown`, `full` |
| `item-move {path, index, to}` o `{path, index, by}` | te pide mover | `applied`; `refused unknown`, `unchanged` |
| `item-duplicate {path, index}` | solicita una copia | `applied`; `refused unknown`, `full` |
| `item-delete {path, index}` | pide eliminar | `applied`; `refused unknown`, `least` |
| `focus-item {path, index}` | Coloca el foco en el elemento después de que se cargue | `applied`; `refused unknown` |

## Accesibilidad

Con el foco en el control de un elemento, Intro o Espacio lo abre. Alt+flecha lo mueve y anuncia su posición. Mayús+F10 abre el menú ⋯. Después de cambiar la lista, el foco vuelve al elemento afectado cuando la aplicación devuelve los datos. El nombre accesible del menú, «Acciones del elemento: nombre», distingue las filas.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `heading` | cadena | vacío | — | Lo que se edita, en lenguaje humano: el título de la panel. |
| `heading-icon` | cadena | vacío | — | Ícono antes del encabezado. |
| `form-key` | cadena | vacío | — | Identifica al propietario del formulario, por ejemplo mediante el id del bloque. Si cambia, se crea un nuevo formulario y se descarta el texto introducido en el anterior. |
| `tab` | cadena | vacío | — | La pestaña mostrada, por id; vacío — la primera. |
| `levels` | lista: objeto | `[]` | — | Ruta descendente en formato [{text}]. El último nivel indica la posición actual. La ruta se muestra a partir de dos niveles. Con un solo nivel, Escape sigue solicitando el nivel superior. |
| `head-actions` | lista | `[]` | — | Acciones junto al encabezado, en orden: cualquier combinación de duplicate, delete, replace. |
| `notice` | Un objeto | `{}` | — | Aviso bajo el encabezado: {text, action}. Con action, aparece un botón que muestra ese nombre y emite notice-action. |
| `tabs` | lista: objeto | `[]` | — | Pestañas: {id, label, slot}. Si tiene slot, la pestaña muestra el panel que proporciona la aplicación en esa ranura. En caso contrario, muestra el formulario (sections). Una lista vacía muestra el formulario sin pestañas. |
| `sections` | lista: objeto | `[]` | — | Formulario: {key, title, fields}. Si hay una sola sección, sus campos se muestran directamente. Cada campo tiene el formato {kind, path, label, value, error, hint, placeholder, required, disabled, ...}. Consulta cada tipo en x-registry.contracts.field. |
| `closed-sections` | lista | `[]` | — | Claves de las secciones cerradas por el usuario. El componente actualiza la lista. Para conservarla más tiempo, la aplicación puede devolverla. Si dos formularios comparten una clave, ambos recuerdan el mismo estado. |

#### Opciones comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre de la plantilla de renderizado. `default` selecciona la plantilla incorporada. |
| `root-class` | cadena | vacío | — | Clases CSS adicionales para el elemento renderizado. |
| `root-style` | cadena | vacío | — | Estilos adicionales para el elemento renderizado, por ejemplo `max-width: 20rem`. |

Cada atributo tiene una propiedad equivalente en camelCase. Por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad de `template` se llama `templateName`.

### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `duplicate()` | Un objeto | Lo mismo que «Duplicar»; rechazado desconocido si no ofrece las acciones head. |
| `delete()` | Un objeto | lo mismo que «Eliminar»; rechazado desconocido, si el conjunto de acciones head no lo ofrece. |
| `replace()` | Un objeto | lo mismo que «Cambiar opción…»; rechazado desconocido, si no ofrece las acciones head-actions. |
| `levelUp()` | Un objeto | Lo mismo que Escape; rechazó el acceso sin niveles. |
| `goToLevel(args: object)` | Un objeto | Lo mismo que hacer clic en el camino; rechazado desconocido. |
| `openTab(args: object)` | Un objeto | Pide la pestaña como un clic: envía tab, la aplicación lo envía de nuevo; rechazado, desconocido. |
| `toggleSection(args: object)` | Un objeto | abre o cierra un apartado, como su encabezado; rechazado desconocido. |
| `itemToggle(args: object)` | Un objeto | Lo mismo que el despliegue de un elemento; rechazado desconocido. |
| `itemAdd(args: object)` | Un objeto | lo mismo que «Agregar elemento»; rechazado desconocido, completo. |
| `itemMove(args: object)` | Un objeto | Pide mover el elemento a un lugar o a varios pasos; rechazado desconocido, no cambiado. |
| `itemDuplicate(args: object)` | Un objeto | Lo mismo que «Duplicar» bajo ⋯; rechazado desconocido, completo. |
| `itemDelete(args: object)` | Un objeto | Lo mismo que «Eliminar» bajo ⋯; rechazado desconocido, menos. |
| `focusItem(args: object)` | Un objeto | Coloca el foco en el elemento tras su renderizado; rechazado desconocido sin path. |

### Eventos

Los eventos se emiten en el propio elemento y se propagan. Los verbos de sus nombres siguen el [vocabulario común](/es/guide/smart-components/names/). Consulta los eventos que comparte con el elemento base en [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se recibe |
| :--- | :--- | :--- |
| `change` | `{ path: string, value: string, typed: boolean }` | Ahora en este campo este valor: {path, value, typed}. |
| `sf-mail-inspector-attach` | `{ path: string, files: array }` | Guarda estos archivos para este campo: {path, files}. |
| `sf-mail-inspector-detach` | `{ path: string }` | Quitar la imagen de este campo: {path}. |
| `sf-mail-inspector-toggle` | `{ key: any, open: boolean }` | Esta sección ahora está abierta o cerrada: {key, open}. |
| `sf-mail-inspector-level` | `{ index: number }` | Vaya a este nivel del camino: {index}. |
| `sf-mail-inspector-tab` | `{ id: any }` | Se ha seleccionado esta pestaña: {id}. |
| `sf-mail-inspector-notice-action` | objeto vacío | Se ha pulsado el botón de mensaje. |
| `sf-mail-inspector-duplicate` | objeto vacío | Hacer una copia de lo que se está editando. |
| `sf-mail-inspector-delete` | objeto vacío | Elimina lo que está siendo editado. |
| `sf-mail-inspector-replace` | objeto vacío | Les pidieron otra versión de lo que se está editando. |
| `sf-mail-inspector-item-toggle` | `{ path: string, index: number, open: boolean }` | Abrir o cerrar este elemento: {path, index, open}. |
| `sf-mail-inspector-item-add` | `{ path: string }` | Agrega un elemento a esta lista: {path}. |
| `sf-mail-inspector-item-move` | `{ path: string, from: number, to: number }` | Mover un elemento dentro de una lista: {path, from, to}. |
| `sf-mail-inspector-item-duplicate` | `{ path: string, index: number }` | Hacer una copia de este elemento: {path, index}. |
| `sf-mail-inspector-item-delete` | `{ path: string, index: number }` | Elimina este elemento: {path, index}. |

### Acerca del componente

|  |  |
| :--- | :--- |
| Etiqueta | `<sf-mail-inspector>`, contrato `smart.mail-inspector`, versión `1.1.5` |
| Distribución | conjunto `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental: puede cambiar en futuras versiones. Requiere una aplicación conectada mediante el puerto. |
| Accesibilidad | Rol `form`; el nombre del componente lo establece él mismo; desde el teclado: `Tab`, `Esc`, `Enter`, `Espacio`, `Alt+ArrowUp`, `Alt+ArrowDown`, `Shift+F10`. |
| Código fuente | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-inspector` |
| Regla de clases | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-inspector/rule.js#name=cl-mail-inspector` |
