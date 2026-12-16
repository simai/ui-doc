---
title: "Dados do servidor"
description: "Conecte componentes a uma porta do aplicativo: adaptador gerado, porta na compilação ou no elemento, primeira resposta e revalidação silenciosa, dados sem solicitação, fonte de dados e páginas, dados da página por data-sf-source, respostas e cancelamento, sete estados de dados, alterações e versões, fluxos e contagens aproximadas «~N»."
---

# Dados do servidor

Os dados pertencem ao aplicativo que hospeda o componente: por exemplo, Larena, uma solução Bitrix ou um aplicativo de chat. O componente solicita operações usando verbos do vocabulário do Framework. Um adaptador gerado converte essas operações em solicitações à porta do aplicativo.

## Porta

Um componente que comunica com um hospedeiro declara a sua porta:

```json
"port": {"id": "simai.dataview-port", "version": "1.14",
         "contract": "contracts/ports/simai.dataview-port/1.14.0/port.json"}
```

- Ações usam verbos de vocabulário como `refresh`, `save`, `delete` e `load-more`.
- **A compilação gera um adaptador por porta.** O adaptador traduz verbos e suas cargas úteis em intenções de porta, fornecendo `sequence`, o objeto `query`, `revisions` pelo ID de registro e `action_id`. Ele traduz as respostas de porta de volta para respostas de vocabulário.
- O adaptador manipula toda a construção do pedido de porta para o componente.
- A página passa a porta através da ação base `connect-port {port}`. Cada elemento inteligente expõe-a através do `connectPort(port)` e armazena a porta na instância.

```js
const orders = document.querySelector('#orders');
orders.connectPort({ port: window.app.dataViewPort });
```

### Portas dentro de composições

O tempo de execução manipula o `connect-port` numa montagem. O conjunto armazena o porto e passa-o a cada parte descendente cujo manifesto declara o mesmo porto `id`, em qualquer profundidade. As partes adicionadas mais tarde também recebem-o, incluindo papéis por registro, peças restauradas pelo `if`, e as partes começaram quando um contêiner se abriu.

- A página passa cada porta uma vez, para a montagem de nível superior.
- Uma parte que nunca recebe seu port retorna `unavailable` com razão `port-not-connected`.
- Regra lê operar em dados. A propagação do porto ocorre fora das regras.

O teste de tela do administrador tem quatro partes com portas aninhadas em um ou dois níveis dentro dos conjuntos. Sem propagação, a página precisará conectar cada parte individualmente.

Os nomes de intenções de porta permanecem parte do contrato versado com o servidor. Renamar um para combinar com um verbo de vocabulário exigiria uma nova versão principal de porta.

### Porta declarada em um elemento

Uma lista normalmente espera que seu código seja carregado antes de solicitar dados do hospedeiro. Em uma página fria, isso pode demorar vários segundos, com a resposta da porta chegando mais tarde. Se a página conhece o pedido inicial da lista, declare a porta diretamente dentro do elemento usando uma ilha JSON:

```html
<sf-view id="list" aria-label="Catálogo">
  <script type="application/json" data-sf-port>{
    "port": "simai.dataview-port",
    "version": "1.12.0",
    "url": "/admin/catalog/port",
    "capabilities": ["row-actions", "count-on-request"],
    "first": {"intent": "query.change",
              "payload": {"query": {"filters": {}, "search": "", "sort": [], "page": 1, "per_page": 20}}}
  }</script>
  …estado inicial do elemento…
</sf-view>
```

| Campo | Finalidade |
|:---|:---|
| `port` | ID de porta necessário. |
| `version` | Versão de porta. O elemento rejeita versões que não suporta. |
| `url` | URL da porta para o transporte padrão: um `POST {intent, payload, page}` de mesma origem com cookies e uma resposta JSON. Sem `url`, o registro da página do porto fornece a porta. |
| `capabilities` | O elemento pode ser mostrado antes de receber uma resposta, por isso o primeiro renderização já tem os controles finais. |
| `first` | O elemento .s primeira chamada como `{intent, payload}`, omitindo `sequence` e `reason`. Para um transporte específico do produto, `body` fornece o corpo de solicitação como- é. |
| `connect` | Defina para `false` para que o Core inicie a chamada e deixe o próprio adaptador da página. |
| `csrf` | Com o `"meta:<name>"`, envia o conteúdo do `<meta name="<name>">` no cabeçalho do `X-CSRF-TOKEN`. |

