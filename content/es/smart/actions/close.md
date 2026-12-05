---
title: "Botón de cierre"
description: "Cierra una ventana, un panel o un mensaje con un botón en forma de aspa."
---

# Botón de cierre

:badge[sf-button-close]{variant=outline scheme=on-surface size=1/2} :badge[1.4.7]{variant=outline scheme=on-surface size=1/2}

Usa `<sf-button-close>` para cerrar ventanas, paneles, avisos, banners o visores de fotos. También sirve para quitar etiquetas o vaciar un campo de búsqueda. El botón recibe el foco con el teclado y responde a Intro y a la barra espaciadora. Su nombre accesible predeterminado es «Cerrar» en el idioma de la página. Escucha el evento `click` para ejecutar la acción. El aspa conserva un trazo de 2 px incluso en los tamaños más pequeños.

Para HTML estático sin JavaScript, consulta el [botón de cierre con clases CSS](/es/components/actions/close/).

## Ejemplo

:::example {id="smart-components/close/overview" label="Botón de cierre" preview=inline}
:::

```html
<!-- Ventanas, paneles, avisos y banners -->
<sf-button-close aria-label="Cerrar aviso"></sf-button-close>
<!-- Quitar etiquetas, vaciar campos o eliminar un elemento de la línea -->
<sf-button-close appearance="plain" scheme="on-surface-variant" aria-label="Borrar búsqueda"></sf-button-close>
<!-- Sobre fotos o vídeos -->
<sf-button-close appearance="media" size="1" aria-label="Cerrar vista previa"></sf-button-close>
```

## Cuándo usarlo

- **Cerrar una ventana, un panel o un mensaje, o quitar una etiqueta.** Usa `<sf-button-close aria-label="…">`. El elemento proporciona el botón y ajusta el tamaño del aspa.
- **Si el marcado existente contiene un aspa dentro de un botón nativo** (`<button class="sf-icon-button …"><sf-button-close>`), el elemento interior solo dibuja el aspa. El botón exterior proporciona el nombre y ejecuta la acción. Para migrar, usa directamente `<sf-button-close aria-label="…">`.
- **Eliminar datos.** Usa un botón con un icono de papelera. El aspa sirve para cerrar u ocultar un elemento.

## Aspecto

### Estilo

