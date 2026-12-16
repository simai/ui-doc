---
title: "Largura da borda"
description: "Defina uma largura de borda de 0 a 10 pixels em todo o elemento, um eixo ou um lado."
---

# Largura da borda

As classes `border-{n}` definem o `border-width` para todos os lados, um eixo ou um lado. Use o `border-0`, `border-1` e `border-2` para as bordas e linhas de interface padrão. Os passos `3` até `10` estão disponíveis para casos especiais, como bordas decorativas.

## Exemplo

### Escala

Cada amostra lista a sua classe de largura por baixo.

:::example {id="utilities/border/border-width" label="border-0 … border-10"}
:::

### Lados e eixos

Uma classe lateral define a largura de um só lado.

:::example {id="utilities/border/border-width-sides" label="Larguras laterais e eixos"}
:::

### Largura da porta de visualização

Um prefixo da janela aplica a classe no ponto de paragem especificado e acima. Redimensione a visualização: a faixa começa sem uma borda, recebe uma borda fina em `md` e uma borda espessa em `xl`. Em telas estreitas, a carta tem linhas superiores e inferiores. A partir do `sm`, tem uma borda em todos os lados.

:::example {id="utilities/border/border-width-responsive" label="Largura responsiva"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `border-1` | `border-width: var(--sf-line--border)` | — |
| `border-2` | `border-width: var(--sf-line--indicator)` | — |
| `border-{value}` | `border-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-10` | `border-width: var(--sf-b0)` | — |
| `border-0` | `border-width: var(--sf-0)` | — |
| `border-top-1` | `border-top-width: var(--sf-line--border)` | — |
| `border-top-2` | `border-top-width: var(--sf-line--indicator)` | — |
| `border-top-{value}` | `border-top-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-top-10` | `border-top-width: var(--sf-b0)` | — |
| `border-top-0` | `border-top-width: var(--sf-0)` | — |
| `border-inline-end-1` | `border-inline-end-width: var(--sf-line--border)` | — |
| `border-inline-end-2` | `border-inline-end-width: var(--sf-line--indicator)` | — |
| `border-inline-end-{value}` | `border-inline-end-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-inline-end-10` | `border-inline-end-width: var(--sf-b0)` | — |
| `border-inline-end-0` | `border-inline-end-width: var(--sf-0)` | — |
| `border-bottom-1` | `border-bottom-width: var(--sf-line--border)` | — |
| `border-bottom-2` | `border-bottom-width: var(--sf-line--indicator)` | — |
| `border-bottom-{value}` | `border-bottom-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-bottom-10` | `border-bottom-width: var(--sf-b0)` | — |
| `border-bottom-0` | `border-bottom-width: var(--sf-0)` | — |
| `border-inline-start-1` | `border-inline-start-width: var(--sf-line--border)` | — |
| `border-inline-start-2` | `border-inline-start-width: var(--sf-line--indicator)` | — |
| `border-inline-start-{value}` | `border-inline-start-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-inline-start-10` | `border-inline-start-width: var(--sf-b0)` | — |
| `border-inline-start-0` | `border-inline-start-width: var(--sf-0)` | — |
| `border-x-1` | `border-inline-end-width: var(--sf-line--border); border-inline-start-width: var(--sf-line--border)` | — |
| `border-x-2` | `border-inline-end-width: var(--sf-line--indicator); border-inline-start-width: var(--sf-line--indicator)` | — |
| `border-x-{value}` | `border-inline-end-width: var(--sf-a{value}); border-inline-start-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-x-10` | `border-inline-end-width: var(--sf-b0); border-inline-start-width: var(--sf-b0)` | — |
| `border-x-0` | `border-inline-end-width: var(--sf-0); border-inline-start-width: var(--sf-0)` | — |
| `border-y-1` | `border-top-width: var(--sf-line--border); border-bottom-width: var(--sf-line--border)` | — |
| `border-y-2` | `border-top-width: var(--sf-line--indicator); border-bottom-width: var(--sf-line--indicator)` | — |
| `border-y-{value}` | `border-top-width: var(--sf-a{value}); border-bottom-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-y-10` | `border-top-width: var(--sf-b0); border-bottom-width: var(--sf-b0)` | — |
| `border-y-0` | `border-top-width: var(--sf-0); border-bottom-width: var(--sf-0)` | — |

Condições ([como as condições funcionam](/pt-br/guide/utilities/conditions/)): largura da janela: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados: nenhum. Exemplo: `sm:border-1`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-0` | `0` |

## Como usar

### Escala

| Classe | Largura em `1rem = 16px` |
| :--- | :--- |
| `border-0` | 0 |
| `border-1` até `border-9` | 1px até 9px em 1px passos |
| `border-10` | 10px |

A escala usa o `rem` e cresce com o tamanho da fonte root.

### Lados

| Padrão | Lados afetados |
| :--- | :--- |
| `border-top-{n}`, `border-bottom-{n}` | Lado superior ou inferior |
| `border-inline-start-{n}`, `border-inline-end-{n}` | Lado no início ou fim da linha |
| `border-x-{n}` | Ambos os lados do eixo horizontal |
| `border-y-{n}` | Lados superior e inferior |

### Cor e estilo

O núcleo dá a todos os elementos um estilo de borda sólido, por isso aplicar uma classe de largura desenha imediatamente uma linha. A borda usa a cor de texto até que você aplique uma classe [cor da borda](/pt-br/utilities/border/border-color/).

```html
<div class="border-1 border-outline-variant radius-surface p-3">Cartão</div>
<h2 class="border-bottom-2 border-primary">Seção</h2>
<blockquote class="border-inline-start-4 border-tertiary p-x-3">Citação</blockquote>
```

### Classe de fronteira Core

O `border` define a largura, cor e estilo juntos: `border: var(--sf-px) var(--sf-outline-variant) solid`. Isto desenha um bordo sólido de um pixel na cor da borda da superfície, adequado para cartões e painéis. A largura usa o `--sf-px` e permanece fixa à medida que o tamanho da fonte raiz muda. A classe suporta os prefixos da janela `sm:`, `md:`, `lg:`, e `xl:` e o prefixo de estado `hover:`.

Remova uma borda com o `border-none` da família [estilo borda](/pt-br/utilities/border/border-style/). Estabelece o `border-style: none` e não tem prefixos. Para limitar uma borda a telas estreitas, use um prefixo no próprio `border`.

```html
<div class="border radius-surface p-3">Cartão com borda</div>
<div class="md:border p-3">Borda a partir de md</div>
```

## Limitações

- Os lados horizontais usam nomes lógicos: `inline-start` e `inline-end` com os lados de interrupção na escrita direita- esquerda. Para navegadores sem suporte lógico de propriedade, a versão define os lados físicos com base em um atributo `dir="rtl"` do ancestral.
- O núcleo define o `box-sizing: border-box`, por isso a borda conta para o tamanho do elemento. Uma borda mais espessa deixa menos espaço para conteúdo.
- Esta família não tem prefixos de estado.

## Veja também

- [Cor da borda](/pt-br/utilities/border/border-color/)
- [Estilo da borda](/pt-br/utilities/border/border-style/)
- [Raio dos cantos](/pt-br/utilities/border/border-radius/)
- [Fronteiras](/pt-br/guide/size-and-type/borders-and-radii/#bordas)
