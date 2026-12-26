---
title: "Limpeza de elementos flutuantes"
description: "Posicione um bloco abaixo dos elementos flutuantes anteriores no lado escolhido."
---

# Limpeza de elementos flutuantes

As classes `clear-*` definem `clear`. O bloco começa abaixo dos elementos flutuantes anteriores no lado escolhido. Use-as para começar um novo bloco abaixo de uma [imagem flutuante](/pt-br/utilities/layout/float/) ou de um destaque lateral.

## Exemplo

Cada amostra coloca dois elementos flutuantes antes do bloco: um curto no início e um alto no final da linha. A etiqueta acima da amostra nomeia a classe do bloco.

:::example {id="utilities/layout/clear" label="clear-none, clear-inline-start, clear-inline-end e clear-both"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `clear-inline-start` | `clear: inline-start` | — |
| `clear-inline-end` | `clear: inline-end` | — |
| `clear-both` | `clear: both` | — |
| `clear-none` | `clear: none` | — |

[Condições](/pt-br/guide/utilities/conditions/): a largura da janela — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados — nenhum. Exemplo: `sm:clear-inline-start`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Escolha um lado

- `clear-inline-start` inicia o bloco abaixo com os elementos `float-inline-start`.
- `clear-inline-end` inicia o bloco abaixo com os elementos `float-inline-end`.
- O `clear-both` inicia o bloco abaixo de todos os elementos flutuantes.
- O `clear-none` permite que o bloco fique ao lado de elementos flutuantes. Use-o para sobrepor a compensação definida por outra classe ou em uma largura da janela mais estreita.

```html
<img class="float-inline-start w-e5 m-inline-end-2" src="photo.jpg" alt="Foto">
<p>O texto contorna a imagem.</p>
<h2 class="clear-both">A próxima seção começa abaixo da imagem</h2>
```

### Limpar nas larguras da janela selecionadas

Um prefixo da janela aplica-se à largura especificada e acima:

```html
<div class="clear-both md:clear-none"></div>
```

### Container com elementos flutuantes

Para conter elementos filhos flutuadas, adicione [`flow-root`](/pt-br/utilities/layout/display/) ao seu contêiner em vez de adicionar um bloco `clear-both` vazio no final.

## Limitações

- `clear-inline-start` define `clear: left` e `clear-inline-end` define `clear: right` independentemente da direção de texto. Em um documento direito- à- esquerda (`dir="rtl"`), estes lados não correspondem ao [`float-inline-start`](/pt-br/utilities/layout/float/) e ao `float-inline-end`. Use o `clear-both`.
- O `clear` não tem efeito sobre elementos filhos flex ou grid diretas, pois os elementos flutuantes não participam desses layouts.
- Esta família não tem prefixos de estado.

## Veja também

- [Flutuação](/pt-br/utilities/layout/float/)
- [Modo de exibição](/pt-br/utilities/layout/display/)
