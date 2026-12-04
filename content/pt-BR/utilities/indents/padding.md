---
title: "Espaçamento interno"
description: "Defina o espaço entre o conteúdo e um elemento em todos os lados, de um lado ou ao longo de um eixo."
---

# Espaçamento interno

As classes `p-*` definem o `padding`, o espaço entre o conteúdo e a borda de um elemento. O fundo cobre este espaço, e a borda o encerra. Use o espaçamento interno em cartas, botões, células e outros blocos que precisam de espaço entre o conteúdo e a borda.

## Exemplo

### Escala espaçada

O quadro traçado é o elemento com a classe de espaçamento interno. O bloco escuro é o seu conteúdo. A faixa de luz entre eles mostra o espaçamento interno.

:::example {id="utilities/indents/padding" label="p-0 até p-4"}
:::

### Um lado ou eixo

Use `p-top-*` e `p-bottom-*` para o topo e o fundo, `p-inline-start-*` e `p-inline-end-*` para o início e o fim de uma linha, e `p-x-*` e `p-y-*` para ambas as extremidades do eixo em linha ou bloco.

:::example {id="utilities/indents/padding-sides" label="Lados e eixos"}
:::

### Inline inicial e final

Os lados `inline-start` e `inline-end` seguem a direção de texto. Com `dir="rtl"`, uma linha começa à direita e o espaçamento interno inicial também se move para lá.

:::example {id="utilities/indents/padding-direction" label="p-inline-start in LTR and RTL"}
:::

### Escala fixa

Classes como `p-a4` e `p-c4` usam a escala `--sf-a0` até `--sf-i9` e mantêm o mesmo tamanho em cada largura da janela.

:::example {id="utilities/indents/padding-ext" label="p-a4 até p-d0"}
:::

### Largura da porta de visualização

Um prefixo de ponto de quebra aplica-se a partir da largura especificada para cima. Redimensione a viewport: o espaçamento interno dentro do quadro aumenta em `md`.

:::example {id="utilities/indents/padding-responsive" label="p-1 md:p-5"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `p-{value}` | `padding: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-top-{value}` | `padding-top: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-inline-end-{value}` | `padding-inline-end: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-bottom-{value}` | `padding-bottom: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-x-{value}` | `padding-inline-start: var(--sf-space-{value}); padding-inline-end: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-y-{value}` | `padding-top: var(--sf-space-{value}); padding-bottom: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-inline-start-{value}` | `padding-inline-start: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Veja o [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para nomes antigos e suas substituições.

O [condições](/pt-br/guide/utilities/conditions/) suportado são os prefixos da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`, como em `sm:p-0`. Esta família não tem variantes de estado.

As classes e variáveis vêm da CSS da versão e são atualizadas com ela.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; a partir de lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; a partir de lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; a partir de lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); a partir de lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); a partir de lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); a partir de lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); a partir de lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); a partir de lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); a partir de lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); a partir de lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); a partir de lg: var(--sf-e0)` |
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

Escape de barras em nomes de variáveis CSS, como em `var(--sf-space-1\/4)`.

## Como usar

### Escolhendo uma escala

A escala principal, `p-0` até `p-8`, lê os símbolos `--sf-space-*`. Estes correspondem a `m-*`, `gap-*` e `space-*` e aumentam em `lg`. Em telas estreitas, os passos em cada um destes pares compartilham um valor: `1/3` e `1/2`, `2` e `3`, e `5` e `6`.

Use a escala fixa (`p-a0` até `p-i9`) para combinar com outro tamanho na mesma escala em cada largura da janela. Inclui classes `p-{size}` e individuais para todos os quatro lados, mas não classes de eixos `p-x-*` ou `p-y-*`.

### Lados

Use `inline-start`, `inline-end` ou `p-x-*` para acolchoar horizontalmente, de modo que o mesmo markup funcione em idiomas da direita para esquerda.

```html
<div class="p-2">Cartão</div>
<button type="button" class="p-x-3 p-y-1">Botão</button>
<div class="p-top-4 p-inline-end-1/2">Lados diferentes</div>
<div class="p-e2">Espaçamento interno da escala fixa</div>
```

### Recolhimento responsivo

```html
<section class="p-2 md:p-4">
  Compacto em telas estreitas, mais espaçoso a partir de md
</section>
```

## Limitações

- O espaçamento interno não pode ser negativo.
- Esta família não tem prefixos de estado, como `hover:p-1`.

## Veja também

- [Margem](/pt-br/utilities/indents/margin/)
- [Espaçamento entre elementos irmãos](/pt-br/utilities/indents/space/)
