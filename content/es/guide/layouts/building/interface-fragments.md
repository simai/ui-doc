---
title: "Fragmentos de interfaz"
description: "Un fragmento es un componente inteligente compuesto que ocupa una región con nombre. Su descriptor declara las regiones, el puerto, las salidas y entradas, el acceso, las claves de URL y el presupuesto."
---

# Fragmentos de interfaz

Una interfaz de trabajo puede construirse con **fragmentos**, por ejemplo una lista de archivos, un árbol de carpetas, un contador de avisos o una ficha. Un fragmento es un componente inteligente compuesto que ocupa una región con nombre como `content`. Tiene un único puerto del anfitrión para comunicarse con la aplicación y puertos de composición publicados para comunicarse con sus vecinos. Se distingue de una página, de una plantilla y de una inclusión del servidor con comportamiento propio. También se distingue de un fragmento de Recipe, que es una parte reutilizable del plan de construcción (consulta el [glosario de Recipe](/es/guide/layouts/building/recipe-templates-and-variants/#glosario-de-recipe)). El estándar [`simai.interface-fragment`](/es/guide/standards/map/) 1.0.2 define sus reglas.

## Cómo se conectan los fragmentos

Cada fragmento funciona sin conocer a los demás:

- No invoca métodos de otro fragmento, no accede a su puerto del anfitrión ni lo busca en el DOM.
- Comunica lo que sucede mediante salidas publicadas y recibe información a través de entradas declaradas.
- La página forma un único `layout.scope` con los fragmentos como extremos. La propia página declara las rutas entre sus puertos.
- Cada ruta debe unir dos extremos existentes con tipos de valor compatibles e iguales (consulta [Tipos de valor de las rutas](/es/guide/layouts/reference/value-types/)).

Los valores entre fragmentos indican qué ha cambiado y dónde, sin transportar los datos. Una lista de archivos emite `files-moved` con los identificadores y carpetas. El árbol de carpetas lo recibe y vuelve a leer las carpetas afectadas con su puerto y sus propios permisos. Los efectos de las respuestas de la aplicación siguen el mismo recorrido a través del [anfitrión de la página](#anfitrión-de-la-página).

```json
{
  "id": "files-page",
  "type": "layout.scope",
  "props": {"routes": [
    {"id": "moved-to-tree",
     "from": {"endpoint": "files", "port": "moved"},
     "to": {"endpoint": "folders", "port": "moved"}}
  ]}
}
```

## Anfitrión de la página

Una respuesta del puerto puede declarar **efectos** (`effects`): cambios adicionales en la página tras ejecutar una intención. Por ejemplo, mover archivos puede modificar la lista, el árbol de carpetas y el contador. El elemento `<sf-page-host>` publica esos efectos. Es un extremo de `layout.scope` sin entradas y con una salida por tipo de valor de página. Cada salida toma el nombre del tipo sin versión: `record-changed`, `record-removed`, `collection-changed`, `files-moved`, `counter`, `navigation` o `preference-changed`. El anfitrión no llama directamente a los fragmentos. Los efectos se entregan a través de las rutas de la página.

```html
<sf-composition-scope data-sf-routes='[{"id": "files-refresh",
    "from": {"endpoint": "host", "port": "collection-changed", "value": "collection-changed.v1"},
    "to": {"endpoint": "files", "port": "changed", "value": "collection-changed"}}]'>
  <sf-page-host data-sf-endpoint="host"></sf-page-host>
  <sf-fragment data-sf-fragment="shop.file-list">
    <shop-file-list data-sf-endpoint="files"></shop-file-list>
  </sf-fragment>
</sf-composition-scope>
```

El servidor suele generar el marcado de la región a partir del documento de composición. Aquí se muestra ya generado. `<sf-page-host>` está oculto y no tiene entradas. Cada extremo de una ruta presenta el tipo tal como lo declara el puerto. Las salidas del anfitrión utilizan las etiquetas anteriores (`collection-changed.v1`) y la lista de archivos utiliza el nombre sin versión. Ambos identifican el mismo tipo y la ruta es válida (consulta [Nombre del tipo](/es/guide/layouts/reference/value-types/#nombre-del-tipo)).

Los efectos forman una lista de `{type, value}`. `type` es el nombre del tipo sin versión (`record-changed`). La etiqueta anterior (`record-changed.v1`) se admite hasta el 2026-12-01 y se dirige a la misma salida. `SF.Composition.publishEffects(effects, {origin})` localiza el anfitrión en el `sf-composition-scope` que contiene `origin`, normalmente el fragmento que recibió la respuesta. Si se omite `origin` o se encuentra fuera de un ámbito, se busca el único anfitrión de la página.

```js
const answer = await host.raise('files.move', payload, {signal});
const {published, refused} = SF.Composition.publishEffects(answer.effects ?? [], {origin: fileList});
```

Cada efecto se comprueba por separado. Se rechazan los valores inválidos y los tipos que el anfitrión no publica. Los demás se entregan. La función devuelve `{published, refused}`. `published` enumera los tipos publicados. `refused` contiene entradas `{type, reason}` con `type_not_published`, `value_invalid` (incluye `message`) o `no_page_host` si no hay un único anfitrión. Para los rechazos, el anfitrión emite `sf-page-host-refused` con `detail: {refused}`. También se puede llamar a `publish(effects)` en el propio `<sf-page-host>`.

## Descriptor del fragmento

Cada fragmento publica un **descriptor** JSON con la etiqueta `"schema": "simai.interface-fragment.v1"`. Debe declarar todo lo que necesita y todo lo que intercambia.

```json
{
  "schema": "simai.interface-fragment.v1",
  "id": "shop.order-list",
  "element": "shop-order-list",
  "regions": ["content"],
  "port": {"standard": "simai.composite-host-port", "version": "1.0.4"},
  "outputs": {
    "changed": {"value": "record-changed", "summary": "El pedido ha cambiado en la lista."}
  },
  "inputs": {
    "removed": {"value": "record-removed", "summary": "Retirar el pedido de la lista."}
  },
  "operation": "orders.read",
  "url_state": ["status", "page"],
  "budget": {"kb": 40, "first_answer_ms": 300}
}
```

| Campo | Significado | Regla |
|:---|:---|:---|
| `schema` | Etiqueta de formato | `simai.interface-fragment.v1` o `simai.interface-fragment` con `"schema_version": 1` |
| `id` | Nombre del fragmento | Al menos dos partes separadas por puntos, formadas por letras latinas minúsculas, dígitos y guiones. Ejemplo: `shop.order-list` |
| `element` | Etiqueta del elemento | Nombre de elemento personalizado con guion, como `shop-order-list` |
| `regions` | Regiones de página que pueden contener el fragmento | Entre uno y ocho nombres únicos. Una letra minúscula seguida de hasta 31 letras minúsculas, dígitos o guiones |
| `port` | Estándar y versión del puerto del anfitrión | `{standard, version}`, con la versión completa, por ejemplo `1.0.4` |
| `outputs` | Salidas | Hasta 16 puertos. En cada uno, `value` identifica un tipo de la lista por su nombre (`record-changed`) o por la etiqueta anterior (`record-changed.v1`) hasta el 2026-12-01. `summary` es una descripción de hasta 1000 caracteres |
| `inputs` | Entradas | Las mismas reglas que `outputs` |
| `operation` | Permiso de operación requerido para mostrar el fragmento | Una letra minúscula seguida de hasta 127 letras minúsculas, dígitos, puntos, guiones bajos, dos puntos o guiones |
| `url_state` | Claves de URL del fragmento | Hasta 16 claves únicas. Una letra minúscula seguida de hasta 63 letras minúsculas, dígitos, guiones bajos o guiones |
| `budget` | Presupuesto | `kb`: de 0 a 2048 kilobytes adicionales a la base compartida. `first_answer_ms`: de 0 a 10000 milisegundos hasta la primera respuesta |

Todos los campos son obligatorios. Se rechazan los que no figuran en la tabla. En los puertos solo se admiten `value` y `summary`.

## Validar el descriptor

`SF.Composition.checkFragmentDescriptor(descriptor)` devuelve la lista de problemas. Si está vacía, el descriptor es válido. La función no corrige ni convierte los valores. El módulo `distr/core/js/composition/index.mjs` ofrece la misma llamada para compartir las reglas entre las comprobaciones del paquete, las pruebas y la página. La etiqueta de formato está en `SF.Composition.FRAGMENT_DESCRIPTOR_SCHEMA`. El esquema 1.2.0 se distribuye en `ui` (`distr/core/contracts/interface-fragment.v1.schema.json`).

```js
SF.Composition.checkFragmentDescriptor(descriptor); // []

SF.Composition.checkFragmentDescriptor({
  ...descriptor,
  regions: [],
  inputs: {removed: {value: 'files.v9', summary: 'Retirar el pedido.'}},
  script: 'init.js'
});
// [
//   'script: undeclared',
//   'regions: one to eight region names',
//   'inputs.removed: unknown value type files.v9'
// ]
```

El paquete comprueba cada descriptor antes de publicarse. Solo se incorporan a la página fragmentos con descriptores válidos.

## Límite del fragmento

Envuelve cada fragmento en `<sf-fragment>`, un **límite** que impide que un fallo en un fragmento interrumpa los demás:

```html
<sf-fragment data-sf-fragment="shop.order-list" load-timeout="10000">
  <shop-order-list data-sf-endpoint="orders"></shop-order-list>
</sf-fragment>
```

El límite sustituye el fragmento en su sitio por un estado de error (`<sf-empty-state kind="error">` con un botón «Reintentar») cuando:

- Un componente inteligente falla al renderizarse. Lo comunica mediante `sf-component-error` con `detail: {phase, message, element}` y el atributo `data-sf-error`. El error también se registra en la consola.
- El elemento del fragmento, el primer elemento personalizado dentro del límite, sigue sin definirse al cabo de `load-timeout` milisegundos (por defecto, 10000).

Se desconectan el fragmento que ha fallado, sus rutas y sus escuchas. Los demás fragmentos y rutas siguen funcionando. El límite recibe `data-sf-fragment-state="error"` y emite `sf-fragment-error` con `detail: {fragment, phase, message}`. `fragment` es el valor de `data-sf-fragment` y `phase` es `render` o `load`. «Reintentar» restaura el marcado original y reinicia el fragmento. Se emite `sf-fragment-retry` con `detail: {fragment}`. El título del error utiliza el idioma de la página.

## Estados, acceso y dirección

- **Cinco estados.** Como otros componentes inteligentes, el fragmento presenta los estados cargando, con datos, vacío, sin acceso y error. Mientras carga muestra un [esqueleto](/es/guide/smart-components/first-paint/) en su región.
- **Aislamiento de fallos.** Un fallo de carga o renderizado reemplaza solo ese fragmento por un estado de error con opción de reintento (consulta [Límite del fragmento](#límite-del-fragmento)).
- **Acceso antes de colocar.** Si el usuario carece del permiso `operation`, omite el fragmento o muéstralo sin acceso. Evita ofrecer controles que el anfitrión vaya a rechazar.
- **Estado en la URL.** La carpeta, el filtro, la selección y los demás estados que se comparten o recuperan se guardan en la dirección bajo claves de `url_state`. Dos fragmentos de una página no pueden ser propietarios de la misma clave.
- **Salida de la página.** Al [reemplazar una región](/es/guide/layouts/building/region-navigation/), los fragmentos que salen se desconectan y liberan sus rutas, escuchas y temporizadores.

## Presupuesto y versiones

Las comprobaciones del paquete miden el presupuesto declarado. Si el fragmento lo supera, no supera las pruebas. La región carga los recursos de sus fragmentos y no vuelve a solicitar recursos que ya están en la página.

El descriptor sigue las versiones del puerto. Una versión menor solo puede añadir salidas, entradas o claves de URL opcionales. Eliminar, renombrar o modificar el tipo de un valor requiere una nueva versión mayor.

## Véase también

- [Componentes compuestos en el diseño](/es/guide/layouts/building/composite-smart-component/): el componente compuesto como tipo de diseño.
- [Tipos de valor de las rutas](/es/guide/layouts/reference/value-types/): lista de tipos y motivos de rechazo.
- [Navegación por regiones de la página](/es/guide/layouts/building/region-navigation/): reemplazar el contenido sin recargar toda la página.
- [Datos del servidor](/es/guide/smart-components/data/): el puerto del anfitrión del fragmento.
- [Fragmentos de interfaz (`simai.interface-fragment`)](/es/guide/standards/map/): requisitos del estándar.
