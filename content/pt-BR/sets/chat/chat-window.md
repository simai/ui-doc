---
title: "Janela de conversa"
description: "Reúna a conversa, a lista de conversas, o campo de mensagem, o seletor de interlocutor e Meus arquivos em uma janela conectada à aplicação."
---

# Janela de conversa

:badge[sf-chat-window]{variant=outline scheme=on-surface size=1/2} :badge[1.15.0]{variant=outline scheme=on-surface size=1/2}

A janela de chat reúne a lista de conversas, a conversa aberta, o campo de mensagem, o seletor de interlocutor e Meus arquivos. O Loader carrega automaticamente os componentes da janela: [Lista de conversas](/pt-br/sets/chat/chat-threads/), [Feed](/pt-br/smart/content/list-feed/), [Campo de mensagem](/pt-br/sets/chat/chat-composer/), [Seletor de interlocutor](/pt-br/sets/chat/chat-interlocutor/) e [Mensagem do chat](/pt-br/sets/chat/chat-message/). Use-a quando precisar de um chat pronto para uso.

A janela não acessa a rede: os dados são fornecidos pela aplicação, que também responde às ações da janela. Direitos, dinheiro, memória e a entrega permanecem com a aplicação. A janela mantém apenas o que é visível em uma única página: o texto digitado a partir das conversas, as respostas malsucedidas já consultadas, e onde está o foco.

