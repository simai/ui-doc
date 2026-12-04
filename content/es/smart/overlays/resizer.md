---
title: "Control de anchura"
description: "Ajusta la anchura de un panel arrastrando el borde o con el teclado. Haz doble clic en el tirador para recuperar la anchura inicial."
---

# Control de anchura

:badge[sf-resizer]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

El control de anchura es un tirador situado en el borde de un panel. Arrástralo con el ratón, un lápiz o el dedo, usa las flechas del teclado para ajustar la anchura o haz doble clic para restablecerla. Sirve para una columna de menú, un panel lateral o una lista junto a una vista de detalle.

## Ejemplo

:::example {id="smart-components/resizer/overview" label="Anchura del menú"}
:::

## Marcado

El tirador se sitúa en el borde `inline-end` de su elemento padre. Para ajustar otro antecesor, define en `target` el selector que identifique el antecesor más próximo adecuado. Si el panel usa `position: static`, el tirador lo cambia a `relative`.

```html
<nav style="inline-size: var(--menu-width, 16rem)">
  …
  <sf-resizer min="13rem" max="24rem" property="--menu-width"
              storage-key="menu" label="Anchura del menú"></sf-resizer>
</nav>
```

- Define `min` y `max` como longitudes CSS o tokens. Los porcentajes se calculan respecto al elemento padre del panel. Los valores predeterminados son `12rem` y `40rem`.
- Asigna a `property` la variable CSS en la que quieras guardar la anchura. Si no la indicas, el tirador escribe la anchura en el `inline-size` del panel.
- Las flechas desplazan el borde en incrementos de `step` píxeles (16 por defecto). Mantén pulsada `Shift` para avanzar cuatro pasos. La zona de interacción mide 24 px de ancho y está centrada en el borde, o 44 px en pantallas táctiles. En reposo solo se ve el borde fino del panel. Tras mantener brevemente el puntero encima, aparece una línea de 2 px. Al arrastrar o recibir el foco, aparece de inmediato. El foco del teclado añade un anillo alrededor de la zona de interacción.

Si el panel desplaza o recorta su contenido (`overflow` distinto de `visible`, como en regiones `.sf-workspace`), el tirador se sitúa fuera del área de recorte, sobre el borde medido. No se mueve cuando se desplazan las filas. Ocupa la capa siete (`z-index: 70`), por encima del contenido posicionado del panel (por ejemplo, la raíz de [menú de administración](/es/sets/admin/admin-menu/) en la capa seis) y por debajo de las superposiciones de la página.

## Variantes

### Borde

Define `edge="inline-start"` para colocar el tirador en el borde inicial del panel. El valor predeterminado es `inline-end`.

:::example {id="smart-components/resizer/edge" label="Tirador en el borde inicial del panel"}
:::

### Contracción

Añade `collapsible` para permitir que el usuario contraiga el panel. Si se arrastra más allá del mínimo una distancia igual a la mitad de la anchura mínima, el panel se contrae hasta el borde y deja visibles el borde, el tirador y el botón Mostrar. Arrastra en sentido contrario o pulsa Mostrar para restaurarlo. `Enter` sobre el tirador alterna entre el estado contraído y la anchura anterior. El panel contraído tiene `data-folded` y su contenido queda oculto. El estado se guarda junto con la anchura. Un sitio que gestione su propio almacenamiento recibe `width: 0` y lo restaura mediante `value="0"`.

:::example {id="smart-components/resizer/collapsible" label="Panel contraíble"}
:::

## Estados

### Desactivado

Con `disabled`, el tirador permanece visible pero no permite cambiar la anchura.

:::example {id="smart-components/resizer/state-disabled" label="Tirador desactivado"}
:::

## Comportamiento

### Idioma

El idioma del nombre y la indicación del tirador procede del `[lang]` más cercano. En su ausencia, se toma el idioma del documento y, como alternativa, el inglés. La distribución incluye dos idiomas.

| Idioma | Nombre | Ayuda | Valor | Contraído | Botón |
|:---|:---|:---|:---|:---|:---|
| `ru` (traducción al español) | Cambiar tamaño | Arrastra el borde o usa las flechas. Haz doble clic para restablecer la anchura. | 27 % | Contraído | Mostrar |
| `en` | Resize | Drag, or use the arrow keys; a double click restores the width. | 27% | Collapsed | Show |

Las claves de traducción son `label`, `hint`, `value` (`{n}` es el porcentaje), `folded` y `show`.

Llama a `SF.language.use('en')` para cambiar el idioma. Si el tirador ya está en la página, su nombre se actualiza de inmediato sin recargarla. Registra otros idiomas mediante el diccionario compartido:

```js
SF.language.register('sf-resizer', 'de', {
  label: 'Breite ändern',
  hint: 'Ziehen oder Pfeiltasten.',
});
```

Un `label` definido por el sitio conserva su texto al cambiar de idioma. Véase [Idioma de la interfaz](/es/guide/size-and-type/language/).

### Dónde se guarda la anchura

El componente no envía datos por sí mismo al servidor. Hay tres formas de conservar la anchura.

