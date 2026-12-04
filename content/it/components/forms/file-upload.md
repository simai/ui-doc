---
title: "Caricamento di file"
description: "Permette di selezionare o trascinare file e mostra l’avanzamento del caricamento."
profile: reference
---

# Caricamento di file

:badge[sf-file-upload]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

Gli utenti possono selezionare uno o più file nella finestra di sistema o trascinarli nell’area di caricamento. Il componente elenca i file e mostra l’avanzamento di ciascuno. L’applicazione si occupa del trasferimento con una propria richiesta.

## Esempio

:::example {id="components/file-upload/overview" label="Zona di caricamento immagini" preview=sandbox log="sf-file-upload:select sf-file-upload:file-add sf-file-upload:remove sf-file-upload:retry sf-file-upload:file-error sf-file-upload:file-complete sf-file-upload:complete" log_console=true log_open=false}
:::

## Markup

L’area `sf-file-upload` contiene l’icona `sf-featured-icon` e `sf-file-upload-bottom`, al cui interno `sf-file-upload-block` racchiude `sf-file-upload-block-text` con il collegamento `sf-file-upload-link` e il suggerimento `sf-file-upload-text`. Inserisci subito dopo l’area un elenco `sf-file-upload-files` vuoto, come nell’esempio.

- Applica la classe della dimensione all’area `<div class="sf-file-upload">`. Lo script individua le aree tramite `.sf-file-upload`, imposta `role="button"` e `tabindex="0"` e aggiunge un `<input type="file">` nascosto. Facendo clic sull’area si apre la finestra di selezione del sistema.
- Gli attributi `accept` e `multiple` sull’area (o `data-accept` e `data-multiple`) vengono passati alla finestra di sistema. Lo script verifica `accept` sia per la selezione nella finestra sia per il trascinamento e rifiuta i file di tipo diverso.
- Gli attributi `data-max-size` e `data-min-size` stabiliscono i limiti in byte per un singolo file, `data-max-files` il numero totale di file (inclusi quelli impostati con `multiple`) e `data-max-total-size` la dimensione complessiva dell’elenco. Se un file non è valido, lo script lo esclude, mostra il motivo nel messaggio `sf-file-upload-message` (`role="status"`) sotto l’area e genera `sf-file-upload:reject`. Convalida i file anche sul server.
- Il testo dell’area ne diventa il nome accessibile. Se ometti il testo, imposta `aria-label`.
- Lo script popola `sf-file-upload-files` con elementi `sf-upload-progress` che mostrano icona del tipo di file, nome, dimensione o stato e pulsanti. Fornisci gli elementi con `SF.FileUpload.setItems` (vedi «JavaScript»). L’elenco va subito dopo l’area o al suo interno. Per collocarlo altrove, specifica il selettore in `data-target`.

## Varianti

### Dimensione

