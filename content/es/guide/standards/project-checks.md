---
title: "Cómo verifica un proyecto su uso de Framework"
description: "Comprobaciones con las que un proyecto verifica la versión fijada de SIMAI Framework, su uso correcto y el resultado publicado."
---

# Cómo verifica un proyecto su uso de Framework

El proyecto puede apoyarse en las pruebas que ya realiza Framework ([Cómo se verifica Framework](/es/guide/standards/framework-checks/)). Le corresponde comprobar tres cosas: que funciona con la versión fijada, que la utiliza correctamente y que el sitio publicado entrega esa misma versión.

Framework no distribuye un programa universal para hacer estas comprobaciones. Cada proyecto implementa en su repositorio las pruebas de la versión fijada y del sitio publicado según las reglas siguientes. La herramienta que necesita de Framework es `sf-upgrade`, que se ejecuta desde una copia de su código fuente situada en la revisión de destino (véase [Herramienta `sf-upgrade`](/es/guide/connection/updating/#herramienta-sf-upgrade)).

## Fijar la versión

El proyecto fija en su archivo de bloqueo la distribución de Framework y, si utiliza un paquete de producto, su comprobante, mediante revisiones y hashes exactos de los archivos. La comprobación del proyecto rechaza:

- una referencia fijada que ha quedado por detrás de los archivos de la distribución;
- un paquete cuyo comprobante indica una distribución de Framework distinta de la fijada en el mismo proyecto.

## Comprobar lo que recibe el navegador

Ni los archivos del repositorio ni unas pruebas satisfactorias demuestran que el navegador esté usando esa misma distribución. Por eso se comprueba el propio sitio publicado.

- Incluye el identificador de la distribución en la ruta de sus archivos o en las etiquetas de caché `cacheVersion` y `pluginListVersion` (véase [Integración en un proyecto](/es/guide/connection/project-setup/)). Así, cada publicación cambia las direcciones y evita que el navegador reutilice la copia anterior.
- La prueba solicita por HTTP cada página publicada, lee la dirección de la distribución y calcula el hash de los archivos que el servidor realmente entrega.
- Es obligatorio comprobar el sitio publicado. Inspeccionar únicamente los archivos del repositorio no es suficiente.

## Uso en las páginas

En cada página modificada, comprueba lo siguiente:

- `SF.deprecations.list()` está vacío: ningún componente leyó nombres anteriores a través de un alias. La lista no es exhaustiva (véase [Funciones obsoletas en una página en ejecución](/es/guide/connection/change-lifecycle/#nombres-obsoletos-en-una-página-en-ejecución)).
- `node scripts/sf-upgrade.mjs <proyecto>`, ejecutado desde el código fuente de Framework, no encuentra coincidencias.
- No hay errores de carga en la consola y todos los componentes están definidos.
- Se han probado el teclado y el foco, ambos temas, anchos de escritorio y móvil, y ambas direcciones de escritura si el proyecto las admite.
- Cada puerto del anfitrión ha superado la batería de la versión declarada. Se han registrado la versión de la batería, la revisión del proyecto y el resultado.

## Qué pruebas no bastan

- Que el ejemplo funcione en Playground no demuestra la compatibilidad con la versión del proyecto.
- Que el proyecto haya superado las pruebas con otra versión.
- Que la consola no muestre errores si no se ha inspeccionado el resultado visual: cuando falta una plantilla externa, el componente muestra la integrada sin emitir un error.

## Defectos de Framework detectados en el proyecto

- Informa del defecto en [Issues de `simai/ui-source`](https://github.com/simai/ui-source/issues) e incluye la versión afectada y una medición. Así se puede corregir en origen y evitar un parche permanente en el proyecto.
- Si el proyecto necesita una solución temporal, documenta a partir de qué versión se puede retirar.

## Véase también

- [Distribución y registro de la versión](/es/guide/connection/delivery/#versión-y-registro-de-versión) y [Versiones: cómo fijar una distribución](/es/guide/connection/versions/) explican el identificador y la fijación.
- Desde [Ciclo de vida de los cambios y compatibilidad](/es/guide/connection/change-lifecycle/) hasta [Cómo actualizar el proyecto](/es/guide/connection/updating/#actualizar-un-proyecto) se describen los nombres anteriores, `SF.deprecations` y `sf-upgrade`.
- [Puertos y baterías de pruebas](/es/guide/standards/ports/) explica los puertos del anfitrión y sus pruebas de conformidad.
- [Cómo se verifica Framework](/es/guide/standards/framework-checks/) detalla las comprobaciones que ya realiza Framework.
