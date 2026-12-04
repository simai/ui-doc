---
title: "Encabezado de página"
description: "Reúne la ruta, el título, el botón para volver, los favoritos, las acciones y las pestañas de una página de la aplicación."
---

# Encabezado de página

:badge[sf-header-page]{variant=outline scheme=on-surface size=1/2} :badge[1.12.0]{variant=outline scheme=on-surface size=1/2}

La cabeza de la página de trabajo de la aplicación es el camino, el título, la estrella de la página seleccionada, las acciones de la página y sus pestañas SIMAI Pro, el correo no tiene barra superior: cada página comienza con este sombrero de trabajo, cerca de la zona de trabajo [El menú del administrador](/es/sets/admin/admin-menu/)El menú muestra dónde está la sección, el sombrero de la página y lo que se puede hacer en ella [El sombrero del sitio](/es/smart/composite/site-header/).

## Ejemplo

:::example {id="smart-components/page-header/overview" label="Cabeza de la lista de registros"}
:::

## Marcado

La capa necesita un encabezado; la ruta y las acciones se transfieren a los slots:

```html
<sf-header-page heading="Catálogo de soluciones">
  <sf-breadcrumbs slot="path" aria-label="Camino a la página" items='[…]'></sf-breadcrumbs>
  <sf-button slot="actions" icon-start="add" text="Crear"></sf-button>
</sf-header-page>
```

`heading` es el nombre de la página. El componente lo muestra como `h1` en el cuarto paso de los títulos (20/24, en el teléfono 16/18): la página de trabajo se llama aquí. El nombre largo se corta en una cadena.

`count` - ¿Cuántas entradas en la página sin sótano de la tabla: carpeta, sección de configuración? La página de la lista de números en el sombrero no muestra: resultado ○1–50 de 448El valor de cálculo vacío no dibuja.

Casilleros:

- `path` — ruta hacia la página encima de la línea del título, normalmente [barras de navegación](/es/smart/navigation/breadcrumbs/);
- `actions` es la acción de la página al final de la línea, a través de 8 px. Un botón principal en la página ○ el gorro pone el último, al final de la línea, y los bordes y los silenciosos de la página en el orden de la página. Los nudos se mueven, no se copian, por lo que el orden de lectura y `Tab` coincide con el visible;
- `start` ○ el elemento anterior al título: "Atrás" (`sf-button-icon` con el icono `arrow_back` , ghost) en una página que se abre desde una lista o "x" en un teléfono;
- `tabs` ○ Tipos de página, `sf-tabs` con `type="underline"` . Línea de pestañas ○ el borde inferior del sombrero: no ponga las pestañas bajo el sombrero por separado ni añada ninguna sangría entre ellas.

La vista de los botones de `actions` especifica una página: el sombrero sólo los muestra. Las firmas de la estrella y las marcas de ° para todos los sitios de la página de la página de la página lo hacen en el idioma de la página (ruso o inglés); no es necesario transmitirlos.

## Variantes

### Acciones que no caben

`overflow`, `priority` • por defecto `more` • [guía](#atributos)

Las acciones que no se colocan en la línea se van al menú `priority` la acción ordena: `1` ○ Lo más importante, más se va antes, sin acción `priority` *Primero, `priority="pin"` La cadena se mantiene al lado del título mientras tiene espacio, y sólo se mueve cuando no se colocan las acciones que deben permanecer. En la línea estrecha, la línea estrecha ya tiene 32rem ° sigue siendo la principal, la más importante, la más importante, la más importante, la más importante, la más importante, y la más pequeña, la más pequeña `pin`Los otros se van a otro lugar. `overflow="wrap"` En vez de eso, mueve las acciones a nuevas líneas.

:::example {id="smart-components/page-header/overflow" label="Cabeza amplia y estrecha"}
:::

### «Atrás» y pestañas

`start`, `tabs`

La página que abre la aplicación de la lista coloca a la página de atrás en el principio de la línea. Los tipos de pestañas de la capa `tabs`, su línea termina con el gorro.

:::example {id="smart-components/page-header/back-tabs" label="Ficha del pedido con botón para volver y pestañas"}
:::

### Cabeza de conversación

`start`, `media`, `description`, `heading-level`

Una gorra de conversación con un hombre: `start`, el avatar del interlocutor en la capa `media` por nombre, nombre en `heading` y línea `description` Bajo ella, si el interlocutor (en la red, estaba ayer) `actions`Avatar sin su propio `size` toma el tamaño de la línea: al lado de `description` — `1`, un título `1/2`Hablar en una página con su `h1`, pone `heading-level="2"`: solo cambia la etiqueta, el mismo tipo de título `heading` Puede configurar un control de ○ por ejemplo, la selección de un asistente en una conversación con la IE.

:::example {id="smart-components/page-header/conversation" label="Cabeza de conversación"}
:::

### Página para todos los sitios

`level="install"` Instala la etiqueta ° para todos los sitios de la web. Pregunte en las páginas que se refieren a toda la instalación y no a un solo sitio: usuarios, paquetes, actualizaciones. Valor predeterminado `site` No hay marcas.

:::example {id="smart-components/page-header/install" label="Página de instalación"}
:::

## Estados

### Favoritos

`star` controla la estrella: sin el atributos, `off` (o `false`) y `on` (o `true`) dibujan la estrella en estado desconectado y encendido. Solo muestra la estrella donde realmente se puede añadir una página a la selección.

Estrella de interruptor de botón`sf-button-icon appearance="toggle"`): Desactivado ○ silencioso, sin sumidero, incluido ○ sumidero principal suave y marco fino 1 px dentro, el icono sigue siendo un contorno `aria-pressed`.

