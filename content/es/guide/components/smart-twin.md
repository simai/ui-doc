---
title: "El componente y su equivalente Smart"
description: "Cómo se relacionan un componente y su equivalente Smart, y cuál utilizar en cada caso."
---

# El componente y su equivalente Smart

Muchos componentes tienen un equivalente Smart: `.sf-button` y `<sf-button>`, `.sf-input` y `<sf-input>`. Ambos comparten la apariencia. La elección depende de cómo se genera el marcado y del comportamiento que necesitas.

El componente Smart **genera las mismas clases**. Por ejemplo, `<sf-button appearance="outline" scheme="primary" size="1">` crea internamente `<button class="sf-button sf-button--outline sf-button--primary sf-button--size-1">`. La regla de Loader del botón Smart declara como dependencia el botón convencional, que proporciona los estilos.

Esto tiene tres consecuencias:

- El botón Smart y el botón escrito en el marcado tienen la misma apariencia. Cambiar el tema afecta a ambos.
- Las opciones comparten nombres: el modificador `sf-button--outline` y el atributo `appearance="outline"` seleccionan el mismo aspecto.
- Las correcciones de estilo se aplican una sola vez en el componente convencional.

Para elegir:

| Necesidad | Opción |
|:---|:---|
| Solo apariencia, con marcado generado en el servidor o en una plantilla del proyecto | Componente convencional |
| Estado, eventos, datos o interacción de teclado más compleja que la nativa | Componente Smart |
| Formulario enviado por el navegador | Campos convencionales. Utiliza Smart cuando necesites su comportamiento |

Para la implementación, consulta [Componentes Smart](/es/guide/smart-components/).

**Véase también:** [Opciones comunes de los componentes](/es/guide/components/settings/#opciones-compartidas-de-los-componentes) describe la configuración. [Componentes Smart](/es/guide/smart-components/) explica el funcionamiento de sus equivalentes Smart.
