---
title: "Inspector de diseños"
description: "Modifica el JSON de un diseño y consulta al instante la validación, la huella, el HTML y los diagnósticos."
---

# Inspector de diseños

En el **inspector de diseños** puedes modificar el JSON y ver al instante el resultado. Utiliza la misma distribución fijada de Core y ejecuta la validación, la normalización y el renderizado reales. Muestra la huella del documento, el HTML generado y los diagnósticos con la ruta al campo incorrecto. La vista previa usa un iframe aislado que no ejecuta los scripts del resultado. Los estilos básicos facilitan la lectura de la estructura. Los estilos y el comportamiento finales corresponden al proyecto.

Prueba a cambiar el tipo de un nodo por `unknown.type`. Verás un error con la ruta al campo.

Encontrarás el inspector en las páginas sobre diseños de esta documentación. La lista «Ejemplo» incluye un catálogo, una página informativa y una interfaz compuesta.

:::internal_preview {size="tall" title="Ejemplo interactivo"}
[Abrir la demostración](/es/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.es.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.es.js" lang="javascript" title="index.js"}
:::

Utiliza el inspector para estudiar un ejemplo, preparar un archivo de referencia, comentar un error o encargar una tarea a una IA. El proyecto conserva el control de los permisos y la publicación.
