---
title: "Chat"
description: "O conjunto chat fornece janela de conversa, mensagens, campo de mensagem, seletor de interlocutor e lista de conversas. Ele usa o SIMAI Framework e o conjunto view."
---

# Chat

Use o conjunto `chat` para incluir conversas na página. A janela `<sf-chat-window>` reúne a lista de conversas, a conversa aberta, o campo de mensagem, o seletor de interlocutor e a área Meus arquivos. Você também pode usar cada componente separadamente em uma interface própria. O [feed do SIMAI Framework](/pt-br/smart/content/list-feed/) exibe as mensagens.

## Como carregar o conjunto

O conjunto depende de `view`. Declare ambos na página:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view chat"></script>
```

## Páginas

- [Janela de conversa](/pt-br/sets/chat/chat-window/) — conecte a janela à aplicação por uma porta para reunir a lista de conversas, a conversa aberta, o campo de mensagem, o seletor de interlocutor e Meus arquivos.
- [Lista de conversas](/pt-br/sets/chat/chat-threads/) — agrupe as conversas por dia, mostre as mais recentes primeiro, indique a conversa aberta e permita renomear, arquivar e paginar.
- [Campo de mensagem](/pt-br/sets/chat/chat-composer/) — escreva perguntas e anexe arquivos. Enter envia a mensagem. Um contador acompanha o número de caracteres, e os indicadores dos anexos mostram o andamento do envio e eventuais erros.
- [Mensagem do chat](/pt-br/sets/chat/chat-message/) — mostre uma resposta do assistente com formatação, fontes e avaliação, uma pergunta com anexos ou uma mensagem entre pessoas.
- [Seletor de interlocutor](/pt-br/sets/chat/chat-interlocutor/) — exiba o interlocutor atual em um botão e permita escolher outro pelo menu.

## Versão do conjunto

Os dados abaixo vêm do catálogo de versões `@simai-studio/sets` e do manifesto do conjunto.

- Versão: **1.2.0**, identificador `chat-1b76c55e12c8` de 01/12/2026, compilada com SIMAI Framework `ui-4f5678e8c0ed` (núcleo `>=1.58.0`).
- Componentes: `sf-chat-window` 1.15.0, `sf-chat-message` 1.8.2, `sf-chat-composer` 1.3.1, `sf-chat-interlocutor` 1.0.9, `sf-chat-threads` 2.0.5
- Pacote npm: `@simai-studio/chat`, declaração na página: `data-sf-sets="chat"`
- Licença: Pro. O uso é gratuito para pequenas empresas e para fins não comerciais. Os demais usos exigem uma licença comercial da SIMAI.
- Conjunto obrigatório: `view` `>=1.3.0 <2.0.0`
