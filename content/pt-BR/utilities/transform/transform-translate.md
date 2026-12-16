---
title: "Translação"
description: "Mova um elemento horizontal ou verticalmente por um passo de escala, metade do seu tamanho, ou o seu tamanho completo, preservando o layout."
---

# Translação

`translate-x-*` e `translate-y-*` movem um elemento horizontal ou verticalmente sem mover os seus vizinhos. Use-os para centralizar elementos absolutamente posicionados, deslizar painéis para a vista ou adicionar feedbacks sutis sobre o painel.

## Exemplo

### Escala básica

O contorno traçado marca a posição original. Cada rótulo mostra a classe. A escala básica vai de 1px para 1rem.

:::example {id="utilities/transform/transform-translate" label="Escala de tradução básica"}
:::

### Metade e tamanho completo

O `*-half` move um elemento por metade da sua própria largura ou altura. O `*-full` move-o pela dimensão completa.

:::example {id="utilities/transform/transform-translate-half" label="Half-size e full-size translation"}
:::

### Escala extendida

As classes com um token de tamanho no nome (`b6`, `c6`, `d0` e outros) movem o elemento pelo valor de token exato.

:::example {id="utilities/transform/transform-translate-ext" label="Escala de tradução extendida"}
:::

### No pairamento

O prefixo `hover:` move o elemento enquanto o ponteiro está sobre ele. Para movimento negativo ao passar o ponteiro, escreva `-hover:translate-*`. Passe sobre as amostras. `transition-transform` alisa o movimento.

