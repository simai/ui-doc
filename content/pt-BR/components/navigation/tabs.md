---
title: "Abas"
description: "Alterne entre seções de conteúdo relacionadas na mesma página."
profile: reference
---

# Abas

:badge[sf-tabs]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

As abas alternam entre seções relacionadas sem sair da página. Use rótulos curtos e agrupe as seções que descrevem o mesmo objeto. Para um processo com etapas em ordem definida, use [passos](/pt-br/components/navigation/step/).

## Exemplo

:::example {id="components/tabs/overview" label="Abas sublinhadas"}
:::

## Marcação

O exemplo acima mostra a marcação mínima. Dentro do `sf-tabs`, o `sf-tabs-top-container` contém a lista de abas `sf-tabs-top`. Seu irmão `sf-tabs-main-container` contém os painéis `sf-tabs-main-tab`.

- Aplicar `flex flex-col` na raiz `sf-tabs`. Os modificadores de raiz configuram a variante e o tamanho.
- O `sf-tabs-top-container` usa o utilitário `flex` e desenham a linha abaixo das abas.
- Dê `sf-tabs-top` a `flex` utilitário e um `aria-label`. Coloque as abas diretamente dentro dela.
- Cada aba é um `sf-button` (ou `sf-icon-button`) com uma variante de botão, esquema e tamanho, tipicamente `sf-button--default sf-button--primary sf-button--size-1`. Coloque o rótulo em `sf-button-text-container`. A variante da aba fornece as cores, e a aba organiza seu próprio ícone e rótulo sem `flex items-cross-center` no botão.
- Os painéis em `sf-tabs-main-container` correspondem a abas em ordem de origem. Forneça um `sf-tabs-main-tab` por aba.
- A linha de abas não quebra nem rola. As abas que não cabem vão para o botão “Mais (n)” no fim da linha. A aba selecionada permanece visível, e a ordem das abas é preservada.

## Variantes

### Aparência

