---
title: "Color del texto"
description: "Pinta el texto con el color del rol del tema para que se adapte automáticamente a los temas claro y oscuro."
---

# Color del texto

Las clases `color-*` aplican los colores de texto del tema según su función: texto sobre superficies (`color-on-surface`), acento y estado (`color-primary`, `color-error`) y texto sobre sus rellenos. Cada función se adapta a los temas claro y oscuro. Para tonos fuera de estas funciones, consulta la [paleta estática](/es/guide/colour/palettes/#paleta-estática). No hay una clase por cada nivel de la paleta.

## Ejemplo

### Texto sobre una superficie

Los ejemplos muestran tres niveles de texto sobre una superficie normal, texto sobre una superficie inversa y dos colores fijos. Cambia el tema del sitio: los colores funcionales cambian mientras que `-fixed` mantienen su color.

:::example {id="utilities/text-formatting/text-color" label="Funciones de los colores de texto sobre una superficie"}
:::

### Acento y estado

Roles destacados y de estado en una superficie normal.

:::example {id="utilities/text-formatting/text-color-accent" label="Roles de acento y de estado"}
:::

### Texto sobre un relleno

El rol `color-on-*` se lee durante la carga de su rol `bg-*`.

:::example {id="utilities/text-formatting/text-color-on-fill" label="color-on-* sobre un relleno"}
:::

### Texto e icono en un contenedor

En el contenedor suave `bg-*-container` el texto toma `color-on-*-container`, y el icono — `color-on-*-container-graphic`.

:::example {id="utilities/text-formatting/text-color-on-container" label="color-on-*-container y -graphic"}
:::

### Estados

El prefijo aplica el color solo durante el estado correspondiente. Pasa el puntero sobre el primer ejemplo, enfoca el segundo con Tab o con un clic y mantén pulsado el tercero.

:::example {id="utilities/text-formatting/text-color-states" label="hover:, focus: y active:"}
:::

### Valores auxiliares

`color-inherit` y `color-current` hacen que un elemento con color propio, como un botón, use el color de su elemento padre. `color-transparent` vuelve invisible el texto.

:::example {id="utilities/text-formatting/text-color-keywords" label="color-inherit, color-current, color-transparent"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `color-{valor}` | `color: var(--sf-{valor})` | `transparent`, `current`, `inherit`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-{valor}` | `color: var(--sf-on-{valor})` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-surface-{valor}` | `color: var(--sf-on-surface-{valor})` | `fixed`, `variant`, `inverse`, `disabled` |
| `color-on-surface-inverse-fixed` | `color: var(--sf-on-surface-inverse-fixed)` | — |
| `color-on-{valor}-container` | `color: var(--sf-on-{valor}-container)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-{valor}-container-graphic` | `color: var(--sf-on-{valor}-container-graphic)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Las demás clases recogidas en la entrada `utility-c17-legacy-palette-classes` del registro se retirarán el 2027-01-01. En el marcado nuevo, utiliza la clase de rol de tono más cercano, por ejemplo `color-on-surface`. Consulta [Cómo actualizar un proyecto](/es/guide/connection/updating/).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estados: `active:`, `focus:` y `hover:`. Ejemplo: `active:color-transparent`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-fixed` | `var(--sf-neutral-10)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-on-surface-inverse` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-10))` |
| `--sf-on-surface-inverse-fixed` | `var(--sf-neutral-90)` |
| `--sf-on-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-on-primary` | `light-dark(var(--sf-white), var(--sf-primary-20))` |
| `--sf-on-primary-container` | `light-dark(var(--sf-primary-10), var(--sf-primary-90))` |
| `--sf-on-primary-container-graphic` | `light-dark(var(--sf-primary-50), var(--sf-primary-70))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-on-secondary` | `light-dark(var(--sf-white), var(--sf-secondary-20))` |
| `--sf-on-secondary-container` | `light-dark(var(--sf-secondary-10), var(--sf-secondary-90))` |
| `--sf-on-secondary-container-graphic` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-70))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-on-tertiary` | `light-dark(var(--sf-white), var(--sf-tertiary-20))` |
| `--sf-on-tertiary-container` | `light-dark(var(--sf-tertiary-10), var(--sf-tertiary-90))` |
| `--sf-on-tertiary-container-graphic` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-70))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-on-error` | `light-dark(var(--sf-white), var(--sf-error-20))` |
| `--sf-on-error-container` | `light-dark(var(--sf-error-10), var(--sf-error-90))` |
| `--sf-on-error-container-graphic` | `light-dark(var(--sf-error-50), var(--sf-error-70))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-on-warning` | `light-dark(var(--sf-white), var(--sf-warning-20))` |
| `--sf-on-warning-container` | `light-dark(var(--sf-warning-10), var(--sf-warning-90))` |
| `--sf-on-warning-container-graphic` | `light-dark(var(--sf-warning-50), var(--sf-warning-70))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-on-success` | `light-dark(var(--sf-white), var(--sf-success-20))` |
| `--sf-on-success-container` | `light-dark(var(--sf-success-10), var(--sf-success-90))` |
| `--sf-on-success-container-graphic` | `light-dark(var(--sf-success-50), var(--sf-success-70))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-info` | `light-dark(var(--sf-white), var(--sf-info-20))` |
| `--sf-on-info-container` | `light-dark(var(--sf-info-10), var(--sf-info-90))` |
| `--sf-on-info-container-graphic` | `light-dark(var(--sf-info-50), var(--sf-info-70))` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-hue` | lo define el tema |
| `--sf-on-hue` | lo define el tema |
| `--sf-on-hue-container` | lo define el tema |
| `--sf-on-hue-container-graphic` | lo define el tema |

