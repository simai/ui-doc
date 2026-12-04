---
title: "Repetição do fundo"
description: "Escolha se uma imagem de fundo se repete horizontalmente, verticalmente, em ambas as direções, ou não."
---

# Repetição do fundo

`bg-repeat*` configura o `background-repeat`. Use estas classes para repetir um azulejo ou exibir uma única imagem sem repetição.

## Exemplo

As amostras usam o mesmo azulejo. Sua largura não se divide uniformemente na largura da amostra. `bg-repeat` clipe as peças de borda, `bg-repeat-space` espaços de azulejos inteiros separados e `bg-repeat-round` escale-as.

:::example {id="utilities/background/background-repeat" label="Repetir as classes"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `bg-repeat` | `background-repeat: repeat` | — |
| `bg-repeat-none` | `background-repeat: no-repeat` | — |
| `bg-repeat-x` | `background-repeat: repeat-x` | — |
| `bg-repeat-y` | `background-repeat: repeat-y` | — |
| `bg-repeat-round` | `background-repeat: round` | — |
| `bg-repeat-space` | `background-repeat: space` | — |

Condições ([como as condições funcionam](/pt-br/guide/utilities/conditions/)): largura da janela: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados: nenhum. Exemplo: `sm:bg-repeat`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Escolhendo um utilitário

| Classe | Comportamento de inclinação |
| :--- | :--- |
| `bg-repeat` | Repetir em ambos os eixos, recortando as telhas de borda (o padrão do navegador) |
| `bg-repeat-x` | Uma linha horizontal |
| `bg-repeat-y` | Uma coluna vertical |
| `bg-repeat-none` | Uma imagem sem repetição |
| `bg-repeat-space` | Telhas inteiras com lacunas iguais |
| `bg-repeat-round` | Telhas inteiras escaladas para preencher o elemento |

### Imagem única

Para uma ilustração ou ícone, combine `bg-repeat-none` com classes de posição e tamanho:

```html
<div class="bg-repeat-none bg-center bg-contain h-f0"
     style="background-image: url(/images/empty-state.svg)"></div>
```

Um prefixo de ponto de quebra aplica-se a partir dessa largura para cima, por exemplo `md:bg-repeat-none`.

## Limitações

- Se uma imagem for maior que o elemento, `bg-repeat` e `bg-repeat-space` produzem um único azulejo cortado.
- Esta família não tem prefixos de estado.

## Veja também

- [Tamanho do fundo](/pt-br/utilities/background/background-size/)
- [Posição do fundo](/pt-br/utilities/background/background-position/)
- [Padrão de fundo](/pt-br/utilities/background/background-pattern/)
