---
title: "Quebra após um elemento"
description: "Controla se uma nova coluna ou página começa após um elemento."
---

# Quebra após um elemento

As classes `break-after-*` configuram o `break-after` para permitir, evitar ou forçar uma quebra de coluna ou página imediatamente após um elemento. Use-as em um bloco multicolon ([`layout-col-*`](/pt-br/utilities/layout-break/column/)) ou em impressão quando uma seção deve terminar uma coluna ou página.

## Exemplo

### Quebra da coluna

À esquerda, as colunas preenchem automaticamente. À direita, o item 2 tem `break-after-column`, por isso o item 3 inicia a segunda coluna.

:::example {id="utilities/layout-break/break-after" label="break-after-column"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `break-after-auto` | `-webkit-column-break-after: auto; -moz-column-break-after: auto; break-after: auto` | — |
| `break-after-avoid` | `-webkit-column-break-after: avoid; -moz-column-break-after: avoid; break-after: avoid` | — |
| `break-after-all` | `-webkit-column-break-after: all; -moz-column-break-after: all; break-after: all` | — |
| `break-after-avoid-page` | `-webkit-column-break-after: avoid; -moz-column-break-after: avoid; break-after: avoid-page` | — |
| `break-after-page` | `-webkit-column-break-after: page; -moz-column-break-after: page; break-after: page` | — |
| `break-after-left` | `-webkit-column-break-after: left; -moz-column-break-after: left; break-after: left` | — |
| `break-after-right` | `-webkit-column-break-after: right; -moz-column-break-after: right; break-after: right` | — |
| `break-after-column` | `-webkit-column-break-after: column; -moz-column-break-after: column; break-after: column` | — |

[Condições](/pt-br/guide/utilities/conditions/): a largura da janela — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados — nenhum. Exemplo: `sm:break-after-auto`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Colunas

O `break-after-column` termina a coluna após o elemento. O elemento seguinte inicia uma nova coluna mesmo que a atual ainda tenha espaço.

```html
<div class="layout-col-2">
  <section class="break-after-column">Primeira parte</section>
  <section>A segunda parte começa em uma nova coluna</section>
</div>
```

### Imprimir

O `break-after-page` inicia uma nova página após o elemento. Para impressão de duas faces, o `break-after-left` e o `break-after-right` avançam uma ou duas páginas, para que a próxima página seja uma página à esquerda ou à direita. O `break-after-all` quebra todos os contextos ninhados ao mesmo tempo, incluindo tanto a coluna como a página. Veja o resultado na visualização da impressão.

```html
<section class="break-after-page">Capítulo 1</section>
<section>O capítulo 2 começa em uma nova página</section>
```

### Evitar uma pausa

O `break-after-avoid` pede ao navegador que evite tanto as quebras de coluna como de página após o elemento. Use-o depois de um título para manter o título com o seu texto. O `break-after-avoid-page` só evita as quebras de página. O `break-after-auto` permite que o navegador decida.

```html
<h2 class="break-after-avoid">Título da seção</h2>
<p>Primeiro parágrafo da seção</p>
```

## Limitações

- Estas classes aplicam-se apenas dentro de um bloco multicolon ou em impressão. Eles não criam quebras em contêineres flex ou de grade.
- O navegador ainda pode inserir uma pausa se o elemento não se encaixar. O suporte do navegador para o `avoid` em colunas está incompleto.
- Esta família não tem prefixos de estado.

## Veja também

- [Quebra antes de um elemento](/pt-br/utilities/layout-break/break-before/)
- [Quebra dentro de um elemento](/pt-br/utilities/layout-break/break-inside/)
- [Colunas](/pt-br/utilities/layout-break/column/)
- [Mostrar na impressão](/pt-br/utilities/print/display-print/)
