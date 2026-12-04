---
title: "Posicionamento automático na grade"
description: "Coloque os itens da grade automaticamente em linhas ou colunas, com preenchimento opcional de lacunas."
---

# Posicionamento automático na grade

As classes `grid-flow-*` definem o `grid-auto-flow`, que determina a direção na qual a grade coloca itens sem posições explícitas e se preenche lacunas. Use-os para organizar itens em colunas ou embalagens de cartas de diferentes larguras juntas.

## Exemplo

### Linhas e colunas

Com o `grid-flow-row`, os itens preenchem uma linha antes de passar para a seguinte. Com o `grid-flow-col`, os itens preenchem uma coluna de cima para baixo, como mostrado aqui em uma grade de duas linhas.

:::example {id="utilities/grid/grid-auto-flow" label="grid-flow-row e grid-flow-col"}
:::

### Preencher as lacunas

Os itens 2 e 3 abrangem várias colunas. Sem colocação densa, deixam células vazias. Com o `grid-flow-row-dense`, os itens posteriores preenchem as lacunas, alterando a ordem visual.

:::example {id="utilities/grid/grid-auto-flow-dense" label="grid-flow-row e grid-flow-row-dense"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `grid-flow-row` | `grid-auto-flow: row` | — |
| `grid-flow-col` | `grid-auto-flow: column` | — |
| `grid-flow-row-dense` | `grid-auto-flow: row dense` | — |
| `grid-flow-col-dense` | `grid-auto-flow: column dense` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:grid-flow-row`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- O `grid-flow-row` coloca os itens em linhas. Este é o contêiner da grade padrão. Use a classe para restaurá-lo em uma largura da janela diferente.
- O `grid-flow-col` coloca itens em colunas. Defina o número de linhas com o [`grid-row-*`](/pt-br/utilities/grid/grid-template-rows/) ou todos os itens aparecerão em uma linha.
- `grid-flow-row-dense` e `grid-flow-col-dense` funcionam da mesma forma, mas os itens posteriores preenchem as lacunas deixadas por itens mais amplos.

### Galeria densa

```html
<div class="grid grid-col-4 grid-flow-row-dense gap-2">
  <figure class="col-span-2">Foto panorâmica</figure>
  <figure class="col-span-3">Panorama</figure>
  <figure>Foto</figure>
  <figure>Foto</figure>
</div>
```

## Limitações

- Com a colocação densa, a ordem visual pode diferir da ordem de marcação que os leitores de teclado seguem. Evite a colocação densa onde a ordem é importante, tais como listas de links, formulários e passos.

## Veja também

- [Modelo de colunas da grade](/pt-br/utilities/grid/grid-template-columns/)
- [Modelo de linhas da grade](/pt-br/utilities/grid/grid-template-rows/)
- [Largura de colunas implícitas da grade](/pt-br/utilities/grid/grid-auto-columns/)