`sf-file-upload--size-1/2`, `sf-file-upload--size-1`, `sf-file-upload--size-2` • [riferimento](#classi)

Sono disponibili tre dimensioni, `sf-file-upload--size-1/2`, `sf-file-upload--size-1` e `sf-file-upload--size-2`. Le righe dell’elenco ereditano la dimensione dell’area tramite `sf-upload-progress--size-*`. Scegli lo stesso livello degli altri campi del modulo.

:::example {id="components/file-upload/sizes" label="Dimensioni della zona e dell'elemento della lista"}
:::

### Composizione della zona

L’area completa comprende un’icona, un collegamento con l’indicazione «oppure trascinali qui» e un suggerimento sui file ammessi. Usala quando il caricamento è l’azione principale del modulo. In poco spazio basta il collegamento `sf-file-upload-link`. L’area accetta comunque il trascinamento.

:::example {id="components/file-upload/composition" label="Zona completa e compatta"}
:::

### Uno o più file

Senza `multiple`, la finestra consente una sola selezione. Se vengono trascinati più file, l’area prende il primo e segnala gli altri sotto il controllo. Con `multiple`, ogni selezione aggiunge i nuovi file all’elenco ignorando i duplicati. Annullando la finestra, l’elenco resta invariato.

:::example {id="components/file-upload/selection" label="Selezione singola e multipla"}
:::

## Stati

L’applicazione imposta lo stato di ogni elemento tramite `state` (vedi «JavaScript»). Lo stato dell’area dipende dall’attributo nativo `disabled` o dalla classe corrispondente. Il componente gestisce il passaggio del puntatore.

### Stato selezionato

`sf-upload-progress--ready` • [riferimento](#classi)

Per un file appena selezionato, la riga mostra nome, dimensione e pulsante di rimozione. La barra di avanzamento compare quando l’applicazione avvia il trasferimento e imposta `process`.

:::example {id="components/file-upload/state-ready" label="File selezionato"}
:::

### Caricamento in corso

`sf-upload-progress--process` • [riferimento](#classi)

`sf-upload-progress--process` indica un caricamento in corso. Sotto il nome compare la barra di avanzamento. A destra resta il pulsante di rimozione.

:::example {id="components/file-upload/state-process" label="File in trasmissione"}
:::

### Trasferito

`sf-upload-progress--done` • [riferimento](#classi)

`sf-upload-progress--done` indica un caricamento completato. Sotto il nome compare una dicitura come «84 kB · caricato», accanto al segno di conferma e al pulsante di rimozione. La barra scompare. Il 100% da solo non conferma l’esito. L’applicazione imposta `done` dopo la risposta del server.

:::example {id="components/file-upload/state-done" label="File inviato"}
:::

### Errore

`sf-upload-progress--error` • [riferimento](#classi)

`sf-upload-progress--error` indica un trasferimento non riuscito. L’icona del tipo di file lascia posto a un simbolo di errore. Sotto il nome compare il motivo, accanto ai pulsanti di rimozione e di nuovo tentativo `sf-upload-progress-repeat`. Imposta la causa con `errorMessage` e il testo del pulsante con `retryText` («Riprova» per impostazione predefinita).

:::example {id="components/file-upload/state-error" label="Errore durante la trasmissione"}
:::

### Stato disabilitato

L’attributo `disabled` o la classe `disabled` attenuano l’area e impediscono la selezione e il trascinamento. Lo script esclude l’area dalla sequenza di focus e disabilita i pulsanti dell’elenco. L’applicazione conserva i file già selezionati.

:::example {id="components/file-upload/state-disabled" label="Area disabilitata"}
:::

### Focus

Quando si raggiunge l’area con Tab, `:focus-visible` disegna il contorno di focus. Nell’esempio la classe `focus-visible` sull’area mostra lo stesso effetto.

:::example {id="components/file-upload/state-focus" label="Zona con focus"}
:::

## Accessibilità

- L’area si comporta come un pulsante. Invio e Spazio aprono la finestra di sistema. Il testo visibile indica l’azione. Se manca, imposta `aria-label`.
- Il trascinamento offre una modalità aggiuntiva. Tutte le operazioni sono disponibili anche dalla finestra di selezione.
- Se l’autore non specifica i nomi accessibili, il componente usa «Rimuovi» seguito dal nome del file per il pulsante e include il nome del file anche per la barra di avanzamento. Il lettore di schermo può così distinguere i diversi file.
- Indica nel suggerimento i tipi di file e le dimensioni ammesse. Comunica il risultato della convalida con un testo nella riga del file.
- Puoi annunciare la selezione o l’errore anche in un’area con `aria-live="polite"`, come negli esempi.

## JavaScript

L’area emette eventi per la selezione e le azioni dell’utente. Tutti si propagano agli elementi antenati.

| Evento | Quando | `detail` |
| :--- | :--- | :--- |
| `sf-file-upload:select` | File scelti o abbandonati | `files` contiene gli elementi dell’elenco, `source` (`input` o `drop`), `multiple` |
| `sf-file-upload:file-add` | per ogni file selezionato | `item`, `index`, `items`, `source`, `multiple` |
| `sf-file-upload:remove` | Pulsante cancellazione premuto | `item`, `index`, `items` |
| `sf-file-upload:retry` | Pulsante Ripeti premuto | `item`, `index`, `items` |
| `sf-file-upload:file-error` | Punto passato a `error` | `item`, `index`, `items` |
| `sf-file-upload:file-complete` | Punto passato a `done` | `item`, `index`, `items` |
| `sf-file-upload:complete` | tutti i punti in `done` | `items` |
| `sf-file-upload:reject` | il file è stato rifiutato dalla convalida ed escluso dall’elenco | `files` contiene i `File` rifiutati. `rejected` include una voce per file (`file`, `name`, `reason`: `type`, `empty`, `size`, `min-size`, `count`, `total` o `duplicate`, `message` con il testo mostrato sotto l’area), `accept`, `source` |

Ogni elemento è un oggetto con `name`, `fileSize` (dimensione da mostrare), `progress` (da 0 a 100), `state` (`ready`, `process`, `done`, `error`), `errorMessage` (causa dell’errore mostrata nella seconda riga), `retryText` (testo del pulsante per riprovare) e `file` (il `File` selezionato). La rimozione elimina l’elemento. Un nuovo tentativo lo riporta a `process` con avanzamento zero. L’applicazione deve annullare o ripetere la richiesta.

Imposta `state` e `progress` per ogni elemento. Se li ometti, la riga appare completata (`done`, avanzamento 100), mentre gli eventi la considerano in corso (`process`). In questo caso l’elemento non genera `sf-file-upload:file-complete`. I valori fuori dall’intervallo 0–100 vengono limitati all’estremo più vicino, quelli non numerici diventano 0.

:::example {id="components/file-upload/actions" label="Rimozione e nuovo tentativo"}
:::

`SF.FileUpload` gestisce l’elenco. `target` può essere l’area o un suo discendente.

| Funzione | Cosa fa |
| :--- | :--- |
| `SF.FileUpload.getItems(target)` | Restituisce i punti dell'elenco |
| `SF.FileUpload.setItems(target, items)` | sostituisce gli elementi e ri-disegna l'elenco |
| `SF.FileUpload.removeItem(target, index)` | Elimina l'elemento e crea `sf-file-upload:remove` |
| `SF.FileUpload.clear(target)` | Pulisce l'elenco |

Il componente non aggiunge i file selezionati al `FormData` nativo del modulo. Dopo la selezione svuota il campo file nascosto, quindi l’invio standard del modulo non comprende i file. L’applicazione recupera `File` dal campo `file` degli elementi tramite `detail` degli eventi `sf-file-upload:select` e `sf-file-upload:file-add`, oppure con `SF.FileUpload.getItems(target)`. Invia i file con una propria richiesta e aggiorna gli elementi tramite `setItems`.

```js
const upload = document.querySelector('.sf-file-upload');

upload.addEventListener('sf-file-upload:select', async (event) => {
  const items = event.detail.files;
  for (const [index, item] of items.entries()) {
    const response = await fetch('/upload', {method: 'POST', body: item.file});
    items[index] = {...item, progress: 100, state: response.ok ? 'done' : 'error', errorMessage: 'Il server non ha risposto'};
    SF.FileUpload.setItems(upload, items);
  }
});
```

## Classi

**`sf-file-upload`**

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-file-upload` |
| Parti | `sf-file-upload-block`, `sf-file-upload-block-text`, `sf-file-upload-bottom`, `sf-file-upload-drag`, `sf-file-upload-error`, `sf-file-upload-error--size-1/2`, `sf-file-upload-error--size-2`, `sf-file-upload-files`, `sf-file-upload-item`, `sf-file-upload-label`, `sf-file-upload-label--size-1`, `sf-file-upload-label--size-1/2`, `sf-file-upload-label--size-1/3`, `sf-file-upload-label--size-2`, `sf-file-upload-label--size-3`, `sf-file-upload-link`, `sf-file-upload-message`, `sf-file-upload-status`, `sf-file-upload-text` |
| Dimensioni | `sf-file-upload--size-1`, `sf-file-upload--size-1/2`, `sf-file-upload--size-1/3`, `sf-file-upload--size-2`, `sf-file-upload--size-3` |

**`sf-upload-progress`**

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-upload-progress` |
| Parti | `sf-upload-progress-content`, `sf-upload-progress-left`, `sf-upload-progress-mark`, `sf-upload-progress-name`, `sf-upload-progress-repeat`, `sf-upload-progress-text`, `sf-upload-progress-top` |
| Modificatori | `sf-upload-progress--done`, `sf-upload-progress--error`, `sf-upload-progress--process`, `sf-upload-progress--ready` |
| Dimensioni | `sf-upload-progress--size-1`, `sf-upload-progress--size-1/2`, `sf-upload-progress--size-2` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-file-upload`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-file-upload-background-color` | Sfondo dell’area a riposo. Passaggio del puntatore, focus, trascinamento sull’area e stato disabilitato hanno colori propri. | `var(--sf-transparent)` |
| `--sf-file-upload-border-color` | Bordo dell’area a riposo. | `var(--sf-outline)` |
| `--sf-file-upload-radius` | Raggio degli angoli dell’area. Le impostazioni dei singoli angoli hanno la precedenza. | `var(--sf-radius--surface)` |
| `--sf-file-upload-link-color` | Colore del collegamento che apre la finestra di selezione dei file. | `var(--sf-primary)` |
| `--sf-file-upload-text-color` | Colore delle parole dopo il collegamento. | `var(--sf-on-surface-variant)` |
| `--sf-file-upload-dragged-over-background-color` | Sfondo dell’area quando vi si trascinano sopra dei file. | `var(--sf-primary-state-select)` |
| `--sf-file-upload-dragged-over-border-color` | Bordo dell’area quando vi si trascinano sopra dei file. | `var(--sf-primary-outline)` |

```css
.sf-file-upload {
  --sf-file-upload-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-file-upload`, `.sf-upload-progress`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-file-upload--background-color` | `var(--sf-file-upload-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-file-upload--border-color` | `var(--sf-file-upload-border-color, var(--sf-outline))` | `border-color` |
| `--sf-file-upload--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload--size-1`: `var(--sf-space-1/3)` | `gap` |
| `--sf-file-upload--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload--size-1`: `var(--sf-space-1)` | `padding-bottom` |
| `--sf-file-upload--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload--size-1`: `var(--sf-space-3)` | `padding-inline-end` |
| `--sf-file-upload--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload--size-1`: `var(--sf-space-3)` | `padding-inline-start` |
| `--sf-file-upload--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload--size-1`: `var(--sf-space-1)` | `padding-top` |
| `--sf-file-upload-block--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload .sf-file-upload-block`: `transparent` | `background-color` |
| `--sf-file-upload-block--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload .sf-file-upload-block`: `var(--sf-space-1/4)` | `gap` |
| `--sf-file-upload-block-text--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload .sf-file-upload-block-text`: `var(--sf-file-upload-text-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-file-upload-block-text--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload .sf-file-upload-block-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-block-text--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload--size-1 .sf-file-upload-block-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-block-text--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload .sf-file-upload-block-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-upload-block-text--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload--size-1 .sf-file-upload-block-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-upload-bottom--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload .sf-file-upload-bottom`: `transparent` | `background-color` |
| `--sf-file-upload-bottom--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload .sf-file-upload-bottom`: `var(--sf-space-1/4)` | `gap` |
| `--sf-file-upload-label--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload-label--size-1/3`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-file-upload-label--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload-label--size-1/3`: `var(--sf-text-height-1/3)` | `line-height`, `height`, `block-size` |
| `--sf-file-upload-link--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload .sf-file-upload-link`: `var(--sf-file-upload-link-color, var(--sf-primary))` | `color` |
| `--sf-file-upload-link--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload .sf-file-upload-link`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-link--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload--size-1 .sf-file-upload-link`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-link--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload .sf-file-upload-link`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-file-upload-link--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload--size-1 .sf-file-upload-link`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-upload-link--margin-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload .sf-file-upload-link`: `var(--sf-text--margin)` | `margin-bottom` |
| `--sf-file-upload-message--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload-message`: `var(--sf-error)` | `color` |
| `--sf-file-upload-message--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload-message`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-file-upload-message--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload-message`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-file-upload-text--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload .sf-file-upload-text`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-file-upload-text--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload .sf-file-upload-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-text--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload--size-1 .sf-file-upload-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-text--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload .sf-file-upload-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-upload-text--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-upload--size-1 .sf-file-upload-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-upload-progress--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress--size-1`: `var(--sf-space-1/2)` | `gap`, `--sf-upload-progress-top--gap` |
| `--sf-upload-progress-content--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress .sf-upload-progress-content`: `transparent` | `background-color` |
| `--sf-upload-progress-content--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress--size-1 .sf-upload-progress-content`: `var(--sf-space-1/4)` | `gap` |
| `--sf-upload-progress-left--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress .sf-upload-progress-left`: `transparent` | `background-color` |
| `--sf-upload-progress-name--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress .sf-upload-progress-name`: `var(--sf-on-surface)` | `color` |
| `--sf-upload-progress-name--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress .sf-upload-progress-name`: `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-name--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress--size-1 .sf-upload-progress-name`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-upload-progress-name--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress .sf-upload-progress-name`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-upload-progress-name--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress--size-1 .sf-upload-progress-name`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-upload-progress-repeat--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress--error .sf-upload-progress-repeat`: `var(--sf-on-surface)` | `color` |
| `--sf-upload-progress-repeat--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress--error .sf-upload-progress-repeat`: `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-repeat--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-upload-progress-repeat--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress--error .sf-upload-progress-repeat`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-upload-progress-repeat--inset` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress .sf-upload-progress-repeat`: `max(var(--sf-upload-progress-repeat--padding-inline), var(--sf-focus--width))` | `max-width`, `max-inline-size`, `margin-left`, `margin-right`, `margin-inline`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-upload-progress-repeat--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-upload-progress-repeat--padding-block` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-upload-progress-repeat--padding-inline` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-ui-1--space-x)` | `--sf-upload-progress-repeat--inset` |
| `--sf-upload-progress-repeat--radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress .sf-upload-progress-repeat`: `var(--sf-radius--ui)` | `border-radius` |
| `--sf-upload-progress-text--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress--ready .sf-upload-progress-text`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-upload-progress-text--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress .sf-upload-progress-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-text--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress.sf-upload-progress--size-1 .sf-upload-progress-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-upload-progress-text--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress .sf-upload-progress-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-upload-progress-text--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress.sf-upload-progress--size-1 .sf-upload-progress-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-upload-progress-top--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress .sf-upload-progress-top`: `transparent` | `background-color` |
| `--sf-upload-progress-top--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-upload-progress.sf-upload-progress--process.sf-upload-progress--size-1/2 .sf-upload-progress-top`: `var(--sf-space-1/3)` | `gap` |

## Vedi anche

- [Barra di avanzamento](/it/components/feedback/progress-bar/) 
- [Caricamento file componente smart](/it/smart/forms/file-upload/) 
