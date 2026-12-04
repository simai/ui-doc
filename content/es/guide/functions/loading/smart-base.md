---
title: "Cargar la base de los componentes Smart"
description: "Usa SF.loadSmartBase y SF.smartBaseReady para acceder a la base compartida en una página que aún no contiene elementos Smart."
---

# Cargar la base de los componentes Smart

Todos los componentes Smart de una página comparten una base que proporciona la clase base, las plantillas y el idioma de la página. Normalmente la carga el primer elemento Smart. Si un script la necesita antes, por ejemplo para definir un componente propio, llama a `SF.loadSmartBase()`. La promesa `SF.smartBaseReady` se resuelve cuando la base está disponible, independientemente de cómo se haya cargado.

## Uso

```js
const smart = await SF.loadSmartBase();   // el mismo objeto que SF.smart
const same = await SF.smartBaseReady;     // la base, independientemente de cómo se haya cargado
```

| Miembro | Función |
|:---|:---|
| `SF.loadSmartBase()` | Carga la base si hace falta y se resuelve con `SF.smart`. Las siguientes llamadas reutilizan la base cargada. |
| `SF.smartBaseReady` | Promesa que se resuelve con `SF.smart` cuando un elemento Smart o `SF.loadSmartBase()` carga la base. Por sí sola no inicia la carga. |

## Disponibilidad

Ambos miembros están disponibles después de `sf-loader-init`. La base solo está disponible una vez cargada. Espera a Loader con [`await SF.ready`](/es/guide/functions/loading/ready/).

## Ejemplo

El botón carga la base y muestra sus miembros. Ambas promesas se resuelven con el mismo objeto `SF.smart`.

:::example {id="guide/functions/smart-base" label="Cargar la base de los componentes Smart" preview=sandbox log_console=true}
:::

## Casos especiales

- En una página sin elementos Smart, `SF.smartBaseReady` queda pendiente hasta que se llama a `SF.loadSmartBase()`.
- Si la carga falla, `SF.loadSmartBase()` se resuelve con `null` y se registra la advertencia `smart base load failed` en la consola. Comprueba el resultado antes de usar `extends`.
- Cuando se carga la base, `window` recibe `sf-smart-base-ready` una sola vez por página. Usa la promesa si tu script puede ejecutarse después de ese evento.

## Véase también

- [Crear un componente Smart](/es/guide/functions/loading/smart/) describe los miembros de `SF.smart` y cómo utilizarlos para escribir un componente.
- [Carga y entorno compartido](/es/guide/smart-components/runtime/) explica cómo comparten la base los componentes de la página.
