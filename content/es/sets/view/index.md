---
title: "Vistas de datos"
description: "El conjunto view muestra los registros de la aplicación en tablas, fichas, tableros, tarjetas y calendarios mediante un mismo puerto de datos."
---

# Vistas de datos

El conjunto `view` presenta pedidos, productos, tareas, usuarios y otros registros. La aplicación conserva los datos, los permisos y la responsabilidad de guardar. Los componentes consultan el puerto `simai.dataview-port` y muestran la respuesta. El atributo `layout` de `<sf-view>` permite presentar una misma colección como tabla, tablero, tarjetas o calendario.

| Tarea | Componente |
| :--- | :--- |
| Muchos registros en el servidor con búsqueda, filtros, ordenación y paginación | [`<sf-view>`](/es/sets/view/view/) con una [tabla](/es/sets/view/table/) en su interior |
| Registros en columnas de estado. Arrastrar una tarjeta cambia el valor del campo. | [Tablero](/es/sets/view/board/), `layout="board"` |
| Registros con imágenes en una cuadrícula | [Tarjetas](/es/sets/view/cards/), `layout="cards"` |
| Registros en el día correspondiente a su fecha | [Calendario](/es/sets/view/calendar/), `layout="calendar"` |
| Un registro con campos para consultar y editar | [Ficha de registro](/es/sets/view/properties/) |

La lista y la tabla sencillas funcionan sin puerto y forman parte de SIMAI Framework: [Lista](/es/smart/content/list/) y [tablas con utilidades](/es/utilities/tables/).

## Conexión

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view"></script>
```

Los ejemplos interactivos de esta sección usan la versión indicada en «Versión del conjunto», donde también se enumeran las versiones de sus componentes.

## Páginas

- [Vista](/es/sets/view/view/): `<sf-view>` consulta los registros mediante el puerto de datos y permite buscar, filtrar, ordenar, paginar y elegir una presentación.
- [Tabla](/es/sets/view/table/): `<sf-view-table>` dentro de `<sf-view>` muestra columnas, filas, acciones, selección, configuración de columnas y páginas.
- [Ficha de registro](/es/sets/view/properties/): `<sf-view-properties>` permite consultar y editar los campos de un registro por secciones con una sola revisión.
- [Tablero](/es/sets/view/board/): `<sf-view-board>` agrupa los registros en columnas según un campo. Mover una tarjeta modifica su valor.
- [Tarjetas](/es/sets/view/cards/): `<sf-view-cards>` muestra una cuadrícula con portada, título y hasta cuatro campos por tarjeta.
- [Calendario](/es/sets/view/calendar/): `<sf-view-calendar>` coloca los registros en su fecha y ofrece vistas de mes, semana, día y lista.

## Versión del conjunto

Datos del catálogo de versiones `@simai-studio/sets` y del manifiesto del conjunto.

- Versión: **1.20.1**, entrega `view-576ff3348e33` del 28/11/2026, compilada con SIMAI Framework `ui-4f5678e8c0ed` (núcleo `>=1.69.0`).
- Componentes: `sf-view` 1.41.1, `sf-view-table` 1.40.1, `sf-view-properties` 1.33.1, `sf-view-flow` 1.3.2 (preliminar), `sf-view-board` 1.5.2 (preliminar), `sf-view-cards` 1.5.4 (preliminar), `sf-view-calendar` 1.3.3 (preliminar).
- Paquete npm: `@simai-studio/view`. Declaración en la página: `data-sf-sets="view"`.
- Licencia Pro: gratuita para pequeñas empresas y para uso no comercial. Los demás usos requieren una licencia comercial de SIMAI.
