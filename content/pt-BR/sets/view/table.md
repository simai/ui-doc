---
title: "Tabela"
description: "Apresente uma coleção do servidor em uma tabela com busca, filtros, seleção, ações, preferências de colunas e paginação."
---

# Tabela

:badge[sf-view]{value=1.42.0 variant=outline scheme=on-surface size=1/2} :badge[sf-view-table]{value=1.41.0 variant=outline scheme=on-surface size=1/2}

Use a visualização de dados para comparar muitos registros em uma tabela administrativa. A busca e os filtros aparecem acima da tabela. As linhas oferecem seleção e ações, e os controles de paginação ficam abaixo. O usuário pode personalizar as colunas. O aplicativo gerencia os dados, as permissões e as ações. A tabela mostra os dados recebidos e informa as solicitações do usuário.

O componente `<sf-view-table>` renderiza a tabela. O componente `<sf-view>` envolve a tabela e a conecta ao aplicativo pela porta do host. Ambos fazem parte do conjunto `view`.

**Componente do conjunto `view`.** O componente é distribuído em [SIMAI View](/pt-br/sets/view/) (`simai/ui-view`, pacote npm `@simai-studio/view`), sob a licença [Pro](/pt-br/sets/licence/). Consulte [Visualizações de dados](/pt-br/sets/view/#versão-do-conjunto) para ver as versões dos componentes.

## Exemplo

:::example {id="smart-components/table/overview" label="Coleção de projetos"}
:::

## Quando usar

### Como carregar um conjunto

Os elementos `<sf-view-table>` e `<sf-view>` não fornecem um software Framework, mas sim um conjunto `view` (licença Pro: PolyForm Small Business 1.0.0 ou PolyForm Noncommercial 1.0.0, mediante solicitação – licença comercial SIMAI). São integrados através de uma única linha no script do núcleo.

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view"></script>
```

O conjunto também inclui [`<sf-view-properties>`](/pt-br/sets/view/properties/), placa, cartões e calendário. Ver [Como carregar um conjunto](/pt-br/sets/connect/). Os projetos fixados ao pacote legado `pro` carregam suas cópias conforme descrito em [Pro](/pt-br/pro/).

### Nome e chave de configurações

`aria-label` fornece o nome acessível necessário para a região da tabela. `table-settings-key` identifica as configurações da coluna do usuário. Sem ele, o elemento `id` serve como chave. Sem `id`, o número da instância na página é usado. Defina uma chave explícita para uma tabela usada em várias páginas.

### Colunas e linhas

Fornecer dados com métodos. O `setColumns(columns)` define as colunas que a aplicação permite, o `setRows(rows)` estabelece os registros atuais, o `setTableData(patch)` atualiza várias partes de uma só vez e o `addRows(rows)` anexa a próxima página no modo Mostrar mais. Cada coluna precisa de um `key` estável e cada linha um `id` estável.

Uma coluna com `sortable: true` suporta a classificação clicando em seu cabeçalho. A tabela emite `sf-view-table-sort-change` com `{key, direction}` (`asc`, `desc`, ou `null`). A aplicação carrega os registros classificados e reflete o estado de classificação através do `setSort(key, direction)`.

### Estado dos dados

`data-state` ou `setDataState(state)` indica o estado dos dados: `loading`, `populated`, `empty`, ou `error`. O padrão é `auto`: linhas produzem uma tabela povoada e nenhuma linha produz o estado vazio. O recarregamento diminui as linhas atuais e as mantém no lugar. Em `error` o botão Retry emite `sf-view-table-refresh`. Defina texto de estado com `loading-text`, `empty-text`, `error-text` e `retry-text`, ou use os padrões de idioma da página. Enquanto o esqueleto é visível, os leitores de tela anunciam `loading-text`, que está visualmente oculto.

### Peças Shell

Características da tabela de controle de atributos booleanos: `toolbar` para a barra de ferramentas, `selectable` para seleção e ações em massa, `settings` para configurações de coluna, `actions` para ações e criar, e `row-actions` para a coluna de ações da linha sozinha, mantendo o Create. `pagin` permite a paginação embutida. `pagination-total`, `pagination-page-size`, e `page-sizes` definir registros totais, tamanho da página e tamanhos disponíveis. Eventos `sf-pagination-change`, `sf-pagination-size-change`, e `sf-pagination-load-more` de [Paginação](/pt-br/smart/navigation/pagination/). `vertical-scroll="page"` deixa a página lidar com rolagem. `context-menu-columns` (1–4) divide o menu de configurações em colunas.

Para `<sf-view>`, o atributo `chrome` lista suas próprias partes: `toolbar`, `pagination`, `select`, `settings`. Todos estão habilitados por padrão. `toolbar` é a linha de pesquisa de fallback da vista. Quando o slot `content` contém um `<sf-view-table>` personalizado com sua própria barra de ferramentas, a linha de fallback permanece escondida. Sem o `toolbar` no `chrome`, a visão coloca o `layout="table"` na tabela. Uma lista de tela estreita mantém o `layout="auto"` diretamente sobre a tabela.

A região da visualização recebe seu nome pelo atributo `aria-label` o `<sf-view>`; sem ele, o nome padrão é “Exibição de Dados”. A linha “Total” aparece após a primeira interação com a aplicação e é escondida até que a lista seja carregada, em caso de erro ou falha no acesso.

### Pesquisar e filtros

A pesquisa emite `sf-view-table-search-change` com uma string de consulta no `event.detail.search` depois de uma pausa de digitação. `setFilterFields(fields)` fornece os campos permitidos e operadores de filtro. Aplicar um filtro emite `sf-view-table-filter-change`. O seu `event.detail` contém o modelo (`templateKey`, `templateLabel`), os valores `values` e os rótulos `tags`. `getFilterPayload()` retorna este objeto a qualquer momento.

As opções `multi-select` e `single-select` podem exibir rótulos coloridos, como células de tabela. Use o `templateParams: {badge: true}` com um esquema Framework ou cor hexagonal no `option.color` e um ícone no `option.icon`.

O filtro de campo de arquivo oferece imagens, documentos, arquivos e outras categorias de arquivos. O filtro de cor mostra amostras de paleta. Ambos apresentam valores selecionados com `in`. A aplicação define o conteúdo de cada categoria. Cores sem uma paleta usam pesquisa de texto. O filtro de texto é rotulado como ”Contém...”.

Os renderizadores compartilhados exibem células de coluna e controles de filtro por tipo de propriedade. Ver [Renderizadores de campos por tipo de propriedade](/pt-br/guide/smart-components/field-renderers/).

### Ações e criação

Uma ação de linha ou ação em massa emite `sf-view-table-apply` com `{action, scope, ids, revisions}`. `scope` é `entry` para uma linha ou `selection` para linhas selecionadas. `revisions` mapeia IDs de registro para revisões. A vista usa o catálogo de tabelas para ações de linha embutidas `view` (olho), `edit` (lápis) e `delete`. Apagar usa a cor do erro, mesmo que a aplicação o omita de seu catálogo. O `setBulkActions(actions)` fornece ações em massa, desativadas até que pelo menos uma linha seja selecionada. `getSelectedRecordIds()` retorna os IDs selecionados.

Criar emite `sf-view-table-create` com `{item: null}`. `setCreateItems([{id, name}])` adiciona um menu e uma seleção chega como `{item: id}`. O `setToolbarActions(items)` adiciona ações personalizadas ao menu da barra de ferramentas. A seleção de um emite um `sf-view-table-toolbar-action` cancelável com `{action, href}`. A menos que a página chame `preventDefault()`, o componente segue o mesmo site `href`.

No `<sf-view>`, a capacidade `create-record` do adaptador permite criar. A porta não tem permissão de usuário separada para a criação. A aplicação declara `create-record` no adaptador construído para esse usuário e responde a `view.create_record` não autorizado com `refused`.

### Tabela ou lista

`layout` seleciona o layout do registro: `table` para uma tabela (padrão), `list` para uma lista compacta ou `auto` para uma tabela que muda para uma lista quando seu contêiner é mais estreito que `list-below`. Abrir um painel lateral pode estreitar o recipiente o suficiente para acionar a lista. `<sf-view>` com uma barra de ferramentas coloca `auto` em sua tabela. Uma lista incorporada sem uma barra de ferramentas permanece no modo de tabela, e um `layout` explícito no `<sf-view-table>` é preservado.

Cada registro de lista compacto é um bloco com uma caixa de seleção opcional (`selectable`), um título, vários campos rotulados e um menu de linha. A coluna com `role: 'title'` fornece o título, voltando para a primeira coluna de dados. Os campos são ordenados por `priority`, valores mais baixos primeiro. Colunas sem `priority` seguem em sua ordem original. `list-fields` define o número de campos (padrão três). Abra o registro para os detalhes restantes, como você faria a partir de uma linha de tabela.

:::example {id="smart-components/table/list" label="Lista compacta com dois campos em ordem de prioridade"}
:::

A barra de ferramentas da lista se encaixa em uma linha com botões de pesquisa e ícone para filtragem, classificação (quando existem colunas separadas) e criação. O botão de filtro mostra a contagem da condição ativa. Cada condição aparece como um rótulo removível em uma linha horizontalmente scrollable abaixo. O filtro é aberto em uma folha de tela cheia.

### Árvore

Um adaptador declarando `tree` retorna uma árvore, e `<sf-view>` exibe registros por nível. A resposta de consulta contém `tree: {mode: 'tree', parent: null}` e registros para o nível da raiz. Cada registro inclui `has_children`. A expansão de um nó aumenta o `tree.expand` com seu `id`. O adaptador devolve as crianças com `tree.parent` igual ao `id`. Níveis longos são paginados: `tree.has_next` e `tree.cursor` apenend Mostrar mais no final de um nível para solicitar sua próxima página. As árvores omitem a paginação padrão. Modo `flat` apresenta uma lista regular. O `flattened` apresenta resultados de pesquisa ou filtragem de árvores com um caminho `path` da raiz abaixo de cada título de lista compacto.

A árvore usa a coluna de título (`role: 'title'`) ou a primeira coluna de dados. As linhas são recuadas por nível e mostram um botão de expansão se tiverem filhos. O ícone usa `icon` e `icon_expanded` do registro, caindo de volta para uma pasta para ramos e um documento para folhas. A porta 1.9.0 define `icon` e `icon_expanded`.

A capacidade `tree-move` permite movimentos de nós. Selecionando `move` de um registro `actions` abre um seletor de destino. A vista pede o adaptador para pais permitidos via `node.targets`, mostra apenas os destinos (incluindo a raiz quando permitido), e envia `node.move` com o novo `parent`, a posição `index` se a reordenação é permitida, e a revisão do registro. `create` cria um registro infantil enviando `view.create_record` com `parent`. Cada ação aparece apenas para registros listados no `actions`.

`<sf-view-table>` apenas apresenta a árvore; `<sf-view>` fornece as linhas com `__tree`. O botão de um nó envia `sf-view-table-expand` com `{id, expanded}`. A linha Mostrar mais envia `sf-view-table-load-more` com `{direction, parent, cursor}`. A visualização responde às duas solicitações. As intenções emitidas pela árvore chegam no evento `sf-data-view-tree` com `{intent, payload}`. Para executar as mesmas ações por código, use os métodos `expandNode(id)`, `collapseNode(id)`, `loadMoreNodes(parent, cursor)` e `openMoveDialog(record)` da visualização.

### Larguras e ordem das colunas

**Arraste a fronteira entre os cabeçalhos. Uma alça invisível rodeia o limite, o ponteiro muda para `col-resize` e uma linha se estende através das linhas no hover e enquanto arrasta. A alça é um botão chamado ”Redimensionar coluna:...”. Use `Tab` para focá-lo e `ArrowLeft` e `ArrowRight` para redimensionar. `minWidth` e `maxWidth` definem os limites.

**Arraste um cabeçalho de coluna para reordená-lo. A coluna arrastada escurece em todas as linhas e um contorno de altura total marca o destino. As colunas fixas podem mover-se apenas dentro do grupo fixado, e outras colunas dentro do grupo não fixado. Deixar cair uma coluna não aciona a classificação de cabeçalho. Os usuários do teclado podem reordenar colunas na lista de configurações da tabela. A coluna de ações do sistema não pode ser movida ou redimensionada.

O arrastamento de cabeçalho usa `SF.Sortable.attach` (veja [Colunas da tabela](/pt-br/smart/editor/sortable/#colunas-da-tabela-com-sf-sortable-attach) ). A mesa carrega `sf-sortable` no primeiro arrasto. Cada mudança de largura ou ordem emite `sf-view-table-save` com `kind: 'columns'`, conforme descrito abaixo.

### Arraste linhas e arquivos

- O `drag-rows` permite que os usuários arrastem um registro para fora da tabela ou todos os registros selecionados se a linha arrastada estiver selecionada. Iniciar um arrasto emite `sf-view-table-rows-drag` com `{ids, source}`. O A[árvore](/pt-br/smart/navigation/tree/) com `accept-records` pode aceitar os registros, por exemplo, para movê-los para pastas.
- `row-reorder` — permite arrastar linhas para mudar sua ordem na lista. Durante o arraste, um indicador mostra onde a linha será inserida. Ao soltá-la, o componente emite `sf-view-table-move` com `{ids, before, order}`: os identificadores movidos, a linha antes da qual foram inseridos (`null` indica o fim) e a nova ordem completa. Se a ordem continuar igual, não há evento. A aplicação salva a ordem. Em `<sf-view>`, ela usa a porta da aplicação ([Reordenar linhas e editar células](#reordenar-linhas-e-editar-células)).
- `accept-files` no `<sf-view>` permite soltar arquivos do computador do usuário. Uma zona de queda aparece durante o arrasto e a queda emite `sf-data-view-files-drop` com `{files}`. A aplicação carrega os arquivos.

### Células da caixa de seleção

Com `inline-edit`, uma célula booleana em uma coluna com `type: 'boolean'` torna-se uma caixa de seleção quando seu registro lista o campo dessa coluna em `editable`. A aplicação controla a editabilidade por registro:

```js
table.setColumns([
  {key: 'title', label: 'Nome'},
  {key: 'published', label: 'Publicado', type: 'boolean'}
]);
table.setRows([
  {id: 7, title: 'Relatório do trimestre', published: true, editable: ['published'], revision: 'r12'},
  {id: 8, title: 'Esboço', published: false, editable: []}
]);
```

Clicar na caixa de seleção envia `sf-view-table-cell-set` com `{id, key, value, revision}` e a desativa até a aplicação responder. A tabela não salva o valor: a resposta da aplicação determina o conteúdo da linha. Em `<sf-view>`, a alteração da célula passa pela porta da aplicação ([Reordenar linhas e editar células](#reordenar-linhas-e-editar-células)).

Os botões de ação da linha aparecem na linha pairada, focada ou atual (`row-actions-visible="hover"`). Defina `always` para mostrá-los em todas as linhas.

### Estados vazios

Quando uma resposta não contém linhas, a tabela exibe um [Estado de vazio.](/pt-br/smart/feedback/empty-state/) em seu próprio tamanho. Ele distingue o acesso negado (`refused`), erros com Retry, sem correspondências com um botão para limpar a pesquisa ativa, filtros ou ambos, e sem registros com Create quando permitido. Mostra um esqueleto enquanto carrega. `empty-text` e `error-text` sobrepõem-se aos títulos sem registros e erros. O slot `empty` substitui todo o bloco por qualquer motivo, incluindo erros, então texto embutido e Retry são omitidos.

Em sua primeira renderização, a tabela remove o elemento entalhado do documento. Uma pesquisa subsequente `id` retorna `null`, inclusive após `customElements.whenDefined('sf-view')`. Capture a referência do elemento no nível superior do script no final do `body`, antes que o código do pacote seja carregado. Atualize no `sf-data-view-state`. A tabela escreve o motivo para `emptyContext` antes que a visualização de dados emita o evento.

| `detail.state` | Conteúdo de `table.emptyContext` |
|:---|:---|
| `empty` | `{kind, reset}`: `kind` — `no-access`, `nothing-found` ou `no-data`; `reset` – `nothing-found` – `search`, `filters` ou `both` |
| `error` | `{caused}`: `true` quando a pesquisa ou o filtro do usuário causou o erro |

A mesa lida `id` acções `retry`, `create`, e `reset-query` ele retitiza a consulta, solicita a criação (verificado contra `create-record` como Criar na barra de ferramentas), ou limpa os critérios especificados por `reset`. O código da página não precisa enviar um segundo pedido.

```html
<sf-view id="solutions" preferences-key="cms.solutions" aria-label="Soluções">
  <sf-view-table slot="content" aria-label="Soluções">
    <sf-empty-state slot="empty" id="solutions-empty" heading-level="2"></sf-empty-state>
  </sf-view-table>
</sf-view>
<script>
  const view = document.getElementById('solutions');
  const empty = document.getElementById('solutions-empty'); // Imediatamente, antes da chegada do código.
  const words = {
    'no-data': ['Atualmente, não há solução.', [{id: 'create', text: 'Criar'}]],
    'nothing-found': ['Nenhuma solução foi encontrada.', [{id: 'reset-query', text: 'Limpar a pesquisa', appearance: 'outline'}]],
    'no-access': ['Não há acesso às soluções.', []],
    error: ['Não foi possível carregar as soluções.', [{id: 'retry', text: 'Tentar novamente', appearance: 'outline'}]],
  };
  view.addEventListener('sf-data-view-state', ({detail}) => {
    if (detail.state !== 'empty' && detail.state !== 'error') return;
    const context = view.querySelector('sf-view-table').emptyContext ?? {};
    const kind = detail.state === 'error' ? 'error' : context.kind;
    const [heading, actions] = words[kind] ?? words['no-data'];
    empty.setAttribute('kind', kind);
    empty.setAttribute('title', heading);
    empty.setAttribute('live', context.caused ? 'alert' : 'auto');
    empty.actions = actions;
  });
</script>
```

Uma tabela independente sem `<sf-view>` mostra apenas os estados sem registros e erros. Ver [Estado vazio](/pt-br/guide/smart-components/data/#estado-vazio).

### Rolando em uma página de lista

O atributo `vertical-scroll` de `<sf-view-table>` define a rolagem vertical. Com `self`, a tabela rola dentro do próprio quadro. Com `page`, a página rola. Por padrão, a visualização de dados usa `page` para a tabela, salvo quando a aplicação escolhe outro valor. A tabela acompanha a altura das linhas e a página da lista tem uma única rolagem vertical. A rolagem horizontal continua dentro da tabela, com uma guia fixa na borda inferior da janela. A barra de ferramentas fica na parte superior e o cabeçalho da tabela fica logo abaixo. Na aba Visualização das configurações da tabela, a opção Fixar filtro e cabeçalho controla esse comportamento e vem ativada.

### Preferências de visualização

Defina `preferences-key` no `<sf-view>`, geralmente para o nome da coleção, para armazenar o layout da tabela, classificação e tamanho da página como um [Visual pessoal](/pt-br/guide/smart-components/view-preferences/) sob `sf-table/<preferences-key>`. Estas preferências aplicam-se antes da primeira consulta, por isso envia a classificação e o tamanho da página do usuário e a primeira pintura que contém colunas de dados já usa seu layout. O esqueleto inicial não tem colunas de dados. Sem uma chave, as preferências não são salvas. O quadro declara cinco campos de valor, `columnSettings`, `widths`, `view`, `sort` e `pageSize`, no seu manifesto (`persistence.view_preference`). O servidor pode incorporar todos os cinco para a primeira pintura. Veja a referência `<sf-view-table>` abaixo e [Visual personalizado → Campos de valores](/pt-br/guide/smart-components/view-preferences/#campos-de-valores).

### Configurações de presets e colunas

Largura da coluna, ordem, visibilidade e fixação são configurações de visualização. As alterações emitem `sf-view-table-save` com `kind: 'columns'`, `reason`, `tableSettingsKey` e o `columnSettings` completo. Uma tabela autônoma envia estes para a aplicação, que os restaura na carga seguinte através de `setTableSettings(settings)`. Em `<sf-view>`, as mudanças sempre escrevem para a camada pessoal do usuário através de `settings.save_personal` com `base_revision` definido para a revisão da camada `data.column_settings.layers.personal`. Se a aplicação não tiver fornecido essa camada, a visão usa a revisão do `data.column_settings.target`. Sem nenhum dos dois responde `unavailable` localmente. Inclua uma camada pessoal com uma revisão ou um `target` na resposta à consulta.

A resposta `conflict` apresenta, juntamente com `answer`, a revisão atual da camada `current_revision` e das colunas da camada, conforme o momento – `columns`. A representação exibe `message`, notificando e atualizando a revisão utilizada para a escrita: pega as configurações das colunas de `data.column_settings`, se a aplicação as enviou, caso contrário, `current_revision` e `columns`, e, sem elas, relê a lista – a resposta traz a camada com a revisão atual. Portanto, a próxima entrada de colunas deste dispositivo já é contra a nova revisão.

Use `saveColumnSettings(columnSettings, {shared, base_revision})` para salvar o layout do código. `shared: true` escreve para a camada compartilhada via `settings.save_shared` (requer `shared-column-settings`). Caso contrário, ele escreve para a camada pessoal. Somente o código da página pode salvar a camada compartilhada com esta chamada porque a tabela não oferece nenhum seletor de camada. `base_revision` substitui a revisão de outra forma lida da camada. Como Redefinir nas configurações da tabela, o `resetColumnSettings()` escreve um layout vazio do `{}` contra a revisão da camada pessoal. A aplicação determina os padrões. Veja [Visual personalizado → Layout de tabela](/pt-br/guide/smart-components/view-preferences/#preferências-de-layout-da-tabela-e-camada-de-portas) para persistência. `setTemplates(templates)` fornece visualizações salvas. As alterações na guia Presets emitem `sf-view-table-template-save`, `sf-view-table-template-select` (`{key}`) e `sf-view-table-template-delete` (`{key}`, uma vez por predefinição). O `sf-view-table-template-save` carrega uma única predefinição do formulário ou de uma matriz quando o Apply altera a ordem de várias predefinições, o estado fixado ou a seleção padrão. O `<sf-view>` salva cada predefinição com o `key` em uma intenção separada do `view.save`.

Para salvar uma visualização compartilhada, o código da página envia ao elemento `<sf-view>` o evento `sf-data-view-saved-view-intent` com `{key, label, revision, roles}` (`revision` e `roles` são opcionais). A visualização envia `view.save_shared` à aplicação com a consulta, as colunas e as configurações atuais. Esse recurso exige `shared-saved-views` e uma porta de versão 1.1.0 ou posterior. Na porta 1.0.0, a própria visualização responde com `unavailable`. O método `saveView({key, label, level: 'shared'})` executa a mesma operação.

```js
view.dispatchEvent(new CustomEvent('sf-data-view-saved-view-intent', {
  detail: {key: 'overdue', label: 'Vencidos'},
}));
```

### Porta da aplicação

`<sf-view-table>` recebe dados por métodos e comunica intenções por eventos. Ele não possui o método `setHostPort()`. O adaptador da aplicação é conectado a `<sf-view>`: `setHostPort(host)` recebe um objeto com os campos `version` e `capabilities` e o método `raise(intent, payload, {signal})`, que retorna `{answer: 'applied' | 'conflict' | 'refused' | 'unavailable', …}`. `<sf-view>` usa a versão 1.16.0 da porta `simai.dataview-port` e aceita adaptadores das versões 1.0.0 a 1.16.0. O manifesto `<sf-view-table>` registra a versão 1.0.0 da porta. Quando nenhum adaptador é fornecido, `<sf-view>` solicita um uma única vez pelo evento `sf-host-port-request`.

A aplicação declara os recursos em `capabilities`. A visualização oferece apenas os recursos declarados. Criar registros (`create-record`) e personalizar as colunas (`personal-column-settings`) também são recursos. Na porta 1.10.0, se a aplicação não os declarar, a visualização oculta o botão de criação e o botão de configurações das colunas. Em versões anteriores da porta, ambos ficam disponíveis sem declaração. A edição de valores booleanos em células (`inline-edit`) e a reordenação de linhas (`row-reorder`) exigem a porta 1.11.0 e uma declaração explícita. A porta 1.12.0 mantém os mesmos recursos e intenções. Ela detalha `sequence`, as informações de conflito e os motivos conhecidos. O campo `column_settings` só é obrigatório quando a aplicação declara `personal-column-settings` ou `shared-column-settings`. Caso contrário, a aplicação pode omitir `column_settings` e a visualização apresenta as colunas como recebidas. A porta 1.16.0 acrescenta os níveis das visualizações salvas e as preferências individuais. Cada visualização indica seu nível: `system` para o produto, `shared` para todos ou `personal` para uso individual. O menu agrupa as visualizações por nível. A porta não grava alterações na visualização do sistema. Ao modificá-la, a pessoa cria uma visualização pessoal. Quando a aplicação declara `personal-preferences`, a primeira resposta a `query.change` contém `data.preferences`: linhas por página, se a área da visualização está aberta, a última visualização aberta e a revisão. `preferences.save` envia apenas as alterações. Sem esse recurso, as preferências do visitante ficam no navegador. Todos esses acréscimos são opcionais. Na própria tabela, os atributos `creatable`, `settings-menu` e `filter-templates` ativam ou desativam os mesmos recursos.

O adaptador retorna um envelope com dados em `data`. A porta descreve o envelope (`answer`) e os dados de resposta de cada intenção (`answer_data`). O adaptador encaminha a intenção para o servidor e retorna seu envelope inalterado. O servidor escolhe `applied`, `conflict` ou `refused`. O adaptador converte erros HTTP em `unavailable`. Para intenções não suportadas, o servidor devolve `unavailable` com a razão `capability-not-provided`.

```js
const host = {
  version: '1.12.0',
  capabilities: ['row-actions', 'create-record'],
  async raise(intent, payload, {signal}) {
    const response = await fetch('/api/projects/port', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({intent, payload}),
      signal,
    });
    if (!response.ok) {
      return {answer: 'unavailable', reason: `http-${response.status}`, sequence: payload.sequence};
    }
    return response.json();   // {answer, reason?, message?, sequence?, data?}
  },
};
document.querySelector('sf-view').setHostPort(host);
```

A aplicação lida com transporte, sessões e proteção contra falsificação de solicitações entre sites (CSRF). A porta define a intenção, seu `payload` e o envelope de resposta.

- `answer` — `applied`, `conflict`, `refused` ou `unavailable`. `message` é um texto virado para o usuário. Quando um pedido de lista é recusado ( `refused` ) ou indisponível ( `unavailable` ) e a resposta `query.change` inclui `message` não vazio, a tabela usa esse texto simples como o título para acesso negado ou erro e anuncia-o através da região de status. `unavailable` com `message` suprime a notificação de erro quando o estado já explica o motivo, por exemplo ”Preparar a lista...”. Sem `message`, a vista usa sua própria mensagem (”Dados temporariamente indisponíveis”) e uma notificação.

Uma recusa ( `refused` ) significa acesso negado apenas quando o `reason` está ausente ou é `forbidden`, `access_denied`, `scope_denied`, ou uma razão de acolhimento que termina em `_access_denied` ou `_scope_denied`. Isso remove linhas, barra de ferramentas, seleção e Criar. Outras razões indicam um problema de consulta, por exemplo, `query_invalid` para uma pesquisa excessivamente longa ou filtro inválido. A lista exibe o `message` da aplicação ou ”Pedido falhou”, mantendo a barra de ferramentas, pesquisa e filtros disponíveis para correção. Não há notificação de sobreposição.
- `reason` é uma razão de recusa ou indisponibilidade legível por máquina. A aplicação pode adicionar suas próprias cordas. Sem um host `message`, a vista usa mensagens localizadas para as razões da porta abaixo. O `message` da aplicação tem precedência.

  | `reason` | Texto da visualização |
  |:---|:---|
  | `capability-not-provided` | O host não oferece suporte a esta ação. |
  | `confirm_required` | É necessário confirmar esta ação primeiro. |
  | `not-confirmed` | A ação foi cancelada. |
  | `port-not-connected` | A fonte de dados não está conectada. |
  | `no-base-revision` | As configurações ainda não podem ser salvas: a visualização não tem a versão atual delas. Atualize a visualização. |
  | `record_invalid` | O registro não foi encontrado. |
  | `forbidden` | Permissão insuficiente para esta ação. |
| `reason` | Texto da operação | |:---|:---| | `capability-not-provided` | A aplicação não suporta esta ação. | | `confirm_required` | É necessário confirmar esta ação primeiro. | | `not-confirmed` | A ação foi cancelada. | | `port-not-connected` | A fonte de dados não está conectada. | | `no-base-revision` | As configurações ainda não podem ser salvas: a representação não possui a sua versão atual. Atualize a representação. | | `record_invalid` | O registro não foi encontrado. | | `forbidden` | Permissão insuficiente para esta ação. | | `stale-revision` | Os dados foram alterados. Atualize a representação e repita a ação.

Por outras razões, a visão usa uma mensagem genérica baseada no tipo de resposta, como ”Ação recusada” para `refused`.
- `sequence` em uma resposta `query.change` ou `query.count` ecoa o número do pedido. A vista descarta respostas a pedidos desatualizados. O caso de conformidade `query-answer-names-its-sequence` verifica isso.
- O conflito ocorre próximo de `answer`, e não em `data`, `current_revision` – que exigia a revisão. O conflito na configuração dos alto-falantes ocorre também próximo de `columns` – os alto-falantes de camada, com o estado em que se encontram, e o conflito da ação em lote – `conflicts`, referente à gravação `{id, current_revision}` para cada entrada desatualizada. Sem `current_revision`, a leitura repete a lista.
- `data` — dados do portal: `columns`, `records`, `total`, `has_next`, `echo`, `column_settings` (obrigatórios apenas em hosts com configurações de coluna personalizadas ou compartilhadas) e outros descritos em sua documentação. Responder ao pedido (`query.change`) sem (`data`) apresentar considera um erro. Em todas as respostas ao pedido, é necessário (`records`) e (`echo`). (`columns`) São necessários no primeiro: o sistema desenha as colunas com base nelas e as mantém até que a próxima resposta apresente novas. (`total`) É necessário se a aplicação não tiver anunciado (`count-on-request`); um host com essa funcionalidade pode não exibir as entradas e, em vez delas, enviar (`has_next`) em vez de (`total`). Responder a uma alteração na entrada pode retornar (`data.records`) apenas as entradas modificadas ou não retornar (`data`) nada – nesse caso, o sistema solicitará novamente a lista.
- Uma recusa com razão `confirm_required` inclui `data.confirm` com `digest` e `summary`. A vista solicita confirmação e repete a intenção com a confirmação anexada.

A primeira consulta do `query.change` é executada assim que o `setHostPort()` recebe o adaptador, com o `reason: 'host-connected'`. O `payload` é `{sequence, query, reason}`, e o `query` da vista contém sempre cinco campos. Os casos de conformidade enviam apenas os campos que exercem (por exemplo, `page` e `per_page`), de modo que a aplicação fornece padrões para valores em falta.

| Campo `query` | Conteúdo |
|:---|:---|
| `search` | string de pesquisa, vazia por padrão |
| `filters` | objeto, padrão `{}` |
| `sort` | Array de `[{key, direction}]`ou um array vazio quando não classificado |
| `page` | Número da página, começando em 1 |
| `per_page` | Tamanho da página, default 25 |

A paginação oferece tamanhos de seu próprio `page-sizes`, inadimplente para 10, 20, 30 e 40. A vista adiciona o tamanho ativo, então 25 também está disponível. Para fornecer outros tamanhos, coloque paginação personalizada no slot: `<sf-pagination slot="pagination" page-sizes="25,50,100">`. A configuração do `page-sizes` no `<sf-view-table>` dentro da vista não tem efeito.

Pesquisa, filtragem e classificação redefinir `page` para 1. `reason` identifica o gatilho de consulta: `search`, `filter`, `sort`, `page-change`, `page-size-change`, `show-more`, `retry` ou `after-write` (recarregar após uma mutação).

Ações de linha mapeiam as intenções da seguinte forma.

| Selecção do usuário | Intenção |
|:---|:---|
| `view` para um recorde | `record.open` |
| Mais uma ação para um recorde | `record.mutate` com a revisão recorde no `revisions`, chaveado pelo ID do registro como uma string: `{"1": "r1"}` |
| Ação da barra de seleção ou em vários registros juntos | `bulk.apply_selected` |
| Criar botão | `view.create_record` |
| Caixa de seleção (capacidade `inline-edit` ) | `record.set` |
| Arrastando linhas dentro de uma lista plana (capacidade `row-reorder`) | `record.reorder` |

Se a ação de linha `sf-view-table-apply` não estiver na lista `actions` do registro, a visualização retorna `action-not-allowed` sem consultar a aplicação. As ações em lote (`sf-pagination-apply` no painel de seleção) sempre passam por `bulk.apply_selected`, mesmo com apenas um registro selecionado. Podem ter um identificador próprio, como `bulk_delete`, ausente de `actions` nos registros. A aplicação verifica a permissão. A visualização confere se cada registro selecionado está na resposta atual, inclui sua revisão e rejeita localmente os registros ausentes. Apenas as ações `view`, `edit` e `delete` têm rótulos predefinidos. A aplicação envia o rótulo e o ícone das ações personalizadas no catálogo `data.row_actions: [{id, label, icon}]` da resposta. Quando falta uma entrada, a interface exibe Ação e registra no console um aviso com o identificador. A aplicação controla a navegação após `record.open` e `view.create_record`.

Os campos do filtro não estão sendo transmitidos. A tabela exibindo a opção ”Filtro” só é mostrada quando há algo para filtrar: a página enviou os campos do filtro, existem modelos salvos ou o filtro já foi aplicado. A página define os campos: ela insere seus próprios `<sf-view-table>` no slot `content` da representação e chama `setFilterFields(fields)` (veja [Pesquisar e filtros](#pesquisar-e-filtros)); a representação com o filtro aplicado envia para a aplicação em `query.filters`.

Chamar `setHostPort()` substitui novamente o adaptador e recarrega a lista. Se o `raise` lança ou o `signal` aborta o pedido, a vista mostra um erro. Ele descarta respostas obsoletas. A resposta `refused` ao acesso de sinais `query.change` negado: linhas anteriores, paginação, a barra de ferramentas (busca, filtro, Criar) e seleção de linha desaparecem. O texto `message` é entregue como uma notificação fora do bloco de acesso negado. O próximo `applied` restaura a barra de ferramentas e a seleção conforme configurado. Com `unavailable`, a vista exibe seu próprio erro e ignora `message`. Uma resposta de consulta identifica o seu `sequence` mesmo para `refused` ou `unavailable`. Sem ele, a visão trata-lo como uma resposta ao pedido atual.

A porta de cartão de registro ( `<sf-view-properties>` ) retorna o registro diretamente na resposta sem `data`.

A porta define a integração independentemente do componente.

| secção da porta | Conteúdo |
|:---|:---|
| Dados pessoais | Colunas, registros com revisões, ações permitidas e campos editáveis em linha (`editable`), contagem total, eco de consulta e configurações de colunas em camadas |
| Echo de consulta | O que o usuário selecionou, o que a aplicação aplicou ou rejeitou, pesquisa, classificação, janela e valores perdidos ao mudar de vista |
| Intenções | Consulta, ações de registro, edições in-line, reordenação de registros, ações em massa em registros selecionados ou filtrados, configurações pessoais e compartilhadas, presets e criação |
| Capacidades | A aplicação declara suporte para visualizações salvas, configurações de coluna compartilhadas, ações em massa filtradas, ações de registro, criação, configurações pessoais de coluna, edições em linha e reordenação de linhas. |
| Configurações | Camadas `package`, `shared` e `personal`. Os textos usam a revisão da camada. Repor um layout vazio `{}` contra essa revisão. |
| Vocabulário de coluna | Visibilidade, ordem, largura, largura mínima, prioridade quando o espaço é limitado e fixação |

Os direitos vêm acompanhados dos dados: cada entrada carrega uma lista de ações que a aplicação permite especificamente para ela, e a interface exibe apenas essas. A versão atual é [Port 1.12.0](/ai/ports/simai.dataview-port/1.12.0/port.json) e sua [conjunto de verificações](/ai/ports/simai.dataview-port/1.12.0/kit/manifest.json); versões anteriores estão disponíveis. A aplicação declara suporte à versão de portal após a conclusão de todas as verificações do conjunto. Regras de integração – em [Padrão de porta da aplicação](/pt-br/guide/standards/map/#porta-do-aplicativo-simai-composite-host-port).

### Consultas e eventos para o código da página

`changeQuery(patch, reason)` merge `patch` na consulta atual e recarrega a lista. `patch` contém a `query` campos `search`, `filters`, `sort`, `page`, e `per_page`. `reason` é enviado à aplicação em `payload.reason` e os padrões para `query-change`. Apenas `page-change`, `page-size-change`, e `show-more` preservar `page`. Outras razões o repõem para 1. `search` e `filter` consultas iniciadas pelo usuário marcam as consultas iniciadas pelo usuário para que os erros sejam anunciados imediatamente. A entrada de pesquisa da barra de ferramentas reflete a consulta, independentemente de onde ela se originou. Por exemplo, após `changeQuery({search: 'contrato'})` mostra o texto de pesquisa especificado. `refresh(reason)` repetir a consulta atual.

| Evento | `detail` |
|:---|:---|
| `sf-data-view-state` | `{state, message, instance_id}`: `state` é `loading`, `populated`, `empty`, ou `error`. O `message` contém o texto de carregamento, erro ou notificação de host para leitores de tela. |
| `sf-data-view-answer` | Resposta da aplicação a qualquer intenção: `{intent, answer, reason, message, data, sequence, effects, instance_id}`. Os campos omitidos da resposta estão ausentes. |
| `sf-view-table-column-settings-reset` | `{target: 'personal', tableSettingsKey}`. A vista responde com `resetColumnSettings()`. |

### Exemplo: Conectar uma aplicação

O exemplo conecta o `<sf-view>` a uma aplicação através da porta de acolhimento. Aqui a aplicação é algumas linhas de JavaScript com uma série de registros e uma resposta atrasada. Em um projeto, o `raise()` envia as mesmas intenções para o servidor e retorna seu envelope de resposta. O interruptor acima da tabela seleciona uma resposta bem-sucedida, acesso negado ou um erro do servidor. Acesso negado esconde linhas, paginação e a barra de ferramentas, mostra o bloco Access negado, e entrega `message` como uma notificação. Um erro de servidor exibe Retry.

:::example {id="smart-components/table/application" label="Visualização de dados conectada à aplicação"}
:::

O exemplo do adaptador funciona da seguinte forma:

- Declara a versão portuária `1.12.0` e as capacidades `row-actions` e `personal-column-settings`. A visão esconde características não declaradas e não envia suas intenções.
- Para uma intenção não suportada, ele retorna `unavailable` com a razão `capability-not-provided`. As respostas de consulta, incluindo recusas e erros, ecoam o `sequence` do pedido.
- Para `query.change` ele retorna `applied` com `data`: colunas, páginas de registros, `total`, consulta eco, `row_actions` catálogo de ação e configurações de coluna com a camada pessoal.
- Ele coloca valores recordes diretamente sob as teclas da coluna: `{id, revision, actions, name, owner, status, updated_at}`.
- Para `record.mutate` retorna apenas registros alterados, então a visão redesenha apenas essas linhas.
- Para `settings.save_personal` verifica `base_revision` contra a revisão de camada pessoal e retorna `conflict` na incompatibilidade.
- Renderiza as datas das células usando `formatFieldValue(field, value)` no mesmo objeto (veja [Renderizadores de campos por tipo de propriedade](/pt-br/guide/smart-components/field-renderers/)). Sem ele, a célula retém o valor bruto de `2026-10-01T09:00:00Z`.

Gravar e consultar campos de eco:

| Campo | Conteúdo |
|:---|:---|
| `id`, `revision` | ID de registro e revisão. A revisão está incluída no `revisions` para `record.mutate`. |
| `actions` | Ações permitidas neste registro particular |
| `<chave de coluna>` | Valor da célula, com o tipo especificado pelo `property_type` da coluna |
| `echo.search`, `echo.sort`, `echo.page`, `echo.per_page` | Partes da consulta a aplicação aplicada |
| `echo.filters_chosen`, `echo.filters`, `echo.filters_rejected` | Filtro selecionado, filtro aplicado e campos rejeitados |

### Reordenar linhas e editar células

A porta 1.11.0 adiciona ambas as capacidades como características opcionais. Os anfitriões que declaram 1.10.0 continuam a trabalhar e não são oferecidos. Em 1.11.0, habilite-os em `capabilities`.

** Edição em linha ( `inline-edit` ).** Um registro pode listar as teclas de campo que o usuário pode editar em linha no `editable`. Sem uma lista, nenhum campo é editável. A vista coloca `inline-edit` na tabela e transforma cada campo booleano em `editable` em uma caixa de seleção. Selecionando um levanta `record.set`:

| Campo | Conteúdo |
|:---|:---|
| `record_id` | ID de registro, uma string ou inteiro |
| `key` | Chave de campo |
| `value` | Novo valor, seja `true` ou `false` |
| `revision` | Última revisão de registro observada |
| `confirm` | Confirmação de digest, se solicitado pela aplicação |

A aplicação relê o valor armazenado e compara as revisões. Uma resposta `applied` pode incluir o registro atual no `data.records`, e a visão redesenha apenas essa linha. Caso contrário, recarrega a lista. Se uma escrita afeta outros registros, por exemplo, fazendo um campo necessário, a aplicação pode inicialmente recusá-lo com razão `confirm_required` e `data.confirm`. A vista pede confirmação e repete a intenção com `confirm`. Qualquer resposta que não seja `applied` (`conflict`, `refused`, `unavailable`) deixa o valor armazenado na célula.

**Reordenação de row (`row-reorder`).** Isto aplica-se apenas a listas planas. Os movimentos da árvore usam `node.move`. A vista coloca `row-reorder` na tabela, mostra a nova ordem imediatamente, e levanta `record.reorder`:

| Campo | Conteúdo |
|:---|:---|
| `record_ids` | IDs de registro movidos em ordem de arrastar, pelo menos um, sem duplicatas |
| `before` | Registro para inserir antes, ou `null` para o fim |
| `revision` | Revisão do primeiro registro movido |
| `confirm` | Confirmação de digest, se solicitado pela aplicação |

Uma resposta `applied` pode incluir registros movidos no `data.records`. Caso contrário, a vista recarrega a lista. Qualquer outra resposta, como `conflict` com a revisão atual, restaura a ordem anterior.

O kit de conformidade da porta 1.12.0 tem 44 casos. Três edições de capa em linha retornam um registro, edições confirmadas e reordenamento contra uma revisão obsoleta. O `query-answer-names-its-sequence` verifica se uma resposta de consulta identifica o seu `sequence`.

### Validação do servidor

Revalidar IDs de registro, ações, classificação, filtros e limites no servidor, mesmo quando o componente os forneceu.

```js
const table = document.querySelector('sf-view-table');
table.setDataState('loading');
const page = await api.listProjects({sort: table.getSort()});
table.setTableData({columns: page.columns, rows: page.rows});
table.setDataState('auto');

