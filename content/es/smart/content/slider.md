---
title: "Carrusel de contenido"
description: "Presenta una secuencia de diapositivas con flechas, indicadores y miniaturas."
---

# Carrusel de contenido

:badge[sf-slider]{variant=outline scheme=on-surface size=1/2} :badge[1.5.0]{variant=outline scheme=on-surface size=1/2}

El carrusel presenta una diapositiva a la vez. Puedes avanzar con las flechas, los indicadores, las miniaturas o un gesto. Úsalo para material que se consulta en secuencia. Si el lector necesita comparar varios elementos, muéstralos juntos en la página.

En [Carrusel con clases CSS](/es/components/overlays-media/slider/) encontrarás la misma estructura. `<sf-slider>` construye el marcado alrededor de las diapositivas que le entregas y activa su comportamiento.

## Ejemplo

:::example {id="smart-components/slider/overview" label="Resultado" preview=sandbox log="change" log_console=true log_open=false}
:::

## Marcado

Cada elemento descendente inmediato con `slot="slide"` se convierte en un slide:

```html
<sf-slider>
  <article slot="slide">Primera diapositiva</article>
  <article slot="slide">Segundo slide</article>
</sf-slider>
```

El título, el texto y la acción de una misma tarjeta deben mantenerse dentro de un único elemento. Los espacios y comentarios entre elementos no se convierten en deslizamientos. `slide-class` agrega utilidades a la envoltura de cada deslizamiento.

## Variantes

### Imágenes y tarjetas

