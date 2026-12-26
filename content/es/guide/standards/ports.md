---
title: "Puertos y baterías de pruebas"
description: "Cómo se declara un puerto del anfitrión, qué incluyen sus pruebas de conformidad, para qué sirve el anfitrión de referencia y qué puertos se han publicado."
---

# Puertos y baterías de pruebas

Un **puerto del anfitrión** define la interfaz entre un componente compuesto dinámico y la aplicación. Gracias a él, una aplicación escrita en cualquier lenguaje puede saber de antemano qué datos acepta el componente, qué operaciones solicita y cómo demostrar mediante pruebas que implementa esa interfaz.

## Declaración de un puerto

Cada puerto tiene un archivo `port.json` en los contratos de Core. Cada versión ocupa un directorio con su batería de pruebas: `src/core/contracts/ports/<puerto>/<versión>/` en el código fuente y `distr/core/contracts/ports/<puerto>/<versión>/` en la distribución `ui`. Framework distribuye los puertos y sus pruebas, incluidos los que utilizan los componentes de productos. El archivo del puerto contiene:

- **Capacidades.** Partes opcionales del puerto que el anfitrión puede habilitar para cada instancia.
- **Datos.** Esquemas cerrados que definen las entradas que acepta el componente.
- **Intenciones.** Solicitudes del componente y respuestas posibles del anfitrión: operación aplicada, conflicto con la revisión actual, denegación con motivo o función no disponible.
- **Configuración.** Capas de ajustes que se guardan.
- **Pruebas de conformidad** (`conformance`). Referencia a la batería, su hash y el número de casos.
- **Compatibilidad.** Versiones del puerto compatibles con esta.

Un esquema específico define el formato de la declaración (`simai.composite.host-port`). Junto a `port.json` se encuentran el inventario de las pruebas en `kit/manifest.json` y los casos en `kit/cases/`. Por ejemplo, la versión 1.12.0 del puerto de vistas de datos incluye `distr/core/contracts/ports/simai.dataview-port/1.12.0/port.json` y `distr/core/contracts/ports/simai.dataview-port/1.12.0/kit/manifest.json`.

## Pruebas de conformidad

Una **batería de pruebas de conformidad** (conformance kit) reúne datos de ejemplo, las intenciones que emite el componente y las respuestas esperadas del anfitrión, incluidos los conflictos, las denegaciones y las operaciones prohibidas.

La batería **es independiente del transporte**: describe datos y respuestas sin imponer direcciones ni formatos de transmisión. Puede pasarla un anfitrión en cualquier lenguaje, como una aplicación PHP, un servidor Node o un doble de prueba.

Reglas para la aplicación:

- Es obligatorio pasar la batería de una versión del puerto antes de declarar que se admite esa versión.
- Es obligatorio registrar la versión de la batería, la revisión de la aplicación y el resultado.

## Anfitrión de referencia

El **anfitrión de referencia** es una pequeña implementación incluida en las pruebas del componente. Su responsable, Framework o el producto, la utiliza para pasar la batería y detectar los fallos de la interfaz antes de que afecten al producto. Un caso que el anfitrión de referencia no supera tampoco es exigible al producto.

El control del responsable del componente también comprueba:

- la declaración del puerto frente a su esquema;
- los bytes del puerto frente a la copia fijada en el manifiesto;
- cada intención frente al evento que declara el componente;
- el hash de la batería frente a su contenido.

## Puertos disponibles

Están publicados los puertos de vistas de datos (`simai.dataview-port`), vistas de propiedades (`simai.property-view-port`), navegación de administración (`simai.admin-navigation-port`), chat (`simai.chat-port`) y búsqueda (`simai.search-port`). Los cuatro primeros sirven a componentes inteligentes compuestos de productos (véase [Paquetes de componentes de productos](/es/guide/introduction/structure/#paquetes-de-componentes-de-productos)). El de búsqueda sirve a [`sf-search`](/es/smart/composite/search/#su-fuente-de-resultados), incluido en la distribución de Framework. Los puertos y sus pruebas forman parte de Framework para que cada aplicación pueda implementar y verificar su anfitrión con el contrato abierto. Cada versión del puerto incluye su propia batería. Consulta las versiones vigentes en [Niveles de los estándares](/es/guide/standards/map/#niveles-de-los-estándares). Todas las versiones publicadas se encuentran en `distr/core/contracts/ports/<puerto>/<versión>/` de la distribución `ui`.

El puerto del anfitrión es un adaptador de datos. Los puertos de enrutamiento de la composición cumplen otra función: transportan valores tipados entre componentes. Véanse [Roles y conexiones](/es/guide/smart-components/assemblies/#roles-y-conexiones) y [Componente compuesto en el diseño](/es/guide/layouts/building/composite-smart-component/).

## Véase también

- [Puerto del anfitrión (`simai.composite-host-port`)](/es/guide/standards/map/#puerto-del-anfitrión-simai-composite-host-port) detalla los requisitos del estándar.
- [Datos del servidor](/es/guide/smart-components/data/) describe los puertos del anfitrión en los componentes inteligentes.
- [Cómo verifica un proyecto su uso de Framework](/es/guide/standards/project-checks/) explica cómo demostrar que el proyecto admite un puerto.
