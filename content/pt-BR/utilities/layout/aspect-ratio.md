---
title: "Proporção"
description: "Mantenha uma proporção fixa entre largura e altura, como 1:1 ou 16:9."
---

# Proporção

As classes `aspect-{width}x{height}` configuram o `aspect-ratio` para que o navegador calcule uma dimensão da outra. Use-as para imagens, vídeos, cartões e textos de exemplo que devem manter a sua forma em qualquer largura disponível.

## Exemplo

### Razões quadrada e paisagem

Todas as amostras têm a mesma largura. Apenas a classe determina a altura. O rótulo acima de cada amostra identifica a sua classe.

:::example {id="utilities/layout/aspect-ratio" label="Razões"}
:::

### Proporção por largura da janela

Um prefixo da janela aplica-se à largura especificada e acima. Redimensione a viewport: a região está quadrada abaixo do `sm` e 16:9 do `sm` para cima.

:::example {id="utilities/layout/aspect-ratio-responsive" label="aspect-1x1 e sm:aspect-16x9"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `aspect-1x1` | `aspect-ratio: 1 / 1` | — |
| `aspect-4x3` | `aspect-ratio: 4 / 3` | — |
| `aspect-3x2` | `aspect-ratio: 3 / 2` | — |
| `aspect-16x9` | `aspect-ratio: 16 / 9` | — |
| `aspect-21x9` | `aspect-ratio: 21 / 9` | — |
| `aspect-3x4` | `aspect-ratio: 3 / 4` | — |
| `aspect-auto` | `aspect-ratio: auto` | — |

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

[Condições](/pt-br/guide/utilities/conditions/): a largura da janela — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados — nenhum. Exemplo: `sm:aspect-1x1`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Definir uma dimensão e calcular a outra

Defina a largura, por exemplo com o `w-full`, e deixe a altura automática para que o navegador possa calculá-la. Para imagens e vídeos, adicione o [`object-cover`](/pt-br/utilities/objects/object-fit/) para preencher a área sem distorção.

```html
<img class="w-full aspect-1x1 object-cover" src="avatar.jpg" alt="Avatar">
<video class="w-full aspect-16x9" controls></video>
```

### Escolha uma proporção

- `aspect-1x1` para avatares, ícones e cartões de catálogo.
- `aspect-4x3` e `aspect-3x2` para fotos de paisagem.
- `aspect-16x9` para vídeos e capas.
- `aspect-21x9` para banners e tiras largas.
- `aspect-3x4` para retratos e capas de livros.
- `aspect-auto` para limpar uma relação, por exemplo em uma tela estreita.

As proporções correspondem às das imagens. O legado `aspect-1x2`, `aspect-2x1`, `aspect-2x3`, `aspect-3x1`, `aspect-4x1` e `aspect-9x16` funcionam até 2027-01-01.

### Razões diferentes em larguras diferentes da janela

```html
<div class="w-full aspect-1x1 sm:aspect-16x9"></div>
```

## Limitações

- Se tanto a largura quanto a altura estiverem definidas, a razão não tem efeito. O `aspect-ratio` calcula apenas uma dimensão automática.
- O conteúdo mais alto do que a altura calculada estende o elemento. Para preservar a relação, adicione [`overflow-hidden`](/pt-br/utilities/layout/overflow/) ou [`min-h-0`](/pt-br/utilities/sizes/min-height/).
- Os utilitários oferecem um conjunto fixo de razões. Defina o `aspect-ratio` no CSS do projeto para outra razão.

## Veja também

- [Ajuste do objeto](/pt-br/utilities/objects/object-fit/)
- [Largura](/pt-br/utilities/sizes/width/)
- [Altura](/pt-br/utilities/sizes/height/)
