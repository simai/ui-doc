---
title: "Administración"
description: "El conjunto admin incluye un menú de administración, un marco de página, notificaciones y un indicador de tareas en segundo plano para SIMAI Framework."
---

# Administración

El conjunto `admin` proporciona la estructura de una interfaz administrativa. El menú `<sf-admin-menu>` muestra lo que entrega la aplicación por el puerto de navegación: barra de secciones, columna de la sección abierta, búsqueda, favoritos, notificaciones y perfil. El sitio [admin.simai.io](https://admin.simai.io/) describe el marco de página `<sf-admin-shell>`, la lista de notificaciones `<sf-admin-notifications>` y el indicador de tareas en segundo plano `<sf-admin-activity>`.

## Conexión

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="admin"></script>
```

El conjunto `view` representa las tablas y fichas de registros del panel de administración. Cuando la página las necesita, declara ambos conjuntos: `data-sf-sets="admin view"`.

## Páginas

- [Menú de administración](/es/sets/admin/admin-menu/): navegación basada en las respuestas de la aplicación, con secciones, búsqueda, favoritos, notificaciones y perfil.

## Versión del conjunto

Datos del catálogo de versiones `@simai-studio/sets` y del manifiesto del conjunto.

- Versión: **1.2.3**, entrega `admin-dfdf718c8ae4` del 27/11/2026, compilada con SIMAI Framework `ui-4f5678e8c0ed` (núcleo `>=1.67.0`).
- Componentes: `sf-admin-menu` 1.17.2, `sf-admin-shell` 1.0.1 (preliminar), `sf-admin-notifications` 1.0.0 (preliminar), `sf-admin-activity` 1.0.0 (preliminar).
- Paquete npm: `@simai-studio/admin`. Declaración en la página: `data-sf-sets="admin"`.
- Licencia Pro: gratuita para pequeñas empresas y para uso no comercial. Los demás usos requieren una licencia comercial de SIMAI.
- [Sitio del conjunto: admin.simai.io](https://admin.simai.io/)
