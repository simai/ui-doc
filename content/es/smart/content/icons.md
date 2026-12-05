---
title: "Iconos"
description: "Muestra un icono de Material Symbols. El cargador de Framework descarga solo los símbolos de la fuente que se necesitan."
---

# Iconos

:badge[sf-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.5]{variant=outline scheme=on-surface size=1/2}

El componente muestra un símbolo de Material Symbols por su nombre y carga únicamente la parte de la fuente que necesita. Sus atributos controlan el tamaño, la familia, el relleno y el grosor según la escala común de SIMAI Framework. Para un icono interactivo, utiliza [Botones de icono](/es/smart/actions/icon-buttons/).

El elemento utiliza las clases de [Iconos](/es/components/content/icons/). Puedes usarlas para crear marcado estático sin JavaScript.

## Ejemplo

:::example {id="smart-components/icons/overview" label="Íconos de distintos tipos"}
:::

## Marcado

A la icona le basta con el nombre del símbolo:

```html
<sf-icon icon="home"></sf-icon>
```

`icon` — nombre del símbolo del conjunto Material Symbols, por ejemplo `home` o `settings`. A una iconografía independiente que comunica el significado, asigne `label` (véase [Accesibilidad](#accesibilidad)).

## Variantes

### Grosor

`weight` • por defecto `400` • [guía](#atributos)

`weight` — grosor de la línea desde `100` hasta `700` con paso de 100, por defecto `400`.

:::example {id="smart-components/icons/weights" label="Grosor de trazo de 100 a 700"}
:::

### Relleno

`filled` · [Referencia](#atributos)

`filled` incluye relleno — por ejemplo, para el estado seleccionado.

```html
<sf-icon icon="star" filled weight="600" size="2"></sf-icon>
```

:::example {id="smart-components/icons/fill" label="Icono de contorno y con relleno"}
:::

### Color

`class="color-*"` • [Color de la icona: tres niveles](/es/guide/colour/colour-roles/#tres-roles-de-color-para-los-iconos)

El icono toma el color del texto circundante. Asigne su color mediante la utilidad `color-*` en sí mismo o en el padre. La icono tiene tres roles, según el peso del texto adyacente:

- `color-on-surface` — el icono transmite un significado igual que el texto: en el encabezado, en el elemento del menú;
- `color-on-surface-variant` — icono auxiliar: flecha de arrastrar, "cerrar", sugerencia;
- `color-on-surface-disabled` — el elemento no está accesible.

Dentro de un botón o campo pintado, el icono toma el color del texto.

:::example {id="smart-components/icons/colour" label="Tres roles de color de icono"}
:::

### Tamaño

`size` · [Referencia](#atributos)

`size` elige el nivel de escala de tamaño de iconos: `1/4`, `1/3`, `1/2`, `1` — `7`. Sin `size`, el icono obtiene el tamaño del nivel `3`. Al lado de la etiqueta, toma el nivel que coincide con la altura de la línea de texto.

:::example {id="smart-components/icons/sizes" label="Tamaños de 1/4 a 7"}
:::

### Ejes del texto

`grade`, `optical-size` · [Referencia](#atributos)

`grade` (de `-50` a `200`) e `optical-size` (de `20` a `48`): ajuste fino de los ejes del texto; los valores fuera del rango se asignan a la frontera.

:::example {id="smart-components/icons/axes" label="Ejes del texto"}
:::

### Contador y punto de estado

`badge-count`, `badge-dot`, `badge-cap` · [Referencia](#atributos)

- `badge-count` — contador en el icono: número entero mayor que `0`; `0` o vacío oculta el badge.
- `badge-dot` — punto sin número: hay nuevo.
- `badge-cap` — umbral, por defecto `99`: un número mayor que el umbral se muestra como `99+`.
- `badge-label` permite sustituir las expresiones «sin leer» y «hay novedades». Indica las formas de plural mediante `|` y usa `{count}` para insertar la cifra.

Con un badge, el icono se coloca en el envoltorio `sf-badge-anchor` de su tamaño. El tamaño del badge debe `size`: desde `1/4` hasta `2` se dibuja un punto, `3` y sin `size`, un contador pequeño, `4` y `5`, medio, `6` y `7`, grande. Con `label`, el envoltorio se convierte en una imagen con el nombre «Correo, 3 no leídos»; sin `label`, el texto se muestra como texto oculto. La descripción del badge se detalla en el apartado [Badge en el ancla](/es/components/feedback/badges/#insignia-anclada).

:::example {id="smart-components/icons/badge" label="Contador y punto de estado"}
:::

## Comportamiento

### Carga de símbolos

El cargador de Framework monitorea cada `<sf-icon>` y carga los símbolos de fuente necesarios para la página, incluidos tras el cambio de `icon`. Mientras el símbolo no esté cargado, el icono se comprime hasta cero y el nombre del símbolo no aparece como texto. El atributo `loaded` del componente lo establece él mismo cuando el símbolo esté listo; no es necesario definirlo en el marcado.

## Accesibilidad

- Sin `label`, el icono es decorativa y está oculta para el hablante de pantalla (`aria-hidden="true"`). Debe ser así cuando el significado se transmite mediante texto adyacente o el nombre de el botón en el que está el icono: no especifiques `label` a el icono dentro de un botón ya nombrado.
- A una iconografía autónoma que comunica el significado, asigne `label`: el elemento obtendrá `role="img"` y este será el nombre accesible.
- El icono no recibe enfoque ni responde al teclado. Realiza la acción mediante un botón.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `icon` | cadena | vacío | — | El nombre del icono en Material Symbols (home, mail, star); se solicita solo este icono para el font de iconos. |
| `filled` | sí/no | ninguno | — | Dibuja la forma rellena del icono (eje FILL del texto en 1); desactivado — contorno. |
| `weight` | entero | `400` | de 100; a 700 | Grosor de la línea a lo largo del eje wght del texto, desde 100 hasta 700 con pasos de 100. Sin configuración, el icono toma la saturación del texto circundante — normal junto al texto, media junto a la etiqueta media (en botón, pestaña), mientras que los estilos normal y medio se cargan en una sola solicitud; cualquier otro valor dibuja 400. |
| `size` | cadena | vacío | Vacio, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | Nivel del icono. En el área (o en el icono) con `data-sf-icon-scale="ladder"` tamaño — nivel de la escalera de la interfaz del anfitrión: `1/3`, `1/2`, `1`, `2`, `3` dibujan 16, 20, 24, 28, 36 en el ordenador y un nivel inferior en el teléfono y en la zona compacta, como botón, campo o línea del mismo tamaño; `4`…`7` — iconos grandes de estados vacíos (28, 32, 36, 40, en el teléfono con un nivel inferior). En todos los demás lugares hasta 2027-01-01 se aplica la escala anterior de iconos: `1/4`, `1/3`, `1/2`, `1`, `2`, `3` dibujan 12, 12, 14, 16, 20, 24 (se menciona en `SF.deprecations` con nombre por escalera; registro en `value-icon-size-ladder`). Vacío — tamaño proporcionado por el componente circundante (`--sf-icon--font-size`), en caso contrario 24 (en el teléfono 20), nivel `1`. |
| `mirror` | cadena | `auto` | `auto`, `on`, `off` | Giro en la parte derecha hacia la izquierda (`dir="rtl"`): `auto` gira los iconos que indican a lo largo de la línea (flechas, chevrons, enviar, responder, cancelar y repetir, listas y espacios, abrir en pestaña nueva, entrar y salir), `on` — cualquier icono, `off` — ninguno. Los relojes, casillas, elementos multimedia y logotipos en `auto` permanecen como están dibujados. |
| `type` | cadena | vacío | Vacio, `outlined` | Estilo del font de iconos: outlined — el único familia que proporciona el Framework. rounded y sharp — valores anteriores hasta 2027-01-01 y dibujan outlined. |
| `grade` | entero | `0` | de -50; a 200 | Eje GRAD del texto, desde -50 hasta 200: ajuste más fino de la saturación, que no afecta el ancho del icono. Sin ajuste: 0 en el tema claro y -25 en el oscuro (el color claro sobre fondo oscuro se percibe más grueso). |
| `optical-size` | número | `24` | de 20; a 48 | Eje de tamaño de fuente, entre 20 y 48: diseño ajustado a este tamaño en px. Sin ajuste, se sigue el tamaño del icono (20 hasta 20 px, luego el tamaño, no mayor a 48). |
| `label` | cadena | vacío | — | Nombre accesible. Si está definido — el icono se convierte en una imagen con este nombre (role img). En blanco — el icono es un ornamiento y está oculto para tecnologías de asistencia. |
| `badge-count` | cadena | vacío | — | Contador en el icono: un número entero mayor que 0 se muestra, 0 o vacío oculta el badge. Si el número es mayor que el umbral del badge, se muestra con un signo más, por ejemplo «99+»; el número exacto se incluye en el nombre accesible de el icono («Correo, 3 no leídos») y en el tooltip del badge. En el nivel de tamaño 1/3 o 1/2, el contador se representa como un punto. |
| `badge-dot` | sí/no | ninguno | — | Punto en el icono — marca sin número: hay nuevo. Se muestra cuando badge-count no está definido; cuando está definido, se dibuja como un punto. Su equivalente textual ("hay nuevo" / "new" por defecto, otro se define mediante badge-label) se incluye en el nombre accesible. |
| `badge-cap` | entero | `99` | desde 1 | El número más alto en la etiqueta; el mayor se muestra con un signo más, por ejemplo «99+». |
| `badge-label` | cadena | vacío | — | Palabras del marcador para el dictador de pantalla y la sugerencia. Para un punto, la frase completa, por ejemplo «hay algo nuevo». Para un número, las formas separadas por «\|» con `{count}` en lugar del número, por ejemplo `{count} nuevo\|{count} nuevos\|{count} nuevos`. |
| `loaded` | sí/no | ninguno | — | Subconjunto exacto que dibuja este símbolo en el lugar correspondiente; sincronizado desde el cargador, no es un interruptor para el autor. |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento dibujado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

No hay métodos públicos.

### Eventos

No tiene sus propios eventos. Los eventos generales del elemento básico están en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-icon>`, contrato `smart.icon` versión `1.4.5` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como una imagen; se recomienda una etiqueta o `aria-label`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/icon` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-icon` |

## Véase también

- [Íconas](/es/components/content/icons/) — iconos en las clases.
- [Botones con icono](/es/smart/actions/icon-buttons/) — botón compuesto por una soel icono.
