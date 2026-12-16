---
title: "Caricamento di file"
description: "Permette di scegliere o trascinare file e ne mostra l’elenco, l’avanzamento ed eventuali errori di trasferimento."
---

# Caricamento di file

:badge[sf-file-upload]{variant=outline scheme=on-surface size=1/2} :badge[1.6.5]{variant=outline scheme=on-surface size=1/2}

L’area di caricamento permette di scegliere file dal dispositivo o trascinarli sulla pagina. Mostra i file scelti, lo stato e l’avanzamento di ogni trasferimento. L’applicazione si occupa dell’invio e della verifica sul server.

`<sf-file-upload>` genera il markup a partire dagli attributi. Per costruirlo direttamente vedi [Caricamento di file con classi](/it/components/forms/file-upload/).

## Esempio

:::example {id="smart-components/file-upload/overview" label="Risultato" preview=sandbox log="change sf-file-upload-attach sf-file-upload-attached sf-file-upload-detach sf-file-upload-rejected sf-file-upload-retry sf-file-upload-completed sf-file-upload-failed sf-file-upload-cancelled sf-file-upload-finished" log_console=true log_open=false}
:::

## Markup

Assegna all’area un nome accessibile che indichi l’azione:

```html
<sf-file-upload aria-label="Scegli documenti"></sf-file-upload>
```

Usa `aria-label` o un’etichetta visibile con `label` per identificare il controllo. Il solo invito al caricamento non ne determina il nome. Senza personalizzazioni il testo segue la lingua della pagina.

## Varianti

### Dimensioni

