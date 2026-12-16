---
title: "Grosor del borde"
description: "Define el grosor del borde, de 0 a 10 píxeles, para todo el elemento, un eje o un solo lado."
---

# Grosor del borde

Las clases `border-{n}` definen `border-width` — para todos los lados, para el eje o para un solo lado. Los grosores más habituales son `border-0`, `border-1` y `border-2`: con ellas se dibujan los bordes y las líneas de la interfaz. Los niveles desde `3` hasta `10` son ampliados, para casos especiales como un borde decorativo.

## Ejemplo

### Escala

Para cada ejemplo — clase de grosor.

:::example {id="utilities/border/border-width" label="border-0 … border-10"}
:::

### Lados y ejes

La clase de lado define el grosor solo de su lado.

:::example {id="utilities/border/border-width-sides" label="Grosor por lado y eje"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: la franja empieza sin borde. A partir de `md` aparece un borde fino y a partir de `xl` se vuelve grueso. En pantallas estrechas, la tarjeta solo tiene bordes superior e inferior. A partir de `sm` tiene bordes en los cuatro lados.

:::example {id="utilities/border/border-width-responsive" label="Grosor según el ancho de la ventana"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `border-1` | `border-width: var(--sf-line--border)` | — |
| `border-2` | `border-width: var(--sf-line--indicator)` | — |
| `border-{valor}` | `border-width: var(--sf-a{valor})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-10` | `border-width: var(--sf-b0)` | — |
| `border-0` | `border-width: var(--sf-0)` | — |
| `border-top-1` | `border-top-width: var(--sf-line--border)` | — |
| `border-top-2` | `border-top-width: var(--sf-line--indicator)` | — |
| `border-top-{valor}` | `border-top-width: var(--sf-a{valor})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-top-10` | `border-top-width: var(--sf-b0)` | — |
| `border-top-0` | `border-top-width: var(--sf-0)` | — |
| `border-inline-end-1` | `border-inline-end-width: var(--sf-line--border)` | — |
| `border-inline-end-2` | `border-inline-end-width: var(--sf-line--indicator)` | — |
| `border-inline-end-{valor}` | `border-inline-end-width: var(--sf-a{valor})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-inline-end-10` | `border-inline-end-width: var(--sf-b0)` | — |
| `border-inline-end-0` | `border-inline-end-width: var(--sf-0)` | — |
| `border-bottom-1` | `border-bottom-width: var(--sf-line--border)` | — |
| `border-bottom-2` | `border-bottom-width: var(--sf-line--indicator)` | — |
| `border-bottom-{valor}` | `border-bottom-width: var(--sf-a{valor})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-bottom-10` | `border-bottom-width: var(--sf-b0)` | — |
| `border-bottom-0` | `border-bottom-width: var(--sf-0)` | — |
| `border-inline-start-1` | `border-inline-start-width: var(--sf-line--border)` | — |
| `border-inline-start-2` | `border-inline-start-width: var(--sf-line--indicator)` | — |
| `border-inline-start-{valor}` | `border-inline-start-width: var(--sf-a{valor})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-inline-start-10` | `border-inline-start-width: var(--sf-b0)` | — |
| `border-inline-start-0` | `border-inline-start-width: var(--sf-0)` | — |
| `border-x-1` | `border-inline-end-width: var(--sf-line--border); border-inline-start-width: var(--sf-line--border)` | — |
| `border-x-2` | `border-inline-end-width: var(--sf-line--indicator); border-inline-start-width: var(--sf-line--indicator)` | — |
| `border-x-{valor}` | `border-inline-end-width: var(--sf-a{valor}); border-inline-start-width: var(--sf-a{valor})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-x-10` | `border-inline-end-width: var(--sf-b0); border-inline-start-width: var(--sf-b0)` | — |
| `border-x-0` | `border-inline-end-width: var(--sf-0); border-inline-start-width: var(--sf-0)` | — |
| `border-y-1` | `border-top-width: var(--sf-line--border); border-bottom-width: var(--sf-line--border)` | — |
| `border-y-2` | `border-top-width: var(--sf-line--indicator); border-bottom-width: var(--sf-line--indicator)` | — |
| `border-y-{valor}` | `border-top-width: var(--sf-a{valor}); border-bottom-width: var(--sf-a{valor})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-y-10` | `border-top-width: var(--sf-b0); border-bottom-width: var(--sf-b0)` | — |
| `border-y-0` | `border-top-width: var(--sf-0); border-bottom-width: var(--sf-0)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:border-1`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-0` | `0` |

## Uso

### Escala

| Clase | Grosor con `1rem = 16px` |
| :--- | :--- |
| `border-0` | 0 |
| `border-1` … `border-9` | de 1 a 9 px en incrementos de 1 px |
| `border-10` | 10px |

La escala está definida en `rem` y crece junto con el tamaño de letra del elemento raíz.

### Lados

| Patrón | Qué controla |
| :--- | :--- |
| `border-top-{n}`, `border-bottom-{n}` | el lado superior o inferior |
| `border-inline-start-{n}`, `border-inline-end-{n}` | lado al principio o al final de la cadena |
| `border-x-{n}` | ambos lados horizontales |
| `border-y-{n}` | los lados superior e inferior |

### Color y estilo

El núcleo aplica un estilo continuo a todos los elementos, por lo que la clase de grosor dibuja inmediatamente una línea. Su color es el color del texto, hasta que no se especifique la clase [color del borde](/es/utilities/border/border-color/).

```html
<div class="border-1 border-outline-variant radius-surface p-3">Tarjeta</div>
<h2 class="border-bottom-2 border-primary">Sección</h2>
<blockquote class="border-inline-start-4 border-tertiary p-x-3">Cita</blockquote>
```

### Clase border del núcleo

`border` incluye el marco en su totalidad, sin clases individuales de grosor, color o estilo: `border: var(--sf-px) var(--sf-outline-variant) solid` — marco continuo de un píxel de color del borde de la región, esa frontera que se necesita para una tarjeta o panel. El grosor está definido en `--sf-px`, no en la escala `rem`, por lo que no crece junto con el tamaño. La clase funciona con prefijos de ancho de pantalla `sm:`, `md:`, `lg:`, `xl:` y con el prefijo `hover:`.

Elimina el marco `border-none` del conjunto de [estilo de marco](/es/utilities/border/border-style/): `border-style: none`. No tiene prefijo, por lo que para definir el marco necesario solo en pantallas estrechas, se le asigna el prefijo propio del `border`.

```html
<div class="border radius-surface p-3">Tarjeta con borde</div>
<div class="md:border p-3">Borde a partir de un ancho md</div>
```

## Limitaciones

- Los lados horizontales se nombran lógicamente: al escribir de derecha a izquierda `inline-start` y `inline-end` se intercambian. Para navegadores sin propiedades lógicas, el lanzamiento establece los lados físicos mediante el atributo `dir="rtl"` del padre.
- El borde entra en el tamaño del elemento: el núcleo establece `box-sizing: border-box`, y la borde grueso reduce el espacio para el contenido.
- Esta familia no admite prefijos de estado.

## Véase también

- [Color del borde](/es/utilities/border/border-color/)
- [Estilo del borde](/es/utilities/border/border-style/)
- [Radio del borde](/es/utilities/border/border-radius/)
- [Bordes](/es/guide/size-and-type/borders-and-radii/#bordes)