O Core usa o `SF.EarlyPort` para lidar com a declaração:

1. **Enviar a primeira chamada assim que o Core correr.** Para os elementos na página inicial, a chamada começa por DOMContentLoaded, antes de qualquer código de componente. O Loader lê elementos adicionados mais tarde quando os encontrar.
2. **Conecte a porta.** Uma vez definido o elemento, o Core passa a porta através do `connect-port` na mesma tarefa. Isto não requer código de página. O Core deixa uma conexão existente fornecida por página no local.
3. **Deslive a resposta inicial uma vez.** O primeiro chamado do elemento com essa intenção recebe o resultado inicial apenas se o ID da porta, versão, intenção e correspondência de carga útil, a chamada começou há menos de 10 segundos, e a página não foi restaurada do cache de back/ forward. A comparação da carga útil ordena as chaves e ignora `sequence` e `reason`. Caso contrário, o elemento faz seu pedido normal e aborta qualquer chamada inicial ainda no voo. Uma chamada inicial falhada é reativada e nunca conta como falha de elemento.
4. **Carregue este elemento primeiro.** O Loader prioriza a sua regra, as suas partes aninhadas e as suas dependências. A base define-as em um lote separado.

A ilha permanece no DOM para que o elemento possa ler as capacidades e a solicitação inicial. JSON inválido, um `port` faltando ou um `url` não- string produz um aviso de console. O elemento então espera pela página para conectar uma porta.

**Declare apenas um pedido que a página conhece.** Corresponde ao tamanho da página mostrado pela paginação e ao tipo e filtros das lojas do servidor para o usuário. Se uma preferência existir apenas no navegador, como um tamanho de página em `localStorage`, omitir o `first`. Um desvio custa um pedido extra, mas nunca mostra linhas de uma consulta diferente. No ambiente de teste, as linhas apareceram 0.3– 0.7 segundos antes em fast-4G com 4× CPU torcendo, usando um único pedido do host.

Um produto com seu próprio transporte mantém o adaptador. Defina o `"connect": false` na ilha e suministre `first.body` e `"csrf"` conforme necessário. O Core inicia a chamada. Antes de enviar um pedido, o adaptador verifica se há uma resposta precoce:

```js
SF.EarlyPort.register('simai.dataview-port', adapter); // uma ilha sem URL usa esta porta

const early = SF.EarlyPort.take({port, version, url, intent, payload});
const answer = (early && await early) || await post(intent, payload);
```

Para detalhes de implementação, consulte o `docs/developer/early-port.md` no simai/ui-source.

### Primeira resposta e revalidação em segundo plano

A página pode incluir a primeira resposta da lista no HTML como uma ilha do `first-answer` no `sf-view`, usando o formato de resposta do port. A lista funciona mesmo antes da porta se conectar.

- **As capacidades estão disponíveis antes da resposta** através da declaração de porto ou `capabilities` junto com o `first-answer`. O primeiro renderização tem a disposição final, por isso a revalidação não reconstrui a barra de ferramentas ou linhas.
- **A revalidação repete o pedido incorporado pela página.** Usa a consulta original em vez de reconstruí-la a partir da resposta.
- **Uma resposta inalterada deixa o DOM intacto.** O componente compara versões, ou compara registros, contagem e colunas quando as versões estão ausentes.
- **Uma atualização de resposta diferente só mudou os registros**, correspondendo com o `id` em um quadro. O bloco permanece montado, sem esqueleto intermediário.
- **Procuras e filtros preservam o bloco de registro da altura** enquanto esperam. Os registros anteriores são diminuídos e marcados com `aria-busy`. O conteúdo muda então em um quadro.

