---
title: "Largura de colunas implícitas da grade"
description: "Defina a largura das colunas que a grade cria fora do seu modelo."
---

# Largura de colunas implícitas da grade

As classes `auto-cols-*` definem o `grid-auto-columns`, a largura das colunas que a grelha cria fora do seu modelo. Use-as com o `grid-flow-col` quando o número de itens determinar o número de colunas, como em uma barra de ferramentas, uma lista de abas ou uma linha de cartas.

## Exemplo

### Largura da coluna

Esta grade usa o `grid-flow-col` sem um modelo de coluna, para que cada item obtenha a sua própria coluna. O rótulo acima de cada exemplo mostra a classe do contêiner.

:::example {id="utilities/grid/grid-auto-columns" label="auto-cols, auto-cols-min, auto-cols-max, auto-cols-fr"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `auto-cols` | `grid-auto-columns: auto` | — |
| `auto-cols-min` | `grid-auto-columns: -webkit-min-content; grid-auto-columns: min-content` | — |
| `auto-cols-max` | `grid-auto-columns: -webkit-max-content; grid-auto-columns: max-content` | — |
| `auto-cols-fr` | `grid-auto-columns: minmax(0, 1fr)` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:auto-cols`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- As colunas de tamanho `auto-cols` para o conteúdo e distribuem espaço livre entre elas. Este é o padrão.
- Colunas de tamanhos `auto-cols-min` para a palavra mais longa. O texto quebra, dando as colunas a sua largura mais estreita.
- Colunas de tamanhos `auto-cols-max` para desembrulhar o texto e deixar o excesso de espaço não utilizado.
- O `auto-cols-fr` torna todas as colunas igualmente largas, independentemente de quantas existem.

### Botões de largura igual

```html
<div class="grid grid-flow-col auto-cols-fr gap-1">
  <button type="button">Voltar</button>
  <button type="button">Salvar rascunho</button>
  <button type="button">Avançar</button>
</div>
```

## Limitações

- Estas classes aplicam-se apenas a colunas fora do modelo. Com o `grid-col-*`, elas afetam as colunas que os itens adicionam à direita do modelo.

## Veja também

- [Posicionamento automático na grade](/pt-br/utilities/grid/grid-auto-flow/)
- [Altura de linhas implícitas da grade](/pt-br/utilities/grid/grid-auto-rows/)
- [Modelo de colunas da grade](/pt-br/utilities/grid/grid-template-columns/)
