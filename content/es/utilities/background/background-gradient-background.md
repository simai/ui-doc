---
title: "Degradado de fondo"
description: "Asigna colores del tema a los puntos del degradado con las clases gr1-, gr2- y gr3-."
---

# Degradado de fondo

Las clases `gr1-*`, `gr2-*` y `gr3-*` definen los colores de la primera, segunda y tercera posición del gradiente de fondo. El gradiente dibuja la clase de apariencia — `gr-line-*`, `gr-radial-*`, `gr-conic-*` o `bg-gradient-to-*`. Utiliza estas clases cuando los colores del gradiente deben derivar de los roles del tema.

## Ejemplo

### Dos puntos

Gradiente lineal `gr-line-2` con pares diferentes de colores. Como ejemplo: clases de color.

:::example {id="utilities/background/background-gradient-background" label="gr1- y gr2- con gr-line-2"}
:::

### Tres puntos

Los mismos tres colores en gradiente lineal, radial y cónico.

:::example {id="utilities/background/background-gradient-background-three" label="gr1-, gr2- y gr3- con degradados de tres paradas"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-2` | `light-dark(var(--sf-neutral-95), var(--sf-neutral-15))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Uso

### ¿Cómo funciona esto?

La clase de color guarda el valor en una variable, la clase de apariencia la lee:

| Clase de color | Variable | ¿Qué punto? |
| :--- | :--- | :--- |
| `gr1-*` | `--sf-gradient--color-1` | primera |
| `gr2-*` | `--sf-gradient--color-2` | segunda |
| `gr3-*` | `--sf-gradient--color-3` | tercera |

Las clases `from-*`, `via-*` y `to-*` escriben en las mismas variables; elija un registro y manténgalo en la página.

```html
<div class="gr-line-2 gr1-primary gr2-tertiary h-e0"></div>
<div class="gr-radial-3 gr1-primary gr2-warning gr3-success h-e0"></div>
```

### ¿Qué colores hay?

`transparent`, `current`, `inherit`, superficies `surface-0` … `surface-2`, `on-surface`, énfasis `primary`, `secondary`, `tertiary` y sus contenedores, estados `success` y `warning`.

## Limitaciones

- Sin clase de tipo ni clase de color no se dibuja nada.
- Las variables de gradiente se heredan: un elemento anidado con la clase de apariencia sin sus propios colores hereda los colores del padre.
- No hay prefijos de ancho de pantalla ni de estado para este grupo.

## Véase también

- [Tipo de degradado](/es/utilities/background/background-gradient-type/)
- [Paradas de color del degradado](/es/utilities/background/background-gradient-stops/)
- [Recorte del fondo](/es/utilities/background/background-clip/)