:::example {id="smart-components/page-header/state-star" label="La estrella está apagada y encendida"}
:::

## Comportamiento

### Cabeza en el borde superior

`sticky` • desactivado por defecto • [guía](#atributos)

Con `sticky`, el gorro se queda en el borde superior de la zona de trabajo que lo mueve, con una salida de arriba a abajo y de arriba a abajo. Mientras el contenido está debajo, el sombrero tiene la superficie y la sombra levantadas, y el camino se cierra, y sólo queda una línea.

### Funda expresiva

`expressive` · [Referencia](#atributos)

`expressive` es un nivel decorativo: un sombrero con un tono ligero del color principal que se desvanece hacia abajo. La gorra ya es 30rem es simple. `data-sf-style="expressive"` en la raíz o en el contenedor incluye esta especie en todos los gorros dentro, `data-sf-style="strict"` apaga.

### Lugar en la página y tamaño de las acciones

Los botones de la capa `actions` toman la etapa de los demás elementos de la página: junto a los campos `sf-input--size-1` ○ botón del tamaño 1 (`size="1"` en el botón inteligente, `sf-button--size-1` en la clase). Sólo el botón con el icono se llama su atributos: `label` en `<sf-button-copy>`, `aria-label` en el botón de clase.

No hay sangrados en los bordes del sombrero, sino que se pone en el contenedor de la página con sangrados junto con el resto del contenido, y no sobre él.

```html
<main class="p-4 flex flex-col gap-3">
  <sf-header-page heading="Configuración de la solución">
    <sf-breadcrumbs slot="path">…</sf-breadcrumbs>
    <sf-button-copy slot="actions" value="https://larena.test/admin/solutions/42" icon="link" text="Copiar enlace" label="Copiar enlace de la página" size="1"></sf-button-copy>
  </sf-header-page>
  <form>…</form>
</main>
```

### Favoritos

`star`, evento `sf-header-page-toggle` • [guía](#atributos)

Presionar la estrella envía el evento cancelado `sf-header-page-toggle` c `event.detail.on` ○ el estado que el usuario pide. Si el evento no ha sido cancelado, el componente cambia por sí mismo `star`Si el servidor guarda su estado, cancele el evento, espere a que responda y pregunte `star` Al respecto, la estrella no revelará una condición que no se haya conservado

:::example {id="smart-components/page-header/favourite" label="Elegido a través del servidor" preview=sandbox log="sf-header-page-toggle" log_open=true}
:::

Si la misma página está marcada en el menú del administrador, después de la respuesta del servidor, pida al menú que relea el método `refresh()` de `<sf-admin-menu>`.

## Accesibilidad

- Título de la página `h1` No pongas eso en la página 2 `h1`: el sombrero ya llama página.
- Estrella de botón normal `Tab` c `aria-pressed`Su firma indica lo que ocurrirá cuando se haga clic en .B. Elegido por . o .. Quitar de el elegido. `Enter` y `Space` La están cambiando.
- La ruta y la acción se focalizan en orden de marca: primero el camino, después la estrella, luego la acción. El botón de acción tiene sólo un icono que le da `aria-label`.
- Asigne un nombre accesible, por ejemplo `aria-label="Camino a la página"`.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `heading` | cadena | vacío | — | El título de la página figura en el cuarto escalón de los encabezamientos (20/24): la página de trabajo de la aplicación se denomina aquí la supresión de h1 de la etapa 6 a C21 (C161 (2)); la página de la página web guarda su h1. |
| `heading-level` | entero | `1` | de 1; a 6 | Nivel del elemento del título, 1 a 6: `h1` predeterminado, título de página propio; `2`              , para el gorro dentro de una página que tiene su propio `h1` (conversación incorporada a la página). Solo cambia la etiqueta: la vista se mantiene en el cuarto escalón del título. |
| `description` | cadena | vacío | — | Una cadena bajo el título, el escalón `1/3` (12/16: junto con el título este es el escalón `1`) y el color secundario: en la conversación entre personas, el gorro dice si el interlocutor (en la red, estaba ayer) no hay ninguna línea vacía y el sombrero sigue siendo el mismo. |
| `count` | cadena | vacío | — | El número de entradas de la página (448, ~1.200) para una página sin sótano de tabla (papá, sección de configuración); la página de la lista de números no muestra, el resultado es el sótano de la tabla (C161 (6)). No hay número vacío. |
| `level` | cadena | `site` | `site`, `install` | `install` marca la página, común para todos los sitios. |
| `expressive` | sí/no | ninguno | — | Nivel de pintura: gorro de pintura ○ tono primary 50 al 16 (en un tema oscuro) 24), que se desvanece en un campo redondeado con sangrados; el sombrero ya es sencillo. Por omisión, se apaga; data-sf-style="expressiveY en la raíz o en el contenedor lo incluye para todos los gorros de dentro, data-sf-style="strictY vuelve a apagarlo. |
| `overflow` | cadena | `more` | `more`, `wrap` | ¿Qué hacen las acciones cuando no se ponen en su línea?C155 (7), C161 (4)): `more` (predeterminado) Mantiene una línea y limpia lo que no se ha colocado bajo el otro lote al final de la línea desde el final, con el atributos `priority` si la página la dio1 ○ Lo más importante; `pin` El interruptor no se va nunca; el interruptor principal no se va `wrap` devuelve la cadena a sus líneas siguientes. |
| `sticky` | sí/no | ninguno | — | La gorra permanece en la parte superior de la área de trabajo que la mueve (el bloque más cercano, de otro modo la ventana), el escalón medio de la posición sobre la línea y debajo de ella; plana mientras la zona al principio sube (C20) y oculta el camino mientras el contenido se encuentra debajo de ella (estado de la mesa `data-scrolled`). Por defecto, está desactivada (C161 (7)). |
| `star` | sí/no | ninguno | — | No hay atributo — la estrella no se dibuja; `false` (o `off`) y `true` (o `on`) la dibujan en este estado. |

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

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-header-page-toggle` | `{ on: boolean }` | El hombre ha pulsado sobre la estrella: se ruega añadir una página a la selección (`on`) o eliminar (`off`); la aplicación que responde por sí misma, cancela el evento y graba `star`. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-header-page>`, contrato `smart.header-page` versión `1.12.0` |
| Distribución | Lanzamiento de Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | Mientras el código se carga, se ve el diseño de bloque en la posición del componente `data-sf-skeleton="block"`Más detalles [Caja hasta el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | No hay función para el vector de pantalla; el nombre del componente lo pone él mismo; desde el teclado: `Tab` llega a la estrella y a la acción; `Enter` o `Barra espaciadora` pone y filma la estrella. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/header-page` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-header-page` |

## Véase también

- [Menú de administrador](/es/sets/admin/admin-menu/) — navegación del administrador, junto a la que se encuentra la cabecera.
- [Breadcrumb](/es/smart/navigation/breadcrumbs/) — ruta hasta la página para el slot `path`.
- Recetas: [Estructura del panel de administración](/es/recipes/navigate/admin-frame/), [Ficha de registro](/es/recipes/edit/record-card/), [Panel de indicadores](/es/recipes/notify/dashboard/), [Primer paso en una sección vacía](/es/recipes/progress/empty-state/), [Lista de registros](/es/recipes/find/resource-list/), [Formulario de configuración](/es/recipes/edit/settings-form/)
