---
title: "Nombres de los componentes"
description: "Todos los conjuntos usan el prefijo sf-. El primer término identifica la familia del componente. Un registro compartido impide que dos conjuntos se apropien de la misma familia."
---

# Nombres de los componentes

Los conjuntos usan el mismo prefijo `sf-` que SIMAI Framework. Cada nombre empieza por la familia y cada familia pertenece a un solo propietario. Así, los componentes de conjuntos distintos pueden convivir en la página.

## Estructura del nombre

El patrón es `sf-<familia>-<parte>-<variante>`. Tanto la parte como la variante son opcionales. La familia es la primera palabra después de `sf-`:

| Componente | Familia | Propietario |
| :--- | :--- | :--- |
| `sf-effect` | `effect` | conjunto `effects` |
| `sf-chat-composer` | `chat` | conjunto `chat` |
| `sf-chat-window` | `chat` | conjunto `chat` |
| `sf-view-table` | `view` | conjunto `view` |
| `sf-button` | `button` | SIMAI Framework |

El nombre de la etiqueta indica a qué conjunto pertenece el componente y qué valor de `data-sf-sets` debes añadir a la página.

## Registro común de nombres

- El registro compartido de SIMAI Framework enumera todas las familias. Cada una pertenece al propio Framework o a un solo conjunto.
- Un conjunto puede poseer varias familias. Por ahora, cada uno de los conjuntos publicados tiene la suya: `admin`, `chart`, `chat`, `editor`, `effect` y `view`.
- Los componentes nuevos de una familia ya asignada al conjunto pueden incorporarse sin modificar el registro. Para añadir una familia nueva, primero hay que registrarla.
- La comprobación que se ejecuta al publicar impide que un conjunto use una familia que ya pertenece a otro conjunto o a SIMAI Framework.

Por eso puedes combinar varios conjuntos en la misma página: cada nombre de componente identifica una sola etiqueta.

## Nombres anteriores

Cuando cambia el nombre de un componente, el antiguo sigue funcionando durante un periodo de transición. La consola indica el nombre nuevo, como ocurre en SIMAI Framework (consulta [Ciclo de vida de los cambios](/es/guide/connection/change-lifecycle/)). Cada conjunto fija su propio plazo. La tabla de cambios de noviembre de 2026 está en [Actualización](/es/guide/connection/updating/).
