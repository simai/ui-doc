---
title: "Tags"
description: "Identifique uma categoria, um valor selecionado, um filtro ou um status com uma tag compacta."
profile: reference
---

# Tags

:badge[sf-tag]{variant=outline scheme=on-surface size=1/2} :badge[1.10.0]{variant=outline scheme=on-surface size=1/2}

Uma etiqueta é uma etiqueta compacta para uma categoria, valor selecionado, filtro ou status. Use um botão para uma etiqueta selecionável e dê um valor removível um botão separado remover. Para uma contagem ou status no canto de outro elemento, use um [distintivo](/pt-br/components/feedback/badges/).

## Exemplo

:::example {id="components/tags/overview" label="Tags de categoria"}
:::

## Marcação

O exemplo acima mostra a marcação mínima: um elemento com a classe de blocos `sf-tag`, uma classe de conteúdo (`sf-tag--default`) e uma classe de tamanho (`sf-tag--size-1`), contendo um rótulo `<span class="sf-tag-container">`.

- Use utilitários `inline-flex flex-row flex-nowrap items-center` para o layout.
- Use `<div>` ou `<span>` para uma etiqueta estática, sem papel ou parada da Aba.
- Use um `<button type="button">` nativo com `sf-tag--interactive` e `aria-pressed` para um filtro selecionável.
- Use uma etiqueta estática com `sf-tag--removable` e um único botão removendo dentro para um valor removível. Mantenha a seleção e remoção em etiquetas separadas.
- Esconder ícones, marcadores de cores, avatares e marcas de seleção (`aria-hidden="true"`) quando a etiqueta transmitir o seu significado.
- O componente não tem nenhum JavaScript. O aplicativo trata da seleção e remoção.

## Variantes

### Conteúdo

