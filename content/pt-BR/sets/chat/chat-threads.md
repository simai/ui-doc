---
title: "Lista de conversas"
description: "Agrupe conversas por dia da última alteração, destaque a conversa aberta e permita renomear, arquivar e carregar mais conversas."
---

# Lista de conversas

:badge[sf-chat-threads]{variant=outline scheme=on-surface size=1/2} :badge[2.0.5]{variant=outline scheme=on-surface size=1/2}

A lista mostra as conversas da pessoa com assistentes ou com outras pessoas, da mais recente para a mais antiga. Ela agrupa as conversas pela data da última alteração, destaca a conversa aberta e permite renomear ou arquivar conversas na própria lista. Quando o usuário chega ao fim da lista, ela solicita a próxima página. O aplicativo fornece as conversas. Coloque a lista na coluna lateral do chat.

**Componente do conjunto `chat`.** O componente é distribuído em [SIMAI Chat](/pt-br/sets/chat/) (`simai/ui-chat`, pacote npm `@simai-studio/chat`), sob a licença [Pro](/pt-br/sets/licence/). O exemplo e a referência desta página usam a versão do conjunto carregada pelo site. O selo indica a versão do componente nessa distribuição. Consulte [Chat](/pt-br/sets/chat/#versão-do-conjunto) para ver as versões dos demais componentes.

## Exemplo

:::example {id="smart-components/thread-list/overview" label="Conversas agrupadas por dia, com a segunda aberta"}
:::

## Marcação

Adicione o elemento na marcação. Forneça conversas de um script usando `setThreads()`.

- Conversa — `{id, title, updated_at, archived, caption, unread, avatar}`: `caption` – título indicando com quem a conversa é ou a última mensagem, `unread` – número de mensagens não lidas, `avatar` – `{image_url, text}`.
- `selected` refere a uma conversa aberta. A lista em si não altera nada: após `sf-chat-threads-open`, a aplicação inicia a conversa e estabelece `selected`.
- Use o slot `footer` para conteúdo abaixo da lista.

## Variações

### Sem grupos

Use o `group-by="none"` para uma única lista sem cabeçalhos Hoje, Ontem ou Anteriores, por exemplo, em conversas entre pessoas onde a mensagem mais recente é mais importante. Use o `no-archive` para remover o arquivo, o `no-create` para remover o novo botão de conversa e o `no-manage` para remover as ações da linha.

:::example {id="smart-components/thread-list/ungrouped" label="Uma lista de conversas sem arquivo"}
:::

## Estados

### Carregando

Enquanto a primeira página está carregando, `setLoading(true)` exibe o formato de uma lista e indica que ela está ocupada.

:::example {id="smart-components/thread-list/state-loading" label="Carregamento da primeira página"}
:::

### Sem conteúdo

Se não há conversas, a lista indica isso e sugere iniciar uma nova.

:::example {id="smart-components/thread-list/state-empty" label="Nenhuma conversa iniciada"}
:::

## Quando usar

### Dados e eventos

Os métodos `setThreads()`, `appendThreads()`, `upsert()` e `removeThread()` modificam a lista; `setStatus()` apresenta uma frase em vez de uma lista – por exemplo, um erro. Tudo o que uma pessoa faz, ocorre através de eventos:

- `sf-chat-threads-open` — `{id}`, a pessoa inicia a conversa.
- `sf-chat-threads-create` — nova conversa.
- `sf-chat-threads-rename` — `{id, title}`, a reunião foi renomeada no local.
- `sf-chat-threads-archive` e `sf-chat-threads-restore` — `{ids, id}`;
- `sf-chat-threads-apply` — `{action, id}`, uma das funcionalidades da aplicação a partir da propriedade `actions`.
- `sf-chat-threads-load-more` O fim da lista ficou visível enquanto `has-more` se a próxima página não carregar, ligue para `moreFailed()`.
- `sf-chat-threads-toggle` — `{archived}`, acesso ao arquivo e retorno.

```js
const list = document.querySelector('sf-chat-threads');
list.setThreads(await api.threads(), {hasMore: true});
list.addEventListener('sf-chat-threads-open', (event) => {
  openConversation(event.detail.id);
  list.selected = event.detail.id;
});
list.addEventListener('sf-chat-threads-load-more', async () => {
  try {
    const page = await api.threads({after: cursor});
    list.appendThreads(page.items, {hasMore: page.hasMore});
  } catch {
    list.moreFailed();
  }
});
```

### Avatar string

`avatar`: `shape` e `circle` (por defeito, uma pessoa) ou `square` (grupo ou canal). `icon` é um nome de ícone do Framework para usar no lugar de iniciais, por exemplo, para um canal, agente ou bot. Uma imagem em `image-url` tem precedência. Sem `avatar`, a linha omite a coluna avatar, não deixando espaço vazio em uma lista somente AI. As iniciais usam uma cor muda consistente derivada do título da conversa (`sf-avatar` `hue="auto"`, veja [Cor inicial](/pt-br/smart/content/avatar/#cor-das-iniciais)). `activity` (`running`, `waiting`, `done`, `stopped`, `failed`) mostra a atual fase do trabalho como um pequeno `sf-badge` na linha, com seu texto como o nome acessível. Uma conversa fixa (`pinned: true`) aparece no topo em Pinado (`pinned`) com um rótulo fixo sutil (`pinned-text`). Sem grupos (`group-by="none"`), conversas fixas simplesmente aparecem primeiro. A aplicação fornece comandos pin e unpin via `actions` (`{id: "pin", text: "Consolidar"}`), recebe `sf-chat-threads-apply`e passa de volta o registro com um atualizado `pinned`. A lista contém apenas conversas para a visão atual: arquivado com `archived`, de outra forma não arquivada. A renomeação inline limita um título a 120 caracteres.

## Acessibilidade

- A lista – navegação com uma parada: `Tab`, `↑`, `↓`, `Home` e `End`, que alternam entre as conversas, `Enter` e `Space`, que abrem.
- A conversa aberta tem `aria-current="page"`.
- `F2` começa a renomear. `Enter` salva e `Escape` cancela. `Shift+F10` ou a tecla Menu abre ações de linha.

## Referência da API

Esta referência vem do manifesto componente do pacote `chat` no lançamento `chat-1b76c55e12c8`, construído contra o lançamento Framework `ui-22467e65a6a9`. Ele é atualizado a cada lançamento. Para corrigir uma descrição, edite o manifesto.

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `search-placeholder` corresponde a `searchPlaceholder`. A propriedade do atributo `template` se chama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-chat-threads>` |
| Finalidade | Conversas de um usuário, novas: por dia, marcadas, renomeação no local, arquivo e ações via menu Framework, uma parada por aba, próxima página – ao atingir o fim. |
| Contrato | `smart.chat-threads`, versão `2.0.5` |
| Distribuição | Pacote `chat` ( `SF_BOOT_CONFIG.packages.chat` ) |
| [Ciclo de vida](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | experimental: A API pode mudar entre as versões. |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | `host-required` |
| Preparação antes da chegada do código. | O servidor está exibindo `data-sf-skeleton="rows"`; enquanto aguarda os dados, ele está desenhando seu esqueleto ([Espaço reservado antes do carregamento do código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código)). |

### Atributos

- `template` — `string`, por padrão `default`, valores: `default`. Nome do modelo de renderização; `default` — padrão.
- `root-class` — `string`, por padrão, vazio. As classes CSS para o elemento desenhado.
- `root-style` — `string`, por padrão, está vazio. Os estilos para o elemento desenhado, como `max-width: 20rem`.
- `has-more` — `boolean`, por padrão `false`. Existe a seguinte página: quando o fim pareceu chegar, a lista a solicita.
- `archived` — `boolean`, por padrão `false`. Exibe o arquivo: retornar à versão anterior, utilizando ”Retornar” em vez de ”Para o Arquivo”, sem iniciar uma nova conversa.
- `no-create` — `boolean`, por padrão `false`. Sem a opção de ”Nova Conversa”.
- `no-manage` — `boolean`, por padrão `false`. Sem ação, as linhas: não exibem menu e F2.
- `no-archive` — `boolean`, por padrão `false`. Sem arquivo: não há acesso a ele e também não há opção ”A Arquivo” no menu da linha.
- `group-by` — `string`, por padrão `day`, valores: `day`, `none`. `day` – grupos ”Hoje”, ”Ontem”, dia da semana, data em `updated-at` no fuso horário do leitor (como em `sf-list`). `none` – uma lista.
- `label` — `string`. Nome de navegação disponível; vazio — ”Conversas” ou ”Arquivo” no idioma da página.
- `loading` — `boolean`, por padrão `false`. Formato de lista, enquanto a primeira página está sendo carregada.
- `status` — `string`, por padrão, está vazio. A frase em vez de uma lista (erro); a linha em branco a remove.
- `selected` — `string`, por padrão, está vazio. Promove uma conversa; ao tocar, solicita a conversa através de {id}, e a aplicação a salva de volta.
- `threads` — `array` de `object`. Padrão: `[]`.
- `create-commands` — `array` de `object`, por padrão `[]`. As opções na barra, em vez de ”Nova Conversa”: [{id, texto, ícone?}], propriedade. Ao clicar na opção, cria {tipo: id}. Se a lista estiver vazia, permanece apenas ”Nova Conversa”, como antes; ”não criar” e ”arquivar” removem as opções.
- `actions` — `array`, por padrão `[]`.

### Métodos

- `setThreads(args: object|list)` — retorna `object`. Substitui a lista; restam apenas as conversas do tipo exibido (se estiver no arquivo ou não).
- `appendThreads(args: object|list)` — retorna `object`. A próxima página após a exibição; uma conversa que já está na lista não é repetida.
- `upsert(args: object)` — retorna `object`. Uma nova ou alterada conversa; substitui-se na sua data.
- `removeThread(args: object|string)` — retorna `object`. Remove uma conversa da lista.
- `moreFailed()` — retorna `object`. Sinais de que a próxima página não foi carregada. Chegando ao final da lista, solicita-o novamente.
- `rename(args: object|string)` — retorna `object`. Inicia a renomeação da conversa no local, como o F2.
- `openMenu(args: object|string)` — retorna `object`. Abre as ações de diálogo, como «⋯» na linha e Shift+F10.
- `setLoading(loading: boolean)` — retorna `null`. Enquanto a primeira página está sendo carregada: formulário de lista e ocupação da lista.
- `setStatus(message: string)` — retorna `null`. Frase em vez de lista (erro); vazio — remove-a.

### Eventos

Todos os eventos são associados diretamente ao elemento e aparecem. Conforme explica o glossário geral: [Nomes e termos comuns](/pt-br/guide/smart-components/names/). Os eventos básicos do elemento são listados no capítulo [Modelo de componente → Interface básica](/pt-br/guide/smart-components/model/#interface-básica).

- `sf-chat-threads-create` — `detail`: `{ kind?: string }`. Clicar em ”Novo Conversa” ou a opção de criação (`kind` – ou a opção `id`).
- `sf-chat-threads-open` — `detail`: `{ id: any }`. Uma pessoa solicita o início da conversa; a aplicação grava `selected` em seguida.
- `sf-chat-threads-rename` — `detail`: `{ id: any, title: string }`. A conversa foi renomeada no local; o novo nome é visível imediatamente. A aplicação, que não consegue salvá-lo, retorna o nome original através de um upsert.
- `sf-chat-threads-archive` — `detail`: `{ ids?: array, id: any }`. Arquivar `{ids, id}` (ID permanece para os ouvintes da versão 1.0).
- `sf-chat-threads-restore` — `detail`: `{ ids?: array, id: any }`. Restaurar `{ids, id}`.
- `sf-chat-threads-apply` — `detail`: `{ action: string, scope?: any, ids?: array, id: any }`. Uma das ações da aplicação em relação a uma linha: `{action, scope: entry, ids, id}`.
- `sf-chat-threads-load-more` — `detail`: `{ direction: any }`. O fim da lista apareceu na tela, até `has-more`: `{direction: after}`.
- `sf-chat-threads-toggle` — `detail`: `{ archived: boolean }`. Arquivo ou caminho de volta.

### Acessibilidade

- Função: navegação (`navigation`).
- Nome acessível: fornecido pelo componente.
- Teclas: `Tab`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, `Space`, `F2`, `Shift+F10`, `ContextMenu`, `Escape`.
- Foco: Uma parada no Tab para a lista (tabindex dinâmico: a linha em que se move pela última vez, caso não esteja aberta, ou a primeira); a linha aberta carrega `aria-current=page` e a fonte com peso médio, e, no modo de cores obrigatórias, a cor de destaque do sistema. F2 renomeia no local (Enter salva, Escape desfaz e não avança para a barra circundante; sair do campo salva o foco na linha); Shift+F10 ou a tecla de menu abrem as ações da linha; ”⋯” não é uma parada do Tab.

### Marcação mínima

```html
<sf-chat-threads selected="t1"></sf-chat-threads>
```

### Origem

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-threads`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-threads/rule.js#name=cl-chat-threads`
