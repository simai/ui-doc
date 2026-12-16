---
title: "Visualizações de dados"
description: "O conjunto view exibe registros como tabela, ficha, quadro, grade de cartões ou calendário, usando a mesma porta de dados."
---

# Visualizações de dados

O conjunto `view` apresenta registros da aplicação, como pedidos, produtos, tarefas e usuários. A aplicação controla os registros, as permissões e o armazenamento. Os componentes solicitam os dados pela porta `simai.dataview-port` e exibem a resposta. O atributo `layout` de `<sf-view>` determina como mostrar a mesma lista: tabela, quadro, grade de cartões ou calendário.

| Tarefa | Componente |
|:---|:---|
| Buscar, filtrar, classificar e paginar muitos registros no servidor | [`<sf-view>`](/pt-br/sets/view/view/) contendo uma [tabela](/pt-br/sets/view/table/) |
| Agrupar registros por status e movê-los entre grupos para alterar o status | [Quadro](/pt-br/sets/view/board/), `layout="board"` |
| Apresentar registros com imagens em uma grade | [Cartões](/pt-br/sets/view/cards/), `layout="cards"` |
| Mostrar cada registro na data correspondente | [Calendário](/pt-br/sets/view/calendar/), `layout="calendar"` |
| Consultar e editar os campos de um registro | [Ficha do registro](/pt-br/sets/view/properties/) |

Para apresentações simples sem uma porta de dados, use a [lista](/pt-br/smart/content/list/) ou as [tabelas com utilitários](/pt-br/utilities/tables/) do SIMAI Framework gratuito.

## Como carregar o conjunto

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view"></script>
```

Os exemplos interativos desta seção usam a versão indicada em **Versão do conjunto**, que também informa a versão de cada componente.

## Páginas

- [Visualização de dados](/pt-br/sets/view/view/) — use `<sf-view>` e uma porta de dados para buscar, filtrar, classificar, paginar e escolher o modo de exibição dos registros da aplicação.
- [Tabela](/pt-br/sets/view/table/) — use `<sf-view-table>` dentro de `<sf-view>` para mostrar colunas, linhas, ações, seleção, configurações de colunas e paginação.
- [Ficha do registro](/pt-br/sets/view/properties/) — use `<sf-view-properties>` para exibir campos agrupados por seção e salvar as alterações referentes à mesma revisão.
- [Quadro](/pt-br/sets/view/board/) — use `<sf-view-board>` para agrupar os registros pelo valor de um campo. Mover um cartão para outro grupo altera esse valor.
- [Cartões](/pt-br/sets/view/cards/) — use `<sf-view-cards>` para apresentar os registros em uma grade com imagem de capa, título e até quatro campos por cartão.
- [Calendário](/pt-br/sets/view/calendar/) — use `<sf-view-calendar>` para mostrar registros por data, no modo mês, semana, dia ou lista.

## Versão do conjunto

Os dados abaixo vêm do catálogo de versões `@simai-studio/sets` e do manifesto do conjunto.

- Versão: **1.21.0**, identificador `view-b3726e054f88` de 30/11/2026, compilada com SIMAI Framework `ui-23a7f858ed53` (núcleo `>=1.69.0`).
- Componentes: `sf-view` 1.42.0, `sf-view-table` 1.41.0, `sf-view-properties` 1.33.2, `sf-view-flow` 1.3.2 (preliminar), `sf-view-board` 1.5.2 (preliminar), `sf-view-cards` 1.5.4 (preliminar), `sf-view-calendar` 1.3.3 (preliminar)
- Pacote npm: `@simai-studio/view`, declaração na página: `data-sf-sets="view"`
- Licença: Pro. O uso é gratuito para pequenas empresas e para fins não comerciais. Os demais usos exigem uma licença comercial da SIMAI.
