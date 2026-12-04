---
title: "Alinhamento dos itens da grade no eixo em linha"
description: "Alinhar todos os itens da grade horizontalmente dentro das suas células."
---

# Alinhamento dos itens da grade no eixo em linha

As classes `items-main-*` definem o `justify-items`, que posiciona cada item da grade no início, no centro ou no fim da sua célula horizontalmente, ou estica-o para preencher a largura. Use-os quando os itens forem mais estreitos do que as suas colunas e devem manter as suas larguras.

## Exemplo

### Valores

A grade tem três colunas. Cada item é tão largo quanto o seu texto. O rótulo acima de cada exemplo mostra a classe do contêiner.

:::example {id="utilities/grid-and-flexbox-utilities/justify-items" label="items-main-start, center, end, stretch"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `items-main-start` | `justify-items: start` | — |
| `items-main-end` | `justify-items: end` | — |
| `items-main-center` | `justify-items: center` | — |
| `items-main-stretch` | `justify-items: stretch` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:items-main-start`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- O `items-main-stretch` estira os itens para preencher a largura da célula. Este é o padrão. Use a classe para restaurá-lo em uma largura da janela diferente.
- `items-main-start`, `items-main-center` e `items-main-end` colocam os itens no início, no centro ou no fim das suas células e preservam as suas larguras.

### Botões de centramento em colunas

```html
<div class="grid grid-col-3 items-main-center gap-2">
  <button type="button">Um</button>
  <button type="button">Dois</button>
  <button type="button">Três</button>
</div>
```

Use as classes [`self-main-*`](/pt-br/utilities/grid-and-flexbox-utilities/justify-self/) para alinhar um item, ou [`items-*`](/pt-br/utilities/grid-and-flexbox-utilities/place-items/) para alinhar em ambos os eixos de uma vez.

## Limitações

- Estas classes aplicam-se apenas às grades. Os contêineres flex ignoram o `justify-items`. Use as classes [`justify-*`](/pt-br/utilities/grid-and-flexbox-utilities/justify-content/) para posicionar os itens flex ao longo do eixo principal.
- O início de uma célula segue a direção de escrita. Com o `dir="rtl"`, o `items-main-start` alinha os itens na borda direita.

## Veja também

- [Alinhamento de um item da grade no eixo em linha](/pt-br/utilities/grid-and-flexbox-utilities/justify-self/)
- [Alinhamento dos itens no eixo transversal](/pt-br/utilities/grid-and-flexbox-utilities/align-items/)
- [Alinhamento dos itens nos dois eixos](/pt-br/utilities/grid-and-flexbox-utilities/place-items/)
