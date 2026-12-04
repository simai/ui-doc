---
title: "Cabeçalho do site"
description: "Reúne marca, navegação, links e ferramentas em uma linha. Em telas estreitas, a navegação e os links passam para um painel lateral."
---

# Cabeçalho do site

:badge[sf-header-site]{variant=outline scheme=on-surface size=1/2} :badge[1.17.1]{variant=outline scheme=on-surface size=1/2}

O cabeçalho ocupa a largura do contêiner e reúne a marca, a navegação, os links e as ferramentas em uma linha. Em telas estreitas, o botão do menu abre um painel lateral com a navegação e os links. A SIMAI usa esse cabeçalho no catálogo de efeitos, nos sites de documentação e no portal.

O cabeçalho define o layout. O site fornece o logotipo, a navegação, a busca e os controles de idioma, tema e cor como componentes SIMAI Framework inseridos nos slots.

## Exemplo

:::example {id="smart-components/site-header/overview" label="Cabeçalho do site" preview=sandbox}
:::

## Marcação

Insira a marca em `brand`, a navegação no slot padrão, os links em `actions` e as ferramentas em `tools`. O cabeçalho move os próprios elementos. Assim, cada página mantém um único elemento de navegação, com seus manipuladores de eventos e seu estado.

```html
<sf-header-site>
  <a slot="brand" href="/"><span>SIMAI</span></a>
  <nav aria-label="Seções">
    <a href="/framework/">Framework</a>
    <a href="/docara/">Docara</a>
  </nav>
  <a slot="actions" href="https://github.com/simai">GitHub</a>
  <sf-segmented slot="tools" appearance="track" theme-switch size="1/2" aria-label="Tema"></sf-segmented>
</sf-header-site>
```

| Slot | Layout amplo | Layout reduzido |
|:---|:---|:---|
| `brand` | No início | Permanece no bar |
| Padrão (`nav`) | Preenche o espaço após a marca. Defina `navigation-align="center"` para centralizá-lo no bar. | Em coluna no painel lateral |
| `actions` | No final, antes das ferramentas | Abaixo da navegação no painel lateral |
| `tools` | No final | Busca, perfil e outras ferramentas continuam na barra. O idioma (`sf-language`) e o tema (`theme-switch`) passam para “Configurações”, abaixo da navegação no painel lateral. |
| `sheet` | Oculto | No fim do painel lateral |

- Forneça um `<nav aria-label>` ou um [menu](/pt-br/smart/navigation/menu/) com `orientation="horizontal" collapse="none"`. Quando o cabeçalho colapsa, altera o menu `orientation` para empilhar os itens verticalmente.
- Coloque as ferramentas permanentes, como busca, perfil, idioma, tema (`<sf-segmented theme-switch>`) e cor, em `tools`. A barra compacta mantém visíveis o botão do menu, a marca, a busca e o perfil. No painel lateral, idioma e tema ficam em linhas separadas do grupo “Configurações”, cada um com seu controle. O cabeçalho move os mesmos elementos ao recolher ou expandir. Coloque links de menor prioridade em `actions` para que passem para o painel em telas estreitas.
- Use o slot `sheet` para conteúdo exclusivo do painel lateral, como a árvore da documentação. O site pode preenchê-lo ao receber `sf-header-site-opened`.

## Variantes

### Ponto de interrupção do colapso

`collapse` define a largura do cabeçalho abaixo da qual o menu colapsa: `sm` (32rem), `md` (44rem), `lg` (60rem, o valor padrão) ou `xl` (72rem). Utilize `always` para exibir um drawer em todas as larguras ou `none` para manter o menu expandido. O cabeçalho mede sua própria largura. Mesmo em uma janela ampla, um cabeçalho em uma coluna estreita, em uma carta ou em um quadro de exemplo colapsa junto com a navegação, assim o botão de menu deixa espaço para o controle de idioma e ferramentas. Um cabeçalho de largura total utiliza os mesmos pontos de referência. Uma consulta de contêiner CSS aplica a estrutura na primeira pintura, mesmo sem JavaScript.

