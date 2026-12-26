---
title: "Guía"
description: "Primeros pasos con SIMAI Framework: un ejemplo que combina todos los niveles, recorridos según la tarea y un mapa de la guía."
---

# Guía

Esta guía explica cómo está diseñado SIMAI Framework y por qué: qué niveles lo forman, cómo cargarlos y cómo funcionan juntos. Las referencias contienen las listas completas de clases, tokens y opciones.

## Ejemplo

La siguiente tarjeta de pedido combina todos los niveles que se explican en la guía.

:::example {id="guide/order-card" label="Tarjeta de pedido"}
:::

Observa cómo se construye:

1. **Tokens y tema.** El fondo de la tarjeta, el borde, el color del texto y el redondeo utilizan los roles `--sf-surface-card`, `--sf-outline-variant`, `--sf-on-surface-variant` y `--sf-radius--surface`. En el tema oscuro se conserva el marcado y cambian los valores de los roles. Consulta [Tokens, color y temas](/es/guide/colour/).
2. **Utilidades.** Las clases `flex`, `flex-wrap`, `gap-1` y `gap-2` controlan la disposición y el espacio entre elementos. Cada clase corresponde a una propiedad. Consulta [Utilidades y disposición](/es/guide/utilities/).
3. **Componentes basados en clases.** La tarjeta es un `<article>` normal con `sf-card`. El botón «Enviar» es un `<button>` normal con `sf-button`, sin comportamiento propio añadido. Consulta [Componentes](/es/guide/components/).
4. **Componentes Smart.** La etiqueta «Pagado», el campo de comentario y el botón «Editar pedido» son elementos personalizados `<sf-tag>`, `<sf-input>` y `<sf-button>`, con estado y eventos. Consulta [Componentes Smart](/es/guide/smart-components/).

La página solo carga el núcleo. Loader detecta sus clases y etiquetas y carga los módulos necesarios. Para crear una página así desde cero, sigue la guía de [inicio rápido](/es/guide/introduction/quick-start/).

## Por dónde empezar

| Tu tarea | Punto de partida |
|:---|:---|
| Crear una primera página, cargar Framework desde una CDN y ver el resultado | [Inicio rápido](/es/guide/introduction/quick-start/) |
| Maquetar con clases: disposición, espaciado, color y texto sin CSS propio | [Utilidades y disposición](/es/guide/utilities/) |
| Construir una interfaz con botones, campos, listas y ventanas | [Componentes](/es/guide/components/) |
| Crear un componente Smart con propiedades, plantillas, eventos y manifiesto | [Componentes Smart](/es/guide/smart-components/) |
| Representar una página como datos para un CMS o editor | [Diseños y composición](/es/guide/layouts/) |
| Actualizar un proyecto existente y adoptar los nombres canónicos | [Actualizar un proyecto](/es/guide/connection/updating/) |

## Mapa de la guía

Las secciones avanzan de lo sencillo a lo complejo. Cada una se apoya en las anteriores.

| Sección | Contenido |
|:---|:---|
| [Introducción](/es/guide/introduction/) | Qué es Framework, sus niveles, sus responsabilidades frente a las del proyecto y primeros pasos |
| [Instalación y actualización](/es/guide/connection/) | Loader, paquetes, CDN, archivos propios, versiones fijadas y ciclo de vida de los cambios |
| [Tokens, color y temas](/es/guide/colour/) | Primitivas y roles, paletas, transparencia, contraste, temas y capas de la cascada |
| [Tamaño, espacio, texto y forma](/es/guide/size-and-type/) | Escala de tamaños, espaciado, tipografía, bordes, radios, foco y dirección de escritura |
| [Utilidades y disposición](/es/guide/utilities/) | Sintaxis de las utilidades, valores, condiciones y disposición |
| [Componentes](/es/guide/components/) | Anatomía, configuración, tamaños, estados y controles de formulario |
| [Componentes Smart](/es/guide/smart-components/) | Elementos personalizados: propiedades, plantillas, eventos, estados y manifiesto |
| [Conjuntos de componentes](/es/sets/) | Componentes Smart listos para tareas concretas, carga en una línea, versiones y licencia |
| [Diseños y composición](/es/guide/layouts/) | La página como datos: documento, bloques, fuentes de datos y editor |
| [Accesibilidad](/es/guide/accessibility/) | Qué resuelve Framework, pautas WCAG y legislación, lista de comprobación para autores, preferencias de visualización y modelo de declaración |
| [Estándares, calidad e IA](/es/guide/standards/) | Requisitos, comprobaciones de Framework y del proyecto, y uso de IA |
| [Glosario](/es/guide/glossary/) | Terminología de la guía |

## Cómo leer estas páginas

- La guía explica cómo funciona el sistema. Las referencias de [Utilidades](/es/utilities/), [Componentes](/es/components/) y [Componentes Smart](/es/smart/) enumeran todas las clases, tokens, opciones y eventos. La guía evita cifras que cambian con cada versión.
- Antes de cada ejemplo se explica qué muestra. Después se señala qué observar. Los ejemplos incluyen código completo y funcional.
- Los términos se definen al aparecer por primera vez y se recogen en el [glosario](/es/guide/glossary/). Las reglas indican qué es obligatorio, qué está prohibido y qué se recomienda. La guía utiliza nombres canónicos. Consulta los nombres obsoletos en [Ciclo de vida de los cambios](/es/guide/connection/change-lifecycle/).

## Próximos pasos

- [Inicio rápido](/es/guide/introduction/quick-start/): crea tu primera página sin herramientas de compilación.
- [Niveles de Framework](/es/guide/introduction/levels/): elige el nivel adecuado para tu tarea.
- [Referencia de componentes](/es/components/): consulta los componentes disponibles.
- [Glosario](/es/guide/glossary/): consulta los términos de la guía.
