---
title: "Selector de interlocutor"
description: "El botón muestra el nombre del interlocutor actual. Al elegir otro desde el menú, comienza una conversación nueva."
---

# Selector de interlocutor

:badge[sf-chat-interlocutor]{variant=outline scheme=on-surface size=1/2} :badge[1.0.9]{variant=outline scheme=on-surface size=1/2}

El selector muestra con quién hablas y permite elegir a otro interlocutor. La aplicación proporciona la lista y el selector comunica la elección. Cada conversación corresponde a un solo interlocutor. Al elegir otro, el selector pide a la aplicación que inicie una conversación. Colócalo encima de los mensajes si hay varios interlocutores posibles.

**Componente del conjunto `chat`.** Se distribuye con [SIMAI Chat](/es/sets/chat/) (`simai/ui-chat`, npm `@simai-studio/chat`) bajo la licencia [Pro](/es/sets/licence/). El conjunto tiene su propio ciclo de versiones. El ejemplo y la referencia corresponden a la versión del conjunto que carga este sitio. La insignia muestra la versión del componente. Consulta las versiones de todos sus componentes en [Chat](/es/sets/chat/#versión-del-conjunto).

## Ejemplo

:::example {id="smart-components/chat-interlocutor/overview" label="Asistentes propios y bases de conocimiento"}
:::

## Marcado

Indica el interlocutor actual en el marcado con `<sf-chat-interlocutor value="…">`. La aplicación pasa la lista mediante la propiedad `options`. El servidor también puede incluir un bloque JSON de configuración dentro del elemento. Consulta [Cambiar de interlocutor e iniciar una conversación](#cambiar-de-interlocutor-e-iniciar-una-conversación).

- `options` — interlocutores `[{id, title, kind?}]`; `kind: "knowledge"` — asistente de base de conocimientos. `title` — texto, no marcado.
- `value` — id del actual interlocutor. Valor gestionado: el elemento no lo modifica por sí mismo, el host lo asigna cuando el nuevo diálogo está listo.

## Variantes

### Asistentes y bases de conocimiento

Si hay asistentes de ambos tipos, los propios aparecen primero. Los asistentes de las bases de conocimiento se agrupan bajo un encabezado. El menú incluye un buscador a partir de ocho interlocutores.

:::example {id="smart-components/chat-interlocutor/knowledge" label="Menú con dos grupos"}
:::

## Estados

### Un único interlocutor

Si solo hay un interlocutor, el botón muestra su nombre y queda deshabilitado. Se oculta la flecha, se omiten `aria-haspopup` y `aria-expanded`, y la acción `open` devuelve el motivo de rechazo `single`.

:::example {id="smart-components/chat-interlocutor/single" label="Un solo interlocutor disponible"}
:::

## Uso

### Cambiar de interlocutor e iniciar una conversación

Volver a elegir al interlocutor actual no genera ningún evento. Al recibir `sf-chat-interlocutor-select`, la aplicación inicia la conversación y asigna el nuevo valor de `value`.

```html
<sf-chat-interlocutor value="personal">
  <script type="application/json" data-sf-settings>
    {"options": [{"id": "personal", "title": "Mi asistente"},
                 {"id": "shop", "title": "Atención al cliente de la tienda", "kind": "knowledge"}]}
  </script>
</sf-chat-interlocutor>
```

```js
const picker = document.querySelector('sf-chat-interlocutor');
picker.options = bootstrap.interlocutors; // [{id, title, kind}]
picker.addEventListener('sf-chat-interlocutor-select', async (event) => {
  await startConversation(event.detail.id);
  picker.value = event.detail.id;
});
```

Si el servidor deja de incluir al interlocutor en la lista, la conversación muestra el nombre «Asistente». La acción `setOptions(options)` equivale a asignar la propiedad `options`. Llamar a `open()` equivale a pulsar el botón.

### Apariencia

Puedes personalizar el aspecto con las variables `--sf-chat-interlocutor-color`, `--sf-chat-interlocutor-icon-color`, `--sf-chat-interlocutor-hover-background-color`, `--sf-chat-interlocutor-radius` y `--sf-chat-interlocutor-height`.

## Accesibilidad

- El botón incluye `aria-haspopup="menu"` y `aria-expanded` desde el principio. Su nombre accesible es «Asistente: nombre». Una descripción oculta explica que cambiar de interlocutor inicia otra conversación.
- Las opciones del menú actúan como botones de opción. El interlocutor actual aparece marcado. Usa las flechas, Inicio, Fin o las letras para desplazarte. Escape devuelve el foco al botón. Consulta [Menú contextual](/es/smart/navigation/context-menu/).

## Referencia de la API

Esta referencia se genera a partir del manifiesto del componente del paquete `chat` en la versión `chat-1b76c55e12c8`, que usa SIMAI Framework `ui-22467e65a6a9`. Se actualiza con cada versión. Para corregir una descripción, modifica el manifiesto.

Cada atributo tiene una propiedad equivalente en camelCase. Por ejemplo, `search-placeholder` corresponde a `searchPlaceholder`. La propiedad de `template` se llama `templateName`.

|  |  |
| :--- | :--- |
| Etiqueta | `<sf-chat-interlocutor>` |
| Finalidad | Muestra al interlocutor actual y la lista del servidor en el menú contextual de SIMAI Framework. Si se elige otro, avisa a la aplicación para que inicie una conversación. Si solo hay uno, muestra su nombre. |
| Contrato | `smart.chat-interlocutor`, versión `1.0.9` |
| Distribución | conjunto `chat` (`SF_BOOT_CONFIG.packages.chat`) |
| [Ciclo de vida](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | experimental: la API puede cambiar entre versiones |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | `host-required` |

### Atributos

- `template` — `string`, por defecto `default`, valores: `default`. Nombre del conjunto de marcado; `default` — incorporado.
- `root-class` — `string`, por defecto vacío. Clases CSS propias para el elemento dibujado.
- `root-style` — `string`, por defecto vacío. Estilos propios para el elemento dibujado, por ejemplo `max-width: 20rem`.
- `value` — `string`, por defecto vacío. interlocutor actual; la selección pide otro a través de `select {id}`, y la aplicación lo guarda de nuevo cuando el nuevo diálogo esté listo.
- `options` — `array` de `object`, por defecto `[]`. Participantes (`bootstrap.interlocutors`): propiedad o isla de JSON; al menú aparece la búsqueda desde ocho.

### Métodos

- `setOptions(args: object)` — devuelve `object`. Los interlocutores, como propiedad `options` (acción `set-options`); `kind: knowledge` aparece bajo su encabezado, y desde ocho en el menú aparece la búsqueda.
- `open()` — devuelve `object`. Abre el menú al hacer clic; rechaza `single` si el número de participantes es menor a dos.

### Eventos

Todos los eventos llegan al elemento mismo y luego se propagan. El verbo en el nombre del evento lo explica el diccionario general: [Nombres y palabras comunes](/es/guide/smart-components/names/). Los eventos básicos del componente se enumeran en el capítulo [Modelo de componente → Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

- `sf-chat-interlocutor-select` — `detail`: `{ id: any }`. Se ha seleccionado a otro interlocutor.

### Accesibilidad

- Rol: botón (`button`).
- Nombre accesible: interno.
- Teclas: `Tab`, `Enter`, `Space`.
- Foco: Un botón normal con `aria-haspopup=menu` y `aria-expanded=false` desde el principio, con el nombre accesible «Asistente: nombre» y una descripción oculta que indica a dónde va la navegación al cambiar, incluso antes de abrir el menú. El menú es `sf-menu-context` del SIMAI Framework con botones de opción, uno marcado actualmente, con su teclado. Cuando hay un único interlocutor, el botón está inactivo, sin `aria-haspopup`, `aria-expanded` ni descripción.

### Marcado mínimo

```html
<sf-chat-interlocutor value="personal"></sf-chat-interlocutor>
```

### Código fuente

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-interlocutor`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-interlocutor/rule.js#name=cl-chat-interlocutor`

## Véase también

- [Ventana de chat](/es/sets/chat/chat-window/) — donde se elige el interlocutor.
- [Lista de conversaciones](/es/sets/chat/chat-threads/) — conversaciones de personas.
- [Menú contextual](/es/smart/navigation/context-menu/) — menú que abre la lista.
