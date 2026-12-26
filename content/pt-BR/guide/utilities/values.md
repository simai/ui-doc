---
title: "Valores"
description: "A última parte de um nome de utilitário especifica o seu valor. Cada propriedade suporta o seu próprio conjunto de valores."
---

# Valores

O valor é a última parte de um nome de utilitário. Diferentes propriedades suportam diferentes famílias de valores. Por exemplo, um número pode representar um passo de espaçamento, uma percentagem ou um ângulo, dependendo da propriedade.

## Escala de espaçamento da interface

A escala inclui `0`, `1/4`, `1/3`, `1/2` e `1` até `8`. Utilitários espaciais e de lacunas (`p-`, `m-`, `gap-`, `space-x-`) aceitam passos na escala semântica. Cada passo refere um token `--sf-space-*`:

```css
.p-2 { padding: var(--sf-space-2); }
```

Estes valores são **proporcionais**. A sua posição na escala é importante: `2` é maior do que `1`, e `1/2` é menor do que `1`. Os tamanhos dos componentes usam a mesma escala. Os passos fracionais dão-lhe lacunas menores, e os passos inteiros dão-lhe maiores. Veja [Passos proporcionais](/pt-br/guide/size-and-type/scales/#níveis-proporcionais) e [Escala espaçada](/pt-br/guide/size-and-type/spacing/#escala-de-espaçamento).

Os valores dos tokens adaptam-se ao dispositivo. Numa tela estreita, o `--sf-space-1` é igual ao `--sf-b2`. No `lg` e acima, ele é igual ao `--sf-b6`. A mesma classe `p-1` portanto lhe dá mais espaçamento interno em telas maiores. Para espaçamento típico da interface, a escala muitas vezes controla a mudança sem uma condição de largura (ver [Modos para celulares e computadores](/pt-br/guide/utilities/conditions/#modos-para-celulares-e-computadores)). O [tabela de valores espaçando](/pt-br/guide/size-and-type/spacing-scale/) lista cada passo no móvel e desktop.

O tamanho do texto funciona da mesma forma. As classes `text-1` até `text-12` e as classes fracionadas `text-1/4` até `text-1/2` obtêm o tamanho da fonte e a altura da linha dos tokens de texto. Veja o [Tipografia](/pt-br/guide/size-and-type/typography/).

## Valores absolutos de `a0` a `i9`

Para um tamanho específico, use a escala de tamanho base. Cada valor combina uma letra de intervalo e um dígito, do `a0` ao `i9`, e refere um primitivo do `--sf-a0` ao `--sf-i9`, expresso em `rem`.

```html
<div class="w-c4 h-b8">…</div>
<div class="p-b4">…</div>
```

As utilitários de tamanho, espaçamento, posicionamento e tradução aceitam valores absolutos, como em `p-a4`, `m-top-b2`, `top-c0` e `translate-x-a8`. Use-os para dimensões fixas, como um ícone, um avatar ou uma coluna de largura fixa. Para espaçamento geral da interface, prefira o [Escala de interface intercalar](#escala-de-espaçamento-da-interface), que se adapta ao dispositivo.

O valor especial `px` dá-lhe um pixel CSS para uma linha de cabelo (`h-px`). Utilitários não aceitam outros valores de pixel. As medições de pixels nas tabelas de referência assumem o `1rem = 16px` e são fornecidos para comparação.

## Frações, porcentagens e dimensões da área de visualização

Use uma **fração** para tamanhor um elemento relativo ao pai, como em `w-1/2`, `w-2/3`, `w-3/4` e `w-5/12`. Os denominadores suportados são 2, 3, 4, 5, 6 e 12. Os dozes correspondem a uma grade de 12 colunas. Use o `full` para 100% (`w-full`, `h-full`).

A largura também aceita **percentagens** como números inteiros de 1 a 99. Por exemplo, o `w-23` define o `width: 23%`.

Use o `screen` para um tamanho relativo ao viewport, como em `w-screen`, `h-screen`, `h-screen-1/2` e `min-w-screen`.

## Valores nomeados e pares para ativar ou desativar

Muitas propriedades aceitam valores nomeados como `none`, `hidden`, `scroll`, `cover`, `contain` e `subgrid`. Propriedades com dois estados usam pares como `italic` e `italic-none`, `visible` e `invisible`, `grow` e `grow-none`, ou `shrink` e `shrink-none`.

## Números específicos de cada propriedade

Alguns utilitários aceitam um conjunto fixo de números com significados específicos da propriedade:

- Graus de uso de rotação e inclinação. Exemplos incluem `rotate-45` (45°), `rotate-90` e `skew-x-3`. Os ângulos disponíveis são 0, 1, 2, 3, 5, 15, 45, 90 e 180 graus. O inclinação sobe a 15 graus.
- Opacidade usa décimos. `opacity-5` é 0.5, e `opacity-full` é 1.
- Ordem usa uma posição de `order-1` até `order-12`, mais `order-first` e `order-last`.
- O empilhamento usa níveis de `z-0` até `z-9`, mais `z--1` e `z-auto`.
- As razões de aparência especificam a largura relativa à altura, como em `aspect-16x9` e `aspect-1x1`.

## Cores

Um utilitário de cores assume um papel **cor**. Cada papel fornece a cor adequada para o tema claro ou escuro. Veja [Papéis de cor](/pt-br/guide/colour/colour-roles/).

```html
<div class="bg-primary color-on-primary">…</div>
<div class="bg-surface-container border-1 border-outline-variant">…</div>
```

Escolha um papel de fundo (`bg-primary`, `bg-surface-container`) e use o seu papel `on-` pareado para texto (`color-on-primary`, `color-on-surface`). Use o `border-outline` para fronteiras de controle e o `border-outline-variant` para fronteiras de região.

Os valores especiais incluem `inherit` para a cor pai, `current` para a cor do texto atual (útil para bordas e ícones) e `transparent`.

Os tons de paleta individuais não têm classes utilitárias. Use papéis para as cores da interface. Se você precisar de um tom fora dos papéis, use o [paleta estática](/pt-br/guide/colour/palettes/#paleta-estática).

## Direção e alinhamento

Direção e alinhamento podem aparecer como o valor de um nome de utilitário:

| Valor | Usar |
|:---|:---|
| `row`, `col` | Flex direcção, como em `flex-row` e `flex-col` |
| `x`, `y` | Eixo para operações como repetição, redimensionamento e rolamento: `bg-repeat-x`, `resize-y`, `snap-x` |
| `start`, `end`, `center` | Alinhamento ao longo de um eixo, respeitando a direção de escrita |
| `between`, `around`, `evenly` | Distribuição de espaço livre |
| `stretch`, `baseline` | Estiramento ou alinhamento de linha base |
| `top`, `middle`, `bottom` | Alinhamento vertical dentro de uma linha, como em `text-middle` |

`start` e `end` são valores lógicos. Num documento de direita a esquerda, o `text-start` alinha texto à direita.

**Veja também:** [Papéis de cor](/pt-br/guide/colour/colour-roles/), [Passos proporcionais](/pt-br/guide/size-and-type/scales/#níveis-proporcionais), [Escala espaçada](/pt-br/guide/size-and-type/spacing/#escala-de-espaçamento) e [Tipografia](/pt-br/guide/size-and-type/typography/) para fichas de texto.
