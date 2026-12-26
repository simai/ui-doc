---
title: "Framework y el proyecto"
description: "Qué muestra SIMAI Framework y qué decisiones corresponden al proyecto."
---

# Framework y el proyecto

Framework **presenta la interfaz y controla su comportamiento**. El proyecto **obtiene y almacena los datos, comprueba los permisos y ejecuta las acciones**.

| Responsabilidad de Framework | Responsabilidad del proyecto |
|:---|:---|
| Aspecto de los elementos, temas, tamaños y disposición | Contenido y textos de la página |
| Estado del menú, valor seleccionado y pestaña activa | Carrito, pedido y registro en la base de datos |
| Indicadores de carga, resultados vacíos y errores | Solicitudes al servidor, autorización y tokens de acceso |
| Manejo del teclado, foco y nombre accesible del elemento | Roles y permisos de los usuarios |
| Evento que indica que alguien ha elegido un valor | Decisión sobre qué hacer con ese valor |
| Estructura del diseño de página | Datos a los que hace referencia el diseño |

En un catálogo, las responsabilidades se reparten así:

| Framework muestra | El proyecto ejecuta |
|:---|:---|
| Campos del filtro y valores seleccionados | Obtiene las opciones de filtrado y aplica la consulta |
| Tarjetas, indicador de carga y mensaje de error | Obtiene los productos y comunica el resultado |
| Botón «Añadir al carrito» y sus estados | Comprueba permisos y existencias y guarda el carrito |

Cuando alguien pulsa «Añadir al carrito», el botón muestra la pulsación y emite un evento. El proyecto comprueba las existencias y los permisos, guarda el carrito y pasa el nuevo estado a la interfaz. Framework desconoce las existencias y deja la decisión de compra al proyecto.

De esta separación se derivan dos reglas:

- **Framework es independiente del servidor.** Una misma distribución funciona en distintos proyectos porque no contiene código específico de un CMS o servidor.
- **El proyecto conserva intacto Framework.** Si la distribución no cubre una necesidad, el proyecto puede añadir sus estilos en su propia capa o crear un componente local. Las mejoras del propio Framework se implementan en `ui-source` y llegan en una nueva versión.
