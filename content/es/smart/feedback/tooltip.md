---
title: "Información sobre herramientas"
description: "Dibuja una ayuda breve con texto, descripción y flecha. El componente que la utiliza controla cuándo aparece."
---

# Información sobre herramientas

:badge[sf-tooltip]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2}

La información sobre herramientas muestra texto breve junto a otro elemento, como el valor de un control deslizante, la explicación de una cifra o un atajo de teclado. El componente que la utiliza, por ejemplo, el [Selector de intervalo](/es/smart/forms/range-slider/), decide cuándo mostrarla y dónde colocarla.

[Información sobre herramientas](/es/components/overlays-media/tooltip/) describe las clases que permiten abrir la ayuda al pasar el puntero o enfocar un botón o campo.

## Ejemplo

:::example {id="smart-components/tooltip/overview" label="Superficies de la ayuda"}
:::

## Marcado

Asigna un texto a la superficie:

```html
<sf-tooltip appearance="dark" arrow="bottom-center" text="Guardar cambios"
  supporting-text="Ctrl + S"></sf-tooltip>
```

`text` contiene el texto principal y `supporting-text` una explicación o atajo. Utiliza una o dos frases breves. Los slots `text` y `supporting-text` permiten sustituir las líneas con marcado. `content` sustituye todo el contenido y `tail` la flecha.

## Variantes

### Apariencia

`appearance` · Predeterminado: `dark` · [Referencia](#atributos)

`appearance` elige la superficie: `dark` (predeterminada) es oscura y ofrece contraste sobre distintos fondos. `light` es clara, elevada y sin borde. Funciona sobre fondos oscuros o coloreados, pero puede perderse sobre un fondo claro.

:::example {id="smart-components/tooltip/appearance" label="Superficies clara y oscura"}
:::

El tamaño se mantiene para todos los controles: texto de 12/16 y espaciado de 4 × 8 px. El antiguo atributo `size` carece de efecto visual. Hasta el 1 de enero de 2027, un valor distinto de `1/3` se registra en `SF.deprecations`.

### Posición de la flecha

`arrow` · Predeterminado: `none` · [Referencia](#atributos)

`arrow` sitúa la flecha para indicar dónde está el elemento. `bottom-center`, `bottom-inline-start` y `bottom-inline-end` la colocan en la parte inferior de la superficie, `top-center` arriba y `inline-start` y `inline-end` al inicio o final de la línea. `none` (predeterminado) la oculta.

:::example {id="smart-components/tooltip/arrow" label="Posiciones de la flecha"}
:::

## Comportamiento

### Ayuda junto a un elemento

El control decide cuándo mostrar la ayuda al recibir el puntero o el foco. Un [Botón con icono](/es/smart/actions/icon-buttons/#atributos) ya muestra su nombre mediante la ayuda de SIMAI Framework y el atributo `tooltip`. Para otros controles, crea una superficie con las clases `sf-tooltip` de [Información sobre herramientas](/es/components/overlays-media/tooltip/) y asóciala mediante `data-tooltip` y `aria-describedby`.

## Accesibilidad

- La ayuda complementa el nombre accesible. `aria-label` da nombre al botón con icono y `aria-describedby` lo asocia con la explicación.
- El componente que muestra la ayuda debe relacionarla con el control: añade `role="tooltip"` a la superficie y su `id` al atributo `aria-describedby` del control.
- La superficie queda fuera del foco. Para enlaces, botones o campos utiliza un [Panel emergente](/es/smart/overlays/popover/) o un diálogo.
- Omite `aria-expanded` y `aria-haspopup` en el control que activa la ayuda. La ayuda es una descripción contextual.
- La flecha es decorativa y se oculta al lector de pantalla.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `appearance` | cadena | `dark` | `light`, `dark` | Aspecto de la superficie. dark es la opción predeterminada, oscura y con contraste. light es una superficie clara y elevada. |
| `size` | cadena | `1/3` | `1/3`, `1/2`, `1`, `2`, `3` | Antiguo atributo sin efecto visual (C160 (3), hasta el 1 de enero de 2027). Todas las ayudas usan texto de 12/16 y espaciado de 4 × 8. Un tamaño distinto de `1/3` se registra en `SF.deprecations`. |
| `arrow` | cadena | `none` | `none`, `top-center`, `bottom-center`, `inline-start`, `inline-end`, `bottom-inline-start`, `bottom-inline-end` | Posición lógica de la flecha. |
| `text` | cadena | vacío | — | Texto principal breve. |
| `supporting-text` | cadena | vacío | — | Descripción adicional opcional. |
| `shortcut` | cadena | vacío | — | Atajo de teclado del botón, como mod+b o shift+/. Se representa después de la etiqueta mediante teclas discretas del componente kbd. |

#### Comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre de la plantilla. |
| `root-class` | cadena | vacío | — | Clases CSS personalizadas para el panel. |
| `root-style` | cadena | vacío | — | Estilos personalizados para el elemento renderizado, por ejemplo, `max-width: 20rem`. |

Cada atributo tiene una propiedad de igual nombre en camelCase, por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

No expone métodos públicos.

### Actividad

El componente solo emite los eventos comunes del elemento base, descritos en [Modelo de componentes](/es/guide/smart-components/model/#interfaz-base).

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-tooltip>`, contrato `smart.tooltip`, versión `1.5.5` |
| Distribución | Versión de SIMAI Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Publicado y utilizado en productos. |
| Antes de cargar el código | No reserva espacio. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se anuncia como ayuda contextual con un nombre definido por el componente. `Esc` cierra la ayuda abierta y conserva el foco. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/tooltip` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-tooltip` |

## Véase también

- [Información sobre herramientas](/es/components/overlays-media/tooltip/): variante basada en clases para puntero y teclado.
- [Panel emergente](/es/smart/overlays/popover/): superficie con contenido interactivo.
