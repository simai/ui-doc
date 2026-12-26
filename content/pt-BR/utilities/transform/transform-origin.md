---
title: "Origem da transformação"
description: "Defina o ponto em torno do qual o elemento gira, muda de escala ou se inclina: o centro, um lado ou um canto."
---

# Origem da transformação

As classes `origin-*` definem o `transform-origin`, o ponto que permanece fixo durante a rotação, escala ou oscilação. A origem padrão é o centro. Use estas classes para girar um elemento ao redor de um canto ou expandi-lo de uma borda, como uma abertura suspensa do seu gatilho.

## Exemplo

### Rotação

Cada amostra é rotada 15° (`rotate-15`). O contorno traçado marca a sua posição original. Cada rótulo dá a classe de origem para o canto ou lado que permanece fixo.

:::example {id="utilities/transform/transform-origin" label="Origem de rotação"}
:::

### Escalamento

Cada amostra escala para baixo (`scale-1/4`) em direção a uma origem diferente.

:::example {id="utilities/transform/transform-origin-scale" label="Origem de escalação"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `origin-center` | `transform-origin: center` | — |
| `origin-top` | `transform-origin: top` | — |
| `origin-top-inline-end` | `transform-origin: top right` | — |
| `origin-inline-end` | `transform-origin: right` | — |
| `origin-bottom-inline-end` | `transform-origin: bottom right` | — |
| `origin-bottom` | `transform-origin: bottom` | — |
| `origin-bottom-inline-start` | `transform-origin: bottom left` | — |
| `origin-inline-start` | `transform-origin: left` | — |
| `origin-top-inline-start` | `transform-origin: top left` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Escolha uma origem

| Classe | Origem |
| :--- | :--- |
| `origin-center` | Centro (por padrão) |
| `origin-top`, `origin-bottom` | Ponto médio da borda superior ou inferior |
| `origin-inline-start`, `origin-inline-end` | Ponto médio da borda esquerda ou direita |
| `origin-top-inline-start`, `origin-top-inline-end` | Canto superior esquerdo ou superior direito |
| `origin-bottom-inline-start`, `origin-bottom-inline-end` | A esquina inferior esquerda ou inferior direita |

### Expandir um menu do seu gatilho

Escalar um menu abaixo do seu gatilho da borda superior para que ele cresça para baixo do botão:

```html
<div class="origin-top transition-transform scale-1/2">…</div>
```

## Limitações

- `inline-start` e `inline-end` usam os lados físicos `left` e `right`. Eles mantêm essas posições em layouts de direita a esquerda.
- Uma origem por si só não move o elemento. Combine-o com rotação, escala ou desvio.
- Esta família não tem prefixos da janela ou estado.

## Veja também

- [Rotação](/pt-br/utilities/transform/transform-rotate/)
- [Escala](/pt-br/utilities/transform/transform-scale/)
- [Inclinação](/pt-br/utilities/transform/transform-skew/)
