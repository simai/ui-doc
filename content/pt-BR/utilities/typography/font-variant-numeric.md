---
title: "Variantes numéricas"
description: "Ative recursos numéricos da fonte, como numerais tabulares, frações e zero cortado."
---

# Variantes numéricas

As classes `num-*` habilitam as funcionalidades OpenType para números. Use o `num-tabular` nas tabelas e contadores para alinhar os dígitos por valor de lugar. Outras variantes são úteis para frações, ordinais e código.

## Exemplo

### Variantes

A etiqueta acima de cada exemplo mostra a sua classe. O exemplo muda apenas se a fonte suportar esse recurso.

:::example {id="utilities/typography/font-variant-numeric" label="Variantes numéricas"}
:::

### Figuras proporcionais e tabulares

Com o `num-tabular`, todos os dígitos têm a mesma largura e linha em colunas.

:::example {id="utilities/typography/font-variant-numeric-tabular" label="num-proportional e num-tabular"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `num-ordinal` | `font-feature-settings: var(--sf-text-num-ordinal); font-variant-numeric: var(--sf-text-num-ordinal)` | — |
| `num-slashed-zero` | `font-feature-settings: var(--sf-text-num-slashed-zero); font-variant-numeric: var(--sf-text-num-slashed-zero)` | — |
| `num-lining` | `font-feature-settings: var(--sf-text-num-lining); font-variant-numeric: var(--sf-text-num-lining)` | — |
| `num-oldstyle` | `font-feature-settings: var(--sf-text-num-oldstyle); font-variant-numeric: var(--sf-text-num-oldstyle)` | — |
| `num-proportional` | `font-feature-settings: var(--sf-text-num-proportional); font-variant-numeric: var(--sf-text-num-proportional)` | — |
| `num-tabular` | `font-feature-settings: var(--sf-text-num-tabular); font-variant-numeric: var(--sf-text-num-tabular)` | — |
| `num-diagonal` | `font-feature-settings: var(--sf-text-num-diagonal); font-variant-numeric: var(--sf-text-num-diagonal)` | — |
| `num-stacked-fractions` | `font-feature-settings: var(--sf-text-num-stacked-fractions); font-variant-numeric: var(--sf-text-num-stacked-fractions)` | — |
| `num-normal` | `font-feature-settings: var(--sf-text-num-normal); font-variant-numeric: var(--sf-text-num-normal)` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

| Classe | Efeito |
|:---|:---|
| `num-tabular` | dígitos de igual largura para tabelas, preços e temporizadores |
| `num-proportional` | dígitos de largura variável para o texto corporal |
| `num-lining` | figuras tão altas como letras maiúsculas |
| `num-oldstyle` | Figuras de altura minúscula com ascendentes e descentes |
| `num-slashed-zero` | um zero cortado, distinto da letra O |
| `num-ordinal` | Sufixos ordinais sobrescritos (1o) |
| `num-diagonal` | frações com uma barra diagonal |
| `num-stacked-fractions` | frações com uma barra horizontal |
| `num-normal` | desativa variantes numéricas |

```html
<td class="text-end num-tabular">1,204.50</td>
```

## Limitações

- Cada classe define toda a propriedade `font-variant-numeric`, assim a última na cascata ganha. Para combinar recursos como figuras de tabulação e um zero cortado, definir uma classe personalizada:

  ```css
  .num-code {
    font-variant-numeric: tabular-nums slashed-zero;
  }
  ```

- A fonte deve suportar a funcionalidade. Caso contrário, ela mostra dígitos comuns.
- Esta família não tem largura de tela ou prefixos de estado.

## Veja também

- [Família de fontes](/pt-br/utilities/typography/font-family/)
- [Alinhamento do texto](/pt-br/utilities/typography/text-align/)
