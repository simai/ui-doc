---
title: "Pro"
description: "Individua i set che sostituiscono il precedente pacchetto SIMAI Pro. I progetti vincolati a una versione precisa possono usare il vecchio indirizzo fino al 1° marzo 2027."
---

# Pro

> Il precedente pacchetto `pro` aggiunge i componenti SIMAI Pro a SIMAI Framework in un unico pacchetto. I progetti già vincolati a una versione precisa possono usarlo fino al 1° marzo 2027. Le nuove pagine utilizzano i [set di componenti](/it/sets/). Tutti gli esempi interattivi del sito caricano i componenti dai set.

## Dove trovare i componenti Pro

| Componente del precedente pacchetto `pro` | Posizione attuale |
|:---|:---|
| `sf-view`, `sf-view-table`, `sf-view-properties` | Set [Viste dei dati](/it/sets/view/) (`view`) |
| `sf-chat-window`, `sf-chat-message`, `sf-chat-composer`, `sf-chat-interlocutor`, `sf-chat-threads` | Set [Chat](/it/sets/chat/) (`chat`) |
| `sf-mail-letters`, `sf-mail-library`, `sf-mail-structure`, `sf-mail-canvas`, `sf-mail-inspector` | Set [Posta](/it/sets/mail/) (`mail`) |
| `sf-editor-content` | L’[editor di pagine](/it/sets/editor/editor/) (`sf-editor`) del set `editor` apre anche i documenti creati con l’editor precedente. Vedi [Editor di contenuti](/it/pro/editor/editor-content/). |
| `sf-message-log` | Il [flusso](/it/smart/content/list-feed/) di SIMAI Framework (`sf-list-feed`). Vedi [Flusso dei messaggi](/it/pro/chat/message-log/). |

Scegli il pacchetto `pro` oppure i set che forniscono gli stessi componenti. Se carichi entrambi nella stessa pagina, il Loader segnala un errore nella console. Per la procedura di migrazione vedi [Collegare un set](/it/sets/connect/).

## Chat

La pagina seguente documenta il nome precedente del flusso dei messaggi. I componenti per la chat si trovano nel set [Chat](/it/sets/chat/).

- [Flusso dei messaggi](/it/pro/chat/message-log/)

## Editor di pagine

La pagina seguente descrive il precedente editor di contenuti. L’editor a blocchi unificato `<sf-editor>` si trova nel set [Editor di pagine](/it/sets/editor/).

- [Editor di contenuti](/it/pro/editor/editor-content/)

## Licenza

SIMAI Framework è distribuito con licenza Apache-2.0. I componenti Pro sono gratuiti per le piccole imprese secondo i termini della PolyForm Small Business 1.0.0 e per gli usi non commerciali secondo la PolyForm Noncommercial 1.0.0. Per gli altri utilizzi occorre una licenza commerciale SIMAI, disponibile su richiesta. Quando i componenti sono integrati in Larena, si applica la licenza di Larena. Le stesse condizioni valgono per i set Pro. Vedi [Licenze dei set](/it/sets/licence/).

## Caricare il pacchetto nei progetti vincolati a una versione

Il repository `simai/ui-pro` genera il pacchetto `pro` per una specifica versione di SIMAI Framework e pubblica il pacchetto insieme alla sua somma di controllo nella stessa release. Se il progetto usa già una versione fissa del pacchetto, dichiarala prima di caricare Core:

```html
<script>
  window.SF_BOOT_CONFIG = {packages: {pro: {base: '/assets/pro/<package-commit>/smart'}}};
</script>
```

Per i dettagli vedi [Aggiungere un componente alla pagina](/it/guide/smart-components/page/#aggiungere-un-componente-alla-pagina).
