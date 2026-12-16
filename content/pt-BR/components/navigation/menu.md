---
title: "Menu"
description: "Organize as seções do site na barra lateral ou no cabeçalho, com submenus para as subseções."
profile: reference
---

# Menu

:badge[sf-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.10.8]{variant=outline scheme=on-surface size=1/2}

O menu leva a seções de um site, de uma área ou de uma conta de usuário e permite expandir grupos de subseções. O mesmo componente funciona na barra lateral, no cabeçalho horizontal e em uma árvore de documentação. Para ações sobre um objeto selecionado, use um [menu de contexto](/pt-br/components/navigation/context-menu/). O [componente inteligente do menu](/pt-br/smart/navigation/menu/) monta o menu a partir de dados e acompanha a página atual e o estado dos ramos. O script baseado em classes ignora a marcação gerada pelo componente inteligente.

## Exemplo

:::example {id="components/menu/overview" label="Menu vertical"}
:::

## Marcação

O exemplo acima mostra a marcação mínima: uma lista `<ul class="sf-menu">` em um `<nav>` com um `aria-label`, contendo itens `<li class="sf-menu-item">`.

- Um item regular contém um link `<a class="sf-menu-element">`.
- Um ramo contém um `<ul class="sf-menu">` ninhado e texto de etiqueta diretamente no `<li>`. O script transforma a etiqueta em um botão de comutação `sf-menu-element` com um chevron, adiciona `aria-expanded` e `aria-controls`, e esconde o submenu colapsado. Cada submenu tem um `id` único referenciado pelo seu comutador `aria-controls`.
- Na inicialização, um link com subsecções (`<a class="sf-menu-element" href>` e uma lista aninhada) torna-se um link e um botão de chevron separado. O link navega para a página e o botão expande o branch.
- O script envolve a etiqueta em `sf-menu-element-wrap` e `sf-menu-element-text` e atribui o seu nível de `sf-menu-element--level-1` até `--level-4`. Você pode omitir essas classes a partir da fonte.
- Os atributos do item incluem `icon="name"` para um ícone principal, `trailing-icon="name"` para substituir o branch chevron e `text="Text"` para fornecer uma etiqueta quando nenhum aparecer na marcação.
- O Loader carrega o menu pela classe `sf-menu`, juntamente com ícones e botões de ícones. Configurar o estado na marcação. O componente não expõe métodos públicos nem eventos.

## Variantes

### Aparência

