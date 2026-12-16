---
title: "Studio"
description: "Usa l’editor visivo delle composizioni per organizzare parti, dati e regole. Scopri come Studio conserva il manifesto quando modifichi la composizione o rinomini un membro dell’interfaccia."
---

# Studio

Studio è l’editor visivo delle composizioni. Presenta il modello del manifesto attraverso controlli con etichette leggibili, senza richiedere la modifica del JSON. Questa pagina mostra dove ritrovare i concetti dello standard nell’interfaccia.

## Tre concetti

Studio presenta il modello in tre parti:

| Concetto | Che cosa rappresenta |
|:---|:---|
| **Parti** | I componenti assegnati ai ruoli e l’interfaccia della composizione stessa |
| **Dati** | Le chiavi della composizione. Studio chiama «variabili» le chiavi usate dalle regole. |
| **Regole** | Quando / Solo se / Esegui |

## Schermate ed editor

- **Schermate.** Apri una composizione da **Le mie composizioni** per passare all’editor.
- **Nell’editor:**
  - a sinistra, l’albero delle parti mostra la struttura della composizione;
  - al centro trovi le schede **Vista**, **Diagramma** e **Regole**;
  - a destra, l’ispettore mostra impostazioni, valori, eventi e azioni della parte selezionata;
  - in basso, il pannello di prova include il registro e il pulsante **Ripristina**. Le prove usano una copia dei dati dimostrativi.

## Finestre di dialogo

- **Regola.** In **Quando / Solo se / Esegui**, scegli il trigger, la condizione e i passaggi dagli elenchi costruiti da Studio in base alle interfacce delle parti.
- **Interfaccia della composizione.** Modifica le impostazioni, i valori, gli eventi e le azioni che la composizione espone.

## Interfaccia della composizione

- Per creare un evento della composizione, aggiungi il passaggio **Emetti evento** o usa la scorciatoia **Emetti evento…** su un evento di una parte.
- Un’azione della composizione appare al suo interno come trigger **Richiesta esterna: …**.
- Il diagramma mostra la composizione come una cornice, con azioni e impostazioni sul bordo sinistro, valori ed eventi sul bordo destro. Dall’esterno la cornice si presenta come una singola parte.
- Una regola appare come due punti collegati da una linea. L’uscita si trova sulla parte che emette l’evento scatenante. L’ingresso si trova sulla parte che riceve la richiesta del primo passaggio.

## Slot nell’albero delle parti

| Elemento | Rappresentazione |
|:---|:---|
| Slot semplice | Nodo tratteggiato con l’etichetta «Spazio per il contenuto della pagina», senza punti di collegamento |
| Slot con `accepts` | Contenitore con il nome dell’interfaccia. Le parti al suo interno hanno i consueti punti di collegamento. |
| Contenuto rifiutato | Visualizzato in rosso, con il motivo |
| Slot con `accepts` nel diagramma | Un solo punto di ingresso sul bordo della cornice |

## Etichette e corrispondenze

- Studio legge dai file di lingua le etichette delle parti, delle impostazioni, degli eventi e delle chiavi.
- Se un campo del payload di un evento ha lo stesso termine di glossario del parametro di un passaggio, Studio lo usa per compilare il parametro e lo contrassegna come **Abbinato**.
- I nomi inseriti dall’utente vengono salvati nel file di lingua della composizione.
- Le associazioni stabilite dai connettori appaiono in grigio e riportano l’etichetta **Auto**.

## Aprire, modificare e salvare

Studio apre il manifesto, il file di lingua e i layout. Li salva nel [formato del manifesto](/it/guide/smart-components/folder/#formato-del-manifesto) definito dallo standard. Le parti rimaste intatte conservano esattamente gli stessi byte, compresi i campi `x-` (le posizioni nell’area di lavoro si trovano in `x-studio`), `$comment`, l’ordine delle regole, `id`, `version`, `family`, i nomi dei ruoli e l’etichetta **Auto** dei connettori. Le stringhe della composizione vengono scritte nel relativo file di lingua.

## Rinominare un elemento

- Rinominare un membro dell’interfaccia la modifica. Questo vale per un’impostazione (la sua chiave di proprietà di `parent`), un valore, un evento, un’azione o un parametro. Studio incrementa quindi la versione principale in `version`.
- Le altre ridenominazioni preservano l’interfaccia.
- Studio aggiorna le associazioni, i passaggi, le letture, i trigger `data.<chiave>`, i file di lingua e i layout interessati. La regola conserva il proprio `id`.

Anche gli strumenti per l’IA preservano il contenuto intatto applicando una [patch al manifesto](/it/guide/smart-components/ai/#applicare-una-patch-al-manifesto).

## Opzioni avanzate

Apri **Avanzate** per accedere a queste funzioni:

- aggiunta manuale dei punti di collegamento;
- connettori;
- chiavi ottimistiche.

## Vedi anche

- [Composizioni](/it/guide/smart-components/assemblies/): parti, dati e associazioni.
- [Regole](/it/guide/smart-components/rules/): il modello della finestra di modifica delle regole.
- [Lingua](/it/guide/smart-components/language/): i file da cui Studio ricava le etichette.
