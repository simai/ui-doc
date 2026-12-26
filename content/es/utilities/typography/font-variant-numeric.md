---
title: "Variantes numéricas"
description: "Activa variantes numéricas de la fuente, como cifras tabulares, fracciones y cero barrado."
---

# Variantes numéricas

Las clases `num-*` activan las funciones numéricas OpenType de la fuente. Usa `num-tabular` para alinear las cifras por posición en tablas y contadores. Las demás variantes sirven para fracciones, ordinales y código.

## Ejemplo

### Variantes tipográficas

La etiqueta sobre cada ejemplo indica su clase. El aspecto solo cambia si la fuente admite la variante.

:::example {id="utilities/typography/font-variant-numeric" label="Variantes numéricas"}
:::

### Cifras proporcionales y tabulares

Con `num-tabular`, todas las cifras tienen el mismo ancho, de modo que sus posiciones coinciden en una columna.

:::example {id="utilities/typography/font-variant-numeric-tabular" label="num-proportional y num-tabular"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `num-ordinal` | `font-feature-settings: var(--sf-text-num-ordinal); font-variant-numeric: var(--sf-text-num-ordinal)` | — |
| `num-slashed-zero` | `font-feature-settings: var(--sf-text-num-slashed-zero); font-variant-numeric: var(--sf-text-num-slashed-zero)` | — |
| `num-lining` | `font-feature-settings: var(--sf-text-num-lining); font-variant-numeric: var(--sf-text-num-lining)` | — |
| `num-oldstyle` | `font-feature-settings: var(--sf-text-num-oldstyle); font-variant-numeric: var(--sf-text-num-oldstyle)` | — |
| `num-proportional` | `font-feature-settings: var(--sf-text-num-proportional); font-variant-numeric: var(--sf-text-num-proportional)` | — |
| `num-tabular` | `font-feature-settings: var(--sf-text-num-tabular); font-variant-numeric: var(--sf-text-num-tabular)` | — |
| `num-diagonal` | `font-feature-settings: var(--sf-text-num-diagonal); font-variant-numeric: var(--sf-text-num-diagonal)` | — |
| `num-stacked-fractions` | `font-feature-settings: var(--sf-text-num-stacked-fractions); font-variant-numeric: var(--sf-text-num-stacked-fractions)` | — |
| `num-normal` | `font-feature-settings: var(--sf-text-num-normal); font-variant-numeric: var(--sf-text-num-normal)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

| Clase | Qué activa |
| :--- | :--- |
| `num-tabular` | cifras del mismo ancho para tablas, precios y temporizadores |
| `num-proportional` | cifras de ancho proporcional para texto |
| `num-lining` | cifras con la altura de las mayúsculas |
| `num-oldstyle` | cifras de la altura de las minúsculas, con ascendentes y descendentes |
| `num-slashed-zero` | cero barrado para distinguirlo de la letra O |
| `num-ordinal` | terminaciones ordinales en superíndice (1st) |
| `num-diagonal` | fracciones con barra diagonal |
| `num-stacked-fractions` | fracciones con barra horizontal |
| `num-normal` | desactiva las variantes tipográficas especiales |

```html
<td class="text-end num-tabular">1 204,50</td>
```

## Limitaciones

- Cada clase define `font-variant-numeric` por completo. Si usas varias, prevalece la última en la cascada. Para combinar variantes, por ejemplo cifras tabulares con cero barrado, declara tu propia clase:

  ```css
  .num-code {
    font-variant-numeric: tabular-nums slashed-zero;
  }
  ```

- La variante debe estar incluida en la fuente. Si falta, la fuente muestra las cifras normales.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Familia tipográfica](/es/utilities/typography/font-family/)
- [Alineación del texto](/es/utilities/typography/text-align/)
