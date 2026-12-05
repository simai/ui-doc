---
title: "Confirmação"
description: "Peça confirmação no contexto da ação, explique as consequências, ofereça duas respostas e mostre o progresso, o resultado e o prazo."
---

# Confirmação

:badge[sf-confirm]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

Peça confirmação onde o usuário está trabalhando, por exemplo na linha de um arquivo a excluir, ao remover um participante ou ao restaurar a aparência de uma seção. Explique o que vai acontecer, ofereça duas respostas e mostre o progresso e o resultado. O clique apenas informa a resposta do usuário. A página executa a ação.

## Exemplo

Clique no ícone de lixo em uma linha de arquivo para substituir a linha por uma pergunta. Excluir espera pela página para excluir o arquivo, exibir o resultado e remover a linha. Cancelar restaura a linha. Use Restaurar arquivos para reiniciar o exemplo. O log abaixo mostra as respostas.

:::example {id="smart-components/confirm/overview" label="Exclusão" preview=sandbox log_console=true log_open=false}
:::

Insira esta pergunta em uma linha:

```html
<sf-confirm question="Excluir o arquivo “Orçamento.xlsx”? Nenhum participante poderá acessá-lo."
            confirm-id="f-18" accept-text="Excluir" status="danger"></sf-confirm>
```

O `question` contém a pergunta completa. O `confirm-id` identifica-a na página e é devolvido em todos os eventos.

## Quando usar

- **Pergunte sobre uma linha ou objeto próximo.** Mantenha a confirmação no fluxo do documento sem sobrepor a página.
- **Confirme uma ação irreversível.** Exemplos incluem a exclusão de algo para todos os participantes, o envio de uma mensagem ou a revogação do acesso.
- **Indique a ação no botão.** Use “Excluir” ou “Remover” em vez de “Sim”.

## Quando escolher outro componente

- **Ação reversível:** executá-la imediatamente e oferecer Desfazer em um [tostada](/pt-br/smart/feedback/toast/). As perguntas innecessárias atrasam os usuários e incentivam-os a clicar sem ler.
- **A página inteira deve pausar:** use um [dialogo modal](/pt-br/smart/overlays/modal/).
- **Mostre como os valores individuais irão mudar:** use [Confirmação de alterações](/pt-br/smart/actions/confirm-change/).

## Tarefas comuns

### Excluir com uma resposta do servidor

Selecionar uma resposta coloca a pergunta no estado pendente. A página define o resultado, ou reabriu a pergunta e explica por que a ação falhou. Clique em Excluir em ambas as perguntas.

:::example {id="smart-components/confirm/server" label="Rejeição" preview=sandbox log_console=true log_open=false}
:::

```js
confirm.addEventListener('sf-confirm-answer', (event) => {
  if (!event.detail.accepted) {
    confirm.state = 'declined';
    return;
  }
  removeFile(event.detail.id)
    .then(() => { confirm.state = 'accepted'; })
    .catch(() => {
      confirm.state = 'open';
      status.textContent = 'Não foi possível excluir. Tente novamente.';
    });
});
```

Cancele o evento `sf-confirm-answer` para manter a pergunta aberta.

## Aparência

### Estilo

