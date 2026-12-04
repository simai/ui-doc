---
title: "Pro"
description: "Veja em quais conjuntos estão os componentes do antigo pacote SIMAI Pro. O endereço original continua disponível até 1º de março de 2027 para projetos com versão fixada."
---

# Pro

> O pacote `pro` reunia os componentes do SIMAI Pro para uso com o SIMAI Framework. Projetos que já fixaram uma versão podem continuar usando o pacote até 1º de março de 2027. Para páginas novas, use os [conjuntos de componentes](/pt-br/sets/). Os exemplos interativos deste site carregam os componentes desses conjuntos.

## Onde encontrar os componentes Pro

| Componente do antigo pacote `pro` | Onde encontrá-lo |
|:---|:---|
| `sf-view`, `sf-view-table`, `sf-view-properties` | Conjunto [Visualizações de dados](/pt-br/sets/view/) (`view`) |
| `sf-chat-window`, `sf-chat-message`, `sf-chat-composer`, `sf-chat-interlocutor`, `sf-chat-threads` | Conjunto [Chat](/pt-br/sets/chat/) (`chat`) |
| `sf-mail-letters`, `sf-mail-library`, `sf-mail-structure`, `sf-mail-canvas`, `sf-mail-inspector` | Conjunto [E-mail](/pt-br/sets/mail/) (`mail`) |
| `sf-editor-content` | O [editor de páginas](/pt-br/sets/editor/editor/) `sf-editor`, do conjunto `editor`, também abre documentos do editor anterior. Veja [Editor de conteúdo](/pt-br/pro/editor/editor-content/). |
| `sf-message-log` | O [feed](/pt-br/smart/content/list-feed/) `sf-list-feed` do SIMAI Framework. Veja [Feed de mensagens](/pt-br/pro/chat/message-log/). |

Escolha entre o pacote `pro` e os conjuntos que fornecem os mesmos componentes. Se a página carregar ambos, o Loader exibirá um erro no console. Para fazer a migração, consulte [Como carregar um conjunto](/pt-br/sets/connect/).

## Chat

A página abaixo descreve o nome anterior do feed de mensagens. Os componentes de chat estão no conjunto [Chat](/pt-br/sets/chat/).

- [Feed de mensagens](/pt-br/pro/chat/message-log/)

## Editor de páginas

A página abaixo descreve o antigo editor de conteúdo. O editor de blocos unificado `<sf-editor>` faz parte do conjunto [Editor de páginas](/pt-br/sets/editor/).

- [Editor de conteúdo](/pt-br/pro/editor/editor-content/)

## Licença

O SIMAI Framework é distribuído sob a licença Apache-2.0. Os componentes Pro são gratuitos para pequenas empresas sob a licença PolyForm Small Business 1.0.0 e para uso não comercial sob a licença PolyForm Noncommercial 1.0.0. Para os demais usos, solicite uma licença comercial à SIMAI. Quando os componentes fazem parte do Larena, aplica-se a licença do Larena. As mesmas condições valem para os conjuntos Pro. Consulte [Licenças dos conjuntos](/pt-br/sets/licence/).

## Como carregar o pacote em projetos com versão fixada

O pacote `pro` é compilado a partir do repositório `simai/ui-pro` para uma versão específica do SIMAI Framework. Cada versão publicada no repositório inclui o pacote e sua soma de verificação. Se o projeto já fixou uma versão, declare o pacote antes de carregar o Core:

```html
<script>
  window.SF_BOOT_CONFIG = {packages: {pro: {base: '/assets/pro/<commit-do-pacote>/smart'}}};
</script>
```

Consulte [Como adicionar um componente à página](/pt-br/guide/smart-components/page/#adicionar-um-componente-à-página).
