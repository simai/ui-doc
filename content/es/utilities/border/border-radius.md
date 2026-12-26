---
title: "Radio del borde"
description: "Redondea todas las esquinas, las de un lado o una esquina individual según la escala de radios o la función del elemento."
---

# Radio del borde

Las clases `radius-*` definen `border-radius` según una escala de radios del framework: para todo el elemento, para un lado o para un ángulo. Úsalas cuando un elemento específico debe diferir del radio de su rol o cuando el bloque propio de la página debe redondearse de la misma manera que los componentes.

## Ejemplo

### Escala

Las etapas van desde un ángulo recto hasta una circunferencia. Debajo de cada ejemplo está la clase que lo redondea.

:::example {id="utilities/border/border-radius" label="Escala de radios"}
:::

### Radios semánticos

`radius-ui` — ángulo de control, `radius-surface` — ángulo del bloque. El control anidado tiene un redondeo menor que el bloque en el que está contenido.

:::example {id="utilities/border/border-radius-semantic" label="Radios semánticos y nombres alternativos"}
:::

### Lados

La clase de borde redondea dos ángulos de este borde y deja los demás rectos.

:::example {id="utilities/border/border-radius-sides" label="Redondear un lado"}
:::

### Esquinas

La clase de ángulo redondea un ángulo. El lado horizontal se nombra lógicamente, por lo que al escribir de derecha a izquierda, el ángulo pasa a otro lado.

