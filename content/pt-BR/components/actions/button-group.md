---
title: "Grupo de botões"
description: "Agrupe botões relacionados em um único controle com contorno compartilhado."
profile: reference
---

# Grupo de botões

:badge[sf-button-group]{variant=outline scheme=on-surface size=1/2} :badge[1.7.2]{variant=outline scheme=on-surface size=1/2}

O grupo reúne botões relacionados em um controle compacto. Os botões adjacentes compartilham a borda e os cantos externos mantêm o arredondamento. Use-o para ações sobre o mesmo objeto. Para selecionar apenas um valor, use o [controle segmentado inteligente](/pt-br/smart/actions/segmented/), com botões ou com um indicador sobre um trilho rebaixado.

## Exemplo

:::example {id="components/button-group/overview" label="Grupo de botões"}
:::

## Marcação

O exemplo mostra a estrutura mínima: um contêiner `<div class="sf-button-group">` com [botões](/pt-br/components/actions/buttons/) `sf-button` como filhos diretos.

- O grupo une somente os elementos filhos diretos do contêiner. Isso vale tanto para os botões com rótulo quanto para os botões de ícone `sf-icon-button`.
- Dê ao contêiner um nome acessível por `aria-label` ou `aria-labelledby`. Se nenhum papel tiver sido definido, o script atribui `group` automaticamente.
- O script aplica `segment-start`, `segment-middle` e `segment-end` conforme a posição dos botões e atualiza as classes quando um botão é adicionado ou removido. Não é preciso aplicá-las manualmente.
- Use um tamanho e um esquema de cores para todo o grupo. Uma borda cinza fina contorna o conjunto, e uma única linha separa cada par de botões. A variante de cada botão muda apenas seu preenchimento. Mesmo os botões transparentes ficam delimitados pela borda do grupo.
- Para combinar uma ação principal e um menu, use um [botão dividido](/pt-br/components/actions/buttons/#botão-com-menu).

## Variantes

### Orientação

Por padrão, os botões ficam em uma linha. Aplique `data-orientation="vertical"` ao contêiner para empilhá-los em uma coluna com a mesma largura e um único contorno. Essa disposição funciona bem em uma barra lateral estreita. O script também aceita `aria-orientation="vertical"` e transfere seu valor para `data-orientation`.

:::example {id="components/button-group/orientation" label="Orientação"}
:::

### Botões de ícone

Agrupe botões de ícone para montar, por exemplo, uma barra de formatação. Os segmentos compartilham uma borda, têm cantos retos na junção e preservam o arredondamento externo. É possível combinar botões de ícone e botões com rótulo do mesmo tamanho.

:::example {id="components/button-group/icon-buttons" label="Grupo de botões de ícone"}
:::

### Conteúdo excedente

Se faltar largura, o grupo passa para uma coluna que ocupa todo o espaço disponível. Mantém o contorno externo e uma única linha em cada junção. Quando volta a caber, retorna à disposição horizontal, sem rolagem lateral. O script respeita uma orientação `data-orientation` explícita.

Para manter uma única linha, aplique `overflow="more"`. Os botões que não couberem passam para um menu no segmento final “Mais” (⋯), que mantém o tamanho e a aparência do grupo. Cada item exibe o ícone e o nome do botão original e o aciona. O recolhimento começa pelo fim. Use `priority` para definir a prioridade: `priority="1"` é a mais alta. Quanto maior o número, mais cedo o botão vai para o menu. Um botão sem prioridade sai primeiro. Com `priority="pin"`, ele permanece na linha. O botão principal e o que estiver pressionado também permanecem. O script aplica `sf-button-group-out` aos botões recolhidos.

:::example {id="components/button-group/overflow" label="Empilhamento e menu “Mais” em um contêiner estreito"}
:::

## Estados

### Botão pressionado

Um botão com `aria-pressed="true"` ou com a classe `active` fica acima dos vizinhos, e sua borda aparece sobre as divisórias do grupo. Use `aria-pressed` apenas para um botão que alterne uma opção independentemente dos demais. Há uma exceção para a seleção de tema: em um grupo de botões `sf-theme-button` com `data-theme`, o próprio Framework define `aria-pressed` e mantém pressionado o botão do tema selecionado (consulte [Tema](/pt-br/components/tools/theme/)).

:::example {id="components/button-group/state-pressed" label="Botões de alternância agrupados"}
:::

### Foco

Ao navegar com Tab, o contorno de foco aparece dentro do botão atual, acima das bordas comuns. Assim, os segmentos vizinhos não o cortam. Um clique de mouse não mostra o contorno. O exemplo usa `focus-visible` para reproduzir o estilo de `:focus-visible`.

:::example {id="components/button-group/state-focus" label="Botão em foco dentro do grupo"}
:::

## Acessibilidade

- O contêiner com papel `group` e nome acessível informa que os botões estão relacionados.
- Cada botão continua sendo uma parada de Tab e mantém sua ação nativa. O grupo não intercepta o acionamento.
- Para escolher um valor entre vários, o Smart Button Group cria `radiogroup` e gerencia uma única parada de Tab. Reserve o papel `toolbar` para barras de ferramentas que implementem toda a navegação por setas.
- O script mantém `aria-orientation` apenas nos papéis compatíveis (`toolbar`, `radiogroup`, `tablist`, `menu`, `listbox` e `tree`). No papel `group`, remove o atributo.
- Em interfaces da direita para a esquerda, as bordas e os cantos externos dos segmentos se invertem.

## JavaScript

Ao carregar a página, o script encontra os grupos `.sf-button-group`, define o papel e a orientação, posiciona os segmentos e acompanha mudanças no conjunto. Para marcação inserida depois, há duas funções:

- `SF.ButtonGroup.init(target)` inicializa todos os grupos dentro de `target` (por padrão, `document`), inclusive o próprio `target` se ele for um grupo.
- `SF.ButtonGroup.sync(group)` recalcula uma vez o papel, a orientação e os segmentos de um grupo.

O componente não emite eventos. `SF.ButtonGroup` fica disponível com o script do componente, que o Loader carrega ao encontrar `.sf-button-group`. `SF.Loader` fica disponível quando `sf-loader-init` é disparado em `window`. `SF.Loader.ready('ButtonGroup', callback)` executa o callback depois que o componente é registrado.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ButtonGroup', () => {
  SF.ButtonGroup.init(document.querySelector('#toolbar-area'));
}));
```

## Classes

| Função | Classes |
|:---|:---|
| Bloco | `sf-button-group` |
| Partes | `sf-button-group-message`, `sf-button-group-message--size-1/2`, `sf-button-group-message--size-1/3`, `sf-button-group-message--size-2`, `sf-button-group-out` |
| Modificadores | `sf-button-group--invalid` |

A mesma folha de estilos contém as classes do trilho do [controle segmentado](/pt-br/smart/actions/segmented/#notas-do-desenvolvedor). O próprio `sf-segmented` aplica `sf-button-group--backdrop-color`, `sf-button-group--backdrop-media`, `sf-button-group--folded`, `sf-button-group--full-width`, `sf-button-group--on-surface`, `sf-button-group--plate-raised`, `sf-button-group--primary`, `sf-button-group--radius-default`, `sf-button-group--radius-rounded`, `sf-button-group--radius-square`, `sf-button-group--secondary`, `sf-button-group--segmented`, `sf-button-group--size-1/2`, `sf-button-group--size-1/3`, `sf-button-group--size-2`, `sf-button-group--size-3`, `sf-button-group-count`, `sf-button-group-icon-only`, `sf-button-group-label--hidden`, `sf-button-group-narrow`, `sf-button-group-plate` e `sf-button-group-segment`. O grupo de botões não precisa dessas classes.

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis públicas permitem personalizar o componente. Seus nomes são estáveis. Mudanças de nome ou remoções exigem aviso prévio no histórico de alterações, assim como nos atributos. Por padrão, o Framework não as define. Configure-as em `.sf-button-group` ou em um ancestral para alterar a aparência em repouso. Os estados de ponteiro, foco, pressionamento, desabilitação e erro têm prioridade.

| Variável | O que controla | Padrão |
|:---|:---|:---|
| `--sf-button-group-background-color` | Fundo do trilho da variante segmentada em repouso. | `var(--sf-surface-container)`, conforme a aparência |
| `--sf-button-group-padding` | Espaçamento interno do trilho em todos os lados e distância entre os segmentos. O arredondamento do indicador permanece concêntrico. | `var(--sf-a4)`, conforme a aparência e o tamanho |
| `--sf-button-group-radius` | Raio dos cantos do trilho. Por padrão, é o mesmo raio do sistema usado nos botões próximos. O segmento e o fundo que indica a seleção usam esse raio menos o espaçamento interno, respeitando o mínimo de `a2` para manter os cantos concêntricos. Se definido, o atributo `radius` tem prioridade. | `var(--sf-button-radius, var(--sf-radius--ui))`, conforme a aparência e o tamanho |
| `--sf-button-group-color` | Cor do rótulo e do ícone do segmento não selecionado em repouso. Os estados de ponteiro, pressionamento e desabilitado mantêm suas cores. | `var(--sf-on-surface-container-variant)`, conforme a aparência |
| `--sf-button-group-plate-background-color` | Fundo do indicador do segmento selecionado. O estado desabilitado tem um fundo próprio. | `var(--sf-place--plate, light-dark(var(--sf-surface-raised), var(--sf-surface-container-active)))`, conforme a aparência e o esquema |
| `--sf-button-group-plate-color` | Cor do rótulo, do ícone e do número do segmento selecionado. | `var(--sf-place--on-plate, var(--sf-on-surface))`, conforme a aparência e o esquema |
| `--sf-button-group-count-color` | Cor do número no segmento não selecionado. No segmento selecionado, o número usa a cor de conteúdo do indicador. | `currentColor`, conforme a aparência |

```css
.sf-button-group {
  --sf-button-group-radius: 0;
}
```

### Funcionamento interno

Estas variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Nomes e comportamento podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de `.sf-button-group`. Quando não há valor padrão, apenas os modificadores definem a variável.

| Variável | Padrão | Propriedades afetadas |
|:---|:---|:---|
| `--sf-button-group--count-gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button-group.sf-button-group--segmented`: `var(--sf-ui-1--text-space-x)` | `margin-inline-start` |
| `--sf-button-group--padding` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-padding, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-ui-1--space-y-tightness-low)))` | `--sf-button-group--plate-inner-radius`, `gap`, `padding`, `--sf-button-group--segment-padding-block`, `--sf-button-group--segment-padding-inline-start`, `--sf-button-group--segment-padding-inline-end` |
| `--sf-button-group--plate-fill` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button-group--segmented.sf-button-group--primary`: `var(--sf-button-group-plate-background-color, var(--sf-primary))` | `--sf-button--background-color`, `background-color` |
| `--sf-button-group--plate-inner-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button-group.sf-button-group--segmented`: `max(var(--sf-a2), calc(var(--sf-button-group--plate-radius) - var(--sf-button-group--padding)))` | `border-radius` |
| `--sf-button-group--plate-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-radius, var(--sf-button-radius, var(--sf-radius--ui)))` | `--sf-button-group--radius`, `--sf-button-group--plate-inner-radius` |
| `--sf-button-group--plate-shadow` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button-group--segmented.sf-button-group--primary`: `none` | `--sf-button--box-shadow`, `box-shadow` |
| `--sf-button-group--plate-variant` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button-group--segmented.sf-button-group--plate-raised`: `var(--sf-on-surface-raised-variant)` | `--sf-on-surface-variant` |
| `--sf-button-group--radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group--plate-radius)` | `border-radius` |
| `--sf-button-group--segment-padding-block` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-top) - var(--sf-button-group--padding)))` | `padding-top`, `padding-bottom`, `padding-block`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-button-group--segment-padding-inline-end` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-end) - var(--sf-button-group--padding)))` | `padding-inline-end` |
| `--sf-button-group--segment-padding-inline-start` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-start) - var(--sf-button-group--padding)))` | `padding-inline-start` |
| `--sf-button-group--text-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button-group.sf-button-group--segmented`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-button-group--text-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button-group.sf-button-group--segmented`: `var(--sf-text-size-1)` | `font-size` |

## Veja também

- [Botões](/pt-br/components/actions/buttons/)
- [Componente inteligente de controle segmentado](/pt-br/smart/actions/segmented/)
