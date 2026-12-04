---
title: "Reglas para autores"
description: "Cuándo regenerar archivos, volver a capturar la vista inicial o incrementar la versión de un componente Smart. Incluye la ficha simai.linkage 1.0.0 y sus comprobaciones."
---

# Reglas para autores

Las comprobaciones previas a la publicación exigen tres cosas a quienes desarrollan componentes Smart. Para publicar una pareja de versiones de SIMAI Framework deben cumplirse las tres.

| ¿Qué cambió | ¿Qué hacer | ¿Qué detecta la verificación |
|:---|:---|:---|
| `component.json`, `examples.json`, o `lang/` | Regenera los archivos del componente. | La compilación rechaza el directorio del componente si un archivo generado difiere de lo que producen sus fuentes. |
| Apariencia del componente, incluyendo plantillas, estilos, cadenas o íconos | Captura una nueva instantánea de la vista inicial. | Una instantánea desactualizada impide publicar la versión. |
| Archivo de cualquier componente | Aumenta la versión en `component.json`. | La comprobación previa a la publicación rechaza un hash de contenido modificado con versión inalterada. |

## Regenerar los archivos al cambiar el contrato

Bajo la versión 1.4, el autor escribe cinco archivos de componente. La compilación genera `rule.js`, `aliases.json`, `smart.manifest.json`, `meta.mjs`, los archivos del Studio y `probe.json`. Véase [Directorio de componente y manifiesto](/es/guide/smart-components/folder/#un-directorio-por-componente). Después de editar las fuentes, se regeneran los archivos en `simai/ui-source`:

```sh
node scripts/generate-component-files.mjs --write --component tree
```

- Usa `--check` para comparar sin escribir. Falla en caso de desmatch. El test de contrato utiliza esta opción.
- Usa `--package <package directory>` para ejecutar la misma operación en componentes dentro de un paquete.
- Haz los cambios en los archivos fuente. Los cambios manuales en los archivos generados fallan en la verificación del directorio y son sobrescritos la próxima vez que se generen los archivos.

## Capturar una nueva instantánea al cambiar la apariencia

La compilación captura la vista inicial del componente en un navegador. Incluye la instantánea y los archivos fuente en el mismo commit. Consulta [Primer renderizado y carga diferida](/es/guide/smart-components/first-paint/#instantáneas-durante-la-compilación). Después de cualquier cambio en lo que renderiza el componente, ejecuta el siguiente comando en `simai/ui-source` contra la salida compilada:

```sh
node scripts/snapshot-first-paint.mjs <directorio-de-compilación> tree
```

- El nombre de directorio de componente al final (`tree` para `sf-tree`) limita la captura a ese componente. Omítelo para capturar todos los componentes.
- La versión candidata utiliza `--check`, que verifica sin escribir y falla si falta alguna instantánea o está desactualizada.
- Aplica el cambio y guarda los archivos nuevos y modificados `static/`.
- Si el esqueleto generado es incorrecto, por ejemplo porque una configuración determina cuántas filas se repiten, escribe `skeleton.html` y decláralo en `presentation.skeleton.file`. Esta es la forma recomendada para corregir la instantánea.

## Incrementar la versión al cambiar los archivos

Cada unidad de SIMAI Framework tiene un registro `simai.linkage` 1.0.0 que contiene su ID, versión, un hash de contenido que cubre todos sus archivos y sus dependencias. Para un componente Smart, el registro se deriva de `component.json`.

- **Versión de cada cambio de archivo.** Para un fix que mantiene la interfaz, aumenta la versión de parche. Para una adición compatible con versiones anteriores, aumenta la versión de minor. Para un cambio que requiere acción del consumidor, aumenta la versión principal.
- **Establece la versión tú mismo.** El comando recalcula los hashes y las dependencias. Después de editar los archivos y aumentar la versión, ejecuta este comando en `simai/ui-source`:

  ```sh
  npm run linkage:write
  ```

Para verificar los registros sin modificarlos, ejecuta `npm run linkage:check`.
- Las versiones nunca deben disminuir. Una unidad mantiene su ID, y los IDs no pueden reutilizarse. Un renombrado requiere un nuevo ID y una entrada fechada con el nombre anterior en el registro de cambios.
- La comprobación previa a la publicación falla si el hash de una unidad ha cambiado y su versión ha permanecido igual.

## Por qué es importante

Cada pareja de versiones incluye un inventario de IDs de unidades, versiones y hashes. El sitio de documentación, la biblioteca de Figma y los proyectos descendentes registran la versión y hash de cada unidad que utilizaron. El comando de comparación en ui-builder verifica estos registros contra el inventario de la nueva versión. Para cada uso, indica si la unidad es actual, hay una actualización disponible, se requiere una acción, un nombre anterior sigue funcionando hasta una fecha específica, o la unidad ha sido eliminada. Esta comparación depende del seguimiento de versiones que detecta cambios en los archivos y que las instantáneas coincidan con el aspecto renderizado.

## Véase también

- [Primer renderizado y carga diferida](/es/guide/smart-components/first-paint/) explica las instantáneas, esqueletos y verificación 24.
- [Checks](/es/guide/smart-components/quality/) describe la comprobación 27a para cambios en el archivo de versionado.
- [Directorio de componente y manifiesto](/es/guide/smart-components/folder/) describe `component.json` y su versión.