A inserção da primeira resposta aumenta o tempo para o primeiro byte se o servidor precisa buscá-la. Um pedido de 400 ms adiciona 0.4 segundos. Quando o servidor ainda não tiver a resposta, declarar que a porta pode entregar as mesmas linhas mais cedo. Na página de armazenamento do Larena, render-se durante a revalidação aumentou a mudança de layout de 0.13 para 0.32. A revalidação de fundo elimina essa mudança adicional.

**Dados não solicitados.** Uma porta pode empurrar um bloco de resposta, uma nova mensagem ou progredir numa tarefa de longa duração. O adaptador entrega-o ao componente que contém a porta. O componente escreve os seus valores e reporta a atualização através dos eventos do stream descritos abaixo. O evento `change` está reservado para ações do usuário. Cada impulso inicia uma rota com uma cadeia vazia de causas.

## Fonte dos dados

Numa montagem, a parte atribuída ao papel `source` fornece dados. Os exemplos usam o nome ilustrativo `sf-source`. Esta rótulo não é enviada. A parte leva o `collection`, `query`, `filters`, `sort`, `page` e `page-size`, que consulta o hospedeiro através do porto, aplica apenas a resposta mais recente (`concurrency: latest` para leituras), e calcula o estado dos dados. Emite eventos para dados não solicitados e atividade de transmissão.

| Valor de fonte | Tecla de montagem | Significado |
|:---|:---|:---|
| `items` | `items` | Registros. |
| `total` | `total` | Contagem de registros. Um valor de `null` significa que ainda não foi contado. |
| `total-exact` | `total-exact` | `false` se o `total` for aproximado. |
| `has-more` | `has-more` | Se há mais registros disponíveis. O código de origem calcula este valor. |
| `state` | `state` | Estado dos dados. |
| `message`, `reason` | `message`, `reason` | Mensagem de hospedagem e código de motivo para qualquer resposta diferente do `applied`. |

- O `page` é um número de página baseado em um só e o `page-size` é o número de registros por página. Ambos são números, como fornecido pelo `sf-pagination`. A paginação baseada no cursor lê a chave de registro `cursor`.
- `sort` é uma lista de `[{key, direction}]`, com a coluna primária primeiro, como retornado pela porta de visualização de dados.
- Uma nova consulta mantém a página atual, a menos que uma regra retorne a lista para a página um.

Um componente sem o efeito secundário `network` não faz chamadas de rede. Ele recebe dados através de uma porta de fonte ou hospedagem.

## Dados da página: `data-sf-source`

Listas e busca podem obter dados por conta própria, sem código na página: o atributo `data-sf-source` nomeia a fonte no servidor, e o componente a lê no Formato de dados do SIMAI Framework (`sf.data` 1.0). Isso funciona em [`sf-list`](/pt-br/smart/content/list/), [`sf-list-feed`](/pt-br/smart/content/list-feed/), [`sf-pagination`](/pt-br/smart/navigation/pagination/), [`sf-tree`](/pt-br/smart/navigation/tree/), [`sf-menu`](/pt-br/smart/navigation/menu/), [`sf-gallery`](/pt-br/smart/content/gallery/) e [`sf-search`](/pt-br/smart/composite/search/).

```html
<meta name="sf-data-endpoint" content="/data">

<sf-list id="orders" label="Pedidos" data-sf-source="orders"></sf-list>
<sf-pagination data-sf-for="orders" page-size="20"></sf-pagination>
```

- **Endereço do servidor**: o atributo `data-sf-endpoint` do elemento; caso contrário, o `<meta name="sf-data-endpoint">` da página. As solicitações são enviadas por `POST` para esse endereço.
- **O código de dados só é carregado pelo atributo.** Uma página sem `data-sf-source` não o baixa e é renderizada como antes; dados passados por propriedades e métodos funcionam como antes.

### Primeira porção na página

O servidor pode imprimir a primeira resposta diretamente no elemento, como uma ilha `<script type="application/json" data-sf-data>`. Ela contém a solicitação, sua chave `request_key`, a resposta e a descrição da fonte. O componente usa a ilha uma única vez, no lugar da primeira solicitação com a mesma chave, e não envia nada. A ilha é apenas lida como JSON e nunca executada; o componente lê somente a própria ilha: dentro de si ou aquela cujo id é indicado em seu `data-sf-data`.

