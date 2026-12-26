---
title: "Diseños y composición"
description: "Cómo describir una página completa con JSON que se puede validar, construirla en el servidor o el navegador, editarla visualmente y publicarla de una sola vez."
---

# Diseños y composición

Esta parte explica cómo describir **una página completa** para poder guardarla, validarla, construirla en el servidor o el navegador, editarla con el ratón y publicarla sin que el visitante vea un resultado incompleto.

Para ello, el Framework utiliza un **diseño**: una descripción de la página en JSON que se puede validar. En el código, los diseños se agrupan bajo el nombre de **composición** (`SF.Composition` y los esquemas `simai.composition.*`).

Recipe tiene el estado `experimental` en el vocabulario del ciclo de vida de los manifiestos. El estándar está publicado, aunque su adopción en proyectos externos está pendiente.

Un ejemplo recorre toda la sección: un artículo con dos variantes de cabecera. Un único Recipe contiene la plantilla común de la página, un espacio para la cabecera y otro para el texto. Un ajuste selecciona la cabecera compacta o la ampliada. El proyecto proporciona el texto del artículo y el Framework combina todo en un Document, que después convierte en HTML.

Si construyes páginas, empieza por [Qué es un diseño y para qué sirve](/es/guide/layouts/introduction/what-is-layout/) y continúa hasta [Slots y orden](/es/guide/layouts/building/slots/). Si integras diseños con un producto y sus datos, consulta desde [Plantillas, inserciones y variantes](/es/guide/layouts/building/recipe-templates-and-variants/) hasta [Contenido y datos](/es/guide/layouts/content-and-data/). Quienes desarrollen una herramienta de edición encontrarán su capítulo en [Editor de páginas](/es/guide/layouts/editor/). Completa la guía con los [Temas de referencia](/es/guide/layouts/reference/) y los [Ejemplos](/es/guide/layouts/examples/) comentados.

## Relación con otras secciones

Los siguientes capítulos explican las funciones en las que se apoyan los diseños.

- Para los componentes que se convierten en tipos de diseño, consulta [Qué es un componente](/es/guide/components/what-is/). Para los componentes inteligentes, los componentes compuestos, las rutas y los puertos del anfitrión, consulta [Composiciones de componentes](/es/guide/smart-components/assemblies/) y [Datos del servidor](/es/guide/smart-components/data/).
- Para montar una interfaz de trabajo con fragmentos y cambiar el área de contenido sin recargar la página, consulta [Fragmentos de interfaz](/es/guide/layouts/building/interface-fragments/) y [Navegación por regiones de la página](/es/guide/layouts/building/region-navigation/).
- Las utilidades que dan forma al HTML generado se describen en [Distribución](/es/guide/utilities/layout/).
- Para fijar o actualizar una versión, consulta [Cómo fijar una versión](/es/guide/connection/versions/) y [Cómo actualizar un proyecto](/es/guide/connection/updating/#actualizar-un-proyecto).
- Para situar Composition Recipe entre los demás estándares, consulta [Recipe (`simai.composition-recipe`)](/es/guide/standards/map/). Para las comprobaciones y el trabajo con IA, consulta [Cómo se comprueba el Framework](/es/guide/standards/framework-checks/) y [Trabajar con IA](/es/guide/standards/ai/).

## Capítulos

- [Introducción a los diseños](/es/guide/layouts/introduction/)
- [Construir un diseño](/es/guide/layouts/building/)
- [Contenido y datos](/es/guide/layouts/content-and-data/)
- [Editor de páginas](/es/guide/layouts/editor/)
- [Temas de referencia](/es/guide/layouts/reference/)
- [Ejemplos de diseños](/es/guide/layouts/examples/)
