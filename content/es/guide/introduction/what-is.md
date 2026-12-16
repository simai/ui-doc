---
title: "Qué es SIMAI Framework"
description: "Qué es SIMAI Framework, a quién va dirigido y qué problemas resuelve."
---

# Qué es SIMAI Framework

SIMAI Framework reúne piezas de interfaz diseñadas para trabajar juntas: tokens, utilidades, componentes, componentes Smart y diseños. Esta página describe a quién sirve y qué aporta.

## Qué es SIMAI Framework

**SIMAI Framework** es un framework de frontend para crear interfaces web coherentes y adaptables. Proporciona un lenguaje común de interfaz: tokens de diseño, utilidades CSS, componentes, componentes Smart y una forma de describir las páginas mediante datos.

Framework se distribuye compilado. El proyecto enlaza una hoja de estilos y un script y escribe el marcado con clases y etiquetas de Framework. El Loader detecta las piezas presentes en cada página y carga sus estilos y scripts. No hace falta compilar el CSS en cada instalación.

Está pensado para:

- **Quienes maquetan y desarrollan interfaces**, que pueden construir páginas con clases y elementos existentes sin redefinir cada espacio, color o botón.
- **Quienes desarrollan servidores y CMS**, que pueden separar la interfaz del servidor y actualizarla sin editar las plantillas de cada sitio.
- **Diseñadores**, que encuentran en el código los mismos valores de los diseños, como escalas de tamaños, colores y temas.
- **Herramientas de IA**, que disponen de descripciones legibles por máquinas para utilizar cada pieza según su contrato.

Framework funciona igual en una página estática, en una aplicación web o dentro de un CMS. Solo necesita HTML, CSS y JavaScript en el navegador.

## Qué problemas resuelve

Framework proporciona una capa de interfaz con reglas comunes, una distribución central y documentación que pueden utilizar tanto las personas como las herramientas de IA. Esto aporta cuatro ventajas concretas.

1. **Un sistema de interfaz común.** Tokens, utilidades, componentes, componentes Smart y diseños utilizan los mismos tokens, convenciones de nombres y opciones de configuración. Un botón, un campo y una lista del mismo tamaño quedan alineados porque usan un mismo nivel de la escala compartida. Consulta [Una escala de tamaños común](/es/guide/size-and-type/size-ladder/).
2. **Distribución central y actualizaciones con una versión fijada.** La implementación forma parte de la distribución y el proyecto especifica una [versión](/es/guide/introduction/structure/#versiones) concreta. Una actualización se aplica a todos los lugares donde se utiliza el elemento. Los cambios que exigen modificar el proyecto quedan registrados en el historial. Consulta [Ciclo de vida de los cambios y compatibilidad](/es/guide/connection/change-lifecycle/) y [Actualizar un proyecto](/es/guide/connection/updating/#actualizar-un-proyecto).
3. **Responsabilidades separadas.** El proyecto indica *qué* necesita mediante clases, etiquetas, opciones y datos. Framework define *cómo* se presenta y se comporta el elemento. Las reglas de negocio, los datos y los permisos corresponden al proyecto. Consulta [Framework y el proyecto](/es/guide/introduction/framework-and-project/).
4. **Contratos que sirven a las personas y a la IA.** Cada componente Smart tiene un manifiesto, los cambios se registran en un historial, las distribuciones tienen registros de versión y los diseños cuentan con esquemas JSON. Las personas consultan la guía; las herramientas de IA y las comprobaciones utilizan los contratos para aplicar las reglas de Framework. Consulta [Trabajar con IA](/es/guide/standards/ai/#trabajar-con-ia).

## Ejemplo

Una tarjeta de producto se puede crear con tokens, utilidades y componentes convencionales. Si elegir una variante debe cambiar su precio y disponibilidad, añade un componente Smart. El proyecto sigue siendo responsable de obtener los datos y comprobar los permisos.

:::internal_preview {size="tall" title="Tarjetas de catálogo con distintos niveles de Framework"}
[Abrir la demostración](/es/demos/guide/product-block/)
:::
