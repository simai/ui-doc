---
title: "Origem do fundo"
description: "Use a borda, o espaçamento interno ou o conteúdo como referência para posicionar e dimensionar a imagem de fundo."
---

# Origem do fundo

O `bg-origin-*` configura o `background-origin`, a área usada para posicionar e dimensionar a imagem de fundo. Use-a para iniciar uma imagem abaixo da borda ou alinha-a com o conteúdo acolchoado.

## Exemplo

Cada amostra tem uma borda traçada, um espaçamento interno e uma imagem não repetindo na parte superior esquerda. Apenas a origem muda.

:::example {id="utilities/background/background-origin" label="bg-origin-border, bg-origin-padding e bg-origin-content"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `bg-origin-border` | `background-origin: border-box` | — |
| `bg-origin-padding` | `background-origin: padding-box` | — |
| `bg-origin-content` | `background-origin: content-box` | — |

Condições ([como as condições funcionam](/pt-br/guide/utilities/conditions/)): largura da janela: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados: nenhum. Exemplo: `sm:bg-origin-border`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

| Classe | Origem do fundo |
| :--- | :--- |
| `bg-origin-border` | Límite exterior |
| `bg-origin-padding` | Borda interna (o padrão do navegador) |
| `bg-origin-content` | Límite de conteúdo |

A origem afeta imagens de fundo em vez de preencher cores. É mais visível com uma imagem não repetida ou um tamanho percentual: `bg-size-100` com `bg-origin-content` encaixa a largura da imagem na área de conteúdo.

```html
<div class="p-4 border-2 bg-origin-content bg-repeat-none bg-size-100"
     style="background-image: url(/images/pattern.svg)">…</div>
```

Um prefixo de ponto de quebra aplica-se a partir dessa largura para cima, por exemplo `md:bg-origin-border`.

## Limitações

- Para ver a imagem abaixo da borda, permita que o fundo pinte lá. Com `bg-clip-padding` ou `bg-clip-content`, `bg-origin-border` desloca a imagem, mas clipe a parte abaixo da borda.
- Esta família não tem prefixos de estado.

## Veja também

- [Recorte do fundo](/pt-br/utilities/background/background-clip/)
- [Posição do fundo](/pt-br/utilities/background/background-position/)
- [Tamanho do fundo](/pt-br/utilities/background/background-size/)