`appearance` • default `inline` • [referência](#atributos)

Coloque a pergunta em uma linha, em uma carta bordada ou em uma janela de confirmação.

| Valor | Quando usar |
|:---|:---|
| `inline` | Dentro de uma linha de tabela ou lista, acima do seu divisor, em um fundo sutil sem uma borda separada |
| `card` | Um bloco de perguntas independente com uma explicação opcional na ranhura `description` |
| `window` | Conteúdo de uma janela `sf-modal size="question"`, incluindo consequências, aviso final, opções e botões de resposta |

Uma pergunta em linha usa o fundo `surface-container` da colocação, os cantos `--sf-radius-2`, o acolchoamento vertical do `--sf-space-1/2` e o acolchoamento horizontal do `--sf-space-1`. Nos telefones, ele usa o `--sf-space-1/2` em todos os lados. O separador de linha única permanece abaixo da pergunta. O fundo permanece neutro para ações destrutivas. A pergunta e o botão vermelho comunicam o risco. Declinar remove a pergunta e o seu fundo e restaura o foco para o botão de linha que o abriu. Defina o `--sf-confirm-inset`, `--sf-confirm-radius` e `--sf-confirm-background-color` para personalizar o acolchoamento, os cantos e o preenchimento.

:::example {id="smart-components/confirm/card" label="Cartão com uma explicação" preview=inline}
:::

### Diálogo de confirmação

Para uma ação destrutiva, use um [dialogo modal](/pt-br/smart/overlays/modal/) com `size="question"` e um `sf-confirm appearance="window"` dentro. A pergunta é o título da janela e nomeia o grupo dentro do `sf-confirm`. Coloque as consequências na fenda `description` e o aviso final no `consequence` em um fundo sutil. Coloque opções que acompanham a resposta no `options`. Alinhar os botões ao início, com a ação vermelha cheia primeiro e uma baixa enfase Cancelar segundo. O foco inicial vai para Cancelar. Cancele, `Escape`, o botão fechar, e clicando no fundo de fundo todos declinam e fecham a janela.

Com `require`, depois do painel aparecem a instrução “Para confirmar, digite…”, o nome exigido e um campo de entrada. O botão vermelho preenchido permanece ativo. Acioná-lo antes de digitar o nome move o foco para o campo e explica o que é preciso digitar.

```html
<sf-modal modal-id="site" heading="Excluir site shop-example?" size="question">
  <sf-confirm slot="content" appearance="window" status="danger"
      question="Excluir site shop-example?" accept-text="Excluir site"
      consequence="Não será possível restaurar o site." require="shop-example">
    <p slot="description">A exclusão do site também removerá 1.240 páginas, 3.200 arquivos e os pedidos.</p>
  </sf-confirm>
</sf-modal>
```

:::example {id="smart-components/confirm/window" label="Numa janela de confirmação" preview=sandbox log_console=true log_open=false}
:::

### Ação destrutiva

`status` • [referência](#atributos)

Em questões regulares e destrutivas e em diálogos, a ação de aceitação é um botão primário preenchido e Cancelar não tem preenchimento. Use o `status="danger"` ao aceitar exclui algo ou não pode ser desfeito. O botão de aceitação então usa um preenchimento vermelho. As perguntas regulares usam a cor primária.

:::example {id="smart-components/confirm/destructive" label="Ações regulares e destrutivas" preview=inline}
:::

Defina `accept-text` e `decline-text` para personalizar os rótulos. Os valores padrão são “Confirmar” e “Cancelar”, no idioma da página.

## Estados

### Estado e resultado pendentes

`state` • default `open` • [referência](#atributos)

O estado indica se o usuário pode responder, a resposta está sendo aplicada ou apenas o resultado é visível.

:::example {id="smart-components/confirm/states" label="Estados" preview=sandbox}
:::

| Valor | O que aparece |
|:---|:---|
| `open` | Botões de pergunta e resposta |
| `pending` | A resposta está sendo aplicada. O botão selecionado mostra um spinner e o outro está desativado. |
| `accepted`, `declined`, `expired` | Apenas resultado |

### Desativado

`disabled` • [referência](#atributos)

Mostrar os botões de resposta, mas evitar a ativação, por exemplo enquanto outra submissão próxima está pendente.

:::example {id="smart-components/confirm/disabled" label="Disponível e desativado" preview=inline}
:::

### Prazo

`expires-at` • [referência](#atributos)

Uma pergunta aberta expira após o seu prazo. Neste exemplo, você tem dez segundos para responder. Comece novamente a reabrir a pergunta com um novo prazo.

:::example {id="smart-components/confirm/expiry" label="Data limite de resposta" preview=sandbox log_console=true log_open=false}
:::

Use um prazo ISO 8601. Quando expira, a pergunta emite `sf-confirm-expired` uma vez.

## Acessibilidade

A pergunta é um grupo nomeado pelo texto da pergunta. A região de estado ao vivo educado está presente na página antes do seu primeiro anúncio.

Quando a ativação remove os botões de resposta, o foco se move para a linha de estado. Se a página reabrir a pergunta, o foco retorna à primeira resposta.

A aba atinge os botões de resposta. Digite ou Space os ativa. Escape dentro de uma pergunta aberta tem o mesmo efeito que Cancelar.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `question` | string | vazio | — | Frase que descreve a ação proposta, como “Excluir Relatório.pdf?”. Sem uma pergunta, os leitores de tela anunciam “Confirmação”. |
| `state` | string | `open` | `open`, `pending`, `waiting`, `accepted`, `declined`, `expired` | `open` apresenta as respostas. `pending` indica que uma resposta está sendo enviada e é definido ao acionar um botão. `waiting` indica que a resposta foi enviada e aguarda confirmação de outra pessoa. Os botões ficam ocultos e `waiting-text` aparece abaixo do ícone de relógio. O aplicativo define `waiting` e decide quando passar para `accepted`, `declined` ou `expired`. Esses três estados mostram apenas o resultado. Se o usuário recusar a solicitação aqui, o componente é ocultado (`hidden`). O foco, com indicador visível, volta ao controle que abriu a pergunta, a um elemento próximo que possa receber foco ou ao próximo elemento da página. O estado `declined` definido pelo aplicativo sem uma resposta aqui permanece visível. |
| `expires-at` | string | vazio | — | O prazo de resposta ISO 8601, por exemplo `2026-12-01T18:00`. Uma vez que passa, a pergunta expira e emite `sf-confirm-expired` uma vez. |
| `confirm-id` | string | vazio | — | Identificador do aplicativo para a pergunta, como uma linha ou um ID de registro. Devolveu em cada evento. |
| `disabled` | booleano | falso | — | Mantém a resposta primária visível, mas bloqueia a ativação enquanto outra submissão está em andamento. Decline, Escape e feche o diálogo permanece disponível. |
| `status` | string | vazio | vazio, `danger` | Efeito da aceitação (C13). Use o perigo para a exclusão ou outra ação irreversível. O botão de aceitação tem então uma preenchimento vermelho e o botão de declínio permanece com ênfase baixa (C25). |
| `appearance` | string | `inline` | `inline`, `card`, `window` | `inline` coloca a pergunta e os botões dentro da linha acima do seu divisor na colocação `surface-container` fundo, com `--sf-radius-2` cantos, `--sf-space-1/2` vertical e `--sf-space-1` acolchoamento horizontal, ou `--sf-space-1/2` em todos os lados dos telefones. Não tem fronteira separada. `card` usa uma carta alcançada e acolchada. `window` fornece o conteúdo de `sf-modal size="question"`. Numa janela com um cabeçalho, o título da janela fornece a pergunta, de modo que o componente omite a sua própria linha de perguntas. Numa página independente, a pergunta aparece primeiro como uma rubrica de diálogo semi-bold nível 4, `--sf-space-1` acima do fundo. As consequências usam um fundo sutil, com `consequence` na sua própria linha. Opções de página, o campo nome (`require`) e seguem respostas alinhadas ao início, com a ação destrutiva preenchida primeiro. |
| `consequence` | string | vazio | — | No modo de diálogo, uma frase como “Não será possível restaurar este site” ou “O menu ficará na lixeira por 30 dias” aparece em uma linha própria, em peso médio, ao final do painel de consequências. A frase e o botão preenchido indicam o risco. O painel mantém a cor habitual. |
| `require` | string | vazio | — | No modo de janela, informe o nome que o usuário deve digitar. O aviso mostra “Para confirmar, digite &lt;nome>”. O nome aparece como código, pode ser copiado com um clique e colado no campo. O botão de confirmação preenchido permanece ativo. Se o usuário o acionar antes da hora ou pressionar `Enter` no campo, o foco volta para o campo e as instruções aparecem abaixo dele. |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Passo de tamanho para ambos os botões de resposta. Padrão para 1, o tamanho do campo regular e do botão, a menos que a página definisse outro valor. Em uma região compacta (dados- sf- densidade="compact"), as respostas usam automaticamente um passo menor. |
| `accept-text` | string | — | — | Rótulo do botão de confirmação. Se estiver vazio, usa “Confirmar” no idioma da página. |
| `decline-text` | string | — | — | Rótulo do botão de recusar. O padrão é “Cancelar”, no idioma da página. |
| `waiting-text` | string | — | — | Texto de status enquanto a pergunta aguarda confirmação de outra pessoa no estado `waiting`. Se vazio, mostra “Aguardando confirmação” no idioma da página. |

#### Válido para todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados aplicados ao elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo possui uma propriedade no formato camelCase no elemento. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

| Método | Retorna | Descrição |
|:---|:---|:---|
| `open()` | objeto | Faça a pergunta novamente e reativará as respostas. Quando uma assembleia fizer a pergunta, ela recebe o `{accepted, reason, value}` assim que o usuário responder ou o prazo passa. |
| `answer(args: object)` | objeto | Responda programáticamente. O `answer({accepted: true})` aceita e o `answer({accepted: false})` diminui. Não tem efeito se a pergunta estiver ausente, fechada, desativada ou o evento de resposta ser cancelado. |
| `confirm()` | objeto | Responda sim, como se o usuário clicasse no botão Aceitar. No marcador, use o `data-sf-action="<id>.confirm"`. |
| `cancel()` | objeto | Declinar, como se o usuário clicasse no botão declínio. Em marcação use `data-sf-action="<id>.cancel"`. Escape em uma pergunta aberta também declina. |

### Eventos

Os eventos são disparados no elemento e se propagam pela árvore do DOM. Seus nomes usam verbos do [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para os eventos herdados, consulte [base interface](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ativa |
|:---|:---|:---|
| `sf-confirm-answer` | `{ id: any, accepted: boolean }` | O usuário respondeu. Cancele o evento para manter a pergunta aberta. |
| `sf-confirm-expired` | `{ id: any }` | O prazo `expires-at` expirou. O evento é emitido uma vez por prazo. |

### Slots

Atribuir conteúdo a uma fenda com o atributo `slot`, por exemplo `<p slot="description">…</p>`.

| Slot | Conteúdo |
|:---|:---|
| `description` | Explicação abaixo da pergunta quando a pergunta por si só é insuficiente. Descreva o que vai permanecer e o que será perdido. |
| `options` | No modo de diálogo, recebe uma opção que a página coleta junto com a resposta, como a caixa de seleção “Excluir imediatamente, sem mover para a lixeira”. Aparece `--sf-space-2` abaixo das consequências. |

### Variáveis

Os nomes das variáveis públicas estão estáveis. Defina os seus valores no elemento ou em qualquer ancestral.

| Variável | Finalidade |
|:---|:---|
| `--sf-confirm-gap` | Espaço entre a pergunta, explicação e respostas. |
| `--sf-confirm-inset` | Acolchoamento de cartas (`appearance="card"`). |
| `--sf-confirm-radius` | Raio de canto da carta. |
| `--sf-confirm-background-color` | Preencher a carta. |
| `--sf-confirm-border-color` | Cor da borda da carta. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-confirm>`, contrato `smart.confirm` versão `1.6.0` |
| Distribuição | Framework release `ui-22467e65a6a9` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Componente experimental, sujeito a mudanças nas próximas versões. Requer um aplicativo conectado por uma porta. |
| Antes do código carregar | No placeholder. Veja [Layout antes do carregamento do código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Os leitores de tela anunciam o componente como um grupo. O componente fornece o seu próprio nome. Teclas de navegação: `Tab`, `Enter`, `Space` e `Esc`. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/confirm` |
| Regra de classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-confirm` |

## Veja também

- [Confirmação de alterações](/pt-br/smart/actions/confirm-change/) para mostrar valores anteriores e propostos.
- [Caixa de diálogo modal](/pt-br/smart/overlays/modal/) para pausar toda a página para uma pergunta.
- Receitas: [Seleção de linhas e ações em lote](/pt-br/recipes/remove/bulk-actions/) e [Exclusão](/pt-br/recipes/remove/delete/)
