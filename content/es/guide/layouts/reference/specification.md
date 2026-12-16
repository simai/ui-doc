---
title: "Dónde encontrar la especificación"
description: "Dónde encontrar los paquetes normativos de Composition Recipe, las regiones, las rutas y los campos del editor, y cómo utilizarlos para verificar una construcción."
---

# Dónde encontrar la especificación

Esta guía explica cómo utilizar los diseños. Las reglas exactas se distribuyen en los **paquetes normativos** del Framework:

- **Recipe** (estándar `simai.composition-recipe`): descripción del algoritmo, esquemas del Recipe, de entradas y de dependencias, límites, casos de prueba con los resultados esperados y un archivo de bloqueo con las huellas de todos los archivos normativos.
- **Composition Regions**, **Composition Routing** y **campos del editor**: paquetes independientes para las regiones, las rutas y los campos de propiedades. En la edición 1.1.0 de Composition Routing, los tipos de valor se nombran sin versión. La etiqueta anterior con versión se admite hasta el 2026-12-01 (consulta [Nombre del tipo](/es/guide/layouts/reference/value-types/#nombre-del-tipo)).

Los paquetes están en la distribución `ui` (`distr/core/contracts/composition-*`) y en el catálogo de documentación para IA (`/ai/standards/composition-recipe/<versión>/`). El índice raíz los identifica mediante `urn:simai:framework:composition-recipe:specification`. El catálogo proporciona información. El proyecto controla el acceso a los datos y la publicación.

Contenido del paquete Recipe en el sitio de documentación:

| Archivo | Qué verifica |
|:---|:---|
| [Descripción del algoritmo](/ai/standards/composition-recipe/1.1.0/README.md) | Algoritmo completo de construcción. Empieza por aquí |
| [Esquema de Recipe](/ai/standards/composition-recipe/1.1.0/recipe.schema.json) | El plan de construcción |
| [Esquema de entradas](/ai/standards/composition-recipe/1.1.0/inputs.schema.json) | Instantánea de ajustes y datos autorizados del proyecto |
| [Archivo de bloqueo](/ai/standards/composition-recipe/1.1.0/contract.lock.json) | Huellas exactas de todos los archivos normativos |
| [Ejemplo de cabeceras](/ai/standards/composition-recipe/1.1.0/fixtures/header-switch.json) | Document y lista de dependencias esperados para ambas variantes |
| [Nombres de formatos](/ai/standards/composition-recipe/1.1.0/fixtures/format-names.json) | Ambas formas de los nombres de formato y del perfil de canonicalización, y huella de la forma sin versión |

La edición 1.1.0 admite nombres de formato sin versión. Los esquemas de Recipe, del manifiesto de plantilla, de las entradas y de la lista de dependencias aceptan las dos formas:

- La etiqueta anterior `simai.composition.<nombre>.v1`, sin `schema_version` o con `"schema_version": 1`.
- El nombre sin versión `simai.composition.<nombre>`, siempre con `"schema_version": 1`.

El perfil de canonicalización admite los nombres `simai.recipe.canonical-json.v1` y `simai.recipe.canonical-json`. Ambos identifican el mismo algoritmo y producen los mismos bytes y la misma huella. El constructor acepta cualquiera de los dos en `executionContract.canonicalization` y lo reproduce en la lista de dependencias. Si se omite, utiliza el antiguo. Cualquier otro nombre produce `incompatible_profile`.

La forma del Recipe determina la forma del resultado. El formato anterior produce los mismos bytes de Document y las mismas huellas que la edición 1.0.1. El ejemplo de las cabeceras conserva esa forma. Con el nombre sin versión, tanto el Document (`simai.composition.document`) como la lista de dependencias (`simai.composition.dependencies`) utilizan nombres sin versión. Sus huellas cambian únicamente porque cambia `schema`. Consulta los valores en el ejemplo de nombres de formatos. Por ese motivo, `sf-upgrade` deja intactos los Recipes, los manifiestos de plantilla y las entradas guardadas. Su propietario los migra cuando está preparado para las nuevas huellas. La edición 1.1.0 mantiene el algoritmo, los límites y los esquemas de valores de 1.0.1.

Utiliza el caso de referencia para comprobar tu propio constructor o para verificar que una IA solo haya usado campos, tipos y mecanismos de acceso a datos definidos. En el ejemplo, `headerMode` selecciona la cabecera y solo se lee la fuente de esa variante:

| Valor de `headerMode` | Plantilla utilizada | Fuente que no se lee |
|:---|:---|:---|
| `compact` | `header.compact` | `header.expanded` |
| `expanded` | `header.expanded` | `header.compact` |

Antes de integrar la construcción en el sitio, compara el resultado con el Document y la lista de dependencias esperados. Utiliza el paquete cuando crees un Recipe para tu proyecto, escribas un adaptador o encargues una tarea a una IA (consulta [Trabajar con IA](/es/guide/standards/ai/)).

La relación entre Recipe y los demás estándares del Framework, así como los requisitos que dependen de él, se describen en [Recipe (`simai.composition-recipe`)](/es/guide/standards/map/).
