---
title: "Margem de rolagem"
description: "Reserve espaço ao redor do elemento ao rolar até ele por âncora, por script ou por encaixe da rolagem."
---

# Margem de rolagem

As classes `scroll-m*` definem o `scroll-margin`, o espaço que o navegador deixa em torno de um alvo quando ele rola por um link de âncora, `scrollIntoView`, ou rolar em rastejamento. O elemento mantém a sua posição no layout. Use estas classes para seções abaixo de um cabeçalho ou cartas fixos que devem parar a curto prazo de uma borda de strip.

## Exemplo

Role ambas as faixas de lado. As suas cartas se arrastam para o início da faixa. Sem uma margem, a carta fica fluída contra a borda. Com o `scroll-m-inline-start-4`, a lacuna revela parte da carta anterior.

:::example {id="utilities/overscroll/scroll-margin" label="Espaço na posição de encaixe"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `scroll-m-{value}` | `scroll-margin: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-top-{value}` | `scroll-margin-top: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-inline-end-{value}` | `scroll-margin-inline-end: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-bottom-{value}` | `scroll-margin-bottom: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-inline-start-{value}` | `scroll-margin-inline-start: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-inline-{value}` | `scroll-margin-inline-end: var(--sf-space-{value}); scroll-margin-inline-start: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-block-{value}` | `scroll-margin-top: var(--sf-space-{value}); scroll-margin-bottom: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Para nomes de classe anteriores e suas substituições, consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes).

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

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

Escapar da barra em CSS como em `var(--sf-space-1\/4)`.

## Como usar

### Seção abaixo de um cabeçalho fixo

Um cabeçalho fixo pode obscurecer o início de um destino de âncora. Adicione uma margem de percurso superior para deixar espaço para ele:

```html
<header class="sticky top-0">…</header>
<section id="price" class="scroll-m-top-8">…</section>
```

### Lados e escala

| Padrão | Lado |
| :--- | :--- |
| `scroll-m-{value}` | Todos os lados |
| `scroll-m-top-{value}`, `scroll-m-bottom-{value}` | Superior ou inferior |
| `scroll-m-block-{value}` | Superior e inferior |
| `scroll-m-inline-start-{value}`, `scroll-m-inline-end-{value}` | Inline inicial e final |
| `scroll-m-inline-{value}` | Inline inicial e final |

Estes nomes seguem os utilitários da margem `m-*` regulares. Os formulários curtos `scroll-mt-*`, `scroll-mb-*` e `scroll-my-*` são nomes mais antigos na escala principal. Eles funcionam até 2027-01-01.

A escala principal usa os passos espaçamento `0`, `1/4`, `1/3`, `1/2` e `1` até `8`. Os seus símbolos `--sf-space-*` crescem em telas largas. A escala estendida usa símbolos de tamanho fixo `a0` até `i9`, incluindo classes negativas como `-scroll-m-*`. Ela não tem classes `scroll-my-*` ou `scroll-m-inline-*`.

```html
<div class="scroll-mt-c6">margem de rolagem de 2rem em qualquer largura de janela</div>
```

## Limitações

- A margem só se aplica quando se desloca para o alvo. Ela não afeta o layout ou os elementos vizinhos. Para as lacunas entre os elementos, consulte o [Margem](/pt-br/utilities/indents/margin/).
- `inline-start` e `inline-end` referem-se a lados lógicos. Eles mudam de lados na escrita direita- à- esquerda.
- Esta família não tem prefixos de ponto de quebra ou estado.

## Veja também

- [Espaçamento interno de rolagem](/pt-br/utilities/overscroll/scroll-padding/)
- [Alinhamento do encaixe da rolagem](/pt-br/utilities/overscroll/scroll-snap-align/)
- [Comportamento da rolagem](/pt-br/utilities/overscroll/overscroll-behavior-smooth/)
