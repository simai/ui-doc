---
title: "Ricette"
description: "Schermate pronte per siti e pannelli di amministrazione con esempi interattivi, componenti, criteri di scelta e markup per gli agenti IA."
---

# Ricette

Una ricetta mostra come assemblare una schermata ricorrente con i componenti di SIMAI Framework. Ogni ricetta comprende un esempio interattivo, i criteri per scegliere la soluzione, i collegamenti ai singoli componenti e un confronto tra implementazioni corrette ed errori frequenti. Il blocco per l’IA raccoglie regole e markup da copiare direttamente nell’incarico dell’agente.

Le ricette aiutano a realizzare la stessa schermata in modo coerente, sia quando la costruisce una persona sia quando la costruisce un agente. Consulta [Componenti](/it/components/) e [Componenti Smart](/it/smart/) per le opzioni di ogni elemento. Qui trovi come combinarli.

## Ricette per attività

Scegli la categoria in base a ciò che l’utente vuole fare: attendere, cercare, modificare, eliminare, informarsi o passare da una sezione all’altra.

### Avanzamento e attesa

| Ricetta | Quando usarla | Componenti |
|:---|:---|:---|
| [Sezione vuota e prima azione](/it/recipes/progress/empty-state/) | Spiegare che una sezione è ancora vuota o che la ricerca non ha dato risultati. | Stato vuoto, pulsante ed elenco |
| [Caricamento dei file con avanzamento](/it/recipes/progress/file-upload-progress/) | Aggiungere file e seguirne il trasferimento. | Caricamento file, barra e anello di avanzamento, notifica |
| [Primo rendering della pagina](/it/recipes/progress/first-paint/) | Mostrare la struttura della pagina mentre arrivano i dati. | Segnaposto di caricamento, elenco, menu e indicatore di attività |
| [Stato di un ordine o di una richiesta](/it/recipes/progress/order-status/) | Mostrare la fase corrente e quella successiva. | Indicatore dei passaggi e cronologia |
| [Operazione di lunga durata](/it/recipes/progress/long-job/) | Seguire un processo sul server che dura minuti o ore e conoscerne l’esito. | Stato di avanzamento e notifica |
| [Primi passi](/it/recipes/progress/onboarding-checklist/) | Completare le attività iniziali in qualsiasi ordine con un contatore come «3 di 5». | Elenco, barra di avanzamento e stato vuoto |
| [Quota del piano](/it/recipes/progress/quota-usage/) | Mostrare quanto spazio o quanti siti e utenti rimangono disponibili nel piano. | Barra di avanzamento, voce di elenco e tabella |

### Cercare e scegliere

| Ricetta | Quando usarla | Componenti |
|:---|:---|:---|
| [Elenco dei record](/it/recipes/find/resource-list/) | Visualizzare tutti i record di un tipo, come siti, ordini o utenti. | Intestazione di pagina, ricerca, controllo segmentato, elenco e stato vuoto |
| [Filtri in un pannello laterale](/it/recipes/find/filter-drawer/) | Filtrare i risultati secondo almeno tre criteri. | Pannello laterale, caselle di controllo, pulsanti di opzione, tag ed elenco |
| [Barra degli strumenti dell’elenco](/it/recipes/find/list-toolbar/) | Riunire ricerca, filtri, colonne e viste salvate sopra una tabella. | Ricerca, controllo segmentato, impostazioni e vista dati |
| [Controlli in fondo all’elenco](/it/recipes/find/list-bottom/) | Mostrare il numero totale di record, la posizione corrente e come proseguire. | Paginazione, pulsante «Mostra altri» ed elenco a discesa |
| [Schede di scelta](/it/recipes/find/choice-cards/) | Accompagnare ogni opzione con una descrizione, un prezzo o una durata. | Schede di scelta, pulsanti di opzione e caselle di controllo |
| [Elenco dei messaggi e delle conversazioni](/it/recipes/find/mail-chat-list/) | Identificare mittente, oggetto e messaggi da leggere nella posta o nella chat. | Feed, avatar e segnaposto di caricamento |
| [Intervallo del report](/it/recipes/find/report-period/) | Mostrare i risultati per i giorni selezionati. | Selettore di date con intervalli predefiniti e controllo segmentato |

### Modificare e salvare

| Ricetta | Quando usarla | Componenti |
|:---|:---|:---|
| [Scheda di dettaglio](/it/recipes/edit/record-card/) | Consultare un record e modificarlo all’occorrenza. | Intestazione di pagina, menu contestuale, scheda, elenco di dettagli e cronologia |
| [Modulo delle impostazioni](/it/recipes/edit/settings-form/) | Salvare insieme più impostazioni. | Schede, campi, pulsanti di opzione, interruttori, pulsanti e notifica |
| [Salvataggio ed errori del modulo](/it/recipes/edit/save-and-errors/) | Indicare il salvataggio in corso, un errore o una modifica concorrente. | Pulsante, notifica, campi e schede |
| [Completamento dell’ordine](/it/recipes/edit/checkout/) | Passare dal carrello alla consegna, al pagamento e alla conferma. | Indicatore dei passaggi, schede di scelta, data, telefono e campi |
| [Modulo in una finestra di dialogo](/it/recipes/edit/dialog-form/) | Raccogliere due o tre valori senza uscire dalla pagina. | Finestra di dialogo, campi, casella di controllo e pulsanti |
| [Colore del marchio e tema](/it/recipes/edit/brand-theme/) | Permettere al proprietario del sito di scegliere colore e tema. | Selettore di colori, generatore del tema e menu |

