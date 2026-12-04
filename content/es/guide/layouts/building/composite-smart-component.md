---
title: "Componentes compuestos en el diseño"
description: "Un componente inteligente compuesto se incorpora como tipo con slots respaldados por su implementación y se conecta a otros mediante `layout.scope`."
---

# Componentes compuestos en el diseño

Un componente inteligente compuesto reúne varios componentes inteligentes en un mismo flujo (consulta [Composiciones de componentes](/es/guide/smart-components/assemblies/)). En el diseño se presenta como un tipo con slots respaldados por su implementación. Por ejemplo, puede ofrecer posiciones para la barra de herramientas, el contenido y la paginación.

Puedes **conectar componentes compuestos sin escribir código del proyecto** mediante un padre común `layout.scope`. Sus rutas llevan la salida de un componente a la entrada de otro. Por ejemplo, las filas seleccionadas en una tabla se convierten en el contexto de otra, que pasa al estado de carga y emite una intención para pedir datos a la aplicación. Consulta [Roles y conexiones](/es/guide/smart-components/assemblies/) y [Datos del servidor](/es/guide/smart-components/data/) para los detalles de rutas, puertos tipados y respuestas.

En el diseño, una ruta solo identifica **extremos y puertos publicados**. La validación del documento rechaza las rutas a puertos inexistentes o con tipos incompatibles (consulta [Tipos de valor de las rutas](/es/guide/layouts/reference/value-types/)). Un componente compuesto colocado en una región con nombre junto a otros se denomina [fragmento de interfaz](/es/guide/layouts/building/interface-fragments/).

Un slot del componente compuesto solo forma parte del contrato si lo respaldan la implementación y una prueba. Si no figura en el manifiesto, se obtiene `slot_unknown` (consulta [Reglas de los slots](/es/guide/layouts/building/slots/#reglas-de-los-slots)). Flujos reutilizables, como una tabla con filtros o un asistente por pasos, se pueden convertir en componentes compuestos. Para una página única cuyas partes no constituyen un componente reutilizable, utiliza tipos integrados y bloques.