`root-class` · [Referencia](#atributos)

El control deslizante puede tener dos tipos, y la navegación en ellos varía.

- **Imágenes** — sin clase. Las flechas y los puntos se sitúan sobre la imagen en los paneles emergentes con sombra, por lo que se leen en cualquier captura. El bloque de diapositivas mantiene la proporción de aspecto `ratio` del primer cuadro.
- **Tarjetas** — `root-class="sf-slider--content"`: noticias, opiniones, productos. Debajo de las tarjetas, una línea: posición al principio, flechas grises al final. El borde de la siguiente tarjeta es visible para indicar que el conjunto se desplaza.

:::example {id="smart-components/slider/navigation-position" label="Imágenes y tarjetas"}
:::

### Flechas

`arrows`, `button-type`, `button-size` · [Referencia](#atributos)

`arrows` incluye flechas, que están activas por defecto. Sin `button-type`, se tienen botones marcadores grises y silenciosos: el desplazamiento no es la acción principal de la página. `button-type` elige otro aspecto — `primary`, `dark` o `light`, `button-size` — el tamaño de los botones.

:::example {id="smart-components/slider/arrows" label="Tipos de flechas"}
:::

### Puntos y contador

`dots`, `dots-type` · [Referencia](#atributos)

`dots` incluye puntos, que por defecto están presentes. Un punto mide 8 píxeles, el actual se estira en una placa de 24 × 8. Hasta siete deslizamientos tienen puntos, a partir del octavo aparece el contador «2 / 12». Sobre la imagen, los puntos se muestran en la placa, debajo de las tarjetas no los tiene. En fondo coloreado, `dots-type` define el fondo de los puntos.

:::example {id="smart-components/slider/dots-type" label="Puntos y contador"}
:::

### Miniaturas

`thumbs`, `thumbs-class`, `thumb-class` · [Referencia](#atributos)

`thumbs` agrega una barra de miniaturas debajo de las diapositivas: si la diapositiva contiene una imagen o video, la miniatura muestra dicho contenido; en caso contrario, muestra una copia de la diapositiva. `thumbs-class` y `thumb-class` añaden utilidades a la barra y a cada miniatura.

:::example {id="components/slider/smart-thumbnails" label="Control deslizante con barra de miniaturas"}
:::

### Reintento

`loop` · [Referencia](#atributos)

`loop` cierra la secuencia.

:::example {id="smart-components/slider/loop" label="Deslizador con límites y con repetición"}
:::

### Apariencia

`slide-class`, `thumbs-class`, `thumb-class` · [Referencia](#atributos)

`root-class`, `slide-class`, `thumbs-class` y `thumb-class` admiten clases de utilidad de SIMAI Framework. Utilízalas para los colores, el espaciado y los radios. El radio de una tarjeta dentro de un marco es el radio del marco menos su espaciado interior, con un mínimo de 4. Cambiar solo los estilos conserva la diapositiva actual y el foco.

:::example {id="components/slider/smart-customization" label="Apariencia"}
:::

## Estados

### Al llegar al extremo

`loop` · [Referencia](#atributos)

Sin `loop` en la secuencia hay un primer y un último slide: en el borde, la flecha en esa dirección no está accesible.

:::example {id="smart-components/slider/state-edge" label="Primera diapositiva del deslizador"}
:::

## Comportamiento

### Recorrido automático y pausa

`data-autoplay`, `data-autoplay-delay`

`data-autoplay="true"` incluye un desplazamiento automático, `data-autoplay-delay` fija una pausa entre diapositivas en milisegundos. Con un desplazamiento automático, el mismo diapositiva dibuja el botón &quot; Detener el desplazamiento &quot;. Sin el botón visible de la pausa de la diapositiva, no se hace una hoja. El botón se llama lo que hará: &quot; Después de la parada &quot;, &quot; Emprenda el desplazamiento &quot;. El truco dentro de la diapositiva detiene el desplazamiento hasta presionar el botón; el puntero sobre la diapositiva y la pestaña oculta sólo lo guardan. Con la configuración del sistema um reducir el movimiento de la transición instantánea, y el desplazamiento automático no se activa.

:::example {id="smart-components/slider/autoplay" label="Autoscrolleo con pausa"}
:::

### Movimiento

`space-between`, `speed` · [Referencia](#atributos)

Sin `space-between` y `speed`, la distancia entre los deslizamientos y la duración del transición se obtienen de los tokens de SIMAI Framework; los números en estos atributos los redefinen.

### Control desde el código

`slideNext()` e `slidePrev()` navegan hacia adelante y hacia atrás. El cambio de slide envía un evento emergente `change`; en `event.detail` `activeIndex` — el número del slide actual, `previousIndex` — el anterior, `realIndex` — el número del slide sin contar copias que añade `loop`. `refresh()` recalcula la estructura de marcado tras el cambio de tamaño del contenedor.

:::example {id="smart-components/slider/from-code" label="Navegación por el código" preview=sandbox log="change" log_open=false}
:::

## Accesibilidad

- El control deslizante — área con la descripción «carrousel»: el hablante de pantalla la llama y lee los slides como «slide, 2 de 5». Asigne al área el nombre en `aria-label` («Noticias de la empresa»); sin él, se llama «Slides».
- Con desplazamiento automático siempre hay un botón de pausa visible; mientras los slides se recorren automáticamente, la transición de slide no se indica.
- Puntos: una parada `Tab`, más adelante, las diapositivas se desplazan con flechas `←` y `→`.
- Las flechas son botones en orden `Tab` con nombres accesibles «Slide anterior» y «Slide siguiente»; los puntos se denominan «Ir al slide N».
- Los paneles fuera del área visible no son accesibles para el foco ni para las tecnologías de asistencia: los enlaces y botones dentro de ellos no entran en el orden `Tab`.
- No oculte en el recorrido automático la única copia de información importante.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `button-type` | cadena | `secondary` | — | Apariencia de las flechas: secundaria (por defecto — botones secundarios en tonos grises suaves: el desplazamiento no es la acción principal; sobre la imagen se sitúan en capas flotantes con sombra de superposición, sobre las tarjetas — tonalidad en superficie), principal (rellenados con el color principal), oscuro (rellenados en superficie), claro (efecto de fantasmas en superficie). |
| `button-size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Tamaño de los botones con flechas — tamaño `sf-icon-button`. |
| `dots` | sí/no | sí | — | — |
| `dots-type` | cadena | `primary-container` | `primary-container`, `primary`, `surface-container`, `surface-inverse`, `primary-dark`, `primary-light`, `light`, `dark`, `clear` | Fondo de los indicadores según el rol de color. Si se omite, sobre una imagen aparece una superficie flotante con sombra y bajo las tarjetas no se añade fondo. Los puntos miden 8 px y el indicador activo, 24 × 8. A partir de ocho diapositivas se usa un contador como «2 / 12». primary-container combina ese fondo con puntos on-primary-container. primary usa on-primary. surface-container aplica una superficie neutra elevada con on-surface. surface-inverse usa on-surface-inverse. Nombres anteriores admitidos hasta el 2027-01-01: primary-dark equivale a primary-container, primary-light a primary, light y clear a surface-container, y dark a surface-inverse. |
| `dots-size` | cadena | `2` | `1`, `2` | Nivel de tamaño en puntos. |
| `thumbs` | sí/no | ninguno | — | — |
| `thumbs-class` | cadena | vacío | — | — |
| `thumb-class` | cadena | vacío | — | — |
| `arrows` | sí/no | sí | — | — |
| `loop` | sí/no | ninguno | — | — |
| `space-between` | número | `12` | — | — |
| `speed` | número | `450` | — | — |
| `slide-class` | cadena | vacío | — | — |
| `ratio` | cadena | `16/9` | `16/9`, `4/3`, `3/2`, `1/1`, `21/9`, `auto` | Marco del slider de imágenes: el bloque de slides mantiene esta proporción desde el primer frame hasta la llegada del código, para que la página no salte. auto — altura propia de los slides. El slider de tarjetas (clase raíz sf-slider--content) toma la altura de las tarjetas y no la considera. |
| `indicator` | cadena | `under` | `under`, `inside` | Posición de los puntos (o del contador «2 / 12» a partir de ocho diapositivas) y del botón de pausa en un carrusel de imágenes o de portada. `under` (predeterminado): debajo de la imagen con un espacio de separación. `inside`: superpuestos en la parte inferior, a `--sf-space-2` del borde, sin fondo ni oscurecimiento. El contador se sitúa en la esquina final. Los carruseles de tarjetas (`root-class="sf-slider--content"`) y los que tienen miniaturas conservan los controles debajo de la imagen. |
| `indicator-ink` | cadena | `auto` | `auto`, `light`, `dark`, `outline` | Color del indicador superpuesto a la imagen (`indicator="inside"`). Con `auto` (predeterminado), el carrusel mide la franja de la imagen bajo los puntos cuando cambia la diapositiva, se carga una imagen o cambia el tamaño. Elige el color claro (`--sf-on-surface-media`) u oscuro (`--sf-surface-media-active`) que más destaque, con la transición `--sf-duration-normal`. Usa `outline` si no puede medir la imagen (por CORS, por tratarse de un vídeo o fondo, o porque aún no se ha cargado), si la franja contiene claros y oscuros con un contraste de 3:1, incluso en bandas estrechas, o si ningún color alcanza 3:1. `light` y `dark` fijan el color. `outline` muestra puntos claros totalmente opacos con un borde oscuro de 1 px: al menos uno de los dos alcanza 3:1 en cualquier parte de la imagen. La variable pública `--sf-slider-indicator-ink` tiene prioridad sobre todos estos valores. |
| `aria-label` | cadena | vacío | — | — |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento dibujado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `refresh()` | objeto | Vuelve a vincular el desplazador después de cambiar sus slides: transmite los atributos data y reconstruye Swiper, conservando los eventos vinculados. Devuelve el elemento. |
| `slideNext()` | objeto | Avanza al siguiente slide, como la flecha «adelante». Devuelve la etiqueta. |
| `slidePrev()` | objeto | Pasa al slide anterior, como la flecha «atrás». Vuelve la etiqueta. |
| `getSlider()` | objeto o vacío | Instancia de Swiper en el que se construye el slider, o null hasta la asignación. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `change` | `{ activeIndex: number, realIndex: number, previousIndex: number }` | — |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-slider>`, contrato `smart.slider` versión `1.5.0` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | Mientras se carga el código, en el lugar del componente se muestra una plantilla «bloque» (el servidor escribe `data-sf-skeleton="block"`). Más detalles — [Caja antes del código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como una región de la página; se recomienda una etiqueta o `aria-label`; mediante teclado: `Tab`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/slider` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-slider` |

## Véase también

- [Controlador de contenido por clases](/es/components/overlays-media/slider/) — el mismo controlador en marcado estático.
