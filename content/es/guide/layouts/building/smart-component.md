---
title: "Componentes inteligentes en el diseño"
description: "Los componentes inteligentes se incorporan al diseño como tipos de nodo mediante un contrato declarativo."
---

# Componentes inteligentes en el diseño

Este capítulo explica cómo se incorpora un componente inteligente como nodo del diseño y qué HTML se genera al renderizarlo.

## Componentes inteligentes y compuestos en el diseño

Los componentes inteligentes se incorporan al diseño como tipos de nodo mediante un contrato declarativo. Aquí se describe la integración. Para el comportamiento, los eventos, los estados y los puertos del anfitrión, consulta [Composiciones de componentes](/es/guide/smart-components/assemblies/) y [Datos del servidor](/es/guide/smart-components/data/).

Que un componente aparezca en la referencia no basta para insertarlo en un slot. Debe publicar un contrato declarativo verificado.

## Contrato declarativo

Para poder insertarse en un diseño, un componente inteligente debe **publicar un contrato declarativo**. La sección `composition.declarative` de su manifiesto identifica el tipo, los ajustes permitidos, los slots, el renderizador y los recursos. El Framework genera a partir de ella el manifiesto del tipo de composición con `compositionTypeFromSmartManifest`.

Son obligatorios `standard`, `type`, `mode`, `profiles`, `props`, `slots`, `renderer` y `assets`. Son opcionales `presentation`, `data`, `events`, `persistence` y `host_port`, que conecta el componente con la aplicación (consulta [Puertos y paquetes de pruebas](/es/guide/standards/ports/)).

Reglas del contrato:

- `props` solo admite los ajustes de `composition.declarative.props`. Cada uno debe aparecer también en `inputs` del manifiesto del componente. Cualquier otro ajuste se rechaza con `schema_additional_property`, aunque el componente lo admita en su marcado.
- El valor de un ajuste debe tener el mismo tipo que el atributo del manifiesto. Una cadena se escribe como cadena (`"size": "1"`; el número `1` produce `schema_enum`). Un booleano se escribe como `true` o `false`.
- Los datos procedentes de la aplicación, como filas y columnas de una tabla, se describen mediante los contratos de datos del componente, fuera de los atributos.
- Los eventos se enumeran expresamente a partir de `events` del manifiesto.

En la distribución del Framework, el botón (`smart.button`) publica un contrato declarativo. Los componentes de los paquetes de producto publican los suyos en sus manifiestos. Por ejemplo, la tabla del paquete `pro` declara el tipo `smart.data-view` con datos `columns` y `rows`. Para consultar la lista actual, lee `composition.declarative` en los manifiestos (`distr/smart/<carpeta>/smart.manifest.json` de la distribución `ui` o `src/smart/<carpeta>/smart.manifest.json` del paquete).

El nodo `smart.button` acepta estos ajustes en el documento: `template`, `size`, `height`, `appearance`, `scheme`, `status`, `text-position`, `text`, `segment`, `icon`, `icon-start`, `icon-end`, `icon-position`, `spacing`, `radius`, `loading`, `disabled`, `native-type`, `form`, `name`, `value`, `href`, `target`, `rel`, `shortcut`, `shortcut-listen`, `expanded`, `pressed`, `text-pressed`, `theme-cycle` y `aria-label`. Admiten los mismos valores que los atributos de los [botones](/es/smart/actions/buttons/). Usa `appearance` para el aspecto. El nombre anterior `type` no se admite en el documento de diseño.

## Del nodo inteligente al HTML

Este ejemplo muestra el nodo de un botón:

```json
{
  "id": "contact",
  "type": "smart.button",
  "props": {"text": "Contactar", "native-type": "button"}
}
```

El tipo utiliza un renderizador `custom-element`: el nodo se convierte en `<sf-button native-type="button" text="Contactar">` y sus ajustes se convierten en atributos con valores escapados. `render()` incluye `smart/button` en la lista de recursos y añade a `hydration` una entrada para identificar el nodo que debe activarse en el navegador. Loader lo activa como a cualquier otro componente inteligente.

