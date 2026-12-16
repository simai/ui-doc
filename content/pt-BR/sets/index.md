---
title: "Conjuntos de componentes"
description: "Acrescente componentes inteligentes a uma página do SIMAI Framework para criar interfaces administrativas, visualizações de dados, conversas, editores de páginas, gráficos e efeitos."
---

# Conjuntos de componentes

A edição gratuita do SIMAI Framework inclui utilitários, componentes, componentes inteligentes, uma lista simples e uma tabela simples. Os **conjuntos de componentes** complementam o Framework com recursos para tarefas específicas, como criar um painel administrativo, um quadro de tarefas, um chat, um editor de páginas ou gráficos.

Os conjuntos exigem o SIMAI Framework `5.20261103.2154` (`core.runtime` 1.25.0) ou posterior. O catálogo abaixo informa a versão mínima do núcleo para cada versão de cada conjunto. O antigo pacote `pro` continua disponível até 01/03/2027 para projetos que fixaram uma versão. Consulte [Pro](/pt-br/pro/).

## O que é um conjunto?

Um conjunto reúne componentes inteligentes destinados à mesma tarefa, publicados em uma única versão.

- Cada conjunto tem um nome curto, como `effects` ou `chat`.
- Os conjuntos reutilizam os componentes do SIMAI Framework.
- Cada conjunto descreve os próprios componentes. Assim, é possível acrescentar um componente ao conjunto sem lançar uma nova versão do Framework.
- O pacote npm de cada conjunto segue o formato `@simai-studio/<nome-do-conjunto>` e tem sua própria versão.

