---
title: "Indicador de carga"
description: "Indica una espera de duración desconocida mediante un arco giratorio con una etiqueta."
---

# Indicador de carga

:badge[sf-spinner]{value=1.5.4 variant=outline scheme=on-surface size=1/2}

El indicador giratorio comunica una espera de duración desconocida, como una petición al servidor o la preparación de un informe. Si conoces el avance, usa una [Barra de progreso](/es/smart/feedback/progress-bar/). Si conoces la disposición del contenido, usa un [Esqueleto de carga](/es/smart/feedback/skeleton/). Los [Botones](/es/smart/actions/buttons/#carga) y [Botones con icono](/es/smart/actions/icon-buttons/#carga) de SIMAI Framework utilizan el mismo indicador en el estado `loading`.

El elemento utiliza las clases de [Indicador de carga](/es/components/feedback/spinner/), que también permiten usarlo sin JavaScript.

## Ejemplo

:::example {id="smart-components/spinner/overview" label="Indicador giratorio con etiqueta"}
:::

## Marcado

Para indicar una espera utiliza `infinite` y una etiqueta:

```html
<sf-spinner infinite label="Actualizando la lista"></sf-spinner>
```

Para esperas de duración desconocida, configura `infinite`. La animación se repite mientras el indicador esté presente. Sin el atributo, gira una vez y se detiene.

`label` es la etiqueta que aparece debajo del indicador, por ejemplo, «Actualizando la lista». Si falta `label` o está vacío, se utiliza el texto predeterminado del idioma de la página. Así, el indicador `<sf-spinner>` conserva siempre su etiqueta.

El indicador es un arco de longitud fija que ocupa aproximadamente un tercio del círculo y da una vuelta por segundo. Hasta el 1 de enero de 2027, los antiguos valores de `kind` (`breathing`, `comet` y `dots`), los atributos de puntos `dots`, `filled`, `direction` y `data-sf-spinner` se siguen admitiendo y dibujan el mismo arco. Para marcado nuevo basta con la configuración actual. La pantalla inicial con el logotipo de SIMAI es un elemento independiente. Consulta [Indicador de carga](/es/components/feedback/spinner/#marcado) para el marcado con clases.

## Variantes

### Tamaño

`size` · Predeterminado: `1` · [Referencia](#atributos)

`size` sigue la escala de tamaños: `1/3`, `1/2`, `1` (predeterminado), `2` o `3`. El diámetro y el grosor del trazo coinciden con los del icono `sf-button` del mismo tamaño, por lo que el indicador puede ocupar su lugar en un botón.

| `size` | Diámetro en una pantalla estrecha | Diámetro en pantallas de más de 60rem de ancho |
| :--- | :--- | :--- |
| `1/3` | 16 | 16 |
| `1/2` | 16 | 20 |
| `1` | 20 | 24 |
| `2` | 24 | 28 |
| `3` | 24 | 36 |

Elige el tamaño del elemento que acompaña al indicador. Para una región completa suelen resultar adecuados `2` y `3`.

:::example {id="smart-components/spinner/sizes" label="Tamaño"}
:::

### Color

Un indicador independiente utiliza `on-surface-variant`, un color más discreto que el texto cercano, tanto para el arco como para la etiqueta. Cambiar el color de texto de un antecesor no lo modifica. Dentro de un botón, botón con icono, insignia o diálogo, el indicador adopta el color de ese componente. Para personalizarlo, aplica una utilidad al elemento renderizado (`root-class="color-primary"`) o la variable `--sf-spinner-color` a `<sf-spinner>` o a un antecesor. En una superficie coloreada, usa su color de texto, por ejemplo, `root-class="color-on-primary"`, para mantener el contraste.

:::example {id="smart-components/spinner/color" label="Color del indicador de carga"}
:::

### Etiqueta solo para lectores de pantalla

`label-hidden` · [Referencia](#atributos)

`label-hidden` oculta visualmente la etiqueta y la conserva como nombre accesible. El lector puede anunciar «Cargando pedidos» mientras la página solo muestra el arco. Úsalo cuando un botón o una fila ya indique qué se carga.

:::example {id="smart-components/spinner/label-hidden" label="Etiqueta visible u oculta"}
:::

## Comportamiento

### Retraso antes de mostrarlo

`delay` · Predeterminado: `1000` · [Referencia](#atributos)

El indicador espera `delay` milisegundos antes de aparecer, un segundo por defecto. Así se evita un destello en las respuestas rápidas. `delay="0"` lo muestra inmediatamente. Pulsa «Cargar» para comparar el indicador con demora y el inmediato.

:::example {id="smart-components/spinner/delay" label="Retraso antes de mostrarlo"}
:::

### Crear desde JavaScript

Crea el indicador para la región que espera los datos y retíralo al recibirlos:

```js
const spinner = await SF.createAsync('spinner', {
  infinite: true,
  announce: true,
  label: 'Preparando el informe',
});
report.setAttribute('aria-busy', 'true');
report.append(spinner);
```

Pulsa «Preparar informe»: el área recibe `aria-busy="true"`, el spinner con
`announce` recibe `role="status"`, y el lector de pantalla anuncia una vez
«Preparando el informe». El registro muestra el rol y la etiqueta; a los tres
segundos, el informe ocupa el lugar del spinner.

:::example {id="smart-components/spinner/announce" label="Anuncio de espera" preview=sandbox log_console=true log_open=false}
:::

## Accesibilidad

- La etiqueta se lee como texto normal. Para anunciarla al aparecer el indicador, asigna `announce`. El elemento recibe `role="status"` y `aria-live="polite"`. Emite un solo anuncio por región en espera.
- Asigna `aria-busy="true"` a la región que espera los datos. Cuando termine la carga, retira el atributo y el indicador.
- El indicador queda fuera del foco. Durante una petición mantén el botón, desactívalo si procede y muestra el indicador dentro o junto a él.
- Si el sistema tiene activada la reducción de movimiento, se detiene el giro y desaparece el arco. El anillo completo se dibuja al 32 % de la intensidad del color del indicador para evitar que un arco inmóvil parezca un porcentaje completado.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Tamaño del indicador. Coincide con el del icono de un botón del mismo nivel y puede sustituirlo. |
| `label` | cadena | — | — | Si está vacío se utiliza el texto del idioma de la página, por ejemplo, «Loading…» en inglés. |
| `delay` | entero | `1000` | a partir de 0 | Espera en milisegundos antes de mostrar el indicador. Una espera más breve no llega a mostrarlo. 0 lo muestra de inmediato. Se aplica como data-delay. Sin atributo se utiliza el segundo previsto en los estilos. |
| `label-hidden` | booleano | ninguno | — | Oculta visualmente la etiqueta y conserva el nombre accesible y el anuncio configurado por announce. En pantalla queda el arco. Una etiqueta vacía utiliza el texto predeterminado. |
| `kind` | cadena | vacío | vacío, `arc` | Un solo aspecto en forma de arco. Los valores anteriores breathing, comet y dots, así como data-sf-spinner de la página, siguen dibujando el arco hasta el 1 de enero de 2027. |
| `infinite` | booleano | ninguno | — | — |
| `announce` | booleano | ninguno | — | — |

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
| `refreshSpinner()` | objeto | Vuelve a renderizar el elemento raíz con la configuración actual si ya está asociado. Antes de asociarlo no tiene efecto. |
| `getSpinnerRoot()` | objeto o vacío | Devuelve la raíz interna del indicador (.sf-loader-container) o null si todavía no se ha renderizado. |

### Actividad

El componente solo emite los eventos comunes del elemento base, descritos en [Modelo de componentes](/es/guide/smart-components/model/#interfaz-base).

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-spinner>`, contrato `smart.spinner`, versión `1.5.4` |
| Distribución | Versión de SIMAI Framework `ui-87018fb0417e` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No reserva espacio. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se anuncia como una región de estado. Proporciona una etiqueta o `aria-label`. |
| Código fuente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/spinner` |
| Regla de clases | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-spinner` |

## Véase también

- [Indicador de carga](/es/components/feedback/spinner/): variante basada en clases.
- [Barra de progreso](/es/smart/feedback/progress-bar/): avance de una operación con total conocido.
- [Esqueleto de carga](/es/smart/feedback/skeleton/): espacio reservado para el contenido.
- Receta: [Carga inicial de una página](/es/recipes/progress/first-paint/)
