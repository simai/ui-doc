---
title: "Posta"
description: "I componenti del set mail permettono di comporre messaggi email a partire da blocchi riutilizzabili."
---

# Posta

Con il set `mail` puoi costruire un editor di email. Disponi a sinistra l’[elenco delle email](/it/sets/mail/mail-letters/), la libreria di blocchi e la struttura del messaggio, al centro l’anteprima e a destra le proprietà del blocco selezionato. L’applicazione gestisce i messaggi e li aggiorna. I componenti mostrano i dati ricevuti ed emettono eventi quando l’utente compie una scelta.

## Collegamento

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="mail"></script>
```

## Pagine

- [Elenco delle email](/it/sets/mail/mail-letters/) — Cerca e ordina le email per titolo. Dalla riga del messaggio puoi aprirlo, copiarlo, rinominarlo o eliminarlo.
- [Libreria dei blocchi email](/it/sets/mail/mail-library/) — Sfoglia i blocchi per gruppo, filtra per categoria, cerca un blocco e scegli le varianti di intestazione e piè di pagina.
- [Struttura dell’email](/it/sets/mail/mail-structure/) — Mostra impostazioni e blocchi nell’ordine del messaggio e richiede l’aggiunta dei blocchi. L’applicazione aggiorna l’email.
- [Area di lavoro dell’email](/it/sets/mail/mail-canvas/) — Mostra l’email in un frame con gli script disabilitati. Puoi cambiare la larghezza dell’anteprima, leggere gli avvisi e selezionare i blocchi tramite un livello sovrapposto.
- [Pannello delle proprietà dell’email](/it/sets/mail/mail-inspector/) — Costruisce intestazione, azioni, percorso di navigazione, schede, sezioni e campi a partire dai dati dell’applicazione.

## Release del set

I dati della release provengono dal catalogo `@simai-studio/sets` e dal manifesto del set.

- Versione **1.0.2**, release `mail-2cc3c5454ba2`, 27 novembre 2026. Compilata con SIMAI Framework `ui-4f5678e8c0ed` (core `>=1.69.0`).
- Componenti: `sf-mail-library` 1.0.8, `sf-mail-letters` 1.1.3, `sf-mail-structure` 1.1.2, `sf-mail-canvas` 1.1.10, `sf-mail-inspector` 1.1.5.
- Pacchetto npm: `@simai-studio/mail`. Dichiarazione nella pagina: `data-sf-sets="mail"`.
- Licenza Pro. Gratuito per le piccole imprese e per gli usi non commerciali. Per gli altri utilizzi occorre una licenza commerciale SIMAI.
