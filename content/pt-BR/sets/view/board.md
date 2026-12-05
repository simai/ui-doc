---
title: "Quadro"
description: "Agrupe registros por status em colunas. Ao mover um cartão, altere o valor do campo que determina seu grupo."
---

# Quadro

:badge[sf-view-board]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

O quadro agrupa registros em colunas conforme o valor de um campo, como status do pedido, uma opção, a pessoa responsável ou um valor de sim ou não. Cada cartão representa um registro. Mover um cartão de coluna altera o valor do campo, e o aplicativo salva a alteração. O cabeçalho da coluna mostra o nome, a quantidade de registros e os valores monetários totais. A interface chama essa visualização de Kanban. Use-a quando os registros passam por etapas.

**Componente em versão preliminar do conjunto `view`.** O componente é distribuído em [SIMAI View](/pt-br/sets/view/) (`simai/ui-view`, pacote npm `@simai-studio/view`), sob a licença [Pro](/pt-br/sets/licence/). Consulte [Visualizações de dados](/pt-br/sets/view/#versão-do-conjunto) para ver a versão de cada componente.

## Exemplo

Os cartões representam ordens e as colunas representam seu status. Mova um cartão usando um mouse, toque ou teclado (pressione Enter para pegá-lo e as teclas de seta para movê-lo). O quadro mostra a nova colocação imediatamente. A aplicação salva ou rejeita. Neste exemplo, a aplicação se recusa a enviar uma ordem não paga. O cartão retorna à sua localização original e uma mensagem abaixo do exemplo explica o porquê.

:::example {id="smart-components/view-board/overview" label="Pedidos por status" preview=sandbox}
:::

## Marcação

O [Representação de dados](/pt-br/sets/view/view/) normalmente torna o quadro com `layout="board"`. Ele solicita uma janela de colunas da aplicação, passa o resultado para a placa e lida com seus eventos.

```html
<sf-view layout="board" aria-label="Pedidos" preferences-key="shop.orders"></sf-view>
```

Você também pode colocar o quadro em uma página por si só e lidar com seus eventos no código da página.

## Janela da coluna

A vista solicita colunas usando a mesma intenção `query.change` que a tabela, com o campo `window`: `{lanes: "status", per_lane: 20, totals: ["count", {sum: "amount"}]}`. A aplicação retorna uma resposta contendo os primeiros cartões em cada coluna, sua contagem de registros e seus totais.

```js
{
  answer: 'applied',
  sequence: payload.sequence,
  data: {
    columns: [/* campos de entrada, como em uma tabela */],
    records: [],
    total: 40,
    lanes: [
      {value: 'new', total: 12, records: [/* Os primeiros 20 */], cursor: 'new:20',
       totals: {amount: {RUB: '418000.00'}}},
      {value: 'paid', total: 3, records: [/* … */], cursor: null,
       totals: {amount: {RUB: '214500.00'}}},
    ],
    view_config: {layouts: {board: {/* configurações do quadro/painel */}}},
  },
}
```

`cursor` é o cursor para Mostrar mais na coluna (`null` significa que não há mais cartões). Mostrar mais envia o mesmo pedido com `lane` e `cursor` na janela.

## Configurações da placa

A aplicação retorna as configurações em `view_config.layouts.board`.

| Chave | O que controla |
|:---|:---|
| `lane_field` | Campo cujos valores definem as colunas. Suas opções fornecem seus nomes, ordem e cores. |
| `lanes` | ordem das colunas, colunas ocultas e colunas colapsadas |
| `empty_lanes` | Se deve mostrar colunas vazias |
| `card_fields` | Até quatro campos abaixo do título do cartão, exibidos pelos renderizadores de campo compartilhados do SIMAI Framework |
| `totals` | Contagem recorde e totais monetários em cada cabeçalho de coluna |
| `limits` | Limite de coluna suave. Uma contagem como ”5 / 4” é destacada, mas os usuários ainda podem mover cartões para a coluna. |
| `order` | `sort` usa a ordem de classificação da vista. O `manual` usa a ordem manual quando a fonte tem um campo de ordem e nenhuma classificação é selecionada. |
| `per_lane` | Número de cartões por coluna na primeira janela |

## Mover um cartão

`board.moves` fornece as regras de movimento. Enquanto um cartão está sendo movido, as colunas indisponíveis são esmaecidas e explicam o porquê. Eles estão desativados no menu Mover para o cartão. Um conselho autônomo emite um evento para a mudança. Passe a resposta da aplicação para `settleMove()`.

```js
board.moves = {sent: {from: ['paid'], reason: 'Em ”Enviado” – apenas de ”Pago”.»'}};
board.addEventListener('sf-view-board-move', async (event) => {
  const {id, field, to, revision} = event.detail;
  const answer = await save(id, field, to, revision);
  board.settleMove(id, answer.ok ? {answer: 'applied'} : {answer: 'refused', reason: answer.reason});
});
```

Se a aplicação rejeitar a mudança, o cartão retornará à sua localização original. Uma mensagem e uma região ao vivo relatam o motivo. O foco permanece no cartão.

## Acessibilidade

O quadro tem uma parada Tab. Esquerda e direita se movem entre colunas. Para cima, para baixo, para casa e fim, navegue dentro de uma coluna. O espaço seleciona um cartão, Enter o pega e as teclas de seta o movem. Shift+F10 abre o menu do cartão e Escape limpa a seleção. Abaixo de 600 px, uma coluna aparece em um momento abaixo de um switcher de coluna com contagens.

## Veja também

- [A apresentação de dados](/pt-br/sets/view/view/) — `layout="board"` e a porta de dados.
- [Cartões](/pt-br/sets/view/cards/) — Uma grade de recorde sem colunas de quadro.

## Referência da API

Esta referência vem do manifesto componente do pacote `view` no lançamento `view-b3726e054f88`, construído contra o lançamento Framework `ui-22467e65a6a9`. Ele é atualizado a cada lançamento. Para corrigir uma descrição, edite o manifesto.

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `search-placeholder` corresponde a `searchPlaceholder`. A propriedade do atributo `template` se chama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-view-board>` |
| Finalidade | A placa do conjunto `view`. Colunas representam valores de um campo. Os cartões exibem até quatro campos na colocação Resumo. Mover um cartão muda o campo de agrupamento, sujeito à aceitação da aplicação. `<sf-view layout="board">` torna o quadro a partir de uma janela de coluna. |
| Contrato | `smart.view-board`, versão `1.5.2` |
| Distribuição | Pacote `view` ( `SF_BOOT_CONFIG.packages.view` ) |
| [Ciclo de vida](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | experimental: A API pode mudar entre as versões. |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | `host-required` |
| Preparação antes da chegada do código. | O servidor está registrando `data-sf-skeleton="block"`; não possui um esqueleto definido ao carregar os dados ([Espaço reservado antes do carregamento do código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código)) |

### Atributos

- `template` — `string`, por padrão `default`, valores: `default`. Nome do modelo de renderização; `default` — padrão.
- `root-class` — `string`, por padrão, vazio. As classes CSS para o elemento desenhado.
- `root-style` — `string`, por padrão, está vazio. Os estilos para o elemento desenhado, como `max-width: 20rem`.
- `size` — `string`. Padrão: `1/2`. Valores: `1/2`, `1`. Passo de tamanho para cabeçalhos de coluna, cartões e seu conteúdo.
- `title-field` — `string`. Padrão: `title`. Chave de registro para o título do cartão, caindo de volta para `title`, `name`, ou `id`.
- `order-field` — `string`. Vazio por padrão. Campo de origem para pedidos manuais (`describe().order_field`). Sem ele, a coluna segue a ordem de classificação da vista.
- `sort-active` — `boolean`. Padrão: `false`Indica um tipo ativo, que desativa a ordem manual dentro das colunas.
- `selectable` — `boolean`. Padrão: `true`. Adiciona caixas de seleção de seleção aos cartões. Espaço seleciona um cartão.
- `creatable` — `boolean`. Padrão: `false`. Adiciona “+” ao cabeçalho da coluna e Novo registro ao seu menu. Emite `create` com o valor da coluna.
- `movable` — `boolean`. Padrão: `true`. Oferece movimentos de cartão. `false` rejeita cada movimento com “Você não tem permissão para editar”.
- `sums-pending` — `boolean`. Padrão: `false`. Reserva uma linha de totais vazios em cada cabeçalho até `setLaneTotals` total de suprimentos. Use-o para páginas que calculam totais após a exibição de cartões. `sf-view` omite este atributo porque os totais chegam com os cartões.
- `aria-label` — `string`. Vazio por padrão.
- `lanes` — `array`. Padrão: `[]`. Resposta da aplicação contendo o primeiro `per_lane` cada coluna registra, sua contagem total de registros filtrados, totais monetários e um cursor Mostrar mais.
- `fields` — `array`. Padrão: `[]`. Definições de campo (`sf-view` opções para o campo de agrupamento determinam a ordem, os títulos e as cores das colunas. Compartilhado SIMAI Os renderizadores de campo do Framework exibem os campos de cartão.
- `options` — `object`. Padrão: `{}`. `layouts.board` e `simai.view-config/1`: `lane_field`, `lanes {order, hidden, collapsed}`, `empty_lanes` `show|hide`, `card_fields` (até quatro), `totals` (`count`, `{sum: key}`), `limits {lane: n}` (limites suaves), `order` `sort|manual`, `per_lane` (20), `swimlane_field` (reservado).
- `moves` — `object`. Padrão: `{}`. Regras de movimento da aplicação: `{<Para onde?>: {from: [...], reason}}`. Enquanto um cartão é mantido, uma coluna que o rejeita é esmaecida e explica por quê. Ele está desativado em Mover para.
- `actions` — `array`. Padrão: `[]`. Ações de acolhimento para cartões selecionados, listados após Mover para.
- `selected` — `array`. Padrão: `[]`. Selecionado `id`.

### Métodos

- `settleMove(args: object)` — retorna `object`. Anfitrião resposta a um movimento. `{answer: applied, record?}` mantém a nova posição. `refused` e `conflict` (`{reason, message}`) restaura o cartão e relata a razão.
- `appendLane(args: object)` — retorna `object`. Ane os próximos registros da aplicação para uma coluna (resposta a `more`).
- `setLaneTotals(args: object)` — retorna `object`. Aplica os totais das colunas recebidas após os cartões (`[{value, totals}]`, valores por moeda). Cartões e cursores permanecem no lugar.

### Eventos

Todos os eventos são associados diretamente ao elemento e aparecem. Conforme explica o glossário geral: [Nomes e termos comuns](/pt-br/guide/smart-components/names/). Os eventos básicos do elemento são listados no capítulo [Modelo de componente → Interface básica](/pt-br/guide/smart-components/model/#interface-básica).

- `sf-view-board-move` — `detail`: `{ id: any, field: string, from: string, to: string, before: any, revision: string|null, how: string }`. Um cartão movido usando arrastar e soltar, o teclado, o menu do cartão ou a barra de ação. O cartão aparece em sua nova posição, esmaecido até que a aplicação responda com `settleMove`. Cancelar o evento rejeita a mudança imediatamente.
- `sf-view-board-open` — `detail`: `{ id: any }`. O usuário selecionou o título do cartão ou Abrir em seu menu (vocabulário: `open`). A aplicação abre o cartão de registro (`sf-view-properties`).
- `sf-view-board-create` — `detail`: `{ field: string, value: string }`. O usuário selecionou “+” em uma coluna. A aplicação abre um novo registro com o valor da coluna.
- `sf-view-board-more` — `detail`: `{ lane: string, cursor: string|null, offset: number }`. O usuário selecionado Mostrar mais em uma coluna. A aplicação responde com `appendLane` e os próximos registros dessa coluna.
- `sf-view-board-select` — `detail`: `{ ids: array }`. Seleção alterada (vocabulário: `select`).
- `sf-view-board-save` — `detail`: `{ collapsed: array, hidden: array, order: array }`. Uma coluna foi colada, expandida ou oculta. A visão persiste as configurações da placa resultantes (`layouts.board.lanes`).
- `sf-view-board-apply` — `detail`: `{ action: any, ids: array, scope: string }`. Uma ação de host foi selecionada para os cartões verificados na barra de ação.

### Acessibilidade

- Função: região (`region`).
- Nome acessível: fornecido pelo componente.
- Teclas: `Tab`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, `Space`, `Escape`.
- Foco: A região leva o nome de `aria-label`, caindo de volta para ”Kanban”. Tem uma parada Tab. Esquerda e direita se movem entre colunas. Mova-se para cima e para baixo entre o cabeçalho, cartões e Mostrar mais. Uma região educada ao vivo anuncia cada movimento e rejeição. O foco permanece no cartão após um movimento aceito.

### Origem

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-board`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-board/rule.js#name=cl-view-board`
