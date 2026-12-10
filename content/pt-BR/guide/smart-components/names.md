---
title: "Nomes e vocabulário compartilhado"
description: "Consulte famílias, nomes de tags e registro de nomes. O vocabulário simai.smart-vocabulary define papéis, chaves, verbos, rótulos, termos de dados, nomes de eventos e aliases datados."
---

# Nomes e vocabulário compartilhado

Componentes e eventos seguem convenções comuns de nomenclatura. Os verbos, as chaves e os termos de dados vêm de `simai.smart-vocabulary` 1.1.5. A mesma ação tem o mesmo nome entre os componentes, permitindo que Studio e portas de aplicativos compartilhem o vocabulário.

## O que o nome de uma tag indica

- Uma rótulo vai de geral para específico: `sf-[set]-<family>[-<variant>]`. **Coloque a família antes da variante**, como em `sf-button-icon`, `sf-input-date`, `sf-menu-context`, `sf-header-page` e `sf-view-table`.
- A **família** identifica o tipo de parte, como `button`, `input`, `menu`, `header`, `view` ou `slider`. O membro principal toma o nome do família sozinho, como em `sf-button`, `sf-input`, `sf-menu` e `sf-view`. Outros membros adicionam uma variante. Por exemplo, a família de botões inclui `sf-button`, `sf-button-icon`, `sf-button-copy` e `sf-button-close`.
- Adicione o **set** antes da família apenas quando o componente pertence exclusivamente a esse conjunto, como em `sf-admin-menu`, `sf-chat-threads` e `sf-chat-composer`. As partes compartilhadas omitem o nome definido.
- Uma parte independente pode formar uma família de uma palavra própria, como `sf-modal` ou `sf-tabs`. As partes com um papel semelhante, como grãos, passos e paginação, podem pertencer a diferentes famílias.
- Use as configurações para alterar uma aparência de parte. Uma tabela com uma aparência diferente ainda é `sf-view-table`.
- Use no máximo três palavras após o prefixo.

## O que evitar no nome de uma tag

| Omitir | Razão | Usar em vez disso |
|:---|:---|:---|
| Aparência ou termos de layout, tais como compactos, horizontais, escuros ou grandes | Configurações e modelos controlam estas funcionalidades. | Use o `sf-admin-menu` com o `compact` em vez do `sf-admin-menu-compact`. |
| Nomes de localização ou produtos como `larena`, `bitrix`, `simai`, ou nomes de tela | Um componente pode mover-se entre telas e produtos. | Nomeie o componente para o seu propósito. |
| `--`, `__` ou `.` | O marcador baseado em classes usa estes formulários para modificadores e elementos, como no `.sf-menu--compact`. | Separar palavras com únicos hífens. |
| Números de versão | O manifesto registra a versão. | Use o campo `version`. |

## Famílias, prefixos e registro

- O manifesto nomeia a família de componentes, por exemplo `"family": "menu"`. O catálogo, documentação e os componentes do grupo Studio por família, para que todos os menus apareçam juntos independentemente dos nomes das suas rótulos.
- **SIMAI Framework e todo o SIMAI [conjuntos de componentes](/pt-br/sets/) compartilham o prefixo `sf-`.**
- **Cada família tem um proprietário.** Um conjunto declara suas famílias, tais como `admin`, `chat`, `mail` ou `view`, no seu descritor definido. O registro compartilhado rejeita reivindicações de família duplicadas e nomes que já foram tomados. Veja o [Nomes em conjuntos de componentes](/pt-br/sets/names/).
- **As partes compartilhadas pertencem ao SIMAI Framework.** Uma parte necessária por mais de um conjunto se move para o Framework como um componente inteligente compartilhado. Os conjuntos podem então usá-lo para construir suas telas.
- Um componente desenvolvido primeiro para um produto pode mover-se para um conjunto ou SIMAI Framework sob um nome `sf-`, com o seu antigo nome retido como um alias datado. Por exemplo, o `sf-chat-composer` originou-se no Chat da UI e mudou-se para o conjunto `chat`.
- Um [pacote parceiro ou projeto](/pt-br/guide/smart-components/packages/) usa o seu próprio prefixo. O prefixo `sf-` está reservado.
- A verificação de nome usa o `naming-words.json`, distribuído com o padrão, para identificar os termos proibidos do produto, localização e aparência.
- Dentro de uma montagem, as peças são identificadas por **roles**, tais como `search`, `list` e `source`. Os nomes de papel são locais para a montagem e independentes dos nomes de rótulo.

## Papéis em uma tela de registro

Uma tela de registro pode ser uma seção de administração da Larena, uma janela de chat ou uma caixa de correio. Cada produto usa as funções que necessita.

| Papel | Responsabilidade | Exemplos atuais |
|:---|:---|:---|
| `source` | Solicita dados do hospedeiro através de uma porta usando `collection`, `query`, `filters`, `sort` e `page`. Aplica apenas a resposta mais recente (`concurrency: latest`), calcula o estado dos dados e emite eventos para atualizações e fluxos não solicitados. | Visão de dados, vista de propriedades e portas de chat |
| `search` | Fornece a consulta de texto. | Pesquisa de menus de tabela e administrador |
| `filter` | Definir as condições em registros. | Filtros da tabela |
| `list` | Mostra registros, abre um único registro e seleciona vários registros. | `sf-view-table`, `sf-view`, `sf-chat-threads` |
| `pagination` | Fornece a página, tamanho da página e barra de ação em bloco. | `sf-pagination` |
| `feed` | Mostra novos itens na parte inferior e carrega os anteriores a pedido. | `sf-list-feed` |
| `record` | Exibe e edita um registro. | `sf-view-properties` |
| `actions` | Fornece comandos para itens selecionados ou um registro individual. | Ações da barra de ferramentas e linhas |
| `composer` | Cria um novo registro. | Input de Chat na UI |
| `confirm` | Solicita confirmação antes de uma mudança e responde com um digestivo. | `sf-confirm-change` |
| `navigation` | Mostra a localização atual e permite ao usuário mudar seções. | `sf-admin-menu` |

## Chaves de dados da tela

| Chave | Tipo | Marca | Proprietário habitual |
|:---|:---|:---|:---|
| `query` | string | Texto de pesquisa | pesquisa |
| `filters` | objeto | Filtro | filtro |
| `sort` | Lista de `[{key, direction}]`. A direção é `asc` ou `desc`, com a coluna primária primeiro. | Ordenar a ordem | lista. Uma mudança de usuário é um pedido. O hospedeiro escreve a ordem. |
| `sort-hint` | objeto | Ordenar dica | fonte |
| `page` | número, começando em 1 | Página | paginação. Uma nova consulta preserva a página, a menos que uma regra no `data.query` a reinicie para a primeira página. A navegação baseada no cursor lê a tecla de registro `cursor`. |
| `page-size` | número | Registros por página | paginação |
| `items` | lista | Registros | fonte |
| `total` | número ou nulo | Contagem de registros | fonte |
| `total-exact` | booleano | Contagem exata | fonte |
| `has-more` | booleano | Mais disponível | fonte |
| `state` | estado | Estado | fonte |
| `capabilities` | lista | Capacidades | fonte. Um controle aparece apenas quando o hospedeiro declara a capacidade. |
| `selected` | string | ID do registro | lista |
| `selection` | lista de strings | IDs de registro | lista |
| `record` | objeto | Gravar | fonte |
| `address` | string | Endereço | fonte |
| `saved-view` | `{id, layer, target}` | Visualização salva | lista. As camadas são `package`, `shared` e `personal`. O padrão reserva o nome `view`. |
| `settings` | `{layer, …}` | Configurações | lista |
| `draft` | objeto | Projeto | compositor ou gravação |
| `unread` | número | Não lido | fonte |
| `caption` | string | Legenda | fonte |
| `message` | string | Mensagem do servidor | fonte |
| `reason` | string | Razão | fonte |

