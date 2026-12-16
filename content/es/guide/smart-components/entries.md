---
title: "Registros: filas y nodos"
description: "Cómo las tablas, listas, árboles y secuencias representan registros: claves y estado por registro, selección, acciones, celdas y ventanas para listas largas."
---

# Registros: filas y nodos

Las tablas, listas, árboles y secuencias muestran **registros** en forma de filas, elementos, nodos o mensajes. Esta página explica qué campos tiene un registro, cómo se controlan la selección y el estado de cada registro, cómo se actualiza uno solo y cómo se muestran miles de registros sin renderizarlos todos a la vez.

## Claves de los registros

Cada registro tiene un `id` del tipo `id` y puede utilizar estas claves del vocabulario compartido:

| Clave | Etiqueta | Significado |
|:---|:---|:---|
| `revision` | Versión | Versión utilizada para comparar y reemplazar el registro. Cada cambio la lleva. Todas las secciones de un registro comparten una revisión. Para un registro en crecimiento, incrementa la revisión con cada chunk. |
| `client-key` | Clave de registro | Una clave estable generada por la fuente para un cambio. Un intento con la misma clave representa el mismo cambio. |
| `growing` | Está siendo escrito | La otra parte aún está escribiendo el registro, entre el evento `begun` del flujo y su final. La lista permanece `ready` y el registro se renderiza con `aria-busy`. |
| `write` | Presentación | El estado de escritura propio del registro: `pending`, `failed`, o `done`. La lista permanece `ready`. |
| `allowed` | Acciones permitidas | Acciones disponibles para este registro |
| `writable` | Campos editables | Campos que el usuario actual puede modificar en este registro |
| `level` | Nivel | Nivel en árbol basado en cero |
| `siblings`, `place` | Total en el nivel, posición en el nivel | El número de hermanos y la posición del nodo en el árbol en ese nivel |
| `address` | Dirección | La dirección propia del registro, utilizada para copiar un enlace o abrir el registro completo |
| `trail` | Ruta | IDs de registro a lo largo de la ruta desde la raíz |
| `cursor` | Continuación | Cursor para la siguiente página del nivel o lista actual |

Los árboles también utilizan `parent`, `position`, `has-children`, `expanded`, `icon`, y `icon-expanded`. Las alimentaciones también utilizan `deleted` y `files`.

Utiliza kebab-case para los campos de registro. Los mapas de origen asignan campos como `__tree.*`, `href`, y `path` a nombres de vocabulario antes de pasar los registros. Nombres como `__x` permanecen internos. Usa `address` para ambos `href` y `url`.

## Estado de cada registro

Un componente que renderiza registros repetidos puede declarar `entry-state` para los campos que mantiene localmente, indexados por ID de registro:

```json
"entry-state": {"current": "boolean", "pending": "list", "loading": "boolean"}
```

- El estado por registro no tiene bus ni reglas.
- Cuando `items` cambia, el estado se mantiene para los IDs aún presentes. Se elimina para los IDs que han dejado la lista.
- Un template puede leer este estado con expresiones como `row.@current`.

## Selección

Un componente declara `"selection": "none" | "one" | "many"`.

| Modo | Valores |
|:---|:---|
| `one` | `selected` tiene el ID del récord actual. |
| `many` | `selected` identifica el registro actual. `selection` lista los IDs seleccionados en orden de registro. |

- Ambos valores pueden establecerse externamente.
- El componente sigue los IDs seleccionados por separado de los registros. Cuando recibe nuevos `items`, mantiene los IDs aún presentes, elimina los demás y informa el cambio con un solo evento `change`.
- Un valor puede declarar `"max"`. El componente rechaza una selección por encima de este límite y informa del rechazo.
- La selección por rango y la selección por caja de arrastrar son comportamientos de interacción. Ambos utilizan la misma interfaz de selección.

## Acciones sobre un registro