`sf-tabs--underline`, `sf-tabs--pills` • [referência](#classes)

As abas têm duas variantes. A variante de sublinhamento padrão (explicitamente `sf-tabs--underline`) coloca as abas de texto lado a lado e sublinha a etiqueta selecionada para a sua largura de texto. Use-a para seções de página ou de cartão. A variante `sf-tabs--pills` deixa 4 px entre as abas. A pílula selecionada usa um preenchimento primário suave (`--sf-primary-container`). Outras pílulas têm texto simples, sem borda e um destaque no plano de segurança. Use as pílulas para filtros ou seleção do período.

A etiqueta selecionada torna-se semi- aberrante sem alterar a largura, por isso as abas vizinhas permanecem no lugar.

:::example {id="components/tabs/appearance" label="Abas sublinhadas e abas com fundo arredondado"}
:::

### Tamanho

`sf-tabs--size-1-2`, `sf-tabs--size-1`, `sf-tabs--size-2` • [referência](#classes)

O tamanho da aba segue a escala do botão. O modificador de raiz define o tamanho da fonte, o espaçamento interno e o espaçamento dos ícones. Dê a cada botão a um tamanho correspondente (`sf-button--size-1/2`, `sf-button--size-1` ou `sf-button--size-2`). Uma aba do tamanho 1 tem 40 px de altura, como um botão do tamanho 1.

:::example {id="components/tabs/sizes" label="Três tamanhos"}
:::

### Orientação

`sf-tabs--vertical` • [referência](#classes)

Por padrão, as abas formam uma linha acima dos painéis. Use `sf-tabs--vertical` para colocá-las em uma coluna ao lado do painel, por exemplo em configurações com muitas seções. Aplique `flex flex-row` à raiz e `flex flex-col` à lista. Nesse caso, as setas para cima e para baixo alternam entre as abas.

:::example {id="components/tabs/orientation" label="Orientação das abas"}
:::

### Abas com apenas um ícone

Use o `sf-icon-button` para abas apenas com ícones em uma barra de ferramentas compacta. Dê a cada botão um `aria-label` e esconda o seu ícone com o `aria-hidden="true"`.

:::example {id="components/tabs/icons" label="Abas com apenas um ícone"}
:::

## Estados

### Selecionado

A aba e o painel selecionados recebem `selected`. Outros painéis recebem `hidden`. Defina a aba inicial com um `data-active-index` baseado em zero na raiz ou `selected` em uma aba. Caso contrário, a primeira aba abre. O script mantém o `data-active-index` sincronizado, e mudando as abas de troca de atributo.

:::example {id="components/tabs/state-selected" label="Segunda aba selecionada"}
:::

### Desativado

Defina o `disabled` no botão, adicione a classe `disabled` ou use o `aria-disabled="true"` para evitar a seleção. Clique em e na navegação com teclas de seta, pule a aba desativada.

:::example {id="components/tabs/disabled" label="Aba desativada"}
:::

### Foco

A aba que recebe foco exibe o indicador `:focus-visible` do botão. O exemplo usa a classe `focus-visible`, à qual o botão aplica o mesmo estilo da pseudoclasse.

:::example {id="components/tabs/state-focus" label="Aba com foco"}
:::

## Como usar

### Nomes anteriores

Os nomes anteriores permanecem disponíveis até 2027-01-01. O seu uso aparece no `SF.deprecations`.

| Anterior | Atual |
|:---|:---|
| `sf-tabs` sem um modificador: botões preenchidos | Variante removida. Sem um modificador, as abas usam um sublinhado. |
| `sf-tabs--full` | As abas sublinhadas compartilham a linha uniformemente, cada uma pelo menos tão ampla como a sua etiqueta. |
| `sf-tab` com peças `nav > ul > li` e `sf-tab-inactive` / `sf-tab-active` | `sf-tabs` com botões em `sf-tabs-top` |
| `data-active` na raiz `sf-tab` | `data-active-index` na raiz ou `selected` em uma aba |
| `SF.Tab` | `SF.Tabs.init()` e `SF.Tabs.activate()` |
| Evento `sf:tab-change` | As abas baseadas em classes não têm nenhum evento de mudança. Observe o `data-active-index` ou use o `<sf-tabs>` com o seu evento `sf-tabs-change`. |

A página anterior de um único tab redireciona aqui.

## Acessibilidade

O script atribui automaticamente papéis e relações:

- `sf-tabs-top` recebe `role="tablist"` e `aria-orientation` (`vertical` para `sf-tabs--vertical`). Se a lista não tiver um `aria-label`, ele pega o rótulo da raiz.
- As páginas recebem `role="tab"`, `aria-selected`, `aria-controls`, e um nome acessível do rótulo. Os painéis recebem `role="tabpanel"`, `aria-labelledby` e `tabindex="0"`.
- Apenas a aba selecionada participa da sequência de Tab.

As setas para a esquerda e para a direita selecionam e abrem a aba disponível adjacente. Em grupos verticais, use as setas para cima e para baixo. Em layouts da direita para a esquerda, a navegação horizontal se inverte. Home e End selecionam a primeira e a última aba. Enter e a barra de espaço ativam o botão. Dê a cada grupo seu próprio `aria-label`.

## JavaScript

O script carrega automaticamente para cada `.sf-tabs`, incluindo as instâncias adicionadas mais tarde. Observa abas e painéis para que você possa adicionar pares sem reiniciar. Ele pula raízes renderizadas pelo componente inteligente `<sf-tabs>`. Apenas o componente inteligente envia o evento `sf-tabs-change`.

:::example {id="components/tabs/dynamic" label="Adição de uma aba"}
:::

O `SF.Tabs.activate(root, index)` abre uma aba por índice. O `SF.Tabs.init(target)` inicializa as raízes dentro do `target` e atualiza a marcação alterado. O componente registra a classe `Tabs`. O `SF.Loader` está disponível até que o `window` receba o `sf-loader-init`. O `SF.Loader.ready('Tabs', callback)` liga para o `callback` quando o script carrega.

:::example {id="components/tabs/activate" label="Ativação de uma aba por código" preview=sandbox}
:::

## Classes

| Elemento | Classes |
|:---|:---|
| Bloco | `sf-tabs` |
| Peças | `sf-tabs-count`, `sf-tabs-errors`, `sf-tabs-icon-only`, `sf-tabs-main-container`, `sf-tabs-more`, `sf-tabs-more-errors`, `sf-tabs-name`, `sf-tabs-overflowed`, `sf-tabs-said`, `sf-tabs-settings`, `sf-tabs-settings-handle`, `sf-tabs-settings-label`, `sf-tabs-settings-list`, `sf-tabs-settings-pin`, `sf-tabs-settings-row`, `sf-tabs-squeezed`, `sf-tabs-top`, `sf-tabs-top-container`, `sf-tabs-top-container--tools` |
| Modificadores | `sf-tabs--edge-fade`, `sf-tabs--overflow-more`, `sf-tabs--overflow-wrap`, `sf-tabs--pills`, `sf-tabs--sticky`, `sf-tabs--underline`, `sf-tabs--vertical` |
| Tamanhos | `sf-tabs--size-1`, `sf-tabs--size-1-2`, `sf-tabs--size-2` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos do componente. Renomeações e remoções exigem aviso prévio no histórico de alterações, assim como as mudanças em atributos. Você pode defini-las no componente (`.sf-tabs`) ou em um ancestral. Elas controlam a aparência em repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Controles | Padrão |
|:---|:---|:---|
| `--sf-tabs-color` | Adormecendo a cor do texto e do ícone nas variantes `underline` e `full`. A aba selecionada tem a sua própria cor. | `var(--sf-on-surface-variant)` (varie por variante) |
| `--sf-tabs-indicator-color` | Sublinha a cor da aba selecionada na variante `underline`. | `var(--sf-primary)` (varie por variante) |
| `--sf-tabs-indicator-width` | Sublinha a espessura abaixo da etiqueta selecionada na variante sublinhada. A altura da aba permanece a mesma. | `calc(var(--sf-px) * 2)` (varie por variante e tamanho) |
| `--sf-tabs-border-color` | Cor do divisor abaixo da linha de aba. As variantes `pills`, `full` e vertical omitem o divisor. | `var(--sf-outline-variant)` (varie por variante) |
| `--sf-tabs-border-width` | Espessura do divisor abaixo da linha de aba. A linha `underline` está no divisor. | `var(--sf-px)` (varie por variante) |
| `--sf-tabs-gap` | Espaço entre abas. As abas sublinhadas sentam-se em flush, as pílulas usam -- sf-space-1 e as abas verticais usam -- sf-space-1/4. | `var(--sf-space-0)` (varie por variante e tamanho) |
| `--sf-tabs-padding-inline` | A aba de sublinhamento e as abas verticais. A etiqueta não tem a aba de sublinhamento, por isso a aba de sublinhamento corresponde à sua largura de texto. A aba de sublinhamento usa o aba de botão para o tamanho da aba (- sf- ui- N- espace- x, onde N é o tamanho). A menos que as abas compartilhem a linha igualmente (adaptada), a primeira aba não tem aba de comando e a última não tem aba de rastreamento. A aba vertical usa o -- sf- espaço-1, como uma coluna de menu. | `var(--sf-ui-1--space-x)` (varie por variante e tamanho) |
| `--sf-tabs-sticky-top` | Desvio superior de uma linha de aba pegajosa. Defina-a para a altura do cabeçalho fixo acima da linha. | `var(--sf-0)` |

```css
.sf-tabs {
  --sf-tabs-color: var(--sf-on-surface-variant);
}
```

### Implementação

As demais variáveis são internas. Os modificadores definem seus valores e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-tabs`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Definições |
|:---|:---|:---|
| `--sf-tabs--bar-pad` | Sem valor inicial. Exemplo de regra que define o valor: `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs, .sf-tabs:has(> .sf-tabs-top-container.sf-bar)):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `calc(var(--sf-ui-1--space-y-tightness-default) + var(--sf-bar--gap, var(--sf-space-1/3)))` | `--sf-button--padding-top`, `--sf-button--padding-bottom`, `--sf-icon-button--padding-top`, `--sf-icon-button--padding-bottom` |
| `--sf-tabs--fade` | Sem valor inicial. Exemplo de regra que define o valor: `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-space-2)` | `--sf-tabs--fade-start`, `--sf-tabs--fade-end`, `mask-image`, `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--fade-end` | Sem valor inicial. Exemplo de regra que define o valor: `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-right`, `--sf-tabs--fade-left` |
| `--sf-tabs--fade-left` | Sem valor inicial. Exemplo de regra que define o valor: `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-start)` | `mask-image` |
| `--sf-tabs--fade-right` | Sem valor inicial. Exemplo de regra que define o valor: `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-end)` | `mask-image` |
| `--sf-tabs--fade-start` | Sem valor inicial. Exemplo de regra que define o valor: `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--focus-ink` | Desativar. Definir por modificadores como `.sf-tabs-top .sf-button`: `var(--sf-on-surface)` | `--sf-focus--color` |
| `--sf-tabs--icon-gap` | Desativar. Definir por modificadores como `.sf-tabs.sf-tabs--size-1-2:is(.sf-tabs--underline, .sf-tabs--vertical, :not(.sf-tabs--pills)) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-ui-1/2--text-space-x)` | `-moz-column-gap`, `column-gap` |
| `--sf-tabs--icon-line` | Desativar. Definir por modificadores como `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))).sf-tabs--size-1-2 > .sf-tabs-top-container > .sf-tabs-top .sf-icon-button`: `var(--sf-text-height-1/2)` | `width`, `inline-size` |
| `--sf-tabs--line-drop` | Desativar. Definir por modificadores como `.sf-tabs:is(.sf-tabs--underline, :not(.sf-tabs--pills):not(.sf-tabs--vertical)) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-button--padding-bottom)` | `bottom`, `inset-block-end` |
| `--sf-tabs--narrow` | Desativar. Definir por modificadores como `.sf-tabs-top-container > .sf-tabs-top`: `1` | — |
| `--sf-tabs--padding-inline` | Desativar. Definir por modificadores como `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-tabs-padding-inline, var(--sf-ui-1--space-x))` | `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end`, `flex` |
| `--sf-tabs-top--gap` | Desativar. Definir por modificadores como `.sf-tabs.sf-tabs--full > .sf-tabs-top-container > .sf-tabs-top`: `0` | `gap` |
| `--sf-tabs-top--margin` | Desativar. Definir por modificadores como `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top`: `0 0 calc(var(--sf-tabs-border-width, var(--sf-tabs--border-width, var(--sf-px))) * -1) 0` | `margin` |
| `--sf-tabs-top-container--border-color` | Desativar. Definir por modificadores como `.sf-tabs--pills > .sf-tabs-top-container`: `transparent` | `border-color` |
| `--sf-tabs-top-container--border-width` | Desativar. Definir por modificadores como `.sf-tabs--pills > .sf-tabs-top-container`: `0` | `border-width` |
| `--sf-tabs-top-container--padding-bottom` | Sem valor inicial. Exemplo de regra que define o valor: `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-bottom` |
| `--sf-tabs-top-container--padding-inline-end` | Sem valor inicial. Exemplo de regra que define o valor: `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-end` |
| `--sf-tabs-top-container--padding-inline-start` | Sem valor inicial. Exemplo de regra que define o valor: `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-start` |
| `--sf-tabs-top-container--padding-top` | Sem valor inicial. Exemplo de regra que define o valor: `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-top` |

## Veja também

- [Etapas](/pt-br/components/navigation/step/)
- [Componente inteligente das abas](/pt-br/smart/navigation/tabs/)
