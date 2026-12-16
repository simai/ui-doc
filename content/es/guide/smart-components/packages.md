---
title: "Paquetes de socios y proyectos"
description: "Cómo publicar paquetes de componentes Smart con prefijo propio, declarar el paquete en el manifiesto e integrar sus componentes a través de una interfaz con versión."
---

# Paquetes de socios y proyectos

SIMAI desarrolla componentes en SIMAI Framework y en sus [conjuntos de componentes](/es/sets/). Los socios y los proyectos de clientes pueden publicar sus propios paquetes. Esta página describe quién es responsable de cada paquete, cómo nombrarlo, cómo integrarlo en las composiciones de SIMAI y cómo validarlo.

## Quién puede publicar un paquete

| Propietario | Política de publicación del componente |
|:---|:---|
| SIMAI Framework | Libera componentes compartidos con el prefijo `sf-`. |
| Conjunto de componentes SIMAI (`view`, `chat`, `mail`, `editor`, `effects`, `chart`, `pro`) | Libera componentes de las familias que posee, utilizando `sf-`. |
| Producto SIMAI, como Larena o una solución Bitrix | Los componentes necesarios por el producto se desarrollan en un conjunto de componentes o en SIMAI Framework. |
| Proyecto de socio o cliente | Libera un paquete bajo su propio prefijo. |

Un paquete agrupa componentes que comparten un prefijo y que son versionados y liberados conjuntamente. Depende de SIMAI Framework y sus conjuntos. Los componentes SIMAI no tienen dependencias de paquetes asociados.

## Prefijos de paquetes

- Utiliza el prefijo del paquete en cada etiqueta que defina, como en `acme-map` y `acme-route-list`.
- Elige un prefijo distinto de `sf-`, `simai-` o cualquier palabra lista en `naming-words.json`.
- Coloca primero la familia y después la variante. Usa como máximo tres palabras tras el prefijo y declara la familia en `family`. Consulta [Nombres y vocabulario común](/es/guide/smart-components/names/).
- Utiliza la etiqueta componente cuando nombrar eventos de paquete, como en `acme-map-pick`.

## El campo `package` del manifiesto

Cada manifiesto de componente identifica el paquete al que pertenece:

```json
{
  "id": "acme.map",
  "tag": "acme-map",
  "version": "1.4.0",
  "kind": "leaf",
  "family": "map",
  "package": {"name": "acme-widgets", "version": "1.2.0", "prefix": "acme"},
  "implements": ["acme-map-view@1"],
  "settings": {"points": {"type": "list", "of": {"id": "id", "title": "string"}}},
  "events": {"pick": {"carries": {"id": "id"}}}
}
```

Un componente SIMAI puede omitir `package`.

## Integración a través de una interfaz

Una composición de SIMAI admite un componente de un paquete a través de una interfaz con versión, `<name>@<major version>`. Hay dos formas de suministrar el componente:

- Con un **slot que declara `accepts`**, la página lo proporciona.
- Con un **rol que declara `accepts`**, la composición lo proporciona. El rol puede nombrar también una parte específica y una versión principal, por ejemplo `"part": "acme-map@1"`.

```json
"roles": {
  "map": {"accepts": "acme-map-view@1", "part": "acme-map@1",
          "bind": {"settings.points": "points"}}
},
"rules": [
  {"id": "r-pick", "on": "map.pick", "steps": [{"set": "chosen", "to": {"from": "id"}}]}
]
```

Una interfaz definida por un paquete incluye su prefijo, como en `acme-map-view@1`. Una interfaz publicada por SIMAI omite el prefijo, como en `record-view@1`. Un componente que no cumpla con la interfaz requerida o que implemente una versión mayor diferente es rechazado. Los motivos provienen de la misma lista utilizada para los slots, incluyendo `no-interface`, `other-interface`, y `major-mismatch`.

:::diagram {engine=mermaid title="Un componente de un paquete de un socio se integra en una composición de SIMAI solo mediante la interfaz acme-map-view@1"}
flowchart LR
    subgraph pkg["Paquete acme-widgets — prefijo acme"]
        map["acme-map — implements acme-map-view@1"]
    end
    subgraph asm["Composición SIMAI"]
        role["Rol map — accepts acme-map-view@1"]
        points(["points"])
        chosen(["chosen"])
    end
    map -- "verificación de implements" --> role
    points -- "settings.points" --> role
    role -- "evento map.pick" --> chosen
:::

## Registro de elementos por versión mayor del paquete

- El entorno de ejecución define etiquetas de paquete en un **registro de elementos personalizados en escopo** para cada versión principal. Esto permite que dos versiones principales de un paquete se ejecuten en la misma página.
- El navegador analiza el marcado estático utilizando el registro global, por lo que cada etiqueta tiene una versión principal en el primer fotograma de la página.
- En navegadores sin registros encriptados, la página utiliza una versión principal de cada etiqueta. Los registros encriptados son una mejora progresiva, de acuerdo con la política del marco para características con soporte limitado en navegadores. Consulta [Navegadores](/es/guide/smart-components/runtime/#navegadores).

En el entorno de prueba, `acme-widgets` 1.2.0 y 2.0.0 se ejecutaron en la misma página, en registros separados, en Chromium 149. En una página que proporcionaba solo `@2`, una composición compilada para `@1` fue rechazada con `major-mismatch` y ambos números de versión.

## Los paquetes comparten el entorno de ejecución

Crea un paquete de producto, como `pro` desde ui-pro o desde componentes propios de un proyecto, basado en ui-source de su versión fijada SIMAI Framework. El paquete se ejecuta en el entorno de ejecución de esa versión. Sus compilaciones solicitan Lit, el componente base del elemento Smart, y la capa de elemento desde la página a través de `SF.runtimeModule(id, abi)`.

- ui-builder mantiene los módulos de tiempo de ejecución compartidos fuera del paquete.
- El registro del paquete registra el ABI, módulos y nombres requeridos en `framework.runtime`. Un registro puede emitirse solo si la versión objetivo tiene el ABI correspondiente y todos los módulos y nombres requeridos.
- Cuando un componente Smart necesita otro, pídeselo mediante una etiqueta para que el cargador lo defina a partir de su propia compilación. Importar el `index.js` del otro componente incluiría una copia adicional.

Consulta [Carga y entorno de ejecución compartido](/es/guide/smart-components/runtime/) para conocer la estructura del entorno y su ABI.

## Comprobaciones de paquetes

Los paquetes pasan los mismos controles que los componentes SIMAI, con una diferencia en la validación de nombres. El chequeo lee el prefijo del paquete y su propia lista de nombres en lugar del `sf-` registro, y el manifiesto debe declarar `package`. Véase [Cheques](/es/guide/smart-components/quality/).

## Véase también

- [Directorio de componentes y manifiesto](/es/guide/smart-components/folder/) explica dónde se desarrollan los componentes SIMAI y cómo está estructurado el manifiesto.
- [Slots](/es/guide/smart-components/slots/) describe `accepts` y las razones de rechazo.
- [Composiciones](/es/guide/smart-components/assemblies/) incluyen campos de rol, incluyendo `accepts` y una versión principal en `part`.
- [Carga y el entorno de ejecución compartido](/es/guide/smart-components/runtime/) describe la instancia compartida de código de componente Smart en una página y su ABI.
