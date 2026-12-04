---
title: "Painel com indicadores"
description: "Crie uma landing page admin com questões urgentes primeiro, três ou quatro métricas-chave com comparações a seguir e os eventos recentes duram."
---

# Painel com indicadores

A página inicial de um painel ou de uma seção deve responder, nesta ordem: “Há algum problema?” e “Como estão os resultados?”. Comece pelos itens que exigem atenção e oculte a lista quando estiver tudo bem. Abaixo, mostre três ou quatro cartões com indicadores comparados ao período anterior. Aplique cor de status ao cartão apenas se o valor ultrapassar um limite. Termine com os eventos recentes.

## Exemplo

Ative Renove para remover o problema da lista. Os mosaicos e backups Open levam aos seus relatórios. O exemplo registra cada navegação.

:::example {id="recipes/dashboard/overview" label="Visão geral da loja" preview=sandbox log="sf-list-attention-apply" log_console=true log_open=false}
:::

## Quando usar

- Use isso para uma seção que os usuários visitam diariamente para verificar se tudo está funcionando sem problemas.
- Escolha um pequeno número de métricas para monitorar, até quatro em uma fileira.

Se os usuários precisarem de confirmação de que um cheque foi executado, defina `empty="line"` Quando não há problemas restantes, mostra uma linha “Tudo está bem”.

Para relatórios comparando muitos valores ao longo do tempo, use uma tabela ou gráfico. Para detalhes sobre um único registro, veja [Cartão de registo](/pt-br/recipes/edit/record-card/).

## Estados

Mantenha o espaço reservado enquanto os dados são carregados. Exiba zero como um número para que o bloco pareça completo. Quando nada requer atenção, o bloco de atenção Needs não ocupa espaço. Se o resumo não carregar, mostre um alerta para toda a tela em vez de repeti-lo em cada azulejo.

:::example {id="recipes/dashboard/states" label="Estados" preview=sandbox}
:::

## No celular

Nos telefones aparecem dois por linha, com Needs atenção acima e eventos abaixo. Abra o exemplo em tela cheia e selecione uma janela de visualização do telefone.

:::example {id="recipes/dashboard/phone" label="Celular" preview=sandbox}
:::

## Densidade

Para um painel de administração, definir `data-sf-density="compact"` reduzir as telhas, seus números e linhas de eventos por um passo de tamanho.

:::example {id="recipes/dashboard/density" label="Densidade" preview=sandbox}
:::

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Cabeçalho | [Cabeçalho de página](/pt-br/smart/composite/page-header/) | Defina `heading="Overview"` e fornecer o caminho para a área que está sendo revista. |
| Questões | [Precisa de atenção](/pt-br/smart/feedback/list-attention/) | Coloque diretamente na página para que uma lista vazia não ocupe espaço. Dê a cada edição um `status`, a `title` e um `action`. |
| Métricas | [telha métrica](/pt-br/smart/content/tile-metric/) | Coloque em `div.sf-tile-metric-grid` com largura da coluna `--sf-tile-metric-min-width`. O exemplo usa `var(--sf-f6)` quatro telhas envolem em dois pares ao invés de três mais um. Uso `previous` e `period-text` para comparação, `max`, `warning-at`, e `error-at` para os limiares, e `href` para o relatório. |
| Eventos | [Linha do Tempo](/pt-br/smart/content/list-timeline/) Dentro de a [cartão](/pt-br/components/content/card/) | `size="1/2"` `density="compact"` `group="none"` |

## Acessibilidade

- Inclua o rótulo, número e mudança em seu nome acessível, por exemplo, “Orders, 214, abaixo de 9% da semana passada”.
- Descreva a direção da mudança nas palavras, bem como através da cor e uma seta.
- Precisa de atenção é uma lista nomeada. Botão de cada linha nomeia sua ação.
- Ordem do teclado: Precisa de atenção, azulejos em sequência, então eventos.

