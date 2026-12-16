---
title: "Feed"
description: "Exiba uma coluna rolável de mensagens, comentários ou registros de atividade, com a entrada mais recente na parte inferior."
---

# Feed

:badge[sf-list-feed]{value=1.6.0 variant=outline scheme=on-surface size=1/2}

O feed organiza as entradas em uma coluna com rolagem e mantém as mais recentes na parte inferior. Use-o para conversas, comentários em tarefas, histórico de atividades, registros ou progresso de uma tarefa. Ao carregar entradas antigas no topo, ele preserva a posição de leitura. Uma nova entrada só aparece automaticamente na tela se o leitor já estiver no fim ou se ele próprio tiver enviado a entrada.

Para linhas que o usuário pode abrir, renomear ou usar para executar ações, use [lista](/pt-br/smart/content/list/). O feed envia solicitações por eventos. Cabe ao aplicativo carregar os dados, definir cada entrada e escolher como exibi-la.

## Exemplo

:::example {id="smart-components/list-feed/overview" label="Comentários" preview=sandbox log="sf-list-feed-load-more sf-list-feed-completed sf-list-feed-failed sf-list-feed-cancelled" log_console=true log_open=false}
:::

## Marcação

Dê ao elemento um nome acessível e ao seu container uma altura. O feed preenche o container e permite rolagem dentro dele:

```html
<div style="display: flex; flex-direction: column; block-size: 32rem">
  <sf-list-feed label="Comentários">
    <div slot="empty">Ainda não há comentários</div>
  </sf-list-feed>
</div>
```

```js
const feed = document.querySelector('sf-list-feed');
feed.setItems({items: await api.comments(taskId), options: {hasMore: true}});
```

Os itens são dados simples. O feed lê `id` (chave estável exigida), `author`, `own`, `growing`, `revision`, `wait` (`delayed`, `stopped`, `network`, `none`) e `error` (`{reason, message}`). O renderizador padrão e as notificações usam `author-name` e `text`. Outros campos estão disponíveis para o renderizador do elemento hospedeiro.

O slot `empty` substitui a coluna quando não houver entradas.

## Estados

### Vazio

Até que os registros cheguem, o feed exibe a posição `empty` no lugar da coluna.

:::example {id="smart-components/list-feed/state-empty" label="Feed vazio"}
:::

### Entrada recebida em fluxo contínuo

Para uma resposta chegando em pedaços, defina `growing: true` enquanto o remetente estiver escrevendo e chame `upsert()` com o texto mais longo para cada pedaço. Uma entrada crescente tem `aria-busy` e não é anunciada.

:::example {id="smart-components/list-feed/state-growing" label="Entrada recebida em fluxo contínuo"}
:::

## Comportamento

### Dados de uma fonte

`data-sf-source` • `data-sf-fields`

