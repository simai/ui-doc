---
title: "Bandera"
description: "Muestra la bandera del país como imagen de un tipo en todos los sistemas."
profile: reference
---

# Bandera

:badge[sf-flag]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

La bandera identifica un país en un campo de teléfono o una lista de países, o junto a un precio o una dirección. El componente ofrece una imagen uniforme en las distintas plataformas, donde las banderas emoji pueden tener otro aspecto. En Windows, por ejemplo, una bandera emoji puede aparecer como dos letras. Las imágenes de este conjunto conservan su aspecto.

## Ejemplo

:::example {id="components/flag/overview" label="Banderas de países"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: un elemento `<span class="sf-flag sf-flag--rect" data-country="ru">` vacío.

- `data-country` — código del país de dos letras según ISO 3166-1 alpha-2, el registro no es importante. El script inserta en el elemento la imagen `<img>`.
- La clase de formulario `sf-flag--rect` o `sf-flag--circle` elige el archivo de conjunto y proporción; sin él, el script toma un rectángulo.
- `data-alt` define una alternativa textual para la imagen; sin ella, el flag es decorativo (véase «Accesibilidad»).
- `data-lazy="false"` carga el archivo inmediatamente. Por defecto, el archivo se carga cuando el indicador se acerca a la pantalla: un largo listado de países no carga todos los archivos solo por la apariencia.
- `data-flag-base` en el elemento o en cualquiera de sus antecesores selecciona un conjunto personalizado. Debe tener la misma estructura que el del framework: `<base>/rect/<código>.svg`, `<base>/circle/<código>.svg` y `<base>/index.json`, con las listas de códigos correspondientes a cada forma. Si omites el atributo, se usa la ruta definida por el entorno de ejecución del framework.

## Variantes

### Forma

`sf-flag--rect`, `sf-flag--circle` · [Referencia](#clases)

`sf-flag--rect` muestra un rectángulo de 28 × 20, la forma predeterminada para campos, listas y tablas. Usa `sf-flag--circle`, un círculo de 24 × 24, junto a avatares cuando importe mantener una forma común. La bandera circular usa una imagen propia. Así se conservan la forma de la bandera de Nepal o la media luna y las estrellas de la de Singapur. Por eso, la forma se elige mediante una clase y no con `border-radius`. Si un código no tiene el archivo de la forma solicitada, el script muestra la otra forma y actualiza la clase.

Cada forma del conjunto tiene 247 códigos. 37 de ellos se construyen a partir de [flag-icons](https://github.com/lipis/flag-icons) (licencia MIT) y se adaptan a la paleta del conjunto; sus versiones circulares se recortan de las rectangulares. La notificación de autoría se encuentra en `flags/index.json` del componente.

:::example {id="components/flag/shapes" label="Banderas rectangulares y circulares"}
:::

### Tamaño

La variable pública `--sf-flag-size` especifica la altura. El ancho se calcula a partir de ella según las proporciones de la forma. La bandera rectangular usa por defecto la altura de línea del nivel 1/2 (20 px, o 16 en un teléfono o contenedor compacto). La circular usa la del nivel 1 (24 y 20 px, respectivamente). Para cambiar el tamaño, elige un nivel de la escala, por ejemplo `var(--sf-text-height-1)`, y define la variable en el elemento o en tu capa de estilos. El nombre anterior `--sf-flag--size` sigue siendo compatible.

:::example {id="components/flag/sizes" label="Dimensiones de la bandera"}
:::

## Estados

### Sin imagen

Mientras el archivo no se ha cargado o el código no se haya especificado, el elemento mantiene su tamaño y muestra un fondo neutro: la línea no salta al cargar la imagen.

:::example {id="components/flag/state-empty" label="Banderín sin imagen"}
:::

## Accesibilidad

- Sin `data-alt`, la imagen recibe `aria-hidden="true"` y un `alt` vacío. Así el lector de pantalla la omite. Usa esta opción si el nombre o el código del país ya aparece al lado.
- Usa `data-alt` con el nombre del país solo cuando la imagen aporte información por sí sola, por ejemplo junto a un prefijo telefónico.
- La bandera identifica un país. Una lengua puede usarse en varios países y un país puede tener varias lenguas. Escribe el nombre del país junto a la bandera. En un selector de idioma, muestra el nombre de cada lengua en esa misma lengua y añade `lang` a la etiqueta.
- Redondeo y marco delgado siguen el tema: el marco de color `--sf-outline-variant` no permite que las banderas blancas se fundan con la página.

:::example {id="components/flag/accessibility" label="Banderas con etiquetas"}
:::

## JavaScript

El script carga los flags al cargar la página y los flags agregados posteriormente. El objeto `SF.Flag` se muestra junto con el script del componente; el cargador lo incorpora cuando encuentra en la página `.sf-flag`. El componente no envía eventos.

- `SF.Flag.render(element)` vuelve a dibujar la bandera. El script no detecta por sí solo los cambios en `data-country` ni en la forma. Cuando cambien, llama a `render`.
- `SF.Flag.mount(element)` y `SF.Flag.mountAll(root)` conectan la etiqueta o todas las etiquetas dentro de `root` teniendo en cuenta la carga diferida.

El nombre `SF.flag` indica el mismo objeto.

```js
const flag = document.querySelector('#phone-country');
flag.dataset.country = 'de';
SF.Flag.render(flag);
```

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-flag` |
| Modificadores | `sf-flag--circle`, `sf-flag--rect` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-flag`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-flag-size` | Altura del banderín, longitud desde la escalera (var(--sf-icon-size-3)); anchura según proporciones de la forma. Por defecto — tamaño propio del dibujo: 20 píxeles en el rectángulo (28×20), 24 en el círculo. | `var(--sf-icon-size-2)` |
| `--sf-flag-radius` | Radius de los ángulos del rectángulo; el círculo permanece redondo si la variable no está definida. | `var(--sf-radius--ui)` |
| `--sf-flag-outline-color` | Una línea delgada que separa la bandera blanca de la página blanca. | `var(--sf-outline-variant)` |
| `--sf-flag-outline-width` | Grosor de la línea, que se dibuja dentro del borde de la imagen. | `var(--sf-px)` |
| `--sf-flag-placeholder-color` | Filling que mantiene el lugar de la bandera mientras aún se carga el archivo. | `var(--sf-surface-container)` |

```css
.sf-flag {
  --sf-flag-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-flag`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-flag--default-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-flag--circle`: `var(--sf-text-height-1)` | `--sf-flag--height` |
| `--sf-flag--height` | `var(--sf-flag-size, var(--sf-flag--size, var(--sf-flag--default-size, var(--sf-text-height-1/2))))` | `vertical-align`, `height`, `block-size`, `width`, `inline-size` |
| `--sf-flag--outline-color` | `var(--sf-flag-outline-color, var(--sf-outline-variant))` | `outline` |
| `--sf-flag--outline-width` | `var(--sf-flag-outline-width, var(--sf-px))` | `outline`, `outline-offset` |
| `--sf-flag--radius` | `var(--sf-flag-radius, var(--sf-radius--ui))` | `border-radius` |

## Véase también

- [Prefijo telefónico](/es/components/forms/country-code/)
