---
title: "Versiones y compatibilidad"
description: "Cada versión de un conjunto se compila sobre una versión concreta de SIMAI Framework y se registra en el catálogo compartido @simai-studio/sets. El Loader consulta ese catálogo para elegir una versión compatible con la página."
---

# Versiones y compatibilidad

Cada conjunto se publica por separado, con su propia versión y sus requisitos de SIMAI Framework. El catálogo compartido registra esos datos para que el Loader pueda elegir el conjunto compatible con la página.

## Dónde se publican las versiones

- Cada conjunto se publica en npm como `@simai-studio/<conjunto>`, por ejemplo `@simai-studio/effects`. Los archivos de cada versión se sirven en jsDelivr desde `https://cdn.jsdelivr.net/npm/@simai-studio/<conjunto>@<versión>/dist/smart/`.
- El paquete npm `@simai-studio/sets` contiene el catálogo de versiones de todos los conjuntos. Cada publicación añade su entrada de forma automática. Las entradas publicadas se conservan sin cambios.

## Qué versión de SIMAI Framework necesita el conjunto

Para cada versión de un conjunto, el catálogo registra:

- la versión del conjunto,
- la versión de SIMAI Framework con la que se compiló y se probó,
- la versión mínima del núcleo (`core.runtime`) que admite, por ejemplo `>=1.25.0`,
- los demás conjuntos necesarios y
- las sumas de comprobación del archivo de la versión.

El catálogo se encuentra en `https://cdn.jsdelivr.net/npm/@simai-studio/sets@1/index.json`. Este es un ejemplo de entrada:

```json
{
  "set": "effects",
  "release": "effects-ad9823f83a56",
  "version": "1.0.0",
  "framework": {
    "core_runtime": ">=1.25.0",
    "pair": "ui-eea8c0a97cc7"
  },
  "requires_sets": [],
  "published_on": "2026-11-03"
}
```

La entrada incluye otros campos, como la revisión del código fuente y las sumas de comprobación, que se han omitido en el ejemplo.

Una versión del conjunto funciona con la versión de SIMAI Framework para la que se compiló y con las posteriores. Si no fijas la versión del conjunto, el Loader elige del catálogo la más reciente que sea compatible con el núcleo de la página. Descarta las que requieran un núcleo más reciente.

## Cómo actualizar

- Si omites la versión en `data-sf-sets`, la página recibe cada nueva versión del conjunto en cuanto se publica. Esta opción es práctica para borradores y demostraciones.
- En producción, fija la versión del conjunto (`data-sf-sets="effects@1.0.0"`) y anótala junto a la versión de SIMAI Framework en el archivo de bloqueo del proyecto. Consulta [Versiones](/es/guide/connection/versions/).
- Al actualizar SIMAI Framework, comprueba que los conjuntos fijados siguen siendo compatibles. Al actualizar un conjunto, comprueba que la versión de SIMAI Framework del proyecto cumple sus requisitos.