`sf-menu--horizontal`, `sf-menu--documentation-tree` • [referência](#classes)

O menu padrão é vertical e serve para barras laterais, catálogos e páginas de configuração. As linhas usam o estilo de navegação (`sf-menu--navigation`, descrito abaixo), sem borda, com espaçamento de 4 px e destaque para a página atual. O padrão anterior, com borda de 1 px em cada linha, espaçamento de 8 px e sem indicador de página atual, continua disponível como `sf-menu--framed` até 2027-01-01. O Loader registra o uso em `SF.deprecations`. Aplique `sf-menu--horizontal` apenas à lista raiz para organizar as seções principais do cabeçalho em linha. Use `sf-menu--documentation-tree` para uma árvore de documentação compacta, sem borda e com recuo por nível.

:::example {id="components/menu/layouts" label="Menus vertical e horizontal"}
:::

### Navegação de cabeçalho

`sf-menu--navigation`, `sf-menu--horizontal` • [referência](#classes)

Aplique `sf-menu--navigation` à lista raiz para exibir seções do site no cabeçalho. Em repouso, as linhas ficam sem borda nem preenchimento. Sob o ponteiro, usam `--sf-surface-state-select` (preenchimento de 8%, como nas outras listas e menus). Ao pressionar, usam `--sf-surface-state-active`. O submenu aberto identifica o ramo sem cor de fundo. A página atual (`aria-current="page"` ou `"true"` no item ou link) recebe `--sf-primary-container-active` (20% da cor primária no tema claro e 32% no escuro), texto e ícone em `--sf-on-primary-container` e rótulo com peso médio. O destaque permanece sob o ponteiro. A altura, o espaçamento interno e a fonte seguem as linhas comuns, com ou sem `sf-menu--horizontal`. No modo de cores forçadas, a página atual tem borda.

A linha de seções não quebra. Se não couber em uma tela estreita, use um contêiner com rolagem horizontal (`overflow-x-auto`), como no exemplo, ou mova as seções para o menu do cabeçalho.

:::example {id="components/menu/navigation" label="Seções do site no cabeçalho"}
:::

### Submenu horizontal

O primeiro submenu abre para baixo e o submenu mais profundo abre para o lado. Os itens dentro de cada painel são verticais. O chevron de primeiro nível aponta para baixo quando fechado e para cima quando aberto. Os ramos mais profundos sempre mostram ›, mesmo quando o submenu abre para o outro lado para caber no visor. Os painéis se deslocam da borda da tela se necessário. Um painel tem um raio de 8 px (`--sf-radius--surface`) e fica 4 px abaixo da sua linha ou 4 px ao lado do painel pai. O texto da linha começa 16 px da borda do painel (12 px na densidade compacta e nos telefones). Com um mouse, uma linha abre-se após 300 ms de painel e fecha 500 ms depois do ponteiro deixar tanto a linha como o painel. Na inicialização, `a.sf-menu-element[href]` com um menu ninhado torna-se um link de navegação e um botão de submenu separado. Cada submenu tem o seu próprio ID (`<menu>--submenu-1-2`, usando posições da raiz), e cada `aria-controls` refere o painel. Abrir uma seção de nível superior fecha o vizinho. Clicando fora fecha o ramo aberto. Lados lógicos invertem a direção de abertura em layouts da direita para esquerda. Os itens horizontais ficam em uma linha. Em telas estreitas, mostre os mesmos itens em um menu vertical dentro de uma gaveta.

:::example {id="components/menu/horizontal" label="Menu horizontal"}
:::

### Níveis de aninhamento

Cada submenu é uma lista `sf-menu` aninhada. O script distingue quatro níveis e estilos de níveis mais profundos como o nível quatro. Divida estruturas mais profundas em menus ou páginas separados.

:::example {id="components/menu/nesting" label="Quatro níveis de menu"}
:::

### Ícones

O `icon` adiciona um ícone antes do item ou da etiqueta de ramo. O `trailing-icon` substitui o branch chevron por um ícone personalizado.

:::example {id="components/menu/icons" label="Ícones"}
:::

### Densidade

Em densidade compacta (`data-sf-density="compact"` em uma região ou `<html>`), as linhas diminuem de 40 px para 32 px e usam texto 14/20. A densidade compacta muda as métricas das linhas. Para mostrar uma coluna apenas com ícones, use o `sf-menu--rail` (abaixo).

:::example {id="components/menu/density" label="Densidades normal e compacta"}
:::

### Contadores e barra de ícones

`sf-menu--rail` • [referência](#classes)

Coloque `.sf-badge` com `data-count` dentro de `sf-menu-element-wrap`, após `sf-menu-element-text`. O contador aparece no final da linha, mostra `99+` acima do limite e fica oculto quando o valor é `0`. A contagem faz parte do nome acessível do link, como em “Caixa de entrada, 3 mensagens não lidas”.

Aplique `sf-menu--rail` à lista raiz para criar uma coluna estreita de seções principais. Apenas o ícone ou o avatar fica visível, enquanto o texto oculto preserva o nome acessível do link. O contador vai para o canto superior do ícone e ganha um anel, como um [selo ancorado](/pt-br/components/feedback/badges/#selo-ancorado) de tamanho `1`. Os ramos da barra de ícones permanecem recolhidos. A versão compacta de [menu de administração](/pt-br/sets/admin/admin-menu/) também posiciona o contador sobre o ícone.

:::example {id="components/menu/compact" label="Contadores e barra de ícones"}
:::

### Grupos de seções

`sf-menu-item--group`, `sf-menu-group-heading`, `sf-menu-group-label` • [classes](#classes)

Um grupo exibe um título acima dos próprios itens de primeiro nível, como em uma barra lateral de navegação ou de configurações. Use a seguinte marcação:

```html
<li class="sf-menu-item sf-menu-item--group">
  <span class="sf-menu-group-heading" id="group-site">
    <span class="sf-menu-group-label">Site</span>
  </span>
  <ul class="sf-menu" aria-labelledby="group-site">
    <li class="sf-menu-item">…</li>
  </ul>
</li>
```

Grupor os itens alinhar com outras linhas de nível superior sem indentação. O texto do título alinha-se com as etiquetas das linhas. Numa coluna, o título corresponde à altura das linhas, tamanho da fonte e peso, mas usa uma cor silenciada (`--sf-on-surface-variant`). Uma pequena lacuna separa grupos. Para um grupo colapsável, use um `<button class="sf-menu-group-heading">` com `aria-expanded`. Obtém um preenchimento de hover leve e um anel de foco padrão. Um indicador de estado do `.sf-dot` opcional vai no final de uma linha antes do contador, com o seu texto de leitor de tela em um `.sf-menu-element-status` visualmente oculto adjacente.

O script de menu baseado em classes trata um item com uma lista aninhada como um ramo. Para gerar e colapsar grupos a partir de dados, use o [componente inteligente do menu](/pt-br/smart/navigation/menu/#grupos-de-seções). Estas classes fornecem o seu estilo.

:::example {id="components/menu/groups" label="Grupos definidos por classes"}
:::

## Estados

### Item atual

`sf-menu--documentation-tree`, `sf-menu--navigation`, `sf-menu-element--holds-current` • [referência](#classes)

Dê o link atual da página `aria-current="page"`. Em `sf-menu--documentation-tree` e `sf-menu--navigation`, o item recebe o realce de navegação (`--sf-primary-container-active`) e uma etiqueta de peso médio. Menus verticais e horizontais sem esses modificadores usam o atributo para leitores de tela sem realce visual.

Um ramo recolhido que contém a página atual recebe um rótulo de peso médio. O menu identifica a página atual na marcação do ramo ou, na ausência da lista, por `sf-menu-element--holds-current`. Com `sf-menu--bordered` na lista raiz (borda fina `--sf-outline-variant` e cantos arredondados), uma linha de 2 px em `--sf-primary` acompanha a borda por toda a altura da linha. A seta permanece neutra e indica a presença de um nível interno. Na barra de ícones, o item atual recebe destaque. Se a página atual estiver oculta em um ramo, a mesma linha aparece na borda inicial da coluna.

Num menu horizontal, uma seção de nível superior que é ou contém a página atual tem um rótulo de peso médio e uma linha de 2 px na borda inferior do item inteiro, como uma aba no limite do cabeçalho. Defina o `sf-menu--indicator-fill` na lista de raízes para usar um realce de navegação, por exemplo em um cabeçalho sem um limite inferior. Um ramo aberto usa um fundo de seleção neutro. Dentro dos painéis do submenu, cada linha ao longo do caminho atual tem um rótulo de peso médio e uma linha no bordo de liderança do painel.

Uma coluna de navegação ou documentação do site suporta até quatro níveis.

No exemplo central, a página atual, “Bombas”, fica dentro do ramo recolhido “Catálogo”. Uma linha na borda da coluna indica sua posição.

:::example {id="components/menu/state-current" label="Item atual"}
:::

### Ramos expandidos e desativados

Adicione `open` a um ramo para expandir o seu submenu ao carregar. O script então o activa. Um atributo ou classe `disabled` impede a expansão e diminui a etiqueta. Omite links indisponíveis da navegação quando possível.

:::example {id="components/menu/states" label="Ramos expandidos e desativados"}
:::

## Acessibilidade

- Envolva o menu em `<nav>` com `aria-label` ou `aria-labelledby`. Preserve a semântica nativa da lista e dos links e omita `role="menu"`.
- O controle que abre o ramo é um botão com `aria-expanded` e `aria-controls`. O script mantém esses atributos atualizados.
- Identifique a página atual com `aria-current="page"`.

| Chave | Resultado |
|:---|:---|
| `Enter` ou `Space` em um ramo | Abre ou fecha o submenu |
| `Escape` em um menu horizontal | Fecha o ramo atual e retorna o foco ao seu botão |
| `Tab` | Move através de links e ramos em ordem |

## Classes

| Elemento | Classes |
|:---|:---|
| Bloco | `sf-menu` |
| Peças | `sf-menu-element`, `sf-menu-element--holds-current`, `sf-menu-element--level-1`, `sf-menu-element--level-2`, `sf-menu-element--level-3`, `sf-menu-element--level-4`, `sf-menu-element-external`, `sf-menu-element-icon`, `sf-menu-element-status`, `sf-menu-element-text`, `sf-menu-element-wrap`, `sf-menu-group-heading`, `sf-menu-group-label`, `sf-menu-item`, `sf-menu-item--group`, `sf-menu-item--has-submenu`, `sf-menu-region`, `sf-menu-region-column`, `sf-menu-region-columns`, `sf-menu-region-foot`, `sf-menu-region-head`, `sf-menu-region-link`, `sf-menu-region-list`, `sf-menu-region-list--small`, `sf-menu-region-small` |
| Modificadores | `sf-menu--documentation-tree`, `sf-menu--horizontal`, `sf-menu--rail` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos do componente. Renomeações e remoções exigem aviso prévio no histórico de alterações, assim como as mudanças em atributos. Você pode defini-las no componente (`.sf-menu`) ou em um ancestral. Elas controlam a aparência em repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Controles | Padrão |
|:---|:---|:---|
| `--sf-menu-background-color` | Fundo por trás de toda a lista. Transparente por padrão. | `transparent` |
| `--sf-menu-gap` | Espaço entre as linhas de listas. A árvore de documentação usa um espaço menor. | `var(--sf-space-1/3)` (varie por variante) |
| `--sf-menu-item-color` | A reposar texto e cor do ícone. As linhas desativadas usam uma cor separada. | `var(--sf-on-surface)` |
| `--sf-menu-item-background-color` | O preenchimento da linha em reposo. Os ramos abertos e expandidos usam seus próprios preenchimentos. | `var(--sf-transparent)` |
| `--sf-menu-item-border-color` | Cor da linha de descanso fina. Os ramos alojados e expandidos usam as suas próprias cores. | `var(--sf-surface-container)` |
| `--sf-menu-item-radius` | Raio de canto da fila. | `var(--sf-radius--ui)` |
| `--sf-menu-submenu-background-color` | O submenu horizontal preenche o painel e o contorno do contador dentro do painel. | `var(--sf-surface-popup)` (varie por orientação) |
| `--sf-menu-submenu-border-color` | Cor do submenu do painel horizontal. | `var(--sf-outline-variant)` (varie por orientação) |
| `--sf-menu-submenu-radius` | Raio de canto do submenu do painel horizontal. | `var(--sf-radius--surface)` (varie por orientação) |
| `--sf-menu-sticky-top` | Desvio superior para um menu adesivo (`sticky`). Defina-o na altura do cabeçalho fixo acima dele. | `0` |

```css
.sf-menu {
  --sf-menu-item-radius: 0;
}
```

### Implementação

As demais variáveis são internas. Os modificadores definem seus valores e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-menu`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Definições |
|:---|:---|:---|
| `--sf-menu--border-width` | Desativar. Definir por modificadores como `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-px)` | `border-width`, `--sf-menu--line-border`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--gap` | Desativar. Definir por modificadores como `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu)))`: `var(--sf-menu-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-menu--inset` | Desativar. Definir por modificadores como `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-menu-horizontal-submenu--padding, calc(var(--sf-space-1/4) - var(--sf-px)))` | `padding-top`, `padding-bottom`, `padding-block`, `padding-inline`, `padding-inline-end`, `inset-inline-start`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--inset-block` | Desativar. Definir por modificadores como `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-menu-horizontal-submenu--padding, var(--sf-space-1/4))` | `padding-top`, `padding-bottom`, `padding-block`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--line-border` | Desativar. Definir por modificadores como `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu)`: `var(--sf-menu--border-width, var(--sf-px))` | `inset-inline-start` |
| `--sf-menu--radius` | Desativar. Definir por modificadores como `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-menu-horizontal-submenu--radius, var(--sf-menu-submenu-radius, var(--sf-radius--surface)))` | `border-radius`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--row-padding` | Desativar. Definir por modificadores como `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))):not(.sf-menu--horizontal)`: `var(--sf-space-1/2)` | `--sf-menu-element--padding-inline-start`, `--sf-menu-element--padding-inline-end`, `padding-inline` |
| `--sf-menu--split-end` | Desativar. Definir por modificadores como `.sf-menu-element > button.sf-icon-button`: `min(var(--sf-menu--split-grow) / 2, var(--sf-menu-element--padding-right, var(--sf-menu-element--padding-inline-end, var(--sf-space-1))))` | `margin-inline-start`, `margin-inline-end`, `padding-inline-end`, `margin-inline` |
| `--sf-menu--split-grow` | Desativar. Definir por modificadores como `.sf-menu-element > button.sf-icon-button`: `calc(var(--sf-menu--split-plate) - var(--sf-menu-element--line-height, var(--sf-text-height-1)))` | `--sf-menu--split-end`, `margin-inline-start` |
| `--sf-menu--split-plate` | Desativar. Definir por modificadores como `.sf-menu-element > button.sf-icon-button`: `var(--sf-ui-1--control-height)` | `--sf-menu--split-grow`, `min-width`, `min-inline-size`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-menu--split-toggle` | Desativar. Definir por modificadores como `.sf-menu.sf-menu:not(.sf-menu--horizontal):not(.sf-menu--horizontal .sf-menu) > .sf-menu-item > .sf-menu-element > a.sf-menu-element-wrap + button.sf-icon-button`: `calc(var(--sf-menu-element--line-height, var(--sf-text-height-1)) + var(--sf-menu-element--padding-top, var(--sf-menu-element--padding-block, calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-menu-element--border-width)))) + var(--sf-menu-element--padding-bottom, var(--sf-menu-element--padding-block, calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-menu-element--border-width)))) + 2 * var(--sf-menu--wrap-padding-block, calc(var(--sf-px) * 0)) + 2 * var(--sf-menu-element--border-width, var(--sf-px)))` | `margin-left`, `margin-right`, `min-width`, `min-inline-size`, `margin-inline` |
| `--sf-menu--step-1` | Desativar. Definir por modificadores como `.sf-menu-item:has(> .sf-menu-element--level-1)`: `var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--step-2` | Desativar. Definir por modificadores como `.sf-menu-item:has(> .sf-menu-element--level-2)`: `var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--step-3` | Desativar. Definir por modificadores como `.sf-menu-item:has(> .sf-menu-element--level-3)`: `var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--wrap-padding-block` | Desativar. Definir por modificadores como `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc((var(--sf-ui-1--control-height) - var(--sf-menu-element--line-height, var(--sf-text-height-1))) / 2)` | `padding-top`, `padding-bottom`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu--wrap-padding-inline` | Desativar. Definir por modificadores como `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `var(--sf-space-1/2)` | `padding-inline`, `padding-inline-start` |
| `--sf-menu-element--background-color` | Desativar. Definir por modificadores como `.sf-menu-element`: `var(--sf-menu-item-background-color, var(--sf-transparent))` | `background-color`, `--sf-surface-place-fill` |
| `--sf-menu-element--border-color` | Desativar. Definir por modificadores como `.sf-menu-element`: `var(--sf-menu-item-border-color, var(--sf-surface-container))` | `border-color` |
| `--sf-menu-element--border-width` | Desativar. Definir por modificadores como `.sf-menu-element`: `var(--sf-px)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `padding-inline-end`, `padding-inline-start`, `border-top-width`, `border-block-start-width`, `border-bottom-width`, `border-block-end-width`, `border-inline-start-width`, `border-inline-end-width`, `margin-top`, `margin-block-start`, `margin-bottom`, `margin-block-end`, `height`, `block-size`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--color` | Desativar. Definir por modificadores como `.sf-menu-element`: `var(--sf-menu-item-color, var(--sf-on-surface))` | `--sf-icon--color`, `color` |
| `--sf-menu-element--font-size` | Desativar. Definir por modificadores como `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-small`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-menu-element--font-weight` | Desativar. Definir por modificadores como `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-head`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-menu-element--gap` | Desativar. Definir por modificadores como `.sf-menu-element`: `var(--sf-space-1/3)` | `gap`, `margin-inline-start` |
| `--sf-menu-element--line-height` | Desativar. Definir por modificadores como `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-small`: `var(--sf-text-height-1/2)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `height`, `block-size`, `--sf-menu--split-grow`, `margin-top`, `margin-bottom`, `margin-block`, `--sf-menu-element--padding-right`, `--sf-menu--wrap-padding-block`, `margin-left`, `margin-right`, `--sf-menu--split-toggle`, `margin-inline` |
| `--sf-menu-element--padding-block` | Desativar. Definir por modificadores como `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-link`: `calc((var(--sf-ui-1/2--control-height) - var(--sf-text-height-1)) / 2)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `margin-top`, `margin-block-start`, `margin-bottom`, `margin-block-end`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--padding-bottom` | Desativar. Definir por modificadores como `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc(var(--sf-px) * 0)` | `padding-bottom`, `padding-block-end`, `margin-bottom`, `margin-block-end`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--padding-inline-end` | Desativar. Definir por modificadores como `.sf-menu.sf-menu--horizontal .sf-menu .sf-menu-element`: `var(--sf-space-1/2)` | `padding-inline-end`, `--sf-menu--split-end`, `padding-inline` |
| `--sf-menu-element--padding-inline-start` | Desativar. Definir por modificadores como `.sf-menu-element--level-1`: `var(--sf-menu--row-padding, var(--sf-space-1))` | `padding-inline-start`, `margin-inline-start` |
| `--sf-menu-element--padding-right` | Desativar. Definir por modificadores como `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc((var(--sf-ui-1--control-height) - var(--sf-menu-element--line-height, var(--sf-text-height-1))) / 2)` | `padding-inline-end`, `--sf-menu--split-end` |
| `--sf-menu-element--padding-top` | Desativar. Definir por modificadores como `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc(var(--sf-px) * 0)` | `padding-top`, `padding-block-start`, `margin-top`, `margin-block-start`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--radius` | Desativar. Definir por modificadores como `.sf-menu-element`: `var(--sf-menu-item-radius, var(--sf-radius--ui))` | `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius` |
| `--sf-menu-group-heading--border-width` | Desativar. Definir por modificadores como `.sf-menu-group-heading`: `var(--sf-px)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-menu-item--background-color` | Desativar. Definir por modificadores como `.sf-menu .sf-menu-item`: `transparent` | `background-color` |
| `--sf-menu-item--gap` | Desativar. Definir por modificadores como `.sf-menu .sf-menu-item`: `var(--sf-space-1/3)` | `gap` |
| `--sf-menu-path--block-end` | Desativar. Definir por modificadores como `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu) > .sf-menu-item:last-child > .sf-menu-element`: `max(calc(var(--sf-px) * 0), calc(var(--sf-menu--radius, calc(var(--sf-px) * 0)) - var(--sf-menu--inset-block, var(--sf-menu--inset, calc(var(--sf-px) * 0))) - var(--sf-menu--border-width, var(--sf-px))))` | `bottom`, `inset-block` |
| `--sf-menu-path--block-start` | Desativar. Definir por modificadores como `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu) > .sf-menu-item:first-child > .sf-menu-element`: `max(calc(var(--sf-px) * 0), calc(var(--sf-menu--radius-block-start, var(--sf-menu--radius, calc(var(--sf-px) * 0))) - var(--sf-menu--inset-block, var(--sf-menu--inset, calc(var(--sf-px) * 0))) - var(--sf-menu--border-width, var(--sf-px))))` | `top`, `inset-block` |

## Veja também

- [Menu de contexto](/pt-br/components/navigation/context-menu/)
- [Trilha de navegação](/pt-br/components/navigation/breadcrumbs/)
- [Componente inteligente do menu](/pt-br/smart/navigation/menu/)
- [Administrar o componente inteligente do menu](/pt-br/sets/admin/admin-menu/)
