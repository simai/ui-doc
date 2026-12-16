---
title: "Menu"
description: "Gere a navegação de um site a partir de dados ou links, em coluna com ramos expansíveis ou em linha com painéis."
---

# Menu

:badge[sf-menu]{value=1.18.0 variant=outline scheme=on-surface size=1/2}

O menu permite percorrer as seções de um site, área ou conta. Ele exibe subseções, indica a página atual e permite expandir e recolher ramos. Forneça dados ou links aninhados. Use-o em cabeçalhos, barras laterais ou sumários. Para ações sobre um objeto, use [Menu de contexto](/pt-br/smart/navigation/context-menu/). Para aplicativos administrativos, use [Menú de administração](/pt-br/sets/admin/admin-menu/).

Para HTML estático sem JavaScript, consulte [menus baseados em classes](/pt-br/components/navigation/menu/).

## Exemplo

:::example {id="smart-components/menu/overview" label="Navegação com seção atual sublinhada e menu de itens excedentes"}
:::

O menu marca a página atual. Um link normalmente abre uma nova página que se marca como atual. Os exemplos cancelam a navegação e movem o marcador explicitamente (ver [Navegação e eventos](#navegação-e-eventos)).

## Marcação

Defina `items` como um array de objetos `{id, label, href, icon, badge, current, disabled, open, children}` como uma propriedade ou como um atributo JSON. Uma ramificação possui `children` aninhado. O menu `label` fornece o `aria-label` em sua `<nav>`.

```html
<sf-menu label="Seções" items='[{"id":"about","label":"Sobre a empresa","href":"/about/"}]'></sf-menu>
```

Sem `items`, o componente lê ninhado `<ul><li><a>` marcação. Ligações dentro `<sf-menu>` trabalhar sem scripts. O componente adiciona expansão de ramos e controles de teclado. Marque o link atual da página com `aria-current="page"`.

:::example {id="smart-components/menu/markup" label="Menu de links com Contato como página atual"}
:::

## Variantes

### Linha

Com `orientation="horizontal"`, os itens do primeiro nível ficam em uma linha. Os submenus abrem abaixo dos itens, e os níveis seguintes abrem ao lado do submenu anterior. Quando falta espaço, um botão abre os mesmos links em uma coluna. Os valores de `collapse` são `auto`, `always`, `narrow` e `none`. Com `overflow="more"`, os itens que não cabem vão para o submenu “Mais”. Com o mouse, os submenus abrem ao passar o ponteiro (`open-on="hover"`, padrão) ou ao clicar (`open-on="click"`). Quem usa toque ou teclado abre o submenu pela seta ao lado do nome.

Em celulares, o [cabeçalho do site](/pt-br/smart/composite/site-header/) (`sf-header-site`) move a navegação para um painel deslizante e apresenta o menu como uma árvore (veja [Telefone](#telefone)). Nos exemplos, `collapse="md"` no cabeçalho e `collapse="none"` no menu deixam o cabeçalho controlar a mudança de layout. O menu horizontal não é compatível com telas estreitas.

Painéis de segundo nível abrem abaixo da seção. Terceiro e quarto níveis abrem ao lado, invertendo a direção perto da borda da janela. Uma linha primária de 2 px na borda do painel esquerdo e uma etiqueta semi- aberrante marca o caminho atual. A seta › indica crianças. O exemplo chama o `open(id)` para mostrar os painéis inicialmente.

:::example {id="smart-components/menu/horizontal" label="Catálogo abaixo da linha com painéis internos ao lado"}
:::

### Mega menu

`region` em um item de linha de alto nível • [referência do atributo](#atributos)

Uma seção grande pode abrir um mega menu que abrange o cabeçalho. Um item com `region: "name"` mostra `<template slot="region-name">` no interior do menu. Sem um modelo, ele mostra colunas de subsecção com títulos e links. As subsecções sem páginas de crianças formam uma linha na parte inferior. Abra-o com o chevron ou planando por 0,5 segundos.

:::example {id="smart-components/menu/mega" label="Megamenu de catálogo com colunas de subseções"}
:::

### Barra lateral do site

`bordered`, `search` • [referência do atributo](#atributos)

Com o `appearance="navigation"` e sem o `orientation="horizontal"`, o menu forma uma barra lateral com até quatro níveis de profundidade. Cada nível é indentado um passo. O caminho atual está aberto e a página atual está realçada. Adicione o `bordered` para uma borda. Um ramo colapsado contendo a página atual tem uma linha primária de 2 px na borda. Use o `search` para um campo acima da coluna.

:::example {id="smart-components/menu/column" label="Barra lateral com busca e quatro níveis"}
:::

### Navegação básica do administrador

Para um administrador básico ou área de conta, use a mesma coluna com ícones de nível superior, dois níveis e densidade compacta (`data-sf-density="compact"` no envoltório). As etiquetas de segundo nível alinham-se com as etiquetas de primeiro nível. Os títulos do grupo usam o mesmo tamanho de texto e uma cor mudada.

:::example {id="smart-components/menu/admin" label="Navegação administrativa compacta com dois níveis e ícones"}
:::

### Telefone

No celulares, o [Cabeçalho do site](/pt-br/smart/composite/site-header/) (`sf-header-site`) substitui a linha por um painel de deslize. O menu se torna uma árvore em coluna com o caminho da página atual aberto. Pressione Menu no exemplo.

As linhas no painel têm 44 px de altura para entrada táctil. Ramificações ao longo do caminho atual abertas automaticamente.

:::example {id="smart-components/menu/phone" label="Cabeçalho em celular com menu lateral"}
:::

### Árvore de documentação

Use o `appearance="documentation-tree"` para uma árvore sem borda com níveis indentados como um contorno de documentação.

:::example {id="smart-components/menu/documentation-tree" label="Árvore de documentação"}
:::

### Trilho de ícones

Use o `appearance="rail"` para uma faixa de ícones de nível superior. As etiquetas permanecem nos nomes dos links. As ramificações não se expandem.

:::example {id="smart-components/menu/rail" label="Barra de ícones"}
:::

### Navegação de cabeçalho

Os exemplos anteriores usam o `appearance="navigation"` para as seções do site. Os itens começam sem bordas ou preenchimento, mostram uma ligeira preenchimento no painel de hover e destacam a página atual com uma etiqueta de preenchimento primário e semi- aboldado. Altura, acolchoamento, tipo e raio correspondem às linhas de menu comuns, com o anel de foco compartilhado. Tal como o `default`, este estilo funciona em uma linha ou coluna de acordo com o `orientation` e compartilha ramo, painel, botão de menu e comportamento do teclado.

Em uma linha, um rótulo semi- aberrante e uma linha de 2 px na parte inferior do cabeçalho marcam a seção que contém a página atual (`indicator="line"`, padrão). Use o `indicator="fill"` para cabeçalhos sem borda inferior, como sobreposição transparente ou fotográfica. Uma seção aberta usa um preenchimento cinza.

:::example {id="smart-components/menu/navigation" label="Indicação da seção por sublinhado ou fundo"}
:::

| Estado | Preencher |
|:---|:---|
| Descanso | Transparente |
| Histórico | `--sf-surface-state-hover` (4%) |
| Pressionado | `--sf-surface-state-active` (12%) |
| Abrir ramo em uma linha | `--sf-surface-state-select` (8%) |
| Página atual | `--sf-primary-container-active` (primário em 20% em um tema de luz e 32% em um tema escuro) |

A página atual mantém o seu preenchimento no painel. No modo cores forçadas, ela tem uma borda. As linhas têm um espaço de `--sf-space-1/4` a menos que sejam substituídas pelo `--sf-menu-gap`.

### Grupos de seções

`group`, `collapsible` e `open` em `items` • [referência do atributo](#atributos)

Grupor o site, gravar ou configurar seções sob títulos. Uma entrada de nível superior com `group: true` fornece um título e entradas em `items` ou `children`. As entradas alinham-se com outras linhas de nível superior sem indentação. O título alinha-se com as suas etiquetas e usa a mesma altura da linha e fonte em uma cor mudada.

Os grupos começam a abrir a menos que tenham `open: false`. Com `collapsible: true`, o título é um botão. `Enter` e `Space` comutam-o e emitem `sf-menu-toggle` com o grupo `id`. Os grupos sem `collapsible` não podem desmoronar. Um grupo que contém a seção atual abre automaticamente. No marcador, use `data-group` e, opcionalmente, `data-collapsible` no `<li>`.

Em uma linha horizontal (`orientation="horizontal"`) ou trilho de ícones, as entradas aparecem no lugar do grupo sem o seu rumo.

:::example {id="smart-components/menu/groups" label="Dois grupos" preview=sandbox log_console=true log_open=false}
:::

### Ponto de status e contagem

`status` e `count` em `items` • [referência do atributo](#atributos)

Use `status` para um ponto colorido no final da linha: `success`, `warning`, `error`, `info` ou `neutral`. Leitores de tela anunciam um termo correspondente com o rótulo (“OK”, “aviso”, “erro”, “nova atividade” ou “sem dados”). Use `count` ou um número `badge` para adicionar uma contagem após o rótulo. Valores acima de 99 exibem como `99+` e zero é oculto. Um ponto precede a contagem se ambos estiverem presentes.

:::example {id="smart-components/menu/status" label="Cinco pontos de status"}
:::

## Estados

### Item atual

Defina o `current` para o item atual da página `id` para aplicar o `aria-current="page"` ao seu link. Use o `current-from-location` para encontrá-lo no URL da página.

Cada ancestral no caminho atual tem uma etiqueta de peso médio. Em uma linha, a seção de nível superior usa um sublinhado primário de 2 px na borda inferior do cabeçalho (`indicator="line"`, padrão) ou um preenchimento (`indicator="fill"` para um cabeçalho sem bordas). Numa coluna e painéis de linha `bordered`, a linha de 2 px segue a borda ao lado de cada item no caminho. Use o `search` para adicionar um campo acima de uma coluna.

:::example {id="smart-components/menu/state-current" label="Notebooks como item atual"}
:::

O marcador identifica a página atual. Ao clicar em um link, normalmente carrega uma nova página que marca seu próprio item. Nos exemplos, a página cancela a navegação e move o marcador próprio (veja [Navegação e eventos](#navegação-e-eventos)).

### Item desativado

Use o `disabled: true` para desativar uma entrada.

:::example {id="smart-components/menu/state-disabled" label="Item desativado"}
:::

## Comportamento

### Dados de uma fonte

`data-sf-source` • `data-sf-fields`

Com o atributo `data-sf-source`, o menu lê sozinho seus itens de uma fonte no servidor. Enquanto estão a caminho, no lugar do menu aparece uma linha com spinner "Carregando menu" e `aria-busy`; em um menu recolhido em botão, essa linha fica no painel do botão. Se a leitura falhar: "Não foi possível carregar o menu" com "Tentar novamente", "Sem acesso" ou a mensagem do servidor. Sem fonte, o mesmo é ativado pela configuração `loading` e pelo método `loadFailed()`. Mais detalhes em [Dados da página](/pt-br/guide/smart-components/data/#dados-da-página-data-sf-source).

```html
<sf-menu label="Seções" data-sf-source="navigation" data-sf-endpoint="/data"></sf-menu>
```

### Navegação e eventos

Antes de seguir um link, o menu dispara `sf-menu-navigate` com `id`, `href` e `item`. Chame `preventDefault()` para cancelar a navegação e tratá-la na página. Cliques com teclas modificadoras ou com o botão do meio mantêm o comportamento nativo, sem disparar esse evento. O evento `sf-menu-toggle` informa quando um ramo se expande ou se recolhe.

:::example {id="smart-components/menu/navigate" label="Mudança da página atual ao ativar um item" log="sf-menu-navigate sf-menu-toggle" log_console=false log_open=true}
:::

```js
const menu = document.querySelector('sf-menu');
menu.addEventListener('sf-menu-navigate', (event) => {
  event.preventDefault();
  router.go(event.detail.href);
});
```

### Controlando ramos

Use `open(id)`, `close(id)`, `toggle(id)`, `isOpen(id)` e `closeAll()` para gerenciar ramos. Abra, feche e comuta também aceite um objeto, como em `open({id})`. Mudanças retornam `{outcome: 'applied'}`. Caso contrário, o resultado é `{outcome: 'refused', reason}`: `unknown` para um ramo faltante, `compact` para um item não expandido `rail`, `disabled` para um item desabilitado, `already` para um estado inalterado ou `fixed` para um grupo sem `collapsible`.

## Acessibilidade

- O componente renderiza um `<nav>` nomeado pelo `label`, com links nativos. Os ramos têm botões com `aria-expanded` e `aria-controls`. Um ramo que é em si uma página tem um link e um botão adjacente.
- `Tab` visita links e botões em ordem. `Enter` e `Space` comutam um ramo. `Escape` fecha o painel aberto mais profundo e restaura o foco ao seu botão. As colunas não têm flockouts, por isso Escape deixa os grupos de colunas abertas e permanece disponível na página.
- Isto usa o padrão de navegação WAI- ARIA e não tem papel `menu` do aplicativo.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `loading` | booleano | não | — | Primeira leitura a caminho: no lugar do menu vazio, uma linha, spinner e "Carregando menu" (sf-empty-state processing inline, `loading-text`), com `aria-busy`. É encerrada por `items` e `load-failed`; a fonte sf.data (`data-sf-source`) a define sozinha. Quando o menu está recolhido em botão, a linha fica no painel que o botão abre. |
| `orientation` | string | `vertical` | `vertical`, `horizontal` | vertical: uma coluna cujos ramos se abrem no lugar; horizontal: o primeiro nível em uma linha, cada ramo um painel abaixo dele (agulhas para o lado), colocado pela geometria do Framework. |
| `appearance` | string | `default` | `default`, `documentation-tree`, `rail`, `navigation`, `framed` | `default` exibe o menu do site como navegação, com linhas sem borda, preenchimento para a página atual em uma coluna e linha de 2 px no cabeçalho. `documentation-tree` mostra uma árvore sem bordas e com recuo por nível. `rail` é um nome antigo para `first-level="rail"`, aceito até 2027-01-01. Mostra os ícones do primeiro nível com seus nomes em dicas e abre os ramos em painéis flutuantes. `SF.deprecations` registra o uso como `value-menu-appearance-rail-to-first-level`. `navigation` mostra as seções do cabeçalho em linha ou coluna conforme `orientation`, sem borda ou fundo em repouso, com preenchimento ao passar o ponteiro e destaque na página atual. `framed` mantém o visual anterior, com uma borda de 1 px por linha e sem destaque da página atual. É aceito até 2027-01-01 e `SF.deprecations` registra a classe resultante `sf-menu--framed` como `class-c238-menu-default-navigation`. O valor antigo `compact` é aceito como sinônimo de `rail` até 2027-01-01 e registrado como `value-menu-appearance-compact-to-rail`. Agora `compact` indica apenas densidade. |
| `first-level` | string | `expanded` | `expanded`, `overlay`, `rail` | Controla o primeiro nível no computador. `expanded` mostra nomes e ícones no fluxo normal. `overlay` mostra uma barra de ícones. Quando o ponteiro fica nela por 300 ms ou o foco do teclado entra, o primeiro nível se expande sobre o conteúdo, na camada superior. Ele se fecha 150 ms depois que o ponteiro sai. `rail` mostra apenas ícones, com nomes e contadores em dicas, e abre o segundo nível em painéis flutuantes. Em tablets, de md a xl, `adapt="auto"` troca `expanded` por `overlay` (R10). Em celulares, um menu vertical abre em um painel deslizante pelo botão “Menu”, exceto com `collapse="none"` (R11). Em telas sensíveis ao toque, `overlay` se comporta como `rail` (R14). `data-first-level` informa o modo exibido (`expanded`, `overlay`, `rail` ou `drawer`) e `data-resolved` lista as regras que o alteraram. |
| `panels` | string | `one` | `one`, `two` | `one` reúne o primeiro e o segundo níveis em um painel. `two` corresponde ao menu administrativo `sf-admin-menu`. Em `sf-menu`, aparece como `one` (R1). |
| `branches` | string | `inline` | `inline`, `flyout`, `drill` | Define como o segundo nível e os seguintes se abrem em um menu de painel único. `inline` abre cada ramo no lugar, como um acordeão. `flyout` abre um painel ao lado do item raiz e só funciona na barra estreita de ícones (R7). Nos modos `expanded` e `overlay`, torna-se `inline` (R8). `drill` entra no ramo e acrescenta uma linha “Voltar”. Em celulares, `flyout` torna-se `drill` (R12). Menus horizontais ignoram o atributo (R6). |
| `side` | string | `start` | `start`, `end` | Borda lógica da página onde fica o menu vertical. A borda se inverte em layouts da direita para a esquerda. As sobreposições e os painéis flutuantes se abrem na direção oposta a essa borda, e o painel do celular desliza a partir dela. O valor aparece em `data-side`. Menus horizontais ignoram o atributo (R6). |
| `adapt` | string | `auto` | `auto`, `none` | `auto` exibe `expanded` como `overlay` em tablets, de md a xl, para deixar mais espaço para o conteúdo (R10). `none` mantém o modo configurado até o layout de celular. A regra para celulares (R11) vale para ambos. |
| `remember` | string | vazio | — | Nome usado para salvar o estado do atalho Cmd/Ctrl+B e do botão de fixação. A chave no SF.Preferences é `sf-menu/<remember>` e o valor é `{v: 1, collapsed, from}`. O estado é lido antes da primeira renderização e descartado se `from` divergir do `first-level` configurado. Quando vazio, o atalho funciona sem salvar o estado. |
| `current-from-location` | booleano | não | — | Sem atual, o item cujo link leva a location.pathname é a página atual (uma barra de rastreamento e index.html não importa); um link para uma seção da página (# address) está atual enquanto o location.hash o nomeia. A navegação do histórico é seguida. |
| `collapse` | string | `auto` | `auto`, `always`, `narrow`, `none` | auto: uma linha que não se encaixa na sua largura torna-se em um botão que abre os mesmos links que uma coluna (com o recolhimento do transbordo, o padrão), e uma linha novamente quando a largura está de volta; sempre: o botão seja qual for a orientação; estreita: o botão enquanto a página é mais estreita do que o ponto de quebra do md (um telefone), e então um seletor -- suas palavras e ícone são o item atual; nenhum: nunca. |
| `overflow` | string | `collapse` | `more`, `collapse`, `none` | O que uma linha faz quando o nível inicial não se adapta (os valores de sf-tabs' overflow quando significam o mesmo): mais, prioridade+ -- os itens que não cabem saem da linha do final para uma ramificação "Mais" (more-label), a seção que contém a página atual permanece e se adapta ao lado dela, e quando não houver itens, "Mais" exibe "Menu" (toggle-label); recolhimento (padrão), o mesmo "Mais" acima em md e o botão "Menu" abaixo em md, um telefone (recolhimento automático); nenhum, a linha permanece inteira. sf-menu-overflow indica quais itens foram deixados. |
| `more-label` | string | — | — | Rótulo do submenu que reúne os itens excedentes quando `overflow="more"`. Por padrão, exibe “Mais” no idioma da página. |
| `keep-current` | booleano | sim | — | Uma linha com “Mais” (excesso de conteúdo, e a linha acima padrão no md): a seção que contém a página atual permanece na linha enquanto caber ao lado de “Mais” — ela muda de posição com a última seção exibida. falso: ela sai da linha, como qualquer outra seção, e “Mais” que a mantém marca como contendo a página atual e o indica no nome (“Mais, contém a página atual”). |
| `open-on` | string | `hover` | `click`, `hover` | Como uma linha abre sua ramificação com o mouse: hover (padrão), o mouse permanecendo sobre uma ramificação a abre após 300 ms — uma região após 500 ms — e fecha 500 ms após o mouse sair da ramificação e do seu painel (NN/g, WCAG 1.4.13); clique, apenas com pressionamento. Toque, caneta e teclado sempre passam pela seta da ramificação: uma seção que é uma página é um controle de divisão, seu nome é um link e a seta ao lado é um botão “&lt;seção&gt;: subseções”. |
| `indicator` | string | `line` | `line`, `fill` | Como uma linha marca a sua seção de primeiro nível que é a página atual ou a mantém: linha (o padrão), uma linha primária de 2 px sob todo o controle que está na borda inferior do cabeçalho, como as abas fazem (`sf-header-site` publica essa borda), e uma etiqueta média; preencher, a placa C23, para um cabeçalho sem borda inferior (por cima de uma foto, transparente). Uma seção aberta tem a placa de seleção neutra, nunca primária. |
| `label` | string | vazio | — | O nome da navegação (marcação de aria do seu &lt;nav>); a marcação de aria do elemento, ou a de um &lt;nav> escrito dentro dele, quando não definido. |
| `toggle-label` | string | — | — | As palavras do botão do menu colapsado tornam-se; "Menu" / "Menu" na linguagem da página quando não estiver definida. |
| `sticky` | booleano | não | — | O menu fica à vista enquanto a página rola (posição pegajosa no `--sf-menu-sticky-top`, 0 por padrão), e rola dentro de si mesmo quando é mais alto do que a visualização. Para uma navegação de seção ao lado de uma página longa. |
| `bordered` | booleano | não | — | Uma coluna com um limite próprio: uma linha de cabelo de variante de contorno no raio da superfície, as placas espaço-1/4 dele em cada lado, e o caminho para a página atual marcado por uma linha primária de 2 px no seu limite inicial no ramo fechado que a mantém, além da etiqueta média. Sem ela uma coluna não tem moldura e marca o caminho apenas com a etiqueta média (R065 a). Uma linha ignora-a: seus painéis sempre têm a linha (R084). |
| `search` | booleano | não | — | Um campo de busca em uma coluna: as linhas são filtradas conforme o texto é digitado -- sem distinção de maiúsculas, variações de e são tratadas da mesma forma, nas palavras dos itens e nos títulos de grupo; um item correspondente mantém seus pais, aberto, um item correspondente mantém seus filhos, fechado, um título correspondente mantém seu grupo -- e as palavras correspondentes são destacadas (::highlight(sf-menu-match), --sf-mark). Ao descer do campo aparecem os resultados, as teclas Down e Up navegam entre eles, a tecla Up a partir do primeiro volta; Escape limpa o campo ou volta para ele a partir dos resultados. Um região de atualização educado informa quantos itens correspondem; "Nenhum resultado" quando não houver. O campo permanece imóvel e as linhas rolam quando o hospedeiro define a altura do menu. Uma linha ignora isso. |
| `search-placeholder` | string | — | — | As palavras no campo de busca, e o seu nome; “Search” / “Search” na linguagem da página quando não estiver definida. |
| `current` | string | vazio | — | o id do item da página atual; com o atual- de- localização a localização decide |
| `aria-label` | string | vazio | — | — |
| `items` | array de objetos | `[]` | por exemplo `[{"id":"about","label":"About","href":"/about/"},{"id":"catalog","label":"Catalog","children":[{"id":"solutions","label":"Solutions","href":"/catalog/solutions/"}]},{"id":"contacts","label":"Contacts","href":"/contacts/","badge":"3"}]`, `[{"id":"site","label":"Site","group":true,"items":[{"id":"address","label":"Address","href":"#address","icon":"language","status":"warning"},{"id":"code","label":"Code","href":"#code","icon":"code"}]},{"id":"data","label":"Data","group":true,"collapsible":true,"items":[{"id":"tables","label":"Tables","href":"#tables","count":12}]}]` | Os itens, [{id, label, href?, ícone?, crayon?, conte?, status?, atual?, deshabilitado?, aberto?, região?, alvo?, externo?, crianças?}] e grupos de primeiro nível {grupo: true, label, recolhível?, aberto?, itens}: um array na propriedade, o mesmo array que JSON no atributo. Sem os itens o elemento lê o &lt;ul>&lt;li> escrito dentro dele (grupo- dados, collapsável- dados e estatus- dados em um &lt;li>). |

#### Comuns a todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome da variante do modelo. |
| `root-class` | string | vazio | — | Classes adicionadas ao elemento raiz que o componente desenhar. |
| `root-style` | string | vazio | — | Declarações de estilo inline definidas no elemento raiz que o componente desenhar, propriedades personalizadas incluídas. |

Cada atributo tem uma propriedade camelCase correspondente no elemento. Por exemplo, o `icon-start` torna-se `iconStart`. A propriedade para o `template` é `templateName`.

### Métodos

| Método | Devolve | Descrição |
|:---|:---|:---|
| `open(args: object\|string)` | objeto | Abra o ramo com este id. Em uma linha, os painéis não acima fecham. O `sf-menu-toggle` dispara para cada ramo que mudou, método fonte. Resposta a um resultado: aplicado, ou recusado com desconhecido, compacto, deshabilitado, já, ou fixado para um grupo que não é colapsável ou que uma linha não desenhar. |
| `close(args: object\|string)` | objeto | Feche o ramo com este id; em uma linha os painéis dentro dele também se fecham. Responde a um resultado: aplicado, ou recusado com desconhecido, compacto, desabilitado, já, ou fixado para um grupo que não é recolhível ou que uma linha não desenhar. |
| `toggle(args: object\|string)` | objeto | Abra o ramo se estiver fechado, feche-o se estiver aberto. Responde a um resultado: aplicado ou recusado com desconhecido, compacto, desabilitado, já, ou fixado para um grupo que não é recolhível ou que uma linha não desenhar. |
| `closeAll()` | objeto | Fechar os painéis abertos de uma linha e o painel do botão é um menu colapsado; os grupos de uma coluna mantêm o seu estado. Responde a um resultado: aplicado quando qualquer coisa fechada, senão recusado com já. |
| `isOpen(id: string)` | booleano | Se o ramo com este id está aberto. |
| `loadFailed(args: object)` | objeto | A primeira leitura falhou e não há nada para mostrar: no lugar do menu vazio, uma linha de erro como no sf-search (sf-empty-state inline). `error`: fonte indisponível, "Não foi possível carregar o menu" e "Tentar novamente", que envia `retry`; `no-access`: sem acesso; `refused`: mensagem do host (`text`), sem nada para clicar. Os próximos `items` a removem. A fonte sf.data (`data-sf-source`) a chama sozinha. |
| `toggleCollapsed()` | objeto | Faz o mesmo que Cmd/Ctrl+B neste menu. Alterna entre `expanded` e `rail` ou fixa `overlay` expandido no fluxo e volta a soltá-lo. Salva o estado em `remember`. Retorna `applied` ou recusa com `drawer` no painel de celular, `row` em um menu horizontal ou `fixed` na árvore de documentação. |

### Eventos

Eventos disparam no elemento e bolha. Os nomes de eventos usam o [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para eventos de elementos base, consulte o [Interface de base](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-menu-navigate` | `{ id: any, href: string, item: object }` | Um link do menu é pressionado para ir para a sua página na mesma aba: id, href e item do link. Cancele-o para encaminhar a página você mesmo; o navegador então não vai. Uma pression que abre outra aba ou janela não dispara. |
| `sf-menu-toggle` | `{ id: any, open: boolean, source: "user" \| "method" \| "adapt", item: object\|null, layer?: "overlay" \| "drawer" \| "flyout" \| "panel" \| "inline" }` | Um ramo foi aberto ou fechado. Informa seu `id` e `item` (`null` para o painel aberto pelo botão de um menu recolhido), o estado `open` e a origem `source`. `user` cobre acionamento, teclado, espera ou saída do ponteiro e saída do foco. `method` corresponde a `open`, `close`, `toggle` e `closeAll`. É emitido uma vez por ramo que muda de estado. `layer` identifica o que abriu: `overlay` ou `drawer` com `id` e `item` nulos, `flyout` com o ID do item raiz, `panel` para um menu horizontal ou um painel aberto por um botão, e `inline` para um ramo vertical ou uma entrada pelo modo `drill`. |
| `sf-menu-retry` | objeto vazio | "Tentar novamente" no erro (`load-failed error`; dicionário §5, `retry`): o componente mostra o indicador de carregamento e o host repete a mesma solicitação (a fonte sf.data faz isso sozinha). Cancelar o evento mantém o erro. |
| `sf-menu-overflow` | `{ hidden: array, fits: boolean }` | Uma linha com overflow maior que muda quais itens de nível um são exibidos: ocultos, os ids dos itens agora no "Mais", na ordem (vazios quando todos cabem novamente); cabem, falso quando nenhum item permanece ao lado do "Mais" — nem mesmo uma seção e o "Mais" cabem na linha, então o espaço onde ele está pode colapsar (sf-header-site colapsa automaticamente). |
| `sf-menu-search` | `{ query: string, count: number }` | As palavras do campo de pesquisa mudaram: consulta, as palavras cortadas (vazias quando eliminadas), e contam, quantas palavras de itens e títulos de grupo correspondem. |
| `sf-menu-layout` | `{ firstLevel: "expanded" \| "overlay" \| "rail" \| "drawer", branches: "inline" \| "flyout" \| "drill" \| "column" \| "row", panels: "one" \| "two", side: "start" \| "end", collapsed: boolean, resolved: array, source: "user" \| "adapt" \| "method" }` | O layout exibido do menu mudou. Informa `firstLevel`, `branches`, `panels`, `side`, `collapsed` e `resolved`, a lista de regras que alteraram os valores configurados. `source` é `user` para Cmd/Ctrl+B ou para o botão de fixação, `adapt` quando a largura ou o método de entrada muda, e `method` para `toggleCollapsed()`. O evento é emitido somente em mudanças posteriores à primeira renderização. |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-menu>`, contrato `smart.menu` versão `1.18.0` |
| Distribuição | Release Framework `ui-87018fb0417e` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Pode mudar em versões futuras. Documentado e testado em sua própria situação, com validação do produto pendente. |
| Antes de carregar o código | O servidor reserva espaço com um esqueleto de blocos (`data-sf-skeleton="block"`). Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Marcação de navegação. Forneça um rótulo ou `aria-label` sempre que possível. Suporta `Tab`, `Enter`, `Space` e `Esc`. |
| Origem | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/menu` |
| Regra da classe | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-menu` |

## Veja também

- [Menus baseados em classes](/pt-br/components/navigation/menu/) — versão em HTML estático.
- O [Menu de contexto](/pt-br/smart/navigation/context-menu/) apresenta ações para um objeto selecionado.
- Receitas: [Quadro de administração](/pt-br/recipes/navigate/admin-frame/), [Primeira pintura](/pt-br/recipes/progress/first-paint/), [Cabeçalho do site](/pt-br/recipes/navigate/site-header/)
