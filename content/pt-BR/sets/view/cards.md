---
title: "Cartões"
description: "Exiba registros em uma grade de cartões com capa, título e até quatro campos. Use Mostrar mais para carregar os próximos registros."
---

# Cartões

:badge[sf-view-cards]{variant=outline scheme=on-surface size=1/2} :badge[1.5.4]{variant=outline scheme=on-surface size=1/2}

A visualização em cartões mostra os registros em uma grade com tantas colunas quantas couberem. Cada cartão tem uma imagem de capa de um campo de arquivo, um título e até quatro campos. O botão Mostrar mais solicita novos registros ao aplicativo e os adiciona ao fim da grade. Use cartões para registros facilmente reconhecidos pela imagem, como produtos, fotos e documentos com capa.

**Componente em versão preliminar do conjunto `view`.** O componente é distribuído em [SIMAI View](/pt-br/sets/view/) (`simai/ui-view`, pacote npm `@simai-studio/view`), sob a licença [Pro](/pt-br/sets/licence/). Consulte [Visualizações de dados](/pt-br/sets/view/#versão-do-conjunto) para ver a versão de cada componente.

## Exemplo

Esta grade de ordem exibe seis cartões por página. Selecione um cartão para enviar `record.open` para a aplicação. Mostrar mais solicitações na próxima página e adicioná-lo ao final da grade.

:::example {id="smart-components/view-cards/overview" label="Pedidos em cartões" preview=sandbox}
:::

## Marcação

O [Representação de dados](/pt-br/sets/view/view/) geralmente rende cartões com `layout="cards"`. Ele solicita uma janela `{page, per_page}` (24 registros por padrão), fornece-lo para os cartões, e lida com eventos para abrir um registro, selecionar registros ou agir em uma seleção. Selecionar um cartão abre seu [cartão de anotações](/pt-br/sets/view/properties/) ao lado da lista.

```html
<sf-view layout="cards" aria-label="Produtos" preferences-key="shop.products"></sf-view>
```

## Resposta da janela

```js
{
  answer: 'applied',
  sequence: payload.sequence,
  data: {
    columns: [/* campos de entrada, como em uma tabela */],
    records: [/* Registros desta porção */],
    total: 240,
    view_config: {layouts: {cards: {/* configurações das mensagens */}}},
  },
}
```

Se a aplicação não souber o número de registros, retorna `has_next: true` em vez de `total`. O botão Mostrar mais permanece disponível enquanto houver registros.

## Configurações do cartão

A aplicação retorna as configurações em `view_config.layouts.cards`.

| Chave | O que controla |
|:---|:---|
| `cover_field` | Campo de arquivo contendo imagens, ou `null` para omitir a capa. Defaults para o primeiro campo de imagem. |
| `cover` | `fit`: `cover` culturas para preencher o quadro, `contain` mostra toda a imagem. `ratio`: `1:1`, `4:3`, `3:4`, `16:9`. |
| `title_field` | Campo de título. Limitado a duas linhas com uma elipse. |
| `card_fields` | Até quatro campos abaixo do título, exibidos por renderizadores de campo compartilhados do SIMAI Framework. |
| `card_labels` | Mostrar etiquetas de campo. Os leitores de tela ainda podem ler rótulos visualmente ocultos. |
| `size` | `s`, `m`, `l`: largura mínima do cartão. |
| `density` | `default` ou `compact` |
| `more` | `button`: mostre o botão Mostrar mais abaixo da grade. |

Para registros agrupados em colunas por valor de campo, use um [quadro](/pt-br/sets/view/board/). As cartas exibem uma grade desagrupada.

## Acessibilidade

Teclas de seta navegam pela grade por linha. Enter abre um registro, Space seleciona um cartão, Shift + F10 abre seu menu e Escape limpa a seleção. Mostrar mais folhas de foco no lugar.

## Veja também

- [A apresentação de dados](/pt-br/sets/view/view/) — `layout="cards"` e a porta de dados.
- [Quadro](/pt-br/sets/view/board/) — Registros em colunas por valor de campo.

## Referência da API

Esta referência vem do manifesto componente do pacote `view` no lançamento `view-b3726e054f88`, construído contra o lançamento Framework `ui-22467e65a6a9`. Ele é atualizado a cada lançamento. Para corrigir uma descrição, edite o manifesto.

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `search-placeholder` corresponde a `searchPlaceholder`. A propriedade do atributo `template` se chama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-view-cards>` |
| Finalidade | Cartões do conjunto `view`. Exiba registros em uma grade responsiva com uma capa opcional renderizada pelo layout, um título e até quatro campos na colocação Resumo. Mostrar mais anexa a próxima página. `<sf-view layout="cards">` rende cartões onde um autor os permite. |
| Contrato | `smart.view-cards`, versão `1.5.4` |
| Distribuição | Pacote `view` ( `SF_BOOT_CONFIG.packages.view` ) |
| [Ciclo de vida](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | experimental: A API pode mudar entre as versões. |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | `host-required` |
| Preparação antes da chegada do código. | O servidor está exibindo `data-sf-skeleton="block"`; enquanto aguarda os dados, ele está desenhando seu esqueleto ([Espaço reservado antes do carregamento do código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código)). |

### Atributos

- `template` — `string`, por padrão `default`, valores: `default`. Nome do modelo de renderização; `default` — padrão.
- `root-class` — `string`, por padrão, vazio. As classes CSS para o elemento desenhado.
- `root-style` — `string`, por padrão, está vazio. Os estilos para o elemento desenhado, como `max-width: 20rem`.
- `size` — `string`. Padrão: `1/2`. Valores: `1/2`, `1`. Passo de tamanho para texto e controles do cartão.
- `card-size` — `string`. Vazio por padrão. Valores: vazio, `s`, `m`, `l`. Substitui o tamanho do cartão `size` da `layouts.cards`. Tamanhos `s`, `m`, e `l` definir larguras de área de trabalho mínimas de 224, 288 e 352 px (`--sf-measure-28`, `--sf-measure-36`, `--sf-measure-44`). As colunas adaptam-se à largura disponível. O vazio usa o tamanho configurado (`m`).
- `selectable` — `boolean`. Padrão: `true`. Adiciona caixas de seleção de cartões. Espaço seleciona um e Shift + Space seleciona um intervalo.
- `creatable` — `boolean`. Padrão: `false`. Mostra Criar em uma lista vazia (evento `create`).
- `total` — `integer`. Mínimo: 0. Contagem total de registros filtrados fornecida pela aplicação. Padrão para o número exibido.
- `has-next` — `boolean`. Padrão: `false`. Indica que outra página está disponível (`has_next` se omitido, compara `total` para a contagem exibida.
- `count-known` — `boolean`. Padrão: `true`. `false` mostra “N mostrado” sem “de M.”
- `keep-selection` — `boolean`. Padrão: `false`. Mantém registros fora da tela selecionados. `sf-view` define o atributo para reter seleções entre páginas de cartão. Cada modo de exibição tem sua própria seleção. `selected` pode incluir registros em outras páginas e a barra de ferramentas conta todos eles.
- `all-selected` — `boolean`. Padrão: `false`. Seleciona cada registro filtrado usando Selecionar todos os N na barra de ferramentas do cartão. A tabela mantém seu próprio estado selecionado All N. Cada cartão aparece selecionado, a barra de ferramentas mostra o total e uma ação solicita `scope: all`. Desmarcar um cartão sai deste modo.
- `bulk-bar` — `boolean`. Padrão: `true`. Controla se os cartões renderizam uma barra de ferramentas de seleção. `sf-view` conjuntos `false` para usar a barra de ferramentas da lista, então mudar da tabela mostra apenas uma barra de ferramentas.
- `current` — `string`. Vazio por padrão. Registro aberto no cartão de detalhes ao lado da lista. Sua placa de grade é destacada.
- `aria-label` — `string`. Vazio por padrão.
- `records` — `array`. Padrão: `[]`. Registros visíveis em ordem de visualização, incluindo todas as páginas solicitadas (`{page, per_page}` janela).
- `fields` — `array`. Padrão: `[]`. Definições de campo (`sf-view` incluindo capas, títulos e campos de cartões. Compartilhado SIMAI Os renderizadores de campo do Framework exibem os campos de cartão.
- `options` — `object`. Padrão: `{}`. `layouts.cards` e `simai.view-config/1`: `cover_field` (campo de arquivo o `null`, padrão para o primeiro campo de imagem), `cover {fit: cover|contain, ratio: 1:1|4:3|3:4|16:9}`, `title_field`, `card_fields` (até quatro), `card_labels`, `size` `s|m|l`, `density` `default|compact`, `more` (`button`), e `per_page` (24). Agrupamento não está disponível.
- `actions` — `array`. Padrão: `[]`. Ações de acolhimento para registros selecionados (`sf-view` menu de cartões oferece-lhes para esse registro individual.
- `selected` — `array`. Padrão: `[]`. Selecionado `id`.
- `empty-context` — `object`. Padrão: `{}`. Motivo vazio da lista conforme determinado por `sf-view`: `{kind: no-data|nothing-found|no-access|error, message?}`, renderizado por `sf-empty-state`.

### Métodos

- `appendRecords(args: object)` — retorna `object`. A próxima página da aplicação (resposta para `more`) para uma aplicação sem `sf-view`: é adicionada ao final, e a entrada já exibida não é repetida.

### Eventos

Todos os eventos são associados diretamente ao elemento e aparecem. Conforme explica o glossário geral: [Nomes e termos comuns](/pt-br/guide/smart-components/names/). Os eventos básicos do elemento são listados no capítulo [Modelo de componente → Interface básica](/pt-br/guide/smart-components/model/#interface-básica).

- `sf-view-cards-open` — `detail`: `{ id: any, trigger: string }`. O usuário clicou em um cartão, pressionou Enter ou escolheu Abrir no menu (vocabulário: `open`, `trigger` e `pointer|keyboard|menu|api`). A aplicação abre o cartão de registro (`sf-view-properties` ao lado da lista).
- `sf-view-cards-select` — `detail`: `{ ids: array, all: boolean }`. Seleção alterada (vocabulário: `select`). `all` e `true` enquanto todos os N selecionados cobrem toda a lista filtrada, e `false` quando isto terminar.
- `sf-view-cards-more` — `detail`: `{ page: number, offset: number, per_page: number }`. Mostrar mais pedidos na próxima página da aplicação. `sf-view` a ele acrescenta (`records`). Sem uma visão de dados, a aplicação chama `appendRecords`.
- `sf-view-cards-menu` — `detail`: `{ id: any }`. O menu do cartão está prestes a abrir a partir de um clique com o botão direito, Shift + F10, ou “ ⋯.” Cancelar para mostrar um menu de host personalizado.
- `sf-view-cards-apply` — `detail`: `{ action: any, ids: array, scope: string }`. Anfitrie a ação da barra de seleção (`scope: selection`) ou menu de cartão (`scope: record`). `scope: all` cada registro filtrado é aplicado quando cada registro filtrado é selecionado.
- `sf-view-cards-create` — sem dados adicionais. Crie em uma lista vazia.
- `sf-view-cards-reset` — sem dados adicionais. Redefinir filtro quando nenhum registro corresponder. A aplicação limpa a pesquisa e os filtros.
- `sf-view-cards-refresh` — sem dados adicionais. Tente novamente após uma falha de carregamento.

### Acessibilidade

- Função: lista.
- Nome acessível: fornecido pelo componente.
- Teclas: `Tab`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `PageUp`, `PageDown`, `Enter`, `Space`, `Escape`.
- Foco: O nome da lista vem de `aria-label` e inclui a contagem, caindo de volta para ”Cartões, N.” A grade tem uma parada Tab. As setas navegam pelas linhas renderizadas, Enter abre um cartão e Space o seleciona. Uma região educada ao vivo anuncia posição, seleção e deseleção. O fechamento do cartão de registro retorna o foco para sua placa de grade.

### Origem

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-cards`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-cards/rule.js#name=cl-view-cards`
