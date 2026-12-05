---
title: "Visualização de dados"
description: "Conecte os registros da aplicação a uma tabela, quadro, grade de cartões ou calendário usando uma porta de dados com busca, filtros, classificação e paginação."
---

# Visualização de dados

A visualização de dados conecta uma lista de registros ao aplicativo. Quando a pessoa busca, filtra, ordena, navega entre páginas ou seleciona uma ação, a visualização informa a solicitação. O aplicativo cuida do armazenamento e das chamadas de rede e devolve os registros. A visualização encaminha a resposta à tabela, ao quadro, aos cartões ou ao calendário e aos controles de paginação. Use-a em torno de qualquer uma dessas formas de exibição.

**Componente do conjunto `view`.** O componente é distribuído em [SIMAI View](/pt-br/sets/view/) (`simai/ui-view`, pacote npm `@simai-studio/view`), sob a licença [Pro](/pt-br/sets/licence/). Esta página apresenta a tabela. Para conhecer os outros modos, consulte [Quadro](/pt-br/sets/view/board/), [Cartões](/pt-br/sets/view/cards/) e [Calendário](/pt-br/sets/view/calendar/). As versões dos componentes estão em [Visualizações de dados](/pt-br/sets/view/#versão-do-conjunto).

## Exemplo

Aqui a aplicação é algumas linhas de JavaScript com uma variedade de projetos. Botões acima da tabela selecionam uma resposta de dados, acesso negado ou falha do servidor.

:::example {id="smart-components/table/application" label="Visualização de dados conectada à aplicação"}
:::

## Marcação

```html
<sf-view aria-label="Pedidos" preferences-key="shop.orders">
  <sf-view-table slot="content" aria-label="Pedidos" layout="auto"></sf-view-table>
  <sf-pagination slot="pagination" page-sizes="10,20,50,100"></sf-pagination>
</sf-view>
```

Os slots `toolbar`, `content` e `pagination` são opcionais. Cada um tem uma queda embutida.

## Modo de exibição

O atributo `layout` seleciona como a visualização exibe registros.

| `layout` | Gradiente | Página |
|:---|:---|:---|
| `auto`, `table`, `list` | Mesa `<sf-view-table>`. `auto` usa uma tabela quando o espaço permite e uma lista em telas estreitas. | [Tabela](/pt-br/sets/view/table/) |
| `board` | `<sf-view-board>` com colunas que representam os valores de um campo | [Quadro](/pt-br/sets/view/board/) |
| `cards` | `<sf-view-cards>` grade de cartão | [Cartões](/pt-br/sets/view/cards/) |
| `calendar` | calendário `<sf-view-calendar>` | [Calendário](/pt-br/sets/view/calendar/) |

O padrão é `layout="auto"`. Um modo desconhecido registra um aviso de console e exibe uma tabela. Use o `switchLayout(kind)` para alternar sem recarregar. Os registros selecionados e um cartão aberto adjacente permanecem no lugar.

Cada modo solicita sua própria janela de registro através da mesma intenção `query.change`: uma página de tabela, colunas de quadro, uma página de cartões ou os dias visíveis do calendário. A aplicação retorna as configurações do modo em `view_config.layouts.<método>`.

## Porta de dados

Depois que o elemento é definido, a aplicação conecta um adaptador:

```js
const view = document.querySelector('sf-view');
await customElements.whenDefined('sf-view');
view.setHostPort({
  version: '1.1.0',
  capabilities: ['saved-views', 'row-actions'],
  raise(intent, payload, {signal}) {
    return appDataViewPort.raise(intent, payload, {signal});
  },
});
```

`raise` responde imediatamente ou através de uma promessa com `applied`, `conflict`, `refused`, ou `unavailable`. Antes de escrever, a aplicação verifica permissões, campos permitidos, ações e revisões. A visibilidade do botão e as contagens fornecidas pelo cliente não podem estabelecer autorização.

Para `query.change`, o componente envia `sequence` e a consulta atual. An `applied` a resposta inclui `records`, `columns`, `total`, e `echo`. Os registros incluem `id`, `revision`, e `actions`. Apenas a resposta correspondente ao último `sequence` para um total aproximado, a aplicação adiciona `total_exact: false`. A vista exibe “~N” e solicita uma contagem exata (`query.count`) antes de agir em todos os registros filtrados.

Estados `loading`, `populated`, `empty` e `error` aparecem no `data-state` e emitem `sf-view-state`. Linhas anteriores permanecem visíveis por erro e `sf-view-answer` explica uma recusa ou conflito. Veja [Tabela](/pt-br/sets/view/table/#porta-da-aplicação) para intenções, respostas, pontos de vista e preferências pessoais.

## Acessibilidade

`aria-label` nomeia a região de visualização, o padrão é ”Data view”. O `aria-rowcount` da tabela informa a contagem recorde e o `aria-rowindex` nas linhas de página posterior dá sua posição na lista. O fechamento de um cartão de registro adjacente retorna o foco à sua linha. Veja a placa, cartões e páginas de calendário para seus controles de teclado.

## Veja também

- [Tabela](/pt-br/sets/view/table/) — colunas, linhas, ações e API referência para `<sf-view>` e `<sf-view-table>`.
- [Ficha do registro](/pt-br/sets/view/properties/) — e editar um único registro.
- [Como carregar um conjunto](/pt-br/sets/connect/) — `data-sf-sets="view"`.
