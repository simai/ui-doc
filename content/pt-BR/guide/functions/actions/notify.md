---
title: "Notificações"
description: "Use SF.notify e SF.notifications para mostrar uma mensagem na área de notificações compartilhada e configurar estado, título, ação e duração."
---

# Notificações

Ligue para o `SF.notify` para relatar um resultado, como um salvamento bem sucedido, uma mensagem enviada ou um falha. Todos os componentes compartilham uma área de notificação na extremidade da janela. As mensagens ficam em fila lá sem sobreposição. Use o `SF.notifications` para configurar a área e ler o histórico de mensagens.

## Como usar

```js
const handle = SF.notify({status: 'success', title: 'Salvo', text: 'Todos podem ver as alterações.'});
SF.notify('Link copiado');      // string com o texto da mensagem
handle.close();

SF.notifications.configure({placement: 'top-end', max: 3});
SF.notifications.history();          // as últimas 50 mensagens, da mais recente para a mais antiga
```

| Parâmetro | Comportamento |
|:---|:---|
| `status` | Aceita `neutral` (por padrão), `info`, `success`, `warning` ou `error`. Os valores desconhecidos recaem para `neutral`. |
| `title`, `text` | Título e corpo da notificação. Forneça pelo menos um. |
| `action` | Adiciona um botão descrito pelo `{label, onSelect(record)}`. Selecioná-lo fecha a mensagem. |
| `actions` | Adiciona dois botões usando um array, `[{label, onSelect}, …]`. |
| `duration` | Tempo para exibir a mensagem, em milissegundos. Use o `0` para mantê-la aberta até que seja rejeitada. O padrão é de cinco segundos. Avisos e erros permanecem abertos até que sejam rejeitadas por padrão. |
| `icon` | Sobrepõe o ícone de estado. |
| `key` | Mensagens com a mesma chave compartilham uma notificação. Repita o seu contador. Sem uma chave, as mensagens são agrupadas por estado, título e texto. |
| `source` | Identifica quem levantou a notificação. Incluído no seu histórico. |
| `silent` | Quando `true`, grava a mensagem e envia o seu evento sem exibi-la. |

`SF.notify` retorna `{id, close()}`. Use o `SF.notifications.configure({placement, max})` para escolher um canto (`top-start`, `top-end`, `bottom-start`, ou o padrão `bottom-end`) e o número máximo de mensagens visíveis (quatro por padrão). Use o `close(id)` para descartar uma mensagem e o `history()` para ler registros com o `{id, status, title, text, source, time}`.

## Disponibilidade

Disponível a partir do Core assim que o `core.js` correr. O componente de notificação carrega na primeira chamada.

## Exemplo

Os botões levantam notificações com três status diferentes. O terceiro inclui uma ação. O log mostra o evento `sf-notification` enviado antes de cada mensagem aparecer e registra a seleção da ação.

:::example {id="guide/functions/notify" label="Notificações" preview=sandbox log_console=true}
:::

## Casos especiais

- Sem um título ou texto, o `SF.notify` retorna o `null`, registra um aviso de console e não mostra nada.
- Antes da exibição, o documento recebe um evento `sf-notification` com o registro em `detail`. Um centro de notificação pode salvar o registro e chamar o `preventDefault()`. A mensagem permanece no histórico sem aparecer na tela.
- Os leitores de tela anunciam erros imediatamente e outros status educadamente.
- O temporizador pausa enquanto o foco do ponteiro ou teclado está na notificação.

## Veja também

- O [Notificações de torrada](/pt-br/components/feedback/toast/#notificações-de-página) descreve a aparência e as opções para uma mensagem.
- O [Janelas e painéis](/pt-br/guide/smart-components/layers/) explica como a área de notificação permanece acima das janelas.
