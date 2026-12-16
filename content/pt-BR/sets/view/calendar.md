---
title: "Calendário"
description: "Mostre os registros por mês, semana, dia ou lista. Permita mover e redimensionar compromissos com o mouse, o toque ou o teclado."
---

# Calendário

:badge[sf-view-calendar]{variant=outline scheme=on-surface size=1/2} :badge[1.3.3]{variant=outline scheme=on-surface size=1/2}

O calendário mostra os registros por data, em uma grade mensal de seis semanas, em uma visão semanal ou diária por hora ou em uma lista agrupada por dia. Use o mouse, o toque ou o teclado para mover um registro ou ajustar sua duração pela borda. O calendário mostra a alteração de imediato. O aplicativo salva a alteração ou explica por que a rejeitou. Use o calendário quando a data for o principal critério de organização dos registros.

**Componente em versão preliminar do conjunto `view`.** O componente é distribuído em [SIMAI View](/pt-br/sets/view/) (`simai/ui-view`, pacote npm `@simai-studio/view`), sob a licença [Pro](/pt-br/sets/licence/). Consulte [Visualizações de dados](/pt-br/sets/view/#versão-do-conjunto) para ver a versão de cada componente.

## Exemplo

Este exemplo mostra as entregas de pedidos para o mês atual. Mova uma entrega para outro dia ou abra-a. Use o switcher acima da grade para ver a semana e listar visualizações. A aplicação não é entregue aos domingos. Se você tentar mover uma entrega para lá, ela retorna ao seu dia original.

:::example {id="smart-components/view-calendar/overview" label="Entregas do mês" preview=sandbox}
:::

## Marcação

O [Representação de dados](/pt-br/sets/view/view/) torna o calendário com `layout="calendar"`. Ele solicita registros para os dias visíveis e passa-los para o calendário. As configurações do calendário estão em `options` ou `view_config.layouts.calendar` na resposta da aplicação.

```html
<sf-view layout="calendar" aria-label="Entregas">
  <sf-view-calendar slot="content"
    options='{"date_field":"start","end_field":"end","color_field":"status","event_fields":["client","amount"]}'>
  </sf-view-calendar>
</sf-view>
```

| Personalização | O que controla |
|:---|:---|
| `date_field` | Campo de início: `date` para eventos durante todo o dia, `datetime` para eventos cronometrados |
| `end_field` | Campo de fim do mesmo tipo. O redimensionamento muda esse campo. |
| `mode`, `modes` | Modos iniciais e disponíveis: `month`, `week`, `day`, `list` |
| `color_field` | Campo de escolha cuja opção fornece a cor do evento |
| `event_fields` | Até três campos na linha de lista e dica de ferramenta do evento |
| `per_day` | Eventos máximos exibidos por célula mensal antes de ”+N” aparecer |
| `hours`, `slot` | Horas visíveis nos modos de semana e dia e o incremento do movimento em minutos |
| `weekends` | `show` ou `hide` |
| `undated` | `button`, `panel`, ou `none` para o tratamento de registros não datados |

## Pedido e resposta

O pedido `query.change` especifica os dias e o contexto visíveis:

```js
query.window   // {range: ['2026-10-26', '2026-12-07'], date_field: 'start', end_field: 'end'}
query.context  // {timeZone: 'Europe/Moscow', weekStart: 1, locale: 'ru'}
```

A aplicação retorna registros para estes dias e data de regras de campo em `rules`: `past`, `sunday` através de `saturday`, `weekdays`, `min`, `max` e `dates`, cada um com uma razão `reason`. Em movimento ou redimensionamento emite `record.set` com campo de data `patch` e `revision`. O evento é esmaecido enquanto espera. A rejeição (`refused` com `message`) restaura sua posição e mostra o motivo. Os registros com `can: {update: false, reason}` não podem ser movidos.

## Acessibilidade

A rede tem uma parada de tabulação. Use as teclas de seta para mover por dia ou semana, Início e Fim para o início e final de uma semana, PageUp e PageDown para alterar o período (segure Shift para mudar o ano) e T para hoje. Entre nos eventos do dia. Em um evento, você abre o registro e Shift+F10 abre seu menu. Ctrl+Shift+setas mover um evento por um dia ou incremento de tempo. Cada movimento é anunciado para leitores de tela.

## Veja também

- [A apresentação de dados](/pt-br/sets/view/view/) — `layout="calendar"` e a porta de dados.
- [Calendário SIMAI Framework](/pt-br/smart/forms/datepicker/) — Selecione uma data em um campo de formulário.

## Referência da API

Esta referência vem do manifesto componente do pacote `view` no lançamento `view-b3726e054f88`, construído contra o lançamento Framework `ui-22467e65a6a9`. Ele é atualizado a cada lançamento. Para corrigir uma descrição, edite o manifesto.

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `search-placeholder` corresponde a `searchPlaceholder`. A propriedade do atributo `template` se chama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-view-calendar>` |
| Finalidade | Calendário do conjunto `view`. Os modos de mês, semana, dia e lista exibem registros por seu campo de data. Mover ou redimensionar um registro atualiza seus campos de data sujeitos à aceitação da aplicação. `<sf-view layout="calendar">` torna o calendário de uma janela de dias. |
| Contrato | `smart.view-calendar`, versão `1.3.3` |
| Distribuição | Pacote `view` ( `SF_BOOT_CONFIG.packages.view` ) |
| [Ciclo de vida](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | experimental: A API pode mudar entre as versões. |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | `host-required` |
| Preparação antes da chegada do código. | O servidor está registrando `data-sf-skeleton="block"`; não possui um esqueleto definido ao carregar os dados ([Espaço reservado antes do carregamento do código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código)) |

### Atributos

- `template` — `string`, por padrão `default`, valores: `default`. Nome do modelo de renderização; `default` — padrão.
- `root-class` — `string`, por padrão, vazio. As classes CSS para o elemento desenhado.
- `root-style` — `string`, por padrão, está vazio. Os estilos para o elemento desenhado, como `max-width: 20rem`.
- `size` — `string`. Padrão: `1/2`. Valores: `1/2`, `1`. Passo de tamanho para a barra de ferramentas, números de dia, “+”, “+N” e linhas de lista.
- `title-field` — `string`. Padrão: `title`. Chave de registro para o título do evento, caindo de volta para `title`, `name`, ou `id`.
- `mode` — `string`. Vazio por padrão. Valores: `month`, `week`, `day`, `list`. Modo visível, caindo de volta para `mode` da `layouts.calendar`, então `month`. Nos telefones a semana se estende por três dias e modo dia não está disponível.
- `date` — `string`. Vazio por padrão. Dia dentro do período exibido, `yyyy-mm-dd`. Padrão para hoje no fuso horário de consulta.
- `time-zone` — `string`. Vazio por padrão. Query fuso horário (`context.timeZone`) usado para exibir e escrever datas e horários. Padrão para o fuso horário do navegador do leitor.
- `week-start` — `integer`. Faixa: 0–7. Primeiro dia da semana de consulta (`context.weekStart`): 0 ou 7 para domingo a 6 para sábado. Defaults to the page locale (segunda-feira para `ru`). Este valor não é persistido na visão.
- `locale` — `string`. Vazio por padrão. Locale para nomes de mês e dia (Intl). Padrão para a localidade da página.
- `now` — `string`. Vazio por padrão. Fixado o tempo atual para uma página que representa um instante (`yyyy-mm-ddThh:mm`), usado para a data de hoje e a linha de tempo atual. Padrão ao relógio.
- `selectable` — `boolean`. Padrão: `true`. Adiciona caixas de seleção de seleção no modo de lista. Espaço seleciona uma linha.
- `creatable` — `boolean`. Padrão: `false`. Adiciona “+” a um dia no hover ou foco (sempre visível em telas sensíveis ao toque). Emite `create` com a data.
- `movable` — `boolean`. Padrão: `true`. Oferece mover e redimensionar ações. `false` rejeite cada um com “Você não tem permissão para editar”.
- `truncated` — `boolean`, por padrão `false`. A aplicação exibiu apenas as primeiras 1000 entradas do período: ”Não foram exibidas todas — refine o filtro”.
- `undated-total` — `integer`. Mínimo: 0. Número de registros filtrados sem datas, mostrado em “No date N.” Caí de volta ao comprimento da lista não datada.
- `undated-open` — `boolean`. Padrão: `false`. A coluna Sem data está aberta. A visualização salva esta através `save`.
- `current` — `string`. Vazio por padrão. Registro atualmente aberto no cartão de registro. Seu evento é destacado.
- `aria-label` — `string`. Vazio por padrão.
- `records` — `array`, por padrão `[]`. Número de entradas diárias exibidas na tela (janela `{range}`), até 1000; cada `id`, possui revisão, campos de data e `can {update, reason}`, onde a aplicação impõe essas limitações.
- `undated` — `array`. Padrão: `[]`. Registros não datados (`{undated}` para a coluna Sem data.
- `fields` — `array`. Padrão: `[]`. Definições de campo (`sf-view` incluindo os campos de data (`date` para o dia todo, `datetime` por tempo, `timeZone` para o fuso horário de origem), opções de campo de cor e campos Resumo.
- `options` — `object`. Padrão: `{}`. `layouts.calendar` e `simai.view-config/1`: `date_field`, `end_field`, `all_day_field`, `mode`, `modes`, `color_field`, `event_fields` (até três), `per_day` (3), `hours` (`["08:00", "20:00"]`), `slot` (30), `weekends` `show|hide`, `undated` `button|panel|none`, `span_days` (31, até 366 dias para encontrar eventos que começaram antes do intervalo visível), e `rules` (Move as regras como em `rules`).
- `rules` — `array`. Padrão: `[]`. Regras de movimento da aplicação (`describe().rules` no campo de data e `layouts.calendar.rules` e `simai.view-config/1`): `[{code, reason}]` e `past`, `weekdays {days}` listas permitidas início dias úteis (ISO 1–7), `locked {field, in}` evita a movimentação de registros com valores de campo correspondentes, `ability {ability}` dá uma resposta por registro em `can {update, code, reason}`e outras regras incluem `sunday` através `saturday`, `min {date}`, `max {date}`, e `dates {dates}`. Enquanto arrasta, um dia proibido é escurecido e explica o porquê. Regras sem uma razão e recusas de acolhimento com um conhecido `storage_calendar_update_*` código (`past`, `weekday`, `locked`, `denied`, `end_before_start`, `too_long`, `patch_invalid`) use mensagens de pacote de idiomas. Outros códigos vêm do servidor.
- `actions` — `array`. Padrão: `[]`. Ações de acolhimento para registros selecionados no modo de lista, após Mover até à data.
- `selected` — `array`. Padrão: `[]`. `id` selecionado no modo de lista.

### Métodos

- `settleMove(args: object)` — retorna `object`. Resposta da aplicação a um movimento: `{answer: applied, record?}` enquanto que o mantém, enquanto `refused` e `conflict` (`{reason, message}`) restaura a posição original do evento e relata o porquê.
- `setMode(args: object)` — retorna `boolean`. Exibe um modo (`month`, `week`, `day`, `list`).
- `goTo(args: object)` — retorna `boolean`. Exibe o período que contém o dia (`yyyy-mm-dd`).
- `focusRecord(args: object)` — retorna `boolean`. Foca o evento do registro. Fechar seu cartão de registro restaura o foco aqui.

### Eventos

Todos os eventos são associados diretamente ao elemento e aparecem. Conforme explica o glossário geral: [Nomes e termos comuns](/pt-br/guide/smart-components/names/). Os eventos básicos do elemento são listados no capítulo [Modelo de componente → Interface básica](/pt-br/guide/smart-components/model/#interface-básica).

- `sf-view-calendar-move` — `detail`: `{ id: any, patch: object, from: object, revision: string|null, how: string }`. Um evento foi movido ou redimensionado usando arrastar, toque, teclado, menu, Mover para data ou uma transferência de ou para Sem data. `patch` preserva os formatos de campo de data nativa. O evento aparece imediatamente em sua nova posição, esmaecido até que a aplicação responda com `settleMove`. Cancelar o evento rejeita a mudança imediatamente.
- `sf-view-calendar-open` — `detail`: `{ id: any }`. O usuário selecionou um evento ou Open (vocabulário: `open`). A aplicação abre seu cartão de registro (`sf-view-properties` ao lado da lista).
- `sf-view-calendar-create` — `detail`: `{ date: string, time?: string, field: string }`. O usuário selecionado “+” em um dia. A aplicação abre um novo registro com essa data e hora, se aplicável.
- `sf-view-calendar-range` — `detail`: `{ from: string, to: string, mode: string, window: object, context: object }`. Os dias visíveis mudaram por causa da navegação, uma mudança de modo ou um layout do telefone. A aplicação responde com `window.range [from, to)` registros.
- `sf-view-calendar-select` — `detail`: `{ ids: array }`. Seleção alterada (vocabulário: `select`).
- `sf-view-calendar-save` — `detail`: `{ mode: string, undated_open: boolean }`. O modo ou coluna Sem data alterada. A visualização salva a escolha do usuário (`mode` e `layouts.calendar`).
- `sf-view-calendar-apply` — `detail`: `{ action: any, ids: array, scope: string }`. Uma ação de host foi selecionada para os cartões verificados na barra de ação.

### Acessibilidade

- Função: região (`region`).
- Nome acessível: fornecido pelo componente.
- Teclas: `Tab`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `PageUp`, `PageDown`, `Enter`, `Space`, `Escape`.
- Foco: A região leva o nome de `aria-label`, caindo de volta para ”Calendário”. Os controles da barra de ferramentas precedem uma parada de tabulação para a grade, que suporta a navegação do teclado da grade de data W3C. Uma região educada ao vivo anuncia cada movimento e recusa. O foco permanece no evento após uma mudança aceita.

### Origem

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-calendar`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-calendar/rule.js#name=cl-view-calendar`
