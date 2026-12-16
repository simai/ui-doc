---
title: "Quebra dentro de um elemento"
description: "Permite ou impede que um elemento se divida entre colunas ou páginas."
---

# Quebra dentro de um elemento

As classes `break-inside-*` configuram o `break-inside` para permitir ou evitar dividir um elemento entre colunas ou páginas. Use-as para manter as cartas, tabelas e figuras juntas em um bloco multicolon ([`layout-col-*`](/pt-br/utilities/layout-break/column/)) ou em impressão.

## Exemplo

### Mantenha um cartão juntos

Sem uma classe, a carta alta 2 divide-se em colunas. Com `break-inside-avoid` ou `break-inside-avoid-column`, ela se move para a coluna seguinte em uma só peça.

:::example {id="utilities/layout-break/break-inside" label="break-inside-avoid e break-inside-avoid-column"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `break-inside-auto` | `-webkit-column-break-inside: auto; -moz-column-break-inside: auto; break-inside: auto` | — |
| `break-inside-avoid` | `-webkit-column-break-inside: avoid; -moz-column-break-inside: avoid; break-inside: avoid` | — |
| `break-inside-avoid-page` | `break-inside: avoid-page` | — |
| `break-inside-avoid-column` | `-webkit-column-break-inside: avoid; -moz-column-break-inside: avoid; break-inside: avoid-column` | — |

[Condições](/pt-br/guide/utilities/conditions/): a largura da janela — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados — nenhum. Exemplo: `sm:break-inside-auto`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Escolha um valor

- O `break-inside-avoid` mantém o elemento em conjunto em ambas as colunas e páginas.
- O `break-inside-avoid-column` evita quebras de coluna dentro do elemento. Uma pausa de página impressa ainda pode dividir-o.
- O `break-inside-avoid-page` evita quebras de página dentro do elemento ao imprimir. Uma ruptura de coluna ainda pode dividir-o.
- O `break-inside-auto` permite que o navegador decida, assim como faz sem uma classe.

### Cartões em colunas

```html
<div class="layout-col-3">
  <article class="break-inside-avoid">Cartão 1</article>
  <article class="break-inside-avoid">Cartão 2</article>
  <article class="break-inside-avoid">Cartão 3</article>
</div>
```

### Imprimir uma tabela

```html
<table class="break-inside-avoid-page">
  <!-- linhas da tabela -->
</table>
```

## Limitações

- Estas classes aplicam-se apenas dentro de um bloco multicolon ou em impressão.
- O navegador ainda pode dividir um elemento que é mais alto do que a coluna ou página.
- Esta família não tem prefixos de estado.

## Veja também

- [Quebra antes de um elemento](/pt-br/utilities/layout-break/break-before/)
- [Quebra após um elemento](/pt-br/utilities/layout-break/break-after/)
- [Colunas](/pt-br/utilities/layout-break/column/)