Carregue o SIMAI Framework e declare na mesma linha os conjuntos usados na página:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view admin"></script>
```

O Loader carrega apenas os componentes dos conjuntos usados na página. Consulte [Como carregar um conjunto](/pt-br/sets/connect/).

## O que faz parte do Framework e o que faz parte de um conjunto?

- O SIMAI Framework fornece botões, campos, menus, listas, formulários, janelas, tokens e temas de uso geral.
- Um conjunto combina componentes do Framework para cumprir uma tarefa específica.
- Um conjunto pode usar outros conjuntos. Por exemplo, o chat usa componentes de `view` para exibir conversas. Declare na página todos os conjuntos necessários.

A lista e a tabela simples fazem parte do Framework gratuito. Use o conjunto `view` quando precisar de classificação, filtros, paginação ou outra maneira de apresentar os dados.

## Catálogo de conjuntos

O catálogo mostra a versão mais recente de cada conjunto. As informações vêm do catálogo de versões `@simai-studio/sets` e do manifesto de cada conjunto, e acompanham suas atualizações.

:::card
### Administração — `admin`

Crie uma interface administrativa com o menu de navegação `sf-admin-menu` (seções fornecidas pela porta de navegação, busca, menu do objeto, modo de edição e configurações), a estrutura de página `sf-admin-shell`, a lista de notificações `sf-admin-notifications` e o indicador de tarefas em segundo plano `sf-admin-activity`.

- Versão: **1.3.0**, identificador `admin-5e9efe2d552a` de 30/11/2026, compilada com SIMAI Framework `ui-23a7f858ed53` (núcleo `>=1.67.0`).
- Componentes: `sf-admin-menu` 1.18.0, `sf-admin-shell` 1.1.0 (preliminar), `sf-admin-notifications` 1.0.0 (preliminar), `sf-admin-activity` 1.0.0 (preliminar)
- Pacote npm: `@simai-studio/admin`, declaração na página: `data-sf-sets="admin"`
- Licença: Pro. O uso é gratuito para pequenas empresas e para fins não comerciais. Os demais usos exigem uma licença comercial da SIMAI.
- [Documentação do conjunto](/pt-br/sets/admin/) · [Site do conjunto: admin.simai.io](https://admin.simai.io/)
:::

:::card
### Gráficos — `chart`

Crie gráficos de linhas, barras, setores, dispersão, caixa, radar, velas e cascata, bem como mapas de calor, funis, medidores, mapas de árvore, linhas do tempo, diagramas de Sankey, gráficos de anéis hierárquicos e mapas geográficos. Cada gráfico inclui dicas, um cursor controlado pelo teclado, uma descrição textual e uma tabela de dados.

- Versão: **1.3.0**, identificador `chart-105ea59b8819` de 22/11/2026, compilada com SIMAI Framework `ui-078a4b4c6f6e` (núcleo `>=1.38.0`)
- Componentes: `sf-chart-bar` 0.6.0 (preliminar), `sf-chart-box` 0.2.0 (preliminar), `sf-chart-candlestick` 0.1.1 (preliminar), `sf-chart-funnel` 0.1.1 (preliminar), `sf-chart-gauge` 0.1.1 (preliminar), `sf-chart-heatmap` 0.1.2 (preliminar), `sf-chart-line` 0.5.0 (preliminar), `sf-chart-map` 0.1.1 (preliminar), `sf-chart-metric` 1.0.0 (preliminar), `sf-chart-parts` 0.4.0 (preliminar), `sf-chart-pie` 0.4.0 (preliminar), `sf-chart-radar` 0.2.0 (preliminar), `sf-chart-sankey` 0.1.1 (preliminar), `sf-chart-scatter` 0.2.0 (preliminar), `sf-chart-sparkline` 0.2.1 (preliminar), `sf-chart-sunburst` 0.1.1 (preliminar), `sf-chart-timeline` 0.1.1 (preliminar), `sf-chart-treemap` 0.1.1 (preliminar), `sf-chart-waterfall` 0.2.0 (preliminar)
- Pacote npm: `@simai-studio/chart`, declaração na página: `data-sf-sets="chart"`
- Licença: Pro. O uso é gratuito para pequenas empresas e para fins não comerciais. Os demais usos exigem uma licença comercial da SIMAI.
- [Documentação do conjunto](/pt-br/sets/chart/)
:::

:::card
### Chat — `chat`

Acrescente conversas à página com `sf-chat-window` (lista de conversas, conversa aberta, campo de mensagem e participantes), `sf-chat-message`, o campo de mensagem `sf-chat-composer`, o seletor de interlocutor `sf-chat-interlocutor` e a lista de conversas `sf-chat-threads`.

- Versão: **1.2.0**, identificador `chat-1b76c55e12c8` de 01/12/2026, compilada com SIMAI Framework `ui-4f5678e8c0ed` (núcleo `>=1.58.0`).
- Componentes: `sf-chat-window` 1.15.0, `sf-chat-message` 1.8.2, `sf-chat-composer` 1.3.1, `sf-chat-interlocutor` 1.0.9, `sf-chat-threads` 2.0.5
- Pacote npm: `@simai-studio/chat`, declaração na página: `data-sf-sets="chat"`
- Licença: Pro. O uso é gratuito para pequenas empresas e para fins não comerciais. Os demais usos exigem uma licença comercial da SIMAI.
- Conjunto obrigatório: `view` `>=1.3.0 <2.0.0`
- [Documentação do conjunto](/pt-br/sets/chat/)
:::

:::card
### Editor de páginas — `editor`

Edite o layout e o texto no mesmo documento com o editor de blocos `sf-editor`. O editor permite navegar pelos níveis da página, escolher blocos no catálogo, ajustar propriedades, vincular dados, montar blocos e usar o painel da página. A aplicação fornece a página, os blocos, o tema, as permissões e as fontes de dados.

- Versão: **1.6.3**, identificador `editor-bf638d73f3ea` de 28/11/2026, compilada com SIMAI Framework `ui-4f5678e8c0ed` (núcleo `>=1.43.0`)
- Componentes: `sf-editor` 1.6.3
- Pacote npm: `@simai-studio/editor`, declaração na página: `data-sf-sets="editor"`
- Licença: Pro. O uso é gratuito para pequenas empresas e para fins não comerciais. Os demais usos exigem uma licença comercial da SIMAI.
- [Documentação do conjunto](/pt-br/sets/editor/)
:::

:::card
### Efeitos — `effects`

Crie fundos animados com o elemento `sf-effect`, o mecanismo de animação e o catálogo de efeitos.

- Versão: **1.0.0**, identificador `effects-ad9823f83a56` de 03/11/2026, compilada com SIMAI Framework `ui-eea8c0a97cc7` (núcleo `>=1.25.0`)
- Componentes: `sf-effect` (preliminar)
- Pacote npm: `@simai-studio/effects`, declaração na página: `data-sf-sets="effects"`
- Licença: Apache-2.0, a mesma do SIMAI Framework.
- [Documentação do conjunto](/pt-br/sets/effects/) · [Site do conjunto: effects.simai.io](https://effects.simai.io/)
:::

:::card
### E-mail — `mail`

Monte um editor de e-mails com a lista de mensagens `sf-mail-letters`, a biblioteca de blocos `sf-mail-library`, a estrutura da mensagem `sf-mail-structure`, a área de edição `sf-mail-canvas` e o painel de propriedades `sf-mail-inspector`. A aplicação fornece as mensagens e os blocos e cuida do armazenamento.

- Versão: **1.0.2**, identificador `mail-2cc3c5454ba2` de 27/11/2026, compilada com SIMAI Framework `ui-4f5678e8c0ed` (núcleo `>=1.69.0`)
- Componentes: `sf-mail-library` 1.0.8, `sf-mail-letters` 1.1.3, `sf-mail-structure` 1.1.2, `sf-mail-canvas` 1.1.10, `sf-mail-inspector` 1.1.5
- Pacote npm: `@simai-studio/mail`, declaração na página: `data-sf-sets="mail"`
- Licença: Pro. O uso é gratuito para pequenas empresas e para fins não comerciais. Os demais usos exigem uma licença comercial da SIMAI.
- [Documentação do conjunto](/pt-br/sets/mail/)
:::

:::card
### Visualizações de dados — `view`

Apresente registros da aplicação em várias visualizações: `sf-view` conecta a visualização à porta de dados; `sf-view-table` oferece busca, filtros, classificação, paginação, configuração de colunas e ações por linha. Use `sf-view-properties` para detalhes de um registro, `sf-view-flow` para um fluxo, `sf-view-board` para um quadro, `sf-view-cards` para cartões e `sf-view-calendar` para um calendário.

- Versão: **1.21.0**, identificador `view-b3726e054f88` de 30/11/2026, compilada com SIMAI Framework `ui-23a7f858ed53` (núcleo `>=1.69.0`).
- Componentes: `sf-view` 1.42.0, `sf-view-table` 1.41.0, `sf-view-properties` 1.33.2, `sf-view-flow` 1.3.2 (preliminar), `sf-view-board` 1.5.2 (preliminar), `sf-view-cards` 1.5.4 (preliminar), `sf-view-calendar` 1.3.3 (preliminar)
- Pacote npm: `@simai-studio/view`, declaração na página: `data-sf-sets="view"`
- Licença: Pro. O uso é gratuito para pequenas empresas e para fins não comerciais. Os demais usos exigem uma licença comercial da SIMAI.
- [Documentação do conjunto](/pt-br/sets/view/)
:::

## Como trabalhar com os conjuntos

- [Como carregar um conjunto](/pt-br/sets/connect/) — acrescente um conjunto à página com uma linha de código.
- [Versões e compatibilidade](/pt-br/sets/versions/) — encontre uma versão compatível com seu SIMAI Framework.
- [Licença](/pt-br/sets/licence/) — veja quais conjuntos exigem uma licença paga.
- [Nomes dos componentes](/pt-br/sets/names/) — entenda como os conjuntos evitam conflitos de nomes.
