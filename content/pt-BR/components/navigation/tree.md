---
title: "Árvore"
description: "Apresente pastas, seções ou categorias em uma hierarquia com ramos que podem ser expandidos e recolhidos."
profile: reference
---

# Árvore

:badge[sf-tree]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

A árvore apresenta uma hierarquia de pastas, seções ou categorias. O usuário pode expandir e recolher os ramos. Para navegar pelas seções de um site com submenus, use um [menu](/pt-br/components/navigation/menu/). Para dois níveis, geralmente basta um [lista](/pt-br/smart/content/list-item/).

## Exemplo

:::example {id="components/tree/overview" label="Árvore de arquivos"}
:::

## Marcação

O exemplo acima mostra a marcação mínima. A raiz `sf-tree` contém nós `sf-tree-item`. Cada nó contém uma linha `sf-tree-item-container` e, para um ramo, um `sf-tree-group` de crianças.

- Dê à raiz `sf-tree` um `aria-label`. A raiz e os nós organizam o seu conteúdo em colunas, com 4 px entre as linhas e entre um ramo e o grupo. O script define o papel `tree`.
- Cada `sf-tree-item` é uma criança direta da raiz ou de um grupo. Sua linha `sf-tree-item-container` usa o `flex items-cross-center` e contém um botão de comutação, um ícone do tipo `sf-tree-node-icon` e um rótulo `sf-tree-item-name`.
- Ninho crianças em um `sf-tree-group` dentro do pai. O grupo fornece indentação e `role="group"`. O script agrupa nós colocados diretamente dentro de um pai.
- Iniciar cada linha de ramos com um `sf-icon-button` ou um `sf-tree-chevron` contendo `chevron_right` ou `keyboard_arrow_down`. Use o `sf-tree-toggle-spacer` nessa posição para uma folha.
- O rótulo pode ser um link `<a href>`. Nesse caso, pressionar Enter no nó abre o link.

### Nó da árvore

Um nó `sf-tree-item` tem uma linha contendo um ramo comutar, ícone e etiqueta. Num ramo, um `sf-tree-group` de crianças segue imediatamente a linha. Use os nós dentro de uma raiz `sf-tree`, que fornece suporte para expansão, papéis e teclado.

Os atributos do nó incluem `open` para um ramo expandido, `data-value` para o seu valor de evento, `data-open-icon` e `data-closed-icon` para os ícones de tipo expandido e colapsado (por padrão `folder_open` e `folder`) e `aria-disabled="true"` para um nó desativado.

:::example {id="components/tree-item/overview" label="Ramo e folha"}
:::

#### Icone do nó

