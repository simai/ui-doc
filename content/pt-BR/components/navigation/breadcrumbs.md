---
title: "Trilha de navegação"
description: "Mostre a posição da página na hierarquia do site e ofereça links para os níveis superiores."
profile: reference
---

# Trilha de navegação

:badge[sf-breadcrumbs]{variant=outline scheme=on-surface size=1/2} :badge[1.3.7]{variant=outline scheme=on-surface size=1/2}

A trilha de navegação mostra o caminho da página inicial até a página atual e permite acessar qualquer nível superior. Ela complementa o [menu](/pt-br/components/navigation/menu/) ao mostrar a hierarquia do site, independentemente do histórico de navegação.

## Exemplo

:::example {id="components/breadcrumbs/overview" label="Caminho até a página atual"}
:::

## Marcação

O exemplo acima mostra a marcação mínima. Para a versão em lista, consulte [Lista](#lista). O componente contém as seguintes partes:

1. Uma raiz `<nav class="sf-breadcrumbs flex items-cross-center">` com `aria-label`. O bloco não define a propriedade CSS `display`. O utilitário `flex` define o layout, e o bloco controla o espaçamento e a quebra de linha.
2. Cada `sf-breadcrumbs-item` precisa ser filho direto da raiz para que o script consiga recolhê-lo. Use `<a>` com `sf-breadcrumbs-item--link` nos níveis superiores e `<span>` com `aria-current="page"` na página atual.
3. Cada item contém um `sf-breadcrumbs-item-container` com a etiqueta e o ícone. Os utilitários `flex items-cross-center` alinham-os em uma linha.
4. Entre os itens, use um `sf-breadcrumbs-item--separator` com um ícone `chevron_right` e `aria-hidden="true"`.

## Variantes

### Lista

A marcação padrão usa uma lista `nav.sf-breadcrumbs > ol > li`, com um `li` por nível. Coloque o separador antes do rótulo dentro de cada `li`, exceto no primeiro item. Assim, um leitor de tela pode anunciar “lista, 3 itens”. Os estilos e o script também aceitam a marcação plana do exemplo acima. Envolva cada rótulo em `<span>` dentro de `sf-breadcrumbs-item-container`. O script envolve automaticamente o texto sem marcação. A lista dispensa utilitários de layout.

:::example {id="components/breadcrumbs/list" label="Trilha em forma de lista"}
:::

### Acima do título da página

Acima do título da página, mostre apenas os níveis superiores. O próprio título já identifica a página atual.

:::example {id="components/breadcrumbs/above-heading" label="Níveis superiores acima do título"}
:::

### Aparência dos itens

`sf-breadcrumbs-item--link` • [referência](#classes)

Os links (`sf-breadcrumbs-item--link`) usam texto cinza discreto e assumem a cor principal do texto quando o ponteiro passa sobre eles. Para um nível sem página própria, use um item sem o modificador: ele aparece como texto simples em tom discreto. A página atual, marcada com `aria-current="page"`, usa a cor principal e peso médio. O separador `sf-breadcrumbs-item--separator` aparece entre os itens, nunca no início da linha, e se inverte em layouts da direita para a esquerda.

:::example {id="components/breadcrumbs/items" label="Aparência dos itens"}
:::

### Ícone

Coloque o ícone antes da etiqueta dentro do `sf-breadcrumbs-item-container`. Sua altura corresponde à altura da linha do item. Um link inicial que mostra apenas o ícone `home` requer um `aria-label`.

:::example {id="components/breadcrumbs/icon" label="Ícone"}
:::

### Caminhos longos

A trilha ocupa uma linha em qualquer largura e só recolhe itens quando falta espaço. Primeiro, os níveis intermediários são agrupados no botão de reticências. Depois, o primeiro nível também é agrupado. A página atual e o nível imediatamente superior permanecem visíveis, com pelo menos dois itens atrás das reticências. Se sobrarem menos de três letras de um rótulo, o nível superior também é recolhido. Uma trilha que cabe na tela permanece inteira, mesmo no celular.

Defina `data-max-items="4"` para limitar o número de itens. Por padrão, não há limite. Use `data-expand-label` para nomear o botão de reticências, cujo rótulo padrão corresponde a “Mostrar níveis ocultos”. Ele abre um menu com os níveis recolhidos. O Framework carrega o [menu de contexto](/pt-br/components/navigation/context-menu/) na primeira vez que precisar recolher a trilha. Se a página não tiver o Loader nem o menu, a trilha se expande no próprio local e o primeiro nível revelado recebe foco.

:::example {id="components/breadcrumbs/long-path" label="Níveis intermediários recolhidos"}
:::

### Rótulos longos

A página atual ocupa o espaço restante e permite quebra entre palavras. Os níveis superiores podem ser abreviados com reticências. Uma dica exibe o rótulo completo. Em telas mais estreitas que 60rem, a trilha permanece em uma linha. Se recolher os itens não for suficiente, o maior dos dois rótulos restantes é abreviado primeiro.

:::example {id="components/breadcrumbs/long-labels" label="Rótulos longos"}
:::

## Estados

Ao passar ou pressionar, o componente dá ao link e seu ícone a cor do texto principal, `--sf-on-surface`.

### Foco

Quando o link recebe foco com Tab, `:focus-visible` exibe o indicador de foco. O exemplo usa a classe `focus-visible`, que o componente trata como a pseudoclasse.

:::example {id="components/breadcrumbs/state-focus" label="Link com foco"}
:::

## Acessibilidade

- Use uma raiz `<nav>` com `aria-label` no idioma da página, como “Trilha de navegação”, para identificar a região entre os marcos da página.
- Use links nativos para os níveis superiores. Marque a página atual com `aria-current="page"` no texto simples.
- Dê um nome acessível aos links que contêm apenas um ícone usando `aria-label`. Oculte ícones decorativos e separadores com `aria-hidden="true"`.
- As reticências são um `<button>` nativo com `aria-expanded="false"`. Use `data-expand-label` para definir o nome no idioma da página.
- Tab percorre os itens na ordem da trilha. O componente exibe o indicador de foco.

## JavaScript

O script é carregado automaticamente para todas as instâncias de `.sf-breadcrumbs`, incluindo as adicionadas depois. Ele recolhe trilhas longas e recalcula o espaço ao adicionar ou remover itens ou alterar `data-max-items` ou `data-expand-label`. Essas mudanças também recolhem uma trilha que estava expandida.

Ao pressionar as reticências, a raiz dispara o evento `sf-breadcrumb-click`, que se propaga e pode ser cancelado. Seu `detail` contém `root`, `index` (`'ellipsis'`), `items` (os níveis da trilha, sem os separadores), `originalEvent` e `item` com `label`, `ellipsis: true` e `hiddenItems` (os níveis ocultos). Chame `preventDefault()` para manter a trilha recolhida, por exemplo para exibir os níveis ocultos em um menu próprio.

:::example {id="components/breadcrumbs/hidden-items" label="Níveis ocultos" preview=sandbox log="sf-breadcrumb-click" log_open=true}
:::

## Classes

| Elemento | Classes |
|:---|:---|
| Bloco | `sf-breadcrumbs` |
| Peças | `sf-breadcrumbs-item`, `sf-breadcrumbs-item--link`, `sf-breadcrumbs-item--separator`, `sf-breadcrumbs-item-container` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos do componente. Renomeações e remoções exigem aviso prévio no histórico de alterações, assim como as mudanças em atributos. Você pode defini-las no componente (`.sf-breadcrumbs`) ou em um ancestral. Elas controlam a aparência em repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Controles | Padrão |
|:---|:---|:---|
| `--sf-breadcrumbs-gap` | Espaço entre grãos e separadores. | `var(--sf-space-1/3)` |
| `--sf-breadcrumbs-color` | Cor de um pano que não é nem um link, nem a página atual. | `var(--sf-on-surface-variant)` |
| `--sf-breadcrumbs-link-color` | Cor de descanso de um link de grão (cinza). | `var(--sf-on-surface-variant)` |
| `--sf-breadcrumbs-link-hover-color` | Cor da ligação de pano no paira ou na pressão. | `var(--sf-on-surface)` |
| `--sf-breadcrumbs-current-color` | Cor do pane da página atual. | `var(--sf-on-surface)` |
| `--sf-breadcrumbs-separator-color` | Cor do ícone do separador. | `var(--sf-on-surface-variant)` |

```css
.sf-breadcrumbs {
  --sf-breadcrumbs-gap: var(--sf-space-1/3);
}
```

### Implementação

As demais variáveis são internas. Os modificadores definem seus valores e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-breadcrumbs`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Definições |
|:---|:---|:---|
| `--sf-breadcrumbs--target` | `var(--sf-ui-1/3--control-height)` | `min-height`, `min-block-size`, `min-width`, `min-inline-size`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-breadcrumbs--text-height` | `var(--sf-text-height-1)` | `--sf-breadcrumbs-item-container--line-height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-breadcrumbs--text-size` | `var(--sf-text-size-1)` | `--sf-breadcrumbs-item-container--font-size` |
| `--sf-breadcrumbs-item--background-color` | Desativar. Definir por modificadores como `.sf-breadcrumbs-item`: `transparent` | `background-color` |
| `--sf-breadcrumbs-item--box-shadow` | Desativar. Definir por modificadores como `.sf-breadcrumbs-item`: `none` | `box-shadow` |
| `--sf-breadcrumbs-item-container--background-color` | Desativar. Definir por modificadores como `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `transparent` | `background-color` |
| `--sf-breadcrumbs-item-container--color` | Desativar. Definir por modificadores como `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-breadcrumbs-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-breadcrumbs-item-container--font-family` | Desativar. Definir por modificadores como `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-text--family)` | `font-family` |
| `--sf-breadcrumbs-item-container--font-size` | Desativar. Definir por modificadores como `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-breadcrumbs--text-size, var(--sf-text-size-1/2))` | `font-size` |
| `--sf-breadcrumbs-item-container--font-weight` | Desativar. Definir por modificadores como `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-breadcrumbs-item-container--gap` | Desativar. Definir por modificadores como `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-space-1/4)` | `gap` |
| `--sf-breadcrumbs-item-container--line-height` | Desativar. Definir por modificadores como `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-breadcrumbs--text-height, var(--sf-text-height-1/2))` | `line-height` |

## Veja também

- [Menu](/pt-br/components/navigation/menu/)
- [Link](/pt-br/components/navigation/link/)
- [Componente inteligente de trilha de navegação](/pt-br/smart/navigation/breadcrumbs/)
