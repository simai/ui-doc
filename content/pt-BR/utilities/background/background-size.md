---
title: "Tamanho do fundo"
description: "Dimensione a imagem de fundo para cobrir a área, caber por inteiro ou usar uma largura da escala."
---

# Tamanho do fundo

`bg-auto`, `bg-cover`, `bg-contain` e `bg-size-*` configuram o `background-size`. Use o `bg-cover` para capas que ocupam toda a área, o `bg-contain` para mostrar uma imagem inteira e o `bg-size-*` para uma largura exata de telha ou ícone.

## Exemplo

### Palavras-chave

O `bg-auto` usa o tamanho intrínseco da imagem. O `bg-cover` preenche o elemento e clipe o excesso. O `bg-contain` mostra a imagem inteira, deixando espaço ao redor dela conforme necessário.

:::example {id="utilities/background/background-size" label="bg-auto, bg-cover e bg-contain"}
:::

### Percentagens e passos de escala

O `bg-size-{percentage}` define a largura da imagem como uma percentagem da largura do elemento. O `bg-size-{step}` define a largura da escala de tamanhos. A altura segue a proporção da imagem.

:::example {id="utilities/background/background-size-scale" label="bg-size-25 … bg-size-100, bg-size-e0, bg-size-f0"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `bg-auto` | `background-size: auto` | — |
| `bg-cover` | `background-size: cover` | — |
| `bg-contain` | `background-size: contain` | — |

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

Condições ([como as condições funcionam](/pt-br/guide/utilities/conditions/)): largura da janela: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados: nenhum. Exemplo: `sm:bg-auto`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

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

### Escolhendo um utilitário

| Classe | Comportamento |
| :--- | :--- |
| `bg-auto` | Tamanho de imagem intrínseco (o padrão do navegador) |
| `bg-cover` | Preencha o elemento, recortando as bordas da imagem conforme necessário |
| `bg-contain` | Encaixe a imagem inteira dentro do elemento, deixando espaço se necessário |
| `bg-size-0` … `bg-size-100` | Largura como porcentagem da largura do elemento |
| `bg-size-a0` … `bg-size-i9` | Largura da escala de tamanho |

### Imagem de cobertura

```html
<div class="bg-cover bg-center h-f8"
     style="background-image: url(/images/cover.jpg)"></div>
```

### Telha padrão

Use um passo de escala para definir o intervalo de repetição do azulejo independentemente do tamanho do arquivo fonte:

```html
<div class="bg-repeat bg-size-c6" style="background-image: url(/images/tile.svg)"></div>
```

### Largura da porta de visualização

Um prefixo de ponto de quebra aplica-se à sua largura e acima: o `bg-contain md:bg-cover` mostra a imagem inteira nas telas estreitas e preenche o bloco em telas mais amplas.

## Limitações

- O `bg-size-*` define uma dimensão, largura. Estas classes não definem a altura de forma independente.
- A escala `bg-size-a0` até `bg-size-i9` usa `rem` e cresce com o tamanho da fonte raiz.
- Esta família não tem prefixos de estado.

## Veja também

- [Posição do fundo](/pt-br/utilities/background/background-position/)
- [Repetição do fundo](/pt-br/utilities/background/background-repeat/)
- [Origem do fundo](/pt-br/utilities/background/background-origin/)
