---
title: "Junções do traçado"
description: "Defina a forma dos cantos onde os segmentos de traço SVG se encontram."
---

# Junções do traçado

As classes `linejoin-*` definem o `stroke-linejoin`, a forma de um canto que junta segmentos de traço SVG. Use o `linejoin-round` para ícones de linha suave ou o `linejoin-bevel` para cortar cantos afiados que saem.

## Exemplo

### Formas

O mesmo ângulo agudo com um traço espesso.

:::example {id="utilities/svg/svg-stroke-line-join" label="Formas de juntas ao curso"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `linejoin-miter` | `stroke-linejoin: miter` | — |
| `linejoin-arcs` | `stroke-linejoin: arcs` | — |
| `linejoin-bevel` | `stroke-linejoin: bevel` | — |
| `linejoin-miter-clip` | `stroke-linejoin: miter-clip` | — |
| `linejoin-round` | `stroke-linejoin: round` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Escolha uma forma

| Classe | Canto |
| :--- | :--- |
| `linejoin-miter` | Afiado (por padrão) |
| `linejoin-round` | Redondeado |
| `linejoin-bevel` | Atraído |
| `linejoin-miter-clip` | Afiado, cortado se o ponto se estender muito longe |
| `linejoin-arcs` | Extende as curvas dos segmentos com arcos |

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2 linecap-round linejoin-round" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

A propriedade é herdada. Aplique a classe para `<svg>` para afetar cada forma dentro dela.

## Limitações

- O suporte do navegador para `linejoin-miter-clip` e `linejoin-arcs` varia. No cromo, eles não têm efeito e o canto se torna como `linejoin-miter`.
- Esta família não tem prefixos da janela ou estado.

## Veja também

- [Extremidades do traçado](/pt-br/utilities/svg/svg-stroke-line-cap/)
- [Largura do traçado](/pt-br/utilities/svg/svg-stroke-width/)
