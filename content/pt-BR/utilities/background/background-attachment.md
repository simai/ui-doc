---
title: "Fixação do fundo"
description: "Escolha como uma imagem de fundo se move quando a página ou seu elemento rola."
---

# Fixação do fundo

`bg-scroll`, `bg-local` e `bg-fixed` configuram o `background-attachment`, ancorando o fundo para a caixa do elemento, seu conteúdo de rolagem ou a janela. Use-os para painéis removíveis com uma imagem de fundo ou mantendo um fundo fixo enquanto a página rola sobre ele.

## Exemplo

Role cada painel com a roda do mouse, um gesto de toque ou o teclado após pressionar a Aba para focar. O `bg-scroll` mantém o fundo ainda dentro do painel, o `bg-local` rola com o conteúdo e o `bg-fixed` ancora-o para o visor.

:::example {id="utilities/background/background-attachment" label="bg-scroll, bg-local e bg-fixed"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `bg-fixed` | `background-attachment: fixed` | — |
| `bg-local` | `background-attachment: local` | — |
| `bg-scroll` | `background-attachment: scroll` | — |

Condições ([como as condições funcionam](/pt-br/guide/utilities/conditions/)): largura da janela: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados: nenhum. Exemplo: `sm:bg-fixed`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Escolhendo um utilitário

| Classe | Quando o elemento Ìs rolar conteúdo | Quando a página rolar |
| :--- | :--- | :--- |
| `bg-scroll` | Fica parado | Move-se com o elemento |
| `bg-local` | Move-se com o conteúdo | Move-se com o elemento |
| `bg-fixed` | Fica parado | Fica fixada na janela |

O `bg-scroll` é o navegador padrão. Use-o para restaurar esse comportamento em um ponto de quebra mais amplo.

### Combinando tamanho e posição

Utilitários de anexo controlam ancoragem. Use o tamanho, posição e repetição dos utilitários para essas configurações. Forneça a imagem com `background-image` no CSS do projeto ou em um atributo `style`.

```html
<section class="bg-fixed bg-cover bg-center"
         style="background-image: url(/images/hero.jpg)">
  …
</section>
```

### Largura da porta de visualização

Um prefixo de ponto de quebra aplica-se a partir dessa largura para cima. Por exemplo, o `md:bg-fixed` permite um fundo fixo apenas em telas mais amplas.

```html
<section class="bg-scroll md:bg-fixed bg-cover">…</section>
```

## Limitações

- Os navegadores móveis frequentemente renderam `bg-fixed` como `bg-scroll`. Habilite o efeito em um ponto de quebra mais amplo.
- O `bg-fixed` pinta novamente o fundo como a página rola, o que pode atrasar páginas longas.
- Esta família não tem prefixos de estado.

## Veja também

- [Tamanho do fundo](/pt-br/utilities/background/background-size/)
- [Posição do fundo](/pt-br/utilities/background/background-position/)
- [Transbordamento](/pt-br/utilities/layout/overflow/)
