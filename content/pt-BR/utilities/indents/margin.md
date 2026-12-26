---
title: "Margem"
description: "Defina espaço em torno de um elemento em todos os lados, em um lado ou ao longo de um eixo. Use margens negativas ou automáticas quando necessário."
---

# Margem

As classes `m-*` configuram a propriedade `margin`, criando espaço entre um elemento e seus vizinhos ou suas bordas parentais. Use as margens para separar blocos, alinhar um elemento com uma borda usando o `auto`, ou puxar um elemento para fora com um valor negativo.

## Exemplo

### Escala espaçada

O bloco escuro está dentro do contorno traçado. A faixa de luz entre eles mostra a margem. Cada rótulo dá a classe aplicada ao bloco escuro.

:::example {id="utilities/indents/margin" label="m-0 até m-4"}
:::

### Um lado ou eixo

Use `m-top-*` e `m-bottom-*` para o topo e o fundo, `m-inline-start-*` e `m-inline-end-*` para o início e o fim de uma linha, e `m-inline-*` e `m-block-*` para ambas as extremidades do eixo em linha ou bloco.

:::example {id="utilities/indents/margin-sides" label="Lados e eixos"}
:::

### Inline inicial e final

Os lados `inline-start` e `inline-end` seguem a direção de texto. Com `dir="rtl"`, uma linha começa à direita e a margem de início também se move para lá.

:::example {id="utilities/indents/margin-direction" label="m-inline-start in LTR and RTL"}
:::

### Margem negativa

Um sinal de vantagem menos puxa o elemento para fora, sobre um bloco adjacente ou além da borda do pai.

:::example {id="utilities/indents/margin-negative" label="-m-top-3 e -m-inline-start-3"}
:::

### Margem automática

Uma margem `auto` absorve o espaço disponível em seu lado. Use-o para centrar um bloco de largura fixa ou empurrar um item flex para a extremidade.

:::example {id="utilities/indents/margin-auto" label="m-inline-auto, m-inline-start-auto e m-top-auto"}
:::

### Escala fixa

Classes como `m-a4` e `m-c4` usam a escala `--sf-a0` até `--sf-i9` e mantêm o mesmo tamanho em cada largura da janela.

:::example {id="utilities/indents/margin-ext" label="m-a4 até m-d0"}
:::

### Largura da porta de visualização

Um prefixo de ponto de quebra aplica-se a partir da largura especificada para cima. Redimensione a viewport: a margem em torno do bloco aumenta em `md`.

:::example {id="utilities/indents/margin-responsive" label="m-1 md:m-5"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `m-{value}` | `margin: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-top-{value}` | `margin-top: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-end-{value}` | `margin-inline-end: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-bottom-{value}` | `margin-bottom: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-start-{value}` | `margin-inline-start: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-{value}` | `margin-left: var(--sf-space-{value}); margin-right: var(--sf-space-{value}); margin-inline: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-block-{value}` | `margin-top: var(--sf-space-{value}); margin-bottom: var(--sf-space-{value}); margin-block: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-0` | `margin: calc(0rem - var(--sf-space-0))` | — |
| `-m-top-0` | `margin-top: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-end-0` | `margin-inline-end: calc(0rem - var(--sf-space-0))` | — |
| `-m-bottom-0` | `margin-bottom: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-start-0` | `margin-inline-start: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-0` | `margin-left: calc(0rem - var(--sf-space-0)); margin-right: calc(0rem - var(--sf-space-0)); margin-inline: calc(0rem - var(--sf-space-0))` | — |
| `-m-block-0` | `margin-top: calc(0rem - var(--sf-space-0)); margin-bottom: calc(0rem - var(--sf-space-0)); margin-block: calc(0rem - var(--sf-space-0))` | — |
| `-m-{value}` | `margin: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-top-{value}` | `margin-top: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-end-{value}` | `margin-inline-end: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-bottom-{value}` | `margin-bottom: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-start-{value}` | `margin-inline-start: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-{value}` | `margin-left: calc(0rem - var(--sf-space-{value})); margin-right: calc(0rem - var(--sf-space-{value})); margin-inline: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-block-{value}` | `margin-top: calc(0rem - var(--sf-space-{value})); margin-bottom: calc(0rem - var(--sf-space-{value})); margin-block: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Veja o [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para nomes antigos e suas substituições.

O [condições](/pt-br/guide/utilities/conditions/) suportado são os prefixos da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`, como em `sm:m-auto`. Esta família não tem variantes de estado.

As classes e variáveis vêm da CSS da versão e são atualizadas com ela.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-space-auto` | `auto` |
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

A escala principal, `m-0` até `m-8`, lê os símbolos `--sf-space-*`. Estes correspondem a `p-*`, `gap-*` e `space-*` e aumentam em `lg`, dando mais espaço para layouts amplos sem prefixos de ponto de quebra. Em telas estreitas, os passos em cada um destes pares compartilham um valor: `1/3` e `1/2`, `2` e `3`, e `5` e `6`.

Use a escala fixa (`m-a0` até `m-i9`) para combinar uma largura, altura ou raio na mesma escala em cada largura da janela. Inclui lados individuais e variantes negativas, mas não tem classes de eixos `m-inline-*` ou `m-block-*`.

### Lados

Use `inline-start` e `inline-end` para as margens horizontais, de modo que o mesmo marcado funcione em idiomas da direita para esquerda.

```html
<div class="m-bottom-3">Parágrafo com margem inferior</div>
<span class="m-inline-start-1">Ícone depois do texto</span>
<section class="m-block-4">Seção com margens superior e inferior</section>
```

### Centro e alinhamento da borda

```html
<div class="w-f4 m-inline-auto">Bloco centralizado</div>

<div class="flex gap-1">
  <a href="#">Seção</a>
  <a href="#">Seção</a>
  <button type="button" class="m-inline-start-auto">Entrar</button>
</div>
```

### Margem negativa

Use uma margem negativa para estender um elemento para o seu espaçamento interno pai, como com uma imagem de largura completa dentro de uma carta, ou para sobrepor elementos. Coloque o prefixo do ponto de quebra antes do sinal menos: `md:-m-top-2`.

```html
<div class="p-3">
  <img class="-m-inline-3 -m-top-3" src="cover.jpg" alt="">
  <p>Texto do cartão</p>
</div>
```

## Limitações

- O CSS inclui classes `auto` negativas, como `-m-auto`, `-m-top-auto` e `-m-inline-auto`. Seus valores são inválidos, por isso os navegadores descartam a declaração e a margem resultante é zero. Evite essas classes.
- Margens verticais entre blocos adjacentes no colapso normal do fluxo. O gap é igual à margem maior. Margens em contêineres flex e grid não colapsam.
- Esta família não tem prefixos de estado, como `hover:m-1`.

## Veja também

- [Espaçamento interno](/pt-br/utilities/indents/padding/)
- [Espaçamento entre elementos irmãos](/pt-br/utilities/indents/space/)
- [Modo de exibição](/pt-br/utilities/layout/display/)
