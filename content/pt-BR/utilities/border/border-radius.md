---
title: "Raio dos cantos"
description: "Arredonde todos os cantos, os cantos de um lado ou um único canto com a escala de raios ou um token semântico."
---

# Raio dos cantos

As classes `radius-*` definem o `border-radius` para um elemento inteiro, um lado ou um canto usando a escala de raio Framework. Use-as para sobrepor um raio de papel do elemento ou dar um bloqueio personalizado de página aos mesmos cantos arredondados que os componentes.

## Exemplo

### Escala

A escala é executada de cantos quadrados para círculos. Cada amostra lista a sua classe de raio abaixo.

:::example {id="utilities/border/border-radius" label="Escala de raios"}
:::

### Radius semânticos

Controle as rodadas `radius-ui`, enquanto as rodadas `radius-surface` são bloqueadas. Um controle aninhado tem um raio menor do que o bloco que a contém.

:::example {id="utilities/border/border-radius-semantic" label="Radius e pseudônimo semânticos"}
:::

### Lados

Uma classe lateral redobra ambos os cantos de um lado e deixa os outros quadrados.

:::example {id="utilities/border/border-radius-sides" label="Rodo um lado"}
:::

### Cantos

Uma classe de canto roda um único canto. O lado horizontal usa uma direção lógica, por isso o canto muda os lados na escrita direita- à- esquerda.

:::example {id="utilities/border/border-radius-corners" label="Roda um canto"}
:::

### Largura da porta de visualização

Um prefixo da janela aplica a classe no ponto de paragem especificado e acima. Redimensione a visualização: a faixa tem cantos quadrados em telas estreitas, cantos arredondados do `md` e uma forma de pílula do `xl`.

