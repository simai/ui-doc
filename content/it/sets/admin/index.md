---
title: "Amministrazione"
description: "Il set admin aggiunge il menu di amministrazione, la struttura della pagina, le notifiche e l’indicatore delle attività in background."
---

# Amministrazione

Il set `admin` fornisce la struttura di un’interfaccia di amministrazione. Il menu (`<sf-admin-menu>`) legge le risposte della porta di navigazione dell’applicazione e mostra la barra delle sezioni, la colonna della sezione aperta, la ricerca, i preferiti, le notifiche e il profilo. Il sito del set documenta anche la struttura della pagina (`<sf-admin-shell>`), l’elenco delle notifiche (`<sf-admin-notifications>`) e l’indicatore delle attività in background (`<sf-admin-activity>`). Vedi [admin.simai.io](https://admin.simai.io/).

## Collegamento

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="admin"></script>
```

Il set `view` mostra tabelle e schede dei record nell’interfaccia di amministrazione. Nelle pagine che usano entrambi i set dichiara `data-sf-sets="admin view"`.

## Pagine

- [Menu di amministrazione](/it/sets/admin/admin-menu/) — Navigazione basata sulle risposte dell’applicazione, con sezioni, ricerca, preferiti, notifiche e profilo.

## Release del set

I dati della release provengono dal catalogo `@simai-studio/sets` e dal manifesto del set.

- Versione: **1.3.0**, release `admin-5e9efe2d552a` del 30 novembre 2026, basata su SIMAI Framework `ui-23a7f858ed53` (core `>=1.67.0`).
- Componenti: `sf-admin-menu` 1.18.0, `sf-admin-shell` 1.1.0 (anteprima), `sf-admin-notifications` 1.0.0 (anteprima) e `sf-admin-activity` 1.0.0 (anteprima).
- Pacchetto npm: `@simai-studio/admin`. Dichiarazione nella pagina: `data-sf-sets="admin"`.
- Licenza Pro. Gratuito per le piccole imprese e per gli usi non commerciali. Per gli altri utilizzi occorre una licenza commerciale SIMAI.
- [Sito del set](https://admin.simai.io/)
