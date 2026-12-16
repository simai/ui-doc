---
title: "Largura do traçado"
description: "Definir a largura do traço SVG em uma escala de 0 a 10px."
---

# Largura do traçado

`stroke-0` até `stroke-10` configura `stroke-width` nas formas SVG. Use-as para ícones de linha, diagramas e gráficos.

## Exemplo

### Escala

Cada número de passo dá a largura em pixels quando `1rem = 16px`. No exemplo, um pixel de desenho é igual a um pixel de tela.

:::example {id="utilities/svg/svg-stroke-width" label="Escala de largura do curso"}
:::

### Largura da porta de visualização

Um prefixo da janela aplica-se à largura especificada e acima. Redimensione a viewport: o traço fica mais espesso em `md` e novamente em `xl`.

:::example {id="utilities/svg/svg-stroke-width-responsive" label="Largura do traço responsivo"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `stroke-1` | `stroke-width: var(--sf-line--border)` | — |
| `stroke-2` | `stroke-width: var(--sf-line--indicator)` | — |
| `stroke-3` | `stroke-width: var(--sf-a3)` | — |
| `stroke-4` | `stroke-width: var(--sf-a4)` | — |
| `stroke-5` | `stroke-width: var(--sf-a5)` | — |
| `stroke-6` | `stroke-width: var(--sf-a6)` | — |
| `stroke-7` | `stroke-width: var(--sf-a7)` | — |
| `stroke-8` | `stroke-width: var(--sf-a8)` | — |
| `stroke-9` | `stroke-width: var(--sf-a9)` | — |
| `stroke-10` | `stroke-width: var(--sf-b0)` | — |
| `stroke-0` | `stroke-width: var(--sf-0)` | — |

[Condições](/pt-br/guide/utilities/conditions/): a largura da janela — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados — nenhum. Exemplo: `sm:stroke-1`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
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

## Como usar

### Escala

| Classe | Toque | Largura |
| :--- | :--- | ---: |
| `stroke-0` | `--sf-0` | 0 |
| `stroke-1` … `stroke-9` | `--sf-a1` … `--sf-a9` | 1px ... 9px |
| `stroke-10` | `--sf-b0` | 10px |

### Escala de desenho

A largura do curso usa unidades CSS, mas renderiza no sistema de coordenadas SVG. Se o `viewBox` for metade do tamanho do elemento, o curso aparece duas vezes mais espesso. Um ícone de 48px com `viewBox="0 0 24 24"` e `stroke-2` renderiza uma linha de 4px.

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

## Limitações

- Esta família não tem prefixos de estado.

## Veja também

- [Cor do traçado](/pt-br/utilities/svg/svg-stroke-color/)
- [Extremidades do traçado](/pt-br/utilities/svg/svg-stroke-line-cap/)
- [Junções do traçado](/pt-br/utilities/svg/svg-stroke-line-join/)
