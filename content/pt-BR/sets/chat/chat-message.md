---
title: "Mensagem do chat"
description: "Apresente uma resposta do assistente com formatação, fontes e avaliação, uma pergunta com anexos ou uma mensagem entre pessoas."
---

# Mensagem do chat

:badge[sf-chat-message]{variant=outline scheme=on-surface size=1/2} :badge[1.8.2]{variant=outline scheme=on-surface size=1/2}

O componente exibe uma mensagem. Pode ser a resposta do assistente com formatação, fontes, marca de verificação e avaliação ou a pergunta de uma pessoa com anexos. O modelo `person` exibe mensagens de conversas entre pessoas. O componente informa as ações do usuário ao aplicativo, que toma as decisões e cuida do envio. Use-o no feed de um chat que você estiver montando.

**Componente do conjunto `chat`.** O componente é distribuído em [SIMAI Chat](/pt-br/sets/chat/) (`simai/ui-chat`, pacote npm `@simai-studio/chat`), sob a licença [Pro](/pt-br/sets/licence/). O exemplo e a referência desta página usam a versão do conjunto carregada pelo site. O selo indica a versão do componente nessa distribuição. Consulte [Chat](/pt-br/sets/chat/#versão-do-conjunto) para ver as versões dos demais componentes.

## Exemplo

:::example {id="smart-components/chat-message/overview" label="Resposta com formatação, fontes e avaliação"}
:::

## Marcação

Use uma única tag `<sf-chat-message>`. A aplicação fornece a mensagem, `display` e `features` através de propriedades ou uma ilha de configurações JSON.

- `message` — a própria mensagem; sem ela, o elemento está vazio. Uma nova instalação, mesmo do mesmo objeto, redesenha a mensagem.
- `display` – tudo que a aplicação sabe e o servidor não: espera, ocupação, avaliação, repetição, fontes abertas, rascunhos; para o modelo `person` – se este é um mensagem do próprio usuário, a primeira e a última mensagem em um grupo, correção e pergunta sobre exclusão.
- O `features` define quais características a superfície oferece: feedback, alterações propostas, memória e esclarecimento de tarefas.
- A função de limpeza da formatação do servidor remove os elementos de formatação – parágrafos, listas, citações, código, tabelas e títulos (em três tamanhos e links) – apenas com os códigos `http`, `https`, `mailto` e o link raiz.

## Variações

### A conversa das pessoas.

O modelo `person` ilustra uma mensagem de conversa entre pessoas: autor, grupo com vizinhos, o seu — à direita, horário, anotação ”modificado”, arquivos, edição e exclusão.

:::example {id="smart-components/chat-message/person" label="Mensagem recebida e mensagem enviada"}
:::

## Estados

### A resposta é escrita.

Enquanto a resposta é preparada, a mensagem exibe a linha de status – “Pesquisando no banco de conhecimento”, “Redigindo resposta”. Quando a espera é interrompida ou pausada e sem conexão, aparece “Atualizar”.

:::example {id="smart-components/chat-message/waiting" label="Indicador da etapa atual"}
:::

### Não haverá resposta.

A recusa, a conversa privada, o erro e o limite de solicitações são exibidos pelas informações da aplicação. A opção ”Repetir” está disponível apenas para a última resposta malsucedida, até que seja repetida: a janela de chat marca essa resposta com a classe `sf-chat-message--last`, que é aplicada à mensagem individual. O tempo de atualização do limite é exibido na segunda linha, caso o servidor o tenha enviado (`limit_resets_at`).

:::example {id="smart-components/chat-message/failed" label="Erro e limite de solicitações"}
:::

## Quando usar

### Uma mensagem em uma página.

```html
<sf-chat-message></sf-chat-message>
<script type="module">
  const message = document.querySelector('sf-chat-message');
  message.message = {id: 'msg_03', role: 'assistant', status: 'completed',
                     text: 'Férias anuais — 28 dias do calendário.'};
  message.addEventListener('sf-chat-message-rate', (event) => rate(event.detail.id, event.detail.value));
</script>
```

### Mensagem no feed.

A janela de chat envia uma mensagem para [Lente.](/pt-br/smart/content/list-feed/) através de `renderMessage`; a própria barra de chat não tem conhecimento disso. Para uma página que precisa de uma mensagem – por exemplo, para pré-visualização – o elemento de mensagem é adicionado manualmente.

```js
log.renderMessage = (message, {view}) => {
  const node = document.createElement('sf-chat-message');
  node.features = features;
  node.display = view ?? {};
  node.message = message;
  return node;
};
```

### Fontes e avaliação

As notas (`[n]` no texto se transformam em botões onde há uma fonte disponível, e não dentro do código; ao clicar em ”Fontes · N” na barra de ferramentas, abre-se uma lista, e ao clicar em uma nota, ela abre a sua fonte. Trechos com mais de 160 caracteres são truncados em duas linhas. As avaliações ”Útil” e ”Não útil” perguntam: ”Qual é o problema com a resposta?”, solicitando a razão e um comentário, e essas avaliações são descartadas (`rate`, `cancel` e `drafted`).

### Entre as pessoas

Tudo é incluído com campos e `display`, que a aplicação fornece; sem eles, a mensagem permanece a mesma.

| Campo ou configuração | Finalidade |
|:---|:---|
| `message.reactions` | `[{emoji, count, mine}]`, ambos os modelos: chips de reação abaixo da mensagem. A seleção de um emite `react {id, emoji, on}`. A aplicação atualiza a contagem. |
| `message.reply_to` | `{id, author: {name}, text, is_deleted?}`, ambos os modelos: uma citação acima da mensagem. Selecionando emite `open {id, kind: quote, target}`. |
| `message.speaker` | `{kind: assistant\|agent\|bot, name}`, modelo `default`: quem está falando. |
| `message.asked_by` | `{name}`: “a pedido de...” seguido pelo nome exatamente como fornecido. A aplicação fornece a forma gramatical apropriada. |
| `display.document` | Documento sem bolha, abrangendo toda a coluna, com cópia e avaliação sempre visíveis. `display.showAuthor: false` – sem assinatura ou nome (um para um). |
| `display.canReact`, `canReply` | Botões de reação e resposta. Em `person`, Editar e Excluir, em seguida, mover para o menu ”...”. Sem nenhum recurso ativado, os dois botões originais permanecem. |
| `display.reacting` | Emoji em trânsito: o emoji aguarda o segundo toque, não há um segundo toque disponível. |
| `display.picker` | O seletor de seis emojis está aberto. Abertura e fechamento emitem `toggle {kind: react, open, quiet?}`. |
| `display.replyLoaded: false`, `replyDeleted` | Não há original na linha: dica, nada se move; foi removido: ”Mensagem removida”. |
| `display.canStop` | Pare de responder enquanto aguarda o documento, evento `stop {id}`. |
| `display.fold_open` | O texto longo foi revelado; `toggle {kind: fold, open}`. |

O texto longo do documento é encurtado se contiver aproximadamente 14 linhas (mais duas em reserva), considerando a altura de cada linha na coluna; a tabela não é escondida e permanece visível, e a frase fica fora do texto. O avatar de uma pessoa — `sf-avatar` (`inert`, não um ponto de tabulação na barra; a imagem não foi carregada — as iniciais em uma cor suave ao lado do nome); um símbolo que não representa uma pessoa — a formatação `avatars` com `sf-icon`: as configurações do ícone `sf-avatar` não estão disponíveis. A palavra ao lado do nome — `sf-badge`. A visualização sem o runtime (widget, piloto) exibe as letras e o ícone originais, sem `ctx.avatar`.

### Aparência

As variáveis abertas são lidas, mas não atribuídas pelo componente: `--sf-chat-message-width` (largura da coluna de leitura), `--sf-chat-message-text-color`, `--sf-chat-message-muted-color`, `--sf-chat-message-bubble-color` e `--sf-chat-message-border-color`.

## Acessibilidade

- Mensagem — `article` com seu nome: “Assistente”, “Você”, e o modelo `person` – é de um autor. O usuário que espera a resposta é `aria-busy="true"`.
- Os botões de cópia, avaliação, fontes e notas foram nomeados; o resultado da cópia e da avaliação são exibidos em uma área amigável e informativa, enquanto o erro e a interrupção da conexão são indicados por `role="alert"`.
- Na pergunta ”O que está errado”, o Enter adiciona, o Escape remove; no editor de modelos, o `person` Enter salva, Shift+Enter move a linha, o Escape cancela, e a pergunta sobre a remoção foca em ”Cancelar”.

## Referência da API

Esta referência vem do manifesto componente do pacote `chat` no lançamento `chat-1b76c55e12c8`, construído contra o lançamento Framework `ui-22467e65a6a9`. Ele é atualizado a cada lançamento. Para corrigir uma descrição, edite o manifesto.

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `search-placeholder` corresponde a `searchPlaceholder`. A propriedade do atributo `template` se chama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-chat-message>` |
| Finalidade | Uma mensagem de chat: resposta de um assistente com marcações, fontes, verificação, anotações, sugestão de modificação, avaliação e esclarecimento da tarefa – ou sua expectativa; uma pergunta de um usuário com arquivos; e, seguindo o modelo `person` – uma mensagem de conversa entre pessoas. A mensagem indica o que a pessoa fez; o que isso significa, é resolvido pela aplicação. |
| Contrato | `smart.chat-message`, versão `1.8.2` |
| Distribuição | Pacote `chat` ( `SF_BOOT_CONFIG.packages.chat` ) |
| [Ciclo de vida](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | experimental: A API pode mudar entre as versões. |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | `host-required` |

### Atributos

- `template` — `string`, por padrão `default`. `default` — resposta do assistente ou pergunta de uma pessoa (Mensagem em API.md); `person` — mensagem da conversa entre pessoas.
- `root-class` — `string`, por padrão, vazio. As classes CSS para o elemento desenhado.
- `root-style` — `string`, por padrão, está vazio. Os estilos para o elemento desenhado, como `max-width: 20rem`.
- `message` — `object`. Mensagem: propriedade ou ilha JSON; o texto é exibido como texto, o HTML é removido. Entre pessoas (1.4.0): reações, reply_to; para o autor-documento: perguntado_por.
- `display` — `object`, por padrão `{}`. O que a aplicação conhece, mas não o servidor (versão 0.3): aguardar, ocupado, feedback, tentado, anotação, código, fontes_abertas, etapas_abertas, resumo, rascunho_resumido; para pessoa — próprio, primeiro, último, mostrarNome, edição, perguntar_exclusão, conflito (1.2.0); divisor (1.2.0); dia, limite_edição (1.3.0). Entre pessoas (1.4.0): podeResponder, podeResponder, respondendo, selecionador, resposta_carregada, resposta_excluída; documento, mostrarAutor, podeParar, perguntar_exclusão, dobra_aberta.
- `features` — `object`, por padrão `{"feedback":true,"proposals":true,"memory":true,"brief":false}`. O que a superfície oferece: avaliação, sugestões de alterações, anotações de memória, esclarecimento da tarefa.

### Métodos

- `focus(options?: object)` — retorna `null`. Foco no elemento básico.
- `focusField(blockId: string, key?: string)` — retorna `boolean`. Revela e focaliza um campo de cartão (`x-blocks`, 1.7.0). Identificar um valor de documento ausente pelo bloco de cartão `id` retorna se esta mensagem contém o cartão.
- `settleBlock(blockId: string, result: object)` — retorna `null`. Resposta da aplicação à submissão do cartão (`x-blocks`, 1.6.0): aplicado `{block}`, conflito ou recusada com erros de campo, a razão fechada (remova os botões do cartão) ou uma mensagem de aplicação. A janela chama esse método e o cartão exibe a resposta.

### Eventos

Todos os eventos são associados diretamente ao elemento e aparecem. Conforme explica o glossário geral: [Nomes e termos comuns](/pt-br/guide/smart-components/names/). Os eventos básicos do elemento são listados no capítulo [Modelo de componente → Interface básica](/pt-br/guide/smart-components/model/#interface-básica).

- `sf-chat-message-retry` — `detail`: `{ id?: any, key?: string, kind?: string }`. «Repetir»: resposta malsucedida `{id}`; mensagem não enviada de um usuário `{key}` (seu código de cliente); arquivo malsucedido de um usuário `{id, key, kind: file}`.
- `sf-chat-message-check` — `detail`: `{ id: any }`. “Atualizar” quando a espera está parada, bloqueada ou perdida: perguntar aa aplicação se a resposta chegou (verbo específico do chat `check`).
- `sf-chat-message-rate` — `detail`: `{ id: any, value: string, reason?: string|null, note?: string }`. Útil ou não útil `{id, value: up|down}`ou Submeter no cartão de feedback `{id, value: down, reason, note}`. Os botões refletem o feedback imediatamente. A aplicação armazena em `display.feedback`.
- `sf-chat-message-cancel` — `detail`: `{ id: any, kind: string }`. Agora não ou Fuja no cartão de feedback `{id, kind: rate}`. A classificação Não útil permanece.
- `sf-chat-message-drafted` — `detail`: `{ id: any, reason: string|null, note: string }`. Na seção ”O que está errado”, a escolha ou comentário `{id, reason, note}` (fato; o rascunho mantém e em `display.feedback.draft`).
- `sf-chat-message-toggle` — `detail`: `{ id: any, kind: string, open: boolean, quiet?: boolean }`. Uma seção local aberta ou fechada: fontes {kind: sources} (armazenado em display.sources_open), responder passos {kind: steps} (display.steps_open, 1.1.0), ou, para pessoa, o editor {kind: edit} ou deletar confirmação {kind: delete} (armazenado em display.editing e display.askDelete). Conversas entre pessoas (1.4.0) também apoiar o seletor de reação {kind: react} e texto dobrável {kind: fold}.
- `sf-chat-message-open` — `detail`: `{ id: any, kind: "preview" | "quote" | "thread" | "document", source?: object, target?: any, document?: object }`. O sistema solicita a pré-visualização: {id, tipo: pré-visualização, origem}. A aplicação que exibe isso cancela o evento; caso contrário, a anotação abre a lista de fontes (arquivo – uma nova aba). Clicar em uma citação: {id, tipo: citação, alvo}. Solicitação de discussão da mensagem: {id, tipo: thread}. ”Abrir” no documento: {id, tipo: documento, documento}.
- `sf-chat-message-copied` — `detail`: `{ id: any, done: boolean }`. A resposta foi copiada juntamente com a lista de fontes `{id, done}`; a linha de ação indica isso de forma educada.
- `sf-chat-message-submit` — `detail`: `{ id: any, text: string, kind: string, block_id: any, action: string, revision: string, values: object }`. A resposta para a dúvida da tarefa é enviada através de uma mensagem (API.md v1.2): uma opção, com as próprias palavras da pessoa, várias respostas separadas por ”; ” com ”—” para campos ausentes ou ”Sim” na ficha. Ou, salvar ou cancelar a ficha (1.6.0, `x-blocks`): `{id, kind: block, block_id, action, revision, values}`, em `values` — apenas os campos modificados, o valor de um campo numérico como texto; a interface responde através de `settleBlock`.
- `sf-chat-message-save` — `detail`: `{ id: any, values: object }`. Modelo `person`: mensagem modificada `{id, values: {body}}` (edição `message.edit`). Texto não alterado ou vazio resulta em `toggle {kind: edit, open: false}`.
- `sf-chat-message-delete` — `detail`: `{ ids: array }`. Modelo `person`: ”Excluir” confirmado `{ids: [id]}` (orig. `message.delete`).
- `sf-chat-message-react` — `detail`: `{ id: any, emoji: string, on: boolean }`. Opção de reação ou seleção de reação: {id, emoji, on}. O contador está gerenciando a aplicação; display.reacting indica que a reação está em processo.
- `sf-chat-message-reply` — `detail`: `{ id: any }`. «Responder»: {id}. A aplicação determina para qual campo a resposta se destina.
- `sf-chat-message-stop` — `detail`: `{ id: any }`. Parar para aguardar um documento, quando isso é permitido para display.canStop: {id}.

### Acessibilidade

- Tipo: artigo (`article`).
- Nome acessível: fornecido pelo componente.
- Teclas: `Tab`, `Enter`, `Escape`, `Shift+Enter`.
- Foco: Mensagem – `article` com o nome “Assistente” ou “Você” (no modelo `person` – autor ou “Você”), aguardando uma resposta – `aria-busy`. Cópias, avaliações, fontes e notas – botões padrão com nomes; a nota abre uma lista de fontes no seu próprio recurso e direciona o foco para ele; os resultados da cópia e da avaliação são exibidos em uma área educada na barra de ferramentas; erro e interrupção de conexão – `role=alert`. Na seção “O que está errado”, Enter envia, Escape remove; no detalhamento da tarefa, Enter responde em “Na minha versão”; no editor do modelo `person`, Enter salva, Shift+Enter move a linha, Escape desfaz.

### Marcação mínima

```html
<sf-chat-message></sf-chat-message> with element.message = {id: 'msg_03', role: 'assistant', status: 'completed', text: 'Férias anuais — 28 dias do calendário.'}
```

### Origem

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-message`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-message/rule.js#name=cl-chat-message`

## Veja também

- [Feed](/pt-br/smart/content/list-feed/) - O feed que contém a mensagem.
- [Campo de mensagem](/pt-br/sets/chat/chat-composer/) — Insira perguntas e anexe arquivos.
- [Confirmação de alteração](/pt-br/smart/actions/confirm-change/) — cartão de proposta dentro da resposta.
