---
title: "Struttura dell’email"
description: "Il componente mostra la gerarchia delle sezioni e dei blocchi di un messaggio email."
---

# Struttura dell’email

:badge[sf-mail-structure]{variant=outline scheme=on-surface size=1/2} :badge[1.1.2]{variant=outline scheme=on-surface size=1/2}

La struttura presenta l’email come un elenco: le impostazioni del messaggio, una riga per ogni blocco nell’ordine in cui appare e un comando per richiedere un altro blocco. Il componente `<sf-mail-structure>` comunica le richieste dell’utente all’applicazione, che conserva l’email, la modifica e restituisce le righe aggiornate.

**Componente del set `mail`.** Il componente è distribuito con [SIMAI Mail](/it/sets/mail/) (`simai/ui-mail`, pacchetto npm `@simai-studio/mail`) e usa la licenza [Pro](/it/sets/licence/). Le versioni dei componenti inclusi nella release si trovano in [Posta](/it/sets/mail/#release-del-set).

## Esempio

:::example {id="smart-components/mail-structure/overview" label="Titolo selezionato"}
:::

## Markup

Il markup ha bisogno solo del tag e dei suoi attributi. Uno script fornisce dati nella lingua dell’utente attraverso le proprietà.

## Varianti

### Impostazioni dell’email selezionate

:::example {id="smart-components/mail-structure/settings" label="Impostazioni dell’email selezionate"}
:::

## Stati

### Email senza blocchi

:::example {id="smart-components/mail-structure/empty" label="Email senza blocchi"}
:::

## Comportamento

### Dati

```js
structure.rows = [
  {id: 'b1', title: 'Intestazione · Logo', icon: 'image', family: 'header'},
  {id: 'b2', title: 'Titolo', summary: 'Newsletter d’autunno', icon: 'title'},
  {id: 'b5', title: 'Piè di pagina · Semplice', icon: 'view_agenda', family: 'footer'},
];
structure.setAttribute('selected', 'b2');
structure.inserterItems = [{type: 'heading', label: 'Base'}, {value: 'text', label: 'Testo', icon: 'notes'}];
```

Se `selected` è vuoto, sono selezionate le impostazioni dell’email. Senza `inserterItems` non compaiono punti di inserimento tra le righe.

### Intestazione e piè di pagina

Una riga con  `family`  è bloccata. Un perno sostituisce la sua maniglia di trascinamento e la riga non può essere spostata, copiata o eliminata. Queste azioni ritornano  `refused pinned`  e visualizzano un messaggio di stato. I blocchi rimangono tra l’intestazione e il piè di pagina. Se un trascinamento o un inserimento bersaglia una posizione al di fuori di quei limiti, la posizione consentita è  `index`  dell’evento. Se non ci sono altri blocchi, viene visualizzata una scheda ”Aggiungi il primo blocco” prima che viene omessa”

### Eventi

| Evento | Quando | `detail` |
|:---|:---|:---|
| `sf-mail-structure-select` | Selezionare una riga o le impostazioni e-mail. Un vuoto  `id`  significa impostazioni.  `keyboard`  indica una selezione di tasti. | `{id, keyboard}` |
| `sf-mail-structure-move` | Trascina una riga, usa Alt + Arrow o scegli un’azione di spostamento da  —. | `{id, index}` |
| `sf-mail-structure-insert` | Scegliere un punto di inserimento tra le righe. | `{type, index}` |
| `sf-mail-structure-add` | Selezionare Aggiungi blocco. L’host sceglie la posizione. | `{}` |
| `sf-mail-structure-duplicate` | Selezionare Duplica da  —. | `{id}` |
| `sf-mail-structure-delete` | Selezionare Elimina da — o premere Elimina. | `{ids: [id], id}` |
| `sf-mail-structure-replace` | Selezionare Modifica variante dal menu — dell’intestazione o del piè di pagina. | `{family}` |

### Azioni

| Azione | Funzione | Risposta |
|:---|:---|:---|
| `select {id}` | Selezionare come da una riga. | `applied`; `refused unknown` |
| `move {id, index}` oppure `{id, by}` | Chiedi una mossa. | `applied`; `refused unknown`, `pinned`, `unchanged` |
| `insert {type, index}` | Richiedi un nuovo blocco. | `applied`; `refused unknown` |
| `add` | Come aggiungere blocco. | `applied` |
| `duplicate {id}` | Richiedi una copia. | `applied`; `refused unknown`, `pinned` |
| `delete {id}` | Richiedi la cancellazione. | `applied`; `refused unknown`, `pinned` |
| `replace {id}` | Richiedi un’altra variante per una posizione appuntata. | `applied`; `refused unknown`, `not-pinned` |

## Accessibilità

Inizialmente, una riga per i parametri, seguita da una lista – una singola fermata (Tab) sulla riga selezionata. Le frecce, Home e End si muovono tra le righe; Enter e spazio selezionano; Alt+freccia sposta; Canc elimina; Shift+F10 apre ⋯. Il ⋯ indica ”Azioni con il blocco:”.
&lt;titolo&gt;», Perciò, queste due righe non suonano allo stesso modo. La riga selezionata è evidenziata.
`aria-current`, oltre all’indicazione del colore.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `selected` | stringa | vuoto | — | Blocco selezionato. Un valore vuoto seleziona le impostazioni di posta elettronica. |
| `rows` | elenco di oggetti | `[]` | — | Una riga per blocco nell’ordine di posta elettronica: — id, titolo, riepilogo, icona, famiglia —. La famiglia identifica una posizione presente in ogni email (intestazione o piè di pagina). Queste posizioni rimangono bloccate e i blocchi non possono spostarsi al di fuori di esse. |
| `inserter-items` | elenco di oggetti | `[]` | — | Tipi di blocchi offerti nei punti di inserimento tra righe, in formato  sf-sortable: — valore, etichetta, icona, didascalia, parole chiave — e — tipo: ’intestazione’, etichetta —. Un array vuoto nasconde i punti di inserimento. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Valore predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Restituisce | Funzione |
|:---|:---|:---|
| `select(id: any)` | oggetto | Selezionare il blocco come dalla sua riga, o selezionare le impostazioni di posta elettronica senza un ID. Restituisce rifiutato sconosciuto per un blocco assente dai dati. |
| `move(id: any, index: number, by: number)` | oggetto | Richiedere una mossa in indice o da un numero di posizioni tra le righe appuntate. Restituisce rifiutato appuntato per una posizione appuntata, o invariato se il blocco sarebbe rimasto in posizione. |
| `insert(type: any, index: number)` | oggetto | Richiedi un nuovo blocco come da un punto di inserimento. Restituisce rifiutato sconosciuto se il tipo non viene offerto. |
| `add()` | oggetto | Richiedi un blocco come da Aggiungi blocco. |
| `duplicate(id: any)` | oggetto | Restituisce rifiutato bloccato per una posizione bloccata. |
| `delete(id: any)` | oggetto | Emetti delete per richiedere la rimozione. Restituisce rifiutato bloccato per una posizione appuntata. |
| `replace(id: any)` | oggetto | Richiedi un’altra variante per una posizione appuntata. Restituisce rifiutato non appuntato per un blocco ordinario. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [dizionario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Il modello dei componenti](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-mail-structure-select` | `{ id: any, keyboard?: boolean }` | Blocca selezionati: — id, tastiera —. Un id vuoto seleziona le impostazioni e-mail. |
| `sf-mail-structure-move` | `{ id: any, index: number }` | Spostare questo blocco in questa posizione: — id, index —. |
| `sf-mail-structure-insert` | `{ type: any, index: number }` | Inserire un nuovo blocco di questo tipo in questa posizione: — type, index —. |
| `sf-mail-structure-add` | oggetto vuoto | È stato richiesto un blocco. L’applicazione sceglie la sua posizione. |
| `sf-mail-structure-duplicate` | `{ id: any }` | Richiedi una copia di questo blocco: — id —. |
| `sf-mail-structure-delete` | `{ ids: array, id: any }` | Richiedi la cancellazione di questo blocco: — ids: [id], id —. |
| `sf-mail-structure-replace` | `{ family: any }` | Richiedi un’altra variante per questa posizione: — family —. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-mail-structure>`, contratto `smart.mail-structure`, versione `1.1.2` |
| Distribuzione | `mail`  pacchetto ( `SF_BOOT_CONFIG.packages.mail` ) |
| [Stato di preparazione](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Accessibilità | Il componente fornisce il proprio nome. Controlli della tastiera:  `Tab`,  `Enter`,  `Spazio`,  `↑`,  `↓`,  `Home`,  `End`,  `Alt+ArrowUp`,  `Alt+ArrowDown`,  `Delete`,  `Shift+F10`. |
| Origine | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-structure` |
| Regola delle classi | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-structure/rule.js#name=cl-mail-structure` |
