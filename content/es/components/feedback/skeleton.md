---
title: "Esqueleto de carga"
description: "Ocupa el lugar del contenido cargado en su forma futura."
profile: reference
---

# Esqueleto de carga

:badge[sf-skeleton]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

El esqueleto de carga reserva el espacio y reproduce la forma de las líneas de texto, el avatar o la imagen que se están cargando. Así se evita que la interfaz se desplace cuando aparece el contenido. Para una operación breve cuya forma final se desconoce, usa un [indicador de carga](/es/components/feedback/spinner/). Para la ausencia de datos, usa un [marcador de posición](/es/components/feedback/placeholder/).

## Ejemplo

:::example {id="components/skeleton/basic" label="Carga del perfil"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: un contenedor `sf-skeleton` con las figuras `sf-skeleton-text` en su interior.

- `sf-skeleton` construye figuras en columna sin espacios y lleva la clase de movimiento. Sin la clase de movimiento, las figuras son estáticas.
- `sf-skeleton-text` — un componente. Su altura la define el tamaño `sf-skeleton-text--size-*`, su anchura la define el utilitario de anchura (`w-full`, `w-1/2`) o los tamaños del marco.
- Los estilos se aplican a la figura mediante clases: `sf-skeleton-circle`, `sf-skeleton-square`, `sf-skeleton-rounded`, `sf-skeleton-icon`.
- El contenedor está oculto del hablante del sistema (`aria-hidden="true"`); la región del contenido futuro recibe `aria-busy="true"`.

## Variantes

### Forma

Sin clase de forma, la figura representa una línea de texto con el radio de las esquinas de los botones y campos (`--sf-radius--ui`). `sf-skeleton-circle` crea un círculo para un avatar o icono. `sf-skeleton-square` crea un cuadrado con el radio de los botones y campos para representar un botón o una miniatura. `sf-skeleton-rounded` crea un bloque con el radio de una tarjeta (`--sf-radius--surface`) para representar una tarjeta o una imagen. Sin ancho ni alto explícitos, la figura es un cuadrado de su nivel de tamaño. En `1` tiene la misma altura que un botón. `sf-skeleton-icon` iguala el ancho y el alto, por ejemplo para un icono cuadrado o un avatar circular junto con `sf-skeleton-circle`.

:::example {id="components/skeleton/overview" label="Formas del esqueleto de carga"}
:::

### Tamaño

`sf-skeleton-text--size-1/7`, `sf-skeleton-text--size-7` · [Referencia](#clases)

Las clases `sf-skeleton-text--size-1/7` … `sf-skeleton-text--size-7` determinan la altura de la figura según la escala tipográfica del framework. Para una línea, elige el tamaño del texto que la sustituirá. La barra tiene la altura de una mayúscula, 0,727 veces el tamaño de letra redondeado a un número par de píxeles: 8, 10, 12, 14 y 18 px con texto de 12, 14, 16, 20 y 24 px, respectivamente. Cada barra se centra en la altura de línea correspondiente y las líneas se suceden como en el texto real. El esqueleto ocupa así el mismo espacio que el texto y la página no salta cuando llegan los datos. Los círculos, cuadrados, iconos y figuras con altura explícita ocupan esa altura. `--sf-skeleton-text--height` determina el tamaño de letra a partir del cual se calculan las barras, los iconos y las figuras sin tamaño propio. `--sf-skeleton-text--line` determina la altura de línea de forma independiente. Los niveles `1/7`, `1/6` y `1/5` son más finos que cualquier texto y permiten representar un separador o una línea bajo un título.

:::example {id="components/skeleton/sizes" label="Dimensiones de la figura"}
:::

### Movimiento

`sf-skeleton--animation-pulse`, `sf-skeleton--animation-wave`, `sf-skeleton--animation-none` · [Referencia](#clases)

La clase del contenedor determina la animación de todas sus figuras: `sf-skeleton--animation-pulse` cambia suavemente la opacidad, `sf-skeleton--animation-wave` hace pasar un reflejo por cada figura y `sf-skeleton--animation-none` las mantiene estáticas. Si el sistema tiene activada la reducción de movimiento, se desactivan pulse y wave.

:::example {id="components/skeleton/motion" label="Animación del esqueleto"}
:::

## Accesibilidad

- Los elementos están ocultos del hablante de la pantalla mediante `aria-hidden="true"` y no reciben foco.
- Mientras se carga el contenido, aplica `aria-busy="true"` a la región reservada para él. Cuando lo sustituyas, usa `aria-busy="false"`. Si la espera es prolongada, comunícalo con texto en `sr-only` o mediante una región con `role="status"`.
- El error de carga reemplaza al esqueleto con un mensaje claro y una acción de recuperación.
- En modo de colores forzados, los elementos se dibujan con el color del texto del sistema y el brillo está desactivado.

## JavaScript

El componente registra la clase `Skeleton`, que crea un contenedor con figuras a partir de los parámetros. `SF.Loader` está disponible cuando `window` recibe el evento `sf-loader-init`. `SF.Loader.ready('Skeleton', callback)` entrega la clase al completar el registro.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Skeleton', (Skeleton) => {
  const skeleton = new Skeleton({param: {count: 3, size: '1', width: '100%, 80%, 60%', animation: 'wave'}});
  document.querySelector('#comments').append(skeleton.render());
}));
```

Parámetros: `count` (de 1 a 20 figuras), `size` (nivel de altura), `width` y `height` (lista separada por comas con un valor por figura, en porcentajes o tamaños del framework como `d2`), `animation` (`pulse` por defecto, `wave` o `none`), `variant` (`text`, `circle`, `square` o `rounded`) y `type: 'icon'` para una figura cuadrada. El contenedor recibe `aria-hidden="true"` automáticamente. El componente no emite eventos.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-skeleton` |
| Partes | `sf-skeleton-circle`, `sf-skeleton-icon`, `sf-skeleton-rounded`, `sf-skeleton-square`, `sf-skeleton-text`, `sf-skeleton-text--size-1`, `sf-skeleton-text--size-1/2`, `sf-skeleton-text--size-1/3`, `sf-skeleton-text--size-1/4`, `sf-skeleton-text--size-1/5`, `sf-skeleton-text--size-1/6`, `sf-skeleton-text--size-1/7`, `sf-skeleton-text--size-2`, `sf-skeleton-text--size-3`, `sf-skeleton-text--size-4`, `sf-skeleton-text--size-5`, `sf-skeleton-text--size-6`, `sf-skeleton-text--size-7` |
| Modificadores | `sf-skeleton--animation-none`, `sf-skeleton--animation-pulse`, `sf-skeleton--animation-wave` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-skeleton`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-skeleton-background-color` | Barras y figuras que reservan espacio. | `var(--sf-skeleton-base)` |
| `--sf-skeleton-highlight-color` | Reflejo que recorre la barra durante la animación de onda. | `var(--sf-surface-container-active)`, depende de animation |
| `--sf-skeleton-radius` | Esquinas de la barra. El círculo conserva su forma. | `var(--sf-radius--ui)` |
| `--sf-skeleton-gap` | Distancia entre las barras repetidas. Sin separación, las líneas aparecen una a continuación de otra. | `0` |
| `--sf-skeleton-animation-duration` | Un pulso o una onda. | `calc(var(--sf-duration-slow) * 3)`, depende de animation |

```css
.sf-skeleton {
  --sf-skeleton-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-skeleton`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-skeleton-duration` | `calc(var(--sf-duration-slow) * 3)` | `animation` |
| `--sf-skeleton-highlight` | `var(--sf-surface-container-active)` | `background-image` |
| `--sf-skeleton-text--bar` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-skeleton-text`: `calc(var(--sf-skeleton-text--height) * 0.727)` | `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-skeleton-text--box` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-skeleton-text--size-1`: `var(--sf-ui-1--control-height)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-skeleton-text--height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-skeleton-text--size-1`: `var(--sf-text-size-1)` | `--sf-skeleton-text--bar`, `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block`, `width`, `inline-size` |
| `--sf-skeleton-text--icon` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-skeleton-text--size-1`: `var(--sf-text-height-1)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-skeleton-text--line` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-skeleton-text--size-1`: `var(--sf-text-height-1)` | `margin-top`, `margin-bottom`, `margin-block` |

## Véase también

- [Indicador de carga](/es/components/feedback/spinner/)
- [Marcador de posición](/es/components/feedback/placeholder/)
- [Esqueleto de carga (componente Smart)](/es/smart/feedback/skeleton/)
