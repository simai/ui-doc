---
title: "Tamanho de títulos"
description: "Aplica um tamanho de cabeçalho com espaçamento de linha apertado para qualquer elemento."
---

# Tamanho de títulos

`title-1` até `title-12` usa os mesmos tamanhos de fonte que os passos correspondentes do `text-*`, com alturas de linha mais apertadas para texto multilinhas de grande porte. `title-7` até `title-12` são maiores que `h1` e fornecem tamanhos de exibição para banners e seções de herói. Para um estilo de cabeça completa com tamanho, família, peso e espaçamento, use o `sf-h-1` até `sf-h-6`.

## Exemplo

### Escala

A etiqueta à esquerda mostra a classe.

:::example {id="utilities/typography/title-size" label="title-1 … title-12"}
:::

### Comparado com o tamanho do texto

O tamanho da fonte combina. O `title-5` tem um espaçamento de linha mais apertado.

:::example {id="utilities/typography/title-size-compare" label="text-5 e title-5"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `title-1` | `font-size: var(--sf-text--size-1); line-height: var(--sf-title--height-1)` | — |
| `title-2` | `font-size: var(--sf-text--size-2); line-height: var(--sf-title--height-2)` | — |
| `title-3` | `font-size: var(--sf-text--size-3); line-height: var(--sf-title--height-3)` | — |
| `title-4` | `font-size: var(--sf-text--size-4); line-height: var(--sf-title--height-4)` | — |
| `title-5` | `font-size: var(--sf-text--size-5); line-height: var(--sf-title--height-5)` | — |
| `title-6` | `font-size: var(--sf-text--size-6); line-height: var(--sf-title--height-6)` | — |
| `title-7` | `font-size: var(--sf-text--size-7); line-height: var(--sf-title--height-7)` | — |
| `title-8` | `font-size: var(--sf-text--size-8); line-height: var(--sf-title--height-8)` | — |
| `title-9` | `font-size: var(--sf-text--size-9); line-height: var(--sf-title--height-9)` | — |
| `title-10` | `font-size: var(--sf-text--size-10); line-height: var(--sf-title--height-10)` | — |
| `title-11` | `font-size: var(--sf-text--size-11); line-height: var(--sf-title--height-11)` | — |
| `title-12` | `font-size: var(--sf-text--size-12); line-height: var(--sf-title--height-12)` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-text--size-1` | `var(--sf-b4)` (a partir de `lg`: `var(--sf-b6)`) |
| `--sf-title--height-1` | `var(--sf-b6)` (a partir de `lg`: `var(--sf-b8)`) |
| `--sf-text--size-2` | `var(--sf-b6)` (a partir de `lg`: `var(--sf-c0)`) |
| `--sf-title--height-2` | `var(--sf-b8)` (a partir de `lg`: `var(--sf-c2)`) |
| `--sf-text--size-3` | `var(--sf-b8)` (a partir de `lg`: `var(--sf-c2)`) |
| `--sf-title--height-3` | `var(--sf-c0)` (a partir de `lg`: `var(--sf-c4)`) |
| `--sf-text--size-4` | `var(--sf-c0)` (a partir de `lg`: `var(--sf-c4)`) |
| `--sf-title--height-4` | `var(--sf-c2)` (a partir de `lg`: `var(--sf-c6)`) |
| `--sf-text--size-5` | `var(--sf-c1)` (a partir de `lg`: `var(--sf-c6)`) |
| `--sf-title--height-5` | `var(--sf-c3)` (a partir de `lg`: `var(--sf-c8)`) |
| `--sf-text--size-6` | `var(--sf-c2)` (a partir de `lg`: `var(--sf-c8)`) |
| `--sf-title--height-6` | `var(--sf-c4)` (a partir de `lg`: `var(--sf-d0)`) |
| `--sf-text--size-7` | `var(--sf-c4)` (a partir de `lg`: `var(--sf-d0)`) |
| `--sf-title--height-7` | `var(--sf-c6)` (a partir de `lg`: `var(--sf-d2)`) |
| `--sf-text--size-8` | `var(--sf-c6)` (a partir de `lg`: `var(--sf-d2)`) |
| `--sf-title--height-8` | `var(--sf-c8)` (a partir de `lg`: `var(--sf-d4)`) |
| `--sf-text--size-9` | `var(--sf-c8)` (a partir de `lg`: `var(--sf-d4)`) |
| `--sf-title--height-9` | `var(--sf-d0)` (a partir de `lg`: `var(--sf-d6)`) |
| `--sf-text--size-10` | `var(--sf-d0)` (a partir de `lg`: `var(--sf-d6)`) |
| `--sf-title--height-10` | `var(--sf-d2)` (a partir de `lg`: `var(--sf-d9)`) |
| `--sf-text--size-11` | `var(--sf-d1)` (a partir de `lg`: `var(--sf-d8)`) |
| `--sf-title--height-11` | `var(--sf-d3)` (a partir de `lg`: `var(--sf-e0)`) |
| `--sf-text--size-12` | `var(--sf-d2)` (a partir de `lg`: `var(--sf-e0)`) |
| `--sf-title--height-12` | `var(--sf-d4)` (a partir de `lg`: `var(--sf-e2)`) |

## Como usar

As cabeçalhas têm tamanhos padrão. `h1` corresponde a `title-6`, `h2` corresponde a `title-5`, `h3` corresponde a `title-3`, `h4` corresponde a `title-2`, e `h5` e `h6` corresponde a `title-1` ([Escala de cabeçalho](/pt-br/guide/size-and-type/typography/#escala-de-títulos)). Escolha o nível de cabeça para a estrutura do documento. Use o `sf-h-1` até `sf-h-6` para lhe dar a aparência de outro nível. O `title-*` muda apenas o tamanho da fonte e a altura da linha, como nesta cabeçalha do banner:

```html
<h2 class="title-8 weight-bold">Título de seção da página de apresentação</h2>
<p class="sf-h-3">Legenda com aparência de título de terceiro nível</p>
```

Os símbolos `--sf-heading-{N}--size` e `--sf-heading-{N}--height` definem o tamanho da fonte e a altura da linha para `h1` até `h6`. Sobrepasse estes símbolos no tema para alterar as rubricas do projeto. As classes base `sf-h-1` até `sf-h-6` aplicam o estilo completo de cada nível, incluindo tamanho, família, peso e espaçamento.

## Limitações

- As classes mudam apenas de aparência. Use o `h1` até o `h6` para identificar os títulos para os leitores de tela.
- Esta família não tem largura de tela ou prefixos de estado.

## Veja também

- [Tamanho do texto](/pt-br/utilities/typography/text-size/)
- [Altura da linha](/pt-br/utilities/typography/line-height/)
- [Tipografia](/pt-br/guide/size-and-type/typography/)
