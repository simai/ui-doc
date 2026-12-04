---
title: "Esqueleto de carga"
description: "Reserva el espacio del contenido con figuras de la misma forma mientras se cargan los datos."
---

# Esqueleto de carga

:badge[sf-skeleton]{variant=outline scheme=on-surface size=1/2} :badge[1.3.3]{variant=outline scheme=on-surface size=1/2}

El esqueleto de carga reserva el espacio del contenido mediante figuras grises para las líneas de texto, los avatares, las imágenes o las tarjetas. El lector ve la disposición desde el principio y la página conserva su posición cuando llegan los datos. Para esperar sin conocer la disposición, usa un [Indicador de carga](/es/smart/feedback/spinner/). Si conoces el porcentaje completado, usa una [Barra de progreso](/es/smart/feedback/progress-bar/).

El componente utiliza las clases de [Esqueleto de carga](/es/components/feedback/skeleton/), que también permiten crear una presentación estática sin JavaScript.

## Ejemplo

:::example {id="smart-components/skeleton/overview" label="Carga de una tarjeta de autor"}
:::

## Marcado

Para representar una línea de texto basta el elemento sin atributos:

```html
<sf-skeleton></sf-skeleton>
```

Coloca el esqueleto en el lugar del contenido dentro de la región que espera los datos. Marca esa región con `aria-busy="true"` (consulta «Accesibilidad»).

## Variantes

### Formulario

`kind` · Predeterminado: `text` · [Referencia](#atributos)

`kind` elige la forma: `text` para una línea de texto (predeterminado), `circle` para un círculo, `square` para un botón o miniatura cuadrados y `rounded` para una tarjeta o imagen. Las líneas y los cuadrados utilizan el redondeo de botones y campos (`--sf-radius--ui`) y el bloque el de las tarjetas (`--sf-radius--surface`). Sin `width` ni `height`, el círculo, el cuadrado y el bloque ocupan un cuadrado de su tamaño. En `1` miden lo mismo que un botón o avatar de ese nivel. El círculo sin `type` reserva el lugar de un avatar. `type="icon"` reduce la figura al tamaño del icono del nivel elegido.

:::example {id="smart-components/skeleton/kind" label="Formas disponibles"}
:::

### Tamaño

`size` · Predeterminado: `1` · [Referencia](#atributos)

`size` controla la altura en la escala de texto, de `1/7` a `7`, con `1` como valor predeterminado. Elige el nivel del texto que ocupará ese espacio.

:::example {id="smart-components/skeleton/sizes" label="Altura según la escala de texto"}
:::

### Filas

`count`, `width`, `height` · [Referencia](#atributos)

`count` define entre 1 y 20 figuras en un solo elemento. `width` y `height` aceptan listas separadas por comas cuyos valores se aplican en orden y vuelven a empezar si se agotan. Por ejemplo, `width="100%,80%,60%"` representa tres líneas de distinta longitud. Se admiten porcentajes, tokens de tamaño (`a8`, `b4`) o `var(--sf-…)`. Los demás valores se ignoran.

:::example {id="smart-components/skeleton/lines" label="Filas"}
:::

### Movimiento

`animation` · Predeterminado: `pulse` · [Referencia](#atributos)

`animation` selecciona la animación: `pulse` varía suavemente la opacidad (predeterminado), `wave` desplaza un brillo por la figura y `none` mantiene la figura estática. Con movimiento reducido todas las figuras quedan estáticas.

:::example {id="smart-components/skeleton/animation" label="Animación de las figuras"}
:::

## Comportamiento

### Sustituir por contenido

La aplicación mantiene el esqueleto mientras espera y lo sustituye al recibir la respuesta.

```js
const region = document.querySelector('#author');
region.setAttribute('aria-busy', 'true');
const author = await api.getAuthor(id);
region.replaceChildren(renderAuthor(author));
region.removeAttribute('aria-busy');
```

El ejemplo recibe la respuesta al cabo de un segundo y medio. El botón recupera el esqueleto e inicia de nuevo la carga de la tarjeta.

:::example {id="smart-components/skeleton/replace" label="Tarjeta después de la respuesta" preview=sandbox}
:::

## Accesibilidad

- Las figuras son decorativas. Se ocultan al lector de pantalla y quedan fuera del foco.
- Marca la región que contiene el esqueleto con `aria-busy="true"` durante la carga y retira el atributo al mostrar el contenido.
- Si la espera es larga, anúnciala una vez mediante texto con `role="status"` para toda la región.
- Si se produce un error o no hay resultados, sustituye el esqueleto por un mensaje que lo explique.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `size` | cadena | `1` | `1/7`, `1/6`, `1/5`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | — |
| `width` | cadena | `100%` | — | Anchos de las figuras en una lista separada por comas. Se aplican de forma cíclica. Admite porcentajes, tamaños entre `a0` y `a9` o entre `b0` y `b9`, y `var(--sf-...)`. Los demás valores se ignoran. Predeterminado: 100 %. |
| `height` | cadena | vacío | — | Alturas de las figuras en una lista separada por comas que se aplica de forma cíclica. Admite porcentajes, tamaños entre `a0` y `a9` o entre `b0` y `b9`, y `var(--sf-...)`. Los demás valores se ignoran. Si se omite, se utiliza la altura del tamaño elegido. La forma `type="icon"` prescinde de ambas dimensiones. |
| `count` | entero | `1` | de 1 a 20 | — |
| `animation` | cadena | `pulse` | `pulse`, `wave`, `none` | — |
| `kind` | cadena | `text` | `text`, `circle`, `square`, `rounded` | Forma del marcador: línea de texto, círculo, cuadrado o bloque redondeado. |
| `type` | cadena | vacío | vacío, `icon` | `type="icon"` reserva el espacio de un icono y se puede combinar con cualquier `kind`. |
| `items` | cadena | vacío | — | — |

#### Comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre de la plantilla de renderizado. `default` es la plantilla integrada. |
| `root-class` | cadena | vacío | — | Clases CSS adicionales que se aplican al elemento renderizado. |
| `root-style` | cadena | vacío | — | Estilos personalizados para el elemento renderizado, por ejemplo, `max-width: 20rem`. |

Cada atributo tiene una propiedad de igual nombre en camelCase, por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `setState(nextState: object)` | objeto | Asigna cada clave como atributo en kebab-case. false, null, undefined o una cadena vacía eliminan el atributo. true lo añade vacío. Los demás valores se convierten en cadenas. |

### Actividad

El componente solo emite los eventos comunes del elemento base, descritos en [Modelo de componentes](/es/guide/smart-components/model/#interfaz-base).

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-skeleton>`, contrato `smart.skeleton`, versión `1.3.3` |
| Distribución | Versión de SIMAI Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No reserva espacio. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Carece de rol específico para el lector de pantalla. Añade una etiqueta o `aria-label` cuando haga falta contexto. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/skeleton` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-skeleton` |

## Véase también

- [Esqueleto de carga](/es/components/feedback/skeleton/): figuras basadas en clases.
- [Indicador de carga](/es/smart/feedback/spinner/): espera sin una disposición conocida.
- Recetas: [Opciones en tarjetas](/es/recipes/find/choice-cards/) y [Carga inicial de una página](/es/recipes/progress/first-paint/)