Para as chaves de um registro individual, consulte o [Entradas: Linhas e nós](/pt-br/guide/smart-components/entries/).

## Nomes de eventos

- Os pedidos usam `<tag>-<verb>`. Eventos que relatam uma ação completa usam `<tag>-<verb>ed`. Inclua a rótulo **componente**, como em `sf-view-properties-close`, `sf-view-table-apply`, `sf-chat-threads-open` e `sf-view-properties-saved`. Quando uma tag muda, os seus eventos são renomeados com ela. O componente também envia os nomes antigos após os novos até a data de expiração da tag. Os componentes do parceiro usam suas próprias rótulos, como no `acme-map-pick`.
- Declare o verbo no manifesto, por exemplo `close` ou `saved`. A compilação deriva o nome DOM.
- Os eventos da transmissão retêm os seus nomes. Por exemplo, o `chunk` relata algo que aconteceu mesmo que o verbo não esteja no passado (`sf-message-log-chunk`).
- Nomes de papéis como `list` e `record` são locais para o manifesto e Studio. Os nomes de eventos DOM usam tags para que o desenvolvedor host possa encontrar o componente pesquisando o código.
- Omitir os cólones e o sufixo `-intent`.
- Eventos fornecidos por um traço compartilhado tomam o nome do traço, como em `sf-field-reset` com `tag` em `detail`.
- Os componentes que usam uma porta de hospedagem recebem resultados na resposta do hospedeiro. Envia um evento adicional relatando o resultado apenas quando um script de página necessitar.

## Verbos

Uma solicitação usa um verbo como “excluir”. Um evento de conclusão informa algo que já aconteceu. O vocabulário compartilhado define os seguintes nomes:

| Verbo | Carga útil | Marca | Intenção do porto |
|:---|:---|:---|:---|
| `open` | `{id}` | Abrir | `record.open`, `conversation.open`, `view.open` |
| `open-full` | `{id}` | Abrir a visão completa | `list.open`; sem uma porta — usando `address` |
| `close` | `{reason, unsaved}`, cancelável | Fechar | — |
| `cancel` | — ou `{id}` para um fluxo | Cancelar | -. Em um painel, use o `close {reason: cancelled}`; para um stream, peça ao host para parar de escrever (`reply-cancel` na porta do chat) |
| `toggle` | `{id?}` | Comutar | — |
| `expand` | `{id}` | Expandir | `tree.expand` |
| `select` | `{ids}` | Selecionar | — |
| `refresh` | — | Actualizar | `query.change` |
| `count` | — | Contar | `query.count` |
| `load-more` | `{direction: after or before, parent?}` | Mostrar mais | `query.change`, `tree.expand {cursor}`, `history.older` |
| `save` | `{id?, values, revision}` | Salvar | `record.mutate {action_id: edit}`, `group.save`, `record.save` e outros |
| `delete` | `{ids, revisions}` | Excluir | `record.mutate {action_id: delete}`, `record.delete` e outros |
| `targets` | `{id}` | Obter alvos de movimento | `node.targets` |
| `create` | `{kind?, parent?}` | Criar | `view.create_record`, `record.create`, `conversation.create` |
| `rename` | `{id, title}` | Renomear | `conversation.rename` |
| `archive` | `{ids}` | Arquivo | `conversation.archive` |
| `restore` | `{ids}` | Restaurar | `conversation.archive` (desligar) |
| `move` | `{ids, parent, before, revisions}` | Mover | `tree.move_targets` |
| `apply` | `{action, scope: entry, selection or filter, ids?, revisions?}` | Aplicar | `bulk.apply_selected`, `bulk.apply_under_filter` |
| `reset` | — | Restaurar | — |
| `query` | `{query}` — a consulta inteira: filtros, pesquisa, ordenação de ordenação e página | Alterar a consulta | `query.change` |
| `navigate` | `{id, href}` | Navegar | navegação via `admin-navigation-port` |
| `download` | `{id}` | Baixe | download de arquivo |
| `rejected` (evento concluído) | `{files, reason}` | Rejeitado | —. O componente rejeitou o arquivo antes de escrevê-lo. |
| `submit` | `{values, client-key}` | Enviar | `message.send` |
| `retry` | `{key}` | Reexperimentar | `message.retry`, `file.retry` |
| `read` | `{id}` | Marcar como lida | `message.read` |
| `rate` | `{id, value, reason?}` | Taxa | `message.rate` |
| `attach` | `{files}` | Anexo | carregamento de arquivo |
| `detach` | `{id or key}` | Desmontar | remoção de arquivo |
| `answer` | `{accepted, digest?}` | Resposta | `proposal.decide` |
| `settle` | `{id, answer, record?}` | Ajustar o registro | —. A resposta do host a uma mudança de registro. |
| `minimize` | — | Minimizar | — |
| `reset` em um campo | `{tag, value, inherited-value, name}`, evento `sf-field-reset`, cancelável | Restaurar para o valor herdado | — |

