---
title: "Quebra antes de um elemento"
description: "Controla se um elemento inicia uma nova coluna ou página."
---

# Quebra antes de um elemento

As classes `break-before-*` configuram o `break-before` para permitir, evitar ou forçar uma quebra de coluna ou página antes de um elemento. Use-as em um bloco multicolon ([`layout-col-*`](/pt-br/utilities/layout-break/column/)) ou em impressão quando uma seção deve iniciar uma nova coluna ou página.

## Exemplo

### Quebra da coluna

À esquerda, as colunas preenchem automaticamente. À direita, o item 2 tem `break-before-column`, por isso a segunda coluna começa com o item 2 e os seguintes itens fluem depois dele.

:::example {id="utilities/layout-break/break-before" label="break-before-column"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `break-before-auto` | `-webkit-column-break-before: auto; -moz-column-break-before: auto; break-before: auto` | — |
| `break-before-avoid` | `-webkit-column-break-before: avoid; -moz-column-break-before: avoid; break-before: avoid` | — |
| `break-before-all` | `-webkit-column-break-before: all; -moz-column-break-before: all; break-before: all` | — |
| `break-before-avoid-page` | `-webkit-column-break-before: avoid; -moz-column-break-before: avoid; break-before: avoid-page` | — |
| `break-before-page` | `-webkit-column-break-before: page; -moz-column-break-before: page; break-before: page` | — |
| `break-before-left` | `-webkit-column-break-before: left; -moz-column-break-before: left; break-before: left` | — |
| `break-before-right` | `-webkit-column-break-before: right; -moz-column-break-before: right; break-before: right` | — |
| `break-before-column` | `-webkit-column-break-before: column; -moz-column-break-before: column; break-before: column` | — |

[Condições](/pt-br/guide/utilities/conditions/): a largura da janela — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados — nenhum. Exemplo: `sm:break-before-auto`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Colunas

O `break-before-column` inicia uma nova coluna no elemento mesmo que a coluna anterior ainda tenha espaço.

```html
<div class="layout-col-2">
  <section>Primeira parte</section>
  <section class="break-before-column">A segunda parte começa em uma nova coluna</section>
</div>
```

### Imprimir

O `break-before-page` inicia o elemento em uma página nova. Para impressão de duas faces, o `break-before-left` e o `break-before-right` avançam uma ou duas páginas para que o elemento comece em uma página esquerda ou direita. O `break-before-all` quebra todos os contextos ninhados ao mesmo tempo, incluindo tanto a coluna como a página. Veja o resultado na visualização da impressão.

```html
<section>Capítulo 1</section>
<section class="break-before-page">O capítulo 2 começa em uma nova página</section>
```

### Evitar uma pausa

O `break-before-avoid` pede ao navegador que evite quebras de coluna e página antes do elemento, por exemplo antes de uma legenda de figura. O `break-before-avoid-page` só evita quebras de página. O `break-before-auto` permite que o navegador decida.

```html
<figure>
  <img src="chart.png" alt="Gráfico">
  <figcaption class="break-before-avoid">Legenda do gráfico</figcaption>
</figure>
```

## Limitações

- Estas classes aplicam-se apenas dentro de um bloco multicolon ou em impressão. Eles não criam quebras em contêineres flex ou de grade.
- O navegador ainda pode inserir uma pausa se o elemento não se encaixar. O suporte do navegador para o `avoid` em colunas está incompleto.
- Esta família não tem prefixos de estado.

## Veja também

- [Quebra após um elemento](/pt-br/utilities/layout-break/break-after/)
- [Quebra dentro de um elemento](/pt-br/utilities/layout-break/break-inside/)
- [Colunas](/pt-br/utilities/layout-break/column/)
- [Mostrar na impressão](/pt-br/utilities/print/display-print/)
