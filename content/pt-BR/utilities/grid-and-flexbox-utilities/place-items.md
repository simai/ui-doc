---
title: "Alinhamento dos itens nos dois eixos"
description: "Alinhar os itens da grade horizontal e verticalmente dentro das suas células com uma classe."
---

# Alinhamento dos itens nos dois eixos

As classes `items-*` configuram o `place-items`, atribuindo um único valor ao `align-items` e ao `justify-items` para alinhar cada item dentro da sua célula de grade. Use o `items-center` para o conteúdo da célula central.

## Exemplo

### Valores

Esta grade de altura fixa tem três colunas. A etiqueta acima de cada exemplo mostra a classe do contêiner.

:::example {id="utilities/grid-and-flexbox-utilities/place-items" label="items-start, items-center, items-end, items-stretch"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `items-start` | `align-items: start; justify-items: start; place-items: start` | — |
| `items-end` | `align-items: end; justify-items: end; place-items: end` | — |
| `items-center` | `align-items: center; justify-items: center; place-items: center` | — |
| `items-stretch` | `align-items: stretch; justify-items: stretch; place-items: stretch` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:items-start`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- `items-start`, `items-center` e `items-end` colocam os itens no início, no centro ou no fim das suas células ao longo dos dois eixos e preservam os seus tamanhos.
- O `items-stretch` estira os itens para preencher as suas células. Esta é a grade padrão.

### Centro de ícones em células

```html
<div class="grid grid-col-4 auto-rows-fr items-center gap-1">
  <img src="1.svg" alt="Primeiro">
  <img src="2.svg" alt="Segundo">
  <img src="3.svg" alt="Terceiro">
  <img src="4.svg" alt="Quarto">
</div>
```

Use as classes [`items-cross-*`](/pt-br/utilities/grid-and-flexbox-utilities/align-items/) e [`items-main-*`](/pt-br/utilities/grid-and-flexbox-utilities/justify-items/) para o alinhamento de um único eixo.

## Limitações

- Num contêiner flex, apenas a parte do eixo cruzado entra em vigor. O `flex items-center` alinha itens ao longo do eixo cruzado como o `items-cross-center`. Use as classes [`justify-*`](/pt-br/utilities/grid-and-flexbox-utilities/justify-content/) para posicionar itens ao longo do eixo principal.

## Veja também

- [Alinhamento dos itens no eixo transversal](/pt-br/utilities/grid-and-flexbox-utilities/align-items/)
- [Alinhamento dos itens da grade no eixo em linha](/pt-br/utilities/grid-and-flexbox-utilities/justify-items/)
- [Alinhamento de um item nos dois eixos](/pt-br/utilities/grid-and-flexbox-utilities/place-self/)