| Operación | Solicitud |
|:---|:---|
| Acción en una fila | `apply {action, scope: entry, ids: [id]}`. El componente que contiene los registros proporciona `revisions`. |
| Reordenar registros | `move {ids, parent, before, revisions}`. Utiliza un ID de registro para `before`, o `null` para moverlo al final. |
| Acción sobre la selección | `apply {action, scope: selection, ids, revisions}` |
| Acción en cada registro que cumpla con el filtro | `apply {action, scope: filter}`. Esto requiere un conteo confirmado. Una estimación no es suficiente. |

Ofrece una acción sobre un registro solo cuando su campo `allowed` incluya esa acción.

## Editar un registro en una celda

El estándar representa una edición en celda en un campo de un registro con un evento que declara `"waits": true`:

1. El registro sigue `write` por campo, por ejemplo `{"published": "pending"}`.
2. El cambio incluye `revision` y `client-key`.
3. El resultado llega a través de la acción `settle {id, answer, record}`.
4. Para cualquier respuesta diferente de `applied`, la celda muestra el valor del anfitrión y marca el campo `failed`.

> **Soporte en tiempo de ejecución.** El estándar define `settle` y eventos con `"waits": true`. Ningún componente en la distribución declara actualmente estos elementos. El componente `sf-view-table` implementa la edición de celdas hoy en día. Al hacer clic en una casilla en una celda se dispara `sf-view-table-cell-set` con `{id, key, value, revision}`, y la vista de datos lo transmite al puerto. Véase [Tabla](/es/sets/view/table/)].

## Grandes conjuntos de registros

- Una lista puede declarar `"entries": {"key": "id", "changes": "revision"}` o utilizar `"changes": "content"`. Luego, el enlace envía parches indexados por ID en forma de `{upsert, remove, order}`.
  - Para saltar valores no cambiados, el modo predeterminado `changes: revision` compara IDs y revisiones. Con `changes: content`, compara los campos del registro.
  - Para un registro en crecimiento como una respuesta transmitida, el anfitrión debe incrementar la revisión en cada actualización, o el listado debe declarar `content`. De lo contrario, una actualización con revisión no modificada será ignorada.
- Un componente que pueda mostrar **más de 300 registros** debe declarar `"window": true`. Otros componentes pueden optar por hacerlo.
  - Muestra registros visibles más un buffer y informa `window {first, last}`.
  - El marcado estático renderiza solo la primera página.
- Actualiza un registro modificado **en el lugar**, actualizando solo ese registro. Mantener su elemento DOM preserva el foco y la selección dentro de él. Reemplazar un nodo de mensaje por cada fragmento de una respuesta fluída puede mover el foco a `body`.
- Utiliza un marcado basado en clases para una celda que solo muestre un valor. Coloca un elemento smart en la celda solo mientras el usuario lo edita.

El renderizado representa la mayor parte del costo. Un cambio de bus con 200 partes conectadas tarda menos de 1 ms. Reemplazar una lista de 10.000 registros tarda 38 ms, en comparación con 32 ms cuando se aplican parches por ID.

El estándar actual [Perfil de calidad](/es/guide/smart-components/quality/#perfil-de-calidad) especifica estos límites:

| Escenario con 4× reducción de frecuencia del CPU | Límite |
|:---|:---|
| Primer render, 100 registros | ≤ 1 s |
| Primer render, 1.000 registros | ≤ 1,5 s |
| Actualización de registro único | ≤ 50 ms en cualquier cantidad de registros |
| nodos DOM por registro | ≤ 30 |
| Ejemplo con 10.000 registros | ≤ 2× el tiempo del ejemplo con 1.000 registros |
| Giro de bus con 200 partes conectadas | ≤ 5 ms |

## Véase también

- [Datos de servidor](/es/guide/smart-components/data/) cubre revisiones, conflictos y `client-key`.
- [Reglas](/es/guide/smart-components/rules/) cubren eventos que esperan una respuesta.
- [Marcado y plantillas](/es/guide/smart-components/markup/) describen `each` con un `key`.