Com `auto`, o cabeçalho mede a linha e reserva espaço em etapas. Primeiro, os elementos que suportam um estado sem ícone (`sf-button` com `shrink="icon"`) encolhem. Em seguida, os itens de navegação são movidos para "Mais", um de cada vez. O botão do menu e o drawer aparecem apenas quando nem um item nem "Mais" conseguem mais caber juntos. Antes do carregamento do código, CSS trata `auto` como `md`.

:::example {id="smart-components/site-header/collapse" label="Ponto de interrupção do colapso" preview=sandbox}
:::

### Posição do botão de menu

`menu-placement` • padrão: `inline-start` • [referência](#atributos)

O botão de menu e o drawer aparecem no mesmo lado. Com `inline-start`, o botão aparece antes da marca e o drawer se abre a partir do limite inicial da linha. Com `inline-end`, o botão vem após as ferramentas e o drawer se abre a partir do limite final da linha. Ambas as posições são refletidas em páginas de direita para esquerda.

:::example {id="smart-components/site-header/menu-placement" label="Botão de menu no extremo esquerdo e direito da barra" preview=sandbox}
:::

### Botão de menu personalizado

`data-header-site`, `aria-controls` • [referência](#métodos)

Um controle fora do cabeçalho também pode abrir o painel lateral, como um botão “Catálogo” em uma barra abaixo dele. Atribua `data-header-site="toggle"` ao botão e defina `aria-controls` como o `id` do cabeçalho. O botão abre ou fecha o painel, e o cabeçalho atualiza o estado `aria-expanded` do botão. Use `data-header-site="open"` ou `"close"` se o controle só deve abrir ou só deve fechar o painel.

Quando o botão personalizado está visível fora do painel lateral, o cabeçalho oculta o botão de menu integrado para que haja um único controle de abertura.

:::example {id="smart-components/site-header/own-toggle" label="Abrir o painel do cabeçalho com um botão personalizado" preview=sandbox}
:::

### Tamanho e posicionamento aderente

`size` define o passo do tamanho do controle como `1` (padrão) ou `1/2`. A altura da barra inclui um controle nesse passo, `--sf-space-1` de preenchimento acima e abaixo, e uma borda de 1 px. Defina os botões em slot para o mesmo `size`. Utilize `sticky` para manter a barra na parte superior da janela enquanto a página scrolla.

:::example {id="smart-components/site-header/compact" label="Tamanho e posicionamento aderente" preview=sandbox}
:::

### Navegação centralizada

`navigation-align` posiciona a navegação no layout amplo. O padrão, `start`, coloca-a imediatamente após o nome da marca. Use `center` para centralizar a navegação no espaço entre a marca e as ferramentas, conforme o cabeçalho Docara. A navegação permanece exatamente no centro enquanto os lados se adaptam, e então desloca-se apenas o suficiente para evitar sobreposição. Se o slot `actions` for preenchido, a navegação será centralizada no espaço entre a marca e os links. O CSS posiciona corretamente na primeira renderização sem necessidade de passo de medição. Utilize um [menu](/pt-br/smart/navigation/menu/#navegação-de-cabeçalho) com `appearance="navigation"` para o estilo de navegação Docara.

:::example {id="smart-components/site-header/center" label="Navegação centralizada na barra" preview=sandbox}
:::

## Comportamento

### Painel lateral e eventos

Por padrão, o painel se abre sobre um fundo a partir da borda inicial do eixo de escrita. Ele usa a pilha de sobreposições compartilhada do SIMAI Framework, assim como um [drawer](/pt-br/smart/overlays/drawer/) ou uma [dialogo modal](/pt-br/smart/overlays/modal/). Apenas a camada superior trata Escape e Tab. Enquanto o painel está aberto, a rolagem da página fica bloqueada.

Use `open()`, `close({reason})` e `toggle()` para controlar o painel lateral pelo código. Cancele `sf-header-site-open` para impedir a abertura. O evento `sf-header-site-close` inclui o motivo: `close`, `escape`, `outside`, `cancelled` ou `api`.

Neste exemplo, a página monta a árvore da documentação no slot `sheet` na primeira abertura do painel.

:::example {id="smart-components/site-header/sheet" label="Carregar o conteúdo ao abrir o painel" preview=sandbox log="sf-header-site-open sf-header-site-opened sf-header-site-close" log_open=true}
:::

O painel fecha quando o usuário clica no fundo, aciona o botão de fechar ou segue um link dentro dele. Também fecha quando a janela ultrapassa o ponto de quebra `collapse`.

### Margens laterais e posição na página

A barra usa as mesmas margens laterais de `.container`. Defina `--sf-container-gutter` uma única vez para a página inteira. A barra disponibiliza as propriedades `--sf-site-header-background-color`, `--sf-site-header-color`, `--sf-site-header-border-color`, `--sf-site-header-block-size`, `--sf-site-header-gap`, `--sf-site-header-tools-gap`, `--sf-site-header-brand-size`, `--sf-site-header-sheet-inline-size` e `--sf-site-header-z-index`. O espaçamento entre ferramentas também determina a distância entre a amostra de cor e seu botão de redefinição.

## Como usar

### Busca, idioma, tema e menu de usuário

Coloque as ferramentas do site em `tools`. A busca e o perfil permanecem na barra compacta. Idioma e tema passam para “Configurações”, abaixo da navegação no painel lateral. O exemplo mostra, da esquerda para a direita, o ícone de [busca](/pt-br/smart/composite/search/), o menu de idioma, o botão de [tema](/pt-br/components/tools/theme/) e o [avatares com um menu de usuário](/pt-br/smart/content/avatar/#menu-do-usuário). Todos usam o tamanho `1/2` da barra. Reduza a largura do exemplo para ver o painel.

:::example {id="smart-components/site-header/tools" label="Ferramentas do cabeçalho do site" preview=sandbox}
:::

## Acessibilidade

- O componente renderiza um `<header>`. Fora de `main`, `article`, `aside`, `nav` e `section`, esse elemento identifica o cabeçalho da página para as tecnologias assistivas.
- O site fornece a região de navegação `<nav>` e seu `aria-label`. O cabeçalho não acrescenta um segundo elemento de navegação.
- O botão de menu tem `aria-haspopup="dialog"`, `aria-controls` e `aria-expanded`. Quando aberto, o painel é uma janela de diálogo cujo nome acessível vem do título (`label`).
- `Tab` percorre a marca, a navegação, os links e as ferramentas em sequência. Enquanto o drawer estiver aberto, o foco permanece dentro dele. `Enter` e `Space` no botão de menu abrem o drawer e focam o link da página atual, ou o primeiro link, se nenhum estiver ativo. `Escape` fecha o drawer e retorna o foco para o botão de menu.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `collapse` | string | `lg` | `none`, `sm`, `md`, `lg`, `xl`, `auto`, `always` | Abaixo da largura do contêiner selecionado (`sm` 32rem, `md` 44rem, `lg` 60rem, `xl` 72rem), navegação e ações são movidas para o drawer e o botão de menu aparece. O `always` utiliza o drawer em todas as larguras, e o `none` mantém a barra expandida. Uma consulta de contêiner trata o primeiro desenho sem necessidade do JavaScript. Com o `auto`, as ferramentas diminuem primeiro (por exemplo, `sf-button` com `shrink="icon"`). Em seguida, o `sf-menu` com `overflow="more"` move os itens de navegação para "Mais". O drawer aparece quando um único item e "Mais" já não cabem. Cada redimensionamento é resolvido em uma única passagem antes do desenho. Antes do carregamento do código, o `auto` comporta-se como o `md`. Após o carregamento do código, o `data-fitted` indica que o cabeçalho já foi medido antes do desenho. |
| `fit` | booleano | falso | — | No ou acima de um ponto de corte fixo `collapse` (`sm`, `md`, `lg` ou `xl`), ajuste a linha conforme o modo automático (C371, C372). As ferramentas reduzem primeiro (`sf-button shrink="icon"`, `sf-language shrink="code"`). Em seguida, o menu de navegação move os itens para "Mais". Quando nenhum item se encaixa ao lado de "Mais", exiba o botão e o drawer do menu. Abaixo do ponto de corte, CSS colapsa sempre a barra, inclusive na primeira pintura sem scripts. Acima desse ponto, `data-fitted` indica a medição pré-pintura. Os modos `auto`, `always` e `none` ignoram `fit`. |
| `menu-placement` | string | `inline-start` | `inline-start`, `inline-end` | Posiciona juntos o botão do menu e o painel lateral. Na borda inicial do eixo de escrita, o botão vem primeiro. Na borda final, vem depois das ferramentas. As posições se invertem nos layouts da direita para a esquerda. |
| `sticky` | booleano | falso | — | Mantenha a barra no topo da janela. Ela começa plana e adquire a sombra de superfície elevada quando o conteúdo scrola para baixo (`data-scrolled`). |
| `size` | string | `1` | `1/2`, `1` | Defina a altura da barra e o tamanho do seu menu e dos botões de fechamento. Defina o mesmo tamanho para os botões fornecidos através de slots. |
| `navigation-align` | string | `start` | `start`, `center` | Coloque a navegação após a marca ou no centro da barra larga. Centralize exatamente quando os lados forem compatíveis, depois use o espaço restante sem sobreposição. No layout compactado, a navegação será sempre movida para o drawer. |
| `label` | string | — | — | Título e nome acessível do painel lateral. O padrão é “Menu”, no idioma da página. |
| `menu-label` | string | — | — | Nome do botão que abre o menu. O padrão é “Abrir menu”, no idioma da página. |
| `close-label` | string | — | — | Nome do botão que fecha o painel lateral. O padrão é “Fechar menu”, no idioma da página. |

#### Atributos de componentes compartilhados

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. `default` seleciona o modelo integrado. |
| `root-class` | string | Vazio | — | Classes CSS adicionais aplicadas ao elemento renderizado. |
| `root-style` | string | Vazio | — | Estilos personalizados aplicados ao elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente em camelCase no elemento, como `iconStart` para `icon-start`. A propriedade correspondente a `template` é `templateName`.

### Métodos

| Método | Retorna | Descrição |
|:---|:---|:---|
| `open()` | Objeto | Abre o painel lateral. A solicitação é recusada se a barra estiver expandida ou se a página cancelar `sf-header-site-open`. |
| `close(args: object)` | Objeto | Fecha o painel lateral. A solicitação é recusada se o painel já estiver fechado ou se a página cancelar `sf-header-site-close`. |
| `toggle()` | Objeto | Abre o painel se estiver fechado e fecha se estiver aberto. |

### Eventos

Os eventos são disparados no elemento e se propagam pela árvore do DOM. Seus nomes usam verbos do [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para os eventos comuns do elemento base, consulte [Modelo de componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ativa |
|:---|:---|:---|
| `sf-header-site-open` | Objeto vazio | Antes do painel abrir. Cancelar para impedir que ele se abra. |
| `sf-header-site-opened` | Objeto vazio | Após o compartilhamento abrir. Popule um slot adiado `sheet` aqui. |
| `sf-header-site-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Antes de fechar. Informa o botão de fechamento, tecla Escape, clique no fundo, cancelamento ou uma ação API. Após um link de drawer ou ultrapassar o ponto de ruptura, informa `api`. |
| `sf-header-site-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Após o fechamento, com a razão. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-header-site>`, contrato `smart.header-site` versão `1.17.1` |
| Distribuição | Framework release `ui-da57c86bfa12` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Componente de teste. Documentado e testado em sua própria cena. Ainda não foi testado em produtos e pode sofrer alterações em versões futuras. |
| Antes do código carregar | Um bloco de carregamento reserva espaço enquanto o código é carregado. O servidor escreve `data-sf-skeleton="block"`. Consulte [Espaço reservado antes do código carregar](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Leitores de tela anunciam o cabeçalho do site. O componente fornece o próprio nome. Tab percorre logotipo, navegação, links e ferramentas. Com foco no botão do menu, Enter ou Espaço abre o painel. Escape o fecha e devolve o foco ao botão. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/header-site` |
| Regra de classe | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-header-site` |

## Veja também

- [Menu](/pt-br/smart/navigation/menu/) — seções do site em fileira ou coluna.
- [Painel deslizante](/pt-br/smart/overlays/drawer/) — utiliza a mesma pilha de overlay.
- [Cabeçalho da página](/pt-br/smart/composite/page-header/) — a linha acima do conteúdo da página de aplicativo.
- Recipe: [Cabeçalho do site](/pt-br/recipes/navigate/site-header/).
