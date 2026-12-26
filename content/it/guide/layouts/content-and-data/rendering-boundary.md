---
title: "Responsabilità del framework e del prodotto"
description: "Scopri quali parti del layout spettano al framework e quali al prodotto."
---

# Responsabilità del framework e del prodotto

Il framework assembla l’interfaccia. Risolve il Recipe, valida il Document, esegue l’escape del testo, richiama i renderer dei tipi ed elenca le risorse necessarie. Al prodotto spettano accesso ai dati, autorizzazioni, instradamento, cache, archiviazione, pubblicazione e azioni dell’utente.

| Framework | Prodotto |
|:---|:---|
| Risolve il Recipe con gli input autorizzati | Legge i dati da un database, da un’API o da un CMS |
| Valida il Document ed esegue l’escape del testo | Controlla i permessi di accesso |
| Richiama i renderer dei tipi ed elenca le risorse | Sceglie le route e gli URL |
| Mostra gli stati di caricamento, di assenza di contenuti e di errore | Gestisce la cache, salva, pubblica e ripristina le pagine |
| Segnala le dipendenze | Gestisce le azioni dell’utente |

Assegna queste responsabilità prima di integrare un layout nell’applicazione. In questo modo password, query al database e logica di autorizzazione restano fuori dal JSON che può arrivare al client.

Per esempio, il framework visualizza l’intestazione del catalogo, i filtri e le schede prodotto. Il prodotto recupera gli articoli, nasconde i prezzi riservati e gestisce il comando «Aggiungi al carrello». Il layout dispone gli elementi. Il prodotto stabilisce chi può acquistare ciascun articolo e in quale quantità è disponibile.

Il renderer riceve un Document risolto con tutti i dati richiesti. Questo consente al server e al browser di riprodurre lo stesso risultato. Vedi [Il renderer usa i dati già risolti](/it/guide/layouts/introduction/document-flow/#il-renderer-usa-i-dati-già-risolti).