Coloque o ícone do tipo `sf-icon sf-tree-node-icon` entre a opção e a etiqueta. Use uma pasta para um ramo e um ícone de página, arquivo ou imagem para uma folha, conforme apropriado. O ícone usa uma cor mudada e herda a cor da etiqueta no painel ou em uma linha selecionada. Para alterar a sua cor, ajuste o `--sf-tree-item-icon-color` (ver [Variáveis](#variáveis)). Numa árvore sem ícones do tipo, apenas o chevron precede a etiqueta.

:::example {id="components/tree-item/icon" label="Nós com ícones"}
:::

#### rótulo vinculado

Se o nó leva a uma página, use `<a class="sf-tree-item-name">` como rótulo. Pressionar Enter no nó abre o link. Aplique `tabindex="-1"` ao link para removê-lo da sequência de `Tab`, pois o próprio nó já recebe foco.

:::example {id="components/tree-item/link" label="Rótulos com links"}
:::

## Variantes

### Controle de expansão

O script coloca um chevron `keyboard_arrow_down` para um ramo aberto ou um chevron `chevron_right` para um fechado em um `sf-icon-button` ou `sf-tree-chevron`. Clicando na opção comutar expande ou colapsa o ramo. Clicando em outro lugar da linha foca-o. Numa árvore sem seleção, isto também expande o ramo ou abre a folha. O script muda o ícone do ramo entre `folder_open` e `folder`. Use o [componente inteligente da árvore](/pt-br/smart/navigation/tree/) para a seleção da caixa de seleção.

:::example {id="components/tree/toggle" label="Botão e seta de expansão"}
:::

### Tamanho

`sf-tree--size-1/2`, `sf-tree--size-2` • [referência](#classes)

A linha da árvore segue a escala de tamanho dos controles. A altura da linha, as colunas da seta e do ícone e o texto do rótulo usam o mesmo tamanho. O padrão é 1, com 40 px de altura (36 px no celular). Use `sf-tree--size-1/2` em painéis estreitos ou `sf-tree--size-2` para linhas maiores. Cada nível recebe um recuo equivalente à coluna da seta mais o espaçamento. Assim, o ícone do filho fica sob o rótulo do pai.

:::example {id="components/tree/sizes" label="Tamanhos 1/2, 1 e 2"}
:::

### Árvore estática

`sf-tree--static` • [referência](#classes)

Use `sf-tree--static` para descrever uma estrutura no texto, como arquivos de um projeto ou seções da documentação. A árvore usa uma lista `ul`/`li` de grupos `sf-tree-group`, sem setas, ações de clique, paradas de Tab nem destaque. As linhas seguem a altura do texto comum e os rótulos usam fonte monoespaçada. Quando falta espaço, a observação `sf-tree-item-note` passa para baixo do rótulo. O script ignora árvores estáticas.

:::example {id="components/tree/static" label="Estrutura do projeto"}
:::

### Alinhamento das folhas

Numa folha, o `sf-tree-toggle-spacer` reserva o espaço de comutação e alinha as etiquetas das folhas com as etiquetas dos ramos. Se nenhum nó se expandir, definir o `data-sf-tree-flat="true"` na raiz para remover estes travessões.

:::example {id="components/tree/alignment" label="Alinhamento das folhas"}
:::

## Estados

Ao passar o ponteiro, o componente destaca apenas a linha sob o ponteiro com `--sf-surface-container-hover`. A linha pai mantém seu próprio fundo.

### Expandido

A classe ou atributo `open` em um nó revela o seu grupo. O script mantém ambos sincronizados, define o `aria-expanded` nos ramos e atualiza o ícone de comutação. Remove o `open` das folhas.

:::example {id="components/tree/states" label="Ramos recolhidos e expandidos"}
:::

### Selecionado

Defina o `data-selection` na raiz para activar a seleção. Use o `single` para um nó ou o `multiple` para vários. Em modo múltiplo, a raiz recebe o `aria-multiselectable`. Pressione o espaço ou clique em uma linha para selecioná-lo. Um nó selecionado recebe o `aria-selected="true"`, a classe `active`, e uma preenchimento primário suave (`--sf-primary-container`). O hover escurece a cor selecionada por um passo. Sem o `data-selection`, o espaço ativa o nó, assim como Enter ativa uma folha.

:::example {id="components/tree/state-selected" label="Nó selecionado"}
:::

### Página atual

Para a navegação da página, marque a página atual com `aria-current="page"`. Sua linha recebe um texto primário e semi- aborrecido. O chevron e o ícone usam a cor da etiqueta. Um ancestral colapsado da página atual tem uma etiqueta semi- aborrecida sem o preenchimento, mantendo a localização atual visível mesmo dentro de um ramo fechado.

:::example {id="components/tree/current" label="Página atual e ramo superior recolhido"}
:::

### Desativado

O `aria-disabled="true"` dims um nó e suprime o realce do painel. Insira não ativa uma folha desativada.

:::example {id="components/tree/state-disabled" label="Nó desativado"}
:::

### Foco

Um nó focado recebe um anel `:focus-visible`. O exemplo usa a classe `focus-visible`, que os estilos de componentes como a pseudo- classe.

:::example {id="components/tree/state-focus" label="Nó com foco"}
:::

## Acessibilidade

O script atribui `role="tree"` à raiz, `role="treeitem"` aos nós, `role="group"` aos grupos e `aria-expanded` aos ramos. Apenas um nó participa da sequência de Tab. Forneça `aria-label` ou `aria-labelledby` na raiz.

As setas para cima e para baixo movem o foco entre os nós visíveis. Home e End levam ao primeiro e ao último nó visível. A seta para a direita expande um ramo ou, se já estiver aberto, leva ao primeiro filho. A seta para a esquerda recolhe o ramo ou leva ao nó pai. Enter expande um ramo ou ativa uma folha. A barra de espaço seleciona um nó. Digitar letras move o foco para um nó cujo rótulo começa com elas.

O controle de expansão permite executar com o ponteiro as ações das setas do teclado. O atributo `aria-expanded` do nó já informa seu estado. Use `tabindex="-1"` e `aria-hidden="true"` no controle para evitar paradas de Tab e rótulos duplicados no nome acessível do nó.

## JavaScript

O script carrega automaticamente para cada `.sf-tree`, incluindo árvores adicionadas mais tarde. Ele pula raízes dentro do componente inteligente `<sf-tree>`.

| Função | Comportamento |
|:---|:---|
| `SF.Tree.init(target)` | Inicia as árvores em `target`. |
| `SF.Tree.sync(root)` | Atualiza papéis, grupos e ícones após alterações de marcação. |
| `SF.Tree.open(item)`, `SF.Tree.close(item)`, `SF.Tree.toggle(item)` | Expanda, colapse ou comuta um ramo. Cada um retorna o `false` para uma folha. |

Eventos bolha e têm os mesmos nomes que os do componente inteligente `<sf-tree>`:

| Evento | Alvo e acionamento | `event.detail` |
|:---|:---|:---|
| `sf-tree-toggle` | Nodo: um ramo se expande ou colapsa. | `id`, `open`, `value` |
| `sf-tree-open` | Nodo: Insira em uma folha cujo rótulo não é um link. | `id`, `value` |
| `sf-tree-select` | Root: muda de seleção. | `ids`, `id`, `selected` |

`id` e `value` vêm do atributo `data-value` do nó. `detail` carrega dados apenas. Use o `event.target` para o nó. Para `sf-tree-select`, o alvo é a raiz, então encontre o nó por `id`. Habilite a seleção com o `data-selection` definido em `single` ou `multiple`.

O componente registra a classe `Tree`. O `SF.Loader` está disponível quando o `window` recebe o `sf-loader-init`. O `SF.Loader.ready('Tree', callback)` chama o `callback` quando o script carrega.

No exemplo, os botões expandem e colapsam um ramo do código. Pressionando Intro em um arquivo envia o `sf-tree-open`, e a página mostra o nome do arquivo.

:::example {id="components/tree/open" label="Controle da árvore por código" preview=sandbox log="sf-tree-toggle sf-tree-open" log_open=true}
:::

## Classes

**`sf-tree`**

| Elemento | Classes |
|:---|:---|
| Bloco | `sf-tree` |
| Peças | `sf-tree-check`, `sf-tree-chevron`, `sf-tree-group`, `sf-tree-node-icon`, `sf-tree-toggle-spacer` |
| Modificadores | `sf-tree--static` |
| Tamanhos | `sf-tree--size-1/2`, `sf-tree--size-2` |

**`sf-tree-item`**

| Elemento | Classes |
|:---|:---|
| Bloco | `sf-tree-item` |
| Peças | `sf-tree-item-container`, `sf-tree-item-name`, `sf-tree-item-note`, `sf-tree-item-retry`, `sf-tree-item-spinner` |
| Modificadores | `sf-tree-item--error`, `sf-tree-item--hidden`, `sf-tree-item--holds-current`, `sf-tree-item--loading`, `sf-tree-item--mark`, `sf-tree-item--more` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos do componente. Renomeações e remoções exigem aviso prévio no histórico de alterações, assim como as mudanças em atributos. Você pode defini-las no componente (`sf-tree-item, .sf-tree-item`) ou em um ancestral. Elas controlam a aparência em repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Controles | Padrão |
|:---|:---|:---|
| `--sf-tree-item-gap` | Lacuna entre o chevron, a caixa de seleção, o ícone e o nome. O passo de indentação de árvores sf segue esta lacuna. | `var(--sf-space-1\/2)` |
| `--sf-tree-item-name-color` | Nome cor fora de uma árvore. Dentro de uma árvore, o nome herda a cor da sua linha. | `var(--sf-primary)` |
| `--sf-tree-item-icon-color` | Chevron e cor do ícone. | `var(--sf-on-surface-variant)` |
| `--sf-tree-item-drop-background-color` | Fundo de um nó alvo de uma gota. | `var(--sf-primary-container)` |
| `--sf-tree-item-drop-outline-color` | Anel em um nó alvo de uma gota. | `var(--sf-primary)` |

```css
sf-tree-item, .sf-tree-item {
  --sf-tree-item-gap: var(--sf-space-1\/2);
}
```

Estas variáveis fazem parte da interface pública de estilos do componente. Renomeações e remoções exigem aviso prévio no histórico de alterações, assim como as mudanças em atributos. Você pode defini-las no componente (`sf-tree, .sf-tree`) ou em um ancestral. Elas controlam a aparência em repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Controles | Padrão |
|:---|:---|:---|
| `--sf-tree-gap` | Lacuna entre as linhas (4 px, como em uma coluna de menu). | `var(--sf-space-1\/4)` |
| `--sf-tree-padding-inline` | Acolchoamento em linha em ambos os lados das linhas. | `var(--sf-space-1)` |
| `--sf-tree-indent` | Indentação por nível. Por padrão, a primeira coluna largura mais a linha lacuna coloca a primeira coluna do filho abaixo do segundo pai. | `calc(var(--sf-icon-size-3) + var(--sf-tree-item-gap))` |
| `--sf-tree-radius` | Raio de canto da fila. | `var(--sf-radius--ui)` |
| `--sf-tree-color` | Cor do texto da linha. | `var(--sf-on-surface)` |
| `--sf-tree-selected-background-color` | Preencher a linha selecionada ou atual. | `var(--sf-primary-container)` |

```css
sf-tree, .sf-tree {
  --sf-tree-radius: 0;
}
```

### Implementação

As demais variáveis são internas. Os modificadores definem seus valores e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-tree`, `.sf-tree-item`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Definições |
|:---|:---|:---|
| `--sf-tree--code-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-tree--column` | `var(--sf-icon-size-3)` | `--sf-tree--indent`, `padding-top`, `padding-bottom`, `padding-block`, `flex`, `width`, `inline-size`, `height`, `block-size`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height`, `font-size`, `--sf-loader-svg-width`, `--sf-loader-svg-height` |
| `--sf-tree--indent` | `var(--sf-tree-indent, var(--sf-tree-item--nested-padding-inline-start, calc(var(--sf-tree--column) + var(--sf-tree--part-gap))))` | `margin-inline-start`, `padding-inline-start` |
| `--sf-tree--inset` | `var(--sf-space-1)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-tree--part-gap` | `var(--sf-tree-item-gap, var(--sf-space-1/2))` | `--sf-tree--indent`, `-moz-column-gap`, `column-gap` |
| `--sf-tree--row` | `var(--sf-ui-1--control-height)` | `min-height`, `min-block-size`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-tree--text-height` | `var(--sf-text-height-1)` | `line-height`, `min-height`, `min-block-size`, `--sf-icon--height` |
| `--sf-tree--text-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-tree-item-icon--color` | Desativar. Definir por modificadores como `.sf-tree:not(.sf-tree--static) .sf-tree-item:not([aria-disabled=true]):not([aria-current=page]):not(.active):not([aria-selected=true]) > .sf-tree-item-container:hover`: `currentColor` | — |

## Veja também

- [Menu](/pt-br/components/navigation/menu/)
- [Componente inteligente de árvore](/pt-br/smart/navigation/tree/)
