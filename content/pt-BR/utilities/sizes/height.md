---
title: "Altura"
description: "Defina a altura pela escala de tamanhos, pelo conteúdo ou como fração da altura do elemento pai ou da janela."
---

# Altura

As classes de altura configuram a propriedade `height`. Use-as para tamanhor um elemento a um valor de escala, uma fração de um pai com uma altura especificada, seu conteúdo ou a janela.

## Exemplos

### Escala de tamanho

As classes de `h-a0` a `h-i9` usam a escala de tamanho. A letra identifica o grupo e o dígito seleciona um passo dentro dele. A etiqueta em cada barra mostra a classe que define a sua altura.

:::example {id="utilities/sizes/height" label="Altura da escala de tamanho"}
:::

### Frações do pai

Cada fração representa uma parte da altura do pai. O pai precisa de uma altura especificada. Neste exemplo, o contorno traçado marca um pai com o `h-f0`.

:::example {id="utilities/sizes/height-fractions" label="Frações da altura do pai"}
:::

### Tamanho para conteúdo

Numa linha flexível, um item com `h-auto` se estende até a altura da linha. Use o `h-fit`, `h-min` ou `h-max` para dimensioná-lo ao seu conteúdo e evitar alongamentos.

:::example {id="utilities/sizes/height-content" label="h-auto, h-fit, h-min e h-max"}
:::

### Frações da janela

As classes de `h-screen-1/4` para `h-screen-3/4` definem uma fração da altura da janela. Redimensione o visor verticalmente para ver as barras mudarem a altura.

:::example {id="utilities/sizes/height-screen" label="Frações da altura da janela"}
:::

### Largura da porta de visualização

Um prefixo de ponto de quebra aplica a classe a partir dessa largura da janela para cima. Alivie o visor para ver a barra crescer mais alto em `md` e mais alto novamente em `xl`.

:::example {id="utilities/sizes/height-responsive" label="Altura responsiva"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `h-auto` | `height: auto` | — |
| `h-1/2` | `height: 50%` | — |
| `h-1/3` | `height: 33.333333%` | — |
| `h-2/3` | `height: 66.666667%` | — |
| `h-1/4` | `height: 25%` | — |
| `h-3/4` | `height: 75%` | — |
| `h-1/5` | `height: 20%` | — |
| `h-2/5` | `height: 40%` | — |
| `h-3/5` | `height: 60%` | — |
| `h-4/5` | `height: 80%` | — |
| `h-1/6` | `height: 16.666667%` | — |
| `h-5/6` | `height: 83.333333%` | — |
| `h-full` | `height: 100%` | — |
| `h-screen` | `height: 100vh` | — |
| `h-screen-{value}` | `height: var(--sf-viewport-height-{value})` | `small`, `large`, `dynamic` |
| `h-screen-1/2` | `height: 50vh` | — |
| `h-screen-1/3` | `height: 33.333333vh` | — |
| `h-screen-2/3` | `height: 66.666667vh` | — |
| `h-screen-1/4` | `height: 25vh` | — |
| `h-screen-3/4` | `height: 75vh` | — |
| `h-{value}` | `height: -webkit-{value}-content; height: -moz-{value}-content; height: {value}-content` | `min`, `max`, `fit` |
| `h-px` | `height: 1px` | — |
| `h-0` | `height: 0` | — |
| `h-{value}` | `height: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

Veja o [Atualizar um projeto](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para este módulo os nomes de classes anteriores e suas substituições.

[Condições](/pt-br/guide/utilities/conditions/)Os prefixos da janela são `sm:`, `md:`, `lg:`, `xl:`, e `xxl:`. Os prefixos de estado não estão disponíveis. Por exemplo, `sm:h-auto`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam tokens de tema. Mudar um token afeta cada regra de classe, componente e tema que o usa. Defina o token no tema do seu projeto em vez de em um elemento individual. Veja o [Todos os tokens](/pt-br/guide/colour/all-tokens/) para a lista completa.

| Variável | Valor padrão |
|:---|:---|
| `--sf-viewport-height-small` | `100vh` |
| `--sf-viewport-height-large` | `100vh` |
| `--sf-viewport-height-dynamic` | `100vh` |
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

- Para uma barra, ícone ou visualização com uma altura específica, use uma classe de escala de tamanhos como `h-d6`. Veja o [escala de tamanho](/pt-br/guide/size-and-type/scales/#unidade-básica-e-escala-primitiva) para valores de passo.
- Dentro de um pai com uma altura especificada, use uma fração do `h-1/2` ao `h-5/6`, ou use o `h-full`.
- Use o padrão, `h-auto`, para a altura baseada em conteúdo. Em layouts flex e grid, use `h-fit`, `h-min` ou `h-max` quando o item se esticar de outra forma.
- `h-min` e `h-max` são os nomes preferidos. `h-content-min` e `h-content-max` produzem os mesmos valores.

```html
<div class="h-f0">
  <div class="h-1/2">Metade da altura do elemento pai</div>
</div>
```

### Altura da janela

`h-screen` é igual à altura da janela (`100vh`). Classes como o `h-screen-1/2` usam uma fração dessa altura. Nos navegadores móveis, a altura visível muda conforme a barra de endereço aparece ou desaparece. `h-screen-small`, `h-screen-large` e `h-screen-dynamic` usam variáveis temáticas para as alturas de vista pequenas, grandes e dinâmicas (`svh`, `lvh` e `dvh`). Os navegadores que não possuem essas unidades caem de volta para a altura da janela.

```html
<section class="h-screen-dynamic">Seção introdutória</section>
```

Se o conteúdo for mais alto do que a janela, definir uma altura mínima usando o [`min-h-screen`](/pt-br/utilities/sizes/min-height/).

### Altura responsiva

```html
<div class="h-d6 md:h-e6">Banner</div>
```

## Limitações

- Uma fração da altura do pai (`h-1/2`, `h-full`) requer um pai com uma altura especificada. Caso contrário, o conteúdo determina a altura do elemento.
- A altura inclui espaçamento interno e bordas porque o Framework aplica o `box-sizing: border-box` a todos os elementos.
- O conteúdo mais alto do que a altura especificada sobressai o elemento. Adicione um [Utilitário de sobrecarga](/pt-br/utilities/layout/overflow/) para rolá-lo ou clipá-lo.
- Esta família não suporta nem os prefixos de estado nem valores negativos.

## Veja também

- [Altura mínima](/pt-br/utilities/sizes/min-height/)
- [Altura máxima](/pt-br/utilities/sizes/max-height/)
- [Largura](/pt-br/utilities/sizes/width/)
- [Escala de tamanho](/pt-br/guide/size-and-type/scales/#unidade-básica-e-escala-primitiva)
- [Transbordamento](/pt-br/utilities/layout/overflow/)