## Boas práticas

:::example {id="recipes/dashboard/do-dont" label="Boas práticas"}
:::

- **Use a cor para sinalizar um limiar.** Uma telha ganha automaticamente sua cor de status quando o número cruza `warning-at` ou `error-at`. Colorir cada verde métrico saudável faz mudanças de cor significativas mais fáceis de perder.
- **Dê a cada número uma comparação.** “214 pedidos, menos 9% da semana passada” fornece o contexto ausente de “214 pedidos”. `better="down"` quando um aumento é indesejável, como com carga, erros ou comprimento da fila.
- **Mantenha os problemas em uma lista.** Mostre dois ou três problemas em Needs atention, o mais grave primeiro. Empilhar banners coloridos acima da tela empurraria o conteúdo para baixo cada vez que um problema aparecesse.
- **Limite cada linha a quatro azulejos.** Coloque métricas adicionais no relatório.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Painel com indicadores, versão ui-1ed6b6c9a040.
Regras:
1. Organize a página na ordem sf-header-page, sf-list-attention, cartões de indicadores e eventos recentes.
2. Coloque sf-list-attention diretamente na página, fora de um cartão. Ele só aparece quando há problemas. Cada item tem um status (error, warning ou info), título e ação: {label, href} ou {label, event}.
3. Use até quatro sf-tile-metric em div.sf-tile-metric-grid. Defina --sf-tile-metric-min-width: var(--sf-f6) para evitar três cartões na primeira linha e um isolado na segunda. Informe previous e period-text. Para limites, use max, warning-at e error-at. Se um valor menor for melhor, use better="down". Só defina status manualmente junto com hint explicando o problema. Aponte href para o relatório.
4. Para os eventos, use sf-list-timeline size="1/2" density="compact" group="none" dentro de section.sf-card com h2 class="m-0 text-1 weight-medium".
5. Evite empilhar sf-alert no topo da página e pintar todos os cartões de verde. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="Visão geral"></sf-header-page>
    <sf-list-attention label="Precisa de atenção">
      <script type="application/json" data-sf-settings>{"items": [
        {"id": "backup", "status": "error", "title": "Falha no backup", "text": "Hoje, 16:00 AM · disco cheio", "action": {"label": "Ver backups", "href": "/backups/"}}
      ]}</script>
    </sf-list-attention>
    <div class="sf-tile-metric-grid" style="--sf-tile-metric-min-width: var(--sf-f6)">
      <sf-tile-metric label="Visitantes" value="12480" previous="11020" format="integer" period-text="da semana passada" href="/reports/visitors/"></sf-tile-metric>
      <sf-tile-metric label="Pedidos" value="214" previous="236" format="integer" period-text="da semana passada" href="/reports/orders/"></sf-tile-metric>
      <sf-tile-metric label="Receita" value="1284000" previous="1190000" format="currency-BRL" period-text="da semana passada" href="/reports/revenue/"></sf-tile-metric>
      <sf-tile-metric label="Disco" value="91" max="100" format="integer" unit="GB" warning-at="80" error-at="95" hint="Espaço insuficiente para backups" href="/disk/"></sf-tile-metric>
    </div>
    <section class="sf-card" aria-labelledby="overview-events">
      <h2 id="overview-events" class="m-0 text-1 weight-medium">Eventos recentes</h2>
      <sf-list-timeline size="1/2" density="compact" group="none" label="Eventos recentes">
        <script type="application/json" data-sf-settings>{"items": [
          {"id": "e1", "time": "2026-11-10T11:42:00+03:00", "title": "Novo pedido 1042", "text": "R$ 3.490,00"}
        ]}</script>
      </sf-list-timeline>
    </section>
  </div>
</div>
```

## Veja também

- [Cartão de registo](/pt-br/recipes/edit/record-card/)
- [Lista de notificações](/pt-br/recipes/notify/notifications/) para eventos dirigidos ao usuário
