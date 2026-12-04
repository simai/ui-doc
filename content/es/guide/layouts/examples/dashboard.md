---
title: "Panel de trabajo"
description: "Un panel de trabajo se diseña como un árbol de secciones, columnas, componentes y componentes inteligentes."
---

# Panel de trabajo

Un cuadro de indicadores, un área personal o un puesto de operador pueden diseñarse como un árbol de secciones, columnas, componentes y componentes inteligentes. Primero se definen las áreas visibles y el flujo de datos. Después se incorporan los tipos cuyos contratos ya se han verificado.

Divide el panel en una sección de resumen y otra con una tabla. Las tarjetas de indicadores del resumen las proporciona el proyecto. La tabla es un componente inteligente con un [contrato declarativo](/es/guide/layouts/building/smart-component/#contrato-declarativo). Un `layout.scope` permite usar la selección de una tabla como contexto de otra (consulta [Componentes compuestos en el diseño](/es/guide/layouts/building/composite-smart-component/)). Para las partes permanentes del panel, como la cabecera, la navegación y el contenido principal, utiliza [regiones de página](/es/guide/layouts/building/slots/#regiones-de-la-página).

Así se evita concentrar en un solo componente el renderizado de la interfaz, la obtención de los datos y el control de permisos.

## Ejemplo en el navegador

Selecciona «Interfaz compuesta». El ejemplo tiene dos secciones con valores estáticos: un resumen y las últimas acciones. Incorpora las tablas o tarjetas reales como tipos registrados por separado. Mientras un tipo no esté registrado, el documento conservará una estructura que se puede validar y el proyecto podrá conectar datos a los nodos verificados.

:::internal_preview {size="tall" title="Ejemplo interactivo"}
[Abrir la demostración](/es/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.es.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.es.js" lang="javascript" title="index.js"}
:::