## Uso

### Texto sobre una superficie

Para el texto normal en la superficie existen tres niveles:

| Clase | Finalidad |
| :--- | :--- |
| `color-on-surface` | texto principal |
| `color-on-surface-variant` | texto auxiliar: aclaraciones, etiquetas, metadatos |
| `color-on-surface-inverse` | texto en superficie invertida `bg-surface-inverse` |

```html
<article class="bg-surface-page">
  <h2 class="color-on-surface">Título y texto principal</h2>
  <p class="color-on-surface-variant">Descripción secundaria o metadatos</p>
</article>
```

`color-on-surface-fixed` y `color-on-surface-inverse-fixed` conservan su color al cambiar de tema. Úsalos para texto sobre fondos que también sean fijos, como una fotografía.

### Acento y estados

`color-primary`, `color-secondary` y `color-tertiary` aplican colores de acento al texto. `color-success`, `color-warning` y `color-error` aplican colores de estado. `color-on-surface-disabled` es el color de texto de un elemento deshabilitado. Usa `color-info` para los mensajes informativos.

Combina cada fondo con el color de texto correspondiente: usa `color-on-primary` sobre `bg-primary` y `color-on-primary-container` sobre `bg-primary-container`. También puedes aplicar `color-on-primary` a un elemento anidado. Sobre el fondo intenso `bg-<función>`, toma el color del texto que corresponde a ese fondo. Al colocar `code` en una etiqueta de color, este adopta automáticamente el color del contenido y deriva el fondo de ese color. La variante terminada en `-graphic` está pensada para iconos y gráficos sobre el contenedor. Para texto, usa la variante sin ese sufijo.

```html
<div class="bg-error-container p-2">
  <i class="sf-icon color-on-error-container-graphic" aria-hidden="true">error</i>
  <span class="color-on-error-container">No se pudo guardar</span>
</div>
```

### Estados

Los prefijos `hover:`, `focus:` y `active:` cambian el color al pasar el puntero, al enfocar o al pulsar, respectivamente. `focus:` se activa cada vez que el elemento recibe el foco, incluso después de un clic.

```html
<a class="color-on-surface hover:color-primary" href="/es/">Documentación</a>
```

## Limitaciones

- `color-secondary` indica un color de acento. Para texto secundario, usa `color-on-surface-variant`.
- `--sf-surface-disabled` es un color de relleno casi transparente para elementos deshabilitados. Si lo usas como texto, será difícil de leer. Usa `color-on-surface-disabled` para el texto de estos elementos.
- El token `--sf-on-surface-muted` carece de clase predefinida y ofrece menos contraste que `--sf-on-surface-variant`. Si el proyecto necesita ese nivel, crea una clase y comprueba el contraste en ambos temas:

  ```css
  .color-on-surface-muted {
    color: var(--sf-on-surface-muted);
  }
  ```

- Esta familia carece de prefijos de ancho de pantalla. El color del texto se mantiene al cambiar el ancho.
- Acompaña el color con texto o un icono para comunicar un error o un resultado correcto.

## Véase también

- [Roles de color](/es/guide/colour/colour-roles/)
- [Colores y temas](/es/guide/colour/palettes/)
- [Color de fondo](/es/utilities/background/background-color/)
