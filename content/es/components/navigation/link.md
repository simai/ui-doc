---
title: "Enlace"
description: "Conduce a otra página, sección o archivo y tiene el mismo aspecto en toda la interfaz."
profile: reference
---

# Enlace

:badge[sf-link]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Un enlace abre otra página, un recurso o una ubicación dentro de la página actual. Para ejecutar una acción como guardar, enviar o abrir una ventana, usa un [botón](/es/components/actions/buttons/).

## Ejemplo

:::example {id="components/link/overview" label="Enlace en el texto"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: un elemento `<a>` nativo con la clase `sf-link`, un destino real en `href` y una etiqueta en `sf-link-content`.

- Bloque `sf-link` — contenedor flex de tipo línea: la etiqueta puede colocarse dentro de un párrafo; la etiqueta larga se realiza dentro del mismo.
- La etiqueta se encuentra dentro de `sf-link-content`.
- Ícono — `<i class="sf-icon sf-link-icon" aria-hidden="true">` antes o después de la etiqueta; su tamaño coincide con la altura de la línea de enlace.
- El enlace no usa un script. El navegador se encarga de la navegación.

## Variantes

### Icono

El icono indica la dirección o el tipo de enlace. Coloca una flecha hacia atrás antes de la etiqueta y una flecha hacia delante después. Deja 4 px entre el icono y el texto. El icono tiene la misma altura que la línea circundante: 24 junto a texto de 16/24 y 20 junto a texto de 14/20. La etiqueta sigue siendo obligatoria.

:::example {id="components/link/icon" label="Icono antes o después de la etiqueta"}
:::

### En texto y en navegación

Un enlace dentro de un párrafo siempre está subrayado. En reposo, la línea usa el color del enlace al 48 %. Al pasar el puntero o pulsar, usa su intensidad completa. Dentro de una zona de navegación, un menú o una tabla (`<nav>`, `<menu>`, `role="navigation"`, `role="menu"`, `<table>` y roles similares), el texto de la opción es el enlace. El subrayado aparece al pasar el puntero o llegar con el teclado.

:::example {id="components/link/places" label="Enlace dentro del texto y en la navegación"}
:::

### Nueva pestaña

En un enlace con `target="_blank"`, el framework añade el icono `arrow_outward` a 4 px de la última palabra. Su tamaño coincide con el del texto (16 si el texto es de 16) y permanece unido a esa palabra al ajustar la línea. El lector de pantalla anuncia «se abre en una pestaña nueva» en el idioma de la página. No necesitas repetirlo en la etiqueta ni añadir otro icono. Si el enlace deja de abrir una pestaña nueva, el icono desaparece.

El marco supervisa los enlaces que aparecieron o cambiaron posteriormente. `SF.newTabLink.refresh(root)` coloca los marcadores bajo el nodo `root` inmediatamente, sin esperar, mientras que `SF.newTabLink.opensNewTab(link)` responde, determinando si el marco considera al enlace como un enlace a una pestaña nueva. Los enlaces dentro de los componentes no los modifica: el componente informa sobre la nueva pestaña de forma propia.

:::example {id="components/link/new-tab" label="Enlace que abre una pestaña nueva"}
:::

### Sobre un fondo de color

En el lugar llenado (`bg-primary` y otras rellenas), el enlace toma el color del texto de dicho lugar y permanece subrayado: lo que distingue al enlace de las palabras es la línea, no el color.

:::example {id="components/link/on-color" label="Enlace sobre una superficie con relleno"}
:::

## Estados

Al pasar el puntero, enlace adquiere el color `--sf-link-hover`, al hacer clic — `--sf-link-active`; el subrayado permanece y se convierte en color completo. Los enlaces visitados aparecen por defecto como normales. Un color especial `--sf-link-visited` incluye el atributo `data-sf-visited="on"` en el área de la página o en `<html>`. Estos estados del componente los muestra el propio.

### Desactivada

Si el destino no está disponible temporalmente, quita `href` y añade `aria-disabled="true"`. El enlace pierde el subrayado y adopta el color de texto deshabilitado. Sin `href`, el elemento `<a>` no recibe el foco ni navega, y el lector de pantalla anuncia «no disponible». La clase `disabled` por sí sola solo cambia el aspecto y el enlace seguiría funcionando. Explica el motivo junto al enlace.

:::example {id="components/link/disabled" label="Desactivada"}
:::

### Foco

Al llegar al enlace con Tab, aparece el anillo de foco mediante `:focus-visible`: 2 px de grosor, a 2 px del texto, con un radio de 4 px y el color de foco. El ejemplo usa `focus-visible`, que el CSS del componente trata igual que la pseudoclase.

:::example {id="components/link/state-focus" label="Enlace con foco"}
:::

## Accesibilidad

- La etiqueta indica el propósito del enlace: «Descripción de tarifas», y no «Aquí» ni «Más información». El lector de pantalla suele leer las referencias como una lista, sin el texto circundante.
- Oculta los iconos decorativos mediante `aria-hidden="true"`.
- Sobre la nueva pestaña de Framework informa él mismo: el signo después de las palabras y la frase oculta para el lector de pantalla. Formatea el enlace de descarga del archivo como [descarga del archivo](/es/components/actions/download-file/) — éste lo expresa por sí mismo.
- El enlace se activa con la tecla Enter; el anillo de foco dibuja el componente.
- El subrayado distingue a enlace de texto no solo por el color; no lo quite de los enlaces dentro de un párrafo.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-link` |
| Partes | `sf-link-content`, `sf-link-icon`, `sf-link__content`, `sf-link__icon` |
| Modificadores | `sf-link--navigation` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

La tabla muestra cómo se define el aspecto del componente. Los modificadores asignan valores a las variables y el componente los lee. Estas variables son internas y tanto sus nombres como su funcionamiento pueden cambiar. Para personalizar el aspecto del proyecto, usa los tokens compartidos. Para modificar en profundidad el aspecto de un componente Smart, usa su plantilla (consulta [Variables del componente](/es/guide/components/what-is/#variables-del-componente)). El valor predeterminado procede de la regla base del bloque (`.sf-link`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-link--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-link--color` | `var(--sf-place--ink, var(--sf-link))` | `color` |
| `--sf-link--gap` | `var(--sf-gap--icon-inline, var(--sf-space-1/4))` | `gap`, `margin-inline-start` |
| `--sf-link--text-decoration` | `underline` | `text-decoration-line` |
| `--sf-link-icon--size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-link :where(.sf-link__icon, .sf-link-icon)`: `1em` | `height`, `block-size`, `width`, `inline-size` |

## Véase también

- [Botones](/es/components/actions/buttons/)