Com o atributo `data-sf-source`, o feed lê sozinho a fonte no servidor. Enquanto a primeira página está a caminho, no lugar do estado vazio aparece uma linha com spinner "Carregando registros". Se a leitura falhar: "Não foi possível carregar os registros" com "Tentar novamente" (evento `sf-list-feed-retry`), "Sem acesso" ou a mensagem do servidor; uma resposta sem registros mostra o estado vazio normal. Sem fonte, o mesmo é ativado pela configuração `loading` e pelo método `loadFailed()`. Mais detalhes em [Dados da página](/pt-br/guide/smart-components/data/#dados-da-página-data-sf-source).

```html
<sf-list-feed label="Histórico do pedido" data-sf-source="order-events" data-sf-endpoint="/data"></sf-list-feed>
```

### Entradas anteriores

Com `has-more`, um botão "Mostrar anterior" aparece no topo. Ao atingir o topo, solicita-se entradas anteriores uma vez por meio de `sf-list-feed-load-more` com `{direction: 'before', before}`, onde `before` é o `id` da primeira entrada visível. Passe a resposta para `prependItems({items, options: {hasMore}})` para inserir entradas mais antigas sem deslocar o que o leitor vê. Em caso de falha, chame `earlierFailed()` para habilitar novamente o botão.

```js
feed.addEventListener('sf-list-feed-load-more', async (event) => {
  const page = await api.comments(taskId, {before: event.detail.before});
  feed.prependItems({items: page.items, options: {hasMore: page.hasMore}});
});
```

### Entradas novas e atualizadas

`upsert({item})` adiciona uma entrada ou a atualiza em local. O elemento da entrada permanece o mesmo, preservando o foco em um botão dentro de uma entrada em crescimento. `upsert({item: saved, options: {replaces: localKey}})` substitui uma entrada local pela resposta do servidor na mesma posição. Defina `changes` para escolher como entradas com o mesmo `id` são comparadas: `content` compara campos e `view` por padrão, enquanto `revision` depende do hospedeiro incrementar a revisão a cada alteração.

O botão "Ir para o mais recente" rola até o final e move o foco lá. `scrollToLatest({options: {instant, focus}})` faz o mesmo. `isAtLatest()` informa se o final está visível.

### Renderização personalizada de entradas

A propriedade `renderItem(entry, context)` retorna um nó, uma string renderizada como texto, ou `null`. `context` contém `view`, `previous`, `next`, `first`, `last` (os primeiros e últimos itens em uma execução pelo mesmo autor), `own`, `growing`, `index`, `document` e `feed`. Sem um renderizador, a alimentação mostra o autor acima da primeira entrada em cada execução e renderiza texto simples. As máquinas que fornecem HTML manipulam sua própria renderização e sanidade.

:::example {id="smart-components/list-feed/custom-render" label="Entradas"}
:::

O renderer pode usar `.sf-list-feed__item` com `--own`, `--first`, `--last` para execuções de autor e `--end` para a entrada final.

### Eventos do fluxo de dados

Uma entrada crescente envia `sf-list-feed-begun` quando chega e `sf-list-feed-chunk` em atualizações que a re-renderizam. Termina com exatamente um dos `sf-list-feed-completed`, `sf-list-feed-failed` (`{id, reason, message}`), ou `sf-list-feed-cancelled`. O `cancel(id)` interrompe imediatamente a renderização de crescimento adicional. O hospedeiro instrui o remetente a parar.

### Métodos

Todo método exceto `isAtLatest()` retorna um resultado: `{outcome: 'applied'}` ou `{outcome: 'refused', reason}`.

| Método | Comportamento |
|:---|:---|
| `setItems({items, options: {hasMore}})` | Substitua o feed e mostre o seu fim sem anunciar o seu conteúdo. |
| `prependItems({items, options: {hasMore}})` | Insira entradas mais antigas no topo, conserve a posição de leitura e complete o pedido. |
| `upsert({item, view?, options: {replaces?}})` | Adicione um item ou atualize-o no lugar. |
| `setView({id, view})` | Adicionar ao `view` de uma entrada exibida. |
| `detach(id)` | Remova uma entrada e termine o seu fluxo como `cancelled`. |
| `cancel(id)` | Pare de renderizar uma entrada crescente. |
| `redraw(id?)` | Render uma entrada ou todas as entradas. |
| `requestEarlier()` | Solicite entradas mais antigas como o botão. Razões de recusa: `loading`, `no-more`, `prevented`. |
| `earlierFailed()` | Relatar uma carga falhada e reativar o botão. |
| `scrollToLatest({options: {instant, focus}})` | Desloque para a entrada mais recente. Defina o `focus` para focar. |
| `announce(text)` | Anunciar uma vez através da região ao vivo educada (até 240 caracteres). |

## Acessibilidade

- A região scrollável é uma parada `Tab` nomeada por `label`, com um valor padrão localizado (“Feed” em inglês).
- O log interno (`role="log"`) desativa o `aria-live`. Um único região de atualização educado anuncia as atualizações. Com `live="polite"` (padrão), cada entrada concluída por outro autor é anunciada uma vez. Com `live="off"`, o hospedeiro trata os anúncios usando `announce()`. Defina `announceItem(entry, context)` para personalizar os anúncios.
- A partir de uma entrada focada, `↑` e `↓` movem-se entre entradas. `Home` e `End` movem-se para a primeira e última carregadas. `↑`, em requisições iniciais, acessa entradas mais antigas. Controles dentro de uma entrada mantêm seu próprio comportamento de teclado.
- A rolagem suave respeita `prefers-reduced-motion`.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `changes` | string | `content` | `content`, `revision` | Como dois escreve de uma entrada comparam (§18.4). |
| `has-more` | booleano | não | — | O histórico anterior existe: o botão anterior mostra, e chegando ao topo pede por ele. |
| `loading` | booleano | não | — | Primeira página a caminho: no lugar do estado vazio, sf-empty-state processing inline, spinner e "Carregando registros" (`loading-text`), e nunca "Ainda não há registros". É encerrado por `set-items` e `load-failed`. |
| `label` | string | — | — | O nome acessível da região; vazio é “Feed” na linguagem da página. |
| `live` | string | `polite` | `polite`, `off` | polite: uma entrada terminada de outra pessoa é anunciada uma vez. off: o hospedeiro anuncia através do `announce()`, ou nada é. |
| `items` | lista de objetos | `[]` | — | Os itens em ordem de exibição, primeiro mais antigos; dados simples, cada um com um id. |

#### Comum a todos os componentes

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | `default` | Nome do modelo de renderização. O `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes personalizadas CSS para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, como `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente no elemento em camelCase. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

| Método | Devolve | Comportamento |
|:---|:---|:---|
| `setItems(args: object)` | objeto | Substituir o feed inteiro e mostrar o seu fim. O que ele contém não é anunciado. |
| `prependItems(args: object)` | objeto | Histórico anterior acima, sem mover o que está sendo lido; termina o pedido anterior. |
| `upsert(args: object)` | objeto | Adicione uma entrada no final ou atualize-a no lugar; desenhada novamente apenas quando algo que mostra muda. |
| `setView(args: object)` | objeto | Mergulhe na visão de uma entrada já mostrada. |
| `detach(args: object\|string)` | objeto | Tire uma entrada para fora; um fluxo que foi cancelado. remove() fica com o próprio navegador. |
| `cancel(args: object\|string)` | objeto | Pare de desenhar uma entrada em crescimento agora; o stream termina cancelado. |
| `redraw(args?: object\|string)` | objeto | Desenhe uma entrada novamente, ou todas elas, após as entradas do próprio renderizador terem sido alteradas. |
| `requestEarlier()` | objeto | Peça histórico anterior, como o botão e chegar ao topo; nada enquanto um pedido está fora. |
| `earlierFailed()` | objeto | O hospedeiro não pôde carregar o histórico anterior: o botão é novamente ativado. |
| `loadFailed(args: object)` | objeto | A primeira leitura falhou e não há nada para mostrar: no lugar do estado vazio, um erro como no sf-search (sf-empty-state). `error`: fonte indisponível, "Tentar novamente" envia `retry`; `no-access`: sem acesso; `refused`: mensagem do host (`text`), sem nada para clicar. O próximo `set-items` o remove. A fonte sf.data (`data-sf-source`) o chama sozinha. |
| `scrollToLatest(args?: object)` | objeto | Desloque para a última entrada; com foco, o foco se move para ela. |
| `announce(args: object\|string)` | objeto | Diga algo uma vez através da região ao vivo educada do feed (cortar em 240 caracteres). |
| `isAtLatest()` | booleano | Se o fim do feed está em visão. |

### Eventos

Os eventos são disparados no elemento e propagam. Seus nomes utilizam [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Veja [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-list-feed-load-more` | `{ direction?: any, before: any }` | Histórico anterior é solicitado para: {direção: antes, antes}. Cancelá- lo é o `earlierFailed()`. |
| `sf-list-feed-retry` | objeto vazio | "Tentar novamente" no erro (`load-failed error`; dicionário §5, `retry`): o componente mostra o indicador de carregamento e o host repete a mesma solicitação (a fonte sf.data faz isso sozinha). Cancelar o evento mantém o erro. |
| `sf-list-feed-begun` | `{ id: any }` | Chegou uma entrada crescente (vocabulário §5. 2). |
| `sf-list-feed-chunk` | `{ id: any, revision?: string }` | Uma entrada crescente mudou e foi desenhada novamente, no lugar. |
| `sf-list-feed-completed` | `{ id: any }` | Ele parou de crescer inteiro. |
| `sf-list-feed-failed` | `{ id: any, reason: string, message: string }` | Ele parou de crescer com um erro: {id, raciocínio, mensagem}. |
| `sf-list-feed-cancelled` | `{ id: any }` | O fluxo foi parado: cancele, espere parado, a entrada desligado, a alimentação substituída. |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-list-feed>`, contrato `smart.list-feed`, versão `1.6.0` |
| Distribuição | Release Framework `ui-87018fb0417e` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Requer um aplicativo host conectado através de uma porta e pode mudar em futuras versões. |
| Antes de carregar o código | Não há esqueleto. Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Anunciado como uma região de página. O componente define seu próprio nome. Teclado: `Tab`, `Enter`, `Space`, `↑`, `↓`, `Home`, `End`. |
| Origem | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list-feed` |
| Regra da classe | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list-feed` |

## Veja também

- [Lista](/pt-br/smart/content/list/) — uma lista de linhas acionáveis.
- [Posição de leitura](/pt-br/guide/functions/screen/reading-position/) — `SF.readingPosition`, o comportamento subjacente ao feed.
- Recipe: [Lista de correio e conversa](/pt-br/recipes/find/mail-chat-list/).
