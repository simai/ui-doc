---
title: "Escala"
description: "Amplie ou reduza um elemento nos dois eixos ou em apenas um, por exemplo para indicar uma interação ou animar sua entrada."
---

# Escala

As classes `scale-*` encolhem ou ampliam um elemento sobre o seu centro, preservando o seu espaço no layout. Use-os para fazer uma retroalimentação em cartas e botões, efeitos de entrada ou compressão ao longo de um eixo.

## Exemplo

### Escala

O contorno traçado mostra o elemento não escalado. Cada amostra é rotulada com a sua classe.

:::example {id="utilities/transform/transform-scale" label="Passos de escala"}
:::

### Único eixo

O `scale-x-*` muda apenas a largura. O `scale-y-*` muda apenas a altura.

:::example {id="utilities/transform/transform-scale-axis" label="Escala ao longo de um eixo"}
:::

### No pairamento

O prefixo `hover:` escala o elemento enquanto o ponteiro está sobre ele. Passe sobre as amostras. O `transition-transform` alisa o movimento.

:::example {id="utilities/transform/transform-scale-hover" label="Escala no pairar"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `scale-0` | `transform: scale(0)` | — |
| `scale-x-0` | `transform: scaleX(0)` | — |
| `scale-y-0` | `transform: scaleY(0)` | — |
| `scale-80` | `transform: scale(0.8)` | — |
| `scale-x-80` | `transform: scaleX(0.8)` | — |
| `scale-y-80` | `transform: scaleY(0.8)` | — |
| `scale-90` | `transform: scale(0.9)` | — |
| `scale-x-90` | `transform: scaleX(0.9)` | — |
| `scale-y-90` | `transform: scaleY(0.9)` | — |
| `scale-95` | `transform: scale(0.95)` | — |
| `scale-x-95` | `transform: scaleX(0.95)` | — |
| `scale-y-95` | `transform: scaleY(0.95)` | — |
| `scale-100` | `transform: scale(1)` | — |
| `scale-x-100` | `transform: scaleX(1)` | — |
| `scale-y-100` | `transform: scaleY(1)` | — |
| `scale-105` | `transform: scale(1.05)` | — |
| `scale-x-105` | `transform: scaleX(1.05)` | — |
| `scale-y-105` | `transform: scaleY(1.05)` | — |
| `scale-110` | `transform: scale(1.1)` | — |
| `scale-x-110` | `transform: scaleX(1.1)` | — |
| `scale-y-110` | `transform: scaleY(1.1)` | — |
| `scale-120` | `transform: scale(1.2)` | — |
| `scale-x-120` | `transform: scaleX(1.2)` | — |
| `scale-y-120` | `transform: scaleY(1.2)` | — |

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

[Condições](/pt-br/guide/utilities/conditions/): largura da janela — nenhum; estados — `hover:`. Exemplo: `hover:scale-0`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Escala

O número de passo identifica um pré- definido em vez de um multiplicador. Passos abaixo de 1 reduzem o elemento. Passos acima de 1 amplê-lo.

| Passo | Escalamento |
| :--- | ---: |
| `0` | 0 |
| `1/4` | 0,8 |
| `1/3` | 0,9 |
| `1/2` | 0,95 |
| `1` | 1 |
| `2` | 1,05 |
| `3` | 1,1 |
| `4` | 1,2 |

`scale-*`, `scale-x-*` e `scale-y-*` usam os mesmos passos. `scale-2` ou `scale-3` é suficiente para o feedback do hover. `scale-1/2` funciona para um efeito pressionado.

```html
<div class="transition-transform hover:scale-2">Cartão</div>
```

### Esconder e mostrar

O `scale-0` reduz o elemento a um ponto, mantendo o seu espaço de layout e expondo-o aos leitores de tela. Combina a transformação com o [visibilidade](/pt-br/utilities/layout/visibility/) quando você precisar escondê-lo completamente.

## Limitações

- Classes de rotação, escala, segmentação e tradução cada configuram toda a propriedade `transform`. Só uma produz efeitos em um elemento, por isso o `rotate-45 scale-2` não pode aplicar tanto a rotação como a escala. Apenas as traduções `x` e `y` combinam.
- As transformações preservam as posições de layout originais. Um elemento ampliado ou rotativo pode sobrepor-se aos seus vizinhos.
- A ampliação estende o elemento renderizado. No `scale-4`, texto pequeno e linhas finas podem aparecer borrados.
- Apenas o prefixo `hover:` está disponível. Não há prefixos de visualização.

## Veja também

- [Origem da transformação](/pt-br/utilities/transform/transform-origin/)
- [Rotação](/pt-br/utilities/transform/transform-rotate/)
- [Propriedade de transição](/pt-br/utilities/animation/animation-transition-property/)
