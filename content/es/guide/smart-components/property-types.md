---
title: "Galería de tipos de propiedades"
description: "Compara todos los tipos de propiedad de SF.fieldRenderers y sus variantes en los modos de lectura y edición."
---

# Galería de tipos de propiedades

Las fichas de registros, las tablas, la configuración de sitios en Larena y los formularios de otros productos usan los mismos [renderizadores de campos](/es/guide/smart-components/field-renderers/) para mostrar las propiedades. La galería presenta cada tipo y variante en dos columnas: cómo se lee el valor y cómo se edita. La lista se genera a partir de `SF.fieldRenderers.registry`, por lo que los tipos añadidos en una versión aparecen automáticamente.

## Todos los tipos

Activa **Solo lectura** para ver el campo cuando no se permite editarlo. Los cambios llegan a la página anfitriona a través de `setFieldValue`. Debajo de la tabla aparece lo que ha recibido el host.

:::example {id="guide/property-types/gallery" label="Todos los tipos"}
:::

## Cómo interpretar la galería

- **Tipo** muestra el nombre y el código `propertyType`. Si existe una `variant`, aparece después de un punto.
- **Lectura** muestra con `renderViewField` el valor tal como aparece en la ficha del registro. Si está vacío, aparece el guion que usa la página para los valores vacíos.
- **Edición** muestra el control del campo con `renderEditField` y tamaño `1/2`. Los selectores de registros (`user`, `record` y `relation`) reciben del host una lista breve. El tipo `lookup` obtiene las opciones de `options`.
- La galería muestra los archivos existentes. Para permitir cargas, el host proporciona los métodos `startFieldUpload` y `getFieldUploads`.

Consulta qué valores admite y devuelve cada tipo en [Valores por tipo](/es/guide/smart-components/field-renderers/#valores-por-tipo) y [El host y los cambios](/es/guide/smart-components/field-renderers/#el-anfitrión-y-los-cambios).
