---
title: "Altura máxima"
description: "Limitar a altura de um elemento usando a escala de tamanho, a altura de seu pai, a altura da janela ou o conteúdo."
---

# Altura máxima

As classes de altura máxima configuram o `max-height`. Um elemento cresce com o seu conteúdo até o limite especificado. Use estas classes para listas, painéis e menus suspensos recorrentes que precisam de um limite de altura.

## Exemplos

### Escala de tamanho

As classes de `max-h-a0` a `max-h-i9` estabelecem um limite da escala de tamanho. O exemplo usa o `overflow-auto` para que uma lista seja mais alta do que os seus pergaminhos de limite.

:::example {id="utilities/sizes/max-height" label="Limites da escala de tamanho"}
:::

### Altura dos pais e zero

O contorno traçado marca um pai com altura `h-e6`. Sem um limite, a lista se estende para além do pai. Com o `max-h-full`, ele rola dentro do pai. Par `max-h-0` com o `overflow-hidden` para esconder todo o conteúdo.

:::example {id="utilities/sizes/max-height-full" label="max-h-full e max-h-0"}
:::

### Largura da porta de visualização

Um prefixo de ponto de quebra aplica a classe a partir dessa largura da janela para cima. Alivie o visor para ver a lista crescer mais alto em `md`.

:::example {id="utilities/sizes/max-height-responsive" label="Limites de resposta"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `max-h-full` | `max-height: 100%` | — |
| `max-h-screen` | `max-height: 100vh` | — |
| `max-h-min` | `max-height: -webkit-min-content; max-height: -moz-min-content; max-height: min-content` | — |
| `max-h-max` | `max-height: -webkit-max-content; max-height: -moz-max-content; max-height: max-content` | — |
| `max-h-fit` | `max-height: -webkit-fit-content; max-height: -moz-fit-content; max-height: fit-content` | — |
| `max-h-px` | `max-height: 1px` | — |
| `max-h-0` | `max-height: 0` | — |
| `max-h-{value}` | `max-height: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

[Condições](/pt-br/guide/utilities/conditions/)Os prefixos da janela são `sm:`, `md:`, `lg:`, `xl:`, e `xxl:`. Os prefixos de estado não estão disponíveis. Por exemplo, `sm:max-h-full`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam tokens de tema. Mudar um token afeta cada regra de classe, componente e tema que o usa. Defina o token no tema do seu projeto em vez de em um elemento individual. Veja o [Todos os tokens](/pt-br/guide/colour/all-tokens/) para a lista completa.

| Variável | Valor padrão |
|:---|:---|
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

- Para uma lista ou painel de rolagem, combine um limite de escala de tamanho com o `overflow-auto`.
- Use o `max-h-full` para um bloco dentro de um pai com uma altura especificada.
- Para manter um bloco como um conteúdo de diálogos dentro da altura da janela, use o `max-h-screen`.
- Use `max-h-min`, `max-h-max` ou `max-h-fit` para cobrir a altura do conteúdo quando um elemento se esticar, como em uma disposição flexível ou de grade.
- Use o `max-h-px` para reduzir um elemento a um pixel ou `max-h-0` para reduzi-lo a zero.

```html
<ul class="max-h-f0 overflow-auto">
  <li>…</li>
</ul>

<div class="max-h-screen overflow-auto">Conteúdo da caixa de diálogo</div>
```

### Limites de resposta

```html
<div class="max-h-e0 md:max-h-f0 overflow-auto">…</div>
```

## Limitações

- Um limite de altura por si só não rola ou clipe conteúdo. Sem um [Utilitário de sobrecarga](/pt-br/utilities/layout/overflow/), o conteúdo se estende para além do elemento.
- O `max-h-full` requer um pai com uma altura especificada.
- `max-h-screen` é igual à altura da janela (`100vh`). Nos navegadores móveis, isso pode exceder a área visível enquanto a barra de endereço é exibida.
- A altura mínima tem prioridade sobre a altura máxima.
- Esta família não suporta nem os prefixos de estado nem valores negativos.

## Veja também

- [Altura](/pt-br/utilities/sizes/height/)
- [Altura mínima](/pt-br/utilities/sizes/min-height/)
- [Transbordamento](/pt-br/utilities/layout/overflow/)
- [Escala de tamanho](/pt-br/guide/size-and-type/scales/#unidade-básica-e-escala-primitiva)
