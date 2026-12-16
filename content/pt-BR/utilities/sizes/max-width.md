---
title: "Largura máxima"
description: "Limitar a largura de um elemento usando a escala de tamanho, um ponto de quebra, comprimento da linha ou a largura do pai."
---

# Largura máxima

Classes de largura máxima definidas `max-width`. Um elemento pode ser mais estreito do que o valor especificado. Use estas classes para limitar a largura de um bloco em telas largas, manter linhas de texto legíveis ou manter uma imagem dentro do pai.

## Exemplos

### Escala de tamanho

As classes de `max-w-a0` a `max-w-i9` estabelecem um limite da escala de tamanho. Cada barra usa o `w-full` para preencher a sua coluna até esse limite. Quando o limite é maior do que a coluna, a barra preenche a coluna.

:::example {id="utilities/sizes/max-width" label="Limites da escala de tamanho"}
:::

### Limites nomeados após os pontos de parada

As classes de `max-w-sm` a `max-w-xxl` usam limites nomeados após os pontos de paragem. Uma barra preenche a sua coluna quando o limite é mais largo do que a coluna. Redimensione a janela para ver como os limites diferem.

:::example {id="utilities/sizes/max-width-container" label="max-w-sm … max-w-xxl"}
:::

### Comprimento da linha

O `max-w-prose` limita o comprimento da linha para leitura confortável. O `max-w-none` remove o limite.

:::example {id="utilities/sizes/max-width-prose" label="max-w-prose e max-w-none"}
:::

### Larguras dos pais e conteúdo

O contorno traçado marca o pai. Com o `max-w-full`, um elemento de uma largura especificada permanece dentro do pai. O `max-w-min` estreita o bloco para a sua palavra mais longa, enquanto o `max-w-fit` se encaixa no texto.

:::example {id="utilities/sizes/max-width-content" label="max-w-full, max-w-min e max-w-fit"}
:::

### Largura da porta de visualização

Um prefixo de ponto de quebra aplica a classe a partir dessa largura da janela para cima. Redimensione o visor. A barra preenche a sua coluna em telas estreitas e tem um limite de largura a partir do `md` para cima.

:::example {id="utilities/sizes/max-width-responsive" label="Limites de resposta"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `max-w-full` | `max-width: 100%` | — |
| `max-w-screen` | `max-width: 100vw` | — |
| `max-w-min` | `max-width: -webkit-min-content; max-width: -moz-min-content; max-width: min-content` | — |
| `max-w-max` | `max-width: -webkit-max-content; max-width: -moz-max-content; max-width: max-content` | — |
| `max-w-fit` | `max-width: -webkit-fit-content; max-width: -moz-fit-content; max-width: fit-content` | — |
| `max-w-0` | `max-width: 0` | — |
| `max-w-none` | `max-width: none` | — |
| `max-w-measure-{value}` | `max-width: var(--sf-measure-{value})` | `20`, `28`, `36`, `44`, `52`, `64`, `80`, `96` |
| `max-w-sm` | `max-width: var(--sf-g6)` | — |
| `max-w-md` | `max-width: var(--sf-h1)` | — |
| `max-w-lg` | `max-width: var(--sf-h5)` | — |
| `max-w-xl` | `max-width: var(--sf-h8)` | — |
| `max-w-xxl` | `max-width: var(--sf-i0)` | — |
| `max-w-{value}` | `max-width: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

Veja o [Atualizar um projeto](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para este módulo os nomes de classes anteriores e suas substituições.

[Condições](/pt-br/guide/utilities/conditions/)Os prefixos da janela são `sm:`, `md:`, `lg:`, `xl:`, e `xxl:`. Os prefixos de estado não estão disponíveis. Por exemplo, `sm:max-w-full`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam tokens de tema. Mudar um token afeta cada regra de classe, componente e tema que o usa. Defina o token no tema do seu projeto em vez de em um elemento individual. Veja o [Todos os tokens](/pt-br/guide/colour/all-tokens/) para a lista completa.

| Variável | Valor padrão |
|:---|:---|
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
| `--sf-g6` | `32rem` |
| `--sf-h1` | `44rem` |
| `--sf-h5` | `60rem` |
| `--sf-h8` | `72rem` |
| `--sf-i0` | `80rem` |
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-b1` | `0.6875rem` |
| `--sf-b2` | `0.75rem` |
| `--sf-b3` | `0.8125rem` |
| `--sf-b4` | `0.875rem` |
| `--sf-b5` | `0.9375rem` |
| `--sf-b6` | `1rem` |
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
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h9` | `76rem` |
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

### Escolhendo um valor

- Para um formulário, cartão ou diálogo que deve parar de crescer em telas largas, combine o `w-full` com um limite de escala como o `max-w-h0` ou um limite de ponto de quebra como o `max-w-md`.
- Para o texto do artigo, use `max-w-prose`.
- Para uma imagem ou outro elemento com uma largura intrínseca, use o `max-w-full` para que ela se encolhe com o pai.
- Use o `max-w-none` para remover um limite, por exemplo em telas mais amplas.

```html
<form class="w-full max-w-g0">…</form>

<article class="max-w-prose">…</article>

<img class="max-w-full" src="photo.jpg" alt="">
```

### Centro de um bloco

Para centrar um bloco com uma largura máxima, dê-lhe margens horizontais automáticas.

```html
<main class="w-full max-w-lg m-inline-auto">…</main>
```

### Limites de resposta

```html
<div class="max-w-none md:max-w-f6">…</div>
```

## Limitações

- Os limites de `max-w-sm` a `max-w-xxl` são valores de pixels fixos na CSS da versão. As variáveis temáticas não os afetam.
- `max-w-screen` é igual à largura da janela, incluindo a barra de rolagem vertical.
- A largura máxima tem prioridade sobre a largura. Por exemplo, um elemento com `w-full max-w-f6` permanece dentro do `max-w-f6`. A largura mínima tem prioridade sobre a largura máxima.
- Esta família não suporta nem os prefixos de estado nem valores negativos.

## Veja também

- [Largura](/pt-br/utilities/sizes/width/)
- [Largura mínima](/pt-br/utilities/sizes/min-width/)
- [Contêiner](/pt-br/utilities/layout/container/)
- [Tamanho máximo do contêiner](/pt-br/utilities/layout/max-container/)
- [Escala de tamanho](/pt-br/guide/size-and-type/scales/#unidade-básica-e-escala-primitiva)