`sf-tag--default`, `sf-tag--checkbox`, `sf-tag--icon` • [Referência](#classes)

Um modificador de conteúdo determina o que aparece antes da etiqueta. Use o `sf-tag--default` apenas para texto. Use o `sf-tag--checkbox` para um filtro selecionável: nenhum marcador quando não selecionado, e uma marca de seleção do `sf-tag-check` quando selecionado. Use o `sf-tag--icon` para um ícone `sf-icon`, o `sf-tag--color` para um marcador de cores `sf-tag-color-icon` (defina a cor com um utilitário de fundo), e o `sf-tag--avatar` para um avatar de tamanho `1/4`.

:::example {id="components/tags/types" label="Conteúdo da tag"}
:::

### Estado

`sf-tag--info`, `sf-tag--success`, `sf-tag--warning`, `sf-tag--error` • [Referência](#classes)

Use `sf-tag--info`, `sf-tag--success`, `sf-tag--warning` ou `sf-tag--error` para uma cor de status. O ponto [`sf-dot`](/pt-br/components/feedback/dot/) antes da etiqueta repetir essa cor. Use o `sf-tag--default` para um status neutro. Nomeie o status no rótulo para que os usuários possam identificá-lo sem cor.

Use etiquetas para os usuários de itens selecione, adicione ou remova. Para um estado de apenas leitura que não pode ser alterado clicando, use um [distintivo](/pt-br/components/feedback/badges/) tonal.

:::example {id="components/tags/statuses" label="Estados das tags"}
:::

### Aparência

`sf-tag--appearance-outline`, `sf-tag--appearance-ghost` • [Referência](#classes)

A aparência é independente do conteúdo. O padrão é um preenchimento neutro. Use o `sf-tag--appearance-outline` para uma preenchimento sutil e um contorno mais forte na [escala neutra](/pt-br/guide/colour/palettes/), útil sobre uma imagem ou fundo colorido. Use o `sf-tag--appearance-ghost` para uma etiqueta transparente. As etiquetas transparentes selecionáveis ganham um fundo no plano de segurança. As variantes de aparência aplicam-se a etiquetas neutras (`default`, `icon`, `color`, `avatar` e `checkbox`). As etiquetas de estado retêm as suas cores de status. O contorno do `outline` usa uma sombra de inserção, mantendo a etiqueta na mesma altura que os seus vizinhos.

:::example {id="components/tags/appearance" label="Aparência das tags"}
:::

### Tamanho

Tamanhos `1/3`, `1/2`, `1`, `2` e `3` alinham a tipografia de etiquetas e o espaçamento interno com a escala de texto. Todos usam o mesmo raio de controle `--sf-radius--ui`. Fora de um campo, uma etiqueta de tamanho N corresponde a um botão de tamanho N em altura (28, 32, 40, 48 ou 56 px), por isso use o mesmo tamanho para botões e etiquetas adjacentes. Dentro de um campo, uma etiqueta segue a altura da linha do campo. Os grupos deixam 4 px entre as etiquetas e as linhas (`gap-1/4`).

:::example {id="components/tags/sizes" label="Tamanhos das tags"}
:::

### Altura

`sf-tag--height-low`, `sf-tag--height-high`, `sf-tag--height-highest` • [Referência](#classes)

A altura muda apenas o espaçamento interno superior e inferior, como nos botões. Use o `sf-tag--height-low` para uma etiqueta mais curta, nenhuma classe para a altura padrão, e o `sf-tag--height-high` ou o `sf-tag--height-highest` para uma etiqueta mais alta. Texto e raio seguem o tamanho.

:::example {id="components/tags/spacing" label="Alturas das tags"}
:::

### Links e pontos coloridos

`sf-tag--link`, `sf-tag-color-icon--hue` • [Referência](#classes)

Para uma etiqueta que navega, use um link `<a>` com o `sf-tag--link`. Não tem marca de seleção ou botão remover. A sua etiqueta é sublinhada no painel. Mostrar uma cor dos dados como um ponto antes do rótulo e manter a etiqueta neutra. O `<span class="sf-tag-color-icon sf-tag-color-icon--hue sf-hue-teal">` usa um tom de paleta saturado em qualquer tema. O tamanho do ponto segue o tamanho da etiqueta: 6 px para 1/3, 8 px para 1/2, 12 px para 1 e 2, e 16 px para 3.

:::example {id="components/tags/link-and-dot" label="Tags com links e pontos coloridos"}
:::

### Contagem e remoção

`sf-tag--removable` • [Referência](#classes)

Use o `sf-tag-count` após a etiqueta para um número secundário, como uma contagem de tarefas. Use o `sf-tag--removable` para uma etiqueta removível. Dentro dele, adicione um [botão fechar](/pt-br/components/actions/close/) no tamanho `1/3` com um nome acessível que identifique o valor a remover.

:::example {id="components/tags/actions" label="Tag com contagem e tag removível"}
:::

### Inline

`sf-tag--inline`, `sf-tag--line-1/2` • [Referência](#classes)

Use o `sf-tag--inline` para encaixar uma etiqueta em outra linha de elementos, como texto, uma célula de tabela ou um campo suspensivo. Remove o espaçamento interno vertical e combina com o botão remover para a altura da linha. Uma etiqueta em linha é geralmente um tamanho de texto menor do que o seu entorno. Defina a altura da linha com `sf-tag--line-1/2`, `--line-1` ou `--line-2`, ou defina o `--sf-tag--line` no elemento. Com o `sf-tag--height-low`, a etiqueta em linha se torna um chip compacto no seu próprio tamanho, como usado para os valores selecionados em um campo suspensivo.

:::example {id="components/tags/inline" label="Tags em uma linha de texto"}
:::

### Texto longo

A largura da etiqueta é limitada a 20 rem e o espaço disponível. Uma etiqueta longa termina em uma elipse sem adicionar rolamento horizontal. Uma etiqueta não encolhe para acomodar os seus vizinhos. Use utilitários de contêiner para envolver e lacunas dentro de um grupo.

:::example {id="components/tags/wrapping" label="Texto longo"}
:::

## Estados

As etiquetas selecionáveis controlam automaticamente os estados de sobressalente e pressionado.

### Selecionado

Use o `active` juntamente com o `aria-pressed="true"` para um filtro selecionado. Uma marca de seleção do `sf-icon sf-tag-icon sf-tag-check` aparece antes da etiqueta. Um filtro não selecionado não mostra nenhuma marca de seleção e não reserva espaço para ele. O `aria-pressed` expõe o estado à tecnologia assistiva.

:::example {id="components/tags/state-active" label="Selecionado"}
:::

### Desabilitado

O `disabled` dá à etiqueta um preenchimento cinza e muda a etiqueta. Num botão de filtro, também defina o atributo nativo `disabled` para evitar foco e ativação.

:::example {id="components/tags/state-disabled" label="Tags desativadas"}
:::

### Foco

Quando aba dos usuários para uma etiqueta selecionável ou botão remover, ele recebe um anel de foco `:focus-visible` que permanece visível no modo de alto contraste. O exemplo usa o `focus-visible`, que o CSS manipula como o `:focus-visible`.

:::example {id="components/tags/state-focus" label="Tags com foco"}
:::

## Acessibilidade

- Uma etiqueta estática não tem papel ou parada da Aba.
- Use o `<button>` com o `aria-pressed` para um filtro selecionável. Envolva os filtros relacionados em um elemento com o `role="group"` e um nome acessível compartilhado.
- Identifique o valor no nome acessível do botão de remoção, como “Remover a tag Importante”. Após a remoção, mova o foco para uma tag vizinha ou para o campo de entrada.
- Indique o estado na etiqueta junto com a cor de estado.
- Marcadores antes da etiqueta e do botão remover usam posicionamento lógico e espelho em layouts de direita a esquerda.

## Classes

| Item | Classes |
|:---|:---|
| Bloco | `sf-tag` |
| Partes | `sf-tag-action`, `sf-tag-check`, `sf-tag-color-icon`, `sf-tag-color-icon--hue`, `sf-tag-container`, `sf-tag-count` |
| Modificadores | `sf-tag--appearance-ghost`, `sf-tag--appearance-outline`, `sf-tag--appearance-surface`, `sf-tag--avatar`, `sf-tag--checkbox`, `sf-tag--color`, `sf-tag--default`, `sf-tag--error`, `sf-tag--icon`, `sf-tag--info`, `sf-tag--inline`, `sf-tag--interactive`, `sf-tag--line-1`, `sf-tag--line-1/2`, `sf-tag--line-2`, `sf-tag--link`, `sf-tag--removable`, `sf-tag--success`, `sf-tag--warning` |
| Tamanhos | `sf-tag--size-1`, `sf-tag--size-1/2`, `sf-tag--size-1/3`, `sf-tag--size-2`, `sf-tag--size-3` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos do componente. Assim como as mudanças em atributos, renomeações e remoções exigem aviso prévio no histórico de alterações. O Framework permite defini-las no componente (`.sf-tag`) ou em um ancestral. Elas controlam a aparência em repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Descrição | Padrão |
|:---|:---|:---|
| `--sf-tag-background-color` | O preenchimento da etiqueta de reposo. O preenchimento, a pressão, a seleção e a desabilitação dos estados têm seus próprios preenchimentos. | `var(--sf-surface-container)`, dependendo da aparência e status |
| `--sf-tag-color` | A rótulo e a cor de contagem em repouso. As etiquetas deficientes têm a sua própria cor. | `var(--sf-on-surface)`, dependendo do estado |
| `--sf-tag-radius` | Raio de canto. | `var(--sf-radius--ui)` |
| `--sf-tag-padding-inline` | Padding antes e depois do conteúdo. As etiquetas inline mantêm o seu padding host. | `var(--sf-ui-1--space-x)`, dependendo do tamanho |
| `--sf-tag-padding-block` | Padding acima e abaixo do conteúdo. As etiquetas inline mantêm o seu espaçamento interno do host. | `var(--sf-ui-1--space-y-tightness-default)`, dependendo do tamanho e espaçamento |
| `--sf-tag-gap` | Lacuna entre as partes da etiqueta. Cada tamanho define isto para 0 porque a etiqueta fornece o seu próprio espaçamento. | `0`, dependendo do tamanho |

```css
.sf-tag {
  --sf-tag-radius: 0;
}
```

### Variáveis internas

As demais variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-tag`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Controles |
|:---|:---|:---|
| `--sf-tag--background-color` | Sem valor padrão. Definida por modificadores, como `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`: `var(--sf-tag-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-tag--block` | Sem valor padrão. Definida por modificadores, como `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-padding-block, var(--sf-ui-1/3--space-y-tightness-default))` | `padding-top`, `padding-bottom`, `--sf-tag--picture-pad` |
| `--sf-tag--box-shadow` | Sem valor padrão. Definida por modificadores, como `.sf-tag:is(.sf-tag--appearance-outline, .sf-tag--appearance-surface):is(.sf-tag--color, .sf-tag--icon, .sf-tag--default, .sf-tag--avatar, .sf-tag--checkbox)`: `inset 0 0 0 var(--sf-px) var(--sf-surface-state-select)` | `box-shadow` |
| `--sf-tag--close-size` | Sem valor padrão. Definida por modificadores, como `.sf-tag.sf-tag--size-1/3`: `var(--sf-micro--cross-1/3)` | `--sf-close-icon--height`, `--sf-close-icon--width` |
| `--sf-tag--dot` | Sem valor padrão. Definida por modificadores, como `.sf-tag.sf-tag--size-1/3`: `var(--sf-micro--point-1/3)` | `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width` |
| `--sf-tag--edge` | Sem valor padrão. Definida por modificadores, como `.sf-tag.sf-tag--size-1/3`: `var(--sf-a8)` | `--sf-tag--inline-start`, `--sf-tag--inline-end` |
| `--sf-tag--font-size` | Sem valor padrão. Definida por modificadores, como `.sf-tag.sf-tag--size-1/3`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-tag--gap` | Sem valor padrão. Definida por modificadores, como `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-gap, 0)` | `gap` |
| `--sf-tag--inline-end` | Sem valor padrão. Definida por modificadores, como `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-padding-inline, var(--sf-tag--edge))` | `padding-inline-end` |
| `--sf-tag--inline-line` | Sem valor padrão. Definida por modificadores, como `.sf-tag.sf-tag--inline.sf-tag--inline`: `var(--sf-tag--line)` | `line-height` |
| `--sf-tag--inline-start` | Sem valor padrão. Definida por modificadores, como `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-padding-inline, var(--sf-tag--edge))` | `padding-inline-start` |
| `--sf-tag--label-end` | Sem valor padrão. Definida por modificadores, como `.sf-tag.sf-tag--inline.sf-tag--inline`: `0` | `padding-inline-end` |
| `--sf-tag--label-start` | Sem valor padrão. Definida por modificadores, como `.sf-tag.sf-tag--inline.sf-tag--inline`: `0` | `padding-inline-start` |
| `--sf-tag--line` | Sem valor padrão. Definida por modificadores, como `.sf-tag.sf-tag--line-1/2`: `var(--sf-text-height-1/2)` | `--sf-tag--picture`, `line-height`, `--sf-tag--inline-line`, `min-height`, `min-block-size`, `height`, `block-size`, `width`, `inline-size`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height` |
| `--sf-tag--line-height` | Sem valor padrão. Definida por modificadores, como `.sf-tag.sf-tag--size-1/3`: `var(--sf-text-height-1/3)` | `--sf-tag--picture`, `line-height`, `min-height`, `min-block-size`, `height`, `block-size`, `width`, `inline-size`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height` |
| `--sf-tag--padding-bottom` | Sem valor padrão. Definida por modificadores, como `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-bottom` |
| `--sf-tag--padding-inline-end` | Sem valor padrão. Definida por modificadores, como `:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3)`: `var(--sf-ui-1--space-x)` | `padding-inline-end` |
| `--sf-tag--padding-inline-start` | Sem valor padrão. Definida por modificadores, como `:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3)`: `var(--sf-ui-1--space-x)` | `padding-inline-start`, `--sf-tag-container--padding-inline-start` |
| `--sf-tag--padding-top` | Sem valor padrão. Definida por modificadores, como `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-top`, `--sf-tag--picture-pad` |
| `--sf-tag--picture` | `calc(var(--sf-tag--line-height) + 2 * var(--sf-tag--picture-pad) - 2 * var(--sf-space-1/4))` | `--sf-tag--picture`, `--sf-tag--picture-pull`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--line-height`, `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-tag--picture-pad` | `var(--sf-tag--block, var(--sf-tag-padding-block, var(--sf-tag--padding-top)))` | `--sf-tag--picture`, `--sf-tag--picture-pull` |
| `--sf-tag--picture-pull` | `calc(var(--sf-space-1/4) - var(--sf-tag--picture-pad))` | `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-tag-color-icon--border-radius` | Sem valor padrão. Definida por modificadores, como `.sf-tag.sf-tag--color .sf-tag-color-icon`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-tag-color-icon--height` | Sem valor padrão. Definida por modificadores, como `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-color-icon`: `var(--sf-text-height-1)` | `height` |
| `--sf-tag-color-icon--opacity` | Sem valor padrão. Definida por modificadores, como `.sf-tag.sf-tag--color.disabled .sf-tag-color-icon`: `var(--sf-opacity-30)` | `opacity` |
| `--sf-tag-color-icon--width` | Sem valor padrão. Definida por modificadores, como `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-color-icon`: `var(--sf-text-height-1)` | `width`, `margin-inline-start` |
| `--sf-tag-container--background-color` | Sem valor padrão. Definida por modificadores, como `.sf-tag .sf-tag-container`: `transparent` | `background-color` |
| `--sf-tag-container--color` | Sem valor padrão. Definida por modificadores, como `.sf-tag.sf-tag--color .sf-tag-container`: `var(--sf-tag-color, var(--sf-on-surface))` | `color` |
| `--sf-tag-container--font-family` | Sem valor padrão. Definida por modificadores, como `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-text--family)` | `font-family` |
| `--sf-tag-container--font-size` | Sem valor padrão. Definida por modificadores, como `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-tag-container--font-weight` | Sem valor padrão. Definida por modificadores, como `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tag-container--line-height` | Sem valor padrão. Definida por modificadores, como `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-tag-container--padding-inline-end` | Sem valor padrão. Definida por modificadores, como `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-ui-1--space-x)` | `padding-inline-end` |
| `--sf-tag-container--padding-inline-start` | Sem valor padrão. Definida por modificadores, como `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-ui-1--space-x)` | `padding-inline-start` |
| `--sf-tag-count--background-color` | Sem valor padrão. Definida por modificadores, como `.sf-tag.sf-tag--default .sf-tag-count`: `transparent` | `background-color` |
| `--sf-tag-count--color` | Sem valor padrão. Definida por modificadores, como `.sf-tag.sf-tag--default .sf-tag-count`: `var(--sf-tag-color, var(--sf-on-surface))` | `color` |
| `--sf-tag-count--font-family` | Sem valor padrão. Definida por modificadores, como `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-text--family)` | `font-family` |
| `--sf-tag-count--font-size` | Sem valor padrão. Definida por modificadores, como `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-tag-count--font-weight` | Sem valor padrão. Definida por modificadores, como `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tag-count--line-height` | Sem valor padrão. Definida por modificadores, como `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-tag-count--padding-inline-end` | Sem valor padrão. Definida por modificadores, como `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-count`: `var(--sf-space-1/3)` | `padding-inline-end` |

## Veja também

- [Insignias](/pt-br/components/feedback/badges/)
- [Avatares](/pt-br/components/content/avatars/)
- [Tags componente inteligente](/pt-br/smart/content/tags/)
