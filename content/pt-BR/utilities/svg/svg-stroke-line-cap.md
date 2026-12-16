---
title: "Extremidades do traçado"
description: "Escolha a forma das extremidades de um traçado SVG aberto: retas, arredondadas ou quadradas."
---

# Extremidades do traçado

As classes `linecap-*` definem o `stroke-linecap`, a forma em cada extremidade de uma linha SVG aberta. Use o `linecap-round` para amolecer os ícones da linha.

## Exemplo

### Formas

As linhas vermelhas marcam os objetivos do caminho.

:::example {id="utilities/svg/svg-stroke-line-cap" label="Formas da tampa de arrasto"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `linecap-butt` | `stroke-linecap: butt` | — |
| `linecap-round` | `stroke-linecap: round` | — |
| `linecap-square` | `stroke-linecap: square` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Escolha uma forma

| Classe | Fim da linha |
| :--- | :--- |
| `linecap-butt` | Corte a flush com o objetivo do caminho (por padrão) |
| `linecap-round` | Redondeado e estende metade da largura do traço além do objetivo final |
| `linecap-square` | Quadrado e estende metade da largura do traço além do objetivo final |

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2 linecap-round linejoin-round" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

A propriedade é herdada. Aplique a classe para `<svg>` para afetar cada linha dentro dela.

## Limitações

- Os caps são visíveis apenas em linhas abertas. Os caminhos fechados não têm endpoints.
- Esta família não tem prefixos da janela ou estado.

## Veja também

- [Junções do traçado](/pt-br/utilities/svg/svg-stroke-line-join/)
- [Largura do traçado](/pt-br/utilities/svg/svg-stroke-width/)