**Componente do conjunto `chat`.** O componente é distribuído em [SIMAI Chat](/pt-br/sets/chat/) (`simai/ui-chat`, pacote npm `@simai-studio/chat`), sob a licença [Pro](/pt-br/sets/licence/). O exemplo e a referência desta página usam a versão do conjunto carregada pelo site. O selo indica a versão do componente nessa distribuição. Consulte [Chat](/pt-br/sets/chat/#versão-do-conjunto) para ver as versões dos demais componentes.

## Exemplo

:::example {id="smart-components/chat-window/overview" label="Conversa, lista e campo de mensagem" preview=sandbox}
:::

## Marcação

Na marcação, existe uma tag que lista as funcionalidades: `<sf-chat-window capabilities="…">`. A página transmite a porta e os dados (ver [Porta e intenções](#porta-e-intenções)).

- `capabilities` – as partes da porta que suportam a aplicação (`assistant`, `people`, `files`, `edit`, `delete`, `feedback`, `proposals`, `conversation-create`, `conversation-manage`, `interlocutors`, `read`), e também as funcionalidades da janela, através de um espaço em branco. Se algo não é possível, a janela responde com ”não há possibilidade”.
- As seções `landmark` e `heading-level` inserem uma janela em uma página de outro: `section` e níveis de cabeçalho `2`.
- As configurações deste portal também: `me`, `conversations`, `conversation`, `messages`, `history`, `feed-state`, `limits`, `interlocutors`, `notice`. Várias de uma vez – ação `set-data {data}`.

## Variações

### Janelha incorporada

`embedded` incorpora a janela na página: a altura é obtida a partir do contêiner, e a janela tem seu próprio contorno. No exemplo, a janela está abaixo do título da página. `landmark="section"` transforma a janela em um elemento da página, e `heading-level="2"` posiciona seu título em um nível inferior ao título da página, para que o leitor de tela as leia em sequência.

Sem `embedded`, a janela ocupa toda a altura da tela: é assim que a posicionam em uma página separada. Os exemplos nesta página estão incorporados, pois a moldura do exemplo se ajusta à altura do conteúdo.

:::example {id="smart-components/chat-window/embedded" label="Janela incorporada à página" preview=sandbox}
:::

## Estados

### A conversa está encerrada.

Enquanto a conversa não estiver aberta, há uma saudação no meio, e o campo de entrada aguarda a primeira pergunta. Se a aplicação não anunciou os participantes (`interlocutors`), não há ninguém para cumprimentar: o campo de entrada é removido e, no seu lugar, aparece a frase ”Selecione uma conversa no lado esquerdo ou inicie uma nova”.

:::example {id="smart-components/chat-window/greeting" label="Saudação antes de iniciar a conversa" preview=sandbox}
:::

## Quando usar

### Porta e intenções

```html
<sf-chat-window capabilities="assistant feedback proposals conversation-create"></sf-chat-window>
<script type="module">
  const chat = document.querySelector('sf-chat-window');
  chat.connectPort({
    port: 'simai.chat-port', version: '1.0.0', capabilities: ['conversation-manage'],
    raise: (intent, payload) => host.answer(intent, payload), // {answer, reason, data}
  });
  chat.setData({me, conversations, conversation: null, messages: [], history: {has_older: false}, feed_state: 'ready'});
</script>
```

A porta é transmitido através da ação básica `connect-port {port}`. A porta é um objeto `{port, version, capabilities, raise}`, onde `raise` responde à intenção `{answer, reason, text, data}`; `answer` é `applied`, `conflict`, `refused` ou `unavailable`. Os dados utilizados no resultado são aplicados como dados.

Cada intenção começa com um evento de janela `sf-chat-window-<Verbo>` com `detail` `{request-id, intent, kind, payload}`. O evento é cancelável: a página que o cancela nega a intenção e o port não é consultado. Um host sem port escuta esses eventos e responde com a ação `settle {request-id, result}`.

```js
chat.addEventListener('sf-chat-window-open', (event) => {
  if (event.detail.kind === 'conversation') history.pushState({}, '', `/chat/${event.detail.payload.conversation_id}`);
});
```

### As funcionalidades da janela

Além da janela principal, esta possui funcionalidades próprias, e a aplicação as anuncia em `capabilities`: `x-archive-view` – um arquivo listado separadamente, `x-conversations-paging` – a próxima página da lista, `x-conversations-search` – busca por título, `x-conversation-pin` – “Fixar”, `x-early-upload` – download automático do arquivo ao selecionar, `x-my-files` – “Meus arquivos” no espaço de conversa, `x-brief` – esclarecimento da tarefa na resposta, `x-conversation-start` – “Novo diálogo” e “Novo grupo”, `x-members` – “Participantes” de um grupo aberto, `x-members-manage` – gerenciamento de seus membros, `x-reactions` – reações ao post, `x-reply` – resposta ao post.

### Layout e mobiliário das páginas.

As áreas são organizadas pelo Framework SIMAI: a janela — um espaço de trabalho `.sf-workspace` extraído do núcleo. A largura do contêiner determina onde cada elemento será posicionado, e não a largura do navegador. Uma lista com 72rem, a correspondência e a visualização do código fonte são exibidos em colunas. Atualmente, apenas uma área é visível de cada vez: o link ”Para Conversas” na barra de correspondência retorna à lista, e a visualização do código fonte é exibida como uma barra sobre a correspondência, com um fundo escuro. A janela exibe os nós da página: a busca acima da lista, o título e um campo na parte inferior da coluna de leitura, e ”Meus Arquivos” no lugar da conversa. Os elementos da página são: links, botões, indicadores de tempo expirado e a janela da sessão expirada – permanecem na página: a página adiciona seus nós a `parts` antes de conectar a janela. A página coloca seu ”rail” a `parts.shell` com a classe `.sf-workspace-rail`. A página pode ocultar a lista usando o atributo `data-sf-workspace-list="hidden"` na interface. As classes `chat-shell--side-hidden`, `chat-shell--side-open`, `chat-shell--preview` e `chat-shell--preview-sheet` não existem mais. Variáveis abertas: `--sf-chat-window-side-width`, `--sf-chat-window-side-color`, `--sf-chat-window-width`, `--sf-chat-window-text-color`, `--sf-chat-window-muted-color` e `--sf-chat-window-border-color`.

### Entre as pessoas.

Com a possibilidade de `people`, a janela permite que as pessoas conversem. Essas partes são incluídas juntamente com `people`, reações e respostas – e também com suas próprias funcionalidades.

Quem está falando. A visualização acompanha o autor. `author.kind`: `person` (padrão), `assistant`, `agent`, `bot`; campo não do portal 1.0, lido apenas com `people` e `kind: assistant` sem ele, é `assistant`. A pessoa é um ”balão” e `sf-avatar` (`author.avatar_url` ou `author.avatar`, caso contrário, as iniciais). Os demais são documentos sem ”balão” que ocupa toda a coluna, com o texto no nível do texto das pessoas: um símbolo neutro (não uma face), nome, palavra ”IA”, ”Agente” ou ”Bot” (a cor não é a única diferença), ”conforme solicitação…” de `asked_by: {name}` (o nome é desenhado conforme fornecido: a aplicação fornece-o no caso correto, ”de Anna”). Para o documento, todas as partes da resposta: etapas, fontes, arquivos, espera; cópia e avaliação são sempre visíveis, a avaliação é visível apenas para quem avalia. Com aproximadamente 14 linhas de texto, é recolhido para ”Mostrar mais”; tabela e proposta não são recolhidas. Ao encontrar uma conversa, a recolhimento é exibido apenas após a abertura. Em uma conversa pessoal (`conversation.type: private`), não há símbolo e nome na barra: isso foi dito pela barra de título. Não há correções no documento; a exclusão é feita com `can_delete`.

**Disponibilidade do composer.** Uma resposta da IA em andamento deixa o compositor disponível. Não enfileira ninguém nem se concentra quando completa. Somente a mensagem em si mostra um botão de parada, e somente quando a aplicação permite (`can_stop`) e `assistant` estão presentes. A janela emite `wait.stop {conversation_id}`, uma vez que a porta não tem verbo para parar uma mensagem individual. Enquanto a mensagem do próprio usuário está sendo enviada, o compositor espera sem um botão de parada.

**Com `people`, o cabeçalho identifica o parceiro com o avatar da linha de lista (`avatar`), um título e um subtítulo (`subtitle` da linha ou conversa, por exemplo ”12 membros” ou ”Online”). O seletor de assistente vazio permanece escondido sem `interlocutors`. Sem `people`, o cabeçalho padrão permanece.

#### Reações

`message.reactions: [{emoji, count, mine}]`: Ao lado da notificação com um botão em estado de pressionamento e nome (”Reação 👍, 3, sua”), há no máximo três botões ao passar o mouse ou focar no elemento: ”Responder” (`x-reply`), ”Reação”, ”⋯” com ”Editar” e ”Excluir”, sempre que possível. Em telas sensíveis, esses botões são sempre visíveis e têm no mínimo 44 px. Sem `x-reactions` e `x-reply`, o usuário mantém os dois botões padrão. A seleção de seis emojis: as setas indicam a direção, ”Escape” fecha, e o foco retorna ao botão.

`message.react {conversation_id, message_id, emoji, on}`, evento `react`. A janela não mostra nada antecipadamente: enquanto a aplicação não responde, a mensagem aguarda (`aria-busy`) e não aceita a segunda vez. `applied` com `data: {message}`: a mensagem entra de acordo com a revisão, e também da mesma revisão (a reação não precisa mudar a revisão), a mais antiga perde. Recusa: linha silenciosa acima do campo, os contadores não mudam. Não em conexões remotas nem em mensagens não enviadas.

#### Resposta à mensagem

`message.reply_to: {id, author: {name}, text}` aparece como uma citação no topo de uma bolha ou documento, com o nome, um trecho de uma linha e uma linha à esquerda. A resposta mostra uma barra de citação dispensável acima do compositor e concentra o campo. Fuga no campo descarta o bar primeiro. Clicando em uma citação, role a mensagem original se ela estiver no feed e a destaque brevemente. Com `prefers-reduced-motion`, rolagem e destaque não usam animação. Se o original não tiver sido carregado, a janela de visualização permanece no local e uma dica diz ”Mensagem não carregada”. Um original excluído exibe ”Mensagem excluída” (`reply_to.is_deleted` ou uma mensagem excluída no feed).

**Envio.** A porta 1.0 rejeita campos extras em `message.send` (`additionalProperties: false`). Uma resposta citada, portanto, usa a intenção separada do `message.reply` e o mesmo evento do `submit` com o `kind: reply`. Ele carrega os campos habituais mais `reply_to_id`: `{conversation_id, body, files, client_key, interlocutor, reply_to_id}`. Sem uma citação, ele usa o padrão `message.send`. A aplicação adiciona um caso ao seu adaptador. Um retry usa `message.retry` com o mesmo `client_key`.

A barra de cotação limpa após um envio bem-sucedido. Se o envio falhar, ele permanece com o texto do rascunho. Alternar conversas o esconde. Como texto do rascunho, ele é lembrado por conversa nesta página e restaurado quando o usuário retorna.

### Nova mensagem direta e novo grupo

Com `x-conversation-start`, o cabeçalho da lista oferece Nova mensagem direta e Novo grupo. O formulário aparece no lugar da conversa e preenche a tela nos telefones. O componente `sf-input-lookup` procura pessoas. A janela pergunta à aplicação via `recipients.search {query}` (evento `query`, `kind: recipients`), e a resposta é `data: {items: [{id, name}]}`. Os usuários não podem se selecionar.

Selecionar uma pessoa imediatamente inicia uma conversa direta com `conversation.start {kind: 'private', user_id}`. Para um grupo, Criar envia `conversation.start {kind: 'group', title, member_ids, client_key}`. Ambos emitem `create`. A aplicação responde `applied` com `data: {conversation}` e fornece a lista atualizada `conversations`. A janela fecha o formulário, abre a conversa e concentra o compositor. `limits.group` estabelece limites de grupo. Os padrões são 120 caracteres para o título, 49 pessoas, pelo menos 2 caracteres para uma pesquisa e até 20 resultados. Sem a capacidade, o comportamento padrão da janela se aplica. A porta 1.0 permanece inalterada.

### Membros do grupo

Com `x-members`, o cabeçalho do grupo aberto (`conversation.type` é `group` ou `channel`) oferece Membros. A visão dos membros substitui a conversa e tem um título e botão Voltar. Escape fecha e restaura o foco para os membros. A abertura do mesmo solicita a lista de membros: `members.list {conversation_id}`, evento `open`, `kind: members`. A resposta é `data: {participants: [{id, name, role}]}` com até 500 pessoas. Os papéis são Proprietário, Gerente, Membro e Observador. Sem o `x-members-manage`, essa visão é somente leitura.

Com o `x-members-manage`, a visão suporta a gestão de grupo. Seu cabeçalho oferece Add quando a conversa tem `can_manage`, e sair quando tem `can_leave`. O menu ”...” de cada linha oferece a propriedade de Função, Remover e Transferir somente se a aplicação tiver definido as bandeiras correspondentes da linha `canChangeRole`, `canRemove` e `canTransfer`. A aplicação determina as permissões. Remover, transferir a propriedade e sair exigem confirmação inline. Uma mudança de papel se aplica imediatamente. Adicionar o mesmo selecionador de pessoas usado para um novo grupo e explica que o novo membro verá toda a conversa.

A `member.add`, `member.remove`, `member.role`, `member.transfer`, e `member.leave` todas as intenções emitem `apply` com `kind: member`. Adicionando membros, mudando um papel e transferindo a propriedade retornam um `{participants}`. Removendo um retorno de membro `{removed_user_id}`. Depois que o usuário sai, a janela fecha a vista dos membros e reabre a conversa. A resposta é `can_manage` e `can_leave` substituir bandeiras de conversação porque transferir a propriedade muda o papel do leitor atual.

## Acessibilidade

- Cada parte mantém o seu próprio comportamento de teclado, incluindo a navegação com a tecla de seta na lista e Enter no compositor.
- O compositor recebe o foco após uma nova conversa, uma mudança de parceiro ou a última resposta pendente. Se o elemento focado desaparecer, o foco se move para Restaurar acima do compositor em vez de cair de volta para a página.
- A abertura dos meus arquivos concentra o seu título. Voltar e Escape voltar para o compositor. Excluir pede confirmação na linha e concentra Cancelar. Após a exclusão, o foco se move para a linha que tomou o seu lugar.
- A linha de status acima do compositor é uma região educada ao vivo. Ele permanece visível enquanto pairava ou se concentrava. Um erro usa `role="alert"` e oferece Retry.
- Um recipiente estreito mostra uma região de cada vez. Quando a região focada está escondida, o Framework move o foco para a linha ativa (`aria-current`) ao retornar à lista ou para voltar às conversas ao entrar na conversa.

## Referência da API

Esta referência vem do manifesto componente do pacote `chat` no lançamento `chat-1b76c55e12c8`, construído contra o lançamento Framework `ui-22467e65a6a9`. Ele é atualizado a cada lançamento. Para corrigir uma descrição, edite o manifesto.

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `search-placeholder` corresponde a `searchPlaceholder`. A propriedade do atributo `template` se chama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-chat-window>` |
| Finalidade | A janela de chat completa usa a porta de aplicação `simai.chat-port` 1.0.0. Ele fornece uma lista de conversas com arquivo, paginação, pesquisa e fixação, uma conversa aberta com mensagens, propostas, feedback e descrições de tarefas, um compositor com anexos e perguntas em fila enquanto espera, busca em conversação, um seletor de parceiros e Meus arquivos. A aplicação lida com a comunicação do servidor, fornece dados e responde a cada intenção através da porta ou da ação `settle`. |
| Contrato | `smart.chat-window`, versão `1.15.0` |
| Distribuição | Pacote `chat` ( `SF_BOOT_CONFIG.packages.chat` ) |
| [Ciclo de vida](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | experimental: A API pode mudar entre as versões. |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | `host-required` |

### Atributos

- `template` — `string`. Padrão: `default`. Renderização de nome de modelo. `default` está construído em.
- `root-class` — `string`, por padrão, vazio. As classes CSS para o elemento desenhado.
- `root-style` — `string`, por padrão, está vazio. Os estilos para o elemento desenhado, como `max-width: 20rem`.
- `capabilities` — `string`. Vazio por padrão. Recursos de porta separados pelo espaço suportados pela aplicação (`assistant`, `people`, `files`, `edit`, `delete`, `feedback`, `proposals`, `conversation-create`, `conversation-manage`, `interlocutors`, `read`e extensões de janela (`x-archive-view`, `x-conversations-paging`, `x-conversations-search`, `x-conversation-pin`, `x-early-upload`, `x-my-files`, `x-brief`, `x-conversation-start`, `x-members`, `x-members-manage`, `x-reactions`, `x-reply`, `x-threads`, `x-blocks`). A janela oferece apenas recursos declarados. Uma intenção não suportada recebe uma resposta indisponível sem emitir um evento. A propriedade também aceita uma matriz.
- `landmark` — `string`. Padrão: `main`. Valores: `main`, `section`. Uso `main` quando a janela ocupa toda a página. Use `section` uma página dentro de uma página que tem a sua própria `main`.
- `heading-level` — `integer`. Padrão: `1`. Gama: 1–2. Nível de cabeçalho para a conversa da janela e títulos de boas-vindas. Uso `2` dentro de outra página.
- `embedded` — `boolean`. Padrão: `false`. Incorpora a janela na página de aplicação, usando a altura do seu recipiente e desenhando a sua própria fronteira.
- `no-queue` — `boolean`. Padrão: `false`. Desativa a fila de espera. Enquanto aguarda uma resposta, o compositor bloqueia o envio e explica o porquê.
- `feed-state` — `string`. Padrão: `ready`. Valores: `ready`, `loading`, `revoked`. Dados portuários `feed_state`: `loading` redesenho da coluna e `revoked` limpa o feed, rascunho e itens não enviados. Set via a propriedade (`feedState` e `feed_state` na porta).
- `me` — `object`. Dados portuários `me {id, name}`: identifica o leitor.
- `conversations` — `array`. Padrão: `[]`. Dados portuários `conversations` `[{id, title, type, interlocutor, unread_count, updated_at, archived, pinned}]`, mais novo primeiro. `pinned` vem de `x-conversation-pin`.
- `conversation` — `object`. Dados portuários `conversation`: a conversa aberta `{id, title, interlocutor, can_send, archived, revoked}`, ou `null` quando não há nenhum aberto.
- `messages` — `array`. Padrão: `[]`. Dados portuários `messages`: mensagens na conversa aberta, primeiro mais antigo (`kind person|assistant`, `body`, `html`, `files`, `status`, `stage`, `wait`, `sources`, `verification`, `notices`, `proposal`, `feedback`, `summary`, `limit_resets_at`, `brief`, `local`).
- `history` — `object`. Padrão: `{"has_older":false}`. Dados portuários `history {has_older}`.
- `limits` — `object`. Padrão: `{}`. Limites de dados da porta {body_chars, files_per_message, file_bytes, file_types}. Com x-conversation-start a janela também tem limites de grupo {title_chars, members_max, search_min, search_max, query_chars?}, o padrão é 120, 49, 2, 20 e 80. Para conversas entre pessoas (1.5.0), o módulo limits.message_chars compositor e editor compartilham um limite de 4000 se ambos não estiverem definidos.
- `interlocutors` — `array`. Padrão: `[]`. Dados portuários `interlocutors` `[{id, title, greeting, suggestions, capabilities {attachments, proposals, memory}}]`. A primeira entrada é o padrão.
- `notice` — `object`. Dados portuários `notice {kind: info|error, text, retry}`: uma linha acima do compositor. Erros oferecem Retry quando `retry` é uma função.
- `conversation-list` — `object`. Padrão: `{"archived":false,"has_more":false,"loading":false}`. Dados da janela (`x-archive-view`, `x-conversations-paging`, `x-conversations-search`) `{archived, has_more, loading, query}`: a lista visível, disponibilidade de outra página, estado de carregamento e consulta de pesquisa.
- `composer-files` — `array`. Padrão: `[]`. Dados da janela (`x-early-upload`): chips de compositores no formato de arquivo da porta `{key, id, name, size, state: uploading|ready|failed, progress, reason}`.
- `my-files` — `object`. Dados da janela (`x-my-files`) `{files [{id, name, size, type, created_at, saved_to_base, download_url}], used_bytes, quota_bytes}`. A aplicação fornece o `download_url` URL.

### Propriedades no documento de layout.

O nó do tipo `smart.chat-window` em [Layout do documento](/pt-br/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) aceita:

- Propriedades: `template`, `capabilities`, `landmark`, `heading-level`, `embedded`, `no-queue`, `feed-state`.

Os valores das propriedades são os mesmos dos atributos correspondentes, e do mesmo tipo que na lista de atributos: um valor de string é escrito como `"size": "1"`, e não como `1` — um número é desviado com a detecção `schema_enum` ou `schema_type`, e um valor lógico é `true` ou `false`.

### Métodos

- `setData(args: object)` — retorna `object`. Atribu vários itens de dados de porta por nome de porta ou nome de configuração, ignorando chaves desconhecidas. Retém o 0.3 método `applyData(partial)`. Acção `set-data` retorna um resultado.
- `settle(args: object)` — retorna `object`. Permite que uma aplicação sem um porta responda a uma intenção: `result {answer, reason, text, data, current}`. Retorna `unknown-request` se nenhum pedido pendente corresponder ao ID. Retém o 0.3 método `answer(request_id, result)`. Acção `settle` retorna um resultado.
- `startConversation()` — retorna `object`. Inicia uma nova conversa a partir de um botão de página personalizado (porta `conversation.create`) e resolve quando a aplicação responde. Ação `start-conversation` retorna um resultado.
- `openConversation(args: object|string)` — retorna `object`. Abre uma conversa (porta `conversation.open`). Ação `open-conversation` retorna um resultado.
- `focusComposer()` — retorna `object`. Concentra o compositor, por exemplo, a partir do link de página ou retorna dos Meus arquivos. Ação `focus-composer` retorna um resultado.
- `openFiles()` — retorna `object`. Mostra Meus arquivos no lugar da conversa (`x-my-files`). Retorna `capability-not-provided` sem essa capacidade. Ação `open-files` retorna um resultado.
- `closeFiles(args?: object)` — retorna `object`. Retorna à conversa. Configuração `focus` para folhas falsas foco no lugar. Ação `close-files` retorna um resultado.
- `setListFooter(args: object)` — retorna `object`. Define o conteúdo da página abaixo da lista de conversas, após Meus arquivos (uso em Mirai24). Passe `null` para removê-lo. Ação `set-list-footer` retorna um resultado.
- `openFind(args?: object)` — retorna `object`. Abre a pesquisa de conversação e concentra seu campo. Uma consulta inicia a busca imediatamente. A ação de busca aberta retorna um resultado.
- `closeFind(args?: object)` — retorna `object`. Fecha a pesquisa de conversação e restaura o foco ao seu gatilho. A ação de close-find retorna um resultado.
- `openPreview(args: object)` — retorna `object`. Abre uma visualização da fonte ao lado da conversa. Ação `open-preview` retorna o resultado.
- `closePreview(args?: object)` — retorna `object`. Fecha a visualização da fonte e restaura o foco ao seu gatilho. Ação `close-preview` retorna o resultado.
- `openStart(args?: object|string)` — retorna `object`.Mostra a nova conversa ou forma de grupo no lugar da conversa (`x-conversation-start`). O tipo é `private` (default) ou `group`. Retorna `capability-not-provided` sem essa capacidade. Ação `open-start` retorna um resultado.
- `closeStart(args?: object)` — retorna `object`. Fecha o formulário. Configuração `focus` para deixar o foco falso no lugar. Caso contrário, o foco retorna ao comando que o abriu. Ação `close-start` retorna um resultado.
- `openMembers()` — retorna `object`. Mostra os membros do grupo no lugar da conversa (`x-members`). Retorna `capability-not-provided` sem essa capacidade, ou `no-members` se a conversa aberta não for um grupo. Ação `open-members` retorna um resultado.
- `closeMembers(args?: object)` — retorna `object`. Fecha a vista dos membros. Configuração `focus` para deixar o foco falso no lugar. Caso contrário, o foco retorna ao comando que o abriu. Ação `close-members` retorna um resultado.
- `focus(options?: object)` — retorna `null`. Foco no elemento básico.
- `applyData(partial: object)` — retorna `object`. Define vários itens de dados de porta e dados específicos da janela, ignorando chaves desconhecidas. Cada item também está disponível através de uma propriedade com o mesmo nome. Retido a partir de 0.3. O `set-data` ação expõe-o no manifesto.
- `answer(request_id: string, result: object)` — retorna `boolean`. Fornece uma resposta de aplicação a uma intenção: `{answer, reason, text, data, current}`. A janela aplica dados de respostas bem-sucedidas como dados recebidos. Retorna `false` para um desconhecido `request_id`. Retido de 0.3 para hosts sem porta. O `settle` ação expõe-o no manifesto.
- `request(intent: string, payload?: object)` — retorna `object`. Aumenta a intenção pelo nome da porta. Emite `sf-chat-window-<Verbo>`Em seguida, chama a porta de `raise` ou aguarda a aplicação `settle`. Resolve com a resposta. Uma capacidade não declarada retorna `unavailable` um evento cancelado retorna `refused` com razão `prevented`.
- `connectPort(port: object)` — retorna `object`. Ação base `connect-port {port}`, equivalente a `setHostPort`. Suprimentos o `{port: 'simai.chat-port', version, capabilities, raise(intent, payload)}` adaptador que responde a todas as intenções.

### Eventos

Todos os eventos são associados diretamente ao elemento e aparecem. Conforme explica o glossário geral: [Nomes e termos comuns](/pt-br/guide/smart-components/names/). Os eventos básicos do elemento são listados no capítulo [Modelo de componente → Interface básica](/pt-br/guide/smart-components/model/#interface-básica).

- `sf-chat-window-open` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Uma conversa aberta a partir da lista (porta `conversation.open {conversation_id}`, tipo `conversation`), o arquivo ou lista atual foi exibido (`x-archive-view`, `conversations.view {archived}`, tipo `list`), ou Meus arquivos foram solicitados (`x-my-files`, `files.list`, tipo `files`). Também dispara antes que a janela abra uma visualização da fonte ao lado da conversa (1.2.0: tipo `preview`, intention `preview.open`, carga útil `{source}`). A janela lida com a visualização local. Cancele o evento para abrir a lista de fontes da citação em vez disso. Outros casos incluem um pedido de associação de grupo (1.4.0, `x-members`, `members.list {conversation_id}`, tipo `members`), um pedido de discussão de mensagem (`x-threads`, `thread.open`, tipo `thread`), e um documento prestes a abrir no mesmo painel (1.12.0, `x-blocks`): tipo `document`, intention `document.open`, carga útil `{document}`.
- `sf-chat-window-load-more` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Solicita mensagens anteriores (porta `history.older {conversation_id, before_id}`, tipo `history`ou a próxima página de conversas (`x-conversations-paging`, `conversations.more {archived}`, tipo `conversations`).
- `sf-chat-window-submit` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Envia uma mensagem (porta message.send {conversation_id, body, files, client_key, interlocutor} ) do compositor, uma sugestão, uma breve resposta ou uma pergunta repetida. Uma resposta a uma mensagem (x-reply) usa message.reply, tipo resposta, com os mesmos dados mais response_to_id. Salvar ou cancelar um cartão (1.11.0, x-blocos) usos block.submit, tipo bloco {conversation_id, message_id, block_id, action, revision, values}.
- `sf-chat-window-retry` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Retita a mesma mensagem usando seu `client_key` (porta `message.retry`, tipo `message`), ou retries um anexo falhado (porta `file.retry {conversation_id, message_id, file_key}`, tipo `file`).
- `sf-chat-window-save` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Edita uma mensagem contra a sua revisão (porta message.edit). Desde 1.3.0 o editor de mensagens do usuário pode reenviar a mensagem contra a revisão atual após um conflito (“Substituir com a minha versão”).
- `sf-chat-window-delete` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Exclui uma mensagem contra a sua revisão (porta message.deletemensagem gentil; desde 1.3.0, após a confirmação inline). Também usado para excluir um arquivo salvo (x-my-files files.remove {file_id}, arquivo tipo).
- `sf-chat-window-read` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Relata a última mensagem lida na verdade (porta message.read). Desde 1.3.0 isso dispara quando o final da conversa é visível, no máximo uma vez a cada 2 segundos e apenas para uma mensagem posterior.
- `sf-chat-window-rate` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Tarifas uma resposta (porta `message.rate {message_id, value, reason, note}`).
- `sf-chat-window-answer` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Responde a uma alteração proposta. A aplicação envia exatamente o comando proposto (porta `proposal.decide {message_id, code, decision: confirm|cancel}`).
- `sf-chat-window-check` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`Verifica se uma resposta parada ou atrasada chegou (porta `wait.check {message_id}`).
- `sf-chat-window-stop` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Para de esperar por uma resposta (porta `wait.stop {conversation_id}`).
- `sf-chat-window-create` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Inicia uma nova conversa (porta `conversation.create {interlocutor}`), ou uma conversa direta ou em grupo (1.4.0, `x-conversation-start`, `conversation.start`, tipo `private` `{kind, user_id}` e `group` `{kind, title, member_ids, client_key}`).
- `sf-chat-window-rename` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Renomeia uma conversa (porta `conversation.rename {conversation_id, title}`).
- `sf-chat-window-archive` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Arquiva uma conversa (porta `conversation.archive {conversation_id, archived: true}`).
- `sf-chat-window-restore` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Restaura uma conversa do arquivo (porta `conversation.archive {conversation_id, archived: false}`).
- `sf-chat-window-select` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Seleciona um parceiro de chat diferente e inicia uma nova conversa (porta `interlocutor.choose {interlocutor}`).
- `sf-chat-window-query` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Pesquisa a lista por título (`x-conversations-search`, `conversations.search {query}`) após uma pausa de digitação ou em Enter, ou limpa a pesquisa no Escape. Também procura pessoas para uma nova conversa (1.4.0, `x-conversation-start`, `recipients.search {query}`, tipo `recipients`).
- `sf-chat-window-pin` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Pins ou despinos uma conversa de suas ações de linha (`x-conversation-pin`, `conversation.pin {conversation_id, pinned}`). O verbo específico do chat é `events.pin.label`.
- `sf-chat-window-attach` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Arquivos selecionados, descartados ou colados para upload imediato (`x-early-upload`, `file.attach {files, conversation_id, interlocutor}`).
- `sf-chat-window-detach` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`Um chip foi removido do compositor (`x-early-upload`, `file.detach {key}`).
- `sf-chat-window-settled` — `detail`: `{ requestId: string, intent: string, payload: object, answer: "applied" | "conflict" | "refused" | "unavailable", reason?: string|null }`. Relata a resposta da aplicação da porta ou de `settle`: `{request-id, intent, payload, answer, reason}`. Incêndios após a aplicação dos dados de resposta e antes da janela reagir localmente, por exemplo, movendo o foco.
- `sf-chat-window-toggle` — `detail`: `{ kind: "find" | "preview" | "start" | "members", open: boolean, form?: "private" | "group" }`. Pesquisa de conversa, visualização da fonte, o novo formulário de conversação ou membros do grupo abertos ou fechados: `{kind: find|preview|start|members, open, form?}`. Estados de aplicação `data-find-open`, `data-preview-open`, `data-start-open`, e `data-members-open` relate a mesma informação.
- `sf-chat-window-react` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Reação (reações x): message.react {conversation_id, message_id, emoji, on}. Uma resposta aplicada com dados {message} se funde por revisão.
- `sf-chat-window-apply` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Gestão de membros do grupo (`x-members-manage`): `member.add`, `member.remove`, `member.role`, `member.transfer`, `member.leave`, tipo `member`. Botões seguem bandeiras de aplicação (`canRemove`, `canChangeRole`, `canTransfer`; `can_manage`, `can_leave`).

### Acessibilidade

- Função: região (`region`).
- Nome acessível: fornecido pelo componente.
- Teclas: `Tab`, `Enter`, `Shift+Enter`, `Escape`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `F2`, `Shift+F10`, `Mod+F`.
- Foco: Cada parte mantém seu comportamento de teclado (foco de encerramento na lista, Digite o compositor). Depois de iniciar uma nova conversa ou mudar de parceiro, o foco se move para o compositor. Quando a última resposta pendente da conversa for concluída, o foco retorna lá sem rolar. Se o item focado desaparecer, por exemplo, porque sua linha foi arquivada, o foco se move para o controle de retorno acima do compositor. Uma linha de status temporário desaparece apenas quando não paira nem se concentra e retorna o foco ao compositor.

### Marcação mínima

```html
<sf-chat-window capabilities="assistant feedback proposals conversation-create conversation-manage"></sf-chat-window> with element.connectPort({port: 'simai.chat-port', version: '1.0.0', capabilities: [], raise: (intent, payload) => host.answer(intent, payload)}) and element.setData({me, conversations, conversation: null, messages: []})
```

### Origem

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-window`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-window/rule.js#name=cl-chat-window`

## Veja também

- [Lista de conversas](/pt-br/sets/chat/chat-threads/) - O lado esquerdo da janela.
- [Feed](/pt-br/smart/content/list-feed/) — O feed de conversa.
- [Campo de mensagem](/pt-br/sets/chat/chat-composer/) — Insira perguntas e anexe arquivos.
