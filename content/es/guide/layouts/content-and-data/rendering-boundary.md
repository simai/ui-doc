---
title: "Reparto de responsabilidades"
description: "Qué tareas corresponden al Framework y cuáles al proyecto cuando se trabaja con un diseño."
---

# Reparto de responsabilidades

El Framework se ocupa de la estructura de la interfaz: expande el Recipe, valida el Document, escapa el texto, llama a los renderizadores de los tipos y enumera los recursos necesarios. El proyecto se encarga de los datos, los permisos, las rutas, la caché, el guardado, la publicación y las acciones del usuario.

| Framework | Proyecto o producto |
|:---|:---|
| Expande el Recipe con entradas ya resueltas | Lee datos de bases de datos, API o gestores de contenidos |
| Valida el Document y escapa el texto | Comprueba los permisos de acceso |
| Llama a los renderizadores de cada tipo y enumera los recursos | Elige las rutas y direcciones |
| Muestra los estados de carga, vacío y error | Gestiona la caché, guarda, publica y revierte |
| Comunica las dependencias | Procesa las acciones del usuario |

Define estas responsabilidades antes de integrar el diseño con la aplicación. Así evitarás incluir por accidente una contraseña, una consulta a la base de datos o una comprobación de permisos en un JSON que puede llegar al cliente.

Por ejemplo, en un catálogo el Framework muestra el título, los filtros y las tarjetas. El proyecto obtiene los productos, oculta los precios restringidos y procesa «Añadir al carrito». El diseño indica dónde va cada parte. Los permisos de compra y las existencias del almacén los determina el proyecto.

El renderizador recibe un Document completo y no solicita datos adicionales mientras genera el resultado. Por eso puede reproducirlo tanto en el navegador como en el servidor (consulta [El renderizador trabaja con datos ya resueltos](/es/guide/layouts/introduction/document-flow/#el-renderizador-trabaja-con-datos-ya-resueltos)).
