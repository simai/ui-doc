---
title: "Chat"
description: "I componenti del set chat formano una conversazione completa. L’applicazione fornisce i dati attraverso una porta."
---

# Chat

Il set `chat` porta le conversazioni nella pagina. La finestra `<sf-chat-window>` riunisce l’elenco delle conversazioni, quella aperta, il campo di composizione, la selezione dell’interlocutore e la sezione «I miei file». Puoi usare le singole parti in un’interfaccia personalizzata. I messaggi vengono visualizzati nel [flusso di SIMAI Framework](/it/smart/content/list-feed/).

## Collegamento

Il set dipende da `view`. Dichiara entrambi nella pagina:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view chat"></script>
```

## Pagine

- [Finestra di chat](/it/sets/chat/chat-window/) — Finestra completa collegata alla porta dell’applicazione, con elenco, conversazione aperta, campo di composizione, selezione dell’interlocutore e file personali.
- [Elenco delle conversazioni](/it/sets/chat/chat-threads/) — Conversazioni raggruppate per giorno, dalla più recente, con stato di apertura, rinomina, archiviazione e paginazione.
- [Campo di composizione](/it/sets/chat/chat-composer/) — Scrivi una domanda e allega i file. Invio spedisce il messaggio. Un contatore mostra i caratteri e le etichette degli allegati segnalano l’avanzamento del caricamento e gli errori.
- [Messaggio di chat](/it/sets/chat/chat-message/) — Una risposta dell’assistente con formattazione, fonti e valutazione, una domanda con allegati o un messaggio scambiato fra persone.
- [Selezione dell’interlocutore](/it/sets/chat/chat-interlocutor/) — Un pulsante indica l’interlocutore corrente e apre il menu per sceglierne un altro.

## Release del set

I dati della release provengono dal catalogo `@simai-studio/sets` e dal manifesto del set.

- Versione: **1.2.0**, release `chat-1b76c55e12c8` del 1° dicembre 2026, basata su SIMAI Framework `ui-4f5678e8c0ed` (core `>=1.58.0`).
- Componenti: `sf-chat-window` 1.15.0, `sf-chat-message` 1.8.2, `sf-chat-composer` 1.3.1, `sf-chat-interlocutor` 1.0.9, `sf-chat-threads` 2.0.5
- Pacchetto npm: `@simai-studio/chat`. Dichiarazione nella pagina: `data-sf-sets="chat"`.
- Licenza Pro. Gratuito per le piccole imprese e per gli usi non commerciali. Per gli altri utilizzi occorre una licenza commerciale SIMAI.
- Set richiesto: `view` `>=1.3.0 <2.0.0`
