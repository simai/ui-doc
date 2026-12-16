---
title: "Panel lateral"
description: "Paneles que se abren desde un borde de la pantalla: paneles modales y no modales, columnas acopladas y paneles inferiores."
profile: reference
---

# Panel lateral

:badge[sf-drawer]{variant=outline scheme=on-surface size=1/2} :badge[1.22.2]{variant=outline scheme=on-surface size=1/2}

Un panel lateral se abre desde un borde de la pantalla. Puede ser modal con fondo atenuado (valor predeterminado), no modal (`modal="false"`), una columna acoplada a la página (`docked`) o un panel inferior (`placement="bottom"`). Úsalo para filtros, detalles de un registro, ayuda junto a un formulario, una biblioteca de bloques o las propiedades de un editor de páginas. Puedes combinar `modal` con las demás opciones.

El uso de `sf-modal` con `position="inline-start"`, `"inline-end"` o `"bottom"` para crear un panel lateral o inferior está obsoleto. Seguirá funcionando hasta el 1 de enero de 2027 y aparece en `SF.deprecations.list()`. Para paneles nuevos, usa `sf-drawer`.

## Ejemplo

:::example {id="smart-components/drawer/overview" label="Panel no modal" preview=sandbox}
:::

## Marcado

Asigna al panel un `id`, un título y un modo. Un botón puede abrirlo sin código adicional.

```html
<button type="button" data-drawer="toggle" aria-controls="help">Ayuda</button>
<sf-drawer id="help" modal="false" placement="inline-end" heading="Ayuda">
  <p>El nombre aparece en la pestaña del navegador.</p>
</sf-drawer>
```

En el botón, establece `data-drawer="toggle"` (o usa `open` o `close`) y asigna a `aria-controls` el `id` del panel. El atributo `open` en `<sf-drawer>` muestra el panel de inmediato. El panel incluye su propio botón de cierre en la cabecera. Usa `show-close="false"` para ocultarlo, `close-placement="outside"` para situarlo fuera del borde y `close-label` para cambiar su nombre. `close-on-esc` y `close-on-overlay` controlan el cierre con `Escape` y al pulsar el fondo.

De forma predeterminada, el panel atenúa la página, retiene el foco, bloquea el desplazamiento y devuelve el foco al control de apertura al cerrarse. Al abrirlo, recibe el foco el elemento con `autofocus` o, en su ausencia, el primer campo. Si tampoco hay campos, lo recibe el panel, identificado por su título. Por eso, en una ficha de lectura, un valor con botón de copia o una lista de enlaces, el primer botón no recibe el foco automáticamente. `modal="false"` elimina el fondo atenuado, el bloqueo de desplazamiento y la retención del foco. En un panel modal, `overlay="false"` oculta únicamente el fondo.

El control de cierre utiliza el [botón de cierre](/es/smart/actions/close/), `sf-button-close`.

Usa `heading` para mostrar un título o `label` para proporcionar un nombre accesible sin título visible.

## Variantes

### Lado

