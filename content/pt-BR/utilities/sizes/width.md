---
title: "Largura"
description: "Defina uma largura de elemento usando a escala de tamanho, uma fração ou percentagem da largura do elemento pai, seu conteúdo ou a largura da janela."
---

# Largura

As classes de largura configuram a propriedade `width`. Use-as para tamanhor um elemento a um valor de escala, uma fração da sua largura pai, seu conteúdo ou a janela.

## Exemplos

### Escala de tamanho

As classes de `w-a0` a `w-i9` usam a escala de tamanho. A letra identifica o grupo e o dígito seleciona um passo dentro dele. A etiqueta acima de cada barra mostra a classe que define a sua largura.

:::example {id="utilities/sizes/width" label="Largura da escala de tamanho"}
:::

### Frações do pai

As frações especificam uma parte da largura dos pais. Use quintos, sextos e duodécimos para construir linhas de colunas.

:::example {id="utilities/sizes/width-fractions" label="Frações da largura do pai"}
:::

### Percentagens

Classes de `w-1` para `w-99` configuram a largura como uma porcentagem da largura do pai em incrementos de um por cento.

:::example {id="utilities/sizes/width-percent" label="Largura como porcentagem"}
:::

### Tamanho para conteúdo

O contorno traçado marca o pai. O `w-auto` preenche a sua largura. O `w-fit` e o `w-max` se encaixam no texto completo, enquanto o `w-min` se encaixa na palavra mais longa.

:::example {id="utilities/sizes/width-content" label="w-auto, w-fit, w-min e w-max"}
:::

### Largura da porta de visualização

Um prefixo de ponto de quebra aplica a classe a partir dessa largura da janela para cima. Redimensione o visor. A barra preenche a sua coluna em telas estreitas, toma metade da largura a partir do `md` para cima e leva um terço a partir do `xl` para cima.

:::example {id="utilities/sizes/width-responsive" label="Largura responsiva"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `w-auto` | `width: auto` | — |
| `w-1/2` | `width: 50%` | — |
| `w-1/3` | `width: 33.333333%` | — |
| `w-2/3` | `width: 66.666667%` | — |
| `w-1/4` | `width: 25%` | — |
| `w-3/4` | `width: 75%` | — |
| `w-1/5` | `width: 20%` | — |
| `w-2/5` | `width: 40%` | — |
| `w-3/5` | `width: 60%` | — |
| `w-4/5` | `width: 80%` | — |
| `w-1/6` | `width: 16.666667%` | — |
| `w-5/6` | `width: 83.333333%` | — |
| `w-1/12` | `width: 8.333333%` | — |
| `w-5/12` | `width: 41.666667%` | — |
| `w-7/12` | `width: 58.333333%` | — |
| `w-11/12` | `width: 91.666667%` | — |
| `w-full` | `width: 100%` | — |
| `w-screen` | `width: 100vw` | — |
| `w-screen-{value}` | `width: var(--sf-viewport-width-{value})` | `small`, `large`, `dynamic` |
| `w-{value}` | `width: -webkit-{value}-content; width: -moz-{value}-content; width: {value}-content` | `min`, `max`, `fit` |
| `w-px` | `width: 1px` | — |
| `w-0` | `width: 0` | — |
| `w-measure-{value}` | `width: var(--sf-measure-{value})` | `20`, `28`, `36`, `44`, `52`, `64`, `80`, `96` |
| `w-{value}` | `width: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

Veja o [Atualizar um projeto](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para este módulo os nomes de classes anteriores e suas substituições.

[Condições](/pt-br/guide/utilities/conditions/)Os prefixos da janela são `sm:`, `md:`, `lg:`, `xl:`, e `xxl:`. Os prefixos de estado não estão disponíveis. Por exemplo, `sm:w-auto`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam tokens de tema. Mudar um token afeta cada regra de classe, componente e tema que o usa. Defina o token no tema do seu projeto em vez de em um elemento individual. Veja o [Todos os tokens](/pt-br/guide/colour/all-tokens/) para a lista completa.

| Variável | Valor padrão |
|:---|:---|
| `--sf-viewport-width-small` | `100vw` |
| `--sf-viewport-width-large` | `100vw` |
| `--sf-viewport-width-dynamic` | `100vw` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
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

### Escolhendo um valor

- Para um ícone específico, avatar, campo ou coluna de largura fixa, use uma classe de escala de tamanho como `w-e8`. Veja o [escala de tamanho](/pt-br/guide/size-and-type/scales/#unidade-básica-e-escala-primitiva) para valores de passo.
- Use frações como `w-1/2`, `w-1/3` e `w-3/12` para colunas em uma linha. `w-1/1` e `w-full` têm o mesmo valor.
- Use `w-1` até `w-99` para uma porcentagem, e `w-full` para a largura completa.
- Use o `w-fit` para encaixar o texto dentro da largura do pai. O `w-max` coloca o texto em uma linha, que se estende além do pai se o texto for mais longo.
- Use o `w-auto` para restaurar a largura padrão, por exemplo para sobrepor uma largura definida em um ponto de parada menor.

```html
<div class="flex">
  <aside class="w-3/12">Menu</aside>
  <main class="w-9/12">Conteúdo</main>
</div>

<img class="w-d6 h-d6" src="avatar.png" alt="">
```

### Unidades de largura do port de visualização

`w-screen` é igual à largura da janela. `w-screen-small`, `w-screen-large` e `w-screen-dynamic` usam variáveis temáticas para as larguras de janela pequenas, grandes e dinâmicas (`svw`, `lvw` e `dvw`). Os navegadores que não possuem essas unidades voltam para a largura da janela.

### Largura responsiva

A classe base define a largura em telas estreitas. Uma classe prefixo se aplica a partir do seu ponto de quebra para cima.

```html
<div class="w-full md:w-1/2 xl:w-1/3">Cartão</div>
```

## Limitações

- A largura inclui espaçamento interno e bordas porque o Framework aplica o `box-sizing: border-box` a todos os elementos.
- Frações e percentagens usam a largura dos pais. A largura não tem efeito sobre um elemento inline. Dê-lhe um tipo de exibição que aceite uma largura, como `inline-block`.
- Numa janela com uma barra de rolagem vertical, o `w-screen` é mais largo do que a área da página e causa rolagem horizontal.
- Esta família não suporta nem os prefixos de estado nem valores negativos.

## Veja também

- [Largura mínima](/pt-br/utilities/sizes/min-width/)
- [Largura máxima](/pt-br/utilities/sizes/max-width/)
- [Altura](/pt-br/utilities/sizes/height/)
- [Escala de tamanho](/pt-br/guide/size-and-type/scales/#unidade-básica-e-escala-primitiva)
- [Modo de exibição](/pt-br/utilities/layout/display/)
