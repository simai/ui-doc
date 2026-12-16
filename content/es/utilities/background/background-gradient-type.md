---
title: "Tipo de degradado"
description: "Dibuja un gradiente de fondo: lineal en dirección o ángulo, radial o cónico, en dos o tres puntos."
---

# Tipo de degradado

Las clases `bg-gradient-to-*` y `gr-*` dibujan un gradiente de fondo a partir de los colores definidos por las clases `from-*`, `via-*`, `to-*` o `gr1-*`, `gr2-*`, `gr3-*`. Utiliza `bg-gradient-to-*` para un transición lineal en la dirección especificada, `gr-*` para un gradiente lineal en ángulo, radial o cónico. `bg-none` elimina la imagen de fondo.

## Ejemplo

### Dirección

Gradiente lineal de `from-primary` a `to-tertiary` en ocho direcciones.

:::example {id="utilities/background/background-gradient-type" label="bg-gradient-to-*"}
:::

### Apariencia y número de puntos

Colores `gr1-primary gr2-tertiary gr3-warning`; las clases con `-2` toman las dos primeras puntos, con `-3` — todas las tres.

:::example {id="utilities/background/background-gradient-type-kinds" label="gr-line, gr-radial y gr-conic"}
:::

### Ángulo

Gradiente lineal `gr-line-*` se extiende a un ángulo desde la variable `--sf-gradient--angle`, por defecto `90deg` — de izquierda a derecha.

:::example {id="utilities/background/background-gradient-type-angle" label="--sf-gradient--angle"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: el degradado es lineal al principio, radial a partir de `md` y cónico a partir de `xl`.

:::example {id="utilities/background/background-gradient-type-responsive" label="Apariencia del gradiente por ancho de pantalla"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `bg-none` | `background-image: none` | — |
| `bg-gradient-to-t` | `background-image: linear-gradient(to top in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-tr` | `background-image: linear-gradient(to top right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-r` | `background-image: linear-gradient(to right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-br` | `background-image: linear-gradient(to bottom right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-b` | `background-image: linear-gradient(to bottom in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-bl` | `background-image: linear-gradient(to bottom left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-l` | `background-image: linear-gradient(to left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-tl` | `background-image: linear-gradient(to top left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:gr-line-2`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-gradient--color-1` | lo define el tema |
| `--sf-gradient--color-2` | lo define el tema |
| `--sf-gradient--color-3` | lo define el tema |
| `--sf-gradient--angle` | `90deg` |

## Uso

### Cómo elegir

| Clases | ¿Qué dibuja? |
| :--- | :--- |
| `bg-gradient-to-t`, `-tr`, `-r`, `-br`, `-b`, `-bl`, `-l`, `-tl` | transición lineal hacia un lado o ángulo del elemento |
| `gr-line-2`, `gr-line-3` | transición lineal con ángulo `--sf-gradient--angle` |
| `gr-radial-2`, `gr-radial-3` | Transición del centro hacia los bordes |
| `gr-conic-2`, `gr-conic-3` | Transición en círculo alrededor del centro |
| `bg-none` | Elimina la imagen de fondo |

Las clases `bg-gradient-to-*` insertan el punto faltante, por lo que funcionan tanto con dos como con tres colores. En `gr-*`, el número en el nombre indica cuántos puntos toma el gradiente.

```html
<div class="bg-gradient-to-br from-primary via-tertiary to-warning h-f0"></div>
<div class="gr-radial-2 gr1-primary-container gr2-surface-page h-f0"></div>
```

### Su ángulo

El ángulo del gradiente lineal `gr-line-*` se define mediante la variable del proyecto CSS:

```css
.hero {
  --sf-gradient--angle: 135deg;
}
```

## Limitaciones

- Sin color en el punto inicial (`from-*` o `gr1-*`), el gradiente no se dibuja.
- Los prefijos de ancho de pantalla existen en `gr-*`; en `bg-gradient-to-*` y en `bg-none`; no los tienen.
- Las clases de gradiente definen `background-image` y reemplazan la imagen de fondo del mismo elemento.

## Véase también

- [Paradas de color del degradado](/es/utilities/background/background-gradient-stops/)
- [Degradado de fondo](/es/utilities/background/background-gradient-background/)
- [Recorte del fondo](/es/utilities/background/background-clip/)