1. Sin `storage-key` ni `value`, la anchura se conserva hasta que se recarga la página.
2. Con `storage-key`, la anchura se almacena como [preferencia personal de presentación](/es/guide/smart-components/view-preferences/) bajo la clave `sf-resizer/<storage-key>` en el navegador. Si se usa el almacenamiento del sitio (`SF.Preferences.useHost`), también se guarda en la cuenta del usuario. Un doble clic borra el valor guardado.
3. Un sitio que guarde preferencias en la cuenta sin usar `SF.Preferences.useHost` debe escuchar `sf-resizer-resize`. En `phase: 'end'` y `'reset'`, guarda la anchura en la cuenta y proporciónala como `value` en la siguiente visita. Como `value` tiene prioridad sobre el almacenamiento del navegador, el usuario obtiene la misma anchura en todos sus equipos.

Elige un único método. Si el sitio usa `SF.Preferences.useHost`, basta con definir `storage-key` en el tirador e incluir `sf-resizer/<storage-key>` en el bloque `data-sf-preferences` de la página. Proporciona `null` cuando el usuario aún no haya guardado una anchura. Véase [Conectar el almacenamiento del sitio](/es/guide/smart-components/view-preferences/#conectar-un-almacén-del-anfitrión).

El evento `sf-resizer-resize` incluye `{width, phase}`. La fase es `move` durante el arrastre, `end` tras arrastrar o pulsar una tecla y `reset` al restablecer la anchura. Si la ventana se estrecha, la anchura guardada se ajusta al intervalo permitido.

El tirador aplica la anchura guardada en el primer fotograma después de que el cargador conecte el elemento. Hasta entonces, el panel usa la anchura predeterminada del CSS. En una conexión lenta, puede verse cómo se mueve el borde. Si el servidor conoce la anchura elegida, puede incluirla en el marcado para mostrarla desde el primer momento:

```html
<nav class="app-menu" style="--menu-width: 352px">…</nav>
```

Sin servidor, la página puede asignar la variable inmediatamente después de `core.js`. En ese momento `SF.Preferences` ya está disponible y `sf-resizer/<storage-key>` contiene `{v: 1, width}`, con la anchura en píxeles:

```html
<script>
  const kept = SF.Preferences.read('sf-resizer/menu');
  if (kept?.width) document.querySelector('.app-menu')?.style.setProperty('--menu-width', `${kept.width}px`);
</script>
```

Coloca el script después del marcado del panel.

### Cuándo se oculta el tirador

El contenido junto al panel conserva como mínimo una anchura `min`. Si falta espacio, el panel se estrecha para respetarla. Cuando vuelve a haber espacio, recupera su anchura anterior. El tirador desaparece cuando el área que contiene el panel y sus hermanos mide menos de 40rem (como en `.sf-workspace`) o cuando una región `.sf-workspace` usa su diseño estrecho.

El área disponible se mide en el bloque contenedor más próximo cuya anchura no dependa de los paneles. El componente omite envoltorios que solo se ajustan a sus columnas: `display: contents`, bloques en línea, flotantes, anchuras `max-content` o `fit-content` y elementos de filas flex que se ajustan al contenido sin estirarse. En esos casos mide el bloque exterior. Un bloque con `container-type` define su propia área disponible. Por tanto, en una pantalla ancha, dos columnas del menú administrativo junto al contenido conservan sus tiradores. En una región estrecha o en móvil se muestra un panel sin tirador. Se conservan la anchura y el estado de contracción para cuando vuelva a haber espacio.

### Panel que se apila en móviles

En pantallas estrechas, el menú lateral suele ocupar toda la anchura por encima del contenido. En el CSS del proyecto, aplica la variable de anchura solo a partir de `md` y oculta el tirador por debajo de `md`. La utilidad `hidden` en `<sf-resizer>` no tiene efecto porque la declaración `display` del componente pertenece a la capa de componentes, de mayor prioridad que la de utilidades. Véase [Utilidades y componentes](/es/guide/utilities/utilities-and-components/).

```css
@layer project {
  @media (width >= 44rem) {
    .app-menu { inline-size: var(--menu-width, 16rem); }
  }
  @media (width < 44rem) {
    .app-menu sf-resizer { display: none; }
  }
}
```

### Ajustar otros bordes con `SF.Resizer.attach`

Para ajustar un borde que no se puede representar con un elemento dentro del panel, usa `SF.Resizer.attach(root, {handles, session})`. Esta API se utiliza en los bordes de las columnas de una tabla. Asigna a `handles` el selector de los tiradores dentro de `root`. Los tiradores pueden volver a renderizarse. Usa `session(handle)` para indicar qué cambia:

```js
SF.Resizer.attach(table, {
  handles: '.column-edge',
  session: (edge) => ({
    measure: () => edge.closest('th').getBoundingClientRect().width,
    limits: () => ({min: 64, max: 480}),
    apply: (width) => width,
    commit: (width) => saveColumnWidth(edge, width),
    reset: () => resetColumnWidth(edge),
    direction: () => 1,
    step: 16,
  }),
});
```

Todos los bordes comparten el comportamiento del arrastre, el teclado, el doble clic, el cursor y el valor accesible.

## Accesibilidad

- El tirador es un separador (`role="separator"`) en el orden de navegación con `Tab`. Apunta al panel mediante `aria-controls` y le asigna un `id` si no tiene ninguno.
- Su valor expresa la posición entre `min` y `max` como un porcentaje de 0 a 100. Un lector de pantalla anuncia, por ejemplo, «Anchura del menú, 27 %» o «Contraído» si el panel está contraído.
- Usa `label` para definir el nombre accesible. El nombre predeterminado es la traducción de «Resize» al idioma de la página (véase [Idioma](#idioma)).
- Las flechas mueven el borde un paso en la dirección indicada, también en diseños de derecha a izquierda. `Home` y `End` seleccionan los límites.
- Con `collapsible`, pulsa `Enter` para contraer o restaurar el panel. En caso contrario, Intro restablece la anchura definida en los estilos de la página. El doble clic siempre restablece la anchura del CSS. La barra espaciadora no tiene efecto.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `min` | string | `12rem` | — | Anchura mínima del panel, por ejemplo `12rem` o `50%`. |
| `max` | string | `40rem` | — | Anchura máxima del panel como longitud CSS. |
| `property` | string | vacío | — | Variable CSS del panel que recibe la anchura. En su ausencia, el tirador define inline-size. |
| `target` | string | vacío | — | Selector del antecesor más próximo que actúa como panel. Por defecto, se usa el elemento padre. |
| `edge` | string | `inline-end` | `inline-end`, `inline-start` | — |
| `step` | number | `16` | 1 o superior | Número de píxeles por pulsación de una flecha. Mantén pulsada Mayús para avanzar cuatro pasos. |
| `storage-key` | string | vacío | — | Guarda la anchura y el estado de contracción en este navegador como preferencia de presentación `sf-resizer/<key>` (`SF.Preferences`). Haz doble clic para borrar el valor guardado. |
| `label` | string | — | — | Nombre accesible. Por defecto se usa la traducción de «Resize» al idioma de la página. |
| `disabled` | boolean | false | — | — |
| `collapsible` | boolean | false | — | Permite contraer el panel al arrastrar más allá de `min` una distancia igual a la mitad de `min`. Intro alterna entre el estado contraído y la anchura anterior. El botón Mostrar situado en el borde restaura el panel. Desactivado por defecto. |
| `value` | number | — | — | Anchura en píxeles guardada en las preferencias de la cuenta. Tiene prioridad sobre el almacenamiento del navegador. Con `collapsible`, `0` significa que el panel está contraído. |
| `aria-label` | string | vacío | — | — |

#### Común a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nombre de la plantilla de renderización. La plantilla integrada es `default`. |
| `root-class` | string | vacío | — | Clases CSS personalizadas del elemento renderizado. |
| `root-style` | string | vacío | — | Estilos personalizados del elemento renderizado, como `max-width: 20rem`. |

Cada atributo tiene una propiedad equivalente en camelCase en el elemento. Por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad de `template` es `templateName`.

### Métodos

Sin métodos públicos.

### Eventos

Los eventos se emiten en el elemento y se propagan. Sus nombres usan verbos del [vocabulario compartido](/es/guide/smart-components/names/). Consulta el [modelo de componentes](/es/guide/smart-components/model/#interfaz-base) para ver los eventos comunes a todos los componentes.

| Evento | `detail` | Cuándo se emite |
|:---|:---|:---|
| `sf-resizer-resize` | `{ width: number, phase: "move" \| "end" \| "reset" }` | — |

### Presentación personalizada

La clave es `sf-resizer/<storage-key>` y la versión del formato es `v: 1`. «Sí» en la columna de visualización inicial indica que el servidor puede incluir el campo en el bloque `data-sf-preferences` de la página.

| Campo | Tipo | Quién lo escribe | Para la visualización inicial | Descripción |
|:---|:---|:---|:---|:---|
| `width` | `integer` | `sf-resizer` | true | Anchura elegida por el usuario, en píxeles CSS. Se limita al intervalo entre `min` y `max` al aplicarla. |
| `folded` | `boolean` | `sf-resizer` | false | Indica si el panel está contraído (`collapsible`). `width` conserva la anchura que se debe restaurar. |

### Acerca del componente

| | |
|:---|:---|
| Etiqueta | `<sf-resizer>`, contrato `smart.resizer`, versión `1.5.2` |
| Distribución | Versión del framework `ui-da57c86bfa12` |
| [Estado](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Se utiliza en Studio. Sigue pendiente su validación en productos y puede cambiar en versiones futuras. |
| Antes de cargar el código | Sin marcador de posición. Véase [Espacio reservado antes de que se cargue el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se anuncia como un separador. Proporciona un rótulo o `aria-label`. Admite las teclas `←`, `→`, `Home`, `End`, `PageUp`, `PageDown` y `Enter`. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/resizer` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-resizer` |

## Véase también

- [Arrastrar y soltar](/es/smart/editor/sortable/)
- [Vista de datos](/es/sets/view/table/)