table.addEventListener('sf-view-table-apply', async (event) => {
  const {action, ids, revisions} = event.detail;
  await api.runAction(action, ids, revisions);
});
```

## Acessibilidade

- A tabela é uma região nomeada (`role="region"`). Defina `aria-label` para identificar a coleção. `<sf-view>` requer seu próprio nome.
- Cada ação e menu só de ícones tem um nome acessível. `Escape` fecha menus, filtros e diálogos de configurações e restaura o foco no gatilho.
- Use `ArrowLeft` e `ArrowRight` no botão de redimensionamento da coluna para alterar sua largura. O foco fica no botão.
- A árvore é uma tabela com papel `treegrid`. As filas expõem seu nível, posição entre irmãos e estado expandido. Em uma linha, `ArrowRight` expande um nó colapsado e `ArrowLeft` colapsa um nó expandido. A alternância é chamada Expand ou Collapse.
- A lista compacta usa o nome da tabela. Os botões de ícone da barra de ferramentas têm nomes acessíveis, e o filtro também anuncia o número de condições ativas.
- A atualização de dados preserva o foco. O carregamento é anunciado como um status e um erro como uma mensagem urgente.
- Para telas estreitas, ajuste a visibilidade e a prioridade das colunas, preservando o texto legível e os tamanhos de destino utilizáveis.

## Referência da API

Esta referência vem dos manifestos componentes no pacote `view`, lançamento `view-b3726e054f88`, construído com base na versão Framework `ui-87018fb0417e`. Ele é atualizado com o lançamento. Para corrigir uma descrição, atualize o manifesto.

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `search-placeholder` corresponde a `searchPlaceholder`. A propriedade do atributo `template` se chama `templateName`.

### `<sf-view>`

| | |
|:---|:---|
| Tag | `<sf-view>` |
| Finalidade | Visualização de dados gerenciada por elementos com uma barra de ferramentas, área de conteúdo e paginação em torno de uma porta de dados dedicada. |
| Contrato | `smart.view`, versão `1.42.0` |
| Distribuição | Pacote `view` ( `SF_BOOT_CONFIG.packages.view` ) |
| [Ciclo de vida](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | experimental: A API pode mudar entre as versões. |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | `host-required` |
| Preparação antes da chegada do código. | O servidor está exibindo `data-sf-skeleton="rows"`; enquanto aguarda os dados, ele está desenhando seu esqueleto ([Espaço reservado antes do carregamento do código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código)). |

#### Atributos

- `template` — `string`. Padrão: `default`. Renderização de nome de modelo. `default` está construído em.
- `root-class` — `string`, por padrão, vazio. As classes CSS para o elemento desenhado.
- `root-style` — `string`, por padrão, está vazio. Os estilos para o elemento desenhado, como `max-width: 20rem`.
- `chrome` — `string`. Padrão: `toolbar pagination select settings`. Lista separada pelo espaço de peças da exposição. `toolbar` e `pagination` pertencem ao elemento. `select` e `settings` a caixa de seleção da tabela e as colunas de configurações: uma liga a barra de ação em massa e a outra abre as configurações da coluna. Uma lista incorporada não tem nem por padrão. Vazio esconde essas peças, úteis dentro de um host com um cabeçalho. Nomear peças explicitamente permite uma seleção de solicitação de lista incorporada sozinha. `status` está sempre disponível para que as falhas de carga não possam ser confundidas com uma lista vazia. Desde `sf-view` 1.32.0, as partes individuais da linha incluem `search`, `filter` (marca e campos de livro), e `look` (Aparência e, para tabelas, colunas) dentro `toolbar`, e `page-size` ( “10 por página ▾” ) dentro `pagination`. Omitindo todos estes mantém o layout original. Uma vez que qualquer um é nomeado, apenas aqueles nomeados aparecem: `chrome="toolbar search pagination"` tamanho do rodapé é selecionador. Use a mesma lista no documento de visualização como `head.chrome` (Partes apenas), ou via `view.chrome = [...]` e `view.setChrome([...])`. O filtro também se esconde quando a aplicação define nenhum campo de filtro.
- `head` — `string`. Vazio por padrão. Valores: vazio, `list`. Tipo de cabeçalho da lista. Vazio mantém a barra de ferramentas original da tabela. `list` fornece um cabeçalho de lista: uma linha de título com nome da lista, menu de visualizações, modo de exibição via `sf-segmented`, Colunas para tabelas, Aparência e um menu de lista “ ⋯ ” quando permitido por `describe().permissions`. A próxima linha contém um marcador de filtro, campos de filtro, Clear, um campo de pesquisa até 20rem e Criar com um menu. Nos modos de exibição de telefones, use um menu de ícones. A segunda linha mostra Filtro, pesquisa e “+.” Os campos de filtro rolam horizontalmente e os diálogos abrem como folhas inferiores. Disponível quando `chrome` inclui `toolbar`. A tabela omite então sua barra de ferramentas e equipamento de cabeçalho enquanto mantém o menu da linha.
- `heading` — `string`. Vazio por padrão. Nome da lista na linha de título do cabeçalho da lista (`head="list"`). Padrão para a visão `aria-label`.
- `row-cap` — `integer`. Padrão: `0`Valores: 0 ou superior. Linhas máximas exibidas em uma lista incorporada. Se as linhas estiverem ocultas, Mostrar tudo aparece abaixo. Zero é ilimitado, como em uma página de lista. Isso tampa as linhas de uma página já carregada independentemente da paginação da aplicação via `page-size`.
- `expected-columns` — `integer`. Padrão: `4`. Valores: 1 ou superior. Número de colunas de esqueleto antes da primeira resposta da aplicação. Isso descreve apenas a forma de carregamento. As colunas reais vêm na resposta. A página ou o servidor pode fornecer a contagem esperada para evitar uma mudança de layout.
- `list-shape` — `string`. Vazio por padrão. Dica de aplicação para forma de registro de lista compacta em telefones. Dê contagens de linha por parte, começando com o título, separado por espaços ou vírgulas. Por exemplo, “1 1 2 1” reserva uma linha de título e três áreas de campo, uma abrangendo duas linhas. Sem uma dica, o esqueleto usa uma linha cada para título e `list-fields` campos. Valores curtos compartilham linhas em grupos de dois ou três. Para um título e três campos curtos em duas linhas, “1 1 1” produz 85 px a 390 px de largura em vez de 109 px sem a dica. Suporta até 12 partes com 1–8 linhas cada. `resource` uma linha de lista de recursos com um título e subtítulo. Outros valores usam o padrão. Leia da vista ou sua `sf-view-table`.
- `port-owner` — `string`. Vazio por padrão. Composto contendo a lista. Incluído na consulta da porta para que a aplicação conheça o contexto. Identifica o composto, permitindo o mesmo valor da lista em outras colocações.
- `port-record` — `string`. Vazio por padrão. Registro mostrado pelo composto contendo, incluído na consulta de porta de aplicação.
- `port-group` — `string`. Vazio por padrão. Grupo dentro do composto representado por esta lista, incluído na consulta de porta de aplicação.
- `size` — `string`. Padrão: `1`. Valores: `1/2`, `1`. Tamanho do botão e do campo, também usado pela tabela, paginação e barra de seleção: `1` ou o compacto `1/2` usado em interfaces de administração.
- `layout` — `string`. Padrão: `auto`. Valores: `auto`, `table`, `list`, `board`, `cards`, `calendar`. Modo de exibição do registro: `auto` uma tabela onde o espaço permite e uma lista abaixo `list-below`. `table` e `list` vá também diretamente para a tabela. `board` mostra `sf-view-board` colunas (`kanban` é lido como `board`), `cards` exibe um `sf-view-cards` grid, e `calendar` exibe a `sf-view-calendar` mês, mês, dia ou lista. Um explícito `layout` uma vista incorporada sem uma barra de ferramentas ou este atributo permanece no modo de tabela.
- `layout-switch` — `boolean`. Padrão: `false`. Lista/table switch na barra de ferramentas da tabela (`layout-switch` de `sf-view-table`). A escolha é salva sob `preferences-key` e em configurações de visualização salvas (`settings.layout`) e restaurado quando a vista se abre. Abaixo `list-below`, apenas a lista aparece. Uma vista sem uma barra de ferramentas não tem interruptor.
- `list-below` — `number`. Padrão: `600`. Largura do recipiente da tabela em pixels abaixo do qual `auto` exibe uma lista (`list-below` de `sf-view-table`). Encaminhado quando definido.
- `quick-actions` — `string`. Vazio por padrão. Ação de até três linhas IDs para mostrar como botões de ícone (`quick-actions` de `sf-view-table`). As ações restantes vão para Mais. O IDs vêm de ações de linha da aplicação e ícones de `row_actions`.
- `row-open` — `string`. Padrão: `title`. Valores: `title`, `row`. `row`: clicar em uma linha fora de seus controles abre o registro via `record.open`Como o título do link (`row-open` de `sf-view-table`).
- `column-search-placeholder` — `string`. Vazio por padrão. Encaminhado como coluna-search-placeholder para a tabela. Padrão para seu rótulo no idioma da página.
- `column-search-empty-text` — `string`. Vazio por padrão. Encaminhado como texto de coluna-busca-vazio-texto para a tabela. Padrão para seu rótulo no idioma da página.
- `column-move-label` — `string`. Vazio por padrão. Encaminhado como coluna-mover-rótulo para a tabela. Padrão para seu rótulo no idioma da página.
- `filter-apply-text` — `string`. Vazio por padrão. Encaminhado como texto de aplicação de filtro para a tabela. Padrão para seu rótulo no idioma da página.
- `show-more-text` — `string`. Vazio por padrão. Encaminhado como show-more-text para o componente de paginação. Padrão para seu rótulo no idioma da página.
- `selected-label` — `string`. Vazio por padrão. Encaminhado como rótulo selecionado para o componente de paginação. Padrão para seu rótulo no idioma da página.
- `total-label` — `string`. Vazio por padrão. Encaminhado como rótulo total para o componente de paginação. Padrão para seu rótulo no idioma da página.
- `pages-label` — `string`. Vazio por padrão. Encaminhado como label de páginas para o componente de paginação. Padrão para seu rótulo no idioma da página.
- `first-label` — `string`. Vazio por padrão. Encaminhado como primeiro rótulo para o componente de paginação. Padrão para seu rótulo no idioma da página.
- `previous-label` — `string`. Vazio por padrão. Encaminhado como rótulo anterior para o componente de paginação. Padrão para seu rótulo no idioma da página.
- `page-label` — `string`. Vazio por padrão. Encaminhado como label de página para o componente de paginação. Padrão para seu rótulo no idioma da página.
- `next-label` — `string`. Vazio por padrão. Encaminhado como próximo rótulo para o componente de paginação. Padrão para seu rótulo no idioma da página.
- `last-label` — `string`. Vazio por padrão. Encaminhado como último rótulo para o componente de paginação. Padrão para seu rótulo no idioma da página.
- `page-field-label` — `string`. Vazio por padrão. Encaminhado como label de campo de página para o componente de paginação. Padrão para seu rótulo no idioma da página.
- `action-choose-label` — `string`. Vazio por padrão. Encaminhado como rótulo de ação-escolha para o componente de paginação. Padrão para seu rótulo no idioma da página.
- `actions-label` — `string`. Vazio por padrão. Encaminhado como rótulo de ações para o componente de paginação. Padrão para seu rótulo no idioma da página.
- `actions-region-label` — `string`. Vazio por padrão. Encaminhado como ação-região-rótulo para o componente de paginação. Padrão para seu rótulo no idioma da página.
- `clear-selection-label` — `string`. Vazio por padrão. Encaminhado como rótulo de seleção clara para o componente de paginação. Padrão para seu rótulo no idioma da página.
- `page-size-label` — `string`. Vazio por padrão. Encaminhado como label de tamanho de página para o componente de paginação. Padrão para seu rótulo no idioma da página.
- `pagination-aria-label` — `string`. Vazio por padrão. Encaminhado como aria-label para o componente de paginação. A própria visão aria-label nome da vista.
- `paging` — `string`. Padrão: `both`. Valores: `pages`, `more`, `both`, `endless`. Modo de carregamento da página: `pages` apenas para números de página, `more` para uma largura total Mostrar mais botão abaixo da última linha, `both` (padrão) para o botão seguido de números de página e um intervalo como “1–20 de 48”, ou `endless` para carregamento automático no final da lista (disponível mas desencorajado para tabelas). A escolha do usuário em Aparência é armazenada por visualização. A vista `layouts.table.paging` substitui esse atributo.
- `preferences-key` — `string`. Vazio por padrão. Chave para a visão pessoal desta lista (SF.Preferences, `sf-table/<key>`): layout da tabela, ordem de classificação e tamanho da página. Aplicado antes da primeira pintura e consulta. Normalmente o nome da coleção.
- `accept-files` — `boolean`. Padrão: `false`. Permite quedas de arquivos de desktop. A vista mostra uma zona de queda durante o arrasto e emite sf-data-view-files-drop {files} on drop. A aplicação carrega os arquivos.
- `collection` — `string`. Vazio por padrão. ID de coleta de aplicaçãos. Fornece a chave de preferência de visualização padrão (component.json settings.collection).
- `current` — `string`. Vazio por padrão. ID do registro aberto na página. Sua linha tem `aria-current`. A definição deste valor não emite nenhum evento (component.json settings.current).
- `record-card` — `string`. Vazio por padrão. `id` da página `sf-view-properties` os registros abertos a partir da lista ou placa aparecem lá ao lado da lista. A navegação segue a ordem de visualização (`recordBeside`) e o fechamento restaura o foco. Quando vazio, usa a aplicação `record.open`.
- `aria-label` — `string`, por padrão `A apresentação de dados`.
- `bulk-actions` — `array`.
- `first-answer` — `object`.

#### Propriedades no documento de layout.

O nó do tipo `smart.view` em [Layout do documento](/pt-br/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) aceita:

- Propriedades: `template`, `chrome`, `head`, `heading`, `row-cap`, `expected-columns`, `list-shape`, `port-owner`, `port-record`, `port-group`, `size`, `layout`, `layout-switch`, `list-below`, `quick-actions`, `row-open`, `list-roles`, `column-search-placeholder`, `column-search-empty-text`, `column-move-label`, `filter-apply-text`, `show-more-text`, `selected-label`, `total-label`, `pages-label`, `first-label`, `previous-label`, `page-label`, `next-label`, `last-label`, `page-field-label`, `action-choose-label`, `actions-label`, `actions-region-label`, `clear-selection-label`, `page-size-label`, `pagination-aria-label`, `paging`, `preferences-key`, `accept-files`, `collection`, `current`, `record-card`, `aria-label`.

Os valores das propriedades são os mesmos dos atributos correspondentes, e do mesmo tipo que na lista de atributos: um valor de string é escrito como `"size": "1"`, e não como `1` — um número é desviado com a detecção `schema_enum` ou `schema_type`, e um valor lógico é `true` ou `false`.

#### Métodos

- `refresh(args?: object|string)` — retorna `object`. Solicita o resultado atual definido com um novo número de sequência.
- `changeQuery(args: object)` — retorna `object`. Alterar a pesquisa, filtros, classificação ou a janela solicitada.
- `openView(args: object|string)` — retorna `object`. Abre uma visualização salva.
- `saveView(args: object)` — retorna `object`. Salva uma visão pessoal ou compartilhada usando view.save e view.save_shared na porta 1.1.0 ou mais tarde. Lança TypeError sem chave e etiqueta ou para um nível não suportado.
- `deleteView(args: object|string)` — retorna `object`. Exclui uma visualização salva.
- `applyUnderFilter(args: object)` — retorna `object`. Aplica-se a uma confirmação bulk.apply_under_filter ação para todos os registros correspondentes aos filtros atuais. Throws TypeError: confirmedTotal difere do total atual.
- `resetColumnSettings()` — retorna `object`. Redefine o layout da coluna do usuário escrevendo uma camada pessoal vazia contra sua revisão. A aplicação fornece os padrões.
- `clearSelection()` — retorna `object`. O `clear-selection` ação.
- `notify(args: object)` — retorna `object`. Mostra uma notificação sobre o cartão ou limpa-o com texto vazio. Recusas, conflitos e indisponibilidade de aplicação mostram automaticamente.
- `applyProjection(data: object)` — retorna `null`. Exibe a resposta da aplicação em todos os três slots.
- `saveColumnSettings(columnSettings: object, options?: object)` — retorna `object`. Escreve configurações de coluna pessoais ou compartilhadas contra sua revisão via `settings.save_personal` e `settings.save_shared`. Usa a revisão de base fornecida, depois a revisão de camada, depois a revisão de destino da porta. Sobre conflito, lê-se `current_revision` e as colunas de camada ao lado `answer`, conforme exigido por `simai.dataview-port` 1.12.0. Também lê `data.current_revision` e `data.column_settings`. Sem uma revisão na resposta ao conflito, recarrega a lista.
- `setHostPort(host: object)` — retorna `object`. Conecta um adaptador de aplicação específico.
- `updateRecord(id: string|integer, patch?: object)` — retorna `boolean`. Substitui uma linha localmente sem um pedido. As respostas que contêm somente registros usam esse caminho automaticamente.
- `expandNode(id: string|integer)` — retorna `object`.Expande um nó relatado ter filhos, usando dados em cache ou solicitando-os via tree.expand.
- `collapseNode(id: string|integer)` — retorna `null`. Recolhe um nó aberto localmente.
- `loadMoreNodes(parent: string|integer|null, cursor?: string|null)` — retorna `object`. Carrega a próxima página em um nível: nós raiz usam uma consulta, as crianças usam tree.expand com o cursor pai.
- `openMoveDialog(record: object)` — retorna `object`. Solicitações de destinos permitidos via node.targets, permite que o usuário escolha um e move o registro via node.move.

#### Eventos

Todos os eventos são associados diretamente ao elemento e aparecem. Conforme explica o glossário geral: [Nomes e termos comuns](/pt-br/guide/smart-components/names/). Os eventos básicos do elemento são listados no capítulo [Modelo de componente → Interface básica](/pt-br/guide/smart-components/model/#interface-básica).

- `sf-view-open` — `detail`: `{ id: any }`. A ação da linha de visão solicita abertura `{id}`. Este pedido é cancelável. Se aceito, é seguido pela aplicação `record.open`.
- `sf-view-deleted` — `detail`: `{ ids: array }`. Notificação após uma eliminação bem sucedida: `{ids}`.
- `sf-view-answer` — `detail`: `{ intent: string, answer: string, reason?: string, message?: string, data?: object, sequence?: integer, effects?: array, instance_id: string }`. Incêndios após cada resposta da porta a visão atua, incluindo respostas locais para portas em falta, capacidades não declaradas e ações não autorizadas. O código da página pode observar os resultados sem envolver a porta. Todos os campos da resposta da aplicação original passam inalterados.
- `sf-view-state` — `detail`: `{ state: string, message: string, instance_id: string }`. Atira em cada mudança de estado de dados (carregamento, povoado, vazio, erro), com o texto anunciado pela região ao vivo para páginas que exibem o estado em outro lugar.
- `sf-view-tree` — `detail`: `{ intent: string, payload?: object }`. Intenções declaradas da porta de árvore, `{intent, payload}`. O legado `sf-table-tree-intent` fogos uma vez até 2027-01-01 (aliases.json).
- `sf-view-files-drop` — `detail`: `{ files: array }`. Arquivos de desktop caiu em uma vista com aceitar-arquivos. A aplicação carrega-los independentemente da porta.
- `sf-pagination-count` — `detail`: `{ component: object, tagName: string, template: string, reason: string, current: integer, pageSize: integer }`. Paginação solicita uma contagem total, a última página ou uma ação filtrada enquanto a contagem é desconhecida query.count. A aplicação não precisa lidar com este evento.
- `sf-view-save` — `detail`: `{ kind?: any, key: string, label: string, revision?: string|integer, roles?: object }`. O código da página despacha isso na visualização para salvar uma visão compartilhada (vocabulário 1.1.5, §9 `save`, `kind: view`, porta 1.1.0 ou posterior). A vista envia `view.save_shared` com a chave e o título dos dados do evento e deixa outras vistas intocadas. O legado `sf-view-saved-view-intent` (e `sf-data-view-saved-view-intent`) permanece observável até 2027-01-01 e é registrado em `SF.deprecations`.
- `sf-table-action-intent` — `detail`: `{ action_id: string, record_ids: array }`. Evento de tabela tratado pela visão: uma ação em linha ou em massa foi selecionada. A visão verifica as ações permitidas da linha e envia record.open (vista), record.mutate (linha única), ou bulk.apply_selected com revisões. Árvore move-se abrir o selecionador de destino e criação de árvore envia view.create_record.
- `sf-table-column-settings-change` — `detail`: `{ reason: string, columnSettings: object, tableSettingsKey: string, target?: string, base_revision?: string|number }`. Evento de tabela tratado pela visão: uma coluna foi redimensionada, reordenada, fixada ou oculta. A visão escreve settings.save_personal. A sua tabela não envia nenhum alvo e não oferece nenhum seletor de camada. O código da página salva a camada compartilhada via saveColumnSettings(settings, {shared: true} )
- `sf-table-column-settings-reset` — `detail`: `{ target: string, tableSettingsKey: string|null }`. Evento de tabela tratado pela vista: o usuário solicitou colunas padrão. A vista chama resetColumnSettings para escrever uma camada pessoal vazia contra a sua revisão. A aplicação fornece padrões.
- `sf-table-create-intent` — `detail`: `{ item: string|null }`. Evento de tabela tratado pela vista: Criar ou um item em seu menu foi selecionado. Enviar view.create_record com detalhes inalterados.
- `sf-table-query-intent` — `detail`: `{ reason: any, context: object, sequence: integer }`. Evento de tabela tratado pela visão: a porta de entrada de contexto da tabela mudou. A visão recarrega usando seu próprio query.change e número de sequência.
- `sf-table-template-delete` — `detail`: `{ key: string }`. Evento de tabela tratado pela vista: uma predefinição salva foi excluída na guia Predefinições. Enviar view.delete com a sua chave, uma vez por predefinição.
- `sf-table-template-save` — `detail`: `{ templates: array }`. Evento de tabela tratado pela vista: predefinições do filtro foram salvas (detalha {templates} ). Cada predefinição com uma chave torna-se um separado saveView (view.save) usando chave, rótulo, revisão, nível, funções, layout e configurações. Entradas sem uma chave são ignoradas.
- `sf-table-template-select` — `detail`: `{ key: string }`. Evento de tabela tratado pela vista: uma predefinição diferente foi aplicada na guia Predefinições. Envia view.open com sua chave e restaura seus campos de filtro salvos.
- `sf-host-port-request` — `detail`: `{ component?: object, context?: object }`. Solicita uma porta de aplicação da página uma vez por conexão, enquanto nenhuma está anexada. Componentes que aceitam `setHostPort` siga esta convenção para que um componente incorporado não precise localizar o elemento e chamar um método. Responder chamando `setHostPort` no alvo do evento imediatamente ou mais tarde.
- `sf-view-list-open` — `detail`: `{ reason: "row-cap", query: object }`. Solicita a lista completa quando um limite de linha esconde alguns registros. Inclui a consulta para que a aplicação possa abrir a visualização completa com os mesmos registros. O componente não constrói uma URL.
- `sf-table-cell-set` — `detail`: `{ id: string|integer, key: string, value: any, revision: string|integer|null }`. Evento de tabela tratado pela vista: uma caixa de seleção de célula foi alternada. Envia record.set via simai.dataview-porta 1.11.0 (inline-edit) com record_id, chave, valor e revisão. Restaura a caixa de seleção se a resposta não for aplicada.
- `sf-table-rows-reorder` — `detail`: `{ ids: array, before: string|null, order: array }`. Evento de tabela tratado pela visão: as linhas foram reordenadas por arrasto. A visão mostra a nova ordem imediatamente e envia record.reorder via simai.dataview-porta 1.11.0 (linha de ordem). Recusa ou conflito restaura a ordem anterior.
- `sf-view-display-change` — `detail`: `{ kind: "table" | "board" | "cards" | "calendar" | "list" | "tree", previous: string }`. Seleção cancelável de um novo modo de exibição no cabeçalho da lista (`head="list"`). A menos que seja cancelado, a vista escreve `data-display`, comuta o layout (`switchLayout`: tabela ↔ quadro, preservando a seleção e o cartão de registro), e solicita o novo layout da aplicação uma vez com `query.view {id, type}`. Modos não suportados são desativados.
- `sf-view-settings-open` — `detail`: `{ id: "rights" | "export" | "record-field-add" }`. O cabeçalho da lista solicitou uma configuração gerenciada pela aplicação: permissões de acesso ou exportação em “ ⋯ ”, ou Adicionar campo em configurações de campo de registro. A aplicação abre a página solicitada.

#### Acessibilidade

- Função: região (`region`).
- Nome acessível: obrigatório.
- Teclas: controles de formulário padrão e componentes aninhados.
- Foco: Atualizar dados preserva o foco.

#### Marcação mínima

```html
<sf-view aria-label="Registros"><sf-view-table slot="content" aria-label="Registros"></sf-view-table><sf-pagination slot="pagination"></sf-pagination></sf-view>
```

#### Origem

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view/rule.js#name=cl-view`