```html
<sf-list label="Mensagens" data-sf-source="letters" data-sf-endpoint="/data">
  <script type="application/json" data-sf-data>
    {"request_key": "sq1:…", "request": {"format": "sf.data/1.0", "op": "read", "source": "letters"},
     "response": {"format": "sf.data/1.0", "answer": "applied", "locale": "ru",
       "records": [{"id": "m1", "subject": "Fatura de dezembro", "from": "Contabilidade"}],
       "schema": {"revision": "s1", "fields": {"subject": {"type": "string"}, "from": {"type": "string"}}},
       "view": {"title_field": "subject", "columns": [{"field": "from", "role": "caption"}]},
       "page": {"size": 20, "has_more": false}, "echo": {"page": {"size": 20}},
       "cache": {"key": "sd1:…", "tags": ["src:letters"], "scope": "public"}}}
  </script>
</sf-list>
```

O servidor calcula `request_key` pelas regras do formato; uma lista cuja chave da primeira leitura é diferente não usa a ilha e consulta o servidor.

### Qual campo exibe o quê

Um registro da fonte vira linha, item de menu, nó de árvore ou bloco conforme os papéis: `title` é o título, `link` o endereço, `image` a imagem, além de `caption`, `icon`, `badge` e `description`.

- A própria fonte define os papéis em sua visualização (`view.title_field`, `view.columns[].role`).
- Sem visualização, o endereço é o primeiro campo do tipo `url`, a imagem é o primeiro campo do tipo `file` e o título é o primeiro campo do tipo `string`.
- A página substitui qualquer papel com o atributo `data-sf-fields="title:name link:url image:photo"`. Um papel com um campo que não existe no esquema é ignorado.

### Paginação ao lado da lista

Um `sf-pagination` com `data-sf-for="<id>"` acompanha a fonte do elemento com esse id: mostra as páginas dele, e a navegação, "Mostrar mais" e a troca do tamanho da página leem a mesma fonte. A primeira leitura dessa lista é a página da paginação: seu `page-size` e sua página atual. Uma nova consulta leva a paginação de volta à primeira página. Um elemento com seu próprio `data-sf-source` não lê o atributo `data-sf-for`.

### Estados da primeira leitura

