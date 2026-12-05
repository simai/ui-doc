---
title: "Conferma"
description: "Pone una domanda nel punto in cui serve. Descrive l’effetto dell’azione, offre due risposte e gestisce attesa, esito e scadenza."
---

# Conferma

:badge[sf-confirm]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

Il componente chiede conferma nel punto in cui l’utente sta lavorando, ad esempio nella riga di un file da eliminare, per rimuovere un partecipante o ripristinare la vista di una sezione. Mostra le conseguenze, le due risposte, l’attesa e l’esito. Il clic comunica la risposta. È la pagina a eseguire l’azione.

## Esempio

Premi il cestino nella riga del file. La domanda compare al posto della riga. Con «Elimina», il componente attende che la pagina elimini il file, mostra l’esito e rimuove la riga. «Annulla» ripristina la riga. «Ripristina i file» riavvia l’esempio. Il registro sottostante mostra le risposte.

:::example {id="smart-components/confirm/overview" label="Cancellazione" preview=sandbox log_console=true log_open=false}
:::

Ecco come inserire la domanda in una riga:

```html
<sf-confirm question="Rimuovi file «Preventivo.xlsx»? Tutti i partecipanti perderanno l’accesso al file."
            confirm-id="f-18" accept-text="Elimina" status="danger"></sf-confirm>
```

`question` contiene la domanda in forma di frase completa. `confirm-id` identifica la domanda per la pagina e viene restituito in ogni evento.

## Quando usarlo

- **Domanda su una riga o un oggetto vicino.** Inserisci la conferma nel flusso senza aprire una finestra sopra la pagina.
- **Azione irreversibile.** Ad esempio eliminare un file per tutti i partecipanti, inviare un messaggio o revocare un accesso.
- **Risposta che descrive l’azione.** Usa «Elimina» o «Rimuovi» per chiarire cosa succederà.

## Quando scegliere un altro componente

- **Azione reversibile.** Eseguila subito e offri «Annulla» in una [notifica](/it/smart/feedback/toast/). Una conferma superflua rallenta il lavoro e abitua a rispondere senza leggere la domanda.
- **Occorre fermare l’intera pagina.** Usa una [finestra modale](/it/smart/overlays/modal/).
- **Occorre confrontare i valori prima e dopo la modifica.** Usa [Conferma di una modifica](/it/smart/actions/confirm-change/).

## Operazioni frequenti

### Eliminazione con risposta del server

La scelta di una risposta mette la domanda in attesa. La pagina imposta l’esito. Se l’azione fallisce, riapre la domanda e spiega il motivo. Prova «Elimina» in entrambe le domande.

:::example {id="smart-components/confirm/server" label="Rifiuto" preview=sandbox log_console=true log_open=false}
:::

```js
confirm.addEventListener('sf-confirm-answer', (event) => {
  if (!event.detail.accepted) {
    confirm.state = 'declined';
    return;
  }
  removeFile(event.detail.id)
    .then(() => { confirm.state = 'accepted'; })
    .catch(() => {
      confirm.state = 'open';
      status.textContent = 'Eliminazione non riuscita. Riprova.';
    });
});
```

Annullare l’evento `sf-confirm-answer` lascia aperta la domanda.

## Aspetto

### Aspetto

