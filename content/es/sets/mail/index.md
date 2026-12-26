---
title: "Correo"
description: "El conjunto mail incluye una lista de correos, biblioteca de bloques, estructura, lienzo y panel de propiedades. La aplicación proporciona los correos y se encarga de guardarlos."
---

# Correo

Con las piezas de `mail`, la aplicación compone su editor: la [lista de correos](/es/sets/mail/mail-letters/) a la izquierda, la biblioteca de bloques y la estructura, el lienzo de vista previa en el centro y las propiedades del bloque seleccionado a la derecha. Los componentes muestran los datos de la aplicación y emiten eventos de selección. Los datos y sus cambios se guardan en la aplicación.

## Conexión

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="mail"></script>
```

## Páginas

- [Lista de correos](/es/sets/mail/mail-letters/): busca y ordena los correos del usuario y permite abrirlos, copiarlos, cambiarles el nombre o eliminarlos.
- [Biblioteca de bloques de correo](/es/sets/mail/mail-library/): bloques agrupados por categoría, búsqueda y variantes de cabecera y pie.
- [Estructura del correo](/es/sets/mail/mail-structure/): ajustes del correo, bloques en orden y opción para añadir uno. La aplicación modifica el correo.
- [Lienzo del correo](/es/sets/mail/mail-canvas/): vista previa en un marco sin ejecución de scripts, selector de ancho, notas y capa de selección de bloques.
- [Panel de propiedades del correo](/es/sets/mail/mail-inspector/): encabezado con acciones, ruta, pestañas, secciones y campos a partir de los datos de la aplicación.

## Versión del conjunto

Datos del catálogo de versiones `@simai-studio/sets` y del manifiesto del conjunto.

- Versión: **1.0.2**, entrega `mail-2cc3c5454ba2` del 27/11/2026, compilada con SIMAI Framework `ui-4f5678e8c0ed` (núcleo `>=1.69.0`).
- Componentes: `sf-mail-library` 1.0.8, `sf-mail-letters` 1.1.3, `sf-mail-structure` 1.1.2, `sf-mail-canvas` 1.1.10, `sf-mail-inspector` 1.1.5.
- Paquete npm: `@simai-studio/mail`. Declaración en la página: `data-sf-sets="mail"`.
- Licencia Pro: gratuita para pequeñas empresas y para uso no comercial. Los demás usos requieren una licencia comercial de SIMAI.
