---
title: "Esperar a que se defina un elemento"
description: "Usa SF.whenDefined para esperar a que se definan los elementos Smart de la página antes de acceder a sus propiedades y métodos."
---

# Esperar a que se defina un elemento

Un elemento Smart del marcado se puede usar cuando Loader ha cargado su código y se ha definido la etiqueta. `SF.whenDefined` espera hasta que estén disponibles las propiedades y los métodos del elemento. Acepta nombres cortos de SIMAI Framework y nombres completos de elementos de paquetes. Puede esperar varias etiquetas a la vez.

## Uso

```js
const [tag] = await SF.whenDefined('input-date');          // ['sf-input-date']
const tags = await SF.whenDefined(['button', 'dropdown']); // ['sf-button', 'sf-dropdown']
```

| Argumento | Valores admitidos |
|:---|:---|
| Etiquetas | Una cadena, un array de cadenas o varios argumentos de cadena. Un nombre corto como `input-date` corresponde a `sf-input-date`. Un nombre completo de elemento de paquete como `shop-catalog` se usa tal cual si una regla del paquete lo declara. |

La promesa se resuelve con un array de nombres completos en el orden de los argumentos, incluso para una sola etiqueta. Sin argumentos, se resuelve de inmediato con un array vacío.

## Disponibilidad

Está disponible junto con `SF.Loader` después de `sf-loader-init`. Espera a Loader con [`await SF.ready`](/es/guide/functions/loading/ready/).

## Ejemplo

El marcado ya contiene una tarjeta de métrica. Cuando Loader la carga, la promesa se resuelve y el ejemplo lee el valor del elemento. El segundo botón espera una etiqueta ausente. Al cabo de tres segundos, el registro indica que la promesa sigue pendiente.

:::example {id="guide/functions/when-defined" label="Esperar a que se defina un elemento" preview=sandbox log_console=true}
:::

## Casos especiales

- `SF.whenDefined` no inicia la carga. Si la etiqueta no está en el marcado y nada la carga, la promesa queda pendiente indefinidamente. En ese caso usa [`SF.Loader.ensure()`](/es/guide/functions/loading/loader/) o [`SF.createAsync()`](/es/guide/functions/loading/create/).
- Un elemento definido puede no haberse renderizado aún. Antes de leer sus dimensiones o su contenido, espera también con `await element.whenRendered()`. Consulta [Esperar a que el componente esté listo](/es/guide/smart-components/page/#esperar-a-que-el-componente-esté-listo).
- Si aún no han llegado las reglas de una etiqueta de paquete, la función espera ambos nombres, por ejemplo `shop-catalog` y `sf-shop-catalog`. La primera definición resuelve la promesa.
- Para una etiqueta propia sin regla de paquete, usa `customElements.whenDefined('project-greeting')`. Sin una regla, `SF.whenDefined` interpreta el nombre como una etiqueta de SIMAI Framework.

## Véase también

- [Eventos de Loader](/es/guide/connection/loader/#eventos-de-loader) explica cuándo está disponible cada miembro de la API.
- [Usar componentes Smart en una página](/es/guide/smart-components/page/) describe sus propiedades, métodos y eventos.
