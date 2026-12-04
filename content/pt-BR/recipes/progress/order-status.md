---
title: "Status de um pedido ou solicitação"
description: "Mostrar estágios de pedido ou pedido em uma coluna datada, explicar atrasos e cancelamentos em um alerta acima dele e listar o histórico de mudanças abaixo."
---

# Status de um pedido ou solicitação

Ao consultar um pedido ou uma solicitação, a pessoa precisa saber a etapa atual, quando as anteriores terminaram, a previsão da próxima e o motivo de um atraso ou cancelamento. Abaixo das etapas, mostre quem fez cada alteração. As etapas indicam o progresso e não recebem cliques.

## Exemplo

Escolha a resposta do servidor para a ordem. Para um atraso ou cancelamento, um alerta no topo explica o porquê. Para uma ordem cancelada, marque o estágio em que parou como um erro e use linhas tracejadas para os estágios restantes.

:::example {id="recipes/order-status/overview" label="Pedido nº 48,215" preview=sandbox log="sf-list-timeline-navigate sf-list-timeline-expand" log_console=true log_open=false}
:::

## Quando usar

| Cenário | Use |
|:---|:---|
| Uma ordem segue três a seis estágios fixos e o usuário está esperando pela próxima. | Esta receita |
| Datas importam: quando um estágio terminou e quando o próximo é esperado | Use esta receita com uma data abaixo de cada estágio. |
| O usuário completa as etapas pessoalmente. | Use [Finalização da compra](/pt-br/recipes/edit/checkout/) ou um assistente passo a passo. |
| Um trabalho de servidor relata seu progresso. | [Progresso da operação](/pt-br/smart/feedback/progress-run/) |
| Há eventos, mas não há estágios fixos. | Usar um [timeline do evento](/pt-br/smart/content/list-timeline/) por si só. |

## Variações

### Pedido cancelado

Mantenha os estágios concluídos marcados completos. Marque a etapa em que a ordem parou como um erro e coloque o motivo em sua legenda. Use linhas tracejadas para estágios posteriores que nunca ocorrerão. Em um alerta acima dos estágios, explique por que a ordem foi cancelada e o que acontece a seguir.

:::example {id="recipes/order-status/variants" label="Pedido cancelado" preview=sandbox}
:::

### Pedido em um cartão compacto

Quando o status é uma das muitas partes de um cartão de solicitação, use marcadores de estágio menores com pontos.

:::example {id="recipes/order-status/variants-2" label="Pedido de tempo limite" preview=sandbox}
:::

### Status em uma lista de pedidos

