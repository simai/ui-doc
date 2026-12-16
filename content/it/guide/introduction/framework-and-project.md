---
title: "Il framework e il progetto"
description: "Quali aspetti della presentazione e dell’interazione gestisce SIMAI Framework e quali decisioni spettano al progetto."
---

# Il framework e il progetto

Il framework **visualizza l’interfaccia e ne gestisce le interazioni**. Il progetto **recupera e salva i dati, verifica le autorizzazioni ed esegue le operazioni richieste**.

| Compiti del framework | Compiti del progetto |
|:---|:---|
| Aspetto, temi, dimensioni e layout | Contenuti e testi della pagina |
| Menu aperto o chiuso, valore selezionato e scheda attiva | Carrello, ordine e record nel database |
| Visualizzazione degli stati di caricamento, assenza di dati ed errore | Richieste al server, autorizzazione e token di accesso |
| Interazioni da tastiera, focus e nomi accessibili | Ruoli e permessi degli utenti |
| Emissione di un evento quando l’utente seleziona un valore | Decisione su come usare il valore selezionato |
| Struttura del layout della pagina | Dati a cui si riferisce il layout |

Prendiamo come esempio un catalogo prodotti.

| Il framework visualizza | Il progetto gestisce |
|:---|:---|
| Campi dei filtri e valori selezionati | Recupero delle opzioni dei filtri ed esecuzione della ricerca |
| Schede prodotto, indicatore di caricamento e messaggio di errore | Recupero dei prodotti e comunicazione dell’esito |
| Pulsante «Aggiungi al carrello» e relativi stati | Verifica delle autorizzazioni e delle scorte, salvataggio del carrello |

Quando l’utente fa clic su «Aggiungi al carrello», il pulsante assume lo stato premuto ed emette un evento. Il progetto controlla le scorte e le autorizzazioni, salva il carrello e restituisce all’interfaccia lo stato aggiornato. È il progetto a sapere se l’articolo è disponibile e se l’utente può acquistarlo.

Da questa suddivisione derivano due regole:

- **Il framework è indipendente dal backend.** Non contiene codice specifico per un CMS o un server. La stessa distribuzione funziona quindi in progetti diversi.
- **Estendi il framework nel progetto.** Conserva gli stili personalizzati nel tuo livello CSS e affianca i componenti locali a quelli del framework. Se serve una correzione al framework stesso, intervieni in `ui-source` e adotta la versione successiva.
