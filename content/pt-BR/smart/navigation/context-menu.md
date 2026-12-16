---
title: "Menu de contexto"
description: "Exiba ações sobre um objeto em um menu de contexto com navegação por teclado."
---

# Menu de contexto

:badge[sf-menu-context]{value=1.29.1 variant=outline scheme=on-surface size=1/2}

O menu de contexto mostra uma lista curta de ações para uma página, linha de tabela, arquivo ou perfil, com navegação pelo teclado. Forneça os itens como dados e chame `openFor` para abrir um menu ao lado de um botão. Para escolher valores em formulários, use [Menu suspenso](/pt-br/smart/navigation/dropdown/). Para um painel dedicado de configurações, use [Configurações](/pt-br/smart/navigation/settings/).

Para obter a mesma aparência em marcação estática sem JavaScript, consulte [menus contextuais baseados em classes](/pt-br/components/navigation/context-menu/).

## Exemplo

:::example {id="smart-components/context-menu/overview" label="Menu de ações de arquivo"}
:::

## Marcação

Dê ao menu um nome e itens acessíveis. Use o `popup` para mantê-lo escondido até que seja aberto.

```html
<sf-menu-context popup aria-label="Ações da página"></sf-menu-context>
```

Todos os menus de ação seguem o mesmo padrão. Forneça `entries`, ajuste o `popup`, e ligue para o `toggleFor({anchor: button})` para abri-lo ao lado de um botão ou feche-o se já estiver aberto lá. Selecionar um item emite o `sf-menu-context-select`.

:::example {id="smart-components/context-menu/standard" label="Menu de ações"}
:::

### Itens de dados

Defina o `entries` para um array como uma propriedade ou atributo JSON. Ele sobrepõe o `items` e o marcado infantil. Um registro sem o `type` é um item de menu.

- O `id` identifica o item nos eventos de seleção, e o `text` é a etiqueta.
- O `icon` nomeia um ícone de Símbolos de Material antes da etiqueta. O `caption` fornece uma segunda linha.
- O `value` mostra o valor atual, como o idioma selecionado, e o `shortcut` mostra um atalho de teclado. Ambos são apenas exibidores no final da linha.
- O `kind: 'check'` ou o `kind: 'radio'` torna o item viável. O `checked` marca o seu estado. Um item de verificação mostra uma marca de verificação principal na coluna do ícone. Um item de rádio selecionado usa um preenchimento de linhas.
- `submenu` é uma variedade de itens que se abre ao lado do item.
- O `danger` marca uma ação destrutiva, o `disabled` um indisponível e o `current` o local atual.
- O `href` transforma o item em um link. O `lang` identifica a língua da etiqueta.
- O `avatar` mostra uma imagem, como um logotipo ou retrato, no lugar do ícone principal. Sem uma imagem, o `initials` fornece iniciais de reposição.

Use o `{type: 'separator'}` para um divisor e o `{type: 'heading', text}` para um título de grupo. Se algum item tiver um ícone, todos reservam a coluna do ícone para manter as etiquetas alinhadas.

### Itens na marcação

Sem `entries`, o menu renderiza os elementos filhos em `slot="content"`, como `<sf-button>`, o botão nativo `<button>` ou um link `<a href>`. Um item típico usa `<sf-button>` com `ghost`, `on-surface` e tamanho `1/2`. Use o mesmo tamanho para todos os itens do menu. Os rótulos ficam alinhados ao início da linha.

Outra opção é passar a `items` um array de objetos `{component, props}`. Para `component: 'sf-button'`, as propriedades aceitas incluem `text`, `type` (aparência do botão), `scheme`, `size`, `iconLeft`, `iconRight`, `ariaLabel`, `disabled` e o manipulador '`@click`'. Para exibir apenas texto, defina `text` e omita os itens.

## Variantes

### Tamanho do item

