---
title: "Color"
description: "Permite elegir un color de la paleta de SIMAI Framework, un color del producto o uno personalizado. Restablece el color heredado o genera un tema a partir del color de marca."
---

# Color

:badge[sf-input-color]{variant=outline scheme=on-surface size=1/2} :badge[1.20.4]{variant=outline scheme=on-surface size=1/2}

El selector de color muestra una muestra y su código. Al pulsarlo se abre el selector de SIMAI Framework con una paleta de colores identificados por nombre, los colores del producto, los colores personalizados recientes y una opción para introducir otro color. Utilízalo para etiquetas, series de un gráfico o el diseño de un sitio. En la cabecera o en la pantalla «Apariencia» permite elegir el color de marca a partir del que se genera el tema.

## Ejemplo

:::example {id="smart-components/color/overview" label="Resultado" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## Marcado

Asigna una etiqueta al campo y, si se utiliza en un formulario, también un nombre:

```html
<sf-input-color name="accent" label="Color del acento" value="blue"></sf-input-color>
```

`label` suministra una etiqueta visible sobre el campo y su nombre accesible. Sin una etiqueta visible, por ejemplo en una fila de tabla o barra de herramientas, set `aria-label`. `value` contiene un nombre de paleta (`blue` o `green`) o un código `#rrggbb` personalizado. El campo acepta la notación corta `#rgb` y almacena su forma minúscula ampliada.

## Variantes

### Apariencia

`appearance` • por defecto `bordered` • [guía](#atributos)

La apariencia establece el borde de la muestra: un borde delgado (`bordered`, el predeterminado ), un borde de campo (`outlined`), o ninguno (`plain`). El color permanece dentro del límite en las tres variantes.

:::example {id="smart-components/color/appearance" label="Tipos de modelo"}
:::

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

Elige el mismo nivel que los demás campos de la fila (`1/3`, `1/2`, `1`, `2` o `3`) para mantener alineado el selector de color.

:::example {id="smart-components/color/sizes" label="Tamaños 1/2, 1 y 2"}
:::

### Paleta y colores personalizados

`palette`, `custom` • ambos por defecto a `true` • [Referencia](#atributos)

El selector se abre en la paleta de colores SIMAI Framework. El nombre de color almacenado, como `blue`, es independiente del lenguaje. El tema selecciona el tono: el mismo azul es más claro en un tema oscuro, por lo que una etiqueta usando un color de paleta permanece legible en cualquiera de los temas.

La opción «Personalizado» permite elegir cualquier color. Ofrece un área de saturación y brillo, una barra de tono, un cuentagotas si el navegador lo admite y un campo de código con selector de formato (Hex, RGB, HSL o HSB). El color elegido aparece en la lista de colores personalizados recientes.

`custom="false"` limita la selección a la paleta, útil para etiquetas y series de gráficos. `palette="false"` oculta la paleta y abre el selector directamente en Custom.

:::example {id="smart-components/color/palette" label="Sólo un polígrafo y un polígrafo con su color."}
:::

### Colores del producto

`swatches` · [Referencia](#atributos)

La primera fila del selector muestra los colores del producto para que el usuario pueda elegirlos directamente. Sepáralos con comas. Cada entrada admite `#hex`, `#hex|Nombre` o el nombre de un color de la paleta, por ejemplo `#3375d9|Azul, green|Verde`. El nombre puede contener varias palabras.

Cada serie de gráficos en el ejemplo tiene su propio campo de color. Elija un producto o color personalizado para actualizar las barras de esa serie.

:::example {id="smart-components/color/swatches" label="Colores de serie de gráficos" preview=sandbox}
:::

### Opacidad

`alpha` • por defecto `false` • [guía](#atributos)

Con `alpha`, los colores personalizados incluyen un deslizador de opacidad y un campo porcentual y pueden utilizar el formato `#rrggbbaa`. Un reloj translúcido se divide por la mitad: la izquierda muestra el color totalmente opaco y la derecha muestra su opacidad real sobre un tablero de ajedrez. Esto hace que incluso tonos débiles reconocibles.

Sin `alpha`, los valores translúcidos conservan su color pero pierden su transparencia.

:::example {id="smart-components/color/alpha" label="Color con transparencia"}
:::

### Color del tema

`variant` • por defecto `field` • [guía](#atributos)

`variant="theme"` muestra solo un círculo con el color actual, como en la cabecera del sitio. Abre el mismo diálogo sin etiqueta de texto. Mientras se ajusta el color, el tema se regenera y se puede ver el resultado en el sitio. Al confirmar la selección, se conserva el color elegido.

Con `clearable`, un segundo botón al lado del círculo restaura el color del tema original. Vuelve al color de la página utilizada antes de que se aplicara el campo, por defecto al color SIMAI Framework si el sitio no tiene color personalizado.

:::example {id="smart-components/color/theme" label="Color del tema en el sombrero del sitio"}
:::

### Color de la marca

`variant`, `target` · [Referencia](#atributos)

`variant="brand"` es el campo para la configuración de Apariencia. Debajo de él, los mensajes explican problemas potenciales: contraste de texto de botón pobre, un color casi gris, similitud con el color de error, o un tono más claro u oscuro elegido para los botones.

El color de la marca conduce cuatro paletas de temas y el encabezado y rellenos de cubierta (`--sf-brand`, `--sf-on-brand`). Colores de estado para error, advertencia, éxito e información permanecer independiente. Establecer `target` a un selector CSS para abarcar el tema, por ejemplo a una vista previa de la configuración mientras que la interfaz de administración mantiene sus colores actuales. Sin `target`, el tema se aplica a la página. Valores para `theme` y `brand` son siempre códigos de color opaco.

Vea [Palettes](/es/guide/colour/palettes/#cómo-generar-las-paletas-a-partir-de-un-color) para saber cómo generar paletas a partir de un color.

:::example {id="smart-components/color/brand" label="Color de fábrica y círculo en el gorro" preview=sandbox log="change" log_open=false}
:::

## Estados

### Color heredado

`value`, `inherited-value`, `clearable` · [Referencia](#atributos)

Hasta que el usuario seleccione un color, el campo utiliza el color heredado del tema o de la configuración padre. Configure con `inherited-value` mientras deja `value` vacío. El campo lo muestra con una etiqueta “hereda”. Un campo sin configurar sigue los cambios del tema, mientras que un color explícitamente establecido permanece fijo incluso si actualmente coincide con el heredado.

Con `clearable`, un icono de restablecimiento aparece junto al valor seleccionado. Se llama “Restaurar el color heredado” o, para el color de la marca (`variant="brand"`), “Restaurar el color SIMAI.” Como Borrar y Mostrar contraseña en los campos de texto, este icono en línea no tiene fondo, utiliza el color de pista en reposo y el color de texto en el hover, y muestra un anillo de foco del teclado alrededor del icono. El botón de swatch del tema (`variant="theme"`) permanece fuera del campo con su propio fondo. Reiniciar primero envía el evento `sf-field-reset` cancelable. Llamando a `preventDefault()` conserva la selección. Utilice `clear()` para restablecer del código.

:::example {id="smart-components/color/state-inherited" label="Color heredado"}
:::

### Error

`invalid`, `error-message`, `hint` · [Referencia](#atributos)

`hint` suministra la pista. Con `invalid`, el borde y la línea debajo del campo toman el color de error, y `error-message` reemplaza la pista.

:::example {id="smart-components/color/state-invalid" label="Explicación y error"}
:::

### Deshabilitado

`disabled` · [Referencia](#atributos)

Un campo desactivado muestra su color pero no puede abrir el selector.

:::example {id="smart-components/color/state-disabled" label="Campo deshabilitado"}
:::

## Comportamiento

### Selector de color

Haz clic en la muestra para abrir el selector o, si el campo tiene el foco, pulsa `Enter` o `Space`. Las flechas, `Home` y `End` recorren los colores. `Enter` y `Space` seleccionan el color y `Escape` cierra el selector sin guardar cambios. El selector se cierra al elegir un color de la paleta o del producto. Pruébalo en [Paleta y colores personalizados](#paleta-y-colores-personalizados).

La etiqueta del swatch (`choose-label`) y la etiqueta del botón de restablecimiento (`clear-label`) siguen el idioma de la página.

### Valor y eventos

Mientras arrastras el control por el área de color o la barra, el componente emite en cada paso el evento `input`, que se propaga. Emite `change` una sola vez al confirmar el color: al elegirlo en una paleta, soltar la barra, salir del campo de código, pulsar `Enter` o restablecer el color heredado. Ambos eventos comparten el mismo `event.detail`:

| Campo | Contenido |
| :--- | :--- |
| `value` | Nombre o código de color de paleta. Una cadena vacía restaura el color heredado. |
| `name` | Valor del atributo `name` |
| `theme`, `variables`, `css`, `checks` | Para `theme` y `brand` con un color: el tema, sus variables, una regla CSS alcance a `:root`, y mensajes de evaluación de color |

El [ejemplo de color de marca](#color-de-la-marca) muestra estos eventos en el registro. `setValue(value)` establece un color igual que al seleccionarlo en la interfaz y emite `change` si cambia. `clear()` equivale a `setValue('')`.

### Valor en el formulario

Con `name`, el elemento añade una entrada oculta con el nombre dado al formulario. Sostiene el color seleccionado o una cadena vacía mientras se aplica el color heredado, por lo que el formulario puede enviar un valor sin definir sin código adicional. Pruebe el ejemplo en la parte superior de la página.

```js
const accent = document.querySelector('sf-input-color[name="accent"]');
accent.addEventListener('change', (event) => {
  saveTheme({accent: event.detail.value || null});
});
```

### Tema en código

Puedes guardar el color de marca y prescindir del selector en las demás páginas. `css`, dentro de `detail` del evento `change`, contiene la regla del tema lista para usar. Guárdala en el CSS del sitio (por convención, en `@layer project`) para aplicar el tema en todas las páginas.

Los mismos cálculos están disponibles en código. La página recibe `SF.ThemePalette` con un campo de color usando la variante `theme` o `brand`.

```js
const theme = SF.ThemePalette.themeFromColor('#2e7d32');
const css = SF.ThemePalette.themeToCss(theme, ':root');
```

| Función | Función |
| :--- | :--- |
| `themeFromColor(color, options)` | Tema del color `#rgb` o `#rrggbb` |
| `themeFromHct({hue, chroma}, options)` | Tema del tono y saturación |
| `colorToHct(color)` | Legibilidad del color: `{hex, hue, chroma, tone}` |
| `themeVariables(theme)` | temas variables `{nombre: valor}`: tonos y etapas semipúblicas |
| `themeToCss(theme, selector)` | Regla CSS con las mismas variables bajo el selector especificado, por defecto a `:root` |
| `applyTheme(theme, target)` | Escribe las variables al estilo en línea de `target` y devuelve una función para eliminarlas |

El servidor o el proceso de compilación pueden llamar a las mismas funciones del código fuente de SIMAI Framework. Se encuentran en `src/core/js/theme-palette.js`, en el [repositorio público `simai/ui-source`](https://github.com/simai/ui-source). El modelo HCT procede del paquete de Google `material-color-utilities`, con licencia Apache-2.0.

## Accesibilidad

- El campo es un grupo. `label` proporciona su nombre o, si no hay etiqueta visible, `aria-label`.
- La muestra de color es un botón. `Tab` lleva el foco al botón, `Enter` o `Space` abren el diálogo y `Escape` lo cierra.
- El botón para restaurar el color es la parada de `Tab` posterior al valor. Su nombre y ayuda indican «Restaurar color heredado» o, para el color de marca, «Restaurar color de SIMAI». `clear-label` permite personalizar el texto.
- Los botones del diálogo identifican los colores por su nombre, por ejemplo «Azul» o «Color personalizado #1f6feb». El color seleccionado queda marcado. El área de saturación y las barras de tono y opacidad anuncian sus valores con palabras, como «tono 210°» u «opacidad 50 %».
- Los resultados de las comprobaciones de `brand` aparecen como texto bajo el campo. El lector de pantalla los anuncia junto con él.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | La escalera de campo paso, como sf-input 's (1/3, 1/2, 1, 2, 3), por lo que un color junto a un campo de texto se alinea con él. |
| `appearance` | cadena | `bordered` | `bordered`, `outlined`, `plain` | Borde de la muestra: bordered dibuja una línea fina de color outline-variant, outlined añade un borde más visible y plain lo omite. El relleno de la muestra queda dentro del borde. |
| `variant` | cadena | `field` | `field`, `theme`, `brand` | Tipo de selector. field muestra el campo de la escala de controles con una muestra, el valor y un chevrón. Abre el selector de color del Framework. theme muestra solo el círculo de color, como en la cabecera del sitio, y abre el mismo diálogo de tamaño normal, sin texto ni fila del tema. brand se utiliza en los ajustes de apariencia y muestra debajo la información de themeChecks de Core. theme y brand controlan el color de marca. Al ajustar el color, actualizan el tema de target (SF.ThemePalette: cuatro paletas dinámicas, excluidos los colores de estado, y los fondos de marca --sf-brand y --sf-on-brand de la cabecera y la portada). Al confirmar la selección, se conserva el cambio. Sus valores siempre son códigos de color sin transparencia. |
| `target` | cadena | vacío | — | tema o marca variante: un selector CSS del elemento que el tema se pone, como variables en línea (una vista previa de la pantalla de configuración, por lo que el administrador mantiene sus propios colores); vacío, la raíz del documento. Un selector que no nombra nada pone el tema en ninguna parte. |
| `swatches` | cadena | vacío | — | Colores de producto existentes, separados por comas. Suministrar cada uno como #hex, #hex ⁇ Name, o un nombre de paleta como blue ⁇ Name. Los nombres pueden contener espacios. Las entradas sin nombre pueden listar varios colores separados por espacios. El selector los muestra en su primera fila para que los usuarios puedan seleccionar un color de marca exacto. |
| `palette` | sí/no | sí | — | Mostrar los dieciséis tonos de paleta estática llamados. Cada tono se almacena bajo su nombre independiente del idioma, como el azul. El campo muestra una etiqueta localizada, y el tema elige el tono (50 para la luz, 70 para la oscuridad). Con paleta="falso", mostrar sólo muestras de producto o Custom. |
| `custom` | sí/no | sí | — | Ofrezca Custom, con un campo de color, gotero de ojos donde esté soportado, deslizador de tono y una fila inferior para el código y Aplicar. `custom="false"` mantiene sólo la paleta para usos como etiquetas de tareas o series de gráficos. Cuando la paleta está deshabilitada, Custom siempre está disponible. |
| `alpha` | sí/no | ninguno | — | Si un color propio puede ser translúcido: la tira alfa y el campo % se dibujan y el valor puede ser #rrggbbaa. Sin él un código translúcido mantiene su color y deja caer el alfa, y los colores recientes translúcidos no se muestran. |
| `clearable` | sí/no | ninguno | — | Si se puede devolver el color seleccionado al heredado. Con la opción `theme`: el segundo botón devuelve el tema a lo que había en la página anterior al cambio (color SIMAI Framework, si la página no ha sido definida). |
| `disabled` | sí/no | ninguno | — | — |
| `readonly` | sí/no | ninguno | — | El color se puede leer, pero no se puede cambiar como `readonly` en sf-input: muestra y nombre o código en color de texto, marco ° línea de área (`outline-variant`), sin Chevron, ventana y descarga; campo no es la parada Tab, el director de pantalla lee el nombre: el valor de & ks; junto con el campo. Se envía con el formulario. Así es como el color dibuja la vista de la tarjeta de registro (`module.smart-field-renderers`); `disabled` sigue siendo un campo que una persona no puede usar ahora. |
| `name` | cadena | vacío | — | El nombre del formulario. Una entrada oculta lleva el valor debajo de él, vacío mientras se aplica el color heredado. |
| `label` | cadena | vacío | — | Firma un campo sobre una fila como `sf-input`; es el mismo nombre del campo de selección de color. Para un nombre sin firma visible, escriba `aria-label`. |
| `hint` | cadena | vacío | — | Ayuda texto bajo el campo, como sf-input 's: el tipo de la etiqueta, un paso por debajo del texto del campo. |
| `help` | cadena | vacío | — | Muestra un signo de interrogación después del texto de la etiqueta (sf-help-mark, aspecto C133; C153 (8) para el texto), igual que `help` en sf-input. Tiene el mismo tamaño que la etiqueta, un nivel por debajo del valor, y conserva la altura de la línea. El nombre accesible indica el tema («Más información: `<etiqueta>`»). El signo solo aparece si hay texto de ayuda y una etiqueta. |
| `invalid` | sí/no | ninguno | — | El estado de error: el borde del marco y la línea bajo el campo toman el color del error. |
| `error-message` | cadena | vacío | — | El error mostrado bajo el campo en lugar de la pista mientras el campo no es válido. |
| `choose-label` | cadena | — | — | Las palabras en la muestra. Desactivar, el componente responde en el idioma de la página ("Elige un color" en inglés). |
| `clear-label` | cadena | — | — | Etiqueta en el control que restaura el color heredado. Por defecto al idioma de la página. Con `variant` `theme`, utiliza la redacción del tema. Con `variant` `brand`, utiliza la redacción de la marca como “Restaurar el color SIMAI.” |
| `value` | cadena | vacío | — | El color: un nombre de paleta (rojo, naranja, ámbar, amarillo, lima, verde, teal, cyan, cielo, azul, índigo, violeta, púrpura, rosa, marrón, gris), almacenado lo mismo en cada idioma, o el código de un propio color, #rrggbb (o #rrggbbaa con alfa; #rgb y #rgba se leen y almacenan largo, minúscula). Vacío significa que no se elige nada y se aplica el color heredado. variantes tema y la marca almacenan un código. |
| `inherited-value` | cadena | vacío | — | El color que se aplica mientras no se elige nada. Se muestra como heredado en lugar de dibujado como el valor: un control que lo dibujó como el valor haría que “no se establece” y “se establece al mismo color” parezcan idénticos, y sólo uno de ellos sigue el tema cuando el tema cambia. |
| `inherited-text` | cadena | vacío | — | Lo que se lee en lugar de un valor mientras no se elige nada. Desconfigurado, sigue el idioma de la página. |
| `reset-label` | cadena | vacío | — | Nombre accesible del botón que restaura el color heredado. `clear-label` también lo establece. Por defecto a “Reset to hereded” en el idioma de la página. |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | ¿Qué plantilla lo dibuja. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento dibujado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `clear()` | sí/no | Volver al color heredado; lo mismo que setValue(""). Devuelve si cambió. |
| `setValue(value: string)` | sí/no | Establecer y comprometer el color como una persona: normalizado, reflejado al valor, entrada y luego cambio enviado cuando difiere de la comisión. Devuelve si el valor cambió. |
| `resetToInherited()` | sí/no | Devuelve el campo al valor heredado, como un botón de reset: envía el `sf-field-reset` revesable, limpia su valor y coloca el foco en el campo. Devuelve `false` si no hay nada que resetear, el campo no está accesible o es solo de lectura, o si el evento fue cancelado. |
| `openPicker(options?: object)` | sí/no | Abre el selector en la pestaña que proporcionó el valor o en {view: 'palette'  ⁇  'own'}. Establece {anchor} para posicionarlo junto a un elemento de página, como una fila de menú de ajustes, y devuelve el foco allí al cerrar. Devuelve si el selector se abrió (falso cuando el campo está desactivado). |
| `closePicker(options?: object)` | sí/no | Cierra la ventana de color y devuelve el foco al disparador a menos que {restoreFocus: false}. Devuelve true. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `change` | `{ value: string, name: string, theme: object, variables: object, css: string, checks: array }` | Se comprometió un color: una vez que se elige un swatch, se libera un arrastre a través del área de sombra o una tira, se deja el campo de código o se presiona Enter, se presiona una tecla en un strip sress, o se presiona clear -- no en cada paso de un drag. Lleva el valor y el nombre del formulario; un valor vacío significa que el color heredado se aplica de nuevo. Con el tema o la marca variante y un valor, también lleva el tema, sus variables (las cuatro paletas y el relleno de la marca), su CSS como una regla :root y sus cheques -- los nombres eventos sf-theme-generator llevan. |
| `input` | `{ value: string, name: string, theme: object, variables: object, css: string, checks: array }` | El color se movió: en cada paso de un arrastre a través de la zona de sombra o una tira, en cada tecla en el campo de código que se lee como un color, y antes de cada cambio. Lleva el valor y el nombre del formulario. Con el tema o marca variante, el tema, variables, css y cheques como cambio los lleva. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | La persona pulsó «resetear a heredable». Este evento es común para todos los campos: la forma los detecta inmediatamente y los distingue según `detail.tag`. Llega hasta la limpieza; `preventDefault()` conserva el valor. De lo contrario, el campo se limpia, envía un `change` normal, vuelve a mostrar el valor heredable y obtiene el foco. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-input-color>`, contrato `smart.input-color` versión `1.20.4` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | Mientras se carga el código, en el lugar del componente se muestra una plantilla «bloque» (el servidor escribe `data-sf-skeleton="block"`). Más detalles — [Caja antes del código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como grupo; se desea firmar o `aria-label`; del teclado: `Tab`, `Enter`, `Barra espaciadora`, `Esc`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-color` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-color` |

## Véase también

- [Palettes](/es/guide/colour/palettes/) explica los colores de las paletas y cómo un color genera paletas de temas.
- [Temas](/es/guide/colour/themes/): los temas claro y oscuro y el tema personalizado del proyecto.
- Recetas: [Personalización del color y el tema](/es/recipes/edit/brand-theme/)