### Eliminare e annullare

| Ricetta | Quando usarla | Componenti |
|:---|:---|:---|
| [Eliminazione](/it/recipes/remove/delete/) | Eliminare un elemento personale, condiviso o in modo definitivo. | Elenco, notifica con «Annulla», conferma e finestra di dialogo |
| [Selezione delle righe e azioni collettive](/it/recipes/remove/bulk-actions/) | Applicare un’azione a più righe in una volta. | Vista dati, caselle di controllo, conferma e notifica |

### Comunicare con l’utente

| Ricetta | Quando usarla | Componenti |
|:---|:---|:---|
| [Panoramica con indicatori](/it/recipes/notify/dashboard/) | Mostrare subito l’andamento delle attività e i problemi che richiedono attenzione. | Sezione «Richiede attenzione», schede degli indicatori e cronologia |
| [Elenco delle notifiche](/it/recipes/notify/notifications/) | Raccogliere gli eventi che attendono l’utente. | Pulsante con icona, popover, controllo segmentato ed elenco per giorno |
| [Copia negli appunti](/it/recipes/notify/copy/) | Copiare una chiave, un comando, un numero o un collegamento per riutilizzarlo altrove. | Pulsante di copia, blocco di codice, campo e tabella |
| [Quale messaggio scegliere](/it/recipes/notify/which-message/) | Decidere dove mostrare un messaggio e se richiedere una risposta. | Barra degli avvisi, avviso, notifica temporanea e conferma |
| [Barra degli avvisi di sistema](/it/recipes/notify/system-bar/) | Annunciare manutenzioni o scadenze di pagamento che riguardano tutto il prodotto. | Barra degli avvisi e pulsante |

### Navigazione

| Ricetta | Quando usarla | Componenti |
|:---|:---|:---|
| [Struttura del pannello di amministrazione](/it/recipes/navigate/admin-frame/) | Organizzare un’applicazione con menu laterale e intestazione di pagina. | Menu, intestazione di pagina, percorso di navigazione e pannello laterale |
| [Intestazione del sito](/it/recipes/navigate/site-header/) | Disporre su una riga logo, sezioni, ricerca, lingua e tema. | Intestazione, menu, ricerca, selettore di lingua e pulsanti con icona |

### Aspetto del sito

| Ricetta | Quando usarla | Componenti |
|:---|:---|:---|
| [Sezione introduttiva e banner promozionale](/it/recipes/decorate/hero-and-promo/) | Presentare il sito e indirizzare i visitatori verso l’azione principale. | Titolo, testo e pulsanti |

## Come sono state scelte le ricette

Il catalogo raccoglie attività frequenti nei siti e nei pannelli di amministrazione per le quali si incontrano spesso soluzioni diverse.

- **Elenchi, schede e moduli** coprono le tre operazioni fondamentali sui record: cercare, consultare e modificare.
- **Eliminazione e sezioni vuote** richiedono particolare attenzione. È facile cancellare l’elemento sbagliato o lasciare l’utente senza un’azione successiva.
- **Filtri, panoramiche e notifiche** sono schermate che spesso vengono ricostruite ogni volta combinando elementi diversi.
- **La copia negli appunti** serve in quasi ogni schermata, per esempio per una chiave, un comando, un numero o un collegamento.

Tutte le ricette usano componenti disponibili nella versione del Framework su cui si basa questa documentazione.

## Come leggere una ricetta

- **Esempio.** Interagisci con i controlli e osserva gli eventi nel registro sotto l’esempio.
- **Quando usarla.** Verifica se la ricetta risponde al tuo caso o se conviene scegliere un altro componente.
- **Componenti.** Segui i collegamenti alle singole parti e consulta le impostazioni usate.
- **Stati.** Esamina la schermata durante il caricamento, senza dati, in caso di errore e in sola lettura.
- **Sul telefono.** Scopri quali controlli passano nel menu e quali vanno a capo.
- **Densità.** Confronta le versioni standard e compatta.
- **Accessibilità.** Segui il percorso da tastiera e verifica cosa annuncia il lettore di schermo.
- **Indicazioni pratiche.** Le coppie di esempi mostrano in verde la soluzione consigliata e in rosso un errore frequente.
- **Blocco per l’IA.** Copia markup e istruzioni nell’incarico dell’agente. Le regole all’inizio del blocco hanno la precedenza sull’esempio che segue.