:::example {id="utilities/border/border-radius-corners" label="Redondear una esquina"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: en pantallas estrechas, las esquinas son rectas. A partir de `md` se redondean y, a partir de `xl`, la franja adopta forma de cápsula.

:::example {id="utilities/border/border-radius-responsive" label="Radio según el ancho de la ventana"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `radius-{valor}` | `border-radius: var(--sf-radius-{valor})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-ui` | `border-radius: var(--sf-radius--ui)` | — |
| `radius-surface` | `border-radius: var(--sf-radius--surface)` | — |
| `radius-top-{valor}` | `border-start-start-radius: var(--sf-radius-{valor}); border-start-end-radius: var(--sf-radius-{valor})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-{valor}` | `border-end-start-radius: var(--sf-radius-{valor}); border-end-end-radius: var(--sf-radius-{valor})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-inline-start-{valor}` | `border-start-start-radius: var(--sf-radius-{valor}); border-end-start-radius: var(--sf-radius-{valor})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-inline-end-{valor}` | `border-start-end-radius: var(--sf-radius-{valor}); border-end-end-radius: var(--sf-radius-{valor})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-inline-start-{valor}` | `border-start-start-radius: var(--sf-radius-{valor})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-inline-end-{valor}` | `border-start-end-radius: var(--sf-radius-{valor})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-inline-start-{valor}` | `border-end-start-radius: var(--sf-radius-{valor})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-inline-end-{valor}` | `border-end-end-radius: var(--sf-radius-{valor})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-ui` | `border-start-start-radius: var(--sf-radius--ui); border-start-end-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-ui` | `border-end-start-radius: var(--sf-radius--ui); border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-inline-start-ui` | `border-start-start-radius: var(--sf-radius--ui); border-end-start-radius: var(--sf-radius--ui)` | — |
| `radius-inline-end-ui` | `border-start-end-radius: var(--sf-radius--ui); border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-top-inline-start-ui` | `border-start-start-radius: var(--sf-radius--ui)` | — |
| `radius-top-inline-end-ui` | `border-start-end-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-inline-start-ui` | `border-end-start-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-inline-end-ui` | `border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-top-surface` | `border-start-start-radius: var(--sf-radius--surface); border-start-end-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-surface` | `border-end-start-radius: var(--sf-radius--surface); border-end-end-radius: var(--sf-radius--surface)` | — |
| `radius-inline-start-surface` | `border-start-start-radius: var(--sf-radius--surface); border-end-start-radius: var(--sf-radius--surface)` | — |
| `radius-inline-end-surface` | `border-start-end-radius: var(--sf-radius--surface); border-end-end-radius: var(--sf-radius--surface)` | — |
| `radius-top-inline-start-surface` | `border-start-start-radius: var(--sf-radius--surface)` | — |
| `radius-top-inline-end-surface` | `border-start-end-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-inline-start-surface` | `border-end-start-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-inline-end-surface` | `border-end-end-radius: var(--sf-radius--surface)` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:radius-0`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-radius-0` | `var(--sf-a0)` |
| `--sf-radius-1/3` | `0.125rem; a partir del ancho lg: var(--sf-a2)` |
| `--sf-radius-1/2` | `0.25rem; a partir del ancho lg: var(--sf-a4)` |
| `--sf-radius-1` | `var(--sf-a8)` |
| `--sf-radius-2` | `var(--sf-b2); a partir del ancho lg: var(--sf-b6)` |
| `--sf-radius-3` | `var(--sf-b6); a partir del ancho lg: var(--sf-c2)` |
| `--sf-radius-4` | `var(--sf-c2); a partir del ancho lg: var(--sf-c6)` |
| `--sf-radius--ui` | `var(--sf-radius-1\/2)` |
| `--sf-radius--surface` | `var(--sf-radius-1)` |
| `--sf-radius-square` | `0` |
| `--sf-radius-rounded` | `1000px` |

En CSS, escapa la barra del nombre de la clase: `var(--sf-radius-1\/3)`.

## Uso

### Escala

Las primeras cuatro etapas son iguales en cualquier anchura; a partir de `radius-2` en pantallas de anchura `lg`, los ángulos son más grandes.

| Clase | Token | Por debajo de `lg` | A partir de `lg` |
| :--- | :--- | ---: | ---: |
| `radius-0` | `--sf-radius-0` | 0 | 0 |
| `radius-1/3` | `--sf-radius-1\/3` | 2px | 2px |
| `radius-1/2` | `--sf-radius-1\/2` | 4px | 4px |
| `radius-1` | `--sf-radius-1` | 8px | 8px |
| `radius-2` | `--sf-radius-2` | 12px | 16px |
| `radius-3` | `--sf-radius-3` | 16px | 24px |
| `radius-4` | `--sf-radius-4` | 24px | 32px |
| `radius-rounded` | `--sf-radius-rounded` | 1000px | 1000px |

Los valores se indican en `1rem = 16px`. La escala se define en `rem`, por lo tanto, los ángulos crecen junto con el tamaño de letra del elemento raíz.

### Radios semánticos

Los seleccionan según su función, no según su número; obtienen su valor desde la escala.

| Clase | Token | Valor | Destino |
| :--- | :--- | :--- | :--- |
| `radius-ui` | `--sf-radius--ui` | `radius-1/2` — 4px | Control pequeño: campo, botón, casilla |
| `radius-surface` | `--sf-radius--surface` | `radius-1` — 8px | Bloque grande: tarjeta, panel, ventana modal |

A un componente común de clase de radio no le es necesario: ya está en su rol semántico. Se aplica la clase cuando un elemento específico debe diferenciarse de este rol.

```html
<section class="bg-surface-container p-3 radius-surface">
  <div class="bg-surface p-2 radius-ui">Bloque anidado</div>
</section>
```

### Lados y esquinas

Cada valor de la escala y cada radio semántico está disponible en opciones para los lados y para un ángulo. Los lados horizontales se nombran lógicamente — `inline-start` y `inline-end`, por lo que al escribir de derecha a izquierda se intercambian sus posiciones.

| Patrón | Esquinas que redondea |
| :--- | :--- |
| `radius-top-{valor}` | las dos esquinas superiores |
| `radius-bottom-{valor}` | las dos esquinas inferiores |
| `radius-inline-start-{valor}` | ambas esquinas al inicio de la línea |
| `radius-inline-end-{valor}` | ambas esquinas al final de la línea |
| `radius-top-inline-start-{valor}` | esquina superior al inicio de la línea |
| `radius-top-inline-end-{valor}` | esquina superior al final de la línea |
| `radius-bottom-inline-start-{valor}` | esquina inferior al inicio de la línea |
| `radius-bottom-inline-end-{valor}` | esquina inferior al final de la línea |

La cabecera y el suelo de la tarjeta se redondean por su lado para reproducir juntos el ángulo de la tarjeta:

```html
<div class="radius-top-surface">Cabecera de la tarjeta</div>
<div class="radius-bottom-surface">Pie de la tarjeta</div>
```

### Otros nombres

- `radius-square` equivale a `radius-0`.

Las clases `radius-round` y `radius-default` se eliminaron. En lugar de `radius-round` escriba `radius-rounded`; en lugar de `radius-default` — `radius-surface` para el bloque o `radius-ui` para el control.

## Limitaciones

- Las clases de lados y ángulos se basan en propiedades lógicas (`border-start-start-radius` y las siguientes). Para navegadores sin soporte de estas características, la versión emitida define ángulos físicos mediante el atributo `dir="rtl"` del padre.
- El redondeo no recorta el contenido: a la imagen o al fondo del descendiente que salga fuera de los ángulos, se le asigna `overflow-hidden` en el mismo elemento.
- La familia no tiene prefijos de estado: el radio no cambia al pasar el ratón ni al obtener el foco.

## Véase también

- [Grosor del borde](/es/utilities/border/border-width/)
- [Color del borde](/es/utilities/border/border-color/)
- [Bordes](/es/guide/size-and-type/borders-and-radii/#bordes)