`size` • predefinito: `1` • [attributi](#attributi)

Imposta la misura con `size`. Nell’esempio sono confrontate `1/2`, `1` e `2`; l’area e le righe si adattano insieme.

:::example {id="components/file-upload/smart-sizes" label="Misure 1/2, 1 e 2"}
:::

### Contenuto dell’area

`link-text`, `text`, `supporting-text` • [attributi](#attributi)

`link-text` indica l’azione di scelta, mentre `text` aggiunge le parole successive sulla stessa riga, per esempio «oppure trascina il file qui». Per sostituire l’intero invito occorre quindi considerare entrambi. `supporting-text` appare sotto l’invito. In sua assenza si usa `formats` o si ricavano i formati da `accept`. Se mancano entrambi, la riga dei formati rimane nascosta. Con `icon` puoi sostituire l’icona predefinita `upload_file`.

:::example {id="smart-components/file-upload/composition" label="Contenuto dell’area"}
:::

### Uno o più file

`accept`, `multiple` • [attributi](#attributi)

`accept` limita i tipi proposti dal selettore nativo e filtra anche i file trascinati. I file scartati vengono comunicati tramite `sf-file-upload-rejected`. L’applicazione verifica il contenuto sul server. Con `multiple` puoi scegliere più file; senza questo attributo l’area accetta un solo file e una nuova scelta lo sostituisce.

:::example {id="components/file-upload/smart-selection" label="PDF e Word"}
:::

### Limiti

`max-files`, `max-size`, `max-total-size`, `required` • [attributi](#attributi)

Limita il numero di file con `max-files`, i byte per file con `max-size` e i byte complessivi con `max-total-size`. Il valore 0 indica nessun limite. Sotto l’area appare la causa di ogni rifiuto. Con `required` il modulo richiede un file, o almeno un file per una selezione multipla. Descrivi i limiti prima della scelta, nel testo del campo.

:::example {id="smart-components/file-upload/limits" label="Fino a tre file da 5 MB" log="sf-file-upload-rejected" log_open=false}
:::

### Aspetto

Con `root-class` puoi applicare le utilità SIMAI Framework per superficie, spaziatura e raggio degli angoli.

:::example {id="components/file-upload/smart-customization" label="Aspetto"}
:::

## Stati

Per aggiornare lo stato di ogni file da codice, indica `state` nella voce passata a `setItems()`.

### Trasferimento in corso

`state: "process"` mostra una barra. Imposta `progress` tra 0 e 100 per visualizzare la percentuale.

:::example {id="smart-components/file-upload/state-process" label="Trasferimento in corso"}
:::

### Trasferimento completato

`state: "done"` contrassegna il file come caricato.

:::example {id="smart-components/file-upload/state-done" label="File caricato"}
:::

### Errore

Con `state: "error"` compare il motivo in `errorMessage` sotto il nome. Il pulsante «Riprova» identifica il file nel proprio nome accessibile.

:::example {id="smart-components/file-upload/state-error" label="Errore di trasferimento"}
:::

### Disabilitato

`disabled` • [attributi](#attributi)

Con `disabled` l’area non riceve focus con Tab, ignora selezione e trascinamento e disabilita i pulsanti delle righe. I file restano visibili.

:::example {id="components/file-upload/smart-disabled" label="Area disabilitata"}
:::

## Comportamento

### Trasferimento e stato dei file

Dopo la scelta il componente emette `sf-file-upload-attach` con le voci in `event.detail.files` e la sorgente in `event.detail.source`: `input` per il selettore, `drop` per trascinamento. Ogni voce dispone del File in `file`, del nome e della dimensione e dello stato `ready`, `process`, `done` o `error`. In trasferimento, `progress` indica la percentuale o è null quando è ancora sconosciuta. `getItems()` legge l’elenco attuale. Ascolta `sf-file-upload-attach` per gestire entrambi i modi di selezione.

Usa `setItems()` per mostrare l’avanzamento. In caso di errore assegna `state: "error"` ed `errorMessage`. Il passaggio a done emette sf-file-upload-completed; quello a error emette sf-file-upload-failed. sf-file-upload-finished segnala il completamento dell’intero elenco. Poiché il componente confronta le voci con la versione precedente, passa nuovi oggetti quando le aggiorni.

:::example {id="components/file-upload/smart-states" label="Tre trasferimenti"}
:::

### Voce dell’elenco

`getItems()` restituisce oggetti e `setItems()` li accetta. Gli eventi riferiti a una riga includono la voce in `event.detail.item` e, quando previsto, anche `index` e l’elenco `items`. Per i file scelti localmente l’oggetto contiene il File originale.

| Chiave | Descrizione |
|:---|:---|
| `id` | Identificatore stabile tra gli aggiornamenti, usato per rilevare le transizioni di stato. Per un File selezionato combina nome, dimensione e lastModified. Senza id la voce viene riconosciuta dal File oppure da nome e posizione. |
| `name` (o `fileName`) | Nome visibile del file. In assenza di entrambi compare File. |
| `fileSize` (o `sizeText`) | Dimensione già formattata per un elemento senza File o size in byte. Se sono disponibili i byte, la riga li formatta nella lingua della pagina. |
| `progress` | Percentuale tra 0 e 100, anche frazionaria. I valori eccedenti vengono limitati; null mostra una barra indeterminata. Raggiungere 100 non imposta automaticamente done. |
| `state` (o `status`) | ready per un file scelto ma non inviato; process per il trasferimento; done per il completamento; error per mostrare la causa e consentire un nuovo tentativo. I file appena scelti iniziano in ready. |
| `errorMessage` (o `error`) | Motivo da mostrare sotto la riga nello stato error. |
| `retryText` | Etichetta del comando per riprovare nel markup con classi. La versione Smart costruisce il nome accessibile dal file. |
| `icon` | Icona per la versione con classi. La riga Smart ricava il tipo da sf-file-preview. |
| `imageUrl` | Anteprima per qualsiasi file: foto, fotogramma o prima pagina di un PDF. Una foto scelta mostra la propria anteprima anche senza questo valore. |
| `stored` | Con true il file è già salvato e la rimozione richiede conferma. |
| `href` | URL del file caricato. Il nome diventa un link ed è possibile scaricarlo. |
| `file` | File originale disponibile per il trasferimento da parte dell’applicazione. |

Quando aggiorni una voce con `setItems()`, assegna esplicitamente stato e avanzamento. Se gestisci il trasferimento nell’applicazione, aggiorna `progress` e `state` in base all’esito reale sul server.

### Rimozione e nuovo tentativo

I pulsanti della riga rimuovono il file o ripetono il trasferimento fallito. Gli eventi sf-file-upload-detach e sf-file-upload-retry indicano item, index e items. Dopo «Riprova» la riga torna in process con avanzamento indeterminato. Se gestisci l’invio nella pagina, devi anche annullare o ripetere la richiesta. Usa removeItem({index}) o clear() per rimuovere file da codice.

### Registrare i gestori prima del componente

I metodi `onFileAdd()` e gli altri `on…()` sono disponibili dopo la registrazione dell’elemento personalizzato. Chiamandoli prima si ottiene «… is not a function». Puoi registrare subito un normale gestore di eventi oppure attendere la definizione del componente:

```js
// 1. Il normale gestore è disponibile prima della registrazione.
upload.addEventListener('sf-file-upload-attached', (event) => add(event.detail.item));

// 2. Attendi la registrazione prima di chiamare i metodi.
await customElements.whenDefined('sf-file-upload');
upload.onFileAdd((event) => add(event.detail.item));
```

`sf-file-upload-attached` viene emesso per ciascun file aggiunto, `sf-file-upload-attach` una volta per tutta la selezione. Ai metodi di registrazione corrispondono sf-file-upload-attached, sf-file-upload-failed, sf-file-upload-completed, sf-file-upload-detach, sf-file-upload-retry e sf-file-upload-finished.

### Invio dei file

Un campo con `name` aggiunge al `FormData` del modulo una voce per file con quel nome: un oggetto `File` per un file locale o un identificatore per un file già salvato. I campi disabilitati o privi di nome vengono omessi. Per avviare il caricamento subito dopo la selezione, assegna una funzione `uploader`. In questo esempio il server restituisce un oggetto JSON con il campo `id`.

```js
const upload = document.querySelector('sf-file-upload');
await customElements.whenDefined('sf-file-upload');
upload.uploader = async (file, {signal}) => {
  const body = new FormData();
  body.append('file', file);
  const response = await fetch('/api/files', {method: 'POST', body, signal});
  if (!response.ok) throw new Error('Il server ha rifiutato il file');
  const {id} = await response.json();
  return {value: id};
};
```

### Importazione nel browser senza server

Puoi salvare i file in IndexedDB e usare le righe del componente per mostrare scelta, validazione, salvataggio ed eventuale nuovo tentativo.

```js
const upload = document.querySelector('sf-file-upload');
const items = new Map(); // id → voce

upload.addEventListener('sf-file-upload-attached', async (event) => {
  const item = {...event.detail.item};
  items.set(item.id, item);
  await store(item);
});

upload.addEventListener('sf-file-upload-retry', (event) => {
  const item = items.get(event.detail.item.id);
  if (item) store({...item, state: 'process', progress: 0});
});

async function store(item) {
  const next = {...item, state: 'process', progress: 10};
  items.set(item.id, next);
  upload.setItems([...items.values()]); // aggiorna la barra
  try {
    if (item.file.size > 5 * 1024 * 1024) throw new Error('Il file supera i 5 MB');
    await put(item.id, item.file); // scrive in IndexedDB
    items.set(item.id, {...next, state: 'done', progress: 100});
  } catch (error) {
    items.set(item.id, {...next, state: 'error', errorMessage: error.message});
  }
  upload.setItems([...items.values()]);
}
```

Il motivo indicato in errorMessage compare sotto il nome del file. Il pulsante «Riprova» identifica il file da inviare nuovamente.

Nel riquadro dell’esempio IndexedDB non è disponibile, quindi put() conserva i file in memoria. Attiva l’opzione per simulare spazio esaurito, scegli un file, disattiva l’opzione e premi «Riprova».

:::example {id="smart-components/file-upload/browser-import" label="Importazione senza server" preview=sandbox log="sf-file-upload-attached sf-file-upload-retry sf-file-upload-detach" log_open=true}
:::

## Accessibilità

- L’area di scelta è un pulsante raggiungibile con Tab. Invio o la barra spaziatrice aprono il selettore nativo. Assegna un nome come «Scegli documenti» con aria-label o label.
- I pulsanti per rimuovere e riprovare hanno nomi accessibili e vengono disabilitati quando il campo è disabilitato.
- La stessa selezione disponibile per trascinamento è accessibile da tastiera tramite il selettore.
- Comunica il completamento del trasferimento anche con testo, per esempio in una regione aria-live. Il solo cambio di icona può passare inosservato.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `name` | stringa | vuoto | — | Nome usato per inviare una voce per file nel modulo: File per un file locale, value per l’identificatore già salvato. |
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Misura della famiglia sf-input. Regola testo e spaziatura dell’area; etichetta, aiuto ed errori usano una misura inferiore. Le righe dei file seguono le tre misure della famiglia (1/2, 1, 2). |
| `label` | stringa | vuoto | — | Etichetta visibile e nome accessibile se manca aria-label. Appare sopra l’area con una misura inferiore. Per un campo obbligatorio compare un asterisco; un valore vuoto omette la riga (C153 (1)). |
| `help` | stringa | vuoto | — | Testo del punto interrogativo dopo l’etichetta, mediante sf-help-mark. Il nome richiama l’etichetta e il segno non cambia l’altezza della riga. Viene omesso senza testo o etichetta (C133, C153 (8)). |
| `icon` | stringa | `upload_file` | — | Icona dell’area. |
| `link-text` | stringa | — | — | Testo che apre il selettore. In sua assenza viene usata la lingua della pagina. |
| `text` | stringa | — | — | Testo dopo il comando di scelta, sulla stessa riga. |
| `formats` | stringa | vuoto | — | Formati sotto l’invito. Se manca, sono ricavati da accept; senza entrambi non compare la riga. |
| `supporting-text` | stringa | vuoto | — | Testo di supporto sotto l’invito. In sua assenza viene usato formats. |
| `accept` | stringa | vuoto | — | Tipi MIME o estensioni ammessi. |
| `multiple` | booleano | falso | — | Permette di scegliere più file. |
| `max-size` | numero | `0` | — | Dimensione massima per file in byte. Zero disabilita il limite. Il motivo di rifiuto è size. |
| `min-size` | numero | `0` | — | Dimensione minima per file in byte. Zero disabilita questo limite. I file vuoti vengono comunque rifiutati con empty. |
| `max-files` | numero | `0` | — | Numero massimo di file in modalità multipla. Zero disabilita il limite. Un campo singolo sostituisce il file precedente. |
| `max-total-size` | numero | `0` | — | Dimensione massima cumulativa in byte. Zero disabilita il limite; il motivo del rifiuto è total. |
| `disabled` | booleano | falso | — | Disabilita area e controlli. |
| `required` | booleano | falso | — | Richiede almeno un file prima dell’invio. In caso contrario il browser segnala l’area con il messaggio di validazione. |
| `invalid` | booleano | falso | — | Applica l’aspetto di errore al bordo tratteggiato dell’area. |
| `error-message` | stringa | vuoto | — | Testo in colore di errore quando invalid è attivo. Descrive il controllo nativo e appare sotto l’area. |
| `aria-label` | stringa | vuoto | — | Nome accessibile del controllo. |
| `items` | elenco | `[]` | — | File dell’elenco e stato del trasferimento. I file appena selezionati arrivano in ready e passano in process soltanto all’inizio del trasferimento. |
| `uploader` | oggetto | `null` | — | Funzione asincrona `(file, {signal, onProgress, item})`. Restituisce un identificatore o {value, href}. Se fornita, il componente gestisce invio e nuovo tentativo e aggiorna la riga con process, l’avanzamento di onProgress(done, total), done con il valore salvato o error. |
| `value` | elenco | `[]` | — | Valori inviati dal modulo: {label, mime, size, file} per un file locale e {value, label, mime, size, href} per uno salvato. I valori già salvati appaiono come righe pronte. Come attributo accetta JSON o URL separati da virgola. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Restituisce | Funzione |
|:---|:---|:---|
| `removeItem(args: object)` | oggetto | Rimuove la voce all’indice indicato. Un indice fuori intervallo lascia invariato l’elenco. Restituisce l’elemento. |
| `clear()` | oggetto | Svuota l’elenco e restituisce l’elemento. |
| `getItems()` | elenco di oggetti | Restituisce gli oggetti delle voci attuali. |
| `setItems(items: array)` | oggetto | Sostituisce l’elenco con le voci fornite, tra cui name, fileSize, state, progress ed errorMessage. Restituisce l’elemento. |
| `setState(state: object)` | oggetto | Applica insieme più proprietà, per esempio size, icon, linkText, text, formats, supportingText, accept, multiple, disabled e items. Restituisce l’elemento. |
| `onFileAdd(handler: function, options?: object)` | oggetto | Registra un gestore per sf-file-upload-attached e restituisce l’elemento. |
| `onFileError(handler: function, options?: object)` | oggetto | Registra un gestore per sf-file-upload-failed e restituisce l’elemento. |
| `onFileComplete(handler: function, options?: object)` | oggetto | Registra un gestore per sf-file-upload-completed e restituisce l’elemento. |
| `onFileRemove(handler: function, options?: object)` | oggetto | Registra un gestore per sf-file-upload-detach e restituisce l’elemento. |
| `onFileRetry(handler: function, options?: object)` | oggetto | Registra un gestore per sf-file-upload-retry e restituisce l’elemento. |
| `onComplete(handler: function, options?: object)` | oggetto | Registra un gestore per sf-file-upload-finished e restituisce l’elemento. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `change` | `{ files: array, source: "input" \| "drop" }` | Al cambio della selezione tramite selettore o trascinamento. Per il trascinamento detail include files e source drop. |
| `sf-file-upload-attach` | `{ files: array, source: "input" \| "drop", multiple: boolean }` | Una volta per tutta la selezione. |
| `sf-file-upload-attached` | `{ id: any, item: object, index: number, items: array, source: string, multiple: boolean }` | Quando un singolo file entra nell’elenco. |
| `sf-file-upload-detach` | `{ id: any, item: object, index: number, items: array, action: "remove" \| "delete" }` | Quando il file viene rimosso dall’elenco. action distingue la rimozione di un allegato e l’eliminazione di un file salvato. |
| `sf-file-upload-rejected` | `{ files: array, rejected: array, accept: string, source: string }` | Quando vengono scartati file dopo selezione o trascinamento. Ogni voce include motivo e messaggio, per esempio tipo non ammesso, file in eccesso o duplicato. Il vecchio nome sf-file-upload:reject era previsto fino al 1º dicembre 2026. |
| `sf-file-upload-retry` | `{ id: any, item: object, index: number, items: array }` | Alla richiesta di riprovare. La riga torna in process con progress null finché non riceve la percentuale. Senza uploader l’applicazione deve ripetere l’invio. Il vecchio nome sf-file-upload:retry era previsto fino al 1º dicembre 2026. |
| `sf-file-upload-begun` | `{ id: any, item: object }` | Quando una voce entra in process e inizia il trasferimento. |
| `sf-file-upload-chunk` | `{ id: any, done: number, total: number, item: object }` | A ogni aggiornamento dell’avanzamento mentre la voce è in process, con total pari a 100. |
| `sf-file-upload-completed` | `{ id: any, item: object, index: number, items: array }` | Quando un file completa il trasferimento. |
| `sf-file-upload-failed` | `{ id: any, item: object, index: number, items: array, reason: string, message: string }` | Quando un file non viene caricato. |
| `sf-file-upload-cancelled` | `{ id: any, item: object }` | Quando una voce rimossa durante process termina il trasferimento senza completarlo. |
| `sf-file-upload-finished` | `{ items: array }` | Al completamento dell’intero elenco. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-file-upload>`, contratto `smart.file-upload`, versione `1.6.5` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Il server riserva un blocco con `data-sf-skeleton="block"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Pulsante con un nome accessibile. Tab raggiunge l’area e Invio o la barra spaziatrice aprono il selettore di file. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/file-upload` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-file-upload` |

## Vedi anche

- [Campo immagine](/it/smart/forms/image-field/) — una sola immagine con miniatura.
- [Caricamento di file con classi](/it/components/forms/file-upload/) — la stessa area in markup statico.
- Ricetta: [Caricamento di file con avanzamento](/it/recipes/progress/file-upload-progress/).