`refresh` releia dados. O `retry` repete uma única alteração com a mesma chave. Veja o [Alterações e conflitos](/pt-br/guide/smart-components/data/#alterações-e-conflitos) para verbos que alteram os dados do hospedeiro e a carga útil que cada alteração carrega.

As respostas da IA, os carregamentos de arquivos e as tarefas de longa duração compartilham os eventos do stream `begun`, `chunk`, `completed`, `failed` e `cancelled`. Veja o [Fluxos](/pt-br/guide/smart-components/data/#fluxos) para a sua ordem.

## Verbos específicos do componente

Um componente pode declarar o seu próprio verbo de eventos quando o vocabulário compartilhado não tiver um com o significado necessário. Declare o verbo no manifesto e forneça a sua rótulo. A validação rejeita sinônimos de verbos existentes. Use o tempo passado (`-ed`) para eventos concluídos e o verbo base para solicitações. Render notificações do ciclo de vida como `ready` e `update` estão fora da interface do componente.

| Nome anterior | Novo nome |
|:---|:---|
| `sf-table-query-intent` | `sf-view-table-query` |
| `sf-table-tree-toggle`, `sf-table-tree-more` | `sf-view-table-expand`, `sf-view-table-load-more` |
| `sf-table-tree-intent` | `sf-view-tree` |
| `sf-table:column-settings-change` | `sf-view-table-save {kind: columns}` |
| `sf-sortable-intent` | `sf-sortable-move` |
| `sf-tree:activate`, `sf-tree:selection-change` | `sf-tree-open`, `sf-tree-select` |
| `sf-menu:navigate` | `sf-menu-navigate` |
| `sf-download-file:click` | `sf-file-download-download` |
| `sf-file-upload:select`, `:remove`, `:reject` | `sf-file-upload-attach`, `-detach`, `-rejected` |
| `sf-file-upload:file-complete`, `:file-error`, `:complete` | `sf-file-upload-completed {id}` (fim da transmissão), `-failed {id, reason}`, `-finished` |
| `sf-image-field:reject`, `:remove` | `sf-input-image-rejected`, `-detach` |
| `sf-code-input:complete` | `sf-input-code-completed` |
| `sf-hide-show:change`, `sf-theme-change` | `change` |
| `drawer:snap` | `sf-drawer-snapped {point}` |
| `drawer:ready`, `drawer:update` | removido sem substituição |
| `sf-admin-menu-intent` | `sf-admin-menu-<verb>` baseado em `detail.intent` |
| `sf-chat-send`, `sf-chat-stop` | `sf-chat-composer-submit`, `sf-chat-composer-stop` — nomeada após a rótulo de compositor |

O chat usa os verbos adicionais `check` e `stop`, e o campo de registro `wait`. Estes seguem `simai.chat-port` 1.0.0. O pedido `stop {conversation, id?}` significa ‡parar de esperar.. Os valores permitidos de `wait` são `delayed`, `stopped`, `network` e `none`.

## Termos de dados

Os campos de carga útil do evento e os parâmetros de ação usam termos de glossário compartilhados como rótulos. O Studio usa estes termos para combinar os campos com os parâmetros:

Texto, texto de pesquisa, número, contagem de registros, contagem exata, sim/ não, data, valor, ID de registro, ID de registro, registro, estado, página, ordenar, ordenar, classificar dica, filtro, visualização, configurações, capacidades, endereço, mensagem, mensagens, mensagem do servidor, razão, conversa, conversa, arquivos, usuário, traço, chave de registro, versão, submissão, excluída, não leído, legenda, pai, posição, tem filhos, expandido, mais disponível, assinalado, nome do formulário, valor herdado, herdado, alterar fonte, desabilitado, somente leitura, erro de campo, registro atual, itens selecionados, ações permitidas, editável, nível, caminho, cursor, ajuste de registro, fechar a razão, alterações não salvo, resposta do usuário, visualização salva, código de mensagem, direção, registros por página.

## Aliases de nomes anteriores

**Tags.** O [guia de atualização](/pt-br/guide/connection/updating/) lista os renomes da rótulo de novembro de 2026, incluindo `sf-table` a `sf-view-table` e `sf-datepicker` a `sf-input-date`. Uma tag anterior funciona até **2027-01-01** e registra sua substituição no console.

**Teclas de idioma.** Use chaves hifenizadas como `pages-label` e `show-more-text` em arquivos de idioma e em `SF.language.register()`. Até que **2026-12-01**, `sf-pagination` também aceita chaves anteriores do cameloCaso como `pagesLabel`. Em outros componentes, uma chave anterior não tem efeito no texto.

**Sombras.** Nomes das sombras descrevem a elevação, como em `shadow-raised` e `--sf-shadow-overlay`. Os nomes numerados anteriores funcionam até **2027-01-01**. Veja o [Novos nomes de sombra](/pt-br/guide/connection/updating/#novos-nomes-de-sombras) para o mapeamento.

**Acontecimentos e chaves na primeira migração (Outubro de 2026).** Quando uma família de componentes adota os novos nomes, a camada de compatibilidade envia o novo evento primeiro, seguido dos seus alias datados. Eles compartilham um objeto `detail` e um único cancelamento. Cada alias tem uma data `since` e `remove_after`. Após esta última data, o alias é considerado `expired`.

| Item | Detalhes |
|:---|:---|
| Total de renomes | 72: 52 resolvido, 10 já em SIMAI Framework, 8 fora dos planos originais e resolvido através do vocabulário, e 2 removido sem substituição |
| O mesmo `detail` | 61 retêm a carga útil. Outros 8 campos adicionados e 3 dividir um nome anterior em vários eventos. |
| Cancelável | 12. Cancelar qualquer nome cancela ambos. |
| `since` | 2026-10-26 |
| `remove_after` | 2026-12-01. Permita pelo menos 30 dias e remova os pseudônimos no primeiro dia do mês. |

Os hosts ui- admin, bx-simai.main, bx-simai.property e Larena ouvem 16 nomes anteriores no total. Notificar os hosts antes de os alias expirarem. `populated` permanece um alias para `ready`.

As chaves e os eventos de transmissão também têm nomes de alias datados (`since` 2026-10- 27, `remove_after` 2026-12-01). A fonte e a tabela leem qualquer dos formulários. Use o novo formulário nos manifestos.

| Formulário anterior | Novo formulário |
|:---|:---|
| Chave `view` | `saved-view` |
| Ordenar a entrada `{field, dir}` | `{key, direction}` |
| Objeto `page` `{number, size}` | Numérica `page` e `page-size` |
| Objeto `page` `{cursor}` | Gravar a chave `cursor` |
| Fluxo evento `started` | `begun` |

Os nomes fora do vocabulário da tela de registro incluem `sf-updated`, `sf-after-render`, `sf-region-load`, `sf-props-change` e `sf-notification`. Os indicadores de digitação, presença, recibos de leitura e reações são reservados. Uma tarefa de longa duração reporta o progresso através do seu fluxo como `chunk {id, done, total}`. Não há nenhum evento `progress`.

**Dimensões de giro em pixels.** Até 2026-12-01, `<sf-spinner>` lê `width`, `height`, `stroke-width` e `dot-radius`. O giro baseado em classes lê `data-width`, `data-height`, `data-stroke-width` e `data-dot-radius`. Os parâmetros do construtor correspondentes são `width`, `height`, `strokeWidth` e `dotRadius`. Um giro usando qualquer um destes renderizadores em pixels e aparece em `SF.deprecations.list()`. Use um passo de tamanho com `size` ou a classe `sf-loader--size-…`.

**Nomes fora dos manifestos.** No `<sf-admin-menu>`, o `setHostPort` é um nome falso para o `connectPort`. O evento anterior do `sf-host-port-request`, ao qual a página respondeu com uma porta, e o campo `base_revision` para o `baseRevision` nos eventos de configuração do menu permanecem disponíveis até 2026-12-01. Até a mesma data, o `data-sf-drawer-container` é lido como `data-sf-overlay-container` (mudança de entrada de registro `attribute-overlay-container`).

**Componente de retirada.** O `<sf-theme-generator>` funciona até **2027-01-01**. Use o [entrada de cores](/pt-br/smart/forms/color/#cor-da-marca) com o `<sf-input-color variant="brand">` na tela de Aparência ou `variant="theme"` no cabeçalho do site. Seu evento `change` carrega os mesmos `theme`, `variables` e `css` como os eventos geradores. No próprio gerador, `sf-theme-generator-change` e `sf-theme-change` são nomes anteriores para `change`. Os nomes `sf-theme-generator-apply` e `sf-theme-apply` identificam o `sf-theme-generator-committed`. Estes alias de eventos permanecem disponíveis até 2026-12-01.

### Fluxo de mensagens: `sf-message-log`

O pacote `pro`s `<sf-message-log>` é o nome anterior do [alimentação](/pt-br/smart/content/list-feed/), `<sf-list-feed>`. Os pseudônimos a seguir funcionam até 2027-01-01 e são gravados no `SF.deprecations`. O console reporta o primeiro `<sf-message-log>` na página uma vez.

| Nome anterior | Nome da fonte |
|:---|:---|
| `<sf-message-log>` | `<sf-list-feed>` |
| `messages` | `items` |
| `setMessages(messages, {hasMore})` | `setItems(items, {hasMore})` |
| `prependMessages(messages, {hasMore})` | `prependItems(items, {hasMore})` |
| `renderMessage(message, context)` | `renderItem(entry, context)`; em `context`, use `feed` no lugar do `log` |
| `announceMessage(message, context)` | `announceItem(entry, context)` |
| `sf-message-log-load-more`, `-begun`, `-chunk`, `-completed`, `-failed`, `-cancelled` | `sf-list-feed-load-more`, `-begun`, `-chunk`, `-completed`, `-failed`, `-cancelled` |
| `setHasMore(value)` | configurando o `has-more` (`hasMore`) |
| `isNearBottom()` | `isAtLatest()` |
| `cl-message-log` | `cl-list-feed` |
| `--sf-message-log-column-width`, `-inset`, `-run-gap`, `-turn-gap`, `-fade-size` | `--sf-list-feed-column-width`, `-inset`, `-run-gap`, `-turn-gap`, `-fade-size` |

O feed também envia cada evento sob o seu nome anterior com o mesmo `detail`. Uma chamada para `preventDefault()` cancela ambos. Os nomes mais antigos permanecem disponíveis até 2026-12-01: `sf-message-log-load-earlier` mapas para `-load-more`, campos de mensagem `pending` e `author_name` mapas para `growing` e `author-name`, e `remove(id)` mapas para `detach(id)`. Atualize os estilos de página que visam `.sf-message-log`, `.sf-message-log__*` e `--sf-message-log--*` para usar `.sf-list-feed`, `.sf-list-feed__*` e `--sf-list-feed--*`.

### Nomes anteriores por componente

As tabelas abaixo vêm dos manifestos para a liberação do `ui-22467e65a6a9` e seus pacotes e são atualizadas com esses manifestos. A última coluna dá a data de corte para o nome anterior, onde especificado. A coluna de estado descreve relatórios de compatibilidade e deprecação. Use a primeira coluna em novo marcador.

#### `<sf-accordion>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| evento `sf-accordion-toggle` | `sf-accordion:toggle` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-admin-menu>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| evento `sf-admin-menu-refresh` | `sf-admin-menu-intent` | Suportado como um pseudônimo | — |

#### `<sf-alert>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `appearance` | `variant` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status` | `type` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="clear"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `sf-alert--error` | `sf-alert--danger` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `sf-alert--neutral` | `sf-alert--clear` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| método `dismiss()` | `close()` | Suportado como um pseudônimo | — |

#### `<sf-alert-bar>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `items.level="error"` | `items.level="danger"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `sf-alert-bar--error` | `sf-alert-bar--danger` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `--sf-alert-bar-error-background-color` | `--sf-alert-bar-danger-background` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |

#### `<sf-avatar>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `hue` | `tone` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `tone="pink"` | `tone="rose"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `hue="pink"` | `hue="rose"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `tone="purple"` | `tone="violet"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `--sf-avatar-offline-background-color="var(--sf-on-surface-variant)"` | `--sf-avatar-offline-background-color="var(--sf-surface-place)"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `--sf-avatar-offline-overlay="none"` | `--sf-avatar-offline-overlay="linear-gradient(var(--sf-on-surface-disabled) 0 0)"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `heading` | `title` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-avatar-group>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `sf-avatar-group--size-1/4` | `sf-avatar-group--size-xs` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `sf-avatar-group--size-1/3` | `sf-avatar-group--size-sm` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `sf-avatar-group--size-1/2` | `sf-avatar-group--size-md` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `fields` | `data` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-badge>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `appearance` | `type` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status` | `scheme` — apenas os valores `info`, `success`, `warning`, `error` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `icon-start` | `icon-left` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `icon-end` | `icon-right` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `sf-badge--error` | `sf-badge--danger` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `icon-only` | `compact` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `sf-badge--icon-only` | `sf-badge--compact` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `appearance="tonal" (ou sem o atributo: tonal é o padrão)` | `appearance="main" (com uma cor diferente de error)` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |

#### `<sf-breadcrumbs>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| evento `sf-breadcrumbs-press` | `sf-breadcrumb-click` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-button>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `appearance` | `type` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `icon-start` | `icon-left` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `icon-end` | `icon-right` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `spacing` | `tightness` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `spacing="compact"` | `tightness="low"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `spacing="comfortable"` | `tightness="high"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `spacing="spacious"` | `tightness="highest"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `sf-button--link` | `sf-button--ghost` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `appearance="link"` | `appearance="ghost"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="danger"` | `status="error"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `status="danger"` | `status="critical"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `appearance="ghost"` | `appearance="link"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `height` | `spacing` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `scheme="on-surface"` | `scheme="on-surface-variant"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `sf-button--danger` | `sf-button--error` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `sf-button--ghost` | `sf-button--link` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `scheme="on-surface"` | `scheme="secondary"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `appearance="tonal"` | `appearance="surface"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="tonal"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `sf-button--on-surface` | `sf-button--secondary` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `sf-button--tonal sf-button--on-surface` | `sf-button--surface` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |

#### `<sf-button-copy>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `appearance="ghost"` | `appearance="link"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `sf-button-copy-copied` | `sf-copy` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-button-copy-copy-failed` | `sf-copy-error` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-button-copy-copied` | `sf-copy-button-copied` | Suportado como um pseudônimo | — |
| evento `sf-button-copy-copy-failed` | `sf-copy-button-copy-failed` | Suportado como um pseudônimo | — |

#### `<sf-button-icon>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `appearance` | `type` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `kind` | `variant` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `spacing` | `tightness` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `spacing="compact"` | `tightness="low"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `spacing="comfortable"` | `tightness="high"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `spacing="spacious"` | `tightness="highest"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="danger"` | `status="error"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `appearance="ghost"` | `appearance="link"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `appearance="tonal"` | `appearance="surface"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `scheme="on-surface-variant"` | `scheme="secondary"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="tonal"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |

#### `<sf-chat-composer>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| evento `sf-chat-composer-submit` | `sf-chat-send` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-composer-stop` | `sf-chat-stop` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-composer-attach` | `sf-chat-files` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-composer-detach` | `sf-chat-action` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-chat-interlocutor>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| evento `sf-chat-interlocutor-select` | `sf-chat-interlocutor` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-chat-message>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| evento `sf-chat-message-retry` | `sf-chat-action` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `display` | `view` | Suportado como um pseudônimo | 2026-12-01 |

#### `<sf-chat-threads>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-threads-open` | `sf-thread-list-select` | Suportado como um pseudônimo | — |
| evento `sf-chat-threads-restore` | `sf-thread-list-unarchive` | Suportado como um pseudônimo | — |
| evento `sf-chat-threads-apply` | `sf-thread-list-action` | Suportado como um pseudônimo | — |
| evento `sf-chat-threads-toggle` | `sf-thread-list-view` | Suportado como um pseudônimo | — |
| evento `sf-chat-threads-create` | `sf-thread-list-create` | Suportado como um pseudônimo | — |
| evento `sf-chat-threads-open` | `sf-thread-list-open` | Suportado como um pseudônimo | — |
| evento `sf-chat-threads-rename` | `sf-thread-list-rename` | Suportado como um pseudônimo | — |
| evento `sf-chat-threads-archive` | `sf-thread-list-archive` | Suportado como um pseudônimo | — |
| evento `sf-chat-threads-restore` | `sf-thread-list-restore` | Suportado como um pseudônimo | — |
| evento `sf-chat-threads-apply` | `sf-thread-list-apply` | Suportado como um pseudônimo | — |
| evento `sf-chat-threads-load-more` | `sf-thread-list-load-more` | Suportado como um pseudônimo | — |
| evento `sf-chat-threads-toggle` | `sf-thread-list-toggle` | Suportado como um pseudônimo | — |

#### `<sf-chat-window>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| evento `sf-chat-window-open` | `chat-port:open` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-load-more` | `chat-port:older` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-submit` | `chat-port:send` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-retry` | `chat-port:retry` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-save` | `chat-port:edit` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-delete` | `chat-port:delete` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-read` | `chat-port:read` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-rate` | `chat-port:rate` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-retry` | `chat-port:file-retry` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-answer` | `chat-port:decide` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-check` | `chat-port:check` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-stop` | `chat-port:stop` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-create` | `chat-port:create` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-rename` | `chat-port:rename` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-archive` | `chat-port:archive` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-select` | `chat-port:interlocutor` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-open` | `chat-window:view` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-load-more` | `chat-window:more` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-query` | `chat-window:search` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-pin` | `chat-window:pin` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-attach` | `chat-window:attach` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-detach` | `chat-window:detach` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-open` | `chat-window:files` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-delete` | `chat-window:file-remove` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-checkbox>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `invalid` | `error` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-confirm>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status` | `destructive` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| Foram adicionados `state="waiting"` e o atributo `waiting-text` | Estados existentes: `open`, `pending`, `accepted`, `declined`, `expired` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |

#### `<sf-confirm-change>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| Foram adicionados `state="waiting"` e o atributo `waiting-text` | Estados existentes: `open`, `pending`, `accepted`, `declined`, `expired` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `sf-confirm-change-answer` | `sf-change-confirm-accept` | Suportado como um pseudônimo | — |
| evento `sf-confirm-change-answer` | `sf-change-confirm-decline` | Suportado como um pseudônimo | — |
| evento `sf-confirm-change-expired` | `sf-change-confirm-expire` | Suportado como um pseudônimo | — |
| evento `sf-confirm-change-answer` | `sf-change-confirm-answer` | Suportado como um pseudônimo | — |
| evento `sf-confirm-change-expired` | `sf-change-confirm-expired` | Suportado como um pseudônimo | — |

#### `<sf-contents>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `layout="sheet"` | `layout="compact"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |

#### `<sf-drawer>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `size="1/2"` | `size="small"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `size="1"` | `size="medium"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="large"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `placement="inline-start"` | `placement="left"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `placement="inline-end"` | `placement="right"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-drawer-open` | `drawer:before-open` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-drawer-opened` | `drawer:after-open` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-drawer-close` | `drawer:before-close` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-drawer-closed` | `drawer:after-close` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-drawer-snapped` | `drawer:snap` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-dropdown>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `appearance` | `type` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `size="1/2"` | `size="1/3"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="3"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `appearance="bordered"` | `appearance="outlined"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `appearance=band fill="--sf-surface-container-low (8)"` | `appearance=band fill="--sf-surface-container (12)"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `change` | `sf-dropdown:change` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-field-reset` | `sf-field:reset` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-editor-inline>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| evento `sf-editor-inline-input` | `sf-inline-edit-input` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-editor-inline-change` | `sf-inline-edit-commit` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-editor-inline-cancel` | `sf-inline-edit-cancel` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-editor-inline-input` | `sf-inline-editor-input` | Suportado como um pseudônimo | — |
| evento `sf-editor-inline-change` | `sf-inline-editor-change` | Suportado como um pseudônimo | — |
| evento `sf-editor-inline-cancel` | `sf-inline-editor-cancel` | Suportado como um pseudônimo | — |

#### `<sf-editor-overlay>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| evento `sf-editor-overlay-apply` | `sf-composition-overlay-action` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-editor-overlay-change` | `sf-composition-overlay-edit` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-editor-overlay-select` | `sf-composition-overlay-select` | Suportado como um pseudônimo | — |
| evento `sf-editor-overlay-apply` | `sf-composition-overlay-apply` | Suportado como um pseudônimo | — |
| evento `sf-editor-overlay-insert` | `sf-composition-overlay-insert` | Suportado como um pseudônimo | — |
| evento `sf-editor-overlay-move` | `sf-composition-overlay-move` | Suportado como um pseudônimo | — |
| evento `sf-editor-overlay-change` | `sf-composition-overlay-change` | Suportado como um pseudônimo | — |
| evento `sf-editor-overlay-open` | `sf-composition-overlay-open` | Suportado como um pseudônimo | — |

#### `<sf-empty-state>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `heading` | `title` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-file-download>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `file-type` | `icon` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `sf-file-download-request` | `sf-download-file:click` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-file-download-request` | `sf-download-file-download` | Suportado como um pseudônimo | — |
| evento `sf-file-download-retry` | `sf-download-file-retry` | Suportado como um pseudônimo | — |
| evento `sf-file-download-request` | `sf-file-download-download` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `sf-file-download-request` | `sf-download-file-request` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `sf-file-download-cancel` | `sf-download-file-cancel` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |

#### `<sf-file-preview>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `kind` | `type` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `file-size` | `size` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `kind="auto"` | `kind="default"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `target=""" (default, same tab)"` | `target="_blank (default)"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `sf-file-preview-download` | `sf-file-preview:download` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-file-preview-detach` | `sf-file-preview:remove` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `file-name` | `name` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-file-upload>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `size="1/2"` | `size="1/3"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="3"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-file-upload-finished` | `sf-file-upload:complete` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-file-upload-attached` | `sf-file-upload:file-add` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-file-upload-completed` | `sf-file-upload:file-complete` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-file-upload-failed` | `sf-file-upload:file-error` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-file-upload-rejected` | `sf-file-upload:reject` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-file-upload-detach` | `sf-file-upload:remove` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-file-upload-retry` | `sf-file-upload:retry` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-file-upload-attach` | `sf-file-upload:select` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-form>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `fields[].width="short"` | `fields[].width="s"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `fields[].width="medium"` | `fields[].width="m"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |

#### `<sf-gallery>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `lightbox-class` | `root-class` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `dots-type="primary-container"` | `dots-type="primary-dark"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `dots-type="primary"` | `dots-type="primary-light"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="light"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="clear"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-inverse"` | `dots-type="dark"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `change` | `sf-change` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-gallery-closed` | `sf-close` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-gallery-opened` | `sf-open` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `backdrop-blur` | `blur` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| — | `modal-id` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `text` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `arrows` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `dots` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `thumbs` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `space-between` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `speed` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `button-type` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `button-size` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `dots-type` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `dots-size` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `thumbs-class` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `thumb-class` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `slide-class` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `inline-class` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `overlay` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `show-header` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `show-close` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `close-on-esc` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `close-on-overlay` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `preserve-scroll-gap` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `position` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `fullscreen` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `width` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `height` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `blur-type` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `overlay-class` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `close-class` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `surface-class` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `surface-padding` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `panel-class` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `header-class` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `body-class` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `content-class` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `footer-class` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |
| — | `getModal()` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2026-12-01 |
| — | `getInlineSlider()` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2026-12-01 |
| — | `getLightboxSlider()` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2026-12-01 |

#### `<sf-header-page>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| evento `sf-header-page-toggle` | `sf-page-header-star` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-header-page-toggle` | `sf-page-header-toggle` | Suportado como um pseudônimo | — |

#### `<sf-header-site>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `collapse <step> fit: a partir desse passo, a barra cabe na linha pela ordem de C372` | `collapse <step>: sf-menu agrupa as seções em “Mais” automaticamente; as ferramentas continuam inteiras` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `sf-header-site-open` | `sf-site-header-open` | Suportado como um pseudônimo | — |
| evento `sf-header-site-opened` | `sf-site-header-opened` | Suportado como um pseudônimo | — |
| evento `sf-header-site-close` | `sf-site-header-close` | Suportado como um pseudônimo | — |
| evento `sf-header-site-closed` | `sf-site-header-closed` | Suportado como um pseudônimo | — |

#### `<sf-help-mark>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| evento `sf-help-mark-opened` | `sf-help-mark-open` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-help-mark-closed` | `sf-help-mark-close` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-icon>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `type="outlined"` | `type="rounded"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `type="outlined"` | `type="sharp"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `type="outlined"` | `type="shape"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `data-sf-icon-scale="ladder" size="1/3"` | `size="1"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `data-sf-icon-scale="ladder" size="1/2"` | `size="2"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `data-sf-icon-scale="ladder" size="1"` | `size="3"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `data-sf-icon-scale="ladder" size="1/3"` (não há passo para 14 px nesta migração; o menor valor aplicável é 16 px) | `size="1/2"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `data-sf-icon-scale="ladder" size="1/3"` (não há passo para 12 px nesta migração; o menor valor aplicável é 16 px) | `size="1/3"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `data-sf-icon-scale="ladder" size="1/4"` (mantém 12 px) | `size="1/4"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |

#### `<sf-input>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `appearance` | `type` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `size="1/2"` | `size="1/3"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="3"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-field-reset` | `sf-field:reset` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `invalid` | `error` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `icon-start` | `left-icon` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `text-end` | `right-text` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-input-code>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `sf-input-code-completed` | `sf-code-input:complete` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-input-code-completed` | `sf-code-input-completed` | Suportado como um pseudônimo | — |
| `invalid` | `error` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-input-color>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| evento `sf-field-reset` | `sf-field:reset` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-input-country>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `fixed-country` | `multi-country="false"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `fixed-mask` | `use-country-masks="false"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `hide-code` | `show-code="false"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `eager-flags` | `lazy-flags="false"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |

#### `<sf-input-date>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `icon-start` | `left-icon` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `size` | `input-size` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `appearance` | `input-type` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `change` | `sf-datepicker-change` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `change` | `sf-change` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-input-image>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| evento `sf-input-image-attach` | `sf-image-field:select` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-input-image-detach` | `sf-image-field:remove` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-input-image-rejected` | `sf-image-field:reject` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-input-image-attach` | `sf-image-field-attach` | Suportado como um pseudônimo | — |
| evento `sf-input-image-detach` | `sf-image-field-detach` | Suportado como um pseudônimo | — |
| evento `sf-input-image-library` | `sf-image-field-library` | Suportado como um pseudônimo | — |
| evento `sf-input-image-rejected` | `sf-image-field-rejected` | Suportado como um pseudônimo | — |
| `invalid` | `error` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-input-lookup>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| evento `sf-input-lookup-create` | `sf-lookup-create` | Suportado como um pseudônimo | — |

#### `<sf-input-quantity>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| evento `sf-field-reset` | `sf-field:reset` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-input-quantity-remove` | `sf-quantity-remove` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `invalid` | `error` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-input-textarea>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `appearance` | `type` | Aceito para compatibilidade | — |
| evento `sf-field-reset` | `sf-field:reset` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `spell-check` | `spellcheck` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `invalid` | `error` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-language>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `labels="code"` | `compact` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `shrink="code": código e seta enquanto data-shrunk estiver ativo` | `o acionador do código nunca encolhe` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |

#### `<sf-list>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `sf-pagination appearance="more"` | `has-more` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| — | `requestMore()` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `moreFailed()` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `sf-list-load-more` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |

#### `<sf-list-attention>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `data-sf-density` | `size` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |

#### `<sf-list-description>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `.sf-list-description-empty em --sf-on-surface-not-set` | `.sf-list-description-empty na cor do rótulo` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |

#### `<sf-list-item>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `kind` | `type` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-list-item-open` | `sf-list-item-activate` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-list-timeline>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `data-sf-density` | `density` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |

#### `<sf-mail-library>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |

#### `<sf-menu>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `appearance="rail"` | `appearance="compact"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `sf-menu--rail` | `sf-menu--compact` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `first-level="rail"` | `appearance="rail"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `sf-menu-navigate` | `sf-menu:navigate` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-menu-toggle` | `sf-menu:toggle` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-menu-context>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `entries.status="danger"` | `entries.status="error"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `sf-menu-context-select` | `sf-context-menu-select` | Suportado como um pseudônimo | — |
| evento `sf-menu-context-change` | `sf-context-menu-change` | Suportado como um pseudônimo | — |
| evento `sf-menu-context-changed` | `sf-context-menu-changed` | Suportado como um pseudônimo | — |
| evento `sf-menu-context-reset` | `sf-context-menu-reset` | Suportado como um pseudônimo | — |
| evento `sf-menu-context-open` | `sf-context-menu-open` | Suportado como um pseudônimo | — |
| evento `sf-menu-context-opened` | `sf-context-menu-opened` | Suportado como um pseudônimo | — |
| evento `sf-menu-context-close` | `sf-context-menu-close` | Suportado como um pseudônimo | — |
| evento `sf-menu-context-closed` | `sf-context-menu-closed` | Suportado como um pseudônimo | — |
| evento `sf-menu-context-search` | `sf-context-menu-search` | Suportado como um pseudônimo | — |
| evento `sf-menu-context-tab` | `sf-context-menu-tab` | Suportado como um pseudônimo | — |
| — | `position` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | — |
| — | `tooltip` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | — |
| — | `tabs` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |

#### `<sf-modal>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `sf-modal--position-center` | `sf-modal--positon-center` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-left` | `sf-modal--positon-left` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-right` | `sf-modal--positon-right` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-inline-start` | `sf-modal--positon-inline-start` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-inline-end` | `sf-modal--positon-inline-end` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-top` | `sf-modal--positon-top` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-bottom` | `sf-modal--positon-bottom` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-modal-closed` | `modal:after-close` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-modal-minimized` | `modal:after-hide` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-modal-opened` | `modal:after-open` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-modal-expanded` | `modal:after-show` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-modal-close` | `modal:before-close` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-modal-minimize` | `modal:before-hide` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-modal-open` | `modal:before-open` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-modal-expand` | `modal:before-show` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-modal-content-upload` | `modal:before-content-upload` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-modal-content-uploaded` | `modal:after-content-upload` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `backdrop-blur` | `blur` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `minimizable` | `hide` | Suportado como um pseudônimo | 2026-12-01 |
| `dismissible` | `unclose` | Suportado como um pseudônimo | 2026-12-01 |

#### `<sf-pager>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `appearance="sf-wizard"` | `appearance="steps"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |

#### `<sf-pagination>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `appearance="field"` | `appearance="(none)"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `appearance="more"` | `top` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `sf-pagination-apply` | `sf-action-apply` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-pagination-action-change` | `sf-action-change` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-pagination-action-for-all-change` | `sf-action-for-all-change` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-pagination-count` | `sf-count-request` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-pagination-change` | `sf-page-change` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-pagination-size-change` | `sf-page-size-change` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-pagination-selection-clear` | `sf-selection-clear` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-pagination-load-more` | `sf-show-more` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| — | `bottom` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `top-class` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `bottom-class` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `pages-label` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `total-label` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `selected-label` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `selected-count` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `page-sizes` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `show-page-size` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `show-actions` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `actions` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `action` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `action-apply-text` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `show-action-for-all` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `action-for-all` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `action-for-all-label` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `actions-label` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `action-choose-label` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `actions-region-label` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `clear-selection-label` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-size-change` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-selection-clear` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-action-change` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-action-for-all-change` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-apply` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |

#### `<sf-popover>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `surface-role` | `role` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-profile-picker>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| evento `sf-profile-picker-select` | `sf-profile-select` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-profile-picker-create` | `sf-profile-create` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-profile-picker-rename` | `sf-profile-rename` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-profile-picker-delete` | `sf-profile-delete` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-profile-picker-reset` | `sf-profile-reset` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-progress-bar>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `status` | `tone` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="primary"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `text-position="top"` | `text-position="bottom"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `text-position="inline-end"` | `text-position="right"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |

#### `<sf-progress-ring>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="(sem estado)"` | `status="primary"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |

#### `<sf-progress-run>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `look="row"` | `look="compact"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |

#### `<sf-progress-scale>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `status` | `tone` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="primary"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-radio>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `invalid` | `error` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-resizer>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| evento `sf-resizer-resize` | `sf-resize` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-segmented>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `appearance="track"` | `appearance="segmented"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `appearance="buttons"` | `appearance="default"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `height` | `spacing` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `change` | `sf-button-group-change` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `spacing` | `tightness` | Suportado como um pseudônimo | — |

#### `<sf-settings>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `cabeçalho = busca (48 / 40 / 40), fechar na coluna das caixas de seleção` | `cabeçalho 45 / 41 / 37, fechar 8 px após as caixas de seleção` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |

#### `<sf-skeleton>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `kind` | `variant` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-slider>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `dots-type="primary-container"` | `dots-type="primary-dark"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `dots-type="primary"` | `dots-type="primary-light"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="light"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="clear"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-inverse"` | `dots-type="dark"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `change` | `sf-slide-change` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-slider-range>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `value-display` | `label="none\|text\|tooltip"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `precision` | `decimals` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `change` | `sf-range-slider-change` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `change` | `onSliderChange` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `prefix-text` | `prefix` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| — | `text-position` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | — |

#### `<sf-sortable>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| evento `sf-sortable-move` | `sf-sortable-intent` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-spinner>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `kind` | `variant` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `size` | `width` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `size` | `height` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `size` | `stroke-width` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `size` | `dot-radius` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `kind="arc"` | `kind="breathing"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `kind="arc"` | `kind="comet"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `kind="arc"` | `kind="dots"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |

#### `<sf-steps>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `items.state="done"` | `items.state="completed"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `items.state="ahead"` | `items.state="default"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `items="items as JSON [{label, state}]"` | `items="label::flag\|label"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `items[i].state = "error"` | `error-step` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `sf-steps-change` | `sf-step-change` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| — | `separator-icon` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | — |

#### `<sf-switch>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| evento `sf-field-reset` | `sf-field:reset` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-tabs>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `type="underline"` | `type="full"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `scheme="(none)"` | `scheme="outline"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `scheme="(none)"` | `scheme="link"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `sf-tabs-change` | `sf-tab-change` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| — | `scheme` | Aposentado: não tem efeito, logado no `SF.deprecations` | 2027-01-01 |

#### `<sf-tag>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `kind` | `type` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status` | `type` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `kind="default"` | `kind="quantity"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `height` | `spacing` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `sf-tag--appearance-outline` | `sf-tag--appearance-surface` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| `kind="checkbox"` | `kind="(none) as a toggle"` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `sf-tag-close` | `close` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-tile-metric>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-toast>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `status` | `type` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="default"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `status="info"` | `status="primary"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `sf-toast--neutral` | `sf-toast--default` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `sf-toast--info` | `sf-toast--primary` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-tooltip>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `appearance` | `type` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-tree>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `selection="one"` | `selection="single"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `selection="many"` | `selection="multiple"` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-tree-select` | `sf-tree-selection-change` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-tree-move` | `sf-tree-records-drop` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-tree-attach` | `sf-tree-files-drop` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-tree-open` | `sf-tree-item-click` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-tree-toggle` | `sf-tree-item-toggle` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-tree-item>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `kind` | `type` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| evento `sf-tree-item-open` | `sf-tree-item-click` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |
| `label` | `text` | Aceito; o uso é registrado em `SF.deprecations` | 2026-12-01 |

#### `<sf-view>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| `columns[].list` | `list-roles` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `sf-view-tree` | `sf-table-tree-intent` | Suportado como um pseudônimo | — |
| evento `sf-view-open` | `sf-data-view-open` | Suportado como um pseudônimo | — |
| evento `sf-view-deleted` | `sf-data-view-deleted` | Suportado como um pseudônimo | — |
| evento `sf-view-answer` | `sf-data-view-answer` | Suportado como um pseudônimo | — |
| evento `sf-view-state` | `sf-data-view-state` | Suportado como um pseudônimo | — |
| evento `sf-view-tree` | `sf-data-view-tree` | Suportado como um pseudônimo | — |
| evento `sf-view-files-drop` | `sf-data-view-files-drop` | Suportado como um pseudônimo | — |
| evento `sf-view-save` | `sf-data-view-saved-view-intent` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `sf-view-save` | `sf-view-saved-view-intent` | Aceito; o uso é registrado em `SF.deprecations` | 2027-01-01 |
| evento `sf-view-list-open` | `sf-data-view-list-open` | Suportado como um pseudônimo | — |

#### `<sf-view-properties>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| evento `sf-view-properties-delete` | `sf-property-view-delete-record` | Suportado como um pseudônimo | — |
| evento `sf-view-properties-open` | `sf-property-view-open-record` | Suportado como um pseudônimo | — |
| evento `sf-view-properties-close` | `sf-property-view-close` | Suportado como um pseudônimo | — |
| evento `sf-view-properties-open-full` | `sf-property-view-open-full` | Suportado como um pseudônimo | — |
| evento `sf-view-properties-saved` | `sf-property-view-saved` | Suportado como um pseudônimo | — |
| evento `sf-view-properties-failed` | `sf-property-view-failed` | Suportado como um pseudônimo | — |
| evento `sf-view-properties-open` | `sf-property-view-open` | Suportado como um pseudônimo | — |
| evento `sf-view-properties-delete` | `sf-property-view-delete` | Suportado como um pseudônimo | — |
| evento `sf-view-properties-created` | `sf-property-view-created` | Suportado como um pseudônimo | — |
| evento `sf-view-properties-cancel` | `sf-property-view-cancel` | Suportado como um pseudônimo | — |
| evento `sf-view-properties-state` | `sf-property-view-state` | Suportado como um pseudônimo | — |
| evento `sf-view-properties-address-copy` | `sf-property-view-address-copy` | Suportado como um pseudônimo | — |
| evento `sf-view-properties-favourite` | `sf-property-view-favourite` | Suportado como um pseudônimo | — |
| — | `unplaced-hint-text` | Aposentado: não tem efeito, logado no `SF.deprecations` | — |
| — | `panel-width` | Legado: leu para a compatibilidade, logou em `SF.deprecations` | 2027-01-01 |

#### `<sf-view-table>`

| Nome | Nome anterior | Estado | Remover depois |
|:---|:---|:---|:---|
| evento `sf-view-table-select` | `sf-port-output` | Suportado como um pseudônimo | — |
| evento `sf-view-table-apply` | `sf-table-action-intent` | Suportado como um pseudônimo | — |
| evento `sf-view-table-save` | `sf-table-column-settings-change` | Suportado como um pseudônimo | — |
| evento `sf-view-table-create` | `sf-table-create-intent` | Suportado como um pseudônimo | — |
| evento `sf-view-table-query` | `sf-table-query-intent` | Suportado como um pseudônimo | — |
| evento `sf-view-table-refresh` | `sf-table-retry` | Suportado como um pseudônimo | — |
| evento `sf-view-table-expand` | `sf-table-tree-toggle` | Suportado como um pseudônimo | — |
| evento `sf-view-table-load-more` | `sf-table-tree-more` | Suportado como um pseudônimo | — |
| evento `sf-view-table-move` | `sf-table-rows-reorder` | Suportado como um pseudônimo | — |
| evento `sf-view-table-save` | `sf-table:column-settings-change` | Suportado como um pseudônimo | — |
| evento `sf-view-table-save` | `onColumnSettingsChange` | Suportado como um pseudônimo | — |
| evento `sf-view-table-search-change` | `onSearchEnd` | Suportado como um pseudônimo | — |
| evento `sf-view-table-template-save` | `onTemplateSave` | Suportado como um pseudônimo | — |
| evento `sf-view-table-filter-change` | `onFilterUpdate` | Suportado como um pseudônimo | — |
| evento `sf-view-table-select` | `sf-table-select` | Suportado como um pseudônimo | — |
| evento `sf-view-table-apply` | `sf-table-apply` | Suportado como um pseudônimo | — |
| evento `sf-view-table-save` | `sf-table-save` | Suportado como um pseudônimo | — |
| evento `sf-view-table-column-settings-reset` | `sf-table-column-settings-reset` | Suportado como um pseudônimo | — |
| evento `sf-view-table-create` | `sf-table-create` | Suportado como um pseudônimo | — |
| evento `sf-view-table-filter-change` | `sf-table-filter-change` | Suportado como um pseudônimo | — |
| evento `sf-view-table-query` | `sf-table-query` | Suportado como um pseudônimo | — |
| evento `sf-view-table-refresh` | `sf-table-refresh` | Suportado como um pseudônimo | — |
| evento `sf-view-table-search-change` | `sf-table-search-change` | Suportado como um pseudônimo | — |
| evento `sf-view-table-sort-change` | `sf-table-sort-change` | Suportado como um pseudônimo | — |
| evento `sf-view-table-template-delete` | `sf-table-template-delete` | Suportado como um pseudônimo | — |
| evento `sf-view-table-template-save` | `sf-table-template-save` | Suportado como um pseudônimo | — |
| evento `sf-view-table-template-select` | `sf-table-template-select` | Suportado como um pseudônimo | — |
| evento `sf-view-table-toolbar-action` | `sf-table-toolbar-action` | Suportado como um pseudônimo | — |
| evento `sf-view-table-reference-open` | `sf-table-reference-open` | Suportado como um pseudônimo | — |
| evento `sf-view-table-expand` | `sf-table-expand` | Suportado como um pseudônimo | — |
| evento `sf-view-table-load-more` | `sf-table-load-more` | Suportado como um pseudônimo | — |
| evento `sf-view-table-rows-drag` | `sf-table-rows-drag` | Suportado como um pseudônimo | — |
| evento `sf-view-table-move` | `sf-table-move` | Suportado como um pseudônimo | — |
| evento `sf-view-table-cell-set` | `sf-table-cell-set` | Suportado como um pseudônimo | — |
| evento `sf-view-table-view-change` | `sf-table-view-change` | Suportado como um pseudônimo | — |
| evento `sf-view-table-window` | `sf-table-window` | Suportado como um pseudônimo | — |

## Veja também

- O [Na página](/pt-br/guide/smart-components/page/) explica como ouvir eventos no elemento.
- O [Dados do servidor](/pt-br/guide/smart-components/data/) descreve respostas e estados de dados dos host.
- [Verificações](/pt-br/guide/smart-components/quality/) cobre a validação do nome.
