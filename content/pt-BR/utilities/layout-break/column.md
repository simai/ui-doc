---
title: "Colunas"
description: "Flui o conteúdo de um bloco para um número especificado de colunas, como o texto do jornal."
---

# Colunas

As classes `layout-col-*` definem o `column-count`, deixando o conteúdo fluir de uma coluna para o texto do jornal seguinte. Use-as para texto longo, listas e cartas de diferentes alturas. Use o [grade](/pt-br/utilities/grid/grid-template-columns/) para as células dispostas em linhas.

## Exemplo

### Contagem de colunas

Seis itens idênticos estão dispostos em duas, três ou quatro colunas. O navegador equilibra as alturas das colunas.

:::example {id="utilities/layout-break/column" label="layout-col-2, layout-col-3, layout-col-4"}
:::

### Largura da porta de visualização

Um prefixo de ponto de quebra aplica a classe a partir dessa largura da janela para cima. Redimensione o visor. O texto usa uma coluna em telas estreitas, duas de `md` para cima e três de `xl` para cima.

:::example {id="utilities/layout-break/column-responsive" label="Contagem de colunas por largura da janela"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `layout-col-1` | `column-count: 1` | — |
| `layout-col-2` | `column-count: 2` | — |
| `layout-col-3` | `column-count: 3` | — |
| `layout-col-4` | `column-count: 4` | — |
| `layout-col-5` | `column-count: 5` | — |
| `layout-col-6` | `column-count: 6` | — |
| `layout-col-7` | `column-count: 7` | — |
| `layout-col-8` | `column-count: 8` | — |
| `layout-col-9` | `column-count: 9` | — |
| `layout-col-10` | `column-count: 10` | — |
| `layout-col-11` | `column-count: 11` | — |
| `layout-col-12` | `column-count: 12` | — |

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

[Condições](/pt-br/guide/utilities/conditions/): a largura da janela — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados — nenhum. Exemplo: `sm:layout-col-1`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Colunas e lacunas

Defina o espaçamento de colunas com [`col-gap-*`](/pt-br/utilities/layout-break/column-gap/). O controle rompe com [`break-before-*`](/pt-br/utilities/layout-break/break-before/), [`break-after-*`](/pt-br/utilities/layout-break/break-after/) e [`break-inside-*`](/pt-br/utilities/layout-break/break-inside/).

```html
<div class="layout-col-1 md:layout-col-2 col-gap-4">
  <article class="break-inside-avoid">Cartão 1</article>
  <article class="break-inside-avoid">Cartão 2</article>
</div>
```

### Restaurar colunas

O `layout-col-1` restaura uma única coluna. Por exemplo, aplique-a com um prefixo de ponto de quebra para sobrepor uma classe de tela estreita.

```html
<div class="layout-col-2 lg:layout-col-1">
  <!-- parágrafos -->
</div>
```

## Limitações

- O `layout-col-auto` define o `column-count: auto`. Sem uma largura de coluna (`column-width`, que não tem utilitário), o navegador mantém o conteúdo em uma única coluna.
- A ordem de leitura desce cada coluna antes de passar para a seguinte. Use a grade para as cartas que devem ser lidas entre as linhas.
- Esta família não tem prefixos de estado.

## Veja também

- [Espaço entre colunas](/pt-br/utilities/layout-break/column-gap/)
- [Quebra dentro de um elemento](/pt-br/utilities/layout-break/break-inside/)
- [Colunas de modelos de grade](/pt-br/utilities/grid/grid-template-columns/)