### `<sf-view-table>`

| | |
|:---|:---|
| Tag | `<sf-view-table>` |
| Finalidade | Visão completa da coleção apoiada por servidor com pesquisa, filtros, configurações de tabela, ações de linha e em massa e paginação. |
| Contrato | `smart.view-table`, versão `1.41.0` |
| Distribuição | Pacote `view` ( `SF_BOOT_CONFIG.packages.view` ) |
| [Ciclo de vida](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | experimental: A API pode mudar entre as versões. |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | `host-required` |
| Preparação antes da chegada do código. | O servidor está exibindo `data-sf-skeleton="rows"`; enquanto aguarda os dados, ele está desenhando seu esqueleto ([Espaço reservado antes do carregamento do código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código)). |

#### Atributos

- `template` — `string`, por padrão `default`, valores: `default`. Nome do modelo de renderização; `default` — padrão.
- `root-class` — `string`, por padrão, vazio. As classes CSS para o elemento desenhado.
- `root-style` — `string`, por padrão, está vazio. Os estilos para o elemento desenhado, como `max-width: 20rem`.
- `selectable` — `boolean`, por padrão `true`.
- `settings` — `boolean`, por padrão `true`.
- `actions` — `boolean`, por padrão `true`.
- `row-actions` — `boolean`, por padrão `true`.
- `creatable` — `boolean`. Padrão: `true`. Criar e seu menu de tipos dentro `actions`. A visão de dados desabilita-o para a porta 1.10.0 anfitriões sem `create-record`. Esta configuração de tabela legada agora pertence ao recipiente (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Permanece disponível até 2027-01-01-01. Uma tabela autônoma relata seu uso uma vez em `SF.deprecations`.
- `filter-templates` — `boolean`. Padrão: `true`. Salvar filtro como botão predefinido. A visualização de dados desativa-o quando a aplicação não armazena visualizações salvas. Esta configuração da tabela legada agora pertence ao contêiner (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Permanece disponível até 2027-01-01-01. Uma tabela autônoma relata seu uso uma vez em `SF.deprecations`.
- `settings-menu` — `boolean`. Padrão: `true`. Engrenagem no cabeçalho da coluna de configurações que abre as configurações da coluna. Sem ela, a coluna ainda contém o menu de cada linha. A visualização de dados desabilita-a para a porta 1.10.0 anfitriões sem `personal-column-settings`.
- `pagin` — `boolean`. Padrão: `false`. Configuração da tabela de legado agora gerenciada pelo contêiner (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Suportado até 2027-01-01-01. As tabelas autônomas relatam seu uso uma vez em `SF.deprecations`.
- `filter-text` — `string`. Configuração da tabela de legado agora gerenciada pelo contêiner (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Suportado até 2027-01-01-01. As tabelas autônomas relatam seu uso uma vez em `SF.deprecations`.
- `clear-text` — `string`. Configuração da tabela de legado agora gerenciada pelo contêiner (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Suportado até 2027-01-01-01. As tabelas autônomas relatam seu uso uma vez em `SF.deprecations`.
- `search-placeholder` — `string`. Configuração da tabela de legado agora gerenciada pelo contêiner (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Suportado até 2027-01-01-01. As tabelas autônomas relatam seu uso uma vez em `SF.deprecations`.
- `create-text` — `string`. Configuração da tabela de legado agora gerenciada pelo contêiner (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Suportado até 2027-01-01-01. As tabelas autônomas relatam seu uso uma vez em `SF.deprecations`.
- `pagination-total` — `integer`. Padrão: `10`. Valores: 0 ou superior. Configuração da tabela de legado agora gerenciada pelo contêiner (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Suportado até 2027-01-01-01. As tabelas autônomas relatam seu uso uma vez em `SF.deprecations`.
- `pagination-page-size` — `integer`. Padrão: `10`. Valores: 1–100. Configuração da tabela de legado agora gerenciada pelo contêiner (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Suportado até 2027-01-01-01. As tabelas autônomas relatam seu uso uma vez em `SF.deprecations`.
- `page-sizes` — `string`. Padrão: `10,20,30,40`. Configuração da tabela de legado agora gerenciada pelo contêiner (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Suportado até 2027-01-01-01. As tabelas autônomas relatam seu uso uma vez em `SF.deprecations`.
- `context-menu-columns` — `integer`. Padrão: `1`. Valores: 1–4. Número de colunas no menu de configurações. Padrão para um, a menos que a aplicação solicite mais. Versões mais antigas leem essa entrada diretamente, impedindo que o padrão declarado e o valor da aplicação cheguem ao menu.
- `remember-widths` — `boolean`. Padrão: `false`. Lembre-se larguras de coluna como uma visão pessoal (SF.Preferences clique duas vezes em uma borda da coluna para limpar sua largura. Clique duas vezes em uma borda da coluna para limpar sua largura.
- `table-settings-key` — `string`. Vazio por padrão. Comprimento mínimo: 1. Chave identificando as configurações salvas da tabela. Vazio cai de volta para o ID do elemento, então o ID da instância, mantendo as configurações de cada tabela separadas. Uma chave padrão compartilhada substituiria as configurações de outras tabelas.
- `data-state` — `string`. Padrão: `auto`. Valores: `auto`, `loading`, `ready`, `populated`, `empty`, `error`.
- `loading-text` — `string`.
- `empty-text` — `string`.
- `empty-description` — `string`. Vazio por padrão.
- `error-text` — `string`.
- `retry-text` — `string`.
- `toolbar` — `boolean`. Padrão: `true`. Mostra a barra de ferramentas embutida. Um composto pode fornecer seu próprio slot para barra de ferramentas. Esta configuração da tabela legada agora pertence ao contêiner (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Permanece disponível até 2027-01-01-01. Uma tabela autônoma relata seu uso uma vez em `SF.deprecations`.
- `stripes` — `boolean`. Padrão: `false`. Alternando listras de linha para um relatório amplo somente leitura, escolhido pelo autor. Configurações de aparência pessoal não oferecem mais essa opção. A tabela fornece seus próprios divisores de linha, preenchimento de pairar e preenchimento de seleção.
- `pin-column-label` — `string`. Etiqueta e dica de ferramenta para coluna Pin.
- `unpin-column-label` — `string`. Etiqueta e dica de ferramenta para coluna Unpin.
- `column-move-label` — `string`. Nome acessível para o identificador de reordenação da coluna nas configurações. O rótulo da coluna é anexado.
- `column-search-placeholder` — `string`. Nome do espaço reservado e acessível do campo de pesquisa acima da lista de configurações da coluna.
- `column-search-empty-text` — `string`. Mensagem mostrada no lugar da lista de configurações da coluna quando nenhum campo corresponder.
- `vertical-scroll` — `string`. Padrão: `self`. Valores: `self`, `page`. Escolha se a tabela ou a página se desloca verticalmente. Aceita uma das duas cordas.
- `filter-apply-text` — `string`. Filtrar diálogo Aplicar rótulo. Com um rascunho, o rótulo inclui o número de condições que mudariam. Esta configuração da tabela legada pertence ao recipiente (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Suportado até 2027-01-01-01. As tabelas autônomas relatam seu uso uma vez em `SF.deprecations`.
- `layout` — `string`. Padrão: `auto`. Valores: `auto`, `table`, `list`. Exibe uma tabela, uma lista compacta ou alterna entre ambas no modo `auto`. Abaixo de `list-below` pixels de largura do contêiner, o modo `auto` exibe uma lista. O modo `table` mantém a tabela em qualquer largura. Em contêineres estreitos, a tabela tem rolagem horizontal e a primeira coluna permanece fixa. Com `layout-switch`, a escolha do usuário tem prioridade.
- `layout-switch` — `boolean`. Padrão: `false`. Lista/interruptor da tabela (`sf-segmented` com dois ícones) na barra de ferramentas antes de Criar. A escolha do usuário persiste nas configurações da tabela (`preferences-key`, `table-settings-key`, ou `remember-widths`, caso contrário por página) e configurações de visualização salvas. Com o interruptor, `layout="table"` interpretado como `auto`. Abaixo `list-below`, a lista é a única opção e o interruptor desaparece. Esta configuração legada pertence ao recipiente (`sf-view`, `sf-pagination`, `sf-bulk-actions`). Suportado até 2027-01-01-01. As tabelas autônomas relatam seu uso uma vez em `SF.deprecations`.
- `list-below` — `number`. Padrão: `600`. Largura do recipiente em pixels abaixo do qual o modo automático usa uma lista compacta.
- `list-fields` — `number`. Padrão: `3`. Número de campos abaixo do título em um registro de lista compacto, selecionado por prioridade de coluna.
- `quick-actions` — `string`. Vazio por padrão. Até três ação de linha separada por vírgulas IDs para mostrar como sempre visíveis botões de ícone. Ações restantes aparecem em Mais (`more_horiz`) no lugar do ícone do menu. Abaixo de 37,5rem, ações rápidas também se movem para o menu. Uma ação sem um ícone é renderizada como um botão de texto.
- `row-open` — `string`. Padrão: `title`. Valores: `title`, `row`. Ativação da linha. `title` abre o registro a partir do link de título, um clique duplo ou Enter. Com `row`, clicando em qualquer lugar, exceto um controle de linha abre o registro através da mesma intenção de visualização (`sf-view-table-apply view`) em modos de tabela e lista.
- `size` — `string`. Padrão: `1`. Valores: `1/2`, `1`. Tamanho do botão e da linha: `1` ou compacto `1/2` (32 botões px, 14/20 texto). `size="1"` em um elemento dentro da tabela leva o tamanho da tabela.
- `preferences-key` — `string`. Vazio por padrão. Chave para o layout da tabela pessoal (SF.Preferences, `sf-table/<key>`): ordem, visibilidade, fixação e larguras. A visão de dados encaminha sua própria chave. Volta para a tabela-configurações-chave. Sem qualquer chave a tabela não persiste o layout.
- `row-actions-visible` — `string`. Padrão: `hover`. Valores: `hover`, `always`. Onde aparecem botões de ação de linha: em linhas pairadas, focadas ou atuais (hover, padrão) ou em todas as linhas (sempre).
- `drag-rows` — `boolean`. Padrão: `false`. Permite arrastar linhas para fora como registros (aplicação/x-sf-records+json). Arrastar uma linha selecionada carrega toda a seleção. Caso contrário, ele carrega apenas essa linha.
- `row-reorder` — `boolean`. Padrão: `false`. Permite a reordenação da linha por arrastar. Dropping emite sf-table-rows-reorder {ids, before, order}. A visualização de dados define isso quando a aplicação oferece ordem de fila.
- `inline-edit` — `boolean`. Padrão: `false`. Permite a edição em linha. Um campo booleano listado no registro `editable` clique duas vezes ou F2 em um campo curto (escolha, pessoa com opções, data, número ou dinheiro) abre um menu de opções ou um pequeno editor com Salvar e Cancelar. Ambos emitem `sf-view-table-cell-set {id, key, value, revision}` e aguarde a aplicação. Use o cartão de registro para campos longos. A visualização de dados define o atributo quando a aplicação oferece `inline-edit`.
- `total` — `number`, por padrão `0`. Quantas entradas são exibidas no filtro, o sistema determina: `aria-rowcount`, a rede chama `total + 1` (com cabeçalho), e a barra de ferramentas oferece ”todas as N”. 0 ou nenhum valor – todas as linhas desenhadas representam a lista completa.
- `row-offset` — `number`, por padrão `0`. Quantas entradas de filtro existem até a primeira linha desenhada (páginas de exibição de dados a partir da segunda): incluindo `total` e `aria-rowindex` de cada linha – sua posição na lista. 0 – as linhas desenhadas iniciam a lista. `sf-view` o registra junto com `total`.
- `current` — `string`. Vazio por padrão. ID do registro aberto na página. Sua linha recebe `aria-current` e `data-current`. Definindo-o marca a linha sem mover o foco ou emitir um evento (component.json settings.current).
- `aria-label` — `string`. Padrão: `Data table`. Comprimento mínimo: 1. Nome da tabela acessível. Leia-o de adereços. A plataforma reflete `aria-label`, então element.ariaLabel retorna null sem o atributo e mascara o valor calculado do componente.
- `active-filter-fields` — `array` de `object`.
- `bulk-actions` — `array`. Ações em massa para uma tabela independente (`{id, name}`). Se o par de lançamento da página incluir `sf-bulk-actions`, a barra de seleção segue as linhas com uma contagem, seleção clara e “todos N”. Caso contrário, os botões de ação delineados permanecem acima das linhas. Dentro `sf-view`, a vista renderiza o bar. O legado `setBulkActions` nome da ação funciona até 2027-01-01.
- `columns` — `array`.
- `create-items` — `array`.
- `filter-fields` — `array`.
- `rows` — `array` de `object`.
- `table-data` — `object`.
- `table-settings` — `object`.
- `templates` — `array`.
- `toolbar-actions` — `array`.
- `sort` — `array`.
- `totals` — `object`. A linha de totais do rodapé fornecida pela aplicação.
- `selection` — `array`. Padrão: `[]`. Linha selecionada IDs em ordem de linha.

#### Propriedades no documento de layout.

O nó do tipo `smart.view-table` em [Layout do documento](/pt-br/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) aceita:

- Propriedades: `template`, `selectable`, `settings`, `actions`, `row-actions`, `creatable`, `filter-templates`, `settings-menu`, `pagin`, `filter-text`, `clear-text`, `search-placeholder`, `create-text`, `pagination-total`, `pagination-page-size`, `page-sizes`, `context-menu-columns`, `remember-widths`, `table-settings-key`, `data-state`, `loading-text`, `empty-text`, `empty-description`, `error-text`, `retry-text`, `toolbar`, `stripes`, `pin-column-label`, `unpin-column-label`, `column-move-label`, `column-search-placeholder`, `column-search-empty-text`, `vertical-scroll`, `filter-apply-text`, `layout`, `layout-switch`, `list-below`, `list-fields`, `quick-actions`, `row-open`, `size`, `preferences-key`, `row-actions-visible`, `drag-rows`, `row-reorder`, `inline-edit`, `total`, `row-offset`, `current`, `aria-label`;
- Dados: `columns`, `rows`.

Os valores das propriedades são os mesmos dos atributos correspondentes, e do mesmo tipo que na lista de atributos: um valor de string é escrito como `"size": "1"`, e não como `1` — um número é desviado com a detecção `schema_enum` ou `schema_type`, e um valor lógico é `true` ou `false`.

#### Métodos

- `addRows(args: object|list)` — retorna `object`. Adiciona uma página de back-end no modo Mostrar mais.
- `applyQueryResult(args: object)` — retorna `boolean`. Aplica linhas para o último pedido de contexto pendente. Retorna `false` e não faz alterações para uma sequência obsoleta, duplicada ou desconhecida.
- `clearSelection()` — retorna `object`. Limpa a seleção explícita desta instância. Emite a porta de seleção uma vez se ele mudou.
- `requestActionIntent(args: object)` — retorna `object`. Emite um pedido de ação de linha digitada ou de ação em massa. A aplicação lida com autorização e execução. Argumentos inválidos `TypeError` antes da expedição.
- `requestCreateIntent(args?: object|string)` — retorna `object`. Emite `sf-table-create-intent` para o botão principal (`null`) ou um ID declarado do item do menu de criação.
- `requestRetry()` — retorna `object`. Solicita uma nova tentativa após uma consulta de dados com falha.
- `setSort(args: object)` — retorna `object`. Exibe o tipo atual da aplicação nos cabeçalhos sem emitir um evento. Use (nulo, nulo) para limpá-lo.
- `toggleTreeRow(args: object)` — retorna `object`. Relata uma linha de árvore expandida ou colapsada (sf-table-tree-toggle).
- `requestTreeMore(args: object)` — retorna `object`. Solicita a próxima página de um nível de árvore (sf-table-tree-more).
- `focusRow(args: object|string)` — retorna `object`. Exibe e concentra uma linha, a única parada de tabulação da grade.
- `setLayout(args: object|string)` — retorna `object`. Define a lista do usuário ou a escolha da tabela como o interruptor. Salva e exibe-o imediatamente. Rejeita outros valores e não faz nada se já selecionado.
- `scrollToRow(args: object)` — retorna `object`. Role uma linha em vista dentro da tabela, primeiro tornando-a se fora da janela atual. Preserva o foco. Retorna `applied` e `rejected` para um desconhecido `id`.
- `getActiveFilterFieldKeys()` — retorna `array`. Retorna campos de filtro visíveis na ordem do campo de aplicação.
- `getColumnSettings()` — retorna `object`. Lê as alterações atuais das configurações da coluna.
- `getFilterPayload()` — retorna `object`. Lê o rascunho atual do filtro para validação de consulta no lado da aplicação.
- `getInstanceId()` — retorna `string`. Retorna a ID da instância: o autor `id` se definido, caso contrário um contador interno. Usado para derivar IDs, chave de configuração de fallback e portal.
- `getQueryContext()` — retorna `object` | `null`Retorna o último contexto imutável da porta de entrada do contexto, ou `null`.
- `getSelectedRecordIds()` — retorna `array` de `string` | `integer`. Leituras digitadas registro selecionado IDs do resultado atual sem inspecionar o DOM.
- `getSort()` — retorna `object`. Lê a ordem de classificação mostrada nos cabeçalhos.
- `getToolbarActions()` — retorna `array`. Retorna uma cópia das ações declaradas da barra de ferramentas.
- `requestContextQuery(sequence: integer)` — retorna `object`. Método de porta de contexto interno. Emite `sf-table-query-intent` para o contexto atual com um novo número de sequência pendente.
- `setActiveFilterFields(keys: array)` — retorna `object`. Mostra exatamente esses campos de filtro na predefinição selecionada. Abrir uma visualização salva restaura os campos listados em settings.filter_fields.
- `setBulkActions(actions: array)` — retorna `object`. Define ações para linhas selecionadas com um rótulo e código para cada uma. Seus botões são desativados até que as linhas sejam selecionadas.
- `setColumns(columns: array)` — retorna `object`. Substitui colunas canônicas fornecidas pelo backend.
- `setCreateItems(items: array)` — retorna `object`. Define divisão Criar itens de menu do botão ( {id, name} somente). Sem itens o botão não tem seta suspensa.
- `setDataState(state: string)` — retorna `object`. Muda o estado de exibição entre auto, carregamento, povoado, vazio e erro.
- `setFilterFields(fields: array)` — retorna `object`. Define campos de filtro e botões da lista de permissões do servidor.
- `setRows(rows: array)` — retorna `object`. Substitui as linhas de resultado de backend atuais.
- `setTableData(patch: object)` — retorna `object`. Actualiza as colunas, linhas ou estado da tabela associada.
- `setTableSettings(settings: object)` — retorna `object`. Aplica as configurações de coluna sem solicitar uma gravação.
- `setTemplates(templates: array)` — retorna `object`. Aplica o filtro salvo e visualizar predefinições.
- `setToolbarActions(items: array)` — retorna `object`. Ações personalizadas do menu da barra de ferramentas: `{id, label, icon?, href?}`. `href` sem ações não há botão de menu.
- `sfPortInput(port: any, value: array, meta: object)` — retorna `null`. Recebe registros selecionados de `sf-composition-scope` (`record-ids.v1`). Um porta inválido ou aumento de valor `TypeError` e deixa o estado inalterado.
- `isTree()` — retorna `boolean`. Indica se as linhas formam uma árvore. Pelo menos uma linha tem __tree escrito pela visualização de dados da hierarquia da aplicação.
- `treeColumnKey(columns?: array)` — retorna `string` | `null`. Coluna para a hierarquia da árvore: a coluna de título ou a primeira coluna de dados.

#### Eventos

Todos os eventos são associados diretamente ao elemento e aparecem. Conforme explica o glossário geral: [Nomes e termos comuns](/pt-br/guide/smart-components/names/). Os eventos básicos do elemento são listados no capítulo [Modelo de componente → Interface básica](/pt-br/guide/smart-components/model/#interface-básica).

- `sf-view-table-select` — `detail`: `{ ids: array }`. Seleção explícita alterada, vocabulário da seção 5 `select {ids}`. Atira uma vez por mudança, incluindo a limpeza da seleção. O legado `sf-port-output` fogos uma vez com seus dados originais até 2027-01-01 (aliases.json).
- `sf-view-table-apply` — `detail`: `{ action: string, scope: "entry" | "selection" | "filter", ids: array, revisions?: object }`. Ação de linha ou seleção, vocabulário da seção 5 `apply`: `{action, scope: entry | selection, ids, revisions}`. A aplicação decide o resultado. O legado `sf-table-action-intent` fogos uma vez com seus dados originais até 2027-01-01 (aliases.json).
- `sf-view-table-save` — `detail`: `{ kind: any, reason: string, columnSettings: object, tableSettingsKey: string }`. Configurações da coluna do usuário, vocabulário da seção 5 `save {kind: columns, reason, columnSettings, tableSettingsKey}`. O legado `sf-table-column-settings-change` fogos uma vez com seus dados originais até 2027-01-01 (aliases.json).
- `sf-view-table-column-settings-reset` — `detail`: `{ target: any, tableSettingsKey: string|null }`. O usuário solicitou colunas padrão. A tabela limpa seu layout persistente e deixa padrões para a visualização de aplicação ou dados, que redefine a camada pessoal e fornece valores.
- `sf-view-table-create` — `detail`: `{ item?: string|null }`. Criar botão ou item de menu de criação, vocabulário da seção 5 `create {item}`. O legado `sf-table-create-intent` fogos uma vez com seus dados originais até 2027-01-01 (aliases.json).
- `sf-view-table-filter-change` — `detail`: `{ templateKey: string, templateLabel: string, values: object, tags: object }`. Solicita novos resultados após o usuário aplicar um filtro, remover um chip ou redefinir o filtro. A visualização de dados envia query.change detalhe do evento contém a tabela de getFilterPayload(): os campos de dados da predefinição selecionada, seguidos por estes quatro.
- `sf-view-table-query` — `detail`: `{ reason: string, context: object, sequence: integer }`. Contexto de composição pedido porta de entrada, `query {reason, context, sequence}`. O legado `sf-table-query-intent` fogos uma vez com seus dados originais até 2027-01-01 (aliases.json).
- `sf-view-table-refresh` — sem dados adicionais. Botão de repetição para uma lista com falha de carga, vocabulário da seção 5 `refresh`. O legado `sf-table-retry` fogos uma vez com seus dados originais até 2027-01-01 (aliases.json).
- `sf-view-table-search-change` — `detail`: `{ search: string }`. Solicita resultados após uma mudança de pesquisa debounced.
- `sf-view-table-sort-change` — `detail`: `{ key: string, direction: "asc" | "desc" | null }`. O usuário ativou um cabeçalho de classificação. A direção passa por ciclos asc, desc e nulo (não classificado). A tabela marca o cabeçalho. A aplicação reordena ou recarrega as linhas.
- `sf-view-table-template-delete` — `detail`: `{ key: string }`. O usuário excluído salvou predefinições salvas na guia Predefinições e selecionou Aplicar. A aplicação exclui a visualização salva. Um evento por predefinição excluída.
- `sf-view-table-template-save` — `detail`: `{ templates: array }`. Solicitações de salvar uma ou mais predefinições de filtro (ordem, fixação, remoção, bandeiras padrão ou selecionadas ou dados). detalhes {templates} contém uma ou mais entradas. Carregar uma visualização salva emite sf-table-template-select.
- `sf-view-table-template-select` — `detail`: `{ key: string }`. O usuário aplicou uma predefinição diferente na guia Predefinições. A aplicação carrega a visualização salva.
- `sf-view-table-toolbar-action` — `detail`: `{ action: string, href?: string|null }`. Solicitação cancelável após o usuário selecionar uma ação personalizada do menu da barra de ferramentas. O componente segue seu href no mesmo site, a menos que a aplicação chame preventDefault.
- `sf-view-table-reference-open` — `detail`: `{ field: string, value: object, href: string }`.
- `sf-view-table-expand` — `detail`: `{ id: any, expanded?: boolean }`. Linha da árvore expandida ou colapsada, vocabulário da seção 5 `expand {id, expanded}`. O legado `sf-table-tree-toggle` fogos uma vez com seus dados originais até 2027-01-01 (aliases.json).
- `sf-view-table-load-more` — `detail`: `{ direction: any, parent: any, cursor: string|null }`. Solicita a próxima página de um nível de árvore, vocabulário da seção 5 `load-more {direction: after, parent, cursor}`. O legado `sf-table-tree-more` fogos uma vez com seus dados originais até 2027-01-01 (aliases.json).
- `sf-view-table-rows-drag` — `detail`: `{ ids: array, source: string|null }`. Linhas com drag-rows estão sendo arrastadas para um alvo como uma árvore. Os dados de arrasto contêm os mesmos {ids, source} coma aplicação/x-sf-records+json.
- `sf-view-table-move` — `detail`: `{ ids: array, before: any, order: array }`. Linhas reordenadas, vocabulário da seção 5 `move {ids, before, order}`. O legado `sf-table-rows-reorder` fogos uma vez com seus dados originais até 2027-01-01 (aliases.json).
- `sf-view-table-cell-set` — `detail`: `{ id: object, key: string, value: object, revision: object }`. Uma célula inline alterada através de uma caixa de seleção, menu de opção ou popover save. Inclui o registro, campo, novo valor e revisão de registro.
- `sf-view-table-view-change` — `detail`: `{ view: object, everywhere: boolean }`. A aparência da tabela mudou (densidade, modo de linha única, divisores). `view` é a aparência completa. `everywhere` e `true` para todas as listas deste tipo (preferência pessoal compartilhada, padrão), ou `false` apenas para esta lista.
- `sf-view-table-window` — `detail`: `{ first: integer, last: integer }`. Linhas renderizadas em uma longa lista alterada. `{first, last}` contém suas posições de lista.
- `sf-view-table-layout-change` — `detail`: `{ layout: "list" | "table" }`. O usuário trocou entre a lista e a tabela ou chamou `set-layout`. A escolha já está salva. `sf-view` estoca-o com a vista.
- `sf-view-table-open` — `detail`: `{ id: any, newTab: boolean }`. O usuário abriu um registro através de seu título, clique duas vezes ou Enter (`newTab: false`), ou usou uma tecla modificador ou clique no meio de um título vinculado (`newTab: true`). Atira ao lado da intenção de vista. A aplicação abre o cartão de registro ou navega para o URL.

#### Preferências de visualização

A tecla de instância é `sf-table/<preferences-key>`. A tecla compartilhada é `sf-table/*`. A versão de formato é `v: 1`. Um. Sim na coluna de primeira rendição significa que o servidor pode incluir o campo no bloco `data-sf-preferences`.

| Campo | Tipo | Escritor | Primeira renderização | Conteúdo |
|:---|:---|:---|:---|:---|
| `columnSettings` | `object` | `sf-view-table` | sim | A disposição da coluna indexada pela tecla da coluna: `visible` (Boolean), `width` (comprimento CSS), `order` (número) e `pinned` (`start` ou `end`). Estes valores anulam as configurações da coluna da aplicação. As colunas não listadas mantêm as configurações da aplicação. |
| `widths` | `object` | `sf-view-table` | sim | Larguras ajustadas pelo usuário digitadas por coluna no formulário `"<N>px"`. As larguras persistem mesmo sem `preferences-key` se a tabela tiver `remember-widths`, usando a própria chave da tabela. |
| `view` | `object` | `sf-view-table` | sim | Tabela de aparência: densidade (`normal` ou `compact` para toda a lista, com pré-1.30.0 `spacious` interpretado como `normal`), listras, divisores, `singleLine` e `stickyHead`. Sob `sf-table/*` esta é a aparência do usuário para todas as tabelas, leia abaixo da própria chave desta tabela. |
| `sort` | `array` | `sf-view` | sim | O usuário ordena como `[{key, direction}]`. A visão de dados que encerra escreve e lê este campo, para que o primeiro pedido use a ordem salva. |
| `pageSize` | `integer` | `sf-view` | sim | O tamanho da página selecionada pelo usuário. A visão de dados escreve e lê-a, de modo que o primeiro pedido pede que muitos registros. |

#### Acessibilidade

- Função: grade.
- Nome acessível: obrigatório.
- Teclas: `Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, teclas de seta. `ArrowLeft` e `ArrowRight` redimensionam a coluna focada se redimensionáveis.
- Foco: Os botões de ícones e popovers têm nomes acessíveis. Os popovers ficam dentro da janela de visualização, fecham com Escape e restauram o foco ao gatilho. O redimensionamento de uma coluna preserva o foco em seu botão de redimensionamento.

#### Marcação mínima

```html
<sf-view-table aria-label="Registros" table-settings-key="package.records"></sf-view-table>
```

#### Origem

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-table`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-table/rule.js#name=cl-view-table`

## Veja também

- Receitas: [«Seleção de linhas e ações gerais»](/pt-br/recipes/remove/bulk-actions/), [Painel acima da lista](/pt-br/recipes/find/list-toolbar/)