Em uma lista de ordem, mostre o status como um tom [crachá](/pt-br/components/feedback/badges/). Mapeie oito estágios para quatro cores de status por significado: aviso para uma ação que o usuário precisa tomar, informações para o progresso normal, sucesso para entrega e erro de cancelamento. Use nomes explícitos de palco para que a cor sirva apenas como sugestão. Atribua uma cor de paleta estática separada à seção do catálogo com `--sf-badge-background-color`, como em [paleta cores](/pt-br/components/feedback/badges/#cores-da-paleta). Mantenha as cores da seção separadas das cores do status.

| Fase | Cor |
|:---|:---|
| Aguardando pagamento, Retorno | `warning` |
| Embalado, Embarque, Entregado ao transportador, Em trânsito | `info` |
| Entregue | `success` |
| Cancelado | `error` |

:::example {id="recipes/order-status/list-badges" label="Lista de pedidos"}
:::

## Estados

:::example {id="recipes/order-status/states" label="Estados" preview=sandbox}
:::

## No celular

Empilhe os estágios acima da história. Mantenha os estágios em uma coluna como na área de trabalho. Abra o exemplo em tela cheia e selecione uma janela de visualização do telefone.

:::example {id="recipes/order-status/phone" label="Celular" preview=sandbox}
:::

## Densidade

Use densidade compacta para um cartão de ordem de administrador. Defina `data-sf-density="compact"` na raiz da tela para reduzir os estágios junto com as outras partes.

:::example {id="recipes/order-status/density" label="Densidade" preview=sandbox}
:::

## Mensagens

| Fenda | Use | Evite |
|:---|:---|:---|
| Fase | “Mãos ao portador” | “SHIPED” ou “Status 3” |
| Data de estágio concluída | “12 de novembro, 15:40” | “11/12/2026 15:40:07” |
| Data prevista | “Esperado 15 de novembro” | “ETA 15.11” |
| Atraso Atraso | “A entrega foi adiada até 17 de novembro porque o armazém da transportadora está cheio.” | “Atras possíveis” |
| Cancelamento | “Pedido cancelado em 12 de novembro” · “O seu reembolso chegará ao seu cartão dentro de 3 dias.” | Ordem nula |

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Etapas verticais com uma data abaixo de cada | [Etapas](/pt-br/smart/navigation/steps/) | `layout="column"`, `items[].text`. Introduzir datas futuras com “Espere”. |
| Completa, atual, próximo, erro, ignorado | [Etapas](/pt-br/smart/navigation/steps/) | `current`, `items[].state`: `error`, `skipped` |
| Etapas somente leitura | [Etapas](/pt-br/smart/navigation/steps/) | Omit `navigation`. |
| Marcadores de ponto para status em um cartão compacto | [Etapas](/pt-br/smart/navigation/steps/) | `marker="dot"`, `size="1/2"` |
| História com quem mudou o quê e quando, antes e depois de valores, e longos períodos de colapso | [Cronologia do evento](/pt-br/smart/content/list-timeline/) | `items[].actor`, `change`, `collapse` |
| Atra ou cancelamento acima das etapas | [Alerta](/pt-br/smart/feedback/alert/) | `status="warning"` ou `"error"`, com a razão em `supporting-text` |
| Status da ordem em uma lista e uma cor separada para a seção de catálogo | [emblemas](/pt-br/components/feedback/badges/) | `sf-badge--tonal` e uma classe de status. Para a seção, definir `--sf-badge-background-color: var(--sf-<hue>-50--alfa-24)`. |

## Acessibilidade

- Apresentar etapas como uma lista ordenada chamada “Estado da ordem”. Marque a etapa atual e dê a cada estágio um estado em palavras: completo, atual, próximo, erro ou ignorado.
- Mantenha os estágios somente leitura fora da ordem Tab.
- Dê à história um nome acessível e anuncie cada vez como uma data completa.
- Coloque um alerta de atraso ou cancelamento acima das etapas para que seja lido primeiro sem mover o foco.

## Boas práticas

- **Explicar o cancelamento com destaque.** Mostrar a razão e o que acontecerá com o pagamento em um alerta acima das etapas. Marque a fase de cancelamento como um erro.
- **Use marcadores tracejados para as fases futuras de uma ordem cancelada.**Um marcador vazio implica que o estágio ainda é esperado.
- **Mantenha os estágios somente leitura.** Forneça botões de ação independentes no cartão de pedido.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Status de um pedido ou solicitação, versão ui-1ed6b6c9a040.
Regras:
1. Use sf-steps layout="column" sem navigation. Em items[].text, informe a data da conclusão ou “Previsão: <data>”.
2. Defina current como o índice da etapa atual. Se todas foram concluídas, use o número total de etapas.
3. Para atrasos, defina items[current].state = 'error'. Acima das etapas, mostre sf-alert status="warning" com a nova data e o motivo.
4. No cancelamento, marque a etapa correspondente com state: 'error' e explique em text. Use state: 'skipped' nas seguintes para obter marcadores tracejados. Acima das etapas, mostre sf-alert status="error" com “Pedido cancelado em <data>”, o motivo e o destino do pagamento. Use os estados existentes.
5. Para cartões compactos, use marker="dot" size="1/2".
6. Para o histórico, use sf-list-timeline com actor, time, title e text ou change {label, before, after}. Use collapse para sequências de eventos.
7. Em listas de pedidos, use sf-badge sf-badge--tonal e uma classe semântica: warning para ação pendente, info para andamento, success para entrega e error para cancelamento. Em seções de catálogo, use --sf-badge-background-color: var(--sf-<hue>-50--alfa-24) e --sf-badge-color: var(--sf-on-surface). Evite cores fixas. -->
<sf-alert status="error" heading="Pedido cancelado 12 de novembro"
  supporting-text="O bule de barro estava fora de estoque. Seu cartão será reembolsado dentro de 3 dias."></sf-alert>
<sf-steps layout="column" aria-label="Status do pedido" current="1" items='[
  {"label":"Ordem recebida","text":"12 de novembro, 10:14"},
  {"label":"Embalado no armazém","text":"Cancelado: fora de stock","state":"error"},
  {"label":"Entregue ao transportador","state":"skipped"},
  {"label":"Entregue","state":"skipped"}]'></sf-steps>
<sf-list-timeline id="history" label="Histórico de pedidos" collapse="3"></sf-list-timeline>
<script type="module">
  const answer = await fetch('/api/orders/48215/history').then((response) => response.json());
  document.querySelector('#history').items = answer.items; // {id, icon, actor, time, title, text | change}
</script>
```

## Onde se aplica

- Larena armazenar cartões de ordem para clientes e gerentes.
- Solicitações de portal para folga, acesso a passes ou compras.

## Veja também

- [Finalização da compra](/pt-br/recipes/edit/checkout/)
- [Etapas](/pt-br/smart/navigation/steps/) e [Cronologia do evento](/pt-br/smart/content/list-timeline/)
- [Escolha do tipo de mensagem](/pt-br/recipes/notify/which-message/)