Usa `placement="inline-start"` o `inline-end` para seguir la dirección de escritura. El lado se invierte cuando el texto se escribe de derecha a izquierda. Usa `placement="bottom"` para un [panel inferior](#panel-inferior).

:::example {id="smart-components/drawer/placement" label="Lado del panel" preview=sandbox}
:::

### Tamaño

Elige una de las tres anchuras o la pantalla completa. `size="1/2"`, `"1"` (predeterminada) y `"2"` corresponden a 44, 52 y 64 caracteres en la escala de anchura (`--sf-measure-44/52/64`), o a 352, 416 y 512 px con texto de 16 px. La anchura aumenta con el tamaño del texto. `full` ocupa toda la anchura y usa esquinas rectas. Cada tamaño indica la anchura exterior del panel. En escritorio hay 20 px de espacio interior a cada lado del contenido. Para personalizar la anchura, añade un [control de anchura](/es/smart/overlays/resizer/) con límites de `1/2` a `2`. Un `width` fuera de la escala se admite hasta el 1 de enero de 2027 y genera un único aviso en la consola y en `SF.deprecations.list()`.

En los paneles con una columna lateral para las secciones de una ficha o un índice, especifica la anchura adicional mediante `aside-width`. Se suma a la del panel para que los campos mantengan su anchura prevista. Un panel `1` con `aside-width="240px"` mide 416 + 240 px. El panel no supera la anchura de la ventana. En móviles, la columna no añade anchura.

Por debajo de 44rem, todos los paneles laterales ocupan la pantalla, sin bordes ni esquinas redondeadas. Para cerrar el panel, deslízalo hacia el borde. El panel sigue el dedo y se cierra al arrastrarlo un cuarto de su anchura o con un deslizamiento rápido. El gesto respeta los campos, botones y elementos con desplazamiento horizontal propio.

El ejemplo usa una ventana de escritorio de 1280 px y permite desplazarse horizontalmente dentro de su columna. Por debajo de 44rem, los cuatro paneles ocuparían toda la pantalla.

:::example {id="smart-components/drawer/sizes" label="Tamaños" preview=sandbox viewport=desktop}
:::

### Panel acoplado

Usa `docked` para convertir el panel en una columna `role="region"` junto a la página, sin fondo atenuado, bloqueo de desplazamiento ni retención del foco. Marca el contenedor de la página con `data-sf-drawer-dock-host`. SIMAI Framework añade a cada lado un espacio interior igual a la anchura total de los paneles acoplados abiertos en ese lado. Admite paneles en ambos lados a la vez.

:::example {id="smart-components/drawer/docked" label="Paneles acoplados" preview=sandbox}
:::

La anchura de `data-sf-drawer-dock-host` determina si el panel reserva espacio. Al alcanzar o superar el punto de cambio, desplaza la página. Por debajo, se superpone a ella. El componente observa los cambios de anchura del contenedor y, si no hay contenedor, usa la anchura de la ventana. El contenedor del ejemplo es más estrecho que el punto de cambio. Para ver cómo se desplaza la página, abre la vista previa adaptable y elige la anchura de escritorio.

### Panel inferior

Usa `placement="bottom"` para el panel inferior compartido. Sube desde abajo, con las esquinas superiores redondeadas y un tirador de 24 × 4 px en todos los tamaños de pantalla. Ocupa el espacio disponible hasta un máximo de 44rem y se centra. Los menús de móvil, los ajustes, los formularios emergentes y los diálogos usan la misma apariencia y se cierran con el mismo gesto hacia abajo.

- Define `snap="auto|half|full"` para elegir la altura en reposo: la de su contenido hasta el espacio disponible bajo la cabecera de la aplicación, la mitad del espacio o todo el espacio.
- El tirador es un botón de tamaño 1/2. Al pulsarlo o presionar `Enter`, alterna entre media altura y altura completa. Las flechas arriba y abajo recorren `auto`, `half` y `full`. Cada cambio emite `sf-drawer-snapped`. Para ajustar la altura desde código, usa `setSnap()`.
- Desliza hacia abajo sobre el tirador o la cabecera para cerrar el panel o pasar de `full` a `half`. Desliza hacia arriba para ocupar toda la altura. El panel acompaña al dedo.
- El panel inferior modal mantiene el foco en su interior y lo devuelve al cerrarse. `Escape` cierra únicamente la capa superior.
- El panel respeta el área segura inferior. Si se prefiere movimiento reducido, aparece sin animación.

El panel inferior se superpone siempre a la página. La opción `docked` no cambia su comportamiento.

:::example {id="smart-components/drawer/sheet" label="Panel inferior" preview=sandbox}
:::

## Comportamiento

### Punto de cambio para el acoplamiento

El punto de cambio predeterminado es 48rem. Para un solo panel, cámbialo mediante `dock-breakpoint`. Para varios, define `--sf-drawer-dock-breakpoint` en la raíz, el contenedor o un antecesor. El atributo tiene prioridad. Usa una longitud en `rem`, `em` o `px`. Cada panel evalúa su propio punto de cambio. En una página con texto y paneles laterales, puede convenir un valor mayor para que estos se superpongan al texto antes de estrechar demasiado la columna de lectura. Por ejemplo, define `--sf-drawer-dock-breakpoint: 64rem` en la raíz y `dock-breakpoint="80rem"` en un panel concreto.

La columna acoplada usa el fondo de la página (`--sf-surface-page`) y un borde que la separa del contenido, sin sombra. Si falta espacio, el panel pasa a una superficie elevada con sombra. Su raíz indica la posición mediante `data-sf-drawer-column="true"` o `"false"`. Usa `--sf-drawer-background` para cambiar el fondo en ambas posiciones.

Las anchuras de los paneles abiertos están disponibles en `--sf-drawer-dock-inline-start` y `--sf-drawer-dock-inline-end`. Para la altura de la cabecera sobre paneles acoplados, usa `--sf-drawer-dock-block-start`.

### Paneles bajo la cabecera de la aplicación

Por defecto, un panel deslizante comienza en el borde superior de la ventana y cubre la cabecera de la aplicación, incluidos el botón Atrás, el título y las acciones. Asigna a `--sf-drawer-block-start` la altura de esa cabecera para que todos los paneles, incluidos los modales, los inferiores y sus fondos, comiencen debajo de ella. Así la cabecera sigue disponible. Usa `block-start` para desplazar un único panel. En paneles acoplados, `--sf-drawer-dock-block-start` tiene prioridad y utiliza `--sf-drawer-block-start` como alternativa.

```html
<html style="--sf-drawer-block-start: var(--app-bar-height)">
<sf-drawer id="structure" modal="false" placement="inline-start" heading="Estructura">…</sf-drawer>
<sf-drawer id="preview" block-start="4rem" placement="inline-end" heading="Vista previa">…</sf-drawer>
```

### Panel con un botón de apertura externo

Si un control externo, como la navegación inferior en móvil o un botón de la cabecera, abre y cierra el panel, añade `controlled`. El panel oculta su botón de cierre mientras haya un control externo visible que identifique su `id` en `aria-controls`. Si ese control desaparece al cambiar el diseño, el botón de cierre vuelve a mostrarse. `Escape` sigue cerrando el panel. Para ocultar el botón siempre, usa `show-close="false"`.

```html
<nav><button type="button" aria-controls="structure" data-drawer="toggle">Estructura</button></nav>
<sf-drawer id="structure" controlled modal="false" placement="inline-start" heading="Estructura">…</sf-drawer>
```

El mismo botón puede ocultar un panel acoplado y devolver ese espacio a la página. Su `aria-expanded` vale `true` cuando el panel está visible y `false` cuando está oculto. Sin `controlled`, el panel acoplado conserva su propio botón de cierre.

```html
<button type="button" data-drawer="toggle" aria-controls="chats">Chats</button>
<sf-drawer id="chats" docked open controlled placement="inline-start" label="Chats">…</sf-drawer>
```

### Pie

Coloca las acciones en `slot="footer"`. El pie permanece abajo mientras se desplaza el cuerpo. Como en otras ventanas y paneles, los botones se alinean al inicio de la fila: primero la acción principal y después Cancelar, con 8 px de separación (4 px en densidad compacta). Para filtros, usa «Aplicar (N)» y después «Restablecer». Una acción de la ficha marcada con `data-apart` se sitúa en el extremo opuesto. En móviles, los botones se reparten la fila a partes iguales. El separador del pie aparece solo mientras quede contenido por debajo. El de la cabecera aparece cuando hay contenido desplazado por debajo de ella.

```html
<sf-drawer id="filters" heading="Filtros" size="1/2">
  …campos…
  <div slot="footer">
    <sf-button text="Aplicar (3)"></sf-button>
    <sf-button text="Restablecer" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
</sf-drawer>
```

:::example {id="smart-components/drawer/footer" label="Filtros con pie de panel" preview=sandbox}
:::

### Cabecera y títulos dentro del panel

El `heading` del panel usa el tamaño del título de los diálogos: 20 px en escritorio y 16 px en móviles, en negrita y con independencia de la densidad.

Los títulos del contenido son un nivel menores que el título del panel: en escritorio, 20 px para el título del panel y 16 px para el contenido. En tabletas y móviles, 16 y 14 px. En el cuerpo y el pie, `h1` se muestra con tamaño `h5` y los niveles de `h2` a `h4` con tamaño `h6`. Los lectores de pantalla conservan los niveles semánticos del marcado. El espaciado y el orden distinguen las secciones. Se respetan los tamaños que la página establece explícitamente.

Además del título y el botón de cierre, la cabecera admite una acción en `slot="header-action"`, por ejemplo Editar para una ficha. Asigna `size="1/3"` a esa acción y a los botones `edge` para que coincidan con el botón de cierre. Un botón de tamaño predeterminado resultaría más alto. Coloca las demás acciones en el pie. En pantallas táctiles, el botón de cierre, Atrás y la acción de cabecera tienen un área de pulsación de 44 px.

### Botones en el borde

Los botones de la ranura `edge`, como «Abrir en vista completa» y «Copiar enlace», forman una columna fuera del panel junto al botón de cierre (`close-placement="outside"`). Igual que los controles sobre una foto, usan un fondo circular oscuro y un icono blanco en ambos temas. Si el panel llena la pantalla (en móvil o con `size="full"`) o no cabe la columna, pasan a la fila de la cabecera como botones de icono normales. El de cierre queda el último.

```html
<sf-drawer id="record" heading="Pedido 1042" size="1" close-placement="outside">
  <sf-button-icon slot="header-action" icon="edit" size="1/3" appearance="ghost"
    scheme="on-surface" aria-label="Editar"></sf-button-icon>
  <sf-button-icon slot="edge" icon="open_in_full" size="1/3" appearance="tonal"
    scheme="on-surface" aria-label="Abrir en vista completa"></sf-button-icon>
  …
</sf-drawer>
```

### Abrir un panel desde otro

Al abrir otro panel desde el mismo borde, el contenido actual se sustituye en el mismo lugar y aparece una flecha Atrás en la cabecera. Atrás y `Escape` recuperan el contenido anterior. El botón de cierre, el fondo y el gesto de deslizar cierran el panel entero. Ambas vistas comparten un solo fondo. Para abrir otra capa, usa el borde opuesto o una [ventana modal](/es/smart/overlays/modal/).

El ejemplo muestra los detalles de un pedido, con una acción en la cabecera y botones en el borde. Al seleccionar el nombre de la empresa, se abre la ficha del cliente en el mismo panel.

:::example {id="smart-components/drawer/record" label="Ficha con botones en el borde y un panel anidado" preview=sandbox}
:::

### Alinear el botón de cierre con el de apertura

El botón de cierre se alinea con el de apertura cuando este identifica el panel (`aria-controls` o `data-drawer`), está en el mismo lado de la pantalla y ocupa el extremo de su fila, como el botón de menú de una cabecera. En un panel situado al inicio de la línea, el botón de cierre precede al título. Con escritura RTL, el orden se refleja. Si el control queda en el lado opuesto o el panel se abre sin ese control (por ejemplo, mediante `open()` o desde una fila), el botón permanece al final de la cabecera. Los paneles inferiores, anidados o acoplados y los botones de cierre externos conservan su posición.

```html
<header><sf-button-icon icon="menu" aria-label="Secciones" aria-controls="nav" data-drawer="toggle"></sf-button-icon>…</header>
<sf-drawer id="nav" placement="inline-start" heading="Secciones">…</sf-drawer>
```

### Espacio interior de la cabecera y el contenido

La cabecera y el cuerpo comparten el mismo espacio interior lateral para alinear el título con el contenido. Aumenta ambos con `gutter`, por ejemplo `gutter="var(--sf-space-3)"`, o define `--sf-drawer-gutter` en el tema. Añadir espacio solo al cuerpo desalinearía el contenido. Usa `overlay-class`, `panel-class`, `header-class`, `body-class` y `close-class` para asignar clases, y `panel-style` para definir las variables del panel.

### Panel dentro de un contenedor

Por defecto, el panel se renderiza al final de `body`, sobre la página. Si `<sf-drawer>` está dentro de un elemento con `data-sf-overlay-container`, el panel se ajusta a los límites y a la altura de ese elemento. El contenedor recibe `contain: layout`, y un panel modal dentro de él permite seguir desplazando la página. Así, las regiones de un editor o los ejemplos de documentación pueden contener sus propios paneles. Ambos ejemplos de esta página emplean este patrón. El mismo atributo permite contener una [ventana modal](/es/smart/overlays/modal/#ventana-dentro-de-un-contenedor).

```html
<div data-sf-overlay-container class="h-e6">
  <sf-drawer id="preview" open modal="false" heading="Ayuda">…</sf-drawer>
</div>
```

La página fija la altura del contenedor. El panel ocupa esa altura.

### Métodos y eventos

Controla una instancia con `open()`, `close()`, `toggle()`, `getState()` y `setState(state)`. Los eventos `sf-drawer-open` y `sf-drawer-close` se pueden cancelar. `sf-drawer-opened` y `sf-drawer-closed` se emiten al concluir la transición, y `drawer:ready` y `drawer:update` informan de la renderización.

Los eventos se propagan hasta `document`, como los demás eventos de `sf-*`. Consulta `event.detail.drawerId` para identificar el origen. Para escuchar los de una sola instancia, usa `onBeforeOpen()`, `onAfterOpen()`, `onBeforeClose()` y `onAfterClose()`. Un manejador ordinario en un panel exterior también recibe los eventos de sus paneles anidados. Comprueba `event.detail.drawerId` para distinguirlos.

En el ejemplo, `unsaved` indica que el panel contiene cambios sin guardar. Su manejador de `onBeforeClose()` impide cerrarlo mediante el botón de cierre, Escape o un clic en el fondo mientras el usuario no guarde o descarte los cambios. El registro bajo el ejemplo muestra cada solicitud de cierre y su motivo.

:::example {id="smart-components/drawer/unsaved" label="Panel con cambios sin guardar" preview=sandbox log="sf-drawer-close sf-drawer-closed" log_open=true}
:::

## Accesibilidad

- Proporciona un nombre accesible al panel. `heading` sirve a la vez de título visible y de nombre. Usa `label` si necesitas nombrar el panel sin mostrar un título.
- Un panel modal retiene el foco, bloquea el desplazamiento de la página y devuelve el foco al control de apertura al cerrarse.
- Los paneles no modales y acoplados permiten interactuar con la página. `Tab` se mueve libremente entre el panel y la página. Al abrir el panel, el foco permanece en el control de apertura. Al cerrarlo, vuelve a su posición anterior.
- `Escape` cierra el panel superior salvo que un editor o una operación de arrastre ya haya gestionado la tecla. Dentro de un panel, un `sf-popover` abierto se cierra primero. Cada pulsación cierra solo la capa más interna, como un calendario, una lista o una ayuda emergente. El panel permanece abierto y conserva los datos introducidos en los campos.
- El nombre accesible del botón de cierre es la traducción local de «Close drawer».
- La posición sigue la dirección de escritura. `prefers-reduced-motion` desactiva la animación.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `placement` | string | `right` | `left`, `right`, `inline-start`, `inline-end`, `bottom` | Borde desde el que se abre el panel. Usa preferentemente `inline-start` y `inline-end`, que siguen la dirección del documento. Los valores físicos `left` y `right` no se invierten. El valor predeterminado `right` permanece a la derecha en RTL. Usa `bottom` para un panel inferior. |
| `snap` | string | `auto` | `auto`, `half`, `full` | Altura de reposo del panel inferior: la de su contenido, la mitad del espacio bajo la cabecera de la aplicación o todo ese espacio. |
| `overlay` | boolean | true | — | Muestra el fondo atenuado detrás de un panel modal. Los paneles no modales no tienen ese fondo. |
| `modal` | boolean | true | — | El panel modal usa un fondo compartido, retiene el foco, bloquea el desplazamiento y restablece el foco al cerrarse. Es el comportamiento predeterminado (C157 (1): usa sf-drawer para paneles en los bordes de la pantalla). Con `false` el panel no es modal y la página sigue disponible. Un panel acoplado no es modal mientras disponga de espacio suficiente. |
| `docked` | boolean | false | — | Reserva espacio para una columna cuando el contenedor de acoplamiento (o la ventana) mide al menos `dock-breakpoint` de ancho. Por debajo de ese valor, el panel se superpone a la página. |
| `size` | string | `1` | `1/2`, `1`, `2`, `full` | Tres anchuras con nombre y pantalla completa. `1/2`, `1` (predeterminada) y `2` corresponden a 44, 52 y 64 caracteres (`--sf-measure-44/52/64`): 352, 416 y 512 px con texto de 16 px. Las anchuras aumentan con el texto. `full` ocupa toda la pantalla. El nivel define la anchura exterior. El espacio interior `--sf-space-2` (20 px por lado en escritorio, 16 en densidad compacta y en móvil) deja 312, 376 o 472 px de contenido en escritorio. Para una anchura ajustable, usa sf-resizer entre `1/2` y `2`. Un valor explícito de `width` tiene preferencia sobre el nivel. |
| `close-on-esc` | boolean | true | — | Permite que Escape cierre el panel superior que admita el cierre. |
| `close-on-overlay` | boolean | true | — | Permite que un clic en el fondo cierre el panel superior que admita el cierre. |
| `preserve-scroll-gap` | boolean | true | — | Añade la anchura de la barra de desplazamiento al espacio interior final de la página mientras un panel modal bloquea el desplazamiento. Así se evita un salto de contenido. Con `false`, ese espacio permanece igual. |
| `show-close` | boolean | true | — | Muestra el botón de cierre, excepto mientras el control de apertura externo del panel esté visible. Si el panel tapa ese control, sigue mostrando el botón de cierre cuando su contenido no incluya otro (C104). |
| `controlled` | boolean | false | — | Usa un control de apertura externo que identifique el panel en `aria-controls`. Oculta el botón de cierre mientras el control esté visible y el panel abierto no lo tape. |
| `close-placement` | string | `inside` | `inside`, `outside` | Sitúa el botón de cierre en la cabecera o fuera, sobre el fondo junto al borde del panel. Fuera del panel, sf-button-close usa `appearance="media"` con una placa circular oscura, una × blanca y un anillo de foco blanco. Si el panel ocupa toda la pantalla o falta espacio a su lado, los controles pasan a la cabecera como botones de icono normales, con el de cierre al final (C14). |
| `heading` | string | vacío | — | Título de la cabecera. Usa el tamaño de los títulos de diálogo (h4 en negrita, 20 px en escritorio y 16 px en móvil, C157 (7), como en sf-modal, C159 (5)). La densidad no lo cambia (C44). Da nombre al panel cuando `label` está vacío. |
| `label` | string | vacío | — | Nombre accesible (`aria-label`). Si no se indica, se usa el título. |
| `close-label` | string | — | — | Si está vacío, se usa el texto en el idioma de la página («Close drawer» en inglés). |
| `width` | string | vacío | — | Anchura como longitud CSS (define `--sf-drawer-width`). Si está vacía, se usa el nivel de tamaño. Hasta el 1 de enero de 2027 se admite una anchura fuera de escala (44, 52 o 64 caracteres o pantalla completa). Se emite un aviso por elemento en la consola y en `SF.deprecations.list()`. Usa un nivel de la escala o sf-resizer entre `1/2` y `2` para una anchura ajustable. |
| `aside-width` | string | vacío | — | Anchura de la columna lateral como longitud CSS. Usa el valor del sistema si existe. La columna se suma al nivel de tamaño del panel de contenido (o a `width`). Con tamaño `1` y `aside-width` de 240 px, la anchura total es 416 + 240 px y el nivel sigue siendo de 52 caracteres. Cada nivel indica la anchura del panel. Con texto de 16 px y espacio interior `--sf-space-2` (20 px por lado en escritorio y 16 en densidad compacta y móvil), las anchuras de 352, 416 y 512 px dejan 312, 376 y 472 px para el contenido en escritorio. Define `--sf-drawer-aside-width`. El panel no supera la anchura de la ventana. En móvil ocupa toda la pantalla, sin sumar la anchura de la columna. Este atributo no genera avisos de anchura fuera de escala. |
| `stack-offset` | string | vacío | — | Se conserva por compatibilidad. Ya no desplaza los paneles situados en el mismo borde (C157 (6)). Si se abre otro panel desde un panel flotante en el mismo borde, el contenido se sustituye dentro de él y aparece Atrás en la cabecera. Antes indicaba qué parte de cada panel inferior permanecía visible. |
| `dock-breakpoint` | string | vacío | — | Anchura mínima del contenedor de acoplamiento (o de la ventana si no hay contenedor) para mostrar el panel como columna. Por debajo de ella, el panel se superpone a la página y se comporta como modal salvo que se use `modal=false`. Admite rem, em o px. Si está vacío, se usa el valor local de `--sf-drawer-dock-breakpoint` o, en su ausencia, 48rem. |
| `block-start` | string | vacío | — | Distancia desde el borde superior, normalmente la altura de la cabecera de la aplicación. Usa --sf-drawer-block-start para definirla en todos los paneles. |
| `gutter` | string | vacío | — | Espacio interior lateral común a la cabecera y el contenido. Indica una longitud, por ejemplo var(--sf-space-3), para alinear sus bordes iniciales. El valor predeterminado es --sf-space-2 (20 px). |
| `z-index` | string | vacío | — | Sustituye el `z-index` del panel en la escala compartida de capas. Por defecto se usa `var(--sf-drawer-z-index)`, aumentado según la profundidad de la pila. |
| `overlay-class` | string | vacío | — | Clases del fondo atenuado. |
| `panel-class` | string | vacío | — | Clases de la superficie del panel. |
| `panel-style` | string | vacío | — | Define en el propio panel las propiedades personalizadas que este consulta, como el fondo, el radio y la sombra. Si solo aplicas estilos al contenido, la cabecera y el espacio interior conservan el color original. |
| `header-class` | string | vacío | — | Clases de la cabecera del panel. |
| `body-class` | string | vacío | — | Clases del cuerpo del panel. |
| `close-class` | string | vacío | — | Clases del botón de cierre. |
| `unsaved` | boolean | false | — | El panel contiene cambios sin guardar. La solicitud de cierre (`sf-drawer-close`) incluye este estado en `detail.unsaved` para que la página pueda pedir confirmación. |
| `dismissible` | boolean | true | — | Con `false`, ni Escape ni los clics en el fondo cierran el panel. El botón de cierre, `close()` y los botones de la página siguen funcionando. |
| `open` | boolean | false | — | — |

#### Común a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nombre de la plantilla de renderización. La plantilla integrada es `default`. |
| `root-class` | string | vacío | — | Clases CSS personalizadas del elemento renderizado. |
| `root-style` | string | vacío | — | Estilos personalizados del elemento renderizado, como `max-width: 20rem`. |

Cada atributo tiene una propiedad equivalente en camelCase en el elemento. Por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad de `template` es `templateName`.

### Métodos

| Método | Devuelve | Descripción |
|:---|:---|:---|
| `open()` | object | Abre el panel o trae al frente uno ya abierto. Salvo que options.emit sea false, emite sf-drawer-open (cancelable) y después sf-drawer-opened. Devuelve el elemento. |
| `close(args?: object)` | object | Cierra el panel. Si está en primer plano, devuelve el foco al control de apertura. Si está bajo otra capa, conserva el foco actual. Salvo que options.emit sea false, emite sf-drawer-close (cancelable) y después sf-drawer-closed. Ambos eventos incluyen options.reason (close, escape, outside, cancelled o api, con api como valor predeterminado). Devuelve el elemento. |
| `toggle()` | object | Llama a close() si está abierto o a open() si está cerrado. Devuelve el elemento. |
| `setState(state?: object)` | object | Usa `open` para abrir o cerrar el panel. Las demás claves se convierten en atributos del elemento. Devuelve el elemento. |
| `getState()` | object | Devuelve el contexto actual de la plantilla y el estado de apertura. |
| `onBeforeOpen(handler: function, options?: object\|boolean)` | object | Se suscribe a `sf-drawer-open` únicamente en esta instancia. Devuelve el elemento. |
| `onAfterOpen(handler: function, options?: object\|boolean)` | object | Se suscribe a `sf-drawer-opened` únicamente en esta instancia. Devuelve el elemento. |
| `onBeforeClose(handler: function, options?: object\|boolean)` | object | Se suscribe a `sf-drawer-close` únicamente en esta instancia. Devuelve el elemento. |
| `onAfterClose(handler: function, options?: object\|boolean)` | object | Se suscribe a `sf-drawer-closed` únicamente en esta instancia. Devuelve el elemento. |
| `setSnap(snap: string)` | object | Establece la altura de reposo del panel inferior (auto, half o full). Si cambia, emite sf-drawer-snapped. Devuelve el elemento. |

### Eventos

Los eventos se emiten en el elemento y se propagan. Sus nombres usan verbos del [vocabulario compartido](/es/guide/smart-components/names/). Consulta el [modelo de componentes](/es/guide/smart-components/model/#interfaz-base) para ver los eventos comunes a todos los componentes.

| Evento | `detail` | Cuándo se emite |
|:---|:---|:---|
| `sf-drawer-open` | `{ drawerId: string }` | — |
| `sf-drawer-opened` | `{ drawerId: string }` | — |
| `sf-drawer-close` | `{ drawerId: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | — |
| `sf-drawer-closed` | `{ drawerId: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | — |
| `sf-drawer-snapped` | `{ drawerId: string, snap: "auto" \| "half" \| "full" }` | — |
| `drawer:ready` | `{ component?: any, drawer?: any, drawerId?: string, root?: any }` | La superficie del portal está lista. El evento se propaga y atraviesa los límites del shadow DOM. detail.drawer identifica el panel que lo emitió. |
| `drawer:update` | `{ component?: any, drawer?: any, drawerId?: string, root?: any }` | La superficie del portal se ha actualizado. El evento se propaga y atraviesa los límites del shadow DOM. detail.drawer identifica el panel que lo emitió. |

### Acerca del componente

| | |
|:---|:---|
| Etiqueta | `<sf-drawer>`, contrato `smart.drawer`, versión `1.22.2` |
| Distribución | Versión del framework `ui-22467e65a6a9` |
| [Estado](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Se utiliza en productos. Puede cambiar en versiones futuras. |
| Antes de cargar el código | Sin marcador de posición. Véase [Espacio reservado antes de que se cargue el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se anuncia como un diálogo. Proporciona una etiqueta o `aria-label`. Admite las teclas `Tab`, `Shift+Tab` y `Esc`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/drawer` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-drawer` |

## Véase también

- [Ventana modal](/es/smart/overlays/modal/) — ventana de diálogo y panel lateral modal.
- [Panel emergente](/es/smart/overlays/popover/) — un panel pequeño junto a un botón.
- Recetas: [Diseño de administración](/es/recipes/navigate/admin-frame/) y [Filtros en un panel lateral](/es/recipes/find/filter-drawer/)
