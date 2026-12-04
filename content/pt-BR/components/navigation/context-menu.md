---
title: "Menu de contexto"
description: "Exiba uma lista curta de ações ao lado do objeto selecionado."
profile: reference
---

# Menu de contexto

:badge[sf-context-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.19.1]{variant=outline scheme=on-surface size=1/2}

O menu de contexto mostra, em um painel elevado, ações relativas à linha da tabela, ao arquivo ou ao cartão selecionado. Sua largura se ajusta ao item mais longo. Para escolher um valor em um formulário, use o [menu suspenso](/pt-br/components/navigation/dropdown/).

## Exemplo

:::example {id="components/context-menu/overview" label="Menu de ações"}
:::

## Marcação

O exemplo acima mostra a marcação mínima. Anote o painel `sf-context-menu-content` dentro de um embrulho `relative` dentro do `sf-context-menu`.

- A raiz `sf-context-menu` fornece a sombra.
- Inclua o envoltório intermediário com o utilitário `relative`. O CSS usa-o para restringir o tamanho do painel.
- Aplicar `flex flex-col` para `sf-context-menu-content`. O painel fornece o fundo, o raio de canto e a rolagem quando os itens excedem a altura disponível.
- Coloque as linhas `sf-context-menu-item` (botãos ou links) diretamente dentro do `sf-context-menu-content`. Veja o [Linhas](#linhas) para a sua marcação. O menu também estabelece as crianças `sf-button` diretas como linhas, como no exemplo acima. As etiquetas dos itens ficam em uma linha.
- O componente define a aparência. O código que o utiliza ou o componente inteligente `<sf-menu-context>` abre o menu ao lado do objeto, posiciona o painel, trata a tecla Esc e restaura o foco.

## Variantes

### Linhas

`sf-context-menu-item`, `sf-context-menu-heading`, `sf-context-menu-separator` • [referência](#classes)

Cada `sf-context-menu-item` começa com a coluna `sf-context-menu-item-lead` para `sf-context-menu-item-icon`. Coloque `sf-context-menu-item-label` dentro de `sf-context-menu-item-text`. A linha pode terminar com um valor (`sf-context-menu-item-value`) ou um atalho de teclado ([teclados](/pt-br/components/content/kbd/), `sf-context-menu-item-shortcut`). Use `sf-context-menu-heading` para títulos de grupos, `sf-context-menu-separator` entre grupos e `sf-context-menu-item--danger` para ações destrutivas. Ícones e textos ficam a 16 px da borda do painel (12 px na densidade compacta e em celulares). O destaque da linha começa a 4 px da borda. O componente inteligente `<sf-menu-context>` gera a mesma marcação.

:::example {id="components/context-menu/rows" label="Linhas com grupo e atalhos de teclado"}
:::

### Densidade

As linhas do menu correspondem à altura de controle para o seu tamanho: 32 px em densidade regular e 28 px em densidade compacta (`data-sf-density="compact"` em uma região ou `<html>`). Cada alvo táctil tem pelo menos 44 px de altura.

:::example {id="components/context-menu/density" label="Densidades normal e compacta"}
:::

### Tamanho do item

Defina o tamanho nos botões: `sf-button--size-1/2`, `sf-button--size-1` ou `sf-button--size-2`. O menu alinha as etiquetas com o texto em um campo do mesmo tamanho quando posicionado abaixo dele. Use o mesmo tamanho para todos os itens de um menu.

:::example {id="components/context-menu/sizes" label="Itens em três tamanhos"}
:::

### Pesquisa

`sf-context-menu-content--search` • [referência](#classes)

Para incluir busca, aplique `sf-context-menu-content--search` ao painel. No topo, coloque `sf-context-menu-search` com `sf-context-menu-search-input`. Abaixo, use `sf-context-menu-list` para os itens e a mensagem “Nenhum resultado”. Apenas a lista rola. A barra de rolagem começa abaixo do campo fixo. Nos dois tamanhos de menu, o espaço ao redor do campo é de 8 px (`--sf-space-1/3`), igual ao espaçamento interno do painel. A lista preserva o espaçamento lateral e inferior para alinhar os itens com os de menus sem busca. O exemplo limita a altura com um contêiner `h-f6`. Em um menu ligado a um botão, a altura disponível na janela limita o painel.

:::example {id="components/context-menu/search" label="Menu de cidades com busca"}
:::

## Estados

### Linha selecionada

`sf-context-menu-item--chosen` • [referência](#classes)

Numa lista de seleção única, o `sf-context-menu-item--chosen` marca a linha selecionada com um preenchimento suave do `--sf-primary-container` (nível 12 no tema da luz, 24 no tema escuro). Os estados selecionados e atuais usam o mesmo papel. O Hover usa o próximo nível. Nenhum espaço de marca de marca de traça é reservado, por isso o `sf-context-menu-item-value` se estende para o recolhimento direito do painel. Numa lista de seleção múltipla, coloque o `sf-context-menu-item-check` à esquerda no `sf-context-menu-item-lead`. Inclua esta coluna em cada linha para alinhar as etiquetas.

:::example {id="components/context-menu/chosen" label="Linha selecionada"}
:::

## Acessibilidade

- A marcação estática `sf-context-menu` não atribui papéis de acessibilidade. Use `role="menu"` apenas quando implementar todo o comportamento de teclado de um menu.
- Para uma lista simples de ações, use `<sf-menu-context>` com `aria-label`. O componente atribui `menuitem` aos botões e links filhos diretos, mantém um único item na sequência de Tab e move o foco com as setas para cima e para baixo, Home e End.
- O botão que abre o menu informa seu estado com `aria-expanded`. Quando o menu fechar, devolva o foco a esse botão.
- O preenchimento `sf-context-menu-item--chosen` é apenas visual. Uma linha selecionada precisa de `aria-checked="true"` e do papel `menuitemradio`. Use `menuitemcheckbox` para uma linha com caixa de seleção. O componente `<sf-menu-context>` fornece esses papéis e os controles de teclado.
- Mantenha a ação principal disponível também fora do menu de contexto.

## Classes

| Elemento | Classes |
|:---|:---|
| Bloco | `sf-context-menu` |
| Peças | `sf-context-menu-back`, `sf-context-menu-body`, `sf-context-menu-body--scrollbar`, `sf-context-menu-choice`, `sf-context-menu-choice--band`, `sf-context-menu-choice--icons`, `sf-context-menu-choice-option`, `sf-context-menu-close`, `sf-context-menu-content`, `sf-context-menu-content--scrollbar`, `sf-context-menu-content--search`, `sf-context-menu-drill-head`, `sf-context-menu-footer`, `sf-context-menu-frame`, `sf-context-menu-group`, `sf-context-menu-head`, `sf-context-menu-header`, `sf-context-menu-header-avatar`, `sf-context-menu-header-caption`, `sf-context-menu-header-name`, `sf-context-menu-header-text`, `sf-context-menu-heading`, `sf-context-menu-item`, `sf-context-menu-item--chosen`, `sf-context-menu-item--current`, `sf-context-menu-item--danger`, `sf-context-menu-item--disabled`, `sf-context-menu-item--switch`, `sf-context-menu-item-avatar`, `sf-context-menu-item-caption`, `sf-context-menu-item-check`, `sf-context-menu-item-chevron`, `sf-context-menu-item-icon`, `sf-context-menu-item-label`, `sf-context-menu-item-lead`, `sf-context-menu-item-swatch`, `sf-context-menu-item-switch`, `sf-context-menu-item-switch-thumb`, `sf-context-menu-item-text`, `sf-context-menu-item-under`, `sf-context-menu-item-value`, `sf-context-menu-level-title`, `sf-context-menu-list`, `sf-context-menu-list--scrollbar`, `sf-context-menu-meter`, `sf-context-menu-meter-head`, `sf-context-menu-meter-name`, `sf-context-menu-meter-value`, `sf-context-menu-note`, `sf-context-menu-point`, `sf-context-menu-range`, `sf-context-menu-range-input`, `sf-context-menu-range-value`, `sf-context-menu-row`, `sf-context-menu-row-text`, `sf-context-menu-search`, `sf-context-menu-search-icon`, `sf-context-menu-search-input`, `sf-context-menu-separator`, `sf-context-menu-tabs`, `sf-context-menu-tile`, `sf-context-menu-tile--on`, `sf-context-menu-tile-icon`, `sf-context-menu-tile-name`, `sf-context-menu-tile-value`, `sf-context-menu-tiles`, `sf-context-menu-tiles--1`, `sf-context-menu-tiles--2`, `sf-context-menu-tooltip`, `sf-context-menu-top`, `sf-context-menu-value-row` |
| Modificadores | `sf-context-menu--drill`, `sf-context-menu--entries`, `sf-context-menu--open`, `sf-context-menu--panel` |
| Tamanhos | `sf-context-menu--size-1` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos do componente. Renomeações e remoções exigem aviso prévio no histórico de alterações, assim como as mudanças em atributos. Você pode defini-las no componente (`.sf-context-menu`) ou em um ancestral. Elas controlam a aparência em repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Controles | Padrão |
|:---|:---|:---|
| `--sf-context-menu-background-color` | Preencher o menu, incluindo o rodapé fixo. | `var(--sf-surface-popup)` |
| `--sf-context-menu-color` | Cor da etiqueta de linha em reposo. As linhas atual, destrutiva e desativada têm suas próprias cores. | `var(--sf-on-surface)` |
| `--sf-context-menu-border-color` | Cor da borda do menu fina. | `var(--sf-outline-variant)` |
| `--sf-context-menu-border-width` | Largura do menu borda. | `var(--sf-px)` |
| `--sf-context-menu-radius` | Raio de canto do menu e sua sombra. | `var(--sf-radius--surface)` |
| `--sf-context-menu-padding-inline` | Lacunas entre as bordas laterais e o realce da linha. Também alinha o texto do cabeçalho de pesquisa e define as lacunas em ambos os lados do polegar da barra de rolamento. | `var(--sf-space-1/4)` |
| `--sf-context-menu-padding-block` | Lacuna acima do destaque da primeira linha e abaixo do último. O cabeçalho da pesquisa adiciona este espaçamento interno acima e abaixo de um campo de altura da linha. | `var(--sf-space-1/4)` |
| `--sf-context-menu-row-radius` | Raio de canto dos destaques da linha atual, selecionados ou sobressais. Padrão para o raio de controle. | `var(--sf-radius--ui)` |
| `--sf-context-menu-gap` | Espaço entre linhas. | `var(--sf-px)` |
| `--sf-context-menu-inline-size` | Largura do painel fixada nos menus de perfuração (`submenu="drill"`), incluindo painéis de configuração. Palavras e valores longos não expandem o painel. O padrão é para `--sf-popup-menu-max-width`, a largura máxima do menu para a densidade atual. | `var(--sf-popup-menu-max-width)` |

```css
.sf-context-menu {
  --sf-context-menu-radius: 0;
}
```

### Implementação

As demais variáveis são internas. Os modificadores definem seus valores e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-context-menu`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Definições |
|:---|:---|:---|
| `--sf-context-menu--block-space` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-space-1/3)` | `padding-bottom`, `padding-block-end`, `padding` |
| `--sf-context-menu--box-shadow` | Desativar. Definir por modificadores como `.sf-context-menu[data-sf-sheet]`: `var(--sf-shadow-modal)` | `box-shadow` |
| `--sf-context-menu--field-space-x` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/2--space-x)` | — |
| `--sf-context-menu--inner-height` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/3--control-height)` | `--sf-context-menu-choice--option-height` |
| `--sf-context-menu--inner-line` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-height-1/3)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-context-menu--inner-space-x` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/3--space-x)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-context-menu--inner-text-size` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-context-menu--inset-end` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `padding-right`, `padding-left`, `padding-inline`, `padding`, `margin-right`, `margin-left`, `margin-inline` |
| `--sf-context-menu--inset-start` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `padding-left`, `padding-right`, `padding-inline`, `padding`, `margin-left`, `margin-right`, `margin-inline` |
| `--sf-context-menu--item-inset-end-1` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-end` |
| `--sf-context-menu--item-inset-end-2` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-end` |
| `--sf-context-menu--item-inset-start-1` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-start` |
| `--sf-context-menu--item-inset-start-2` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-start` |
| `--sf-context-menu--label-inset-1` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu--item-inset-start-1) + var(--sf-ui-1--text-space-x))` | — |
| `--sf-context-menu--label-inset-2` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu--item-inset-start-2) + var(--sf-ui-2--text-space-x))` | — |
| `--sf-context-menu--line` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-height-1/2)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height`, `padding-top`, `padding-bottom`, `padding-block`, `width`, `inline-size`, `--sf-avatar--width`, `--sf-avatar--height`, `height`, `block-size`, `margin-inline-start`, `--sf-context-menu-switch--track`, `min-width`, `min-inline-size` |
| `--sf-context-menu--row-height` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/2--control-height)` | `min-height`, `min-block-size`, `padding-top`, `padding-bottom`, `padding-block`, `--sf-context-menu-choice--option-height`, `--sf-scroll--thumb-min`, `--sf-context-menu--row-step` |
| `--sf-context-menu--row-padding` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-space-1/2)` | `--sf-context-menu--inset-start`, `--sf-context-menu--inset-end`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-context-menu--row-radius` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-row-radius, var(--sf-radius--ui))` | `border-radius` |
| `--sf-context-menu--row-step` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `max(var(--sf-context-menu--row-height), var(--sf-d1))` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-context-menu--screen-inline-size` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content:is([data-sf-width=list], [data-sf-width=panel], [data-sf-width=form], [data-sf-width=form-wide])`: `var(--sf-context-menu-available-inline-size, calc(100vi - var(--sf-space-1)))` | `min-width`, `min-inline-size`, `max-width`, `max-inline-size` |
| `--sf-context-menu--space-y` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/2--space-y)` | `padding`, `min-width`, `min-inline-size` |
| `--sf-context-menu--text-size` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-context-menu--thumb` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-scroll-thumb-width)` | `--sf-context-menu--track` |
| `--sf-context-menu--track` | Desativar. Definir por modificadores como `.sf-context-menu--panel .sf-context-menu-body`: `calc(2 * var(--sf-space-1/4) + var(--sf-context-menu--thumb))` | `--sf-scroll-bg-width` |
| `--sf-context-menu-choice--option-height` | Desativar. Definir por modificadores como `.sf-context-menu-choice-option.sf-context-menu-item`: `min(var(--sf-context-menu--inner-height), calc(var(--sf-context-menu--row-height) - 2 * var(--sf-a2)))` | `min-height`, `min-block-size`, `width`, `inline-size` |
| `--sf-context-menu-content--background-color` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-background-color, var(--sf-surface-popup))` | `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground`, `background-color` |
| `--sf-context-menu-content--border-radius` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-radius, var(--sf-radius--surface))` | `border-radius` |
| `--sf-context-menu-content--edge-inline-end` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu-content--padding-inline-end) - var(--sf-context-menu-border-width, var(--sf-px)))` | `padding-inline-end`, `padding-inline`, `margin-inline` |
| `--sf-context-menu-content--edge-inline-start` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu-content--padding-inline-start) - var(--sf-context-menu-border-width, var(--sf-px)))` | `padding-inline-start`, `padding-inline`, `margin-inline` |
| `--sf-context-menu-content--padding-bottom` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-block, var(--sf-space-1/4))` | `padding-bottom`, `min-height`, `min-block-size`, `padding-block`, `bottom`, `inset-block-end`, `margin-bottom`, `margin-block-end`, `padding-block-end` |
| `--sf-context-menu-content--padding-inline-end` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-inline, var(--sf-space-1/4))` | `--sf-context-menu-content--edge-inline-end`, `--sf-context-menu--track`, `--sf-scroll--gap-content`, `--sf-scroll--gap-edge` |
| `--sf-context-menu-content--padding-inline-start` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-inline, var(--sf-space-1/4))` | `--sf-context-menu-content--edge-inline-start` |
| `--sf-context-menu-content--padding-top` | Desativar. Definir por modificadores como `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-block, var(--sf-space-1/4))` | `padding-top`, `min-height`, `min-block-size`, `padding-block`, `margin-top`, `margin-block-start` |
| `--sf-context-menu-drill--inline-size` | Desativar. Definir por modificadores como `.sf-context-menu.sf-context-menu--drill .sf-context-menu-content`: `var(--sf-context-menu-inline-size, var(--sf-popup-menu-max-width))` | `width`, `inline-size`, `max-width`, `max-inline-size` |
| `--sf-context-menu-item--icon` | Desativar. Definir por modificadores como `.sf-context-menu-item:not(:disabled):not(.sf-context-menu-item--disabled):is(:hover, :active, [aria-expanded=true])`: `currentColor` | `--sf-icon--color` |
| `--sf-context-menu-panel--inline-size` | Desativar. Definir por modificadores como `.sf-context-menu.sf-context-menu--panel .sf-context-menu-content`: `max(var(--sf-context-menu-trigger-inline-size, var(--sf-a0)), var(--sf-popup-panel-width))` | `width`, `inline-size` |
| `--sf-context-menu-switch--direction` | Desativar. Definir por modificadores como `.sf-context-menu-item-switch:dir(rtl)`: `-1` | `transform` |
| `--sf-context-menu-switch--seat` | Desativar. Definir por modificadores como `.sf-context-menu-item-switch`: `var(--sf-a2)` | `--sf-context-menu-switch--thumb`, `padding` |
| `--sf-context-menu-switch--thumb` | Desativar. Definir por modificadores como `.sf-context-menu-item-switch`: `calc(var(--sf-context-menu-switch--track) - 2 * var(--sf-context-menu-switch--seat))` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-context-menu-switch--track` | Desativar. Definir por modificadores como `.sf-context-menu-item-switch`: `var(--sf-context-menu--line)` | `--sf-context-menu-switch--thumb`, `width`, `inline-size`, `height`, `block-size`, `transform` |
| `--sf-context-menu-tail-corner-offset` | `0px` | — |
| `--sf-context-menu-tail-half` | `0px` | — |
| `--sf-context-menu-tail-size` | `0px` | — |
| `--sf-context-menu-viewport-space` | `var(--sf-space-1/2)` | — |

## Veja também

- [Menu suspenso](/pt-br/components/navigation/dropdown/)
- [Botões](/pt-br/components/actions/buttons/)
- [Componente inteligente do menu de contexto](/pt-br/smart/navigation/context-menu/)