:::example {id="utilities/transform/transform-translate-hover" label="Traduzir no paira- espera"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `translate-x-0` | `--sf-translate-x: var(--sf-a0); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-0` | `--sf-translate-y: var(--sf-a0); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-0` | `--sf-translate-x: calc(0rem - var(--sf-a0)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-0` | `--sf-translate-y: calc(0rem - var(--sf-a0)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-1` | `--sf-translate-x: var(--sf-px); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-1` | `--sf-translate-y: var(--sf-px); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-1` | `--sf-translate-x: calc(0rem - var(--sf-px)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-1` | `--sf-translate-y: calc(0rem - var(--sf-px)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-2` | `--sf-translate-x: var(--sf-a2); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-2` | `--sf-translate-y: var(--sf-a2); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-2` | `--sf-translate-x: calc(0rem - var(--sf-a2)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-2` | `--sf-translate-y: calc(0rem - var(--sf-a2)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-3` | `--sf-translate-x: var(--sf-a4); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-3` | `--sf-translate-y: var(--sf-a4); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-3` | `--sf-translate-x: calc(0rem - var(--sf-a4)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-3` | `--sf-translate-y: calc(0rem - var(--sf-a4)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-4` | `--sf-translate-x: var(--sf-a6); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-4` | `--sf-translate-y: var(--sf-a6); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-4` | `--sf-translate-x: calc(0rem - var(--sf-a6)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-4` | `--sf-translate-y: calc(0rem - var(--sf-a6)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-5` | `--sf-translate-x: var(--sf-a8); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-5` | `--sf-translate-y: var(--sf-a8); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-5` | `--sf-translate-x: calc(0rem - var(--sf-a8)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-5` | `--sf-translate-y: calc(0rem - var(--sf-a8)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-6` | `--sf-translate-x: var(--sf-b0); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-6` | `--sf-translate-y: var(--sf-b0); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-6` | `--sf-translate-x: calc(0rem - var(--sf-b0)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-6` | `--sf-translate-y: calc(0rem - var(--sf-b0)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-7` | `--sf-translate-x: var(--sf-b2); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-7` | `--sf-translate-y: var(--sf-b2); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-7` | `--sf-translate-x: calc(0rem - var(--sf-b2)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-7` | `--sf-translate-y: calc(0rem - var(--sf-b2)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-8` | `--sf-translate-x: var(--sf-b4); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-8` | `--sf-translate-y: var(--sf-b4); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-8` | `--sf-translate-x: calc(0rem - var(--sf-b4)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-8` | `--sf-translate-y: calc(0rem - var(--sf-b4)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-9` | `--sf-translate-x: var(--sf-b6); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-9` | `--sf-translate-y: var(--sf-b6); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-9` | `--sf-translate-x: calc(0rem - var(--sf-b6)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-9` | `--sf-translate-y: calc(0rem - var(--sf-b6)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-half` | `--sf-translate-x: 50%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-half` | `--sf-translate-y: 50%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-half` | `--sf-translate-x: -50%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-half` | `--sf-translate-y: -50%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-full` | `--sf-translate-x: 100%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-full` | `--sf-translate-y: 100%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-full` | `--sf-translate-x: -100%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-full` | `--sf-translate-y: -100%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

[Condições](/pt-br/guide/utilities/conditions/): largura da janela — nenhum; estados — `hover:`. Exemplo: `hover:translate-x-0`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-a0` | `0rem` |
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-b2` | `0.75rem` |
| `--sf-b4` | `0.875rem` |
| `--sf-b6` | `1rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b1` | `0.6875rem` |
| `--sf-b3` | `0.8125rem` |
| `--sf-b5` | `0.9375rem` |
| `--sf-b7` | `1.0625rem` |
| `--sf-b8` | `1.125rem` |
| `--sf-b9` | `1.1875rem` |
| `--sf-c0` | `1.25rem` |
| `--sf-c1` | `1.375rem` |
| `--sf-c2` | `1.5rem` |
| `--sf-c3` | `1.625rem` |
| `--sf-c4` | `1.75rem` |
| `--sf-c5` | `1.875rem` |
| `--sf-c6` | `2rem` |
| `--sf-c7` | `2.125rem` |
| `--sf-c8` | `2.25rem` |
| `--sf-c9` | `2.375rem` |
| `--sf-d0` | `2.5rem` |
| `--sf-d1` | `2.75rem` |
| `--sf-d2` | `3rem` |
| `--sf-d3` | `3.25rem` |
| `--sf-d4` | `3.5rem` |
| `--sf-d5` | `3.75rem` |
| `--sf-d6` | `4rem` |
| `--sf-d7` | `4.25rem` |
| `--sf-d8` | `4.5rem` |
| `--sf-d9` | `4.75rem` |
| `--sf-e0` | `5rem` |
| `--sf-e1` | `5.5rem` |
| `--sf-e2` | `6rem` |
| `--sf-e3` | `6.5rem` |
| `--sf-e4` | `7rem` |
| `--sf-e5` | `7.5rem` |
| `--sf-e6` | `8rem` |
| `--sf-e7` | `8.5rem` |
| `--sf-e8` | `9rem` |
| `--sf-e9` | `9.5rem` |
| `--sf-f0` | `10rem` |
| `--sf-f1` | `11rem` |
| `--sf-f2` | `12rem` |
| `--sf-f3` | `13rem` |
| `--sf-f4` | `14rem` |
| `--sf-f5` | `15rem` |
| `--sf-f6` | `16rem` |
| `--sf-f7` | `17rem` |
| `--sf-f8` | `18rem` |
| `--sf-f9` | `19rem` |
| `--sf-g0` | `20rem` |
| `--sf-g1` | `22rem` |
| `--sf-g2` | `24rem` |
| `--sf-g3` | `26rem` |
| `--sf-g4` | `28rem` |
| `--sf-g5` | `30rem` |
| `--sf-g6` | `32rem` |
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h1` | `44rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h5` | `60rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h8` | `72rem` |
| `--sf-h9` | `76rem` |
| `--sf-i0` | `80rem` |
| `--sf-i1` | `88rem` |
| `--sf-i2` | `96rem` |
| `--sf-i3` | `104rem` |
| `--sf-i4` | `112rem` |
| `--sf-i5` | `120rem` |
| `--sf-i6` | `128rem` |
| `--sf-i7` | `136rem` |
| `--sf-i8` | `144rem` |
| `--sf-i9` | `152rem` |

## Como usar

### Escalas

| Valor | Desviar |
| :--- | :--- |
| `0` … `9` | `0`, 1px, 2px, 4px, 6px, 8px, 10px, 12px, 14px, 16px |
| `half` | 50% da dimensão do elemento |
| `full` | 100% da dimensão do elemento |
| `a0` … `i9` | Valor do token de tamanho `--sf-<value>` |

Os valores do pixel assumem `1rem = 16px`. As classes positivas se movem para a direita ou para baixo. Um sinal menos a esquerda ou para cima, como em `-translate-x-4`.

### Traduzir em ambos os eixos

As classes `x` e `y` combinam-se porque cada uma define a sua própria variável (`--sf-translate-x` e `--sf-translate-y`) e `transform` usa ambas.

```html
<div class="absolute inset-center -translate-x-half -translate-y-half">
  Centralizado no elemento pai
</div>
```

### Painel de deslizamento

O `-translate-x-full` move um painel logo além da borda esquerda do seu espaço original. Remova a classe para trazê-la de volta:

```html
<aside class="fixed top-0 inline-start-0 h-full transition-transform -translate-x-full">…</aside>
```

## Limitações

- A tradução define toda a propriedade `transform`. Combinando-a com um elemento com o `rotate-*`, `scale-*` ou `skew-*` deixa apenas uma classe em vigor.
- A tradução preserva o espaço de layout original do elemento, para que o elemento movido possa sobrepor-se aos seus vizinhos.
- A direção é física: o `translate-x-*` ainda se move para a direita em um layout de direita para esquerda, enquanto as classes de posicionamento lógico (`inset-center`, `inline-start-0`) medem da borda direita. Os exemplos do painel centralizado e deslizante acima assumem texto de esquerda para direita.
- Apenas `hover:` (ou `-hover:` para valores negativos) está disponível. Não há prefixos de visualização.

## Veja também

- [Posicionamento de elementos](/pt-br/utilities/layout/element-position/)
- [Rotação](/pt-br/utilities/transform/transform-rotate/)
- [Propriedade de transição](/pt-br/utilities/animation/animation-transition-property/)
