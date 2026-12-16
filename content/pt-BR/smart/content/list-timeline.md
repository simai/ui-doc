---
title: "Linha do tempo"
description: "Apresente um histórico breve de eventos em uma linha vertical organizada por dia."
---

# Linha do tempo

:badge[sf-list-timeline]{value=1.7.0 variant=outline scheme=on-surface size=1/2}

Use a linha do tempo para um histórico curto lido de cima para baixo: atividades do servidor, auditoria, histórico de registros, notificações ou tarefas. Cada evento aparece em uma linha vertical com marcador de status, título, horário, autor e descrição. Eventos do mesmo dia compartilham um título. No fim da lista há um botão “Mostrar mais”.

Para conversas ou registros cuja leitura começa pela entrada mais recente, na parte inferior, use [feed](/pt-br/smart/content/list-feed/).

## Exemplo

:::example {id="smart-components/list-timeline/overview" label="Atividade" preview=sandbox log_console=true log_open=false}
:::

## Marcação

Envie eventos de exibição na ordem em que são exibidos como JSON renderizado no servidor ou através da propriedade `items`:

```html
<sf-list-timeline has-more>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "backup", "time": "2026-10-27T11:58:00+03:00", "status": "success",
       "title": "Cópia do site criada", "actor": "Agendador",
       "text": "1,2 GB, retenção de 30 dias"},
      {"id": "update", "time": "2026-10-27T09:05:00+03:00", "icon": "system_update_alt",
       "title": "Painel atualizado", "href": "/updates/"}
    ]}
  </script>
</sf-list-timeline>
```

Campos de eventos:

