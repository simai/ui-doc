---
title: "Avatar"
description: "Representa a una persona u organización mediante una imagen, unas iniciales o un icono, con o sin etiqueta."
---

# Avatar

:badge[sf-avatar]{value=1.8.8 variant=outline scheme=on-surface size=1/2}

El avatar representa a una persona u organización mediante una foto, sus iniciales o un icono de reserva. También puede indicar si está en línea o si su perfil está verificado. Para combinar un avatar con un enlace o mostrar un grupo, consulta [Avatares](/es/smart/content/avatars/).

El elemento utiliza las clases de [Avatares](/es/components/content/avatars/). Puedes usar esas clases para crear marcado estático sin JavaScript.

## Ejemplo

:::example {id="smart-components/avatar/overview" label="Iniciales, estado y etiqueta"}
:::

## Marcado

Indica el nombre de la persona en `aria-label` y proporciona una imagen, un texto o el nombre del que se extraerán las iniciales.

```html
<sf-avatar text="AB" aria-label="Ana Beltrán"></sf-avatar>
```

`template` elige la disposición: `default` para un avatar individual, `label` para un avatar con etiqueta y `card` para una tarjeta. Consulta [Etiqueta](#etiqueta) y [Tarjeta](#tarjeta). Los slots `online-indicator`, `company-badge` y `verified-badge` permiten sustituir el icono de estado.

## Variantes

### Contenido

`image-url`, `text`, `heading` · [Referencia](#atributos)

El componente elige, por este orden, la imagen de `image-url`, el texto de `text` y las iniciales obtenidas de `heading` o definidas explícitamente en `aria-label`. Si faltan todos, muestra un icono de persona. La imagen es decorativa: `aria-label` proporciona el nombre de la persona.

:::example {id="smart-components/avatar/content" label="Contenido"}
:::

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

`size` elige el nivel desde `1/4` hasta `3` (por defecto `1`).

:::example {id="smart-components/avatar/sizes" label="Tamaños de 1/4 a 3"}
:::

### Tamaño según el texto por línea

`line` · [Referencia](#atributos)

Si el avatar aparece junto a una etiqueta en una fila o celda de tabla, define `line` como `1/2`, `1` o `2`. El avatar ocupará el alto de una línea de texto de ese tamaño de formulario sin aumentar la altura de la fila.

:::example {id="smart-components/avatar/line" label="Tamaño según el texto por línea"}
:::

### Formulario

`shape` • por defecto `circle` • [guía](#atributos)

`shape="square"` hace que el avatar sea cuadrado — para organizaciones y proyectos; por defecto es redondo (`circle`).

:::example {id="smart-components/avatar/shapes" label="Redondo y cuadrado"}
:::

### Estado

`status`, `aria-label` · [Referencia](#atributos)

`status` añade un indicador en la esquina del avatar. `online` y `offline` muestran un punto de presencia. `company` y `verified` muestran los iconos de organización y perfil verificado. El indicador es decorativo, así que incluye el estado en `aria-label`. Puedes utilizar los slots `online-indicator`, `company-badge` y `verified-badge` para sustituir el icono correspondiente.

:::example {id="smart-components/avatar/status" label="Cuatro valores de status"}
:::

### Contador y punto de estado

`badge-count`, `size`, `badge-dot` · [Referencia](#atributos)

- `badge-count` añade un contador en la esquina superior del lado final del avatar. Usa un entero mayor que `0`. El valor `0` o un valor vacío ocultan la insignia. El tamaño de la insignia depende de `size`: para `1/4`, `1/3` y `1/2`, el contador se representa como un punto.
- `badge-dot` — punto sin número: hay nuevo.
- `badge-cap` — umbral, por defecto `99`: un número mayor que el umbral se muestra como `99+`.
- `badge-label` permite sustituir las expresiones «sin leer» y «hay novedades». Indica las formas de plural mediante `|` y usa `{count}` para insertar la cifra.

El texto se añade al nombre accesible del botón, por ejemplo «Ana Beltrán, 3 sin leer». Este nombre incluye siempre la cifra exacta. El indicador `status` permanece en la esquina inferior del lado final. Para los detalles de la insignia, consulta [Insignia anclada](/es/components/feedback/badges/#insignia-anclada).

:::example {id="smart-components/avatar/badge" label="Contador y punto de estado"}
:::

### Etiqueta

`heading`, `description`, `no-wrap` · [Referencia](#atributos)

`template="label"` sitúa una etiqueta junto al avatar: `heading` contiene el nombre y `description` la segunda línea. Con `no-wrap` las líneas que no caben terminan en puntos suspensivos.

:::example {id="smart-components/avatar/label" label="Etiqueta"}
:::

### Tarjeta

`heading`, `meta`, `description` · [Referencia](#atributos)

`template="card"` muestra una tarjeta con la imagen, `heading` y la línea `meta` (o `description`) con el icono `meta-icon`. `card-variant` define la proporción de la imagen (`square` o `portrait`) y `image-alt` su texto alternativo. Sin foto, la tarjeta reserva el espacio de la imagen con la misma proporción: con un nombre en `heading`, muestra las iniciales sobre un tono (`hue="auto"` si `hue` está vacío); sin nombre, un icono de persona sobre un relleno neutro.

:::example {id="smart-components/avatar/card" label="Tarjetas con foto y sin foto" preview=sandbox}
:::

### Color de las iniciales

`hue`, `heading`, `aria-label` · [Referencia](#atributos)

Por defecto, un avatar con iniciales es gris. `hue` le aplica un tono de la [paleta estática](/es/guide/colour/palettes/#paleta-estática). En ambos temas, el fondo usa un tono claro y las letras, uno oscuro. Así, el color ayuda a distinguir a las personas en una lista de conversaciones.

`hue="auto"` elige uno de ocho tonos (`pink`, `amber`, `lime`, `green`, `teal`, `sky`, `indigo` o `violet`) a partir del nombre. Toma primero `heading`, después `aria-label` y finalmente `text`. Un mismo nombre produce el mismo color en todos los navegadores y en el servidor. El servidor puede incluir la clase correspondiente en el HTML inicial. Sin nombre, el avatar permanece gris.

El color se basa solo en las iniciales: el avatar con imagen muestra la imagen, mientras que el icono de persona permanece en gris. La variable `--sf-avatar-background-color` domina el tono. En el marcado sin componente, las clases son: `sf-avatar sf-avatar--text sf-hue-teal`.

:::example {id="smart-components/avatar/tones" label="Color de las iniciales"}
:::

## Estados

### Deshabilitado

`disabled` · [Referencia](#atributos)

`disabled` desactiva el botón del avatar en las plantillas `default` y `label`.

:::example {id="smart-components/avatar/state-disabled" label="Avatar normal y no accesible"}
:::

## Comportamiento

### Presionado y creación desde script

En las plantillas `default` y `label`, el avatar es un botón nativo. El elemento no emite eventos propios. Asocia la apertura del perfil o menú al evento habitual `click`.

```js
const avatar = await SF.createAsync('avatar', {
  text: 'AB',
  ariaLabel: 'Ana Beltrán',
  status: 'online',
});
document.querySelector('.team').append(avatar);
avatar.addEventListener('click', () => openProfile('anna'));
```

## Uso

### Menú de usuario

El avatar en la barra abre [el menú](/es/smart/navigation/context-menu/) correspondiente a lo que pertenece a la persona. La primera línea es el encabezado con nombre y correo: se muestra bajo qué cuenta de acceso se está trabajando. A continuación, perfil, notificaciones, tema, ajustes; «Salir» es el último, separado. El contador `badge-count` indica la presencia de nuevos antes de abrir el menú. El nombre accesible es el nombre y su función («Ana Beltrán, menú de usuario»), `aria-haspopup="menu"` indica que se abrirá el menú.

:::example {id="smart-components/avatar/user-menu" label="Avatar"}
:::

### Visitante y entrada

El invitado ve el botón «Iniciar sesión» en el mismo lugar. El botón y el avatar tienen el mismo tamaño (`size="1/2"`), por lo que la cabecera no cambia de altura tras el ingreso.

:::example {id="smart-components/avatar/sign-in" label="Visitante y entrada"}
:::

## Accesibilidad

- El avatar en los temas `default` e `label` — botón en el orden `Tab`. Asigne a él `aria-label` con el nombre de una persona; sin él, el botón se llama «Avatar» en la página en ruso y «Avatar» en las demás, y dicho nombre no transmite ninguna información.
- La imagen y los iconos de estado están ocultos para el hablante de pantalla. Si el estado es importante, úselo en el nombre: «María Kozlova, en línea».
- En el template `label`, el nombre visible en `heading` y `aria-label` de el botón se repiten en sentido: así debe ser; el botón recibe el nombre, la etiqueta permanece como texto adjunto.
- En el modelo `card`, el botón no tiene; el texto alternativo de la imagen establece `image-alt`.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `size` | cadena | `1` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3` | Tamaños del avatar: `1/4` y `1/3` para una marca junto a texto pequeño, `1` como valor predeterminado y `2` y `3` para perfiles. En escritorio, los tamaños de `1/4` a `3` miden 16 / 24 / 32 / 40 / 48 / 56 px. `1/4` mide 16 px con cualquier pantalla y densidad (C132 (5)). En zonas compactas (`data-sf-density="compact"`), cada tamaño a partir de `1/3` baja un nivel: 16 / 20 / 24 / 32 / 40 / 48. En móviles: 16 / 20 / 28 / 36 / 44 / 52. Desde `1/3` se muestran dos iniciales. En `1/4` se muestra una (C152 (3)). |
| `line` | cadena | vacío | Vacio, `1/2`, `1`, `2` | Avatar de altura igual a la altura de la línea de texto de este tamaño — para el avatar junto a la etiqueta en una línea o en una celda de tabla. |
| `shape` | cadena | `circle` | `circle`, `square` | `circle` (por defecto) — para el usuario; `square` — para una organización, proyecto, grupo o canal, bot o aplicación (C152 (4)). El redondeo del cuadrado aumenta con el nivel: 4 px en `1/4` y `1/3`, 8 en `1/2` y `1`, 12 en `2` y `3`. |
| `href` | cadena | vacío | — | Hace que el avatar sea un enlace a esta dirección (perfil): una pausa con Tab, nombre — nombre de la persona (C152 (1)). Sin ello, el avatar es una imagen: rol `img` con nombre, sin pausa con Tab ni anillo al pasar el ratón, — si no tiene su propia acción: elemento que abre el menú o panel emergente (`slot="trigger"` o `aria-haspopup` en el host) — botón. |
| `image-url` | cadena | vacío | — | Dirección de la imagen. Debajo de ella se encuentran las iniciales según `text` (o `heading`); en caso contrario, un indicador de bloqueo: la foto se muestra sobre ellas cuando se carga y se elimina si no se carga (C152 (2)). Si está vacío, se muestran las iniciales; en caso contrario, el icono (`icon`, por defecto `person`). |
| `image-alt` | cadena | vacío | — | Texto de sustitución de la imagen, si la imagen comunica algo que no está presente en el nombre visible. |
| `no-wrap` | sí/no | ninguno | — | En las plantillas `label` y `card`, limita el título y la descripción a una línea cada uno. Si falta espacio, muestra puntos suspensivos. En `label`, el texto completo aparece en `title` de cada línea. Sin esta opción, el texto pasa a la línea siguiente y hasta una palabra muy larga puede dividirse para caber. |
| `text` | cadena | vacío | — | Iniciales que se muestran si no hay imagen y mientras se carga una imagen. Si se omiten, se extraen de `heading` sin contar las formas jurídicas, los tratamientos ni las partículas del nombre. Para un correo se toma la primera letra anterior a «@». En el tamaño `1/4` solo aparece una letra. |
| `icon` | cadena | vacío | — | Icono de Material Symbols para un bot, sistema o servicio. Si faltan imagen y texto, sustituye a las iniciales. El nombre sigue identificando el avatar. Si se omite el icono, se usan las iniciales o, en su ausencia, person. Tanto el icono personalizado como person se muestran sobre un fondo neutro. |
| `hue` | cadena | vacío | Vacio, `auto`, `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown`, `gray` | Tono de la paleta estática para las iniciales. El fondo utiliza el color container del tono y el texto, on-container. Un valor vacío conserva el aspecto neutro. auto elige uno de ocho tonos (pink, amber, lime, green, teal, sky, indigo, purple) a partir de heading, aria-label o el texto, en ese orden. La función hash produce el mismo resultado en el navegador y en el servidor. Sin nombre, se usa el aspecto neutro. El tono afecta solo a las iniciales. La imagen y el icono de reserva conservan su aspecto. La plantilla card sin foto también muestra las iniciales con este tono y utiliza auto cuando hue está vacío. --sf-avatar-background-color y --sf-avatar-color siguen teniendo prioridad. |
| `expressive` | sí/no | ninguno | — | Variante decorativa. A partir de 64 px, un avatar con iniciales y tono muestra una cubierta en la que el fondo pasa hacia la esquina opuesta al segundo nivel de contenedor del tono. El texto conserva su color. La escala normal termina en el tamaño 3 (56 px), por lo que esos avatares conservan el fondo plano. Solo los avatares de al menos 64 px reciben la cubierta. Las fotos, los iconos de reserva y los avatares neutros también conservan el fondo plano. Por defecto está desactivada. data-sf-style="expressive" la activa para los avatares contenidos en la raíz o el contenedor. data-sf-style="strict" la desactiva de nuevo. |
| `status` | cadena | `none` | `none`, `online`, `away`, `offline`, `company`, `verified` | Indicador en la esquina. `online` muestra un punto y `away` un anillo vacío si la aplicación lo pide. `offline` deja la esquina vacía, ya que en una lista larga los puntos grises parecen indicar actividad (C152 (5)). `company` y `verified` muestran sus respectivos iconos. `none` no muestra indicador. El nombre accesible incluye «en línea», «ausente» o «sin conexión» en el idioma de la página. |
| `heading` | cadena | vacío | — | Nombre de la persona: se imprime en los modelos label y card, se extraen las iniciales, y sirve como nombre accesible del avatar si no se ha definido aria-label. |
| `description` | cadena | vacío | — | Fila con el nombre en los modelos label y card: rol, equipo. |
| `meta` | cadena | vacío | — | Hecho breve en la plantilla de la tarjeta, por ejemplo, la ciudad, con un icono meta-icon antes de él. |
| `meta-icon` | cadena | vacío | — | Ícono antes de meta en el modelo de tarjeta (nombre Material Symbols). |
| `card-variant` | cadena | `square` | `square`, `portrait` | Imagen del template card: cuadrada (por defecto) o retrato — imagen alta sobre el texto. |
| `disabled` | sí/no | ninguno | — | Dibuja el avatar como no accesible y, si es un botón, lo hace inactivo. |
| `badge-count` | cadena | vacío | — | Contador en el avatar. Un entero mayor que 0 muestra la insignia. El valor 0 o uno vacío la ocultan. Si se supera badge-cap, se muestra el límite con un signo más, por ejemplo «99+». El nombre accesible («Ana Beltrán, 3 sin leer») y la ayuda de la insignia siempre contienen la cifra exacta. Sobre un ancla de tamaño 1/3 o 1/2, el contador se representa como un punto. |
| `badge-dot` | sí/no | ninguno | — | Un punto sin cifra indica que hay novedades. Aparece cuando no se define badge-count. Si se define, el contador se representa como un punto. El nombre accesible incluye el texto equivalente («hay novedades», «new» en inglés, o el definido por badge-label). |
| `badge-cap` | entero | `99` | desde 1 | El número más alto en la etiqueta; el mayor se muestra con un signo más, por ejemplo «99+». |
| `badge-label` | cadena | vacío | — | Palabras del marcador para el dictador de pantalla y la sugerencia. Para un punto, la frase completa, por ejemplo «hay algo nuevo». Para un número, las formas separadas por «\|» con `{count}` en lugar del número, por ejemplo `{count} nuevo\|{count} nuevos\|{count} nuevos`. |
| `aria-label` | cadena | vacío | — | Vacio — encabezado, en caso contrario texto, en caso contrario palabra en el idioma de la página. |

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
| Etiqueta | `<sf-avatar>`, contrato `smart.avatar` versión `1.8.8` |
| Distribución | Lanzamiento de Framework `ui-87018fb0417e` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como una imagen; se recomienda una etiqueta o `aria-label`; desde teclado: `Tab`. |
| Código fuente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/avatar` |
| Regla de clases | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-avatar` |

## Véase también

- [Avatares](/es/components/content/avatars/) — la misma apariencia en los niveles, sin elemento inteligente.
- [Ávatares](/es/smart/content/avatars/) — combinaciones predefinidas de ávatares.
- Recetas: [Lista de mensajes y conversaciones](/es/recipes/find/mail-chat-list/)