`smart.button` debe añadirse al registro, ya que no pertenece a los tipos integrados. Utiliza `extendRegistry` para reunir los tipos integrados y el tipo de botón. La distribución contiene el manifiesto del botón junto a su código:

```js
const buttonManifest = await fetch(window.sfPath + 'smart/button/smart.manifest.json')
  .then((response) => response.json());
const registry = SF.Composition.extendRegistry([
  SF.Composition.compositionTypeFromSmartManifest(buttonManifest),
]);
const result = await SF.Composition.render(doc, { registry });
```

En este ejemplo, `doc` es una sección con un título y dos columnas. La primera contiene un párrafo y la segunda el botón del ejemplo anterior.

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "locale": "es",
  "root": {"id": "page", "type": "layout.page", "slots": {"default": [
    {"id": "intro", "type": "layout.section", "slots": {"default": [
      {"id": "title", "type": "content.heading",
       "data": {"level": 1, "content": [{"type": "text", "value": "Acerca de la empresa"}]}},
      {"id": "grid", "type": "layout.columns", "props": {"columns": 2}, "slots": {"columns": [
        {"id": "col-left", "type": "content.paragraph",
         "data": {"content": [{"type": "text", "value": "Creamos interfaces."}]}},
        {"id": "contact", "type": "smart.button",
         "props": {"text": "Contactar", "native-type": "button"}}
      ]}}
    ]}}
  ]}}
}
```

Este es el `result.html` de ese documento:

```html
<main data-sf-composition-id="page"><section class="p-y-8" data-sf-composition-id="intro"><div class="container m-inline-auto" data-sf-composition-part="frame"><div class="gap-y-3" data-sf-composition-part="content"><h1 data-sf-composition-id="title">Acerca de la empresa</h1><div class="sf-composition-columns grid gap-4 grid-col-2" data-sf-composition-id="grid" data-composition-columns="2"><div class="sf-composition-column"><p data-sf-composition-id="col-left">Creamos interfaces.</p></div><div class="sf-composition-column"><sf-button native-type="button" text="Contactar"></sf-button></div></div></div></div></section></main>
```

Los atributos del nodo inteligente aparecen en orden alfabético. Sus propiedades se normalizan ordenando las claves, por lo que `native-type` precede a `text` con independencia de cómo se hayan escrito. Las propiedades definidas explícitamente se mantienen como atributos, incluso si coinciden con los valores predeterminados.

`result.assets` — `["composition/layout", "smart/button"]`,
`result.hydration` — `[{"id": "contact", "type": "smart.button", "element": "sf-button"}]`.

Al insertar `result.html` en la página, Loader encuentra `<sf-button>` y carga el botón. Un botón de un documento de composición siempre es un nodo inteligente: los tipos integrados no incluyen botones basados solo en clases, por lo que la página necesita Loader. Para generar `<button class="sf-button …">` se necesita el renderizador de un [tipo propio](/es/guide/layouts/reference/custom-type/). Si tu código necesita que el elemento esté listo, espera a `SF.whenDefined('sf-button')` o `customElements.whenDefined('sf-button')` (consulta [Eventos de Loader](/es/guide/connection/loader/#eventos-de-loader)). El botón utiliza el evento normal `click` tanto con el ratón como con el teclado. Se puede delegar su gestión en un padre común.

`createRegistry(lista)` interpreta la lista como registro completo. Si solo incluye el botón, no reconocerá `layout.page` y se rechazará el documento con `type_unknown`. Para ampliar los tipos integrados, utiliza `extendRegistry`.

El documento no incluye manejadores JavaScript. El componente comunica la acción mediante un evento y el proyecto decide cómo responder (consulta [Componentes inteligentes](/es/guide/smart-components/)).

## Véase también

- [Composiciones de componentes](/es/guide/smart-components/assemblies/) y [Datos del servidor](/es/guide/smart-components/data/): componentes compuestos, rutas y puertos del anfitrión.
- [Tipos integrados](/es/guide/layouts/introduction/levels/#tipos-integrados): `layout.scope` en el registro integrado.
- [Dónde encontrar la especificación](/es/guide/layouts/reference/specification/): paquete Composition Routing.
