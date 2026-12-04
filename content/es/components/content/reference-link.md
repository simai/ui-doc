---
title: "Enlace de referencia"
description: "Muestra la etiqueta junto con la ruta, origen o otra explicación breve."
profile: reference
---

# Enlace de referencia

:badge[sf-reference-link]{variant=outline scheme=on-surface size=1/2} :badge[1.4.3]{variant=outline scheme=on-surface size=1/2}

Un enlace de referencia muestra el destino con una breve explicación, como una ruta, una fuente o un identificador de registro. Toda la tarjeta es pulsable. Para un enlace de texto sin explicación, usa un [enlace](/es/components/navigation/link/).

## Ejemplo

:::example {id="components/reference-link/overview" label="Enlace de referencia con ruta"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo. Las partes se anidan así: `sf-reference-link` → `sf-reference-link__main` con el icono `sf-reference-link__icon` y el enlace `sf-reference-link__link`, seguidos de la ruta o el número de registro `sf-reference-link__meta`. También se admiten los nombres anteriores `sf-reference-link-left` y `sf-reference-link-text`.

- Link — etiqueta real `<a href>`; su área de clic se extiende a toda la tarjeta.
- El icono y el texto de ayuda son opcionales. El icono es decorativo: `aria-hidden="true"`.
- Este componente no tiene su propio JavaScript.

## Variantes

### Tamaño

`sf-reference-link--size-1/2` · [Referencia](#clases)

Sin una clase de tamaño, se muestra una tarjeta para una columna. La ruta o el número de registro ocupa una sola línea de nivel 1/2, con color atenuado y alineada con el comienzo del nombre. Un nombre largo ocupa hasta dos líneas y se trunca con puntos suspensivos. `sf-reference-link--size-1/2`, `--size-1` y `--size-2` disponen el enlace y la explicación en la misma fila y ajustan el texto y el espaciado a los campos del mismo nivel.

:::example {id="components/reference-link/sizes" label="Tamaños del enlace de referencia"}
:::

### Alineación con el texto

`sf-reference-link--line-1/2` · [Referencia](#clases)

`sf-reference-link--line-1/2`, `--line-1` y `--line-2` eliminan los márgenes internos y colocan el enlace en una sola línea con la altura del texto del mismo nivel de tamaño — para el enlace dentro del texto o en una lista.

:::example {id="components/reference-link/line" label="Alineación con el texto"}
:::

### Sin borde

`sf-reference-link--plain` · [Referencia](#clases)

`sf-reference-link--plain` Elimina el borde, fondo y márgenes y reduce el enlace en texto. Usarlo allí donde el enlace ya esté dentro de su borde — en el campo de registro o en la celda de tabla: la segunda cuadrícula se leería como un control independiente. No coloque la iconografía con flecha en ese lugar.

:::example {id="components/reference-link/plain" label="Enlace con y sin borde"}
:::

### En el texto

`sf-reference-link--inline` · [Referencia](#clases)

`sf-reference-link--inline` en la raíz `<span>` integra el enlace en una oración: adopta el tamaño del texto y se ajusta con él al ancho disponible, sin borde ni espaciado interior. Coloca el icono y la primera palabra del nombre dentro de `sf-reference-link__start` sin un espacio entre ambos para que el icono no quede solo al final de una línea estrecha. En el texto, el nombre `sf-reference-link__label` siempre aparece subrayado y el número `sf-reference-link__number` tiene un color atenuado y se mantiene en una sola línea. En una tarjeta o fila, el subrayado solo aparece al pasar el puntero o al navegar con el teclado. El enlace dentro del texto solo usa el color de enlace visitado dentro de `data-sf-visited="on"`.

:::example {id="components/reference-link/inline" label="Enlace de referencia dentro del texto"}
:::

## Estados

Hover y clic en la tarjeta muestra el elemento: el fondo y el borde cambian de color.

### Destino eliminado o sin acceso

`sf-reference-link--gone` · [Referencia](#clases)

Si la entrada se eliminó o no hay acceso a ella, los enlaces no existen: el root obtiene `sf-reference-link--gone`, la iconografía — `link_off`, y después del nombre en `sf-reference-link__reason` aparece la causa ("eliminada", "no hay acceso"). Las palabras y la iconografía tienen color desvanecido.

:::example {id="components/reference-link/gone" label="Registro remoto y registro sin acceso"}
:::

### Desactivada

La clase `disabled` o `aria-disabled="true"` silencia la tarjeta. En lugar de `<a>` coloque un elemento no interactivo sin `href`: la clase no impide el enlace.

:::example {id="components/reference-link/state-disabled" label="Desactivada"}
:::

### Foco

Al presionar las teclas Tab, el anillo de foco cubre toda la tarjeta, no solo el texto del enlace. En el ejemplo, el enfoque se muestra con la clase `focus-visible` en el enlace, que CSS lee igual que `:focus-visible`.

:::example {id="components/reference-link/state-focus" label="Enlace de referencia con foco"}
:::

## Accesibilidad

- El texto del enlace indica su destino. La ruta que aparece como explicación no sustituye al nombre accesible.
- El enlace abre en una pestaña nueva `rel="noopener"`, después de las palabras se coloca el signo `<i class="sf-reference-link__tab sf-icon" aria-hidden="true">arrow_outward</i>` y las palabras ocultas para el ojo `sf-reference-link__tab-words` «(se abrirá en una pestaña nueva)» para el lector de pantalla. El componente Smart los escribe él mismo.
- Link inaccesible — no es un enlace: sin `href` no obtiene enfoque.
- En modo de alta contraste, el anillo de foco toma el color del sistema para resaltado.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-reference-link` |
| Partes | `sf-reference-link-left`, `sf-reference-link-text`, `sf-reference-link__copy`, `sf-reference-link__icon`, `sf-reference-link__label`, `sf-reference-link__link`, `sf-reference-link__main`, `sf-reference-link__meta`, `sf-reference-link__number`, `sf-reference-link__reason`, `sf-reference-link__start`, `sf-reference-link__tab`, `sf-reference-link__tab-words` |
| Modificadores | `sf-reference-link--copy`, `sf-reference-link--gone`, `sf-reference-link--inline`, `sf-reference-link--line-1`, `sf-reference-link--line-1/2`, `sf-reference-link--line-2`, `sf-reference-link--plain` |
| Tamaños | `sf-reference-link--size-1`, `sf-reference-link--size-1/2`, `sf-reference-link--size-2` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-reference-link`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-reference-link-background-color` | Fondo de la tarjeta en reposo. Los estados de puntero, pulsación y deshabilitado tienen sus propios fondos. | `transparent` |
| `--sf-reference-link-border-color` | Borde de la tarjeta en reposo. Los estados de puntero y deshabilitado tienen sus propios bordes. | `var(--sf-outline-variant)` |
| `--sf-reference-link-radius` | Redondeo de los bordes de la tarjeta. | `var(--sf-radius--ui)` |
| `--sf-reference-link-link-color` | Color del enlace. | `var(--sf-link)` |
| `--sf-reference-link-padding-inline` | Espacio al principio y al final de la tarjeta; sin `plain`. | `var(--sf-space-1)`; depende del tamaño, línea, apariencia |
| `--sf-reference-link-padding-block` | Margen superior y inferior respecto al contenido de la tarjeta; en `plain` no hay ninguno. | `var(--sf-space-1)`; depende del tamaño, línea, apariencia |
| `--sf-reference-link-gap` | Distancia entre el enlace y el texto posterior. | `var(--sf-space-1)`, depende del tamaño y de line |

```css
.sf-reference-link {
  --sf-reference-link-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-reference-link`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-reference-link--accent` | `var(--sf-primary)` | `color` |
| `--sf-reference-link--background-color` | `var(--sf-reference-link-background-color, transparent)` | `background-color` |
| `--sf-reference-link--border-color` | `var(--sf-reference-link-border-color, var(--sf-outline-variant))` | `border-color` |
| `--sf-reference-link--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-reference-link.sf-reference-link--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-reference-link--gap` | `var(--sf-space-1)` | `gap`, `padding-inline-end` |
| `--sf-reference-link--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-reference-link.sf-reference-link--size-1/2`: `var(--sf-text-height-1/2)` | `line-height`, `height`, `block-size`, `width`, `inline-size`, `font-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `padding-inline-start` |
| `--sf-reference-link--link` | `var(--sf-link)` | `color` |
| `--sf-reference-link--main-gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-reference-link.sf-reference-link--line-1/2`: `var(--sf-space-1/4)` | `gap`, `padding-inline-start` |
| `--sf-reference-link--padding-block` | `calc((var(--sf-ui-3--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-px))` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-reference-link--padding-inline` | `var(--sf-space-1)` | `padding-inline`, `padding-inline-end`, `inset-inline-end` |

## Véase también

- [Enlace](/es/components/navigation/link/)
- [Enlace de referencia (componente Smart)](/es/smart/content/reference-link/)
