---
title: "Biblioteca de bloques de correo"
description: "Bloques para añadir al correo, agrupados por categoría y con búsqueda y variantes de cabecera y pie."
---

# Biblioteca de bloques de correo

:badge[sf-mail-library]{variant=outline scheme=on-surface size=1/2} :badge[1.0.8]{variant=outline scheme=on-surface size=1/2}

La biblioteca agrupa por función los bloques disponibles. Ofrece filtros de categoría, búsqueda por nombre y descripción, y variantes de cabecera y pie. Al pulsar una fila, la biblioteca comunica la selección. La aplicación decide dónde insertar el bloque y modifica el correo. Coloca la biblioteca en la columna izquierda del editor.

**Componente del conjunto `mail`.** Se distribuye con [SIMAI Mail](/es/sets/mail/) (`simai/ui-mail`, npm `@simai-studio/mail`) bajo la licencia [Pro](/es/sets/licence/). Consulta las versiones de los componentes en [Correo](/es/sets/mail/#versión-del-conjunto).

## Ejemplo

:::example {id="smart-components/mail-library/overview" label="Bloques por grupo y cabecera con su variante actual"}
:::

## Marcado

En el marcado — solo el etiquete; los bloques los transmite el script a través de propiedades en lenguaje humano.

- `groups` — `{id, title}`, grupos en orden de aparición. La fila cuya grupo no aparece aquí no se muestra.
- `items` — `{type, title, purpose, icon, group, sample}`, bloques por una línea; `sample` no es obligatorio.
- `places` — lugares que existen en cada carta: `{family, title, current, items}`.

## Variantes

### Categoría

`category` admite `all` o el `id` de un grupo. Los filtros, dispuestos en una fila con desplazamiento horizontal, cambian la categoría. Al elegir una categoría se ocultan las variantes de cabecera y pie para mostrar solo el contenido. Si `id` no corresponde a ningún grupo, vuelven a mostrarse todos.

:::example {id="smart-components/mail-library/category" label="Categoría «Productos» seleccionada"}
:::

### Un solo grupo

Los chips se dibujan solo si el número de grupos es mayor a uno.

:::example {id="smart-components/mail-library/one-group" label="Un grupo sin filtros de categoría"}
:::

## Estados

### Sin coincidencias

`query` contiene el texto que el usuario escribe en el buscador. La búsqueda compara el nombre, la función y el tipo del bloque. Se ocultan los grupos sin coincidencias. Si no hay resultados, aparece «No se ha encontrado nada».

:::example {id="smart-components/mail-library/nothing-found" label="Búsqueda sin resultados"}
:::

## Comportamiento

### Datos y eventos

- `sf-mail-library-add` — `{type}`. Cada fila añade su propio bloque.
- `sf-mail-library-replace` — `{family, type}`. Se ha elegido otra variante de cabecera o pie. La aplicación realiza la sustitución como una sola operación que se puede deshacer y devuelve el nuevo `current` a `places`.

```js
const library = document.querySelector('sf-mail-library');
library.groups = [{id: 'basics', title: 'Base'}, {id: 'commerce', title: 'Productos'}];
library.items = [
  {type: 'heading', title: 'Título', purpose: 'Idea principal del correo', icon: 'title', group: 'basics'},
  {type: 'price', title: 'Precio', purpose: 'Precio actual y precio anterior', icon: 'sell', group: 'commerce'},
];
library.addEventListener('sf-mail-library-add', (event) => addBlock(event.detail.type));
library.addEventListener('sf-mail-library-replace', (event) => {
  replaceVariant(event.detail.family, event.detail.type);
  library.places = currentPlaces();
});
```

### Cabecera y pie

La variante indicada en `current` aparece marcada. Al pulsarla, no se emite ningún evento. Esta sección solo aparece en la categoría «Todas».

### Acciones

La aplicación puede realizar las mismas operaciones mediante `search {query}`, `filter {category}`, `add {type}` y `replace {family, type}`. Si el bloque o la variante son desconocidos, se devuelve `refused unknown`. Para la variante actual se devuelve `refused current`.

## Accesibilidad

- Orden de `Tab`: campo de búsqueda, filtros y, a continuación, un botón por fila. `Enter` y `Space` añaden un bloque o cambian la variante.
- El chip seleccionado y la opción actual están marcados `aria-pressed="true"`.
- Cada grupo es un `role="group"` con nombre. El nombre accesible del botón incluye el nombre y la función del bloque, seguidos de la acción. Así se puede activar por voz con el nombre visible del bloque.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `query` | cadena | vacío | — | Texto que introduce el usuario en el buscador. La búsqueda compara el nombre, la función y el tipo del bloque. |
| `category` | cadena | `all` | — | Admite `all` o el `id` de un grupo, al igual que el selector de categorías. Si `id` no corresponde a ningún grupo, se muestran todos para evitar una biblioteca vacía por un filtro obsoleto. |
| `items` | lista: objeto | `[]` | — | Bloques que admite el correo, uno por fila: `{type, title, purpose, icon, group, sample?}`. La aplicación proporciona los textos en el idioma del usuario. Se ocultan las filas cuyo grupo no figure en `groups`. |
| `groups` | lista: objeto | `[]` | — | Grupos en el orden de presentación: `{id, title}`. Si hay varios, el selector situado sobre las filas ofrece la opción «Todas» y un botón por grupo. |
| `places` | lista: objeto | `[]` | — | Posiciones presentes en cada correo (cabecera y pie) y sus variantes: `{family, title, current, items: [{type, title, purpose, icon}]}`. Se marca la variante actual y solo se muestran las opciones en «Todas». |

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
| `search(args: object)` | Un objeto | Busca como campo: establece `query` y filtra inmediatamente. |
| `filter(args: object)` | Un objeto | Muestra un grupo o todos, como su segmento en el interruptor de categorías. |
| `add(args: object)` | Un objeto | Agrega un bloque, como su línea: envía `add {type}`; `refused unknown`, si no existe dicho bloque. |
| `replace(args: object)` | Un objeto | Elige la variante igual que al pulsar su fila. Envía `replace {family, type}`. Para la variante que ya aparece en el correo devuelve `refused current`. |

### Eventos

Los eventos se emiten en el propio elemento y se propagan. Los verbos de sus nombres siguen el [vocabulario común](/es/guide/smart-components/names/). Consulta los eventos que comparte con el elemento base en [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se recibe |
| :--- | :--- | :--- |
| `sf-mail-library-add` | `{ type: any }` | Se ha elegido un bloque para añadir: `{type}`. La aplicación elige dónde insertarlo y modifica el correo. |
| `sf-mail-library-replace` | `{ family: any, type: any }` | Se ha elegido otra variante de la posición: `{family, type}`. La aplicación sustituye el bloque. Elegir la variante actual no genera ningún evento. |

### Acerca del componente

|  |  |
| :--- | :--- |
| Etiqueta | `<sf-mail-library>`, contrato `smart.mail-library`, versión `1.0.8` |
| Distribución | conjunto `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental: puede cambiar en futuras versiones. Requiere una aplicación conectada mediante el puerto. |
| Accesibilidad | Se lee como un grupo; el nombre del componente lo establece él mismo; desde el teclado: `Tab`, `Enter`, `Espacio`. |
| Código fuente | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-library` |
| Regla de clases | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-library/rule.js#name=cl-mail-library` |
