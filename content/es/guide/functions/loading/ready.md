---
title: "Esperar a que Loader esté listo"
description: "Usa SF.ready para esperar a que se inicie Loader o ejecutar una función cuando Loader y el documento estén listos."
---

# Esperar a que Loader esté listo

`SF.ready` indica al script de la página que Loader se ha iniciado y que sus funciones están disponibles, entre ellas `SF.Loader`, `SF.create`, `SF.whenDefined` y `SF.loadSmartBase`. Puedes esperar a que se resuelva como una promesa o pasarle una función. Las dos formas funcionan tanto si el script se ejecuta antes de que se inicie Loader como si se ejecuta después.

## Uso

```js
const SF = await window.SF.ready;      // window.SF con Loader en marcha
window.SF.ready((SF) => { /* … */ });  // ejecuta la función cuando todo esté listo
```

| Forma | Función |
|:---|:---|
| `await SF.ready`, `SF.ready.then(fn)` | Se resuelve con `window.SF` cuando Loader emite `sf-loader-init`. La promesa nunca se rechaza. |
| `SF.ready(fn)` | Llama una sola vez a `fn(window.SF)` cuando Loader se ha iniciado y el navegador ha analizado el documento. Si ambas condiciones ya se cumplen, la función se ejecuta de forma síncrona. |
| `window.SF_ON_READY.push(fn)` | Pone en cola una función desde un script que se ejecuta antes de `core.js`. Se ejecuta en el mismo momento que una función pasada a `SF.ready`. |

## Disponibilidad

El núcleo expone `SF.ready` en `window.SF` en cuanto se ejecuta `core.js`, antes del siguiente script de la página. Hay una sola instancia por página. Si se vuelve a cargar `core.js` o se carga el archivo compilado de un componente, se conserva la misma instancia.

## Ejemplo

El ejemplo comprueba si Loader está listo al cargarse y de nuevo cuando pulsas el botón. La segunda consulta se resuelve de inmediato porque Loader ya se ha iniciado.

:::example {id="guide/functions/ready" label="Esperar a que Loader esté listo" preview=sandbox log_console=true}
:::

Un script situado antes de `core.js` puede poner su función en cola:

```html
<script>
  (window.SF_ON_READY = window.SF_ON_READY || []).push((SF) => SF.loadSmartBase());
</script>
<script src=".../distr/core/js/core.js"></script>
```

## Casos especiales

- Si registras un listener después de que se haya emitido `sf-loader-init`, no recibirá el evento. Usa `SF.ready` para que el orden de inicio sea indiferente.
- `SF.ready` no espera a los componentes ni a su base. Consulta [Esperar a que se defina un elemento](/es/guide/functions/loading/when-defined/) para un componente o utiliza [`SF.loadSmartBase()`](/es/guide/functions/loading/smart-base/) para la base.

## Véase también

- [Eventos de Loader](/es/guide/connection/loader/#eventos-de-loader) enumera los eventos y el orden en que están disponibles los miembros de la API.
- [Carga bajo demanda](/es/guide/functions/loading/loader/) describe la API de `SF.Loader`.
