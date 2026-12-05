---
title: "Lienzo del correo"
description: "Vista previa del correo en un marco sin ejecución de scripts, selector de ancho, notas y capa para seleccionar bloques."
---

# Lienzo del correo

:badge[sf-mail-canvas]{variant=outline scheme=on-surface size=1/2} :badge[1.1.10]{variant=outline scheme=on-surface size=1/2}

El lienzo muestra el correo tal como lo recibirá el destinatario. Incluye una vista en un marco que impide la ejecución de scripts, un selector de anchura y avisos si la vista está desactualizada o el correo pesa demasiado. Sobre la vista aparecen los contornos de los bloques, una barra de acciones y un árbol para navegar con el teclado. La aplicación proporciona el HTML ya generado y sus datos. El lienzo comunica las acciones del usuario. Colócalo en el centro del editor de correos.

**Componente del conjunto `mail`.** Se distribuye con [SIMAI Mail](/es/sets/mail/) (`simai/ui-mail`, npm `@simai-studio/mail`) bajo la licencia [Pro](/es/sets/licence/). Consulta las versiones de los componentes en [Correo](/es/sets/mail/#versión-del-conjunto).

## Ejemplo

:::example {id="smart-components/mail-canvas/overview" label="Correo con un ancho de 600 píxeles"}
:::

Los ejemplos de esta página se ejecutan en el entorno aislado de la documentación. El marco anidado no tiene acceso al documento del correo y, por tanto, no muestra la selección ni los contornos de los bloques. En la aplicación aparecen automáticamente.

## Marcado

Escribe la etiqueta y los atributos en el marcado. El script pasa los datos mediante propiedades y proporciona las cadenas en el idioma del usuario.

## Variantes

### Ancho de móvil

:::example {id="smart-components/mail-canvas/phone" label="Ancho de móvil"}
:::

### Avisos de vista previa desactualizada y de correo demasiado grande

:::example {id="smart-components/mail-canvas/notes" label="Avisos de vista previa desactualizada y de correo demasiado grande"}
:::

## Comportamiento

### Datos

```js
canvas.setAttribute('mark-attribute', 'data-ui-mail-block');
canvas.setAttribute('box-attribute', 'data-ui-mail-box');
canvas.setAttribute('paper', '.email');
canvas.widths = [
  {value: '600', label: 'Ordenador 600', icon: 'desktop_windows', frame: 680},
  {value: '375', label: 'Teléfono 375', icon: 'smartphone'},
  {value: '320', label: 'Estrecho 320', icon: 'phone_iphone'},
];
canvas.setAttribute('width', '600');
canvas.items = [
  {id: 'b1', label: 'Cabecera · Logotipo'},
  {id: 'b2', label: 'Título'},
];
canvas.actions = [{id: 'up', label: 'Más arriba'}, {id: 'remove', label: 'Eliminar'}];
canvas.setAttribute('selected', 'b2');
canvas.html = renderedLetter;
```

| Configuración | Significado |
| :--- | :--- |
| `html` | corrección de línea; propiedad (atributo se lee mientras no se ha registrado) |
| `mark-attribute` | atributo mediante el cual en el documento se marca el bloque, por defecto `data-block`; valor — `id` según el punto |
| `box-attribute` | atributo del conjunto dentro del bloque: lo delimita un overlay; vacío — el propio bloque |
| `paper` | selector de papel de carta dentro del marco: sombra suya cuando el marco sea más ancho que el papel: |
| `widths`, `width` | ancho `{value, label, icon, frame, icon-only, aria-label}` y actual; `frame` — ancho de la cuadricula, si difiere de `value` |
| `selected` | bloque seleccionado; vacío — nada seleccionado |
| `stale` | nota «vista previa obsoleta»; la imagen permanece igual |
| `weight` | `{bytes, max}` en kilobytes — advertencia sobre el peso; vacío — no hay anotaciones |
| `items` | ¿Qué hay en el correo para el sobrepuesto: `{id, label, kind, parent, editable, rect}` |
| `actions` | Panel de acciones del bloque seleccionado: `{id, label, icon, shortcut, disabled, tone}`, hasta 16 (véase la documentación `sf-editor-overlay`) |
| `accepts` | conjuntos `sf-sortable`, que se pueden lanzar al mensaje, separados por espacios |
| `overlay-target` | `id` superposición colocada por el host en otro lugar de la página |

La aplicación proporciona `widths` y sus etiquetas. Por ejemplo, decide si en un teléfono el botón muestra solo un icono (`icon-only`). El título del marco, los avisos y los nombres de los elementos de la capa proceden de `lang/`, en el idioma de la página.

### Tratar el contenido del correo como no fiable

El marco solo tiene `sandbox="allow-same-origin"`. Los scripts del correo no se ejecutan ni tienen acceso a la página. La página puede leer el documento para medirlo y señalar los bloques. Esto se comprueba mediante una prueba. Una marca del correo solo identifica un bloque si su `id` figura en `items`, de modo que el correo no puede seleccionar un elemento ajeno a los datos de la aplicación.

La aplicación define el estilo del correo, incluidos el fondo y los márgenes internos de los bloques, en `html`. El componente añade una hoja de estilos al documento del marco para el puntero sobre los bloques y la sombra del papel. Los contornos de la capa superpuesta indican la selección sin alterar los colores del correo. Seleccionar un bloque conserva la vista.

### Actualizar el correo por bloques

El nuevo `html` actualiza el documento dentro del marco. Los bloques se identifican por `mark-attribute` y se desplazan suavemente a su nueva posición. Los que no han cambiado se conservan. El marco mantiene la posición de desplazamiento y no parpadea. Solo se reemplaza el documento completo si cambian el doctype, los atributos de `<html>` o `<head>`. También se conserva el texto que el usuario esté editando.

### Última vista previa válida

Un `html` vacío conserva el contenido del marco. Mientras se carga un documento reemplazado por completo, sigue visible la imagen anterior y el elemento lleva `data-sf-drawing`. El valor `stale` solo muestra un aviso: si la aplicación no ha podido generar el correo, basta con omitir el nuevo `html`. La posición de desplazamiento se conserva al actualizar la vista o cambiar la anchura. Para vaciar el lienzo, pasa una cadena que contenga un documento vacío.

### Eventos

| Evento | Cuando | `detail` |
| :--- | :--- | :--- |
| `sf-mail-canvas-select` | Hacer clic en el bloque o fuera de él, árbol de superposición; `id` vacío — nada seleccionado | `{ids, id}` |
| `sf-mail-canvas-hover` | El indicador pasó a otro bloque; `id` vacío — a ningún bloque | `{id}` |
| `change` | Cambiaron la anchura; el elemento ya la aplicó por sí mismo | `{value, previous}` |
| `sf-mail-canvas-apply` | acción del panel | `{action, scope, ids}` |
| `sf-mail-canvas-insert` | «+» en el texto o lanzamiento desde `accepts` | `{parent, slot, index, item, from, mode}` |
| `sf-mail-canvas-move` | Transferencia de un nodo con la brújula del overlay | `{ids, id, parent, position, slot}` |
| `sf-mail-canvas-edit` | corrección de texto en un correo; cancelable, al cancelar el texto se vuelve a mostrar | `{id, value, previous}` |
| `sf-mail-canvas-draw` | El nuevo correo se ha cargado o superpuesto, el marco aún no se ha medido. | `{}` |

Al recibir `draw`, la aplicación puede modificar el documento mediante `canvas.frameDocument`. La altura del marco se calcula después de esos cambios. Los eventos de la capa siguen propagándose. Escucha los eventos que emite el componente.

### Acciones

| Acción | Función | Respuesta |
| :--- | :--- | :--- |
| `select {id}` | al hacer clic en el bloque; sin `id` quita la selección | `applied`; `refused unknown` |
| `set-width {value}` | como un botón de ancho | `applied`; `refused unknown`, `unchanged` |
| `reveal {id}` | muestra el bloque en el lienzo; sin `id` — seleccionado | `applied`; `refused unknown`, `unchanged` |
| `refresh` | Vuelve a medir el marco y actualiza el overlay, por ejemplo después de `transform` en el antecesor | `applied` |

Getters: `canvas.frame` — marco, `canvas.frameDocument` — documento dentro de él, `canvas.overlay` — overlay, para `setDropFilter`, `setMessages`, `setInsertionTarget` y `edit`.

### Ubicación de la capa superpuesta

La capa propia del componente se encuentra antes del marco, dentro de la región desplazable. Los contornos y la barra se desplazan junto con el correo. Se reserva espacio sobre el primer bloque para que la barra también pueda aparecer encima de él. La propiedad `contain: layout` de un antecesor no interfiere.

También puedes colocar la capa fuera de la región desplazable. En ese caso, un script sigue el desplazamiento con un fotograma de retraso. Usa `overlay-target` solo si la capa debe estar fuera del elemento:

```html
<main>
  <sf-mail-canvas overlay-target="canvas-overlay"></sf-mail-canvas>
</main>
<section aria-label="Capa del editor sobre el texto">
  <sf-editor-overlay id="canvas-overlay" label="Vista previa"></sf-editor-overlay>
</section>
```

Con `overlay-target`, el elemento reutiliza la capa de la aplicación en lugar de incluir la suya en el marcado. La conecta con el marco, le pasa los nodos, las acciones y la selección, y reenvía sus eventos. Si no se encuentra el `id` indicado, muestra un aviso en la consola y vuelve a buscarlo al actualizar la vista.

## Accesibilidad

El orden de tabulación comienza en el selector de anchura y continúa en el árbol de la capa. El marco y los enlaces del correo se excluyen de ese recorrido. El árbol y la barra emplean las teclas de `sf-editor-overlay`: flechas, Inicio, Fin, Intro para acceder a la barra o a la edición, y Escape. Tras pulsar el correo, estas teclas también funcionan dentro del marco. El aviso de tamaño se presenta como una línea de estado. El marco y la capa tienen nombres accesibles en el idioma de la página.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `html` | cadena | vacío | — | El correo listo, línea que muestra el marco. Vacío — se mantiene la última imagen buena. |
| `selected` | cadena | vacío | — | Bloque seleccionado; vacío — nada seleccionado. |
| `width` | cadena | vacío | — | Anchura actual identificada por value. Si el valor está vacío o es desconocido, se usa la primera opción de widths. El componente actualiza el valor cuando se pulsa una opción. |
| `stale` | booleano | No | — | Dice que la imagen está obsoleta; la imagen permanece. |
| `accepts` | cadena | vacío | — | Conjuntos sf-sortable cuyos elementos se pueden lanzar al mensaje, separados por espacios (aceptan sobreposición). |
| `mark-attribute` | cadena | `data-block` | — | Atributo mediante el cual en el documento se marca el bloque; su valor es el id del punto. Nombre del tipo data-. |
| `box-attribute` | cadena | vacío | — | Atributo que marca el recuadro interno del bloque cuyo contorno sigue la capa. Si se deja vacío, se usa el bloque completo. Formato del nombre: `data-`. |
| `paper` | cadena | vacío | — | Selector del papel del correo dentro del marco. Si el marco es más ancho que el correo, el papel proyecta la sombra. De lo contrario, la proyecta el marco. |
| `overlay-target` | cadena | vacío | — | id de la capa sf-editor-overlay que la aplicación coloca en otro punto de la página fuera del antecesor con contain (simai/ui-source#58). Si se deja vacío, se usa la capa del componente. |
| `widths` | lista: objeto | `[]` | — | Anchuras disponibles en formato `sf-segmented`: `{value, label, icon, icon-only, aria-label}`. El valor `value` indica la anchura del correo. El valor `frame` indica la anchura del marco en píxeles si difiere de `value`. Si no se proporcionan opciones, se oculta el selector y el marco ocupa todo el espacio. |
| `weight` | Un objeto | `{}` | — | Tamaño del HTML del correo, expresado en kilobytes como {bytes, max}, cuando se acerca al umbral de recorte. Si se omite, no aparece ningún aviso. |
| `items` | lista: objeto | `[]` | — | Nodos del correo que reconoce la capa: {id, label, kind, parent, editable, rect}. Las marcas cuyo id no figure en esta lista no se consideran bloques. |
| `actions` | lista: objeto | `[]` | — | Panel de acciones del bloque seleccionado: hasta 16 `{id, label, icon, shortcut, disabled, tone}`, con propia verificación de superposición. |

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
| `select(id: any)` | Un objeto | Selecciona el bloque al hacer clic; sin id quita la selección; refused unknown para el bloque que no esté en items. |
| `setWidth(value: string)` | Un objeto | Selecciona la anchura igual que su botón. Devuelve refused unknown si la anchura no figura entre las opciones y unchanged si ya está seleccionada. |
| `reveal(id: any)` | Un objeto | Muestra el bloque en el lienzo, sin id — el seleccionado; rechaza desconocido, inalterado, si ya está visible. |
| `refresh()` | Un objeto | Vuelve a medir el marco y actualiza el overlay después de un cambio, sobre el cual nadie ha informado (transform en el padre). |

### Eventos

Los eventos se emiten en el propio elemento y se propagan. Los verbos de sus nombres siguen el [vocabulario común](/es/guide/smart-components/names/). Consulta los eventos que comparte con el elemento base en [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se recibe |
| :--- | :--- | :--- |
| `sf-mail-canvas-select` | `{ ids: array, id: any }` | Se ha seleccionado este bloque: {ids, id}. Un ID vacío significa que nada se ha seleccionado. |
| `sf-mail-canvas-hover` | `{ id: any }` | Indicador sobre este bloque: {id}. ID vacío — sobre ninguno. |
| `change` | `{ value: string, previous: string }` | Ahora se utiliza este ancho: {value, previous}. |
| `sf-mail-canvas-apply` | `{ action: string, scope: any, ids: array }` | Para este bloque se ha seleccionado esta acción de la panel: {action, scope, ids}. |
| `sf-mail-canvas-insert` | `{ parent: any, slot: string, index: integer, item?: string, from?: string, mode?: "move" \| "copy" }` | Pidió un bloque en este lugar: {parent, slot, index, item, from, mode}. |
| `sf-mail-canvas-move` | `{ ids: array, id: any, parent: any, position: number, slot: string }` | Mover este bloque a este lugar: {ids, id, parent, position, slot}. |
| `sf-mail-canvas-edit` | `{ id: any, value: string, previous: string }` | Ahora el texto de este nodo es así: {id, value, previous}. Al anularse el texto se vuelve a cargar. |
| `sf-mail-canvas-draw` | objeto vacío | En el marco, un nuevo correo, aún no medido. |

### Acerca del componente

|  |  |
| :--- | :--- |
| Etiqueta | `<sf-mail-canvas>`, contrato `smart.mail-canvas`, versión `1.1.10` |
| Distribución | conjunto `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental: puede cambiar en futuras versiones. Requiere una aplicación conectada mediante el puerto. |
| Accesibilidad | Se presenta como una región de la página. El componente le asigna un nombre accesible. Teclas disponibles: `Tab`, `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter` y `Esc`. |
| Código fuente | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-canvas` |
| Regla de clases | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-canvas/rule.js#name=cl-mail-canvas` |
