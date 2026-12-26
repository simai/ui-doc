---
title: "Grosor de la fuente"
description: "Define el grosor del texto en una escala de 100 a 900 o en relación con el elemento padre."
---

# Grosor de la fuente

Estas clases definen el grosor de la fuente. De `weight-1` a `weight-9`, la escala va de 100 a 900. `regular` y `bold` aplican texto normal y negrita. `lighter` y `bolder` aplican un grosor inferior o superior al del elemento padre. Úsalas en títulos, énfasis y etiquetas.

## Ejemplo

### Escala

La etiqueta sobre cada ejemplo indica su clase. El grosor solo cambia si la fuente lo admite.

:::example {id="utilities/typography/font-weight" label="weight-1 … weight-9"}
:::

### Valores con nombre y relativos

`bolder` y `lighter` cambian el grosor con respecto al elemento padre.

:::example {id="utilities/typography/font-weight-relative" label="regular, bold, bolder, lighter"}
:::

### Ancho de pantalla y paso del puntero

Cambia el ancho de la ventana gráfica: a partir de `md`, el primer ejemplo aparece en negrita. Pasa el puntero sobre el segundo ejemplo.

:::example {id="utilities/typography/font-weight-conditions" label="md: y hover:"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `weight-regular` | `font-weight: var(--sf-weight--regular)` | — |
| `weight-medium` | `font-weight: var(--sf-weight--medium)` | — |
| `weight-bold` | `font-weight: var(--sf-weight--bold)` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Estado: `hover:`. Ejemplo: `sm:weight-regular`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-weight--regular` | `400` |
| `--sf-weight--medium` | `500` |
| `--sf-weight--bold` | `700` |

## Uso

| Clase | Grosor |
| :--- | :--- |
| `weight-3` | 300, ligero: cifras grandes y títulos |
| `weight-4`, `regular` | 400, normal: texto corriente |
| `weight-5` | 500, medio: etiquetas y botones |
| `weight-6` | 600, seminegrita: subtítulos |
| `weight-7`, `bold` | 700, negrita: títulos y énfasis |

```html
<h2 class="weight-6">Subtítulo</h2>
<p>Total: <span class="weight-7">124,00 €</span></p>
```

Mantén el mismo grosor para una misma función en toda la interfaz. El grosor y el tamaño del texto establecen juntos la jerarquía visual.

## Limitaciones

- El navegador muestra los grosores disponibles en la fuente. Si falta un nivel intermedio, utiliza el más próximo.
- `hover:` cambia el grosor y, con él, el ancho del texto. Los elementos cercanos pueden desplazarse.

## Véase también

- [Tipografía](/es/guide/size-and-type/typography/)
- [Tamaño del texto](/es/utilities/typography/text-size/)
