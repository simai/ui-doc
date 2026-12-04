---
title: "Chat"
description: "The chat set provides a chat window, messages, composer, partner selector, and conversation list built on SIMAI Framework and the view set."
---

# Chat

Use the `chat` set for conversations on a page. The `<sf-chat-window>` window brings together the conversation list, open conversation, composer, chat partner selector, and My files. Use the parts individually to embed chat in a custom interface. The [SIMAI Framework feed](/en/smart/content/list-feed/) renders the messages.

## Setup

The set depends on `view`. Declare both sets on the page:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view chat"></script>
```

## Pages

- [Chat window](/en/sets/chat/chat-window/) — The full window on a host port, including the conversation list, open conversation, composer, partner selector, and My files.
- [Conversation list](/en/sets/chat/chat-threads/) — Conversations grouped by day, newest first, with open conversation state, renaming, archiving, and paging.
- [Chat composer](/en/sets/chat/chat-composer/) — Enter questions and attach files. Enter sends the message. A counter tracks characters, and file chips show upload progress and errors.
- [Chat message](/en/sets/chat/chat-message/) — An assistant reply with formatting, sources, and feedback, a user question with attachments, or a message in a conversation between people.
- [Chat partner selector](/en/sets/chat/chat-interlocutor/) — A button showing the current partner and a menu for choosing another.

## Set release

Release details come from the `@simai-studio/sets` release catalog and the set’s manifest.

- Version: **1.1.2**, release `chat-781e310b0302`, November 27, 2026. Built on SIMAI Framework `ui-4f5678e8c0ed` (core `>=1.58.0`).
- Components: `sf-chat-window` 1.14.6, `sf-chat-message` 1.8.2, `sf-chat-composer` 1.3.1, `sf-chat-interlocutor` 1.0.9, `sf-chat-threads` 2.0.5
- npm package: `@simai-studio/chat`. Declare `data-sf-sets="chat"` on the page.
- License: Pro. Free for small businesses and noncommercial use. Other users need a SIMAI commercial license.
- Required set: `view` `>=1.3.0 <2.0.0`
