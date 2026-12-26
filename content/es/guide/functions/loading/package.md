---
title: "API de un conjunto de componentes"
description: "Accede con SF.package a las funciones que exportan los conjuntos de componentes pro, view, chat, mail, editor, effects y chart."
---

# API de un conjunto de componentes

Los conjuntos de componentes (pro, view, chat, mail, editor, effects y chart) se añaden a la página por separado de SIMAI Framework. Cada uno puede exportar funciones para los scripts de la página. `SF.package('<conjunto>')` devuelve una promesa que se resuelve con el objeto registrado por el conjunto. Consulta sus funciones y parámetros en la documentación de cada conjunto.

## Uso

```js
const effects = await SF.package('effects');
```

| Parámetro | Función |
|:---|:---|
| `name` | Nombre del conjunto tal como se declara en el atributo `data-sf-sets` del script del núcleo o en `SF_BOOT_CONFIG.packages`. |

La promesa se resuelve con el objeto de funciones que el código del conjunto entrega a `SF.RuleLoader.registerPackage(name, {exports})`. Si aún no se ha cargado ese código, Loader carga el elemento de API del conjunto.

## Disponibilidad

El núcleo expone `SF.package` en cuanto se ejecuta `core.js`. Si la llamada se hace antes de iniciarse Loader, espera a que se inicie.

## Ejemplo

El primer botón solicita el conjunto `pro`, declarado en esta página. El segundo solicita `chart`, que no está declarado. El registro muestra las funciones que exporta el primero y el error que produce el segundo.

:::example {id="guide/functions/package" label="API de un conjunto de componentes" preview=sandbox log_console=true}
:::

Declara el conjunto en el script del núcleo:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="effects"></script>
```

## Casos especiales

- Si la página no declara el conjunto, la promesa se rechaza con un error que indica qué declaración añadir: `data-sf-sets="<conjunto>"` en el script del núcleo o `SF_BOOT_CONFIG.packages.<conjunto> = true`.
- Si el conjunto está declarado pero no proporciona sus funciones en diez segundos, la promesa se rechaza con el error `gave no exports within 10000 ms`.

## Véase también

- [Conectar un conjunto de componentes](/es/sets/connect/) explica las declaraciones, las versiones y las direcciones de los conjuntos.
- [Conjuntos de componentes](/es/sets/) enumera los conjuntos disponibles y su documentación.
