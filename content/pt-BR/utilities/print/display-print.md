---
title: "Exibição na impressão"
description: "Esconder um elemento na tela e mostrá-lo somente na impressão."
---

# Exibição na impressão

As classes `print-{value}` escondem um elemento na tela (`display: none`) e aplicam o valor `display` escolhido na impressão. Use-os para conteúdos apenas para impressão, como URL de página, detalhes de negócios ou uma linha de assinatura.

## Exemplo

### Conteúdo somente para impressão

Na tela, cada quadro mostra apenas uma explicação. Abrir a visualização da impressão (`Ctrl`+`P` ou `Cmd`+`P`). As explicações com `print-hidden` desaparecem e os elementos com `print-block`, `print-inline`, `print-flex` e `print-table` aparecem.

:::example {id="utilities/print/display-print" label="print-block, print-inline, print-flex, print-table"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `print-visible` | `na impressão: visibility: visible` | — |
| `print-hidden` | `na impressão: display: none` | — |
| `print-invisible` | `na impressão: visibility: hidden` | — |
| `print-only` | `na tela: display: none` | — |

Para nomes de classe anteriores e suas substituições, consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes).

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Escolhendo um valor

O valor após o `print-` determina o elemento impresso `display`. Use o `print-block` para um bloco, `print-inline` ou `print-inline-block` para parte de uma linha, `print-flex` ou `print-inline-flex` para uma linha de elementos e o `print-table` para uma disposição de tabela.

```html
<footer class="print-block">Documento impresso de example.com</footer>

<p>Endereço da página<span class="print-inline">: https://example.com/order/42</span></p>
```

### Ocultar conteúdo na impressão

Use `print-hidden` para retirar o elemento do layout na impressão. Para preservar o espaço, use `print-invisible` ou `print-visible-none`. A classe `print-visible` pode tornar visível um descendente de um elemento com `print-invisible`. Consulte [Visibilidade na impressão](/pt-br/utilities/print/display-visibility/).

```html
<nav class="print-hidden">Menu do site</nav>
```

## Limitações

- Estas classes de exibição sempre escondem o elemento na tela. Não podem exibir o mesmo elemento na tela e em impressão com valores `display` diferentes.
- A classe `print-hidden` remove o elemento do layout apenas na impressão. A classe `print-invisible` oculta o elemento e conserva seu espaço.
- O conteúdo escondido na tela também não está disponível para leitores de tela.
- Esta família não tem prefixos de ponto de quebra ou estado.

## Veja também

- [Visibilidade na impressão](/pt-br/utilities/print/display-visibility/)
- [Modo de exibição](/pt-br/utilities/layout/display/)
- [Quebra antes de um elemento](/pt-br/utilities/layout-break/break-before/)
