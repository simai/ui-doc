---
title: "Flutuação"
description: "Faça uma imagem ou outro elemento flutuar no início ou no fim da linha para que o texto o contorne."
---

# Flutuação

As classes `float-*` definem `float`. O elemento sai do fluxo normal e vai para o início ou o fim da linha. O texto e os elementos em linha o contornam. Use esse recurso para imagens ou chamadas inseridas no meio do texto.

## Exemplo

### Direção flutuante

A etiqueta acima de cada exemplo mostra a classe aplicada à imagem.

:::example {id="utilities/layout/float" label="float-inline-start, float-inline-end e float-none"}
:::

### Flota em diferentes larguras da janela

Um prefixo de ponto de quebra aplica a classe a partir dessa largura da janela para cima. Redimensione o visor. Abaixo do `md`, a imagem fica acima do texto. No `md` e em mais largo, o texto envolve-o.

:::example {id="utilities/layout/float-responsive" label="float-none e md:float-inline-start"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `float-inline-end` | `float: inline-end` | — |
| `float-inline-start` | `float: inline-start` | — |
| `float-none` | `float: none` | — |

[Condições](/pt-br/guide/utilities/conditions/): a largura da janela — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados — nenhum. Exemplo: `sm:float-inline-end`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Lados lógicos

O `float-inline-start` flutua o elemento no início da linha, e o `float-inline-end` flutua no final. Estes são os cantos esquerdo e direito em um documento de esquerda para direita, e os cantos direito e esquerdo em um documento de direita para esquerda (`dir="rtl"`). Adicione margem no lado que está virado para o texto: `m-inline-end-*` para `float-inline-start` e `m-inline-start-*` para `float-inline-end`.

```html
<img class="float-inline-start w-e5 m-inline-end-2 m-bottom-1" src="photo.jpg" alt="Foto">
<p>O texto contorna o lado oposto da imagem e continua abaixo dela.</p>
```

### Flota apenas em telas mais amplas

Nas telas estreitas, um flutuador deixa muito pouco espaço para o texto. Mantenha o `float-none` como valor base e ative o flutuador no ponto de quebra desejado:

```html
<img class="float-none md:float-inline-start w-e8" src="photo.jpg" alt="Foto">
```

### O contêiner e o próximo bloco

Um elemento flutuante não contribui para a altura do pai. Aplica o [`flow-root`](/pt-br/utilities/layout/display/) no contêiner para encerrar o flutuador. Aplica uma classe [`clear-*`](/pt-br/utilities/layout/clear/) para o próximo bloco para fazê-lo começar abaixo do flutuador.

## Limitações

- O `float` não tem efeito sobre filhos diretos de contêineres flex e grid. Use o [flexionar](/pt-br/utilities/layout/display/) ou grid para colunas e elementos flutuantes para embrulhar o texto.
- Esta família não tem prefixos de estado.

## Veja também

- [Limpeza de elementos flutuantes](/pt-br/utilities/layout/clear/)
- [Modo de exibição](/pt-br/utilities/layout/display/)
- [Margem](/pt-br/utilities/indents/margin/)