`appearance` • valore predefinito `inline` • [riferimento](#attributi)

La domanda può comparire in una riga, in una scheda con bordo o in una finestra di conferma.

| Valore | Quando usarlo |
| :--- | :--- |
| `inline` | Domanda nella riga di una tabella o di un elenco. Si apre all’interno della riga, sopra il separatore, su uno sfondo tenue senza bordo proprio. |
| `card` | Domanda in un blocco autonomo. Lo slot `description` accoglie la spiegazione. |
| `window` | Contenuto di una finestra di conferma `sf-modal size="question"`: conseguenze, frase decisiva, opzioni e risposte. |

Nella riga la domanda usa lo sfondo tenue `surface-container` del contesto, gli angoli `--sf-radius-2` e la spaziatura interna `--sf-space-1/2` sopra e sotto e `--sf-space-1` ai lati (sul telefono `--sf-space-1/2` su tutti i lati). Rimane un solo separatore, sotto la domanda. Il colore dello sfondo resta uguale anche per le azioni pericolose, riconoscibili dalla domanda e dal pulsante rosso. Il rifiuto chiude la domanda e riporta il focus sul pulsante di apertura nella riga. Modifica spaziatura, angoli e riempimento con `--sf-confirm-inset`, `--sf-confirm-radius` e `--sf-confirm-background-color`.

:::example {id="smart-components/confirm/card" label="Scheda con spiegazione" preview=inline}
:::

### Finestra di conferma

Per confermare un’azione pericolosa, usa una [finestra modale](/it/smart/overlays/modal/) `size="question"` con `sf-confirm appearance="window"` al suo interno. La domanda diventa il titolo della finestra. All’interno di `sf-confirm` serve soltanto a dare un nome al gruppo. Le conseguenze (slot `description`) e la frase decisiva (`consequence`) compaiono su uno sfondo tenue. Lo slot `options` accoglie le opzioni da scegliere insieme alla risposta. I pulsanti sono all’inizio della riga: prima il pulsante rosso pieno, poi «Annulla» con enfasi ridotta. All’apertura il focus è su «Annulla». «Annulla», `Escape`, la croce e un clic sullo sfondo rispondono «no» e chiudono la finestra.

Con `require`, sotto il riquadro compaiono «Per confermare, digita …», il nome da inserire e un campo. Il pulsante rosso rimane pieno e attivabile. Se lo premi prima di digitare il nome, il focus passa al campo e un messaggio indica cosa inserire.

```html
<sf-modal modal-id="site" heading="Elimina il sito shop-example?" size="question">
  <sf-confirm slot="content" appearance="window" status="danger"
      question="Elimina il sito shop-example?" accept-text="Elimina il sito"
      consequence="Il sito non potrà essere recuperato." require="shop-example">
    <p slot="description">Insieme al sito verranno eliminati 1 240 pagine, 3 200 file e gli ordini.</p>
  </sf-confirm>
</sf-modal>
```

:::example {id="smart-components/confirm/window" label="Nella finestra di conferma" preview=sandbox log_console=true log_open=false}
:::

### Azione pericolosa

`status` • [riferimento](#attributi)

La conferma è sempre il pulsante principale pieno. «Annulla» ha un’enfasi minore e non ha riempimento, nelle domande normali e pericolose e nelle finestre. `status="danger"` contrassegna un’azione che elimina dati o è irreversibile: il pulsante di conferma diventa rosso. Per le altre azioni usa il colore principale.

:::example {id="smart-components/confirm/destructive" label="Azione normale e azione pericolosa" preview=inline}
:::

`accept-text` e `decline-text` personalizzano le etichette delle risposte. Se mancano, la scheda usa «Conferma» e «Annulla» nella lingua della pagina.

## Stati

### Attesa ed esito

`state` • valore predefinito `open` • [riferimento](#attributi)

Lo stato indica se l’utente può rispondere, se l’applicazione sta eseguendo l’azione oppure se è già disponibile l’esito.

:::example {id="smart-components/confirm/states" label="Stati" preview=sandbox}
:::

| Valore | Cosa compare |
| :--- | :--- |
| `open` | Domanda e risposte |
| `pending` | Risposta in elaborazione. Sul pulsante premuto compare un indicatore e l’altro pulsante è disabilitato. |
| `accepted`, `declined`, `expired` | Solo l’esito |

### Disabilitato

`disabled` • [riferimento](#attributi)

Le risposte restano visibili ma disabilitate, ad esempio durante un invio avviato altrove.

:::example {id="smart-components/confirm/disabled" label="Risposte disponibili e disabilitate" preview=inline}
:::

### Scadenza

`expires-at` • [riferimento](#attributi)

Dopo il termine la domanda ancora aperta risulta scaduta. Nell’esempio hai dieci secondi per rispondere. «Ricomincia» riapre la domanda con una nuova scadenza.

:::example {id="smart-components/confirm/expiry" label="Termine per rispondere" preview=sandbox log_console=true log_open=false}
:::

Indica la scadenza in formato ISO 8601. Al suo raggiungimento la domanda emette `sf-confirm-expired` una sola volta.

## Accessibilità

La domanda assegna il nome accessibile al gruppo. La riga di stato è una regione live già presente nella pagina prima del primo annuncio. Gli aggiornamenti non interrompono la lettura.

Quando il clic nasconde le risposte, il focus passa alla riga di stato. Se la pagina riapre la domanda, il focus torna sul primo pulsante.

Tab raggiunge le risposte. Invio e Spazio attivano il pulsante. Escape all’interno della domanda aperta equivale ad «Annulla».

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `question` | stringa | vuoto | — | Domanda di una frase che descrive l’azione, ad esempio «Eliminare il file “Rapporto.pdf”?». Se manca, il lettore di schermo annuncia «Conferma». |
| `state` | stringa | `open` | `open`, `pending`, `waiting`, `accepted`, `declined`, `expired` | Con `open` si può rispondere. L’attivazione di un pulsante imposta `pending` durante l’invio. `waiting` indica che la risposta è stata inviata e attende la conferma di un’altra persona. I pulsanti di risposta vengono nascosti e sotto l’icona dell’orologio compare `waiting-text`. L’applicazione imposta `waiting` e decide quando passare a `accepted`, `declined` o `expired`. Questi ultimi tre stati mostrano solo l’esito. Se l’utente rifiuta qui, il componente si nasconde (`hidden`). Il focus, con un indicatore visibile, torna al controllo che ha aperto la domanda, a un elemento vicino che può ricevere il focus o all’elemento successivo della pagina. Uno stato `declined` impostato dall’applicazione senza una risposta locale resta visibile. |
| `expires-at` | stringa | vuoto | — | Scadenza in formato ISO 8601, ad esempio `2026-12-01T18:00`. Dopo questo istante la domanda risulta scaduta ed emette `sf-confirm-expired` una sola volta. |
| `confirm-id` | stringa | vuoto | — | Identificatore della domanda nell’applicazione, ad esempio l’ID di una riga o di un record. Viene restituito in ogni evento. |
| `disabled` | sì/no | no | — | Il pulsante di conferma rimane visibile ma inattivo, ad esempio durante un altro invio. È comunque possibile rifiutare, premere Escape o chiudere la finestra. |
| `status` | stringa | vuoto | vuoto, `danger` | Effetto della conferma (C13). danger indica un’eliminazione o un’altra azione irreversibile. La conferma è allora un pulsante rosso pieno e il rifiuto ha minore enfasi (C25). |
| `appearance` | stringa | `inline` | `inline`, `card`, `window` | `inline` mostra domanda e risposte nella riga, sopra il separatore, su uno sfondo tenue (superficie del contesto `surface-container`, `--sf-radius-2`, spaziatura interna `--sf-space-1/2` per `--sf-space-1`, sul telefono `--sf-space-1/2` su tutti i lati) e senza bordo proprio. `card` usa una scheda con bordo e spaziatura interna. `window` fornisce il contenuto di una finestra di conferma (`sf-modal size="question"`). Se la finestra ha un’intestazione, il titolo pone la domanda senza ripeterla nel corpo. Su una pagina autonoma la domanda compare per prima, in grassetto nella dimensione del titolo della finestra (titolo 4), con `--sf-space-1` di spazio sopra il riquadro. Seguono le conseguenze su uno sfondo tenue, la frase decisiva (`consequence`) in una riga propria, le opzioni della pagina, il nome da digitare (`require`) e le risposte all’inizio della riga. Il pulsante pieno per l’azione pericolosa viene per primo. |
| `consequence` | stringa | vuoto | — | Nella finestra, la frase decisiva («Il sito non potrà essere recuperato» o «Il menu resta nel cestino per 30 giorni») appare su una propria riga con peso medio in fondo alle conseguenze. La frase e il pulsante pieno segnalano il pericolo. Il colore dello sfondo rimane uguale. |
| `require` | stringa | vuoto | — | Nella finestra, nome che l’utente deve digitare per confermare. Compaiono «Per confermare, digita [nome]», il nome formattato come codice e il campo. Un clic copia l’intero nome ed è consentito incollarlo. Il pulsante di conferma rimane pieno e attivabile. Un clic prematuro o `Enter` nel campo sposta il focus nel campo e mostra il testo da inserire. |
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Livello dimensionale dei due pulsanti. Il valore 1 corrisponde al livello del campo e del pulsante, salvo diversa indicazione della pagina. In un’area compatta (data-sf-density="compact") i pulsanti scendono automaticamente di un livello. |
| `accept-text` | stringa | — | — | Etichetta del pulsante di conferma. Se vuota, usa «Conferma» nella lingua della pagina. |
| `decline-text` | stringa | — | — | Etichetta del pulsante di rifiuto. Se vuota, usa «Annulla» nella lingua della pagina. |
| `waiting-text` | stringa | — | — | Testo di stato mentre la domanda è in attesa di conferma da parte di un’altra persona (stato `waiting`). Se vuoto, mostra «In attesa di conferma» nella lingua della pagina. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `template` | stringa | `default` | — | Nome del template di rendering. `default` è quello integrato. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento generato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento generato, ad esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento con lo stesso nome in camelCase. Ad esempio `icon-start` diventa `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Valore restituito | Effetto |
| :--- | :--- | :--- |
| `open()` | oggetto | Riapre la domanda e riattiva le risposte. Se la domanda proviene da una composizione, questa riceve `{accepted, reason, value}` appena l’utente risponde o scade il termine. |
| `answer(args: object)` | oggetto | Invia una risposta dal codice. `answer({accepted: true})` conferma e `answer({accepted: false})` rifiuta. Non ha effetto se la domanda manca, è chiusa o disabilitata, oppure se la risposta è stata annullata. |
| `confirm()` | oggetto | Risponde «sì» come il pulsante di conferma. Nel markup usa `data-sf-action="<id>.confirm"`. |
| `cancel()` | oggetto | Risponde «no» come il pulsante di rifiuto. Nel markup usa `data-sf-action="<id>.cancel"`. Escape nella domanda aperta genera lo stesso rifiuto. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `sf-confirm-answer` | `{ id: any, accepted: boolean }` | L’utente ha risposto. Annulla l’evento per lasciare aperta la domanda. |
| `sf-confirm-expired` | `{ id: any }` | La scadenza `expires-at` è stata raggiunta. L’evento viene emesso una volta per ciascuna scadenza. |

### Luoghi

Per inserire contenuto in uno slot usa un elemento con l’attributo `slot`: `<p slot="description">…</p>`.

| Posizione | Contenuto |
| :--- | :--- |
| `description` | Spiegazione sotto la domanda, utile per chiarire cosa verrà conservato o eliminato. |
| `options` | Nella finestra, opzione da scegliere insieme alla risposta, ad esempio «Elimina subito senza passare dal cestino». Compare `--sf-space-2` sotto le conseguenze. |

### Variabili

Variabili pubbliche con nomi stabili. Imposta il valore sull’elemento o su un suo antenato.

| Variabile | Cosa imposta |
| :--- | :--- |
| `--sf-confirm-gap` | Distanza fra domanda, spiegazione e risposte. |
| `--sf-confirm-inset` | Spaziatura interna della scheda (`appearance="card"`). |
| `--sf-confirm-radius` | Raggio degli angoli della scheda. |
| `--sf-confirm-background-color` | Riempimento della scheda. |
| `--sf-confirm-border-color` | Colore del bordo della scheda. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-confirm>`, contratto `smart.confirm` versione `1.6.0` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. Può cambiare nelle prossime versioni e richiede un’applicazione collegata tramite una porta. |
| Prima del caricamento del codice | Non è previsto un segnaposto. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il lettore di schermo lo annuncia come gruppo. Il componente assegna il nome accessibile. Tasti supportati: `Tab`, `Enter`, `Spazio`, `Esc`. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/confirm` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-confirm` |

## Vedi anche

- [Conferma di una modifica](/it/smart/actions/confirm-change/): mostrare ogni valore prima e dopo la modifica.
- [Finestra modale](/it/smart/overlays/modal/): sospendere l’interazione con il resto della pagina.
- Ricette: [«Selezione delle righe e azioni di gruppo»](/it/recipes/remove/bulk-actions/), [«Eliminazione»](/it/recipes/remove/delete/)
