---
title: "Divisor"
description: "Separe partes do conteúdo com uma linha que pode incluir um rótulo ou botões."
profile: reference
---

# Divisor

:badge[sf-divider]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

O divisor separa conteúdos ou ações adjacentes com uma linha. Para uma simples separação entre seções, use `<hr>`. Use o componente quando precisar de uma linha vertical ou de uma linha com botão ou rótulo, como “ou” ou o nome da seção.

## Exemplo

:::example {id="components/content-divider/overview" label="Divisor horizontal"}
:::

## Marcação

O exemplo acima mostra o marcador mínimo: `<hr class="sf-divider sf-divider-horizontal">`.

- O `sf-divider` define a cor e a largura da linha. A classe de orientação (`sf-divider-horizontal` ou `sf-divider-vertical`) define a sua direção.
- Um divisor horizontal vazio é uma linha contínua. Se ele contém um rótulo ou botões, a linha se estende em ambos os lados.
- O componente não tem nenhum JavaScript próprio.

## Variantes

### Orientação

O `sf-divider-horizontal` abrange a largura entre blocos. Use o `sf-divider-vertical` entre itens em uma linha para desenhar uma linha vertical que se estende até a altura da linha. Adicione `role="separator"` e `aria-orientation="vertical"` a um divisor vertical.

:::example {id="components/content-divider/orientation" label="Orientação"}
:::

### Rótulo

`sf-divider-content--bold`, `sf-divider-content--small` • [Referência](#classes)

Use `sf-divider-content` para centralizar na linha um texto pequeno, discreto e sem borda. A tipografia é 14/20, ou 12/16 em celulares e áreas compactas. Para destacar o nome de uma seção em negrito, use `sf-divider-content--bold`. Os nomes antigos `sf-divider-content--small` e `sf-divider-content-border` agora produzem o mesmo rótulo sem borda. Ambos constam em `SF.deprecations` e continuam disponíveis até 2027-01-01.

:::example {id="components/content-divider/content" label="Rótulos no divisor"}
:::

### Botões em um divisor

`sf-divider-buttons` • [Referência](#classes)

`sf-divider-buttons` coloca [botões](/pt-br/components/actions/buttons/) (`sf-button`) e [botões de ícones](/pt-br/components/actions/icon-buttons/) (`sf-icon-button`) regulares na linha. Use o tamanho 1/2 com `outline`. O gap é de 8 px, ou 4 px em uma região compacta. Os botões Legacy `sf-divider-button` (com `--left`, `--right` e `--solo`) funcionam até 2027-01-01 e são gravados em `SF.deprecations`. Use o `sf-button` para novos marcadores. Os editores usam estes botões para inserir ou reordenar blocos.

:::example {id="components/content-divider/buttons" label="Botões no divisor"}
:::

### Bordas de um bloco

O `sf-divider sf-divider-borders` desenha linhas ao longo das bordas superior e inferior sobre o conteúdo para destacar uma faixa sem afetar suas dimensões.

:::example {id="components/content-divider/borders" label="Bloco com linhas superior e inferior"}
:::

## Estados

### Foco

Quando os usuários aba para um botão na linha, seu anel de foco `:focus-visible` aparece acima do botão adjacente. O exemplo usa o `focus-visible`, que o CSS manipula como o `:focus-visible`.

:::example {id="components/content-divider/state-focus" label="Botão do divisor com foco"}
:::

## Acessibilidade

- O `<hr>` comunica uma ruptura temática através da sua semântica nativa. Dê um elemento divisor diferente do `role="separator"` se o limite for significativo. As linhas decorativas não precisam de papel.
- Se o rótulo repetir uma informação evidente, como “ou”, oculte-o com `aria-hidden="true"` e dê um nome ao divisor com `aria-label`.
- Dê um botão de divisor apenas para ícones `aria-label`. Coloque um par de botões em um grupo nomeado.
- Em linhas e bordas de modo de alto contraste, use a cor do texto do sistema e o anel de foco use a cor de destaque.

## Classes

| Item | Classes |
|:---|:---|
| Bloco | `sf-divider` |
| Partes | `sf-divider-borders`, `sf-divider-button--left`, `sf-divider-button--right`, `sf-divider-button--solo`, `sf-divider-button-square--left`, `sf-divider-button-square--right`, `sf-divider-buttons`, `sf-divider-content`, `sf-divider-content--bold`, `sf-divider-horizontal`, `sf-divider-vertical` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Os modificadores definem as variáveis internas da tabela, e o componente as utiliza para controlar sua aparência. Os nomes e a estrutura podem mudar. Para personalizar o projeto, use os tokens compartilhados. Para alterar a apresentação interna de um componente inteligente, use seu template (consulte [Variáveis dos componentes](/pt-br/guide/components/what-is/#variáveis-do-componente)). Os valores padrão vêm da regra de base (`.sf-divider`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Controles |
|:---|:---|:---|
| `--sf-divider--background-color` | `var(--sf-outline-variant)` | `background-color` |
| `--sf-divider--border-color` | `var(
      --sf-divider-borders--border-color, var(--sf-outline-variant) )` | `border-top-color`, `border-bottom-color`, `border-block-color` |
| `--sf-divider--gap` | `var(--sf-space-1/2)` | `gap` |
| `--sf-divider--length` | `var(--sf-text-height-1)` | `min-height`, `min-block-size` |
| `--sf-divider--thickness` | `var(--sf-px)` | `height`, `block-size`, `width`, `inline-size`, `border-top-width`, `border-bottom-width`, `border-block-width`, `border-width`, `border-inline-end-width` |
| `--sf-divider-buttons--gap` | Sem valor padrão. Definida por modificadores, como `.sf-divider-buttons`: `var(--sf-gap--actions)` | `gap` |
| `--sf-divider-content--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-divider-content--color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-divider-content--font-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-divider-content--line-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-divider-content--padding` | `var(--sf-0)` | `padding` |

## Veja também

- [Acordeão](/pt-br/components/content/accordion/)
