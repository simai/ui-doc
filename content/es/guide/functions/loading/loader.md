---
title: "Carga bajo demanda"
description: "Usa SF.Loader para cargar un elemento ausente del marcado, esperar a un componente basado en clases u observar una zona donde se insertan componentes."
---

# Carga bajo demanda

Loader detecta los componentes del marcado y carga su código. Usa `SF.Loader` para precargar un elemento que insertarás más tarde, por ejemplo un menú o el editor de un cuadro de diálogo, y saber qué etiquetas se han cargado. También permite obtener un componente basado en clases una vez registrado y observar una zona donde un elemento inserta contenido.

## Uso

```js
const {ready, missing} = await SF.Loader.ensure(['input-date', 'sf-dropdown'], {timeout: 3000});
SF.Loader.ready('Inputs', (Inputs) => { /* clase u objeto del componente */ });
SF.Loader.ensurePlugin('toast');
const stop = SF.Loader.watch(panel);
SF.Loader.preloadIcons([{icon: 'mail'}]);
```

| Miembro | Función |
|:---|:---|
| `ensure(tags, {timeout})` | Carga los elementos indicados en una cadena o un array. Un nombre corto como `input-date` corresponde a `sf-input-date`. La promesa se resuelve con `{ready, missing}`, que separa las etiquetas definidas de las que faltan. El plazo predeterminado es de 3000 milisegundos. Usa `Infinity` para esperar sin límite. La promesa nunca se rechaza. Las etiquetas ya definidas no requieren otra carga. |
| `ready(name, callback)` | Llama a `callback` con la clase o el objeto del componente basado en clases cuando este se registra, o de inmediato si ya está registrado. Usa el nombre del registro (`Inputs`, `Toast`), que puede diferir del nombre del objeto (`SF.Input`). La llamada no inicia ninguna carga. |
| `ensurePlugin(name)` | Carga por nombre la regla de un componente o una utilidad como si su clase apareciera en el marcado. Devuelve `false` si la regla no existe. |
| `watch(root)` | Indica a Loader que examine una zona donde un elemento inserta contenido, como un panel o un diálogo al final de `body`. También carga los componentes que se añadan allí más tarde. Devuelve una función que permite dejar de observar la zona. |
| `unwatch(root)` | Deja de observar una zona registrada con `watch`. |
| `preloadIcons(entries)` | Añade iconos a la primera solicitud de la fuente de iconos cuando el componente solo conoce sus nombres en tiempo de ejecución. Consulta [Iconos](/es/components/content/icons/#javascript). |
| `theme`, `themePreference`, `setTheme`, `changeTheme` | Permiten consultar y cambiar el [tema de la página](/es/guide/functions/actions/theme/). |
| `clearCache()` | Borra las listas de reglas guardadas en el navegador. Loader las reconstruye la próxima vez que se carga la página. |
| `smartPath`, `minified` | Dirección del directorio de componentes Smart de la distribución e indicador de uso de archivos minimizados. |

Los componentes y Loader usan `registerComponent` y `ensureSmartElementLoaded` internamente. El script de la página no necesita llamarlos.

## Disponibilidad

`SF.Loader` está disponible cuando Loader se inicia y emite `sf-loader-init`. Espera a que esté listo con [`await SF.ready`](/es/guide/functions/loading/ready/).

## Ejemplo

El botón solicita un campo de cantidad que no está en el marcado y otra etiqueta que no existe. El registro muestra cuál se ha definido. El campo de cantidad aparece debajo del botón.

:::example {id="guide/functions/loader" label="Carga bajo demanda" preview=sandbox log_console=true}
:::

## Casos especiales

- `ensure` incluye en `missing` las etiquetas sin regla y las que no se han cargado a tiempo. Muestra los componentes disponibles y ofrece una alternativa para el resto.
- Loader carga automáticamente los elementos que ya están en el marcado. Consulta [Esperar a que se defina un elemento](/es/guide/functions/loading/when-defined/) para usar sus propiedades y métodos.
- Un elemento insertado más tarde dentro de otro componente puede quedar sin definir si no llamas a `watch`. Loader examina la página, pero no inspecciona automáticamente todo el contenido que genera cada componente.

## Véase también

- [Cómo funciona Loader](/es/guide/connection/loader/) explica las reglas de carga, las dependencias y la caché.
- [Crear un elemento](/es/guide/functions/loading/create/) explica cómo crear un elemento y esperar a que esté listo.