:::example {id="utilities/border/border-radius-responsive" label="Raio responsivo"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `radius-{value}` | `border-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-ui` | `border-radius: var(--sf-radius--ui)` | — |
| `radius-surface` | `border-radius: var(--sf-radius--surface)` | — |
| `radius-top-{value}` | `border-start-start-radius: var(--sf-radius-{value}); border-start-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-{value}` | `border-end-start-radius: var(--sf-radius-{value}); border-end-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-inline-start-{value}` | `border-start-start-radius: var(--sf-radius-{value}); border-end-start-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-inline-end-{value}` | `border-start-end-radius: var(--sf-radius-{value}); border-end-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-inline-start-{value}` | `border-start-start-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-inline-end-{value}` | `border-start-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-inline-start-{value}` | `border-end-start-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-inline-end-{value}` | `border-end-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-ui` | `border-start-start-radius: var(--sf-radius--ui); border-start-end-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-ui` | `border-end-start-radius: var(--sf-radius--ui); border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-inline-start-ui` | `border-start-start-radius: var(--sf-radius--ui); border-end-start-radius: var(--sf-radius--ui)` | — |
| `radius-inline-end-ui` | `border-start-end-radius: var(--sf-radius--ui); border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-top-inline-start-ui` | `border-start-start-radius: var(--sf-radius--ui)` | — |
| `radius-top-inline-end-ui` | `border-start-end-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-inline-start-ui` | `border-end-start-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-inline-end-ui` | `border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-top-surface` | `border-start-start-radius: var(--sf-radius--surface); border-start-end-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-surface` | `border-end-start-radius: var(--sf-radius--surface); border-end-end-radius: var(--sf-radius--surface)` | — |
| `radius-inline-start-surface` | `border-start-start-radius: var(--sf-radius--surface); border-end-start-radius: var(--sf-radius--surface)` | — |
| `radius-inline-end-surface` | `border-start-end-radius: var(--sf-radius--surface); border-end-end-radius: var(--sf-radius--surface)` | — |
| `radius-top-inline-start-surface` | `border-start-start-radius: var(--sf-radius--surface)` | — |
| `radius-top-inline-end-surface` | `border-start-end-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-inline-start-surface` | `border-end-start-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-inline-end-surface` | `border-end-end-radius: var(--sf-radius--surface)` | — |

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

Condições ([como as condições funcionam](/pt-br/guide/utilities/conditions/)): largura da janela: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados: nenhum. Exemplo: `sm:radius-0`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-radius-0` | `var(--sf-a0)` |
| `--sf-radius-1/3` | `0.125rem; a partir de lg: var(--sf-a2)` |
| `--sf-radius-1/2` | `0.25rem; a partir de lg: var(--sf-a4)` |
| `--sf-radius-1` | `var(--sf-a8)` |
| `--sf-radius-2` | `var(--sf-b2); a partir de lg: var(--sf-b6)` |
| `--sf-radius-3` | `var(--sf-b6); a partir de lg: var(--sf-c2)` |
| `--sf-radius-4` | `var(--sf-c2); a partir de lg: var(--sf-c6)` |
| `--sf-radius--ui` | `var(--sf-radius-1\/2)` |
| `--sf-radius--surface` | `var(--sf-radius-1)` |
| `--sf-radius-square` | `0` |
| `--sf-radius-rounded` | `1000px` |

Escapar da barra em um nome de variável CSS: `var(--sf-radius-1\/3)`.

## Como usar

### Escala

Os quatro primeiros passos têm o mesmo valor em cada largura da janela. Começando com `radius-2`, os cantos ficam mais redondos no `lg` e acima.

| Classe | Toque | Abaixo do `lg` | A partir do `lg` |
| :--- | :--- | ---: | ---: |
| `radius-0` | `--sf-radius-0` | 0 | 0 |
| `radius-1/3` | `--sf-radius-1\/3` | 2px | 2px |
| `radius-1/2` | `--sf-radius-1\/2` | 4px | 4px |
| `radius-1` | `--sf-radius-1` | 8px | 8px |
| `radius-2` | `--sf-radius-2` | 12px | 16px |
| `radius-3` | `--sf-radius-3` | 16px | 24px |
| `radius-4` | `--sf-radius-4` | 24px | 32px |
| `radius-rounded` | `--sf-radius-rounded` | 1000px | 1000px |

Estes valores assumem `1rem = 16px`. A escala usa `rem`, para que os cantos cresçam com o tamanho da fonte root.

### Radius semânticos

Escolha estas classes por propósito. Cada uma recebe seu valor da escala de raios.

| Classe | Toque | Valor | Usar |
| :--- | :--- | :--- | :--- |
| `radius-ui` | `--sf-radius--ui` | `radius-1/2` (4px) | Controle pequeno, como um campo, botão ou caixa de seleção |
| `radius-surface` | `--sf-radius--surface` | `radius-1` (8px) | Bloqueio grande, como uma carta, painel ou modal |

Um componente padrão já usa o seu raio semântico. Adicione uma classe de raio para sobrepor esse valor a um determinado elemento.

```html
<section class="bg-surface-container p-3 radius-surface">
  <div class="bg-surface p-2 radius-ui">Bloco aninhado</div>
</section>
```

### Lados e cantos

Cada passo de escala e raio semântico tem variantes laterais e de uma única corna. Os lados horizontais usam os nomes lógicos `inline-start` e `inline-end`, para que eles mudem os lados na escrita direita- à esquerda.

| Padrão | Corners arredondados |
| :--- | :--- |
| `radius-top-{value}` | Ambos os cantos superiores |
| `radius-bottom-{value}` | Ambos os cantos inferiores |
| `radius-inline-start-{value}` | Ambos os cantos no início da linha |
| `radius-inline-end-{value}` | Ambos os cantos no final da linha |
| `radius-top-inline-start-{value}` | Ponto superior no início da linha |
| `radius-top-inline-end-{value}` | Ponto superior no final da linha |
| `radius-bottom-inline-start-{value}` | Corner inferior no início da linha |
| `radius-bottom-inline-end-{value}` | Corner inferior no final da linha |

Rode o topo do cabeçalho da carta e o fundo do pé de rodapé para combinar com os cantos da carta:

```html
<div class="radius-top-surface">Cabeçalho do cartão</div>
<div class="radius-bottom-surface">Rodapé do cartão</div>
```

### Outros nomes

- O `radius-square` é equivalente ao `radius-0`.

As classes `radius-round` e `radius-default` foram removidas. Substitua o `radius-round` por `radius-rounded`. Substitui o `radius-default` por `radius-surface` para um bloco ou `radius-ui` para um controle.

## Limitações

- As classes laterais e de canto usam propriedades lógicas como `border-start-start-radius`. Para navegadores sem suporte, a versão define cantos físicos com base em um atributo `dir="rtl"` do ancestral.
- Os cantos arredondados não clipe o conteúdo. Se uma imagem ou fundo infantil se estender além deles, adicione `overflow-hidden` ao elemento arredondado.
- Esta família não tem prefixos de estado. O raio permanece o mesmo ao passar o ponteiro e foco.

## Veja também

- [Largura da borda](/pt-br/utilities/border/border-width/)
- [Cor da borda](/pt-br/utilities/border/border-color/)
- [Fronteiras](/pt-br/guide/size-and-type/borders-and-radii/#bordas)
