---
title: "Lista de correos"
description: "Correos del usuario en el editor: búsqueda por nombre, ordenación y acciones para abrir, duplicar, renombrar o eliminar cada correo."
---

# Lista de correos

:badge[sf-mail-letters]{variant=outline scheme=on-surface size=1/2} :badge[1.1.3]{variant=outline scheme=on-surface size=1/2}

La lista muestra los correos del usuario. Permite buscar por nombre, cambiar el orden y abrir un correo desde su fila. El menú ⋯ ofrece las opciones de copiar, cambiar el nombre y eliminar. La lista comunica la selección. La aplicación proporciona, guarda y modifica los correos. Usa la lista en la primera página del editor de correos.

**Componente del conjunto `mail`.** Se distribuye con [SIMAI Mail](/es/sets/mail/) (`simai/ui-mail`, npm `@simai-studio/mail`) bajo la licencia [Pro](/es/sets/licence/). Consulta las versiones de los componentes en [Correo](/es/sets/mail/#versión-del-conjunto).

## Ejemplo

:::example {id="smart-components/mail-letters/overview" label="Cuatro correos con el primero abierto en el editor"}
:::

## Marcado

En el marcado — solo el etiquete; los correos se transmiten mediante la propiedad `letters`.

- El formato de un correo es `{id, title, at, blocks}`. Pasa la fecha y la hora de modificación en `at`. La fila calcula el tiempo transcurrido y lo muestra en el idioma de la página, por ejemplo «hace 5 minutos». En `blocks`, pasa el número de bloques. El componente aplica el singular o el plural: «1 bloque», «4 bloques».
- `current` designa el correo abierto en el editor.

## Variantes

### Orden

`order` admite `changed` para mostrar primero las últimas modificaciones o `title` para ordenar los nombres según el idioma de la página. El selector de orden actualiza este atributo.

:::example {id="smart-components/mail-letters/by-title" label="Correos ordenados por nombre"}
:::

## Estados

### Sin coincidencias

`query` contiene el texto que escribe el usuario para buscar por nombre. Si ningún correo coincide, aparece «No se ha encontrado nada».

:::example {id="smart-components/mail-letters/nothing-found" label="Búsqueda sin resultados"}
:::

### Estado vacío

Si todavía no hay correos, aparece «Aún no hay correos» junto al botón «Nuevo correo». Así se distingue una lista vacía de una búsqueda sin coincidencias.

:::example {id="smart-components/mail-letters/empty" label="Todavía no hay correos"}
:::

## Comportamiento

### Datos y eventos

Las acciones del usuario generan eventos. La aplicación modifica el correo y pasa la lista actualizada a `letters`:

- `sf-mail-letters-open` — `{id}`, al pulsar «Abrir».
- `sf-mail-letters-copy` — `{id}`, al elegir «Copiar» en el menú ⋯.
- `sf-mail-letters-rename` — `{id}`, al elegir «Cambiar nombre» en el menú ⋯. La aplicación solicita el nuevo nombre.
- `sf-mail-letters-delete` — `{ids: [id], id}`, al elegir «Eliminar» en el menú ⋯. La aplicación solicita confirmación y elimina el elemento.
- `sf-mail-letters-create` corresponde a «Nuevo correo».

```js
const list = document.querySelector('sf-mail-letters');
list.letters = await api.letters();
list.addEventListener('sf-mail-letters-open', (event) => {
  openLetter(event.detail.id);
  list.setAttribute('current', event.detail.id);
});
list.addEventListener('sf-mail-letters-delete', async (event) => {
  if (await confirmDelete(event.detail.id)) list.letters = await api.remove(event.detail.id);
});
```

### Correo abierto

La fila del correo indicado en `current` incluye la etiqueta «Abierto ahora» y oculta la acción «Abrir».

### Búsqueda y ordenación

El componente ya incluye el buscador y el selector de orden. La aplicación también puede configurar `query` y `order` mediante atributos o llamar a las acciones `search {query}` y `sort {order}`. Un orden desconocido devuelve `refused unknown`.

## Accesibilidad

- Orden de `Tab`: primero los controles de búsqueda, orden y «Nuevo correo». Luego, en cada fila, «Abrir» y el menú ⋯.
- Menú de la barra — `sf-menu-context` con su teclado.
- El nombre accesible del botón ⋯ incluye el correo al que corresponde: «Acciones del correo: nombre».

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `query` | cadena | vacío | — | Búsqueda por nombre; el campo dentro del elemento lo registra mientras la persona escribe. |
| `order` | cadena | `changed` | `changed`, `title` | `changed` ordena por cambios recientes y `title` por nombre según el idioma de la página. El selector de orden actualiza el valor. |
| `current` | cadena | vacío | — | Correo abierto en el editor. Su fila muestra «Abierto ahora» y oculta la acción «Abrir». |
| `letters` | lista: objeto | `[]` | — | Correos, uno por fila: `{id, title, at, blocks}`. El campo `at` indica cuándo se modificó el correo. La fila muestra el tiempo transcurrido y el número de bloques en el idioma de la página, por ejemplo «hace 5 minutos» y «4 bloques». |

#### Opciones comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | `default` | Nombre de la plantilla de renderizado. `default` selecciona la plantilla incorporada. |
| `root-class` | cadena | vacío | — | Clases CSS adicionales para el elemento renderizado. |
| `root-style` | cadena | vacío | — | Estilos adicionales para el elemento renderizado, por ejemplo `max-width: 20rem`. |

Cada atributo tiene una propiedad equivalente en camelCase. Por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad de `template` se llama `templateName`.

### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `search(args: object)` | Un objeto | Busca como campo: establece `query`. |
| `sort(args: object)` | Un objeto | Ordena las filas como una lista de orden; `refused unknown` para un orden distinto de `changed` y `title`. |
| `choose(args: object)` | Un objeto | Ejecuta la misma operación que la fila o la barra de herramientas: emite `open`, `copy`, `rename`, `delete` o `create`. Al intentar abrir un correo que ya está abierto, devuelve `refused current`. |

### Eventos

Los eventos se emiten en el propio elemento y se propagan. Los verbos de sus nombres siguen el [vocabulario común](/es/guide/smart-components/names/). Consulta los eventos que comparte con el elemento base en [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se recibe |
| :--- | :--- | :--- |
| `sf-mail-letters-open` | `{ id: any }` | Abrir este correo: `{id}`. El correo actual no se propone. |
| `sf-mail-letters-copy` | `{ id: any }` | Hacer una copia de este correo: `{id}`. |
| `sf-mail-letters-rename` | `{ id: any }` | Solicita cambiar el nombre del correo identificado por `{id}`. La aplicación pregunta al usuario el nuevo nombre. |
| `sf-mail-letters-delete` | `{ ids: array, id: any }` | Solicita eliminar el correo mediante `{ids: [id], id}`. La aplicación pide confirmación y, si el usuario acepta, elimina el correo. |
| `sf-mail-letters-create` | objeto vacío | Se ha solicitado un nuevo correo. |

### Acerca del componente

|  |  |
| :--- | :--- |
| Etiqueta | `<sf-mail-letters>`, contrato `smart.mail-letters`, versión `1.1.3` |
| Distribución | conjunto `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental: puede cambiar en futuras versiones. Requiere una aplicación conectada mediante el puerto. |
| Accesibilidad | Se lee como una lista; el nombre del componente lo establece él mismo; desde el teclado: `Tab`, `Enter`, `Espacio`. |
| Código fuente | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-letters` |
| Regla de clases | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-letters/rule.js#name=cl-mail-letters` |
