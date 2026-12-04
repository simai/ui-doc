---
title: "Cartão"
description: "Agrupe blocos de conteúdo em uma superfície com fundo próprio, borda fina e cantos arredondados."
profile: reference
---

# Cartão

:badge[sf-card]{variant=outline scheme=on-surface size=1/2} :badge[1.10.0]{variant=outline scheme=on-surface size=1/2}

O cartão reúne título, parágrafos, listas e ações em uma superfície própria, com borda fina e cantos arredondados. Use-o para distinguir um produto de catálogo, um plano de preços ou um item de feed do restante da página. O componente dispensa JavaScript.

## Exemplo

:::example {id="components/card/overview" label="Cartão com título"}
:::

## Marcação

O exemplo acima mostra a marcação mínima: `<div class="sf-card">` contendo os blocos de conteúdo.

- Os blocos formam uma coluna. O token de espaçamento do texto de conteúdo (`--sf-content--space-text`) define a distância entre eles.
- O cartão redefine as margens dos elementos filhos para que títulos e parágrafos não acrescentem o espaçamento habitual da página.
- Umo cartão não tem semântica própria. Se o seu conteúdo for um artigo ou link, coloque esse elemento dentro do cartão.

O bloco de conteúdo `content.card` usa este componente (`props.variant` pode ser `default` ou `plain`). Um bloco `content.grid` organiza os cartões em colunas. Consulte [Blocos de conteúdo](/pt-br/guide/layouts/content-and-data/content-types/).

## Variantes

### Sem borda

`sf-card--plain` • [Referência](#classes)

Use `sf-card--plain` para manter o conteúdo em coluna sem fundo, borda nem espaçamento interno. Isso permite criar grades de cartões sem moldura.

:::example {id="components/card/plain" label="Cartões com e sem borda"}
:::

### Composição

Use blocos comuns de conteúdo dentro do cartão, como título, parágrafos, lista e botão. Eles formam uma coluna com o espaçamento padrão do texto. O cartão dispensa partes específicas. Use `sf-button--full-width` para um botão de largura total.

:::example {id="components/card/composition" label="Cartão de plano de preços"}
:::

### Grade de cartões

A grade exibe uma coluna de cartões no celular e duas ou três em telas mais largas. Marque a coleção como uma lista `ul`. Coloque o link no título para que o leitor de tela anuncie apenas o nome do cartão.

:::example {id="components/card/grid" label="Lista com três cartões de artigos"}
:::

## Acessibilidade

No modo de cores forçadas, a borda usa o `CanvasText`.
## Classes

| Item | Classes |
|:---|:---|
| Bloco | `sf-card` |
| Partes | `sf-card-header` |
| Modificadores | `sf-card--plain` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos do componente. Assim como as mudanças em atributos, renomeações e remoções exigem aviso prévio no histórico de alterações. O Framework permite defini-las no componente (`.sf-card`) ou em um ancestral. Elas controlam a aparência em repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Descrição | Padrão |
|:---|:---|:---|
| `--sf-card-background-color` | Preencher o cartão. | `var(--sf-surface-card)` |
| `--sf-card-color` | Cor do texto do cartão. | `var(--sf-on-surface)` |
| `--sf-card-border-color` | Cor da borda do cartão. | `var(--sf-outline-variant)` |
| `--sf-card-border-width` | Largura da borda do cartão. | `var(--sf-px)` |
| `--sf-card-radius` | Raio de canto do cartão. | `var(--sf-radius--surface)` |
| `--sf-card-padding-block` | Padding acima e abaixo do conteúdo. | `var(--sf-space-2)` |
| `--sf-card-padding-inline` | Padding para a esquerda e direita do conteúdo. | `min(var(--sf-space-2), 8%)` |
| `--sf-card-gap` | Lacuna entre os blocos de conteúdo. | `var(--sf-content--space-text)` |
| `--sf-card-title-size` | Tamanho da fonte do título do cartão. | `var(--sf-heading-6--size)` |
| `--sf-card-title-weight` | Peso da fonte do título do cartão. | `var(--sf-text--font-weight-6)` |

```css
.sf-card {
  --sf-card-radius: 0;
}
```

### Variáveis internas

As demais variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-card`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Controles |
|:---|:---|:---|
| `--sf-card--radius` | `var(--sf-card-radius, var(--sf-radius--surface))` | `border-radius`, `border-start-start-radius`, `border-start-end-radius` |

## Veja também

- Receitas: [Cartão de registro](/pt-br/recipes/edit/record-card/), [Painel de telha](/pt-br/recipes/notify/dashboard/), [Formulário de configurações](/pt-br/recipes/edit/settings-form/)
