---
title: "Iconos"
description: "Emite el símbolo Material Symbols y ajusta su tamaño, estilo y color según las escalas del Framework."
profile: reference
---

# Iconos

:badge[sf-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.2]{variant=outline scheme=on-surface size=1/2}

Un icono ayuda a reconocer una acción o una sección, como una papelera para «Eliminar» o un engranaje para «Ajustes». Colócalo junto a una etiqueta o en un botón cuya función sea reconocible por el símbolo. Para destacar un icono sobre un fondo de color, usa [Icono destacado](/es/components/content/featured-icon/).

## Ejemplo

:::example {id="components/icons/overview" label="Significado del icono"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo. `<i class="sf-icon" aria-hidden="true">favorite</i>` es un elemento con la clase `sf-icon` que contiene el nombre del símbolo.

- Usa el nombre del catálogo Material Symbols, escrito con letras latinas y separado por `_`, por ejemplo `arrow_upward` o `check_circle`.
- Sin clase de tamaño, el icono usa el nivel `3`. Dentro de un botón, un campo u otro componente, ese componente determina el tamaño.
- El color del icono hereda del texto (`currentColor`); las utilidades de color en el propio icono o en el padre la modifican.
- La clase `sf-icon-loaded` coloca al cargador de iconos del marco cuando el tipografía está lista; hasta entonces, la icono no es visible, y en su lugar no aparece el nombre del símbolo. Este clase no se debe escribir manualmente en el marcado.

## Variantes

### Familia

`sf-icon--rounded`, `sf-icon--sharp` · [Referencia](#clases)

Sin clase, el icono se dibuja con el conjunto Outlined. `sf-icon--rounded` toma Rounded con extremos redondeados, `sf-icon--sharp` — Sharp con ángulos agudos. Mantén un solo conjunto en toda la interfaz.

:::example {id="components/icons/families" label="Familias de iconos"}
:::

### Estilo de trazo

`sf-icon--weight-thin` · [Referencia](#clases)

La anchura de la línea se define `sf-icon--weight-thin`, `-extra-light`, `-light`, `-regular` (por defecto), `-medium`, `-semi-bold` y `-bold`. Utilice una tipografía cercana a la tipografía del texto vecino.

:::example {id="components/icons/weights" label="Estilos de trazo del icono"}
:::

### Relleno

`sf-icon--filled` · [Referencia](#clases)

`sf-icon--filled` aplica el símbolo. La aplicación muestra el estado seleccionado junto al contorno no seleccionado, por ejemplo, el estado marcado como seleccionado.

:::example {id="components/icons/fill" label="Icono de contorno y con relleno"}
:::

### Tamaño

Sin tamaño, el icono tiene el mismo aspecto que un botón con tamaño 1: 24 px, en el teléfono de 20. Las clases `sf-icon--size-1/4` … `sf-icon--size-7` — escala anterior de iconos: `1`–`4` — iconos de botones con tamaños 1/3, 1/2, 1 y 2 (16, 20, 24, 28 px en ordenador), los demás niveles en el teléfono tienen un paso menor. Estos números funcionan por defecto hasta 2027-01-01.

:::example {id="components/icons/sizes" label="Tamaños del icono según la escala anterior"}
:::

Los nuevos tamaños corresponden a la escala de los controles. Para activarlos, añade `data-sf-icon-scale="ladder"` a la región o a `<html>`. Los niveles `sf-icon--size-1/3`, `1/2`, `1`, `2` y `3` tienen 16, 20, 24, 28 y 36 px, respectivamente. En un teléfono o en una región compacta, cada uno baja un nivel (12, 16, 20, 24 y 28 px) y ningún par de niveles comparte tamaño. El tamaño óptico del símbolo se ajusta al tamaño elegido.

:::example {id="components/icons/ladder" label="Escala de tamaños"}
:::

El icono dentro de una línea de texto se alinea al centro y no estira la línea. Entre el icono y la etiqueta en la línea hay 12 px (`gap-1/2`; en el teléfono y en la zona compacta 8), y el icono dentro del texto está a 4 px del texto.

### Color

Icono se pinta con herramientas de color: `color-on-surface` — principal, `color-on-surface-variant` — secundario, `color-primary` — acento, `color-success`, `color-warning` y `color-error` — estados.

:::example {id="components/icons/color" label="Colores del icono"}
:::

### Rotación

`sf-icon--rotate-315` · [Referencia](#clases)

`sf-icon--rotate-45` … `sf-icon--rotate-315` giran el símbolo con un paso de 45° alrededor del centro: una flecha sirve para cualquier dirección.

:::example {id="components/icons/rotation" label="Rotaciones del icono"}
:::

## Accesibilidad

- Oculta la iconografía junto al texto: `aria-hidden="true"`.
- Un icono con significado propio y sin etiqueta recibe `role="img"` y un breve `aria-label`; el icono dentro de un botón permanece oculta, y el nombre lo recibe el botón.
- El estado no se debe indicar solo mediante el color del icono: se necesita texto junto a ella o un nombre accesible.
- En la página con el formulario de derecha a izquierda, el marco refleja automáticamente los símbolos de dirección — flechas, chevrons, "enviar", "cancelar". El atributo `data-mirror="off"`, `"on"` o `"auto"` en la iconografía cambia esta regla.
- En el tema oscuro, los símbolos se dibujan ligeramente más delgados (eje GRAD −25) para que las líneas claras sobre un fondo oscuro no parezcan más gruesas.

## JavaScript

Loader localiza los iconos de la página y solicita al servicio de iconos una fuente que contiene solo los símbolos necesarios. Cada petición devuelve una fuente con todos los iconos detectados hasta entonces. Si los datos añaden un icono más tarde, por ejemplo a un nodo del árbol o a una opción de menú recibida del servidor, se necesita otra petición. Declara de antemano los iconos que se mostrarán más tarde para incluirlos en la primera petición:

```html
<script>
  window.SF_BOOT_CONFIG = {
    icons: {preload: ['article', 'library_books', {icon: 'star', filled: true}]},
  };
</script>
```

Etiqueta — nombre del icono o objeto `{icon, weight, filled, grade, opticalSize, type}`. Componente que detecta iconos durante el funcionamiento y transmite dichas etiquetas a `SF.Loader.preloadIcons([...])`.

Mientras se carga la fuente, al elemento raíz de la página se asigna `data-sf-icons="subset-pending"` y los iconos no se dibujan; este atributo y la clase `sf-icon-loaded` corresponden al estado Loader, que no se asignan manualmente.

### Sin servicio de iconos

El servicio de iconos acelera solo la carga, pero no es obligatorio. Cuatro configuraciones lo reemplazan; Loader los lee al iniciar, por lo que se definen antes de `core.js`:

```html
<script>
  window.sfPath = '/fw/';
  window.SF_BOOT_CONFIG = {icons: {enabled: false}};
</script>
```

- `icons.enabled = false` desactiva los subconjuntos de la fuente. No se realiza ninguna petición ni se espera a `subset-pending`. La hoja de estilos de los iconos carga la fuente completa Material Symbols incluida en la distribución (`<sfPath>/component/icons/fonts/`). La página puede usar así sus propios archivos sin conexión a Internet. La fuente completa ocupa aproximadamente 409 kB. El icono recibe `sf-icon-loaded` y aparece cuando se carga la fuente, sin mostrar brevemente el texto de la ligadura (`error`, `upload_file`). Los iconos que se añaden posteriormente y `<sf-icon>` reciben la misma marca.
- `icons.subsetHost = 'https://icons.example.com'` — el mismo mecanismo contra su propio servicio de subconjuntos.
- `icons.fallbackFonts = {outlined, rounded, sharp}` (o `icons.fallbackFontUrl` para un solo tipo de letra) — de dónde obtener los tipos completos si no se encuentran en `<sfPath>/component/icons/fonts/`.
- `icons.staticSubset = {icons: [...], weights, fill, grade, optical_size, type}` — lista de iconos, conocida como compilación: una solicitud exacta por estas iconos en lugar de buscar por página. La solicitud se envía al servicio, por lo tanto, este ahorro es un aceleramiento, no trabajo sin red.

El delivery incluye fuentes que indican rutas locales: `component/icons/fonts/MaterialSymbols-Outlined.woff2` y dos archivos OTF para fuentes `rounded` y `sharp`.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-icon` |
| Partes | `sf-icon-bold`, `sf-icon-extra-light`, `sf-icon-filled`, `sf-icon-light`, `sf-icon-loaded`, `sf-icon-medium`, `sf-icon-regular`, `sf-icon-rounded`, `sf-icon-semi-bold`, `sf-icon-shape`, `sf-icon-solid`, `sf-icon-thin` |
| Modificadores | `sf-icon--filled`, `sf-icon--rotate-135`, `sf-icon--rotate-180`, `sf-icon--rotate-225`, `sf-icon--rotate-270`, `sf-icon--rotate-315`, `sf-icon--rotate-90`, `sf-icon--rounded`, `sf-icon--sharp`, `sf-icon--weight-bold`, `sf-icon--weight-extra-light`, `sf-icon--weight-light`, `sf-icon--weight-medium`, `sf-icon--weight-regular`, `sf-icon--weight-semi-bold`, `sf-icon--weight-thin` |
| Tamaños | `sf-icon--size-1`, `sf-icon--size-1/2`, `sf-icon--size-1/3`, `sf-icon--size-1/4`, `sf-icon--size-2`, `sf-icon--size-3`, `sf-icon--size-4`, `sf-icon--size-5`, `sf-icon--size-6`, `sf-icon--size-7` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-icon`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-icon-color` | Color del símbolo allí donde el componente circundante no especifique uno (botón, campo y menú definen el color de sus iconos); en caso contrario `currentColor`. | `currentColor` |
| `--sf-icon-glyph-size` | Tamaño de la fuente, ancho y altura del símbolo juntos. | `var(--sf-icon-size-3)`; depende del tamaño |
| `--sf-icon-weight` | Font weight (wght), desde 100 hasta 700. | `var(--sf-weight--regular)`, depende de weight |
| `--sf-icon-fill` | Fill (FILL): 0 — contorno, 1 — relleno. | `0`, depende de filled |
| `--sf-icon-line-height` | Bloque en línea que contiene el símbolo. | `1` |

```css
.sf-icon {
  --sf-icon-color: currentColor;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-icon`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-icon--fill` | `0` | `font-variation-settings` |
| `--sf-icon--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:root[data-sf-icons=subset-pending] .sf-icon`: `"Material Symbols Outlined Subset"` | `font-family` |
| `--sf-icon--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon--size-1/4`: `var(--sf-icon-size-1/4)` | `font-size`, `width`, `inline-size` |
| `--sf-icon--grade` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.theme-dark`: `-25` | `font-variation-settings` |
| `--sf-icon--height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon--size-1/4`: `var(--sf-icon-size-1/4)` | `height`, `vertical-align` |
| `--sf-icon--ladder-1` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `[data-sf-icon-scale=ladder]`: `var(--sf-c0)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--ladder-2` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `[data-sf-icon-scale=ladder]`: `var(--sf-c2)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--ladder-3` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `[data-sf-icon-scale=ladder]`: `var(--sf-c4)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--line-height` | `1` | `line-height` |
| `--sf-icon--optical-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon--size-1/4`: `20` | `font-variation-settings` |
| `--sf-icon--text-middle` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:where(:has(> .sf-icon))`: `var(--sf-text--middle)` | `vertical-align` |
| `--sf-icon--weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon--weight-thin`: `var(--sf-weight--thin)` | `font-weight` |
| `--sf-icon--width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon--size-1/4`: `var(--sf-icon-size-1/4)` | `width` |

## Véase también

- [Icono destacado](/es/components/content/featured-icon/)
- [Botones de icono](/es/components/actions/icon-buttons/)
- [Iconos (componente Smart)](/es/smart/content/icons/)
