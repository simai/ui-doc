---
title: "Layout da tabela"
description: "Escolha se o navegador calcula a largura da coluna de todas as células ou da primeira linha."
---

# Layout da tabela

`table-auto` e `table-fixed` definem o `table-layout`, que controla como o navegador divide a largura da tabela entre colunas. Use o `table-fixed` para larguras previsíveis de colunas independentemente dos dados.

## Exemplo

Estas tabelas diferem apenas na sua classe de layout. Com o `table-auto`, a coluna com texto longo ocupa quase toda a largura. Com o `table-fixed`, as colunas compartilham a largura igualmente e o texto quebra.

:::example {id="utilities/tables/table-layout" label="table-auto e table-fixed"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `table-auto` | `table-layout: auto` | — |
| `table-fixed` | `table-layout: fixed` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

| Classe | Largura da coluna |
| :--- | :--- |
| `table-auto` | Baseado em todos os conteúdos das células. Este é o padrão. |
| `table-fixed` | Baseado em larguras de primeira linha ou `col`. O espaço restante é compartilhado igualmente. |

Com o `table-fixed`, definir uma largura de colunas na sua célula de primeira linha:

```html
<table class="table table-fixed">
  <thead>
    <tr><th class="w-e0">Código</th><th>Descrição</th><th class="w-f0">Status</th></tr>
  </thead>
  …
</table>
```

O `table-fixed` acelera a renderização para tabelas grandes porque o navegador pode determinar a largura da coluna antes de ler cada linha.

## Limitações

- O `table-fixed` requer uma largura de tabela explícita. A classe `table` define o `width: 100%`.
- Uma palavra ininterrupta pode transbordar uma célula estreita `table-fixed`. Habilite a quebra de linha de palavras nessa célula.
- Não há prefixos de ponto de quebra ou estado.

## Veja também

- [Estilos padrão da tabela](/pt-br/utilities/tables/tables-default-parameters/)
- [Bordas e espaçamento da tabela](/pt-br/utilities/tables/table-border-spacing/)
