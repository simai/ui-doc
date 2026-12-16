---
title: "Comportamento no limite da rolagem"
description: "Impeça a rolagem de se propagar à página ou ao elemento pai quando uma área interna chegar ao limite."
---

# Comportamento no limite da rolagem

As classes `scroll-over-*` definem o `overscroll-behavior`, que controla o que acontece quando um usuário continua rolando após atingir uma borda. Use-as em janelas modais, painéis laterais, bate- papo e suspensões para manter a página atrás delas no lugar.

## Exemplo

Role o bloco interno para o final com a roda ou o dedo e continue rolando. Com o `scroll-over-auto`, o pai começa a rolar. Com o `contain` e o `none`, o rolagem pára. O botão move o bloco interno diretamente para o final. Os contadores mostram ambas as posições de rolagem.

:::example {id="utilities/overscroll/overscroll-behavior" label="Correndo em corrente"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `scroll-over-auto` | `-ms-scroll-chaining: chained; overscroll-behavior: auto` | — |
| `scroll-over-x-auto` | `overscroll-behavior-x: auto` | — |
| `scroll-over-y-auto` | `overscroll-behavior-y: auto` | — |
| `scroll-over-contain` | `-ms-scroll-chaining: none; overscroll-behavior: contain` | — |
| `scroll-over-x-contain` | `overscroll-behavior-x: contain` | — |
| `scroll-over-y-contain` | `overscroll-behavior-y: contain` | — |
| `scroll-over-none` | `-ms-scroll-chaining: none; overscroll-behavior: none` | — |
| `scroll-over-x-none` | `overscroll-behavior-x: none` | — |
| `scroll-over-y-none` | `overscroll-behavior-y: none` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Escolhendo um valor

| Classe | Na borda |
| :--- | :--- |
| `scroll-over-auto` | Passagem de rolagem para o pai, o navegador padrão |
| `scroll-over-contain` | O percurso permanece na área. A feedback do limite, como o rebote ou o brilho, permanece visível. |
| `scroll-over-none` | O percurso permanece na área sem feedback de borda |

O `scroll-over-contain` é geralmente suficiente. A página atrás da janela permanece no lugar e o navegador mantém a sua feedback familiar.

```html
<div class="max-h-f4 overflow-auto scroll-over-contain">
  <!-- conteúdo do painel -->
</div>
```

### Um eixo

O comportamento do `scroll-over-x-*` e do `scroll-over-y-*` só se define no eixo horizontal ou vertical. Por exemplo, esta faixa horizontal impede o rolagem lateral da página, mas permite que o rolagem vertical passe por:

```html
<div class="flex overflow-auto scroll-over-x-contain">
  <!-- cartões da lista -->
</div>
```

O `scroll-over-none` no elemento raiz desativa o puxar para atualizar nos navegadores móveis.

## Limitações

- A classe aplica-se apenas aos elementos removíveis. Sem `overflow-auto` ou `overflow-scroll`, não há rolagem a conter.
- Esta propriedade permite que scripts e links de ancoragem rolem a área.
- Esta família não tem prefixos de ponto de quebra ou estado.

## Veja também

- [Comportamento da rolagem](/pt-br/utilities/overscroll/overscroll-behavior-smooth/)
- [Transbordamento](/pt-br/utilities/layout/overflow/)
