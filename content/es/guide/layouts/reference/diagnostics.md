---
title: "Diagnósticos"
description: "Cada error incluye un código, la ruta al valor afectado y un mensaje. Los errores de construcción de Recipe incluyen también la cadena de referencias a plantillas."
---

# Diagnósticos

Cada error incluye un **código**, la **ruta** al valor afectado y un mensaje explicativo. Los errores de construcción de Recipe añaden la **cadena de referencias** a las plantillas.

```json
{
  "code": "reference_cycle",
  "sourcePath": "/root/source/body",
  "referenceChain": ["[\"example-site-17\",\"template\",\"example/library\",\"article\",\"r1\"]"],
  "message": "Reference cycle"
}
```

Un error de validación de Document tiene la forma `{code, path, message}`. La ruta comienza en la raíz del documento:

```json
{
  "code": "type_unknown",
  "path": "$.root.type",
  "message": "Unknown type layout.page"
}
```

El código es estable para permitir el procesamiento automático y el editor puede utilizar la ruta para resaltar el campo.

Cómo presentar los diagnósticos:

- Muéstralos junto al JSON de origen.
- Impide la publicación si hay errores.
- Conserva los detalles. Tanto los desarrolladores como la IA necesitan la ruta exacta para corregir el problema.

Grupos de errores:

- **Construcción de Recipe:** JSON inválido, campo o parámetro desconocido, entrada o fuente ausente, referencia circular, discrepancia de revisión, procedencia o huella, acceso denegado, error de la fuente o límite superado.
- **Validación de Document:** tipo, slot o variante desconocidos, identificador duplicado, enlace peligroso, campo prohibido o límite superado.
- **Renderizado:** falta el renderizador del tipo (`renderer_unavailable`).

Estos errores no generan un Document parcial. Si la plantilla del artículo se referencia a sí misma, se devuelve `reference_cycle` con la ruta y toda la cadena de llamadas. Si el producto deniega el acceso al texto, se devuelve `access_denied`.

Consulta la lista completa de códigos en el [paquete normativo](/es/guide/layouts/reference/specification/).
