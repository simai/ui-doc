---
title: "Tipos de valor de las rutas"
description: "Tipos de valor que admiten las rutas de `layout.scope`, con la forma de cada valor, los límites y las reglas de rechazo."
---

# Tipos de valor de las rutas

El valor que viaja por una ruta de `layout.scope` desde la salida de un componente hasta la entrada de otro debe pertenecer a una lista cerrada de tipos. Cada tipo dispone de un esquema y una comprobación. La comprobación devuelve una copia inmutable o lanza `TypeError`. No se convierten valores entre tipos. Una ruta solo es válida si coinciden los tipos de entrada y salida; en caso contrario se obtiene `route_type_mismatch`.

## Nombre del tipo

El nombre del tipo no incluye la versión: `record-ids`, `record-removed`, `collection-changed`. La etiqueta con versión (`record-ids.v1`) identifica el mismo tipo y se admite hasta el 2026-12-01 en los manifiestos de puertos, los descriptores de fragmentos, las rutas, `static sfPorts` y los efectos de las respuestas de los puertos. La fecha de retirada figura en la entrada `value-types-without-version` del [registro de cambios](/es/guide/connection/change-lifecycle/#registro-de-cambios). Las rutas comparan el nombre sin versión, por lo que una salida `record-ids` puede alimentar una entrada `record-ids.v1` y viceversa. El paquete Composition Routing 1.1.0 define estas reglas.

El manifiesto de `sf-table` y las salidas de `<sf-page-host>` integrados en el Framework utilizan las etiquetas anteriores. Sus rutas aceptan ambas formas. Las claves de `SF.Composition.VALUE_TYPES` también usan las etiquetas anteriores.

## Reglas generales

- El código, el esquema del manifiesto de puertos (`distr/core/contracts/composition-port-manifest.v1.schema.json`) y la versión 1.2.0 del esquema del descriptor de fragmentos (`distr/core/contracts/interface-fragment.v1.schema.json`) comparten la lista. Ambos esquemas aceptan las dos formas del nombre. En el navegador, `SF.Composition.VALUE_TYPES` contiene `summary`, `schema` y `check(value)` para cada tipo.
- El valor en JSON puede ocupar como máximo 64 KiB. Si supera el límite se rechaza entero.
- Los objetos admiten solo las claves enumeradas en el tipo. Se rechazan tanto las claves adicionales como la ausencia de una clave obligatoria.
- Un identificador de registro es una cadena no vacía de hasta 256 caracteres sin caracteres de control, o un entero dentro del rango seguro de JavaScript. Una revisión sigue las mismas reglas, con un límite de 128 caracteres para las cadenas.
- El nombre de una colección es una cadena no vacía de hasta 128 caracteres sin caracteres de control.
- Una etiqueta corta (`reason` o la `key` de un contador) empieza por una letra latina minúscula. Puede ir seguida de hasta 127 letras minúsculas, dígitos, puntos, guiones bajos, dos puntos o guiones; por ejemplo, `created` y `requests.new`.

## Valores dentro de un componente compuesto

Estos tipos conectan las partes de un mismo flujo, por ejemplo, para usar las filas seleccionadas de una tabla como contexto de otra.

| Tipo | Valor | Motivos de rechazo |
|:---|:---|:---|
| `record-ids` | Lista ordenada de hasta 1000 identificadores únicos. Una lista vacía significa «sin selección» | Valor que no es un array, más de 1000 elementos, identificadores inválidos o repetidos |
| `record-id` | Un identificador de registro o `null` para «ninguno» | Identificador inválido |
| `text` | Texto simple de hasta 2000 caracteres. No representa marcado ni un lenguaje de consulta | Valor que no es una cadena o más de 2000 caracteres |
| `boolean` | Solo `true` o `false` | Cualquier otro valor, incluidos `0`, `1` y `"true"` |

## Valores de la página

Estos tipos se intercambian entre los [fragmentos de interfaz](/es/guide/layouts/building/interface-fragments/) de una página. Describen **qué ha cambiado y dónde**, sin transferir los datos. Por ejemplo, al recibir `record-changed`, el fragmento vuelve a leer el registro mediante su propio puerto del anfitrión y con sus propios permisos.

| Tipo | Forma del valor | Significado |
|:---|:---|:---|
| `record-changed` | `{collection, id, revision, fields?}` | Ha cambiado un registro de la colección y ahora tiene la revisión `revision`. `fields` es una lista opcional de hasta 256 claves de campos modificados sin duplicados |
| `record-removed` | `{collection, id}` | Se ha eliminado un registro de la colección |
| `collection-changed` | `{collection, reason}` | Se ha producido un cambio que requiere volver a leer la lista. `reason` es una etiqueta, por ejemplo `created`, `imported`, `reordered` o `settings` |
| `files-moved` | `{ids, from, to}` | Se han movido archivos. `ids` contiene entre 1 y 1000 identificadores únicos. `from` y `to` identifican las carpetas y `null` representa la raíz |
| `counter` | `{key, value}` | Ha cambiado un contador. `key` es una etiqueta como `notifications` o `requests.new` y `value` un entero no negativo |
| `navigation` | `{url, region}` | Navegar a una dirección del mismo sitio dentro de una región con nombre. `url` es la ruta y `region` el nombre de la región |
| `preference-changed` | `{key}` | El usuario ha modificado una preferencia de presentación. `key` es la clave en `SF.Preferences` (`sf-table/<clave>`, `sf-table/*`, `sf-admin-menu/main`). El valor de la preferencia no se transmite |

Reglas de rechazo:

- `record-changed` se rechaza si falta `revision`, hay una clave adicional como `values`, la colección está vacía o `fields` contiene duplicados.
- `record-removed` se rechaza si falta `id` o si `id: null`.
- `collection-changed` se rechaza si falta `reason` o si su valor no es una etiqueta válida, como en `Created!`.
- `files-moved` se rechaza cuando `ids` está vacío, contiene duplicados o alguna carpeta no es un identificador ni `null`.
- `counter` se rechaza si `value` es negativo o fraccionario, o si `key` contiene mayúsculas.
- `navigation` solo acepta rutas que empiecen por una única barra y tengan hasta 2048 caracteres. Se rechazan las direcciones de otro sitio (`https://…`), las referencias sin esquema (`//…`) y `javascript:`. El nombre de la región empieza por una letra latina minúscula, seguida de hasta 31 letras minúsculas, dígitos o guiones.
- `preference-changed` se rechaza si la clave está vacía, contiene espacios o se añade una clave `value`. La clave tiene un máximo de 256 caracteres.

## Validar un valor

`SF.Composition.checkPortValue(type, value)` realiza la misma comprobación que `sf-composition-scope` antes de entregar un valor. Devuelve una copia inmutable o lanza `TypeError`. La misma función se puede importar de `distr/core/js/composition/index.mjs` en el servidor.

```js
const moved = SF.Composition.checkPortValue('files-moved', {
  ids: [41, 42],
  from: null,
  to: 'f-2'
});
Object.isFrozen(moved); // true

try {
  SF.Composition.checkPortValue('navigation', {url: '//other.example/', region: 'content'});
} catch (error) {
  error instanceof TypeError; // true: dirección de otro sitio
}
```

Un componente emite `sf-port-output` con `detail: {port, value}` para enviar un valor y lo recibe mediante `sfPortInput(port, value, meta)`. Cada elemento declara sus puertos y tipos en `static sfPorts = {outputs, inputs}`. `sf-composition-scope` valida el valor con el tipo de salida. Si es inválido, no se entrega y la ruta entra en estado de error.

## Véase también

- [Roles y conexiones](/es/guide/smart-components/assemblies/): rutas de `layout.scope`.
- [Fragmentos de interfaz](/es/guide/layouts/building/interface-fragments/): descriptor del fragmento, salidas y entradas.
- [Fragmentos de interfaz (`simai.interface-fragment`)](/es/guide/standards/map/): requisitos del estándar.
- [Diagnósticos](/es/guide/layouts/reference/diagnostics/): códigos de error de validación del documento.
