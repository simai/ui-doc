---
title: "Slots"
description: "Cómo insertar contenido en un componente Smart mediante slots simples, slots que sustituyen un ajuste, slots con interfaz accepts y slots por registro."
---

# Slots

Un slot es un lugar del componente donde la página puede insertar texto, botones, un bloque completo o una pieza con una interfaz determinada. Tanto las piezas como las composiciones pueden declarar slots. La página sigue siendo la responsable del contenido que aporta.

## Declaración

```json
"slots": {"content": {"default": true}, "footer": {}, "label": {"replaces": "label"}}
```

```html
<sf-modal id="edit" heading="Editar registro">
  <form slot="content">…</form>
  <div slot="footer">
    <button type="button" data-sf-action="edit.close">Cancelar</button>
  </div>
</sf-modal>
```

| Campo | Significado |
|:---|:---|
| `default` | Recibe contenido sin un atributo `slot`. |
| `replaces` | Da preferencia al contenido del slot sobre el texto del ajuste nombrado. |
| `accepts` | Especifica la interfaz que debe implementar un componente para ocupar el slot. |
| `each` | Repite el slot para cada registro. |
| `bind` | Declara enlaces para la pieza insertada, igual que para un rol. |

## Slots simples

- El componente **mueve los nodos existentes** a su posición correcta. No los copia ni los reconstruye a partir de una cadena HTML. Así se mantiene la identidad del nodo, su estado y los manejadores de eventos adjuntados por la página.
- Los eventos procedentes del contenido del slot pertenecen a la página. No activan las reglas del componente.
- Para solicitar algo desde una composición, el contenido de slot simple activa una acción pública con `data-sf-action="<host ID>.<action>"`. Las reglas de la composición son internas.

## Slots que admiten una pieza

> **Soporte en tiempo de ejecución.** El estándar define estos slots. El tiempo de ejecución de la composición no ha vinculado aún partes en slots con `accepts` o `each`, ni ha emitido los rechazos `needs-template` y `unknown-slot`.

```json
"slots": {
  "detail": {"accepts": "record-view@1", "bind": {"settings.record-id": "chosen"}}
}
```

- **Interfaz requerida.** Asigna `accepts` a `<name>@<major version>`. Esto puede identificar un rasgo compartido o un directorio de interfaz con la misma estructura.
- **Coincidencia de contenido.** El manifiesto del contenido debe incluir la interfaz y la versión principal coincidente en `"implements"`. También debe declarar cada configuración, evento y campo de carga de evento que requiera la interfaz, con tipos correspondientes.
- **Nombres de eventos.** La interfaz determina el nombre, `sf-<interface>-<verb>`, independientemente de la etiqueta del elemento insertado.
- **Cuándo se ejecuta la validación.** El componente espera hasta que se defina el elemento personalizado insertado antes de verificarlo. El tiempo máximo por defecto es de 1,5 segundos.
- **Enlaces.** Un slot con `accepts` utiliza `bind` de la misma manera que un rol. La pieza insertada asume el rol `<slot>`, y las reglas escuchan por `<slot>.<event>`.
- **Usar la interfaz en un rol.** Un componente de rol puede declarar la misma necesidad con `"accepts": "<name>@<major version>"`. Un componente de paquete asociado puede unirse a una compilación SIMAI a través de un slot o rol que acepte su interfaz. Véase [Paquetes asociados y de proyecto](/es/guide/smart-components/packages/).

## Contenido rechazado

El estándar define las siguientes razones de rechazo para los slots `accepts` y `each`. Actualmente, el entorno de ejecución no las emite.

Según el estándar, se rechaza el contenido que no cumple los requisitos de la interfaz o que se dirige a un slot no declarado:

- El componente salta la colocación y el enlace.
- El contenido permanece oculto en el anfitrión con el atributo `data-sf-refused="<reason>"`.
- El registro muestra el slot, la etiqueta y el motivo.

| Razon | Significado |
|:---|:---|
| `no-interface` | El manifiesto no tiene declaración de `implements`. |
| `other-interface` | El componente implementa una interfaz diferente. |
| `major-mismatch` | La versión principal de la interfaz difiere. |
| `missing-setting` | Falta un ajuste de interfaz requerido. |
| `missing-event` | Falta un evento de interfaz requerido. |
| `carries-mismatch` | Un campo del payload de evento tiene el tipo incorrecto. |
| `not-defined` | El elemento no estaba definido antes del tiempo de espera. |
| `needs-template` | Un slot de registro recibió algo diferente a un `<template>`. |
| `unknown-slot` | El componente no declara un slot con ese nombre. |

## Slots por registro

> **Soporte en tiempo de ejecución.** El estándar define slots por registro. El tiempo de ejecución de la composición no ha vinculado todavía partes en slots con `accepts` o `each`, ni ha emitido los rechazos `needs-template` y `unknown-slot`.

Un nodo del DOM puede ocupar solo una fila a la vez. Un slot por registro crea una instancia de un template para cada registro.

```json
"slots": {
  "row-tools": {"accepts": "row-tools@1", "each": "items",
                "bind": {"settings.record-id": "entry.id"}}
}
```

El siguiente ejemplo utiliza `sf-record-list` y `sf-row-tools` como etiquetas ilustrativas. Ninguna de las dos está incluida en la distribución.

```html
<sf-record-list id="orders">
  <template slot="row-tools">
    <sf-row-tools></sf-row-tools>
  </template>
</sf-record-list>
```

- Un slot con `"each": "<list key>"` acepta un único `<template>`. El estándar especifica `needs-template` para otros contenidos.
- Ea composición crea una instancia de plantilla para cada registro y aplica la mapeo del slot `bind` a cada instancia, por ejemplo `"settings.record-id": "entry.id"`.
- Las instancias están claveadas por ID de registro y sobreviven a los re-renderizados.
- Solo se vincula la interfaz declarada. Las instancias no heredan los manejadores de eventos adjuntados por la página.
- La pieza en cada instancia asume el papel `<slot>[<record ID>]`.
- Un slot con `each` y sin `accepts` simplemente repite el contenido proporcionado.

## Véase también

- [Composiciones](/es/guide/smart-components/assemblies/) describen los roles y los enlaces que siguen las asignaciones de slot.
- [Studio](/es/guide/smart-components/studio/) muestra slots en el árbol de partes.
- [Checks](/es/guide/smart-components/quality/) cubren la validación del slot.
