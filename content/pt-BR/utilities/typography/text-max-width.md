---
title: "Comprimento da linha"
description: "Defina um comprimento de linha confortável para leitura usando uma largura medida em caracteres."
---

# Comprimento da linha

As classes `measure-*` limitam a largura de um bloco para 52, 80 ou 96 unidades de caracteres na escala de largura. Use-as para parágrafos, descrições e formulários do artigo para evitar que as linhas se estendam através de telas largas.

## Exemplo

### Valores

O fundo mostra a largura do bloco.

:::example {id="utilities/typography/text-max-width" label="measure-narrow, measure, measure-wide"}
:::

### Largura da tela

Redimensione a janela. Em `lg` e mais larga, as linhas crescem mais.

:::example {id="utilities/typography/text-max-width-responsive" label="measure-narrow lg:measure-wide"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `measure` | `max-width: var(--sf-measure-80)` | — |
| `measure-wide` | `max-width: var(--sf-measure-96)` | — |
| `measure-narrow` | `max-width: var(--sf-measure-52)` | — |
| `measure-20` | `max-width: var(--sf-measure-20)` | — |
| `measure-28` | `max-width: var(--sf-measure-28)` | — |
| `measure-36` | `max-width: var(--sf-measure-36)` | — |
| `measure-44` | `max-width: var(--sf-measure-44)` | — |
| `measure-52` | `max-width: var(--sf-measure-52)` | — |
| `measure-64` | `max-width: var(--sf-measure-64)` | — |
| `measure-80` | `max-width: var(--sf-measure-80)` | — |
| `measure-96` | `max-width: var(--sf-measure-96)` | — |

[Condições](/pt-br/guide/utilities/conditions/). Os prefixos de largura de tela são `sm:`, `md:`, `lg:`, `xl:`, e `xxl:`. Os prefixos de estado não estão disponíveis. Exemplo: `sm:measure`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |

## Como usar

As larguras vêm da escala `--sf-measure-*`. Cada unidade de caracteres é metade do tamanho do texto base (`--sf-measure--char`), e cada passo abrange um número definido de unidades. As escalas limites com tamanho de texto, densidade e tamanho da fonte do navegador para manter a contagem de caracteres consistente.

| Classe | Largura | Com um tamanho de texto de 16 | Usar o caso |
|:---|:---|:---|:---|
| `measure-narrow` | `--sf-measure-52` | 416 px | Colunas estreitas, legendas e texto ao lado de uma imagem |
| `measure` | `--sf-measure-80` | 640 px | texto corporal |
| `measure-wide` | `--sf-measure-96` | 768 px | texto de referência e tabelas incorporadas no texto corporal |

Para os outros passos (20, 28, 36, 44 e 64 unidades de caracteres), defina a largura do bloco com o [`w-measure-*`, `max-w-measure-*` ou `min-w-measure-*`](/pt-br/utilities/sizes/width/).

```html
<article class="measure">
  <p>Parágrafo do artigo…</p>
</article>
```

## Limitações

- A classe define apenas `max-width`. Para centrar o bloco, adicione margens `m-inline-auto` ou use a disposição pai.
- A contagem de caracteres real pode diferir em texto com letras largas ou em uma fonte monoespacial.

## Veja também

- [Tamanho do texto](/pt-br/utilities/typography/text-size/)
- [Largura máxima](/pt-br/utilities/sizes/max-width/)
