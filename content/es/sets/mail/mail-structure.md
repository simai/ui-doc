---
title: "Estructura del correo"
description: "Configuración del correo, filas en el orden de los bloques y opción para añadir uno. La aplicación se encarga de modificar el correo."
---

# Estructura del correo

:badge[sf-mail-structure]{variant=outline scheme=on-surface size=1/2} :badge[1.1.2]{variant=outline scheme=on-surface size=1/2}

La estructura presenta el correo como una lista: primero sus opciones, después una fila por bloque en el orden del correo y, por último, un control para añadir bloques. El componente `<sf-mail-structure>` comunica las acciones solicitadas por el usuario. La aplicación conserva el correo, aplica los cambios y devuelve las filas actualizadas.

**Componente del conjunto `mail`.** Se distribuye con [SIMAI Mail](/es/sets/mail/) (`simai/ui-mail`, npm `@simai-studio/mail`) bajo la licencia [Pro](/es/sets/licence/). Consulta las versiones de los componentes en [Correo](/es/sets/mail/#versión-del-conjunto).

## Ejemplo

:::example {id="smart-components/mail-structure/overview" label="Título seleccionado"}
:::

## Marcado

Escribe la etiqueta y los atributos en el marcado. El script pasa los datos mediante propiedades y proporciona las cadenas en el idioma del usuario.

## Variantes

### Configuración del correo seleccionada

:::example {id="smart-components/mail-structure/settings" label="Configuración del correo seleccionada"}
:::

## Estados

### Correo sin bloques

:::example {id="smart-components/mail-structure/empty" label="Correo sin bloques"}
:::

## Comportamiento

### Datos

```js
structure.rows = [
  {id: 'b1', title: 'Cabecera · Logotipo', icon: 'image', family: 'header'},
  {id: 'b2', title: 'Título', summary: 'Boletín de otoño', icon: 'title'},
  {id: 'b5', title: 'Pie de página · Sencillo', icon: 'view_agenda', family: 'footer'},
];
structure.setAttribute('selected', 'b2');
structure.inserterItems = [{type: 'heading', label: 'Base'}, {value: 'text', label: 'Texto', icon: 'notes'}];
```

`selected` vacío — se han seleccionado los parámetros del correo. Sin `inserterItems` puntos de inserción entre filas.

### Cabecera y pie

Una fila con `family` queda fijada y muestra una chincheta en lugar del asa. Si se intenta mover, copiar o eliminar, la acción devuelve `refused pinned` y la línea de estado explica el motivo. No se pueden insertar elementos antes de la cabecera ni después del pie. Si se arrastra o inserta un elemento en esas posiciones, el evento indica en `index` la posición permitida más cercana. Si no hay otros bloques, aparece la tarjeta «Añade el primer bloque» antes del pie y se omite la fila «Añadir bloque».

### Eventos

| Evento | Cuando | `detail` |
| :--- | :--- | :--- |
| `sf-mail-structure-select` | fila o parámetros del correo; `id` vacío — parámetros, `keyboard` — seleccionado con la tecla | `{id, keyboard}` |
| `sf-mail-structure-move` | arrastre, Alt+flechas, ⋯ | `{id, index}` |
| `sf-mail-structure-insert` | punto de inserción entre filas | `{type, index}` |
| `sf-mail-structure-add` | «Añadir bloque»; el lugar lo elige el host | `{}` |
| `sf-mail-structure-duplicate` | «Duplicar» en el menú ⋯ | `{id}` |
| `sf-mail-structure-delete` | «Eliminar» bajo ⋯, tecla Delete | `{ids: [id], id}` |
| `sf-mail-structure-replace` | «Cambiar variante…» en el menú ⋯ de la cabecera o del pie. | `{family}` |

### Acciones

| Acción | Función | Respuesta |
| :--- | :--- | :--- |
| `select {id}` | selecciona el elemento igual que al pulsar la fila | `applied`; `refused unknown` |
| `move {id, index}` o `{id, by}` | te pide mover | `applied`; `refused unknown`, `pinned`, `unchanged` |
| `insert {type, index}` | Pide un nuevo bloque | `applied`; `refused unknown` |
| `add` | equivale a pulsar «Añadir bloque» | `applied` |
| `duplicate {id}` | solicita una copia | `applied`; `refused unknown`, `pinned` |
| `delete {id}` | pide eliminar | `applied`; `refused unknown`, `pinned` |
| `replace {id}` | te pide otra opción de ubicación | `applied`; `refused unknown`, `not-pinned` |

## Accesibilidad

La fila de opciones precede a la lista. La fila seleccionada es la única parada de tabulación de la lista. Usa las flechas, Inicio y Fin para recorrerla, Intro o Espacio para seleccionar, Alt+flecha para mover, Supr para eliminar y Mayús+F10 para abrir el menú ⋯. El menú tiene el nombre accesible «Acciones del bloque: nombre» para distinguir las filas. La fila seleccionada también se identifica mediante `aria-current`.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `selected` | cadena | vacío | — | Bloque seleccionado; vacío — se han seleccionado los parámetros del correo. |
| `rows` | lista: objeto | `[]` | — | Bloques en el orden del correo, una fila por bloque: {id, title, summary, icon, family}. El campo family identifica las posiciones fijas que hay en todos los correos (header, footer). Estas posiciones delimitan dónde se pueden colocar los demás bloques. |
| `inserter-items` | lista: objeto | `[]` | — | Tipos que ofrece el punto de inserción entre filas en el formato de sf-sortable: {value, label, icon, caption, keywords} y {type: 'heading', label}. Una lista vacía oculta los puntos de inserción. |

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
| `select(id: any)` | Un objeto | Selecciona el bloque igual que al pulsar su fila. Sin id, selecciona las opciones del correo. Devuelve refused unknown si el bloque no figura en los datos. |
| `move(id: any, index: number, by: number)` | Un objeto | Mueve el bloque al índice index o lo desplaza by posiciones dentro de los límites fijados. Devuelve refused pinned si el bloque está fijado y unchanged si conservaría su posición. |
| `insert(type: any, index: number)` | Un objeto | Solicita un bloque igual que el punto de inserción. Devuelve refused unknown si el tipo solicitado no figura entre las opciones. |
| `add()` | Un objeto | Pide el conjunto, como «Añadir bloque». |
| `duplicate(id: any)` | Un objeto | Solicita duplicar el bloque. Para una posición fija devuelve refused pinned. |
| `delete(id: any)` | Un objeto | Solicita eliminar el bloque mediante delete. Para una posición fija devuelve refused pinned. |
| `replace(id: any)` | Un objeto | Pide otra opción de lugar fijo; para el bloque — rechazado no fijo. |

### Eventos

Los eventos se emiten en el propio elemento y se propagan. Los verbos de sus nombres siguen el [vocabulario común](/es/guide/smart-components/names/). Consulta los eventos que comparte con el elemento base en [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se recibe |
| :--- | :--- | :--- |
| `sf-mail-structure-select` | `{ id: any, keyboard?: boolean }` | Se seleccionó este bloque: {id, keyboard}. Id vacío — parámetros del correo. |
| `sf-mail-structure-move` | `{ id: any, index: number }` | Mover este bloque a este lugar: {id, index}. |
| `sf-mail-structure-insert` | `{ type: any, index: number }` | Agrega en este lugar un nuevo bloque de este tipo: {type, index}. |
| `sf-mail-structure-add` | objeto vacío | Pidió el bloque; el lugar lo elige la aplicación. |
| `sf-mail-structure-duplicate` | `{ id: any }` | Hacer una copia de este bloque: {id}. |
| `sf-mail-structure-delete` | `{ ids: array, id: any }` | Elimina este bloque: {ids: [id], id}. |
| `sf-mail-structure-replace` | `{ family: any }` | Les pidió otro formato de este lugar: {family}. |

### Acerca del componente

|  |  |
| :--- | :--- |
| Etiqueta | `<sf-mail-structure>`, contrato `smart.mail-structure`, versión `1.1.2` |
| Distribución | conjunto `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental: puede cambiar en futuras versiones. Requiere una aplicación conectada mediante el puerto. |
| Accesibilidad | Se presenta como una lista con un nombre accesible que asigna el componente. Teclas disponibles: `Tab`, `Enter`, `Espacio`, `↑`, `↓`, `Home`, `End`, `Alt+ArrowUp`, `Alt+ArrowDown`, `Delete` y `Shift+F10`. |
| Código fuente | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-structure` |
| Regla de clases | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-structure/rule.js#name=cl-mail-structure` |
