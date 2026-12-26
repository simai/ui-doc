---
title: "Posição do fundo"
description: "Posicione uma imagem de fundo em um canto, lado ou no centro do seu elemento."
---

# Posição do fundo

As classes de posição configuram o `background-position`. Use-as para alinhar uma imagem que não se repita ou seja menor do que o elemento, ou para escolher a porção de uma imagem que permanece visível com o `bg-cover`.

## Exemplo

### Corners, lados e centro

A mesma imagem não repetida em nove posições. Cada amostra é rotulada com a sua classe.

:::example {id="utilities/background/background-position" label="Nove posições"}
:::

### Outros nomes

`bg-top` e `bg-bottom` centram a imagem na borda superior ou inferior. As classes que contêm `inline-start` ou `inline-end` produzem as mesmas posições que `left` e `right`.

:::example {id="utilities/background/background-position-names" label="bg-top, bg-bottom e as classes inline-start e inline-end"}
:::

### Largura da porta de visualização

Um prefixo de ponto de quebra aplica-se a partir dessa largura para cima. Redimensione a viewport: a imagem começa na parte superior esquerda, move-se para o centro em `md` e para a parte inferior direita em `xl`.

:::example {id="utilities/background/background-position-responsive" label="Posição por largura da janela"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `bg-bottom` | `background-position: bottom` | — |
| `bg-center` | `background-position: center` | — |
| `bg-center-top` | `background-position: center top` | — |
| `bg-center-bottom` | `background-position: center bottom` | — |
| `bg-inline-start` | `background-position: left` | — |
| `bg-inline-start-bottom` | `background-position: left bottom` | — |
| `bg-inline-start-top` | `background-position: left top` | — |
| `bg-inline-start-center` | `background-position: left center` | — |
| `bg-inline-end` | `background-position: right` | — |
| `bg-inline-end-bottom` | `background-position: right bottom` | — |
| `bg-inline-end-top` | `background-position: right top` | — |
| `bg-inline-end-center` | `background-position: right center` | — |
| `bg-top` | `background-position: top` | — |

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

Condições ([como as condições funcionam](/pt-br/guide/utilities/conditions/)): largura da janela: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados: nenhum. Exemplo: `sm:bg-bottom`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Escolhendo um utilitário

| Classes | Posição da imagem |
| :--- | :--- |
| `bg-left-top`, `bg-center-top`, `bg-right-top` | Borda superior: esquerda, centro, direita |
| `bg-left`, `bg-center`, `bg-right` | Centro vertical: esquerda, centro, direita |
| `bg-left-bottom`, `bg-center-bottom`, `bg-right-bottom` | Límite inferior: esquerda, centro, direita |
| `bg-top`, `bg-bottom` | Centrado na borda superior ou inferior |
| `bg-inline-start…`, `bg-inline-end…` | Equivalente a `bg-left…` e `bg-right…` |

### Mantenha o assunto visível

Com o `bg-cover`, as bordas da imagem podem ser recortadas. Posicione a imagem para manter o seu assunto visível, por exemplo, o topo de um retrato ou o fundo de uma paisagem.

```html
<div class="bg-cover bg-center-top h-f0"
     style="background-image: url(/images/portrait.jpg)"></div>
```

### Icone em um campo

Para colocar uma pequena imagem não repetida na borda de uma entrada:

```html
<input class="bg-repeat-none bg-right bg-size-b6 p-x-2"
       style="background-image: url(/icons/search.svg)">
```

## Limitações

- `bg-inline-start…` e `bg-inline-end…` usam `left` e `right` físicos e não se espelham em layouts de direita a esquerda.
- Esta família não tem prefixos de estado.

## Veja também

- [Tamanho do fundo](/pt-br/utilities/background/background-size/)
- [Repetição do fundo](/pt-br/utilities/background/background-repeat/)
- [Origem do fundo](/pt-br/utilities/background/background-origin/)
