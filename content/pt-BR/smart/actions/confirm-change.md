---
title: "Confirmação de alterações"
description: "Apresente os valores anterior e proposto, a ação principal de confirmar, o prazo de resposta e o resultado da alteração."
---

# Confirmação de alterações

:badge[sf-confirm-change]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

A confirmação de alteração mostra o que muda antes de pedir aprovação: os valores anterior e proposto, um botão preenchido “Confirmar”, um botão discreto “Recusar” e o prazo para responder. Depois da resposta, fica visível apenas o resultado. Use-a para sugestões de um assistente, edições de um colega ou importações que exigem aprovação. Os botões emitem um evento; cabe ao aplicativo aplicar a alteração.

Se não for preciso comparar os valores anterior e proposto, como ao confirmar a exclusão diretamente em uma linha, use [Confirmação](/pt-br/smart/actions/confirm/).

## Exemplo

:::example {id="smart-components/change-confirm/overview" label="Renomear uma seção: valores anteriores e propostos"}
:::

## Marcação

- `heading` identifica a alteração e tem como padrão “O que vai mudar”. Defina `heading-level` conforme a posição do título do cartão na hierarquia da página.
- `changes` lista entradas no formato `{label, before, after}`. Use JSON no atributo ou um array na propriedade. A propriedade tem precedência. Os valores são texto. O leitor de tela anuncia um valor vazio como “vazio”.
- O `change-id` identifica a alteração no aplicativo. Cada evento retorna este identificador.
- A slot `description` adiciona uma linha abaixo do título para detalhes, como um código ou a pessoa que propõe a mudança.

## Variantes

### Sem valores

Em uma alteração sem valores para comparar, como uma exclusão, mostre apenas o título e os botões de resposta. Use `accept-text` e `decline-text` para mudar os rótulos dos botões.

:::example {id="smart-components/change-confirm/no-values" label="Eliminação: título e duas respostas"}
:::

### Mudança destrutiva

