---
title: "Versiones"
description: "Registra la versión de Framework, el recibo de cada paquete de producto y las direcciones desde las que se cargan junto con el resto de las dependencias del proyecto."
---

# Versiones

Guarda junto a las demás dependencias un registro con el identificador de la versión de Framework, el recibo de cada paquete de producto que utilices y las direcciones desde las que se cargan. Puedes utilizar un archivo de bloqueo como `simai-framework.lock.json` en la raíz del repositorio. Cada proyecto elige su formato, ya que Framework no lee ese archivo. Si todavía no existe, identifica la versión a partir de la dirección desde la que la página carga `distr/`. Para una CDN, consulta la versión del paquete npm en la URL (el campo `simai` indica la versión de Framework y el commit, como se explica en [Paquete npm](/es/guide/connection/delivery/#paquete-npm)). Para una copia propia, utiliza el commit completo del que procede. Registra ese dato en el archivo de bloqueo. El número de `VERSION` por sí solo no identifica la distribución. Este ejemplo muestra el contenido mínimo para `ui-da57c86bfa12` y el paquete de producto `pro` compilado para esa versión:

```json
{
  "framework": {
    "release": "ui-da57c86bfa12",
    "commit": "da57c86bfa12fe4449c50b5a412028220d5beb3b",
    "npm": "@simai-studio/ui@5.20261128.1600",
    "distr_archive_sha256": "<runtime_sources.core.archive_sha256 del registro de versión>",
    "distr_tree": "<runtime_sources.core.runtime_tree del registro de versión>"
  },
  "packages": {
    "pro": {
      "receipt": "<ruta al recibo del paquete>",
      "source_revision": "cfaab360bb397013e3eadec139b60b9d9b9f14e4",
      "framework": "ui-da57c86bfa12",
      "manifest_sha256": "<output.manifest_sha256 del recibo>"
    }
  }
}
```

El campo `commit` contiene el hash completo del commit de la versión, tomado de `runtime_sources.core.commit` (consulta [Versión y registro de versión](/es/guide/connection/delivery/#versión-y-registro-de-versión)). Utiliza ese commit para obtener una copia de la distribución, ya que el identificador de versión no es una etiqueta de Git. El campo `npm` contiene el paquete y la versión que se usan en las URL de la CDN. La versión de npm se obtiene a partir del commit de la distribución (consulta [Paquete npm](/es/guide/connection/delivery/#paquete-npm)). Puedes omitir este campo si sirves una copia propia.

Sustituye el contenido entre signos de menor y mayor por los valores reales y elimina los signos del archivo de bloqueo. Copia `distr_archive_sha256` y `distr_tree` del registro de versión, y `manifest_sha256` del campo `output.manifest_sha256` del recibo del paquete.

Ten en cuenta lo siguiente:

- El identificador de versión y el nombre del paquete bastan para identificar la distribución a simple vista. Las herramientas necesitan las revisiones y los hashes exactos.
- El campo `framework` de cada paquete debe coincidir con la versión de Framework fijada en el mismo archivo. `source_revision` corresponde a `package_source.revision` del recibo: es el commit del repositorio `simai/ui-pro` desde el que se compiló el paquete.
- El archivo de bloqueo del proyecto y el archivo `/ai/framework-lock.json` del sitio de documentación corresponden a instalaciones distintas. Este último identifica la distribución que describe la documentación (consulta [Fuentes legibles por máquina](/es/guide/standards/ai/#fuentes-legibles-por-máquina)).

Obtén las sumas de comprobación de los archivos de distribución y los identificadores de los árboles de Git del [registro de versión](/es/guide/connection/delivery/#versión-y-registro-de-versión). Las sumas de los archivos de cada paquete están en su recibo (consulta [Paquetes de componentes de productos](/es/guide/introduction/structure/#paquetes-de-componentes-de-productos)).

Reglas:

1. Sustituye siempre la distribución completa. Evita mezclar archivos de dos versiones.
2. Fija la versión de Framework junto con el paquete de producto. El recibo del paquete indica una única versión compatible. Carga esa versión.
3. Para actualizar Framework en un proyecto que utiliza un paquete de producto, necesitas una compilación de ese paquete cuyo recibo indique la nueva versión de Framework. Mientras no esté disponible, mantén la versión anterior.
4. Fija la versión exacta aunque el proyecto solo utilice Core y las utilidades.

El archivo `CHANGELOG.md` del repositorio `ui` enumera los cambios de la distribución. Los que exigen modificar el proyecto se documentan en el [registro de cambios](/es/guide/connection/change-lifecycle/#registro-de-cambios).