`appearance` · valor predeterminado: `ghost` · [referencia](#atributos)

| Estilo | Aspecto | Dónde usarlo |
|:---|:---|:---|
| `ghost` | El aspa hereda el color del texto. Al pasar el puntero, aparece un fondo. | Ventanas, paneles, avisos y tarjetas |
| `plain` | El aspa se oscurece al pasar el puntero. Al recibir el foco, muestra un contorno sin fondo. | Etiquetas, campos que se pueden vaciar y elementos que se quitan de una línea |
| `media` | Aspa blanca sobre un círculo oscuro translúcido, tanto en el tema claro como en el oscuro. | Fotos y vídeos |

Con `radius="rounded"` el fondo de `ghost` es circular, a juego con los botones de icono redondos. Sobre una barra o un banner de color, usa `backdrop="color"` para que el aspa herede el color del texto.

:::example {id="smart-components/close/appearance" label="Estilos ghost, plain y media" preview=inline}
:::

### Tamaño

`size` · valor predeterminado: `1/3` · [referencia](#atributos)

Los tamaños `1/3`, `1/2`, `1`, `2` y `3` miden respectivamente 28, 32, 40, 48 y 56 px en escritorio, y 24, 28, 36, 44 y 52 px en teléfonos. Corresponden a las dimensiones de `sf-button-icon` y a la altura de `sf-button` en cada tamaño. El valor predeterminado es `1/3` (28 px en escritorio). Junto a botones de tamaño `1`, usa `size="1"`.

:::example {id="smart-components/close/sizes" label="Tamaños" preview=inline}
:::

`height` ajusta la altura por separado. Admite los mismos valores que `sf-button`: `low`, `default`, `high` y `highest`. El botón sigue siendo cuadrado y el aspa mantiene su tamaño. Sin `size`, `<sf-button-close height="low">` mide 32 px, o 28 px en un teléfono o en una zona compacta, como la de un aviso.

## Accesibilidad

`<sf-button-close>` forma parte del orden de tabulación y responde a Intro y a la barra espaciadora. Sin `aria-label`, su nombre accesible es «Cerrar» en el idioma de la página. Si hay varios botones de cierre, indica qué cierra cada uno, por ejemplo «Cerrar aviso». Con `disabled` el aspa se atenúa en todos los estilos.

Dentro de un botón nativo, el elemento solo dibuja el icono: permanece oculto para los lectores de pantalla y no recibe el foco. El botón exterior proporciona el nombre y gestiona la activación.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `size` | cadena | `1/3` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | El botón cuadrado usa la escala de los botones de icono. Los tamaños 1/3, 1/2, 1, 2 y 3 corresponden a 28, 32, 40, 48 y 56 px en escritorio, y a 24, 28, 36, 44 y 52 px en teléfonos. El aspa toma el tamaño correspondiente. Los tamaños 1/4 y 4–7 solo cambian el glifo: el botón toma el tamaño de control más cercano. El trazo siempre mide 2 px. |
| `height` | cadena | `default` | `low`, `default`, `high`, `highest` | Como en sf-button y sf-button-icon, el tamaño fija las dimensiones de base y el aspa; la altura selecciona uno de cuatro niveles sin deformar el botón. En tamaño 1 las alturas son 32/40/48/56 px en escritorio y 28/36/44/52 px en teléfonos. Si solo indicas la altura, el control parte del tamaño 1 y baja un nivel en zonas compactas. Por ejemplo, `<sf-button-close height="low">` mide 32 px, o 28 px en zonas compactas o teléfonos, como en un aviso. Un tamaño explícito también baja un nivel en zonas compactas. Usa `data-sf-density="normal"` para recuperar el tamaño habitual. Si omites ambos atributos, se usa 1/3. Dentro de un botón nativo solo se dibuja el aspa y la altura no tiene efecto. Los valores desconocidos se interpretan como default. |
| `appearance` | cadena | `ghost` | `ghost`, `plain`, `media` | Estilo del aspa (C14). Con `ghost` hereda el color del texto y muestra un fondo con la forma definida por `radius` al pasar el puntero o pulsar. Con `plain` se oscurece al pasar el puntero y muestra el contorno de foco sin fondo. Es adecuado para quitar etiquetas, vaciar campos o quitar elementos de una línea. Con `media` el aspa es blanca sobre un círculo oscuro translúcido en ambos temas. |
| `radius` | cadena | `default` | `default`, `rounded` | Forma del fondo en `ghost`. Usa `default` para un cuadrado con esquinas redondeadas o `rounded` para un círculo. `plain` no tiene fondo y `media` siempre es circular. |
| `scheme` | cadena | `on-surface` | `on-surface`, `on-surface-variant` | Color del aspa: el del texto o un tono más suave que pasa a `on-surface` al colocar el puntero encima. En `media` siempre es blanca. |
| `backdrop` | cadena | `surface` | `surface`, `color` | Superficie que hay detrás del aspa. Usa `surface` en páginas, tarjetas y ventanas. Sobre una barra o un banner de color, usa `color`: el aspa hereda el color del texto y el fondo utiliza ese color en los niveles de estado 8 y 12. |
| `disabled` | booleano | false | — | Desactiva el botón, quita el fondo, aplica el color desactivado al aspa y excluye el control del orden de tabulación. |
| `aria-label` | cadena | vacío | — | Nombre accesible que identifica la acción y su destino. |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `template` | cadena | `default` | — | Nombre de la plantilla de renderizado. `default` selecciona la plantilla incorporada. |
| `root-class` | cadena | vacío | — | Clases CSS adicionales para el elemento renderizado. |
| `root-style` | cadena | vacío | — | Estilos adicionales para el elemento renderizado, por ejemplo `max-width: 20rem`. |

Cada atributo tiene una propiedad equivalente en camelCase. Por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad de `template` se llama `templateName`.

### Métodos

No hay métodos públicos.

### Eventos

El componente no emite eventos propios. Los eventos compartidos se describen en la [interfaz base](/es/guide/smart-components/model/#interfaz-base).

### Acerca del componente

| | |
|:---|:---|
| Etiqueta | `<sf-button-close>`, contrato `smart.button-close`, versión `1.4.7` |
| Distribución | Versión de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Los lectores de pantalla lo anuncian como botón. Proporciona una etiqueta o `aria-label`. Teclado: `Tab`, `Intro` y `Espacio`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/button-close` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-button-close` |

## Véase también

- [Botones con icono](/es/smart/actions/icon-buttons/) para otras acciones que solo muestran un icono.
- [Ventana modal](/es/smart/overlays/modal/) para una ventana con su propio botón de cierre.
- [Botón de cierre con clases CSS](/es/components/actions/close/) para usar el mismo símbolo en HTML estático.
- Recetas: [Cabeceras destacadas y promociones](/es/recipes/decorate/hero-and-promo/).