`status` • [referência](#atributos)

A ação de aceitação sempre usa um botão primário preenchido. Declinar usa um estilo de baixa ênfase. Defina o `status="danger"` para a exclusão ou outra alteração irreversível para exibir um botão vermelho de aceitação preenchido. A linha abaixo dos botões mostra o prazo e, em seguida, o resultado.

:::example {id="smart-components/change-confirm/danger" label="Mudanças regulares e destrutivas"}
:::

## Estados

### Pendente e desabilitado

Clicando em uma resposta coloca a carta no estado `pending`. Os botões desaparecem para evitar respostas duplicadas e a linha de status explica o que está acontecendo. Use o `disabled` para manter as opções visível enquanto bloqueia a ativação da ação primária, por exemplo enquanto outra submissão está pendente.

:::example {id="smart-components/change-confirm/state-pending" label="Aguardando resposta e ações desativadas"}
:::

### Resultado

Após receber a resposta, o aplicativo configura `state` para `accepted` ou `declined`. Se a entrega falhar, restaure o `open`. Uma vez que o `expires-at` passa, uma carta aberta se torna `expired` e emite o `sf-confirm-change-expired` uma vez.

:::example {id="smart-components/change-confirm/state-outcome" label="Aceito, recusado e expirado"}
:::

## Como usar

### Respostas e eventos

O evento `sf-confirm-change-answer` contém `{id, accepted}`. `id` corresponde ao valor de `change-id`. O sinalizador `accepted` vale `true` para uma confirmação e `false` para uma recusa. O aplicativo aplica ou recusa a alteração e define o resultado. Chame `preventDefault()` para manter a pergunta aberta. Para responder por código, use `answer({accepted: true})` ou `answer({accepted: false})`.

```js
const card = document.querySelector('sf-confirm-change');
card.addEventListener('sf-confirm-change-answer', async (event) => {
  const {id, accepted} = event.detail;
  try {
    await (accepted ? api.apply(id) : api.reject(id));
    card.state = accepted ? 'accepted' : 'declined';
  } catch {
    card.state = 'open';
  }
});
```

## Acessibilidade

- O cartão é uma região identificada pelo título. A lista de descrições permite anunciar cada valor em seu contexto, por exemplo, “Nome: antes Notícias, agora proposto Eventos”.
- Ambos os controles de resposta são botões nativos (`Tab`, `Enter`, `Space`).
- A linha de status é uma região ao vivo educada. Quando a ativação remove os botões, o foco se move para a linha de status. Se o aplicativo cancelar o evento, o foco retorna à primeira resposta.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `heading` | string | vazio | — | Nome da alteração. Se omitido, o cartão recebe o nome “O que vai mudar”. |
| `heading-level` | string | `3` | `2`, `3`, `4`, `5`, `6` | Nível de cabeçalho apropriado à posição do cartão na página. |
| `state` | string | `open` | `open`, `pending`, `waiting`, `accepted`, `declined`, `expired` | `open` apresenta as respostas. `pending` indica que uma resposta está sendo enviada e é definido ao acionar um botão. `waiting` indica que a resposta foi enviada e aguarda confirmação de outra pessoa. Os botões ficam ocultos e `waiting-text` aparece abaixo do ícone de relógio. O aplicativo define `waiting` e decide quando passar para `accepted`, `declined` ou `expired`. Esses três estados mostram apenas o resultado. Se o usuário recusar a solicitação aqui, o componente é ocultado (`hidden`). O foco, com indicador visível, volta ao controle que abriu a pergunta, a um elemento próximo que possa receber foco ou ao próximo elemento da página. O estado `declined` definido pelo aplicativo sem uma resposta aqui permanece visível. |
| `expires-at` | string | vazio | — | Prazo no formato ISO 8601. Até o vencimento, a linha de status usa sf-time para indicar até quando é possível responder, por exemplo, “Confirme até as 23h30” ou “Confirme até amanhã às 10h”. Uma dica de ferramenta informa a hora exata e o fuso horário. Ao vencer o prazo, um cartão aberto passa para o estado expirado e emite `sf-confirm-change-expired` uma única vez. |
| `change-id` | string | vazio | — | Identificador do aplicativo para a mudança, retornado em cada evento. |
| `disabled` | booleano | falso | — | Mantém a resposta primária visível, mas bloqueia a ativação enquanto outra submissão está em andamento. Decline, Escape e feche o diálogo permanece disponível. |
| `status` | string | vazio | vazio, `danger` | Efeito da aceitação (C25, como em sf- confirma). Para a exclusão ou outra ação irreversível, o `danger` mostra um botão de perigo preenchido. Caso contrário, o botão de aceitação usa o estilo `primary` preenchido (C183 (6)). Declinar permanece uma ação de baixa enfase em ambos os casos. |
| `accept-text` | string | — | — | Rótulo do botão de confirmação. Se estiver vazio, usa “Confirmar” no idioma da página. |
| `decline-text` | string | — | — | Rótulo do botão de recusa. Se vazio, usa “Recusar” no idioma da página. |
| `waiting-text` | string | — | — | Texto de status enquanto a alteração aguarda confirmação de outra pessoa no estado `waiting`. Se vazio, mostra “Aguardando confirmação” no idioma da página. |
| `changes` | lista de objetos | `[]` | — | Valores como JSON para usar no marcador. Uma propriedade definida em um script tem prioridade. |

#### Válido para todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | `default` | Nome do modelo de renderização. `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados aplicados ao elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo possui uma propriedade no formato camelCase no elemento. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

| Método | Retorna | Descrição |
|:---|:---|:---|
| `open()` | objeto | Faça a pergunta novamente e reativará as respostas. Quando uma assembleia fizer a pergunta, ela recebe o `{accepted, reason, value}` assim que o usuário responder ou o prazo passa. |
| `answer(args: object)` | objeto | Responda programáticamente: o `accepted` definido em true confirma a alteração e false declina-a. A operação é rejeitada se a carta estiver fechada, desativada ou a resposta ser cancelada. |
| `confirm()` | objeto | Responda sim, como se o usuário clicasse no botão Aceitar. No marcador, use o `data-sf-action="<id>.confirm"`. |
| `cancel()` | objeto | Ativar a ação de declínio. |

### Eventos

Os eventos são disparados no elemento e se propagam pela árvore do DOM. Seus nomes usam verbos do [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para os eventos herdados, consulte [base interface](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ativa |
|:---|:---|:---|
| `sf-confirm-change-answer` | `{ id: any, accepted: boolean }` | O usuário respondeu. Cancele o evento para manter a pergunta aberta. |
| `sf-confirm-change-expired` | `{ id: any }` | Um cartão aberto passou do prazo `expires-at`. Inicie uma vez para cada prazo. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-confirm-change>`, contrato `smart.confirm-change` versão `1.11.0` |
| Distribuição | Framework release `ui-22467e65a6a9` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Componente experimental, sujeito a mudanças nas próximas versões. Requer um aplicativo conectado por uma porta. |
| Antes do código carregar | No placeholder. Veja [Layout antes do carregamento do código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Os leitores de tela anunciam o componente como uma região de página. O componente fornece o seu próprio nome. Teclas de navegação: `Tab`, `Enter` e `Space`. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/confirm-change` |
| Regra de classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-confirm-change` |