Escolha `size="1/2"` (por padrão) ou `size="1"`. As linhas correspondem a um campo do mesmo tamanho. Texto, ícones, acolchoamento, pesquisa e escala de pé juntos. O submenus herda o tamanho do menu pai.

:::example {id="smart-components/context-menu/sizes" label="Tamanhos 1/2 e 1"}
:::

### Densidade

`data-sf-density` • [densidade](/pt-br/guide/size-and-type/density/)

Na densidade compacta (`data-sf-density="compact"` na raiz da tela ou do painel), as linhas do menu recuam um nível junto com os botões e campos. Não há um atributo de densidade separado; um `size` explícito prevalece sobre a densidade. No celular, os dois exemplos são iguais: lá a densidade não tem efeito.

:::example {id="smart-components/context-menu/density" label="Normal e compacta" preview=inline}
:::

## Estados

### Desativado

Defina o `disabled` em uma entrada para evitar a seleção e pule-a durante a navegação de flechas. Use o `danger` para uma ação destrutiva e o `current` para a localização atual.

:::example {id="smart-components/context-menu/state-disabled" label="Desativado"}
:::

### Marcado

Use `kind: 'check'` para caixas de seleção independentes e `checked` para seu estado. A marca de verificação aparece na coluna do ícone inicial. Quando qualquer linha nesse nível for checkável, todas as linhas reservam esse espaço para alinhar as etiquetas. Uma linha não marcada pode exibir seu próprio ícone nesse local. O aplicativo armazena os estados de verificação (veja [Selecionando um item](#selecionando-um-item)).

:::example {id="smart-components/context-menu/state-checked" label="Marcado"}
:::

### Linha selecionada

Para uma única opção (`kind: 'radio'` ou uma lista de opções de broca), um preenchimento suave marca a linha selecionada. Não há marca de seleção ou espaço reservado, por isso o `value` alinha-se com o espaçamento interno final do painel. O preenchimento de hover neutro e os contornos de foco do teclado distinguem estes estados da seleção. O preenchimento selecionado vem do `.sf-context-menu-item--chosen`.

:::example {id="smart-components/context-menu/state-chosen" label="Linha selecionada"}
:::

## Comportamento

### Abertura ao lado de um botão

O `openFor({anchor: button, options})` abre o menu na camada superior da página, limpo de recortes de conteúdo e sobreposição de tabelas. Ele alinha-se abaixo do botão no seu início em linha e gira ou muda perto de uma borda da janela. Se o menu for mais alto do que o porta da vista, as suas linhas deslocam. Um submenu abre para o lado com o seu primeiro item alinhado ao item pai. A largura do menu encaixa no item mais longo entre `--sf-e8` e `--sf-g2`. Defina o `--sf-context-menu--min-inline-size` para um mínimo mais amplo.

Use o `options` para definir o `side` (`block-end` por padrão, `block-start`, `inline-start` ou `inline-end`), o `align` (`start` por padrão, `center` ou `end`) e o `focus` (`first` por padrão, `last` ou `none`). O `toggleFor({anchor: button, options})` fecha o menu se já estiver aberto lá e o abrir de outra forma. O `close()` fecha o menu e o seu submeno.

Com o `openFor`, o `Escape` fecha um nível, enquanto o `Tab`, um clique externo ou selecionando um item fecha todo o menu e restaura o foco anterior, caindo de volta ao gatilho. O `sf-menu-context-open` e o `sf-menu-context-close` relatório de abertura e fechamento. Tanto o `openFor` como o `toggleFor` retornam uma promessa. Seu resultado é o `{outcome: 'applied', value}` com o estado aberto resultante, o `refused` com o `prevented` (abertura cancelada) ou o `invalid` (argumento não é um elemento), ou o `unavailable` se não existir nenhuma localização de abertura. Aguarde o resultado quando o próximo passo depender dele.

Cada botão abre o mesmo menu de exemplo em um lado diferente. O log reporta abertura e fechamento.

:::example {id="smart-components/context-menu/open-side" label="Menu nos quatro lados do botão" preview=sandbox log="sf-menu-context-open sf-menu-context-close" log_console=true log_open=false}
:::

### Selecionando um item

A seleção em qualquer profundidade emite um evento `sf-menu-context-select` no menu. O seu `event.detail` contém o `id` e o `entry`. Para um item verificable, o `checked` é o estado solicitado. Caso contrário, é o `null`. O menu fecha após a seleção. Para mantê-lo aberto para várias verificações, ligue para o `preventDefault()` no evento ou coloque o `keepOpen: true` no item.

O aplicativo possui os estados `check` e `radio`. Na seleção, escreva os novos `checked` e `value` em `entries`, como no exemplo acima.

A lista de verificação de colunas usa o `keepOpen: true` para que os usuários possam ativar várias colunas sem reabrir o menu.

:::example {id="smart-components/context-menu/select" label="Caixas de seleção de colunas da tabela" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

### Largura e rodapé

Defina o atributo `width` ou passe em `openFor({anchor: button, options: {width}})`.

- O `content` (por padrão) se encaixa na linha mais longa dentro do `--sf-context-menu--min-inline-size` e `--sf-context-menu--max-inline-size`.
- O `trigger` corresponde à largura do botão de ativação, como em um menu de seleção de sites ou de perfil. O texto longo é truncado com reticências.
- Forneça um comprimento CSS, como `16rem` para uma largura específica.

Use as mesmas partes em um painel personalizado com `slot="content"`: `.sf-context-menu-top` para pesquisa ou um título, `.sf-context-menu-body` para linhas recorreáveis e `slot="footer"` para ações como Reset e Apply. O pé de página fica em posição abaixo das linhas de recorrer. Seus botões compartilham a largura igualmente.

```html
<sf-menu-context popup size="1/2" aria-label="Configurações">
  <div slot="content" class="sf-context-menu-body">…</div>
  <sf-button slot="footer" size="1/2" appearance="outline" scheme="on-surface" text="Redefinir"></sf-button>
  <sf-button slot="footer" size="1/2" text="Aplicar"></sf-button>
</sf-menu-context>
```

O menu do site corresponde à largura do gatilho e trunca linhas longas. O painel de filtro tem botões de pé de página igualmente largos.

:::example {id="smart-components/context-menu/width-footer" label="Largura do botão e ações no rodapé"}
:::

### Menu controlado pela página

Sem `popup`, o menu é renderizado onde foi inserido na página. Mostre-o quando o usuário acionar um botão ou abrir o menu de contexto e chame `focus()` após a renderização. Quando o usuário pressionar `Escape` ou selecionar um item, oculte o menu e devolva o foco ao elemento que o abriu. Cada botão executa sua ação no evento `click`. Para ocultar o menu, aplique `hidden` ao contêiner: o próprio `<sf-menu-context>` não ocupa espaço no layout.

```js
const layer = document.querySelector('#file-menu-layer');
const menu = layer.querySelector('sf-menu-context');
const opener = document.querySelector('#file-menu-button');

opener.addEventListener('click', async () => {
  layer.hidden = false;
  opener.setAttribute('aria-expanded', 'true');
  await menu.whenRendered();
  menu.focus();
});

layer.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  layer.hidden = true;
  opener.setAttribute('aria-expanded', 'false');
  opener.focus();
});
```

O botão Arquivo mostra e oculta o menu de exemplo. `Escape` ou selecionando um item o esconde e restaura o foco no botão.

:::example {id="smart-components/context-menu/page-owned" label="Menu exibido pela página"}
:::

### Um menu para a página

Chame o `SF.menu.open()` para um menu de ação padrão da página sem marcação personalizada. Anchure-o a um botão ou coloque o seu canto nas coordenadas do viewport. Um menu é compartilhado por página. No primeiro uso, o Loader carrega `<sf-menu-context>`. Dentro de uma janela aberta, o menu abre-se dentro dessa janela. A promessa devolvida resolve para `{id, entry}` ou `null` se rejeitada sem seleção. Não rejeita.

```js
const choice = await SF.menu.open({
  anchor: button,                       // ou x e y — ponto na janela
  label: 'Ações do arquivo',            // Nome do menu anunciado pelo leitor de tela
  entries: [{id: 'rename', text: 'Renomear'}, {id: 'delete', text: 'Excluir', danger: true}],
  returnTo: row,                        // Elemento que volta a receber o foco
});
if (choice?.id === 'delete') remove(row);
```

Apertar o mesmo gatilho novamente fecha o seu menu. Abrir outro menu fecha o anterior, resolvendo o pedido para `null`. Passe o mesmo `entries` que para `<sf-menu-context>`. Especifique o `size` ou herde o passo do tamanho do gatilho. O foco retorna ao `returnTo` ou ao elemento previamente focado. A elipse da linha, a barra de ferramentas Mais botão, clique no contexto e a tecla do menu podem abrir as mesmas ações.

:::example {id="smart-components/context-menu/page-menu" label="Menu de ações da linha" preview=sandbox log_console=true log_open=false}
:::

### Submenus no mesmo painel

O submenus abre ao lado do pai por padrão (`submenu="flyout"`). Defina o `submenu="drill"` para substituir as linhas dentro de um painel, adicionando uma seta de trás e o título do item pai ao cabeçalho. A largura do painel permanece constante em todos os níveis.

```html
<sf-menu-context id="menu" popup submenu="drill" width="280px" aria-label="Aparência"></sf-menu-context>
```

No modo de broca, um item do submenu `value` aparece abaixo do título. Valores longos trunquem com reticências e uma dica sem mover a seta. Títulos longos podem envolver uma segunda linha dentro da largura do painel fixo.

`Escape` e `←` sobem um nível e retornam o foco para o item que o abriu. Apenas o nível de raiz fecha o menu. `→` e `Enter` inserem um submenu. A ativação do mouse também move o foco sem um anel de foco, para que a entrada do teclado continue a funcionar. A reapertura começa na raiz. Use `drillInto(path)` e `drillBack()` do código.

Um menu controlado por página sem `popup` também usa `Escape` e `←` para subir. Nos níveis aninhados, ele manipula o próprio Escape, permitindo que a página esconda o menu apenas na raiz.

Abre Ordenar para ver o seu submenu no mesmo painel. O valor longo trunca abaixo do título, e a seta de cabeçalho retorna ao pai.

:::example {id="smart-components/context-menu/drill" label="Submenus em um painel" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

### Menu de perfil

Um menu de perfil adiciona três tipos de linhas. Com o `{type: 'header'}`, use o `text` para um nome, o `caption` para uma ou mais linhas e o `avatar` para uma foto. Sem uma foto, as iniciais vêm do nome ou do `initials`. Com o `{type: 'choice'}`, exibir vários `options` lado a lado, por exemplo temas. Selecionar realça imediatamente a opção e emite o seu `id` e a linha `id` como `group`. O menu permanece aberto a menos que a linha de escolha definisse o `keepOpen: false`. Use o `{type: 'note'}` para texto explicativo pequeno.

Dê um item `search: {placeholder, empty}` do submenu para um campo de pesquisa que filtra etiquetas, legendas e `keywords`. O texto `empty` aparece sem correspondências. A abertura com mouse ou teclado foca o campo.

:::example {id="smart-components/context-menu/profile" label="Menu de perfil"}
:::

### Linhas com valores

As linhas de `type` `switch`, `choice` ou `range` mostram e alteram os valores. Use-as para uma ou duas configurações ao lado dos comandos, como no exemplo do tema do perfil. `sf-menu-context-change` dispara antes de escrever e pode ser cancelado. `sf-menu-context-changed` dispara depois. Os métodos programmáticos incluem `setValue`, `setAll`, `show` e `reset` (veja a referência). Para um painel dedicado, use o [Configurações](/pt-br/smart/navigation/settings/) (`<sf-settings>`), com três layouts, ativador ou colocação em linha, e persistência das preferências.

O exemplo mistura dois comandos com um interruptor e um deslizador de zoom. O log mostra o `sf-menu-context-changed` com os valores anteriores e novos.

:::example {id="smart-components/context-menu/value-rows" label="Comandos e configurações no mesmo menu" preview=sandbox log="sf-menu-context-changed" log_console=true log_open=false}
:::

### Pesquisa

Defina a propriedade do menu .s `search: {placeholder, empty}` para um campo de pesquisa acima das suas linhas, ou adicione o mesmo campo a um submenu. Pesquisar combina com etiquetas, legendas e `keywords`. Use o `empty` para a mensagem sem correspondência. Abrir concentra o campo. Pressione o `↓` para mover para as linhas.

O campo permanece fixo acima das linhas de rolamento. Sua margem de 8 px corresponde ao espaçamento interno do painel em ambos os tamanhos do menu. As posições das linhas correspondem a um menu sem pesquisa. Este layout aplica-se no nível superior, no submenus e nos painéis de perfuração.

:::example {id="smart-components/context-menu/search" label="Busca" preview=sandbox log_console=true log_open=false}
:::

### Busca controlada pelo aplicativo

Para muitos itens a carregar de uma vez, deixe que o host procure. Defina a propriedade do menu .s `search` para adicionar o campo e use o `search: {remote: true}` para desativar a filtragem local. Cada consulta emite `sf-menu-context-search` com `detail.query`. O host escreve resultados no `entries`. Use o mesmo `search: {remote: true}` em um item para pesquisa de submenu remoto. Fechar o menu não emite nenhum pedido de busca.

```js
menu.search = {placeholder: 'Buscar no site', empty: 'Nenhum resultado', remote: true};
menu.addEventListener('sf-menu-context-search', async (event) => {
  menu.entries = await findSites(event.detail.query);
});
```

O hospedeiro decide quantas linhas retornarem e como lidar com solicitações estáveis. O exemplo simula um servidor atrasado, retorna os primeiros seis sites e descarta uma resposta mais antiga que chega depois de uma mais recente.

:::example {id="smart-components/context-menu/host-search" label="Busca no site" preview=sandbox log_console=true log_open=false}
:::

### Painel de configurações da lista

Para apresentação de listas, colunas e filtros em seções ou abas, use o [Configurações](/pt-br/smart/navigation/settings/) com o `look="panel"`.

## Como usar

### Seletor de idioma no cabeçalho

Um botão com ícone `translate` abre o menu de idioma. Rotule cada entrada em sua própria língua e defina seu `lang`. A entrada selecionada `radio` possui uma linha preenchida. A página chama `SF.language.use(code)` e define document `lang` e `dir`. No exemplo, o árabe usa direção direita para esquerda. O nome acessível do botão identifica a língua atual (“Idioma: Inglês”), enquanto seu ícone permanece o mesmo. Veja [Idioma da interface](/pt-br/guide/size-and-type/language/).

:::example {id="smart-components/context-menu/language" label="Menu de idiomas"}
:::

## Acessibilidade

- Nas telas táctiles, comandos, caixas de seleção e opções têm uma altura mínima de 44 px. Com um mouse, as linhas seguem a escala de tamanho.
- Dê ao `<sf-menu-context>` um `aria-label`. O submeno pega o nome do item pai.
- As entradas usam `menuitem`, `menuitemcheckbox` ou `menuitemradio` com `aria-checked`, quando apropriado. Os pais do submenu expõem `aria-haspopup` e `aria-expanded`. Os títulos e notas do perfil são texto simples. As opções de escolha são agrupadas em elementos `menuitemradio`.
- Um item permanece na ordem `Tab`. Circuito para cima e para baixo através dos itens. `Home` e `End` vão para o primeiro e último. `Enter` e `Space` selecionem. Os itens desativados e ocultos são ignorados.
- Com o `openFor`, o `→` abre um submenu, o `←` e o `Escape` fecham o nível atual, e o `Tab` fecha o menu. Digite letras para focar o próximo item cujo rótulo começa com eles. Ciclo esquerdo e direito através de escolhas em uma linha de escolha.
- Nos menus e subménus pesquisables, o campo mantém o foco para digitar e setas horizontais. Pressione o `↓` para alcançar os itens.
- Uma linha selecionada do `radio` expõe o `aria-checked="true"` ao lado da sua preenchimento visual.
- O gatilho para um menu aberto tem `aria-haspopup="menu"` e `aria-expanded`. Para menus controlados por página, a página atualiza o `aria-expanded` no gatilho.
- Um `role`, além do `menu`, desativa o comportamento padrão do teclado do menu. Sobreponha-o apenas para itens que não são comandos.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `text` | string | vazio | — | — |
| `content-class` | string | vazio | — | — |
| `popup` | booleano | não | — | Não desenhado até que seja aberto através do openFor(). Um menu sem ele é desenhado no lugar, como antes, e permanece desenhado após o openFor() fechar; desde que 1. 25.5 tal openFor() avisa uma vez no console. |
| `submenu` | string | `flyout` | `flyout`, `drill` | Como o submenu de uma linha abre: flyout (um segundo painel ao lado da linha, o padrão) ou broca (o mesmo painel mostra o submenu em vez das suas próprias linhas, com o caminho de volta e a etiqueta do pai em uma cabeça). A largura do painel de perfuração nunca cresce com a profundidade. |
| `size` | string | `1/2` | `1/2`, `1` | O tamanho do menu, um passo na escada da região: linhas tão altas como um campo desse tamanho e seu texto, conjuntos de insetos, pesquisa e rodapé. 1/2, o padrão, é 32px linhas e 14px texto em uma página, 28 e 12 em uma região compacta, linhas de pelo menos 44 sob um dedo em um telefone; 1 é um passo acima (40/16, compacto 32/14). A densidade é a do controle que abre o menu, ou do que fica abaixo do ponto em que ele abre. Um submenu toma o tamanho do pai. |
| `width` | string | `content` | — | Quão largo o `openFor()` abre o menu, pelo que ele contém (os passos são o núcleo de `--sf-popup-`*- largura, densidade compacta move- os com o texto): conteúdo (um menu: sua linha mais longa, entre `--sf-popup-menu-min-width` e `--sf-popup-menu-max-width`, 10-18rem, 9-16rem compacto), lista (escolhas em um campo: pelo menos o gatilho, até o `--sf-popup-list-max-width` ou o gatilho, se for mais amplo), painel (um painel com uma pesquisa e ações: `--sf-popup-panel-width` ou o gatilho, se for mais amplo, fixo), forma e forma- em toda a forma (um formulário: `--sf-popup-form-width` ou `--sf-popup-form-wide-width`; em um telefone (abaixo do 44rem) uma folha na parte inferior da tela, toda a sua largura, sobre o scrim; Focus vai para o seu primeiro campo e Escape fecha- o), gatilho (exatamente o controle que o abriu; uma linha longa termina em uma elipse) ou um comprimento CSS. Todos os tipos permanecem dentro da tela. Enquanto abrir o menu publica a largura do gatilho como `--sf-context-menu-trigger-inline-size`. O `openFor`(anchor, {width}) o substitui. |
| `active-tab` | string | vazio | — | O id ou índice da aba escolhida; o hospedeiro renderiza as linhas dessa aba na fenda de conteúdo. |
| `closable` | booleano | não | — | Um botão fechado no final da cabeça do painel. |
| `for` | string ou array | vazio | — | Identifique um ou mais regionais de lista, tabela ou árvore por IDs separados por espaço. Clique com o botão direito, a tecla do menu (Shift+F10) ou um toque prolongado abre o menu do objeto. O objeto é a linha da tabela, o elemento com o papel de linha/alternativa/itens da árvore/itens da lista, item da lista ou a região em si. O ponto de interrogação aberto por meio de openFor() identifica o mesmo objeto, assim, um único manipulador de abertura fornece ações para todos os desencadeadores. Em uma linha com aria-selected="true", atue em todas as linhas selecionadas e anuncie a contagem. Uma linha selecionável não selecionada é selecionada primeiro. Links, textos de entrada, textareas, textos editáveis, campos de texto, campos de entrada, caixas de busca/combo, texto selecionado e Shift+clique com o botão direito mantêm o menu do navegador. A partir da versão 1.27.3, um checkbox, rádio, interruptor, seleção, ou botão pode abrir o menu da linha. Nos celulares, usa-se uma folha no fundo. Uma área pode estar dentro de uma raiz sombria. Procure seu ID na raiz do menu, na raiz do desencadeador, em seguida no documento. Quando um ID não consegue alcançá-lo, atribua elementos ou IDs diretamente usando `menu.for = [table, ...]`. A atribuição permanece até que uma string a substitua. A partir da versão 1.27.0, eventos em sombras usam o primeiro elemento do caminho composto. |
| `aria-label` | string | vazio | — | — |
| `role` | string | `menu` | — | — |
| `items` | array de objetos | `[]` | — | — |
| `entries` | array de objetos | `[]` | — | O menu como dados (definido como uma propriedade, ou JSON no atributo). Veja item_contrato. Quando presente, substitui os itens e a fenda de conteúdo. |
| `search` | objeto | — | — | {placeholder, vazio, remoto}: um campo de pesquisa acima das linhas (definido como uma propriedade). Local por padrão; com o controle remoto: true, o menu levanta o `sf-menu-context-search` {query} e mostra as entradas que os conjuntos host. Um submenu passa com o `search`. |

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
| `openFor(args: object)` | `Promise<object>` | Abrir ao lado de um elemento: camada superior, ancorada pelo `SF.Position` com flip e shift, focar no primeiro item (ou 'último' ou 'ninguém'). O menu então possui seu ciclo de vida: Escape, Tab, uma imprensa fora e uma escolha feche- a e retorne o foco -- para onde estava, ou para o controle da âncora quando não estava em lugar algum. |
| `toggleFor(args: object)` | `Promise<object>` | Feche quando já estiver aberto para esta âncora, caso contrário openFor(). |
| `openAt(args: object)` | `Promise<object>` | Abra com o canto do menu exatamente em um ponto da tela -- o ponteiro -- sem espaço, virando e mudando nas bordas da tela. O menu então possui seu ciclo de vida como com o openFor(); o foco volta para o alvo dado, ou para onde ele estava. |
| `close(args: object)` | booleano | Feche este menu e qualquer submenu. |
| `chooseTab(args: object)` | objeto | Escolha uma aba por índice e emite o `sf-menu-context-tab`. |
| `requestClose()` | booleano | Fechar um menu de propriedade; para um menu seu host colocado, emite o `sf-menu-context-close` para que o host o feche. |
| `setValue(args: object)` | objeto | Grava o valor de uma configuração em sua própria entrada: a resposta do hospedeiro para alterar, ou um valor restaurado na carga. O valor reside na entrada e em nenhum outro lugar, então não há um segundo mapa para discordar com ele; o menu não gera nada. Recusado quando nenhuma entrada carrega aquele id. |
| `setAll(args: object)` | objeto | Escreva um mapa inteiro de configurações de uma vez -- {id: valor} -- nas entradas que carregam esses ids: um painel restaurado do armazenamento em uma chamada em vez de um valor definido por linha. O menu não levanta nada. Rejeita quando nenhum id no mapa é um identitário. |
| `show(args: object\|string)` | objeto | Vá diretamente para uma configuração: em um menu de perfuração, o painel abre os níveis até ele (seu submenu próprio, quando houver, caso contrário, o nível em que a linha se encontra) e o foco é direcionado para a linha. Recusado quando nenhuma entrada possui esse id; indisponível em um menu de desdobramento, que não possui um nível para alcançar. |
| `reset()` | objeto | Coloque de volta os valores declarados -- os valores dos itens carregados quando o host os configurar -- e reforce a redefinição. Um ouvinte que cancela a redefinição mantém os valores atuais. |
| `focus(options?: object)` | vazio | Foque o item disponível atual. Um host que torna o menu em si aguarda para renderização e possui abertura e destituição. |

### Eventos

Eventos disparam no elemento e bolha. Os nomes de eventos usam o [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para eventos de elementos base, consulte o [Interface de base](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-menu-context-select` | `{ id: string\|null, entry: object, checked: boolean\|null, group: string\|null }` | Uma entrada foi escolhida, a qualquer profundidade. Cancele-a para manter o menu aberto. |
| `sf-menu-context-change` | `{ id: string\|null, value: any, previous: any, entry: object }` | Uma pessoa pede que altere a configuração de uma linha de valores: o pedido, enviado antes de o valor ser escrito. Criado após selecionar e somente quando selecionar não foi cancelado; uma linha de comandos levanta seleciona sozinho. Cancelado, nada muda e a linha mantém o valor que tinha -- a visão nunca mostra um valor que seu hospedeiro não tomou. |
| `sf-menu-context-changed` | `{ id: string\|null, value: any, previous: any, entry: object }` | O fato da mudança: o valor está escrito na sua entrada e a linha mostra-o. Um host que só persiste no que uma pessoa ouviu e nada mais. reset levanta-o uma vez para cada linha que moveu; valor definido e tudo definidos não levantam nada, como um valor definido de fora não é reportado de volta (padrão §8). |
| `sf-menu-context-reset` | objeto vazio | A pessoa pediu os valores declarados de volta: o pedido. Cancelado, os valores atuais permanecem; Caso contrário, o menu mostra as declaradas, diz que foram alteradas uma vez para cada linha que se moveu, e espera que o hospedeiro persista, como faz o `sf-tabs-settings-reset`. |
| `sf-menu-context-open` | `{ target: object\|null, targets: array }` | Abrido através de openFor() ou openAt(), ou por um objeto de uma área nomeada por: o pedido, cancelável. Bubbles e é composto; carrega o objeto e os objetos em que o menu atua, assim que o host configura os itens para eles no seu ouvinte. |
| `sf-menu-context-opened` | objeto vazio | — |
| `sf-menu-context-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | Um menu aberto através do openFor() foi fechado. Bubbles e é composto; não possui detalhes. |
| `sf-menu-context-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | — |
| `sf-menu-context-search` | `{ query: string }` | A consulta de uma pesquisa a máquina responde (search. remote). |
| `sf-menu-context-tab` | `{ id: string, index: number }` | Uma aba do painel foi escolhida; o hospedeiro mostra as suas linhas. |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-menu-context>`, contrato `smart.menu-context` versão `1.29.1` |
| Distribuição | Release Framework `ui-87018fb0417e` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Pode mudar em versões futuras. Documentado e testado em sua própria situação, com validação do produto pendente. |
| Antes de carregar o código | Não há esqueleto. Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Menu nomeado. Forneça uma etiqueta ou `aria-label`. Suporta `↓`, `↑`, `Home`, `End`, `→`, `←`, `Enter`, `Space`, `Esc`, `Tab` e tipo de cabeça. |
| Origem | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/menu-context` |
| Regra da classe | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-menu-context` |

## Veja também

- O [Painel flutuante](/pt-br/smart/overlays/popover/) abre ao lado de um botão e lida com a rejeição e a restauração do foco.
- [Menu suspenso](/pt-br/smart/navigation/dropdown/) seleciona valores de uma lista.
- [Menus de contexto baseados em classes](/pt-br/components/navigation/context-menu/) — versão em HTML estático.
- Recipe: [Cartão de registro](/pt-br/recipes/edit/record-card/)