| Campo | | Valor |
|:---|:---|:---|
| `id` | obrigatório | Identificador de evento. Um evento com uma duplicação `id` é ignorado. |
| `title` | obrigatório | O que aconteceu. |
| `time` | | Avaliar o tempo como ISO 8601 com um desvio (`2026-10-27T11:58:00+03:00`) ou milisegundos. Um evento sem horário permanece com o dia do evento anterior. |
| `status` | | `success`, `warning`, `error` ou `info` define a cor do marcador. O padrão é o `neutral`. |
| `icon` | | Ícone no lugar de um ponto, como `add_circle` ou `system_update_alt`. |
| `actor` | | Pessoa responsável, como nome ou `{name, avatar, hue, system}`. Um nome avatar e negrito aparecem no início da linha. |
| `state` | | `done`, `current` ou `upcoming` transforma o evento em um [estágio](#etapas). |
| `text` | | Texto abaixo do título. |
| `href` | | Faz do título um link. |

O controle do evento é feito pelo elemento hospedeiro. Eventos consecutivos do mesmo dia compartilham uma mesma linha de título, independentemente de o elemento hospedeiro fornecer o mais recente primeiro para o histórico ou o mais antigo primeiro para um log.

## Variantes

### Grupos por dia

`group` • padrão `day` • [referência](#atributos)

`day` dá um título diário no fuso horário do leitor: "Hoje", "Amanhã", o dia da semana nos últimos sete dias ou a data para eventos mais antigos. `none` exibe uma lista. Use `label` para nomear essa lista para leitores de tela. `heading-level` define o nível do cabeçalho do dia (padrão `3`). Consulte o compartilhado [cabeçalho do grupo](/pt-br/smart/content/list/#título-do-grupo) para as classes a serem usadas no marcado personalizado.

:::example {id="smart-components/list-timeline/group" label="Agrupamento por dia e lista única" preview=sandbox}
:::

### Data e hora

`time-format`, `now` • padrão `relative` • [referência](#atributos)

`relative` exibe "há 2 minutos". `exact` exibe o horário ("11:58"), incluindo a data quando os grupos por dia estão desativados. Ao passar o mouse, sempre é exibido o data e hora exatos em uma dica.

O `now` define o momento instantâneo usado para calcular tempos relativos e grupos de dias. Caso contrário, aplica-se o relógio do leitor. Os tempos são atualizados a cada minuto e os grupos de dias às meias-noites. Os exemplos utilizam valores fixos de `now` para manter as etiquetas diárias estáveis.

:::example {id="smart-components/list-timeline/time-format" label="Horários relativos e exatos" preview=sandbox}
:::

### Etapas

Evento `state` • [campos do evento](#marcação)

Uma linha do tempo também pode mostrar o progresso em relação a um objetivo, como a realização de um pedido, a migração de um site ou a revisão de um documento. Defina o `state` de cada evento para `done`, `current` ou `upcoming`. A forma transmite o progresso e a cor transmite o status:

- Uma etapa concluída utiliza um ponto de cor destacada.
- A etapa atual utiliza um ponto sólido com um anel separado por uma pequena faixa.
- Uma etapa futura utiliza um círculo vazio com um anel suave.

Marcadores com `icon` usam as mesmas formas: um círculo preenchido, um círculo preenchido com anel, ou um círculo vazio com ícone. Um status `success`, `warning` ou `error` altera a cor, preservando a forma. Por exemplo, uma etapa atual com aviso usa um ponto amarelo com anel. Leitores de tela anunciam a etapa atual como o passo atual (`aria-current="step"`).

:::example {id="smart-components/list-timeline/steps" label="Etapas de um pedido e de uma migração de site" preview=sandbox}
:::

### Densidade

`density` • padrão `normal` • [referência](#atributos)

`normal` envolve o texto inteiro e separa os eventos com um espaço. `compact` trunca o texto com três pontos e exibe uma linha com o mesmo tamanho de um campo.

:::example {id="smart-components/list-timeline/density" label="Densidades normal e compacta" preview=sandbox}
:::

### Tamanho

`size` • padrão `1` • [referência](#atributos)

Use `1/2` em um lado do menu, `1` para tamanho regular e `2` para tamanho grande. O título, o tempo, o texto e o marcador crescem juntos.

:::example {id="smart-components/list-timeline/sizes" label="Tamanhos 1/2, 1 e 2" preview=sandbox}
:::

## Estados

### Sem eventos

`empty-text` • padrão: "Nenhum evento ainda" • [referência](#atributos)

Sem eventos, a trilha de navegação exibe uma única linha em tom baixo.

:::example {id="smart-components/list-timeline/empty" label="Linha do tempo vazia" preview=sandbox}
:::

### Carregar a página seguinte

`has-more`, `loading` • [referência](#atributos)

Com `has-more`, um botão "Mostrar mais" acompanha o evento final. Enquanto `loading`, exibe um indicador de carregamento e suprime requisições repetidas.

:::example {id="smart-components/list-timeline/more" label="Botão Mostrar mais" preview=sandbox}
:::

No primeiro exemplo nessa página, o botão adiciona mais eventos e então desaparece.

## Comportamento

### Próxima página

“Mostrar mais” dispara `sf-list-timeline-load-more` com `{direction: 'after', after}`, onde `after` é o `id` do evento último exibido. O hospedeiro define `loading`, adiciona a próxima página a `items` e limpa `has-more` após a última página.

```js
const timeline = document.querySelector('sf-list-timeline');
timeline.addEventListener('sf-list-timeline-load-more', async (event) => {
  timeline.loading = true;
  const page = await loadEvents({after: event.detail.after});
  timeline.items = [...timeline.items, ...page.items];
  timeline.hasMore = page.hasMore;
  timeline.loading = false;
});
```

### Título vinculado

Ao ativar um título vinculado, primeiro dispara `sf-list-timeline-navigate` com `{id, href}`. Um router de página pode cancelar a solicitação e navegar sozinho. Caso contrário, o navegador segue `href`. No primeiro exemplo, o evento "Dashboard atualizado" possui um link.

## Acessibilidade

- Os títulos de dia usam `heading-level`. Cada evento do dia forma uma lista ordenada nomeada pelo seu título.
- Uma palavra anuncia cada status. O marcador é decorativo.
- O elemento `time` contém o instante exato.
- A lista não anuncia eventos novos automaticamente. O elemento hospedeiro anuncia um evento se o leitor precisar ouvi-lo.
- A lista em si não recebe o foco. `Tab` realiza a navegação entre os links e "Mostrar mais". `Enter` abre um link. `Enter` ou `Space` ativa o botão.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `label` | string | vazio | — | O nome acessível da lista, quando não está agrupado e a página não tem nenhum título acima dela que o nomeie |
| `group` | string | `day` | `day`, `none` | `day` agrupa eventos consecutivos sob títulos de dia de calendário na lista `time-zone` ou no fuso horário do leitor. As etiquetas são hoje, ontem, um dia de semana na semana passada, ou uma data. Os dias seguem a ordem do evento. O `none` mostra uma lista. |
| `time-format` | string | `auto` | `auto`, `relative`, `exact` | `auto` utiliza `sf-time`. Sob um cabeçalho de dia, exibe o horário do relógio (“14:32”), mesmo no primeiro horário, porque o cabeçalho identifica o dia. Sem grupos de dias, utiliza o formato automático completo (“há 5 minutos”, “ontem, 19h40”, “5 de novembro”). `relative` sempre utiliza o horário relativo. `exact` exibe o horário abaixo dos cabeçalhos de dia e a data e horário em outros casos. O tooltip do `sf-time` fornece o timestamp completo ao passar o foco ou o mouse. O `datetime` armazena o instante ISO. |
| `time-zone` | string | vazio | — | O fuso horário em que os eventos estão escritos, um nome IANA (Europa/Moscú), para um produto que conhece a zona do site ou da pessoa, como o fuso horário do sf-time (decisão do proprietário C183 (3)): cada sf-time da lista toma-o, e os títulos do dia, hoje e ontem e a meia-noite em que se movem são os dias dessa zona; vazio ou um nome que o navegador não sabe: a própria zona do leitor |
| `now` | string | vazio | — | O momento relativo horas e os títulos de dia contam, ISO 8601, passados para cada sf-time; vazio: o relógio do leitor (o sf-time se redessenha enquanto relativo, a lista de seus títulos de dia à meia-noite) |
| `collapse` | inteiro | `5` | a partir de 0 | Se um dia conter mais do que este número de eventos consecutivos do mesmo tipo e ator, exiba os primeiros eventos e compacte os demais atrás de "N mais". Um único evento restante permanece visível. Ao ativar a linha, expanda-a no local, foque no primeiro evento revelado e anuncie a expansão. Eventos sem ator e etapas de processo são excluídos. Zero desativa a compactação. |
| `sticky-headings` | booleano | não | — | Os títulos do dia ficam à vista enquanto a lista rola (a cabeça pegajosa da lista de bloqueios, C40), a superfície sólida do lugar atrás deles |
| `size` | string | `1` | `1/2`, `1`, `2` | A escada: a frase é a linha e o tipo do degrau, a meta- linha e a marcação do comentário o degrau abaixo, o marcador (.`sf-featured-icon`) e a linha do avatar o degrau abaixo. 1/2 para um painel lateral |
| `heading-level` | inteiro | `3` | 2 a 6 | O nível dos títulos do dia no contorno da página |
| `has-more` | booleano | não | — | Mais eventos estão disponíveis. Um botão "Mostrar mais" após o último evento dispara `sf-list-timeline-load-more`. |
| `loading` | booleano | não | — | A próxima página está a caminho: o botão mostra que está ocupado e não pede mais nada. Enquanto não há eventos (primeira página), a lista mostra três linhas de espaço reservado e anuncia "Carregando…", em vez de uma linha vazia (1.7). |
| `empty-text` | string | — | — | Linha escura exibida quando a lista está vazia. O valor padrão localizado é “No events yet” em inglês. |
| `items` | lista | `[]` | — | Eventos em ordem de exibição (mais recentes primeiro, como em um histórico, ou mais antigos primeiro, como em um registro), cada um `{id, title, time?, text?, note?, actor?, status?, icon?, href?, kind?, state?, change?, changes?, items?, summary?, slot?}`. `time` é data e hora ISO 8601 (com deslocamento) ou milissegundos, exibido por sf-time. `actor` é um nome ou `{name, avatar?, hue?, system?}`: exibe um sf-avatar e o nome em negrito no início da frase (para um autor de sistema, apenas o nome). `status` (success, warning, error, info; neutro por padrão) colore o marcador: error, warning e success o colorem, info é anunciado em palavras. `icon` é o ícone no marcador (`.sf-featured-icon`); caso contrário, o ícone do tipo (comment: chat_bubble, sms: phone_iphone); caso contrário, um ponto. O tipo `comment` coloca `text` em uma caixa abaixo da linha de detalhes. `note` (1.7) são palavras do host para qualquer evento (o motivo da alteração de um campo), na mesma caixa abaixo da linha de detalhes. `state` (done, current, upcoming) exibe os eventos como etapas, com `aria-current=step` em current. `change {label, before, after}` (ou a lista `changes`) exibe sf-change. `href` transforma o título em link. `items` são eventos aninhados (mesmos campos; ids únicos em toda a lista; até três níveis): ficam recolhidos sob uma linha discreta de expansão com `summary`, caso contrário "Mais N eventos", e ao clicar são exibidos no lugar, um nível menor: paradas de rota, movimentação de encomendas, o meio de um registro longo. `slot` nomeia um slot do elemento: conteúdo do host abaixo da linha de detalhes do evento (cartão do entregador, botões). Uma propriedade ou ilha JSON impressa pelo servidor; o host acrescenta a próxima página a ela. Um evento sem id ou título, ou com um id já visto, é ignorado. |

#### Comum a todos os componentes

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. O `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes personalizadas CSS para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, como `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente no elemento em camelCase. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

O componente não expõe métodos públicos.

### Eventos

Os eventos são disparados no elemento e propagam. Seus nomes utilizam [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Veja [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-list-timeline-navigate` | `{ id: string, href: string }` | Uma pessoa pressionou o link título de um evento (vocabulário §5 navega {id, href}). Um pedido: uma página cancela-o para ir lá (um router); não cancelado, o navegador segue href. Uma pressione com uma tecla modificadora ou um botão do meio abre o link em outro lugar e não pede nada |
| `sf-list-timeline-load-more` | `{ direction: string, after: string }` | O usuário pressionou “Mostrar mais.” `direction` é `after`, e `after` é o `id` do evento último exibido. Defina `loading`, adicione a próxima página a `items` e limpe `has-more` quando nenhuma página restar. |
| `sf-list-timeline-expand` | `{ run: string, ids: string, count: number }` | O usuário pressionou “Mais N”. Os eventos compactados expandem no local e o primeiro recebe o foco. `detail` contém `run` (o ID do primeiro evento compactado), `ids` (os IDs revelados) e `count`. Nenhum resposta é necessário. Um hospedeiro carregando eventos posteriormente pode utilizar este sinal. |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-list-timeline>`, contrato `smart.list-timeline`, versão `1.7.0` |
| Distribuição | Release Framework `ui-87018fb0417e` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Documentado e testado em sua própria situação. A verificação do produto está pendente, e as versões futuras podem alterar o componente. |
| Antes de carregar o código | Não há esqueleto. Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Anunciado como uma lista. Forneça um rótulo ou `aria-label`. O `Tab` segue títulos vinculados, cada `sf-time` com uma dica de tooltip, "N mais" linhas, e o botão "Mostrar mais" na sequência. O `Enter` segue um link. O `Enter` ou `Space` ativa um botão. O `Escape` oculta a dica de tempo. |
| Origem | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list-timeline` |
| Regra da classe | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list-timeline` |

## Veja também

- [Feed](/pt-br/smart/content/list-feed/) — entradas exibidas com as mais recentes no fim da lista.
- [Lista](/pt-br/smart/content/list/) — linhas interativas.
- Receitas: [Cartão de registro](/pt-br/recipes/edit/record-card/), [Painel de borda com cartões](/pt-br/recipes/notify/dashboard/) e [Estado da ordem ou solicitação](/pt-br/recipes/progress/order-status/).
