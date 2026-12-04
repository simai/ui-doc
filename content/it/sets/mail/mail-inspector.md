---
title: "Pannello delle proprietà dell’email"
description: "Il pannello modifica le proprietà dell’elemento selezionato nell’editor di email."
---

# Pannello delle proprietà dell’email

:badge[sf-mail-inspector]{variant=outline scheme=on-surface size=1/2} :badge[1.1.5]{variant=outline scheme=on-surface size=1/2}

Il pannello delle proprietà occupa la colonna destra dell’editor di email. L’utente vi configura il blocco selezionato tramite intestazione con azioni, percorso, schede, sezioni e campi. Il componente `<sf-mail-inspector>` costruisce il modulo dai dati ricevuti. L’applicazione gestisce il messaggio, lo spazio di archiviazione e la validazione degli indirizzi. Fornisce i valori, gli errori, i suggerimenti e i segnaposto dei campi nella lingua dell’utente, riceve le azioni e restituisce il modulo aggiornato.

**Componente del set `mail`.** Il componente è distribuito con [SIMAI Mail](/it/sets/mail/) (`simai/ui-mail`, pacchetto npm `@simai-studio/mail`) e usa la licenza [Pro](/it/sets/licence/). Le versioni dei componenti inclusi nella release si trovano in [Posta](/it/sets/mail/#release-del-set).

## Esempio

:::example {id="smart-components/mail-inspector/overview" label="Pulsante: tutti i tipi di campo"}
:::

## Markup

Il markup ha bisogno solo del tag e dei suoi attributi. Uno script fornisce dati nella lingua dell’utente attraverso le proprietà.

## Varianti

### Email: schede e campi della prima scheda

:::example {id="smart-components/mail-inspector/letter" label="Email: schede e campi della prima scheda"}
:::

### Elemento dell’elenco: percorso e livello superiore

:::example {id="smart-components/mail-inspector/item" label="Elemento dell’elenco: percorso e livello superiore"}
:::

## Comportamento

### Dati

```js
panel.setAttribute('heading', 'Pulsante');
panel.setAttribute('heading-icon', 'smart_button');
panel.setAttribute('form-key', 'b7');        // modulo associato a questo: id del blocco
panel.headActions = ['duplicate', 'delete']; // oppure ['replace'] per intestazione e piè di pagina
panel.levels = [{text: 'Pulsante'}, {text: 'Avanzate'}];
panel.notice = {text: 'Il motivo della ricezione e il link di disiscrizione si configurano nelle impostazioni dell’email.', action: 'Apri le impostazioni dell’email'};
panel.sections = [
  {key: 'button:content', title: 'Contenuto', fields: [
    {kind: 'text', path: '/text', label: 'Testo', value: 'Scopri di più', required: true},
    {kind: 'link', path: '/url', label: 'Link', value: 'htt', placeholder: 'https://', error: 'È necessario un indirizzo https://'},
  ]},
  {key: 'button:look', title: 'Aspetto', fields: [
    {kind: 'select', path: '/tone', label: 'Tonalità', value: '', options: [{value: '', text: '— no —'}, {value: 'accent', text: 'Colore di accento'}]},
  ]},
];
```

Il  `path`  di un campo lo identifica negli eventi. Il componente tratta il percorso come opaco. Passare una nuova matrice per la maschera in modo che il componente riconosca la risposta dell’host.

### Campi

Campi condivisi:  `kind`,  `path`,  `label`,  `value`,  `error`,  `hint`,  `placeholder`,  `required`,  `disabled`.

| `kind` | Descrizione | Proprietà aggiuntive |
|:---|:---|:---|
| `text` | `sf-input` | `inputmode`, `inheritedValue`, `ariaLabel` |
| `multiline` | `sf-input-textarea`, cresce da due a dodici linee | `inheritedValue`, `ariaLabel` |
| `link` | `sf-input`  per un URL | Come  `text` |
| `number` | `sf-input`  con tastiera numerica | Come  `text`. Usa  `inputmode: 'decimal'`  per un prezzo. |
| `select` | `sf-dropdown` | `options: [{value, text}]`.  `value: ''`  non seleziona nessuno. |
| `switch` | `sf-switch` | Booleano  `value` |
| `group` | Campi sotto un’etichetta, ad esempio un prezzo | `rows: [[campo, campo], [campo]]`. Una riga a due campi mostra i campi fianco a fianco. |
| `image` | `sf-input-image` | `value: {value, label, mime, size, href}`  o  `null`,  `accept`,  `emptyText`,  `ariaLabel`,  `choices: [{value, text}]`,  `chooseLabel`,  `choosePlaceholder` |
| `items` | Un elenco costruito con  `sf-sortable` | `items: [{label, problem, fields}]`, `open`, `min`, `max` |

`hint`  viene visualizzato come testo sotto il campo, quindi un lettore di schermo può anche annunciare un valore del marchio ereditato. Utilizzare  `inheritedValue`  per il valore del marchio di un campo vuoto.

### Testo digitato

L’elemento non valida il valore. `change` contiene il testo digitato. Se l’applicazione lo rifiuta, restituisce `error` nel campo, che conserva il testo finché `error` non viene rimosso. Durante il rendering il valore del campo che ha il focus non viene riscritto, così focus e cursore restano al loro posto. Quando l’utente lascia il campo senza errori, compare il valore fornito dall’applicazione. Il testo digitato non va cercato in `value`. Se la bozza deve sopravvivere al modulo, ad esempio passando a un altro blocco e tornando indietro, l’applicazione la fornisce come `value` insieme a `error`.

`form-key`  identifica la forma. Modificandola, la forma viene ricostruita e cancella la bozza precedente, quindi il campo  `/title`  di un blocco non può raccogliere il testo di un altro blocco.

### Sezioni

Una singola sezione visualizza i campi senza titolo. Per più sezioni, il componente gestisce l’espansione come stato di presentazione, emette  `toggle`  e mantiene i tasti chiusi in  `closedSections`. Stato segue la chiave della sezione:  `button:look`, ad esempio, ricorda lo stesso stato di collasso per ogni pulsante. Un host che persiste questa preferenza può passare indietro l’elenco.

### Schede e pannelli dell’applicazione

Passare  `tabs: [{id, label, slot}]`  e utilizzare  `tab`  per identificare la scheda attiva. Il componente aggiorna  `tab`  ed emette un evento quando l’utente ne seleziona uno. L’host può selezionare un’altra scheda. Una scheda senza  `slot`  mostra il modulo ( `sections` ). Una scheda con un  `slot`  mostra un pannello di editor fornito dall’host, come Brand, Immagini o Versioni.

```html
<sf-mail-inspector id="panel">
  <div slot="brand" class="brand-panel">…</div>
</sf-mail-inspector>
```

Sostituire un pannello con  `panel.setSlot('brand', node)`.

### Percorso e tasto Esc

`levels`  elenca la gerarchia dall’alto verso il basso, terminando nella posizione corrente. Due o più livelli formano un percorso di breadcrumb. Un singolo livello utilizza solo l’intestazione. Nella maschera, Escape richiede il genitore dell’ultimo livello. Con un livello,  `index`  è  `-1`, ovvero il genitore della gerarchia visualizzata, ad esempio da un blocco alle impostazioni e-mail. Senza livelli, Escape viene ignorato. Un menu, una finestra di dialogo o un’operazione di trascinamento.

### Immagine

Il campo immagine non esegue alcun upload. Su  `attach`, l’host memorizza il file e restituisce il file salvato  `value`. Se rifiutato, restituire il precedente  `value`  e  `error`  per ripristinare la vecchia immagine. Cercando di rimuovere un’immagine richiesta, ripristina con una spiegazione e non emette alcun evento. Il componente spiega anche i formati di immagine non supportati. Selezionando da  `choices`  emette  `change`  con il valore selezionato.

### Eventi

| Evento | Quando | `detail` |
|:---|:---|:---|
| `change` | Un campo cambiato.  `typed`  indica l’ingresso della tastiera. Il componente emette il suo evento con nome nativo sull’elemento host. Gli eventi  `input`  e  `change`  dei singoli campi rimangono all’interno. | `{path, value, typed}` |
| `sf-mail-inspector-attach` | Un file è stato selezionato o eliminato nel campo immagine. | `{path, files}` |
| `sf-mail-inspector-detach` | La rimozione è stata selezionata per un’immagine opzionale. | `{path}` |
| `sf-mail-inspector-toggle` | Una sezione aperta o chiusa. | `{key, open}` |
| `sf-mail-inspector-level` | È stato selezionato un breadcrumb o è stata premuta la fuga. | `{index}` |
| `sf-mail-inspector-tab` | È stata selezionata una scheda. | `{id}` |
| `sf-mail-inspector-notice-action` | Il pulsante di azione di avviso è stato premuto. | `{}` |
| `sf-mail-inspector-duplicate` | Duplicato accanto alla voce è stato premuto. | `{}` |
| `sf-mail-inspector-delete` | Eliminare accanto alla voce è stato premuto. | `{}` |
| `sf-mail-inspector-replace` | Variante di cambiamento accanto alla voce è stato premuto. | `{}` |
| `sf-mail-inspector-item-toggle` | Un elemento è stato espanso o è crollato. L’host passa il valore aggiornato  `open`  indietro. | `{path, index, open}` |
| `sf-mail-inspector-item-add` | Aggiungi elemento è stato selezionato. | `{path}` |
| `sf-mail-inspector-item-move` | Trascina una riga, usa Alt + Arrow o scegli un’azione di spostamento da  —. | `{path, from, to}` |
| `sf-mail-inspector-item-duplicate` | Selezionare Duplica da  —. | `{path, index}` |
| `sf-mail-inspector-item-delete` | Selezionare Elimina da  —. | `{path, index}` |

### Azioni

| Azione | Funzione | Risposta |
|:---|:---|:---|
| `duplicate`, `delete`, `replace` | Come il bottone accanto alla testata. | `applied`; `refused unknown` |
| `level-up` | Come la fuga. | `applied`; `refused top` |
| `go-to-level {index}` | Come se si facesse clic su un pangrattato. | `applied`; `refused unknown` |
| `open-tab {id}` | Richiedi una scheda. | `applied`; `refused unknown` |
| `toggle-section {key}` | Come fare clic su un titolo di sezione. | `applied`; `refused unknown` |
| `item-toggle {path, index}` | Espandere o far crollare un oggetto. | `applied`; `refused unknown` |
| `item-add {path}` | Come aggiungere un elemento. | `applied`; `refused unknown`, `full` |
| `item-move {path, index, to}` oppure `{path, index, by}` | Chiedi una mossa. | `applied`; `refused unknown`, `unchanged` |
| `item-duplicate {path, index}` | Richiedi una copia. | `applied`; `refused unknown`, `full` |
| `item-delete {path, index}` | Richiedi la cancellazione. | `applied`; `refused unknown`, `least` |
| `focus-item {path, index}` | Focalizza l’elemento dopo il rendering. | `applied`; `refused unknown` |

## Accessibilità

Sul controllo di espansione, Invio e Spazio aprono l’elemento. Alt+freccia lo sposta e la barra di stato annuncia la posizione. Maiusc+F10 apre il menu ⋯. Dopo un’azione sull’elenco, il focus torna sull’elemento modificato quando l’applicazione restituisce l’elenco aggiornato. Il menu ⋯ ha il nome «Azioni sull’elemento: &lt;titolo&gt;», così il lettore di schermo distingue gli elementi.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `heading` | stringa | vuoto | — | Ispettore che nomina l’oggetto da modificare, nella lingua dell’utente. |
| `heading-icon` | stringa | vuoto | — | Icona prima della testata. |
| `form-key` | stringa | vuoto | — | Il proprietario del modulo, ad esempio un ID di blocco. Cambiandolo rerenders il modulo e scarta il testo immesso per il precedente. |
| `tab` | stringa | vuoto | — | Id. scheda attiva. Defaults alla prima scheda. |
| `levels` | elenco di oggetti | `[]` | — | Percorso di breadcrumb dall’alto verso il basso: [ — text — ]. L’ultimo livello è la posizione corrente. Viene mostrato un percorso per due o più livelli. Con un livello, Escape richiede ancora il suo genitore. |
| `head-actions` | elenco | `[]` | — | Azioni ordinate accanto all’intestazione: qualsiasi duplicato, eliminazione e sostituzione. |
| `notice` | oggetto | `{}` | — | Nota sotto l’intestazione: — testo, azione —. L’azione di fornitura aggiunge un pulsante con quell’etichetta che emette l’azione di avviso. |
| `tabs` | elenco di oggetti | `[]` | — | Tabelle: — id, etichetta, slot —. Una scheda con slot mostra il pannello host in quella slot. Senza uno slot, mostra la forma (sezioni). Se vuoto, mostra la maschera senza schede. |
| `sections` | elenco di oggetti | `[]` | — | Sezioni modulo: — chiave, titolo, campi —. Una singola sezione mostra i suoi campi senza un controllo di divulgazione. Un campo ha — genere, percorso, etichetta, valore, errore, suggerimento, segnaposto, richiesto, disabilitato,.... —. Vedere x-registrazione.contratti.campo per ogni tipo. |
| `closed-sections` | elenco | `[]` | — | Chiavi delle sezioni chiuse dall’utente. Il componente aggiorna l’elenco. L’applicazione può persistere e passarlo di nuovo. Le sezioni che condividono una chiave tra i moduli condividono la preferenza. |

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
| `duplicate()` | oggetto | Restituisce rifiutato sconosciuto se le azioni head lo escludono. |
| `delete()` | oggetto | Restituisce rifiutato sconosciuto se le azioni head lo escludono. |
| `replace()` | oggetto | Restituisce rifiutata sconosciuta se le azioni head lo escludono. |
| `levelUp()` | oggetto | Restituisce il valore massimo rifiutato quando non ci sono livelli. |
| `goToLevel(args: object)` | oggetto | Come scegliere un pangrattato. Può tornare rifiutato sconosciuto. |
| `openTab(args: object)` | oggetto | Emetti scheda come da un clic scheda. L’applicazione passa la scheda selezionata indietro. Può restituire rifiutato sconosciuto. |
| `toggleSection(args: object)` | oggetto | Aprire o chiudere una sezione come dalla sua voce. Può restituire rifiutato sconosciuto. |
| `itemToggle(args: object)` | oggetto | Espandere o far crollare un oggetto. Può restituire rifiutato sconosciuto. |
| `itemAdd(args: object)` | oggetto | Come aggiungere elemento. Può restituire rifiutato sconosciuto o pieno. |
| `itemMove(args: object)` | oggetto | Richiedere un passaggio a una posizione o con una serie di passaggi. Può restituire rifiutato sconosciuto o invariato. |
| `itemDuplicate(args: object)` | oggetto | Come Duplicato da  —. Può restituire rifiutato sconosciuto o pieno. |
| `itemDelete(args: object)` | oggetto | Come Elimina da  —. Può restituire rifiutato sconosciuto o meno. |
| `focusItem(args: object)` | oggetto | Focalizza il controllo di divulgazione dell’elemento dopo il rendering. Resi rifiutati sconosciuti senza percorso. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [dizionario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Il modello dei componenti](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `change` | `{ path: string, value: string, typed: boolean }` | Il campo ora ha questo valore: — path, value, typed —. |
| `sf-mail-inspector-attach` | `{ path: string, files: array }` | Richiesta di memorizzare i file per il campo: — path, files —. |
| `sf-mail-inspector-detach` | `{ path: string }` | Richiesta di rimuovere l’immagine dal campo: — path —. |
| `sf-mail-inspector-toggle` | `{ key: any, open: boolean }` | Sezione aperta o chiusa: — chiave, aperto —. |
| `sf-mail-inspector-level` | `{ index: number }` | Richiesta di navigare a livello di pangrattato: — index —. |
| `sf-mail-inspector-tab` | `{ id: any }` | Scheda selezionata: — id —. |
| `sf-mail-inspector-notice-action` | oggetto vuoto | Il pulsante di avviso è stato premuto. |
| `sf-mail-inspector-duplicate` | oggetto vuoto | Richiedi una copia dell’oggetto in fase di modifica. |
| `sf-mail-inspector-delete` | oggetto vuoto | Richiedere la cancellazione dell’oggetto in fase di modifica. |
| `sf-mail-inspector-replace` | oggetto vuoto | Richiedere una variante diversa per l’oggetto in fase di modifica. |
| `sf-mail-inspector-item-toggle` | `{ path: string, index: number, open: boolean }` | Espandere o collassare questo elemento: — path, index, open —. |
| `sf-mail-inspector-item-add` | `{ path: string }` | Aggiungi un elemento a questo elenco: — path —. |
| `sf-mail-inspector-item-move` | `{ path: string, from: number, to: number }` | Spostare un elemento all’interno dell’elenco: — path, from, to —. |
| `sf-mail-inspector-item-duplicate` | `{ path: string, index: number }` | Richiedi una copia dell’articolo: — path, index —. |
| `sf-mail-inspector-item-delete` | `{ path: string, index: number }` | Richiesta di eliminazione dell’elemento: — path, index —. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-mail-inspector>`, contratto `smart.mail-inspector`, versione `1.1.5` |
| Distribuzione | `mail`  pacchetto ( `SF_BOOT_CONFIG.packages.mail` ) |
| [Stato di preparazione](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Accessibilità | Utilizza il ruolo  `form`. Il componente fornisce il proprio nome. Controlli della tastiera:  `Tab`,  `Esc`,  `Enter`,  `Spazio`,  `Alt+ArrowUp`,  `Alt+ArrowDown`,  `Shift+F10`. |
| Origine | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-inspector` |
| Regola delle classi | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-inspector/rule.js#name=cl-mail-inspector` |