| Situação da fonte | O que aparece |
|:---|:---|
| Primeira página a caminho | Indicador de carregamento no lugar do estado vazio: esqueleto de linhas no `sf-list`, linha com spinner no feed, menu, árvore e galeria; o componente tem `aria-busy` |
| Resposta sem registros | O [estado vazio](#estado-vazio) normal, não um erro |
| Fonte indisponível (`unavailable`, falha de rede) | Erro "Não foi possível carregar …" com o botão "Tentar novamente" |
| Sem acesso (`forbidden`) | "Sem acesso", sem nova tentativa |
| Outra recusa | Mensagem do servidor, sem nova tentativa |
| Falha quando os registros já estão exibidos | Os registros permanecem, o novo conteúdo não é exibido |

"Tentar novamente" mostra o carregamento outra vez e lê a mesma solicitação. O componente informa o clique com o evento `<tag>-retry`; a fonte `data-sf-source` repete a leitura sozinha, e sem ela o host repete a solicitação. Cancelar o evento mantém o erro.

Os mesmos estados estão disponíveis sem fonte: o host ativa o carregamento com a configuração `loading` e o erro com o método `loadFailed({kind, text})`, em que `kind` é `error` (com "Tentar novamente"), `no-access` ou `refused` (mensagem `text`). Os dados seguintes (`setItems`, `items`) removem o erro.

O `sf-pagination` sem dados não renderiza páginas: ele não as conhece, e um palpite mostraria uma página inexistente. Se acompanha outro elemento, é esse elemento que mostra o erro e "Tentar novamente".

### Busca a partir de uma fonte

Um `sf-search` com `data-sf-source` responde por conta própria a partir da fonte, se a página não conectou sua própria porta:

- as palavras digitadas são enviadas como `query.search`, e uma resposta atrasada é descartada;
- um registro vira resultado pelos mesmos papéis: `title`, `link`, `image`, `caption` (caminho), `description` (trecho de texto), `icon`, `badge`;
- o tipo de resultado é o campo do papel `kind` (`data-sf-fields="kind:type"` ou o papel na visualização da fonte); caso contrário, o campo `kind` do tipo `string` ou `enum`;
- se a fonte indica que há mais registros, a linha "Todos os resultados" leva ao endereço `data-sf-more` com a consulta `q=`;
- os grupos de filtro aparecem somente quando a fonte oferece suporte a `aggregate` e a página nomeia o campo de grupo com o atributo `data-sf-scope-field`;
- as buscas recentes ficam nas configurações pessoais da fonte (`search_recent`) se a fonte oferece suporte a `settings`; caso contrário, no mesmo lugar que nas fontes de busca integradas.

A busca a partir de uma fonte não tem consultas frequentes, correção de erros de digitação, pré-visualização nem comandos: para isso é preciso uma porta de busca própria ([Fonte de resultados própria](/pt-br/smart/composite/search/#fonte-de-resultados-personalizada)).

## Respostas do aplicativo

O hospedeiro retorna uma das quatro respostas a cada pedido.

| Resposta | Significado | Estado HTTP da Larena |
|:---|:---|:---|
| `applied` | A operação foi bem- sucedida. | 200 |
| `conflict` | O registro mudou. A resposta fornece a sua versão atual. | 409 |
| `refused` | Permissão negada ou dados inválidos. A resposta dá um motivo. | 422 |
| `unavailable` | O hospedeiro não respondeu ou a capacidade está indisponível. | Outros status, como 503 |

A fonte traduz as respostas do host em estados de dados. As comparações de razões tratam os hífens e sublinha como equivalentes. Por exemplo, `access-denied` e `access_denied` representam a mesma razão porque o host de referência e a Larena usam separadores diferentes.

O lado de espera registra localmente um quinto resultado:

- **`cancelled`** significa que o usuário parou de esperar, uma nova execução substituiu a atual ou a instância foi removida da página. Cancelamento pula `otherwise` e deixa o estado da lista inalterado.
- O lado de espera também fornece dois códigos de razão: `busy` com `refused` quando `drop` descarta um pedido durante uma execução anterior, e `timeout` com `unavailable` quando a espera excede o seu `timeout`.

## Sete estados dos dados

O estado de dados é sempre um dos `idle`, `loading`, `ready`, `empty`, `error`, `refused`, ou `unavailable`. O componente mostra cada estado em si.

| Resposta do hospedeiro | Estado |
|:---|:---|
| `applied` com registros | `ready` |
| `applied` sem registros | `empty` |
| `refused` sem motivo ou motivo de acesso (`forbidden`, `access_denied`, `scope_denied`, `*_access_denied`, `*_scope_denied`) | `refused` |
| `refused` com outra razão, como `query_invalid`, `sort_invalid`, `settings_invalid` ou `view_unknown` | `error` com o hospedeiro `message`. A barra de ferramentas e a consulta permanecem disponíveis. |
| `unavailable` (`collection_unavailable`, `capability-not-provided`) | `unavailable` |
| Falha na rede ou HTTP 5xx | `error` |

:::diagram {engine=mermaid title="Um pedido entra no carregamento, então a resposta do hospedeiro seleciona um de cinco estados. Um novo pedido ou tentativa retorna ao carregamento."}
flowchart LR
    idle(["idle"]) -- "solicitação" --> loading(["loading"])
    loading --> ready(["ready: registros disponíveis"])
    loading --> empty(["empty: nenhum registro"])
    loading --> refused(["refused: acesso negado"])
    loading --> error(["error: solicitação inválida ou falha"])
    loading --> unavailable(["unavailable: o aplicativo não respondeu"])
:::

- `idle` significa que nenhum pedido foi feito. `loading` significa que o componente está esperando por uma resposta.
- .Loading more. combina `has-more` com uma operação `load-more` em andamento.
- Se o acesso a uma conversa aberta for revogado, o `refused` também limpa o traçado e os itens não enviados no formato de alimentação e no compositor de mensagens.

### Estado vazio

Quando uma resposta chega sem nada para exibir, os componentes de dados usam o mesmo bloco [estado vazio](/pt-br/smart/feedback/empty-state/), `<sf-empty-state>`. Um esqueleto aparece enquanto o pedido está pendente. Uma vez que a resposta chega, registra ou um estado vazio substituí-lo. O componente seleciona a razão da resposta do host e da pesquisa e filtros atuais. O aplicativo não precisa de configuração extra.

| Estado dos dados | Razão (`kind`) | Ação |
|:---|:---|:---|
| `refused` | `no-access` | Nenhum |
| `error`, `unavailable` | `error` |. Retest Repetir repete o pedido. |
| `empty` com uma pesquisa ativa ou filtros | `nothing-found` | .Clear Search, .Clear Filters, ou .Clear Search and filters, .Clear Search, dependendo do que estiver ativo. |
| `empty` sem uma pesquisa ou filtros | `no-data` |. Crie se o aplicativo permitir a criação. |

- **Layout completo.** As tabelas, painéis e páginas completas usam um ícone, título, explicação e ações. O tamanho segue o hospedeiro. O título é um nível três semântico por padrão. Defina o `heading-level` para mudá-lo.
- **Layout compacto.** Menus, suspensões e resultados de pesquisa usam `layout="inline"` ou `size="1/3"`. O layout leva uma linha na altura de um controle tamanho-1/2, sem título e no máximo uma conexão de ação. Para um `listbox` ou `menu`, coloque-o fora do elemento lista, para que a navegação da tecla seta o ignore.
- As strings padrão seguem o idioma da página, por exemplo .Nada aqui ainda, .Nada encontrado, .Acesso negado, e .Couln.
- Os leitores de tela anunciam. Nada encontrado e erros educadamente. Um erro após uma ação do usuário é anunciado imediatamente (`role="alert"`). Os componentes que manipulam seus próprios anúncios configuram o `live="off"` no estado vazio.

## Alterações e conflitos

As mutações recebem as mesmas quatro respostas: `applied`, `conflict`, `refused` ou `unavailable`.

**Mutações** são verbos que mudam os dados do hospedeiro: `save`, `delete`, `create`, `rename`, `archive`, `restore`, `move`, `apply`, `submit`, `retry`, `attach`, `detach`, `answer`, `rate`, e `read`. Outros verbos recuperam dados ou agem localmente. Nunca use o `concurrency: latest` para uma mutação. O hospedeiro pode já ter aplicado a mudança quando o pedido é abortado.

- Cada mutação inclui o registro `revision` para comparação e troca. Os reexames mantêm a revisão **original**. As mutações em massa enviam o `revisions` pelo ID de registro.
- O `client-key` é o identificador estável da mutação. A repetição com a mesma chave identifica a mesma mutação. A fonte gera a chave.
- **Uma revisão por registro.** As seções compartilham a revisão de registro. O `group.load` retorna a revisão completa do registro, e o `group.save` compara-se com ela. Salvar contra uma revisão antiga retorna o `conflict` com o atual. A porta `simai.property-view-port` e o conjunto `view` `sf-view-properties` seguem este contrato. Para um host sem `group-load`, o componente usa o `record.load` uma vez por revisão. Veja o [Uma seção de registro](/pt-br/guide/smart-components/first-paint/#uma-seção-de-registro).
- Uma resposta `conflict` inclui a revisão atual. Se a porta omite, como a porta de visualização de dados 1.12 faz, a fonte recarrega a lista.
- Um conflito a granel inclui o `conflicts [{id, current-revision}]`. Uma contagem alterada é reportada no `current-total`. A Larena envia o `conflicts` como um objeto `{id: revision}`. A fonte aceita qualquer dos formulários.
- Uma resposta `refused` com `confirm_required` inclui `confirm {summary, digest}`. Após a resposta do papel `confirm`, tente novamente a mutação com `confirm: <digest>`. Isto também se aplica ao volume `apply`.

## Dois formatos de resposta

A fonte aceita os dois formatos de resposta usados pelas portas:

```json
{"answer": "applied", "reason": null, "message": null,
 "data": {"records": [], "total": 1240, "total_exact": false, "has_next": true, "next_cursor": null}}
```

```json
{"answer": "conflict", "record": {"id": "42"}, "revision": "7", "errors": [], "reason": "stale", "message": "Registro alterado"}
```

A porta de visualização de dados usa o primeiro formato. A porta de visualização de propriedades usa o segundo formato plano. As solicitações de visualização de dados incluem `sequence` e um objeto `query`, ambos preenchidos pelo adaptador.

## Fluxos

A transmissão de respostas de IA, uploads de arquivos e tarefas de longa duração compartilham um ciclo de vida. O componente que mantém a porta emite os seguintes eventos. Cada um carrega o registro `id`.

| Evento | Marca | Significado |
|:---|:---|:---|
| `begun {id}` | Iniciado | O fluxo começou. A bandeira do registro `growing` é verdadeira. |
| `chunk {id, …}` | Chunk | Mais texto chegou, ou um upload ou tarefa relatado `done` e `total`. |
| `completed {id}` | Concluído | O fluxo completo terminou com sucesso. |
| `failed {id, reason, message}` | Falha | O fluxo terminou com um erro. |
| `cancelled {id}` | Cancelado | O usuário parou o fluxo ou o escopo de instância terminou. |

:::diagram {engine=mermaid title="Um fluxo inicia, recebe pedaços e termina exatamente uma vez completado, falhado ou cancelado"}
flowchart LR
    start(["begun"]) --> growing["Recebendo partes, com growing igual a true"]
    growing -- "completed" --> done["Concluído"]
    growing -- "failed" --> failed["Falhou"]
    growing -- "cancelled" --> cancelled["Cancelado"]
:::

- O evento inicial é o `begun`. O elemento base já usa o `started` para significar que a montagem iniciou esse elemento.
- Exatamente um dos `completed`, `failed` ou `cancelled` termina o fluxo e define o `growing` para falso. A lista permanece `ready` em toda a parte. O registro crescente está marcado com o `aria-busy`.
- Uma ação como `submit` ou `attach` responde quando o fluxo começa. Regras que dependem do seu final output para `completed`, `failed` ou `cancelled`.
- O `cancel {id}` pede ao host para parar de produzir dados. Se o host não tiver esta capacidade, o componente para de esperar, ignora os fragmentos subsequentes e termina o fluxo localmente com o `cancelled`.
- Cada pedaço faz um registro por ID. A revisão do registro aumenta com cada pedaço, ou a lista declara `changes: content`. Veja [Conjuntos grandes de registros](/pt-br/guide/smart-components/entries/#conjuntos-grandes-de-registros).
- Cada pedaço entrante começa a sua própria vez.

**Chat.** O chat distingue a espera por uma resposta assistente de gerar. `stop {conversation, id?}` significa ‡stop wait.. Depois do `applied`, o código de origem para de exibir novos pedaços, o registro recebe `wait: stopped`, e o stream termina localmente com `cancelled`. O servidor ainda pode terminar de gerar a resposta. Para parar a geração, solicite o `cancel {id}` através da capacidade da porta `reply-cancel`. O campo `wait` aceita `delayed`, `stopped`, `network`, ou `none`. Um valor `null` é tratado como `none`.

## Contagens aproximadas (“~N”)

Quando `total-exact: false`, exibir a contagem aproximada do host com um tilde principal, como em. .~1, 240 registros.. Uma ação em todos os registros que correspondem a um filtro requer uma contagem confirmada, filtros aplicados e a capacidade do `bulk-under-filter`. Não pode correr enquanto a contagem é aproximada.

## Veja também

- O [Composições de componentes](/pt-br/guide/smart-components/assemblies/) explica como as chaves conectam a fonte à lista.
- [Regras](/pt-br/guide/smart-components/rules/) cobre esperando pelo hospedeiro, ramificando em uma resposta e manipulando rodadas simultâneas.
- O [Nomes e vocabulário](/pt-br/guide/smart-components/names/) descreve os verbos e as suas intenções de porto correspondentes.
