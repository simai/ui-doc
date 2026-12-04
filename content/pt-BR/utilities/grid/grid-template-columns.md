---
title: "Modelo de colunas da grade"
description: "Divida um container de grade em um número especificado de colunas de igual largura."
---

# Modelo de colunas da grade

As classes `grid-col-*` definem o `grid-template-columns`, definindo o número de colunas em um contêiner de grade. As colunas têm larguras iguais, e os itens as preenchem da esquerda para a direita. Use estas classes com o [`grid`](/pt-br/utilities/layout/display/) para grades de cartas, formulários e layouts de páginas.

## Exemplo

### Número de colunas

A etiqueta acima de cada exemplo mostra a classe do contêiner.

:::example {id="utilities/grid/grid-template-columns" label="grid-col-2, grid-col-3, grid-col-4, grid-col-6"}
:::

### Largura da porta de visualização

Um prefixo de largura aplica a classe nessa largura da janela e acima. Redimensione o visor. A grade tem uma coluna em telas estreitas, duas desde `sm` para cima e quatro desde `lg` para cima.

:::example {id="utilities/grid/grid-template-columns-responsive" label="grid-col-1 sm:grid-col-2 lg:grid-col-4"}
:::

### Grilha nidada

O `grid-col-subgrid` herda as colunas da grelha pai, de modo que os itens do bloco ninhado se alinham com as colunas do pai.

:::example {id="utilities/grid/grid-template-columns-subgrid" label="grid-col-subgrid"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `grid-col-1` | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `grid-col-{value}` | `grid-template-columns: repeat({value}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `grid-col-none` | `grid-template-columns: none` | — |
| `grid-col-subgrid` | `grid-template-columns: subgrid` | — |
| `grid-col-fit` | `grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--sf-f2)), 1fr))` | — |
| `grid-col-fit-{value}` | `grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--sf-{value})), 1fr))` | `f0`, `f2`, `f6`, `g0`, `g2`, `g6` |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:grid-col-1`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os seguintes tokens do tema. Mudar um símbolo afeta cada classe, componente e configuração de tema que o usa. Defina o símbolo no seu tema do projeto. Veja o [Todos os tokens](/pt-br/guide/colour/all-tokens/) para a lista completa.

| Variável | Valor padrão |
| :--- | :--- |
| `--sf-f2` | `12rem` |
| `--sf-f0` | `10rem` |
| `--sf-f6` | `16rem` |
| `--sf-g0` | `20rem` |
| `--sf-g2` | `24rem` |
| `--sf-g6` | `32rem` |

## Como usar

### Como escolher uma classe

- `grid-col-1` até `grid-col-12` criar colunas de igual largura. Use as classes [`col-span-*`](/pt-br/utilities/grid/grid-column/) em um item para abranger várias colunas.
- O `grid-col-none` remove o modelo. A grade cria colunas automaticamente, e as classes [`auto-cols-*`](/pt-br/utilities/grid/grid-auto-columns/) definem a sua largura.
- Use o `grid-col-subgrid` em um bloco que abrange várias colunas na sua grade pai.

### Grade de cartas

```html
<div class="grid grid-col-1 sm:grid-col-2 lg:grid-col-3 gap-2">
  <article>Cartão</article>
  <article>Cartão</article>
  <article>Cartão</article>
</div>
```

### Doze colunas

```html
<div class="grid grid-col-12 gap-2">
  <aside class="col-span-12 md:col-span-3">Painel</aside>
  <main class="col-span-12 md:col-span-9">Conteúdo</main>
</div>
```

## Limitações

- As colunas usam `minmax(0, 1fr)`. Uma palavra longa ou uma imagem larga pode sobrecarregar uma coluna sem ampliá-la.
- Todas as colunas do modelo têm a mesma largura. Estas classes não definem as larguras individuais das colunas.
- Ordem de coluna segue a direção de escrita. Com `dir="rtl"`, a primeira coluna está à direita.

## Veja também

- [Extensão em colunas da grade](/pt-br/utilities/grid/grid-column/)
- [Modelo de linhas da grade](/pt-br/utilities/grid/grid-template-rows/)
- [Espaçamento entre itens](/pt-br/utilities/grid-and-flexbox-utilities/gap/)
- [Modo de exibição](/pt-br/utilities/layout/display/)
