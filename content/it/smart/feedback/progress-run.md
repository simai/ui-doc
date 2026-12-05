---
title: "Avanzamento di un’attività"
description: "Mostra passaggi, tempi, output e risultato di un’attività lunga, con comandi per annullarla, ripeterla o nasconderla."
---

# Avanzamento di un’attività

:badge[sf-progress-run]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

Mostra a che punto è un’attività lunga, per esempio la creazione di un sito, un aggiornamento, un backup e ripristino, un’importazione, una pubblicazione o l’installazione di un pacchetto. Ogni passaggio ha uno stato e una durata. L’utente può aprire l’output, leggere l’esito finale e usare i comandi «Annulla», «Riprova» e «Nascondi».

Per una singola barra senza passaggi usa la [barra di avanzamento](/it/smart/feedback/progress-bar/). Per una sequenza che l’utente percorre personalmente usa i [passaggi](/it/smart/navigation/steps/).

## Esempio

L’attività parte automaticamente. Premi «Annulla», poi «Riprova» e, una volta terminata l’attività, «Nascondi». Il registro sotto l’esempio mostra gli eventi.

:::example {id="smart-components/progress-run/overview" label="Creazione del sito" preview=sandbox log_console=true log_open=false}
:::

## Markup

Passa i passaggi nella proprietà `steps` o in un blocco JSON generato dal server:

```html
<sf-progress-run label="Creazione del sito «Stoviglie di quartiere»" cancelable retryable hideable>
  <script type="application/json" data-sf-settings>
    {"steps": [
      {"id": "dns", "title": "Indirizzo del sito", "state": "done", "duration": 1200},
      {"id": "files", "title": "File del sito", "state": "running", "started": "2026-11-07T09:00:00Z"},
      {"id": "ssl", "title": "Certificato", "state": "waiting"}
    ]}
  </script>
</sf-progress-run>
```

Campi di ciascun passaggio:

| Campo | | Significato |
|:---|:---|:---|
| `id` | Obbligatorio | Identificatore usato dall’applicazione per aggiornare il passaggio. |
| `title` | Obbligatorio | Nome del passaggio. |
| `state` | | `waiting`, `running`, `done`, `failed` o `skipped`. I valori sconosciuti vengono interpretati come `waiting`. |
| `text` | | Descrizione sotto il nome. |
| `started`, `finished` | | Data e ora di inizio e fine in formato ISO 8601. |
| `duration` | | Durata in millisecondi. Se manca, viene calcolata come `finished` meno `started`. |

La durata è espressa in `m:ss`, oppure in `h:mm:ss` oltre un’ora. Con `started` il tempo di un passaggio in corso si aggiorna ogni secondo.

Con `label` assegni un titolo all’attività e un nome alla regione. In italiano il nome accessibile predefinito è «Avanzamento».

L’applicazione fornisce e aggiorna i passaggi, aggiunge l’output e gestisce «Annulla», «Riprova» e «Nascondi». Il componente non interroga il server e non esegue l’attività. L’eventuale pannello laterale o la richiesta di conferma sono a cura della pagina.

```js
const run = document.querySelector('sf-progress-run');
job.on('output', (text) => run.chunk({text}));
job.on('step', ({id, state, duration}) => run.step({id, state, duration}));
run.addEventListener('sf-progress-run-cancel', () => job.cancel());
run.addEventListener('sf-progress-run-retry', () => job.start());
```

## Varianti

### Dimensioni

`size` • predefinito: `1` • [attributi](#attributi)

Usa `1` nel corpo della pagina o `1/2` in un pannello laterale stretto. La dimensione influisce sui titoli dei passaggi, sul testo, sulla durata, sull’output e sui pulsanti.

:::example {id="smart-components/progress-run/sizes" label="Dimensioni 1 e 1/2" preview=sandbox}
:::

## Stati

### Attività completata, non riuscita o annullata

`run-state`, `result-text` • predefinito: `auto` • [attributi](#attributi)

Con `run-state="auto"` l’esito dipende dai passaggi. Se un passaggio fallisce, l’attività risulta non riuscita. Se uno è in corso, anche l’attività è in corso. Risulta completata quando tutti i passaggi sono terminati o saltati; altrimenti resta in attesa. Solo l’applicazione assegna `cancelled` dopo aver interrotto l’attività. Lo stato visualizzato si legge in `data-state`.

Usa `result-text` per esprimere l’esito finale, per esempio «Sito creato», oppure per spiegare il motivo di un errore. Le diciture predefinite comprendono «Fatto», «Non riuscito» e «Annullato».

:::example {id="smart-components/progress-run/states" label="Attività completata, non riuscita e annullata" preview=sandbox}
:::

### Pulsanti

`cancelable`, `retryable`, `hideable` • [attributi](#attributi)

Con `cancelable` compare «Annulla» durante l’attività. Con `retryable` compare «Riprova» dopo un errore o un annullamento. Con `hideable` compare «Nascondi» al termine. Puoi provare i tre comandi nell’esempio iniziale.

:::example {id="smart-components/progress-run/buttons" label="Annulla, Riprova e Nascondi" preview=sandbox}
:::

## Comportamento

### Output

`output`, `output-open`, `output-label`, `file-name` • [attributi](#attributi)

L’attributo `output` contiene testo semplice. Usa `chunk({text})` per aggiungere testo e `clear()` per cancellarlo. Il pulsante «Output» apre o chiude il pannello. La pagina può aprirlo con `output-open`, per esempio in caso di errore. Il pannello segue le nuove righe finché l’utente si trova in fondo; se risale, mantiene la posizione. Conserva gli ultimi 500.000 caratteri, eliminando dall’inizio le righe intere in eccesso.

L’output può essere copiato o scaricato. Il comando di download emette `sf-progress-run-download` con `{fileName}`. Se nessuno annulla l’evento, il browser salva il testo con il nome in `file-name`. Se possiede il registro completo, la pagina può annullare l’evento e fornire il proprio file. L’apertura o chiusura del pannello emette `sf-progress-run-toggle` con `{open}`.

:::example {id="smart-components/progress-run/output" label="Output" preview=sandbox log_console=true log_open=false}
:::

### Aggiornare un passaggio da codice

Con `step({id, state, text, started, finished, duration})` aggiorni un solo passaggio. I campi forniti sostituiscono quelli del passaggio fino alla successiva assegnazione dell’elenco. Per un `id` sconosciuto il metodo risponde con `{reason: 'missing'}`. L’esempio iniziale usa questo metodo per far avanzare l’attività.

### Eventi

| Evento | `detail` | Quando |
|:---|:---|:---|
| `sf-progress-run-cancel` | `{}` | Clic su «Annulla». L’applicazione ferma l’attività e assegna `run-state="cancelled"`. |
| `sf-progress-run-retry` | `{scope, from?}` | Clic su «Riprova». L’applicazione riavvia l’attività e assegna i nuovi passaggi. |
| `sf-progress-run-close` | `{reason: 'close'}` | Clic su «Nascondi». Se la richiesta viene accolta, l’applicazione rimuove l’attività o chiude il pannello che la contiene. |
| `sf-progress-run-download` | `{fileName}` | L’utente avvia il download dell’output. |
| `sf-progress-run-toggle` | `{open}` | Il pannello di output è stato aperto o chiuso. |

## Accessibilità

- L’attività è una regione della pagina identificata da `label`.
- I passaggi formano un elenco ordinato. Ciascuno indica lo stato dopo il titolo. Il passaggio in corso è contrassegnato come corrente.
- L’esito viene annunciato al termine. I singoli cambi di passaggio non vengono letti ad alta voce.
- Il pulsante «Output» espone lo stato espanso o compresso. L’output è un registro scorribile da tastiera.
- Con `Tab` si raggiungono il pulsante «Output», il registro, i comandi di copia e download e i pulsanti di azione. `Invio` o la barra spaziatrice attivano i pulsanti. Il componente non sposta il focus.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `look` | stringa | `full` | `full`, `row`, `notice` | Aspetto del componente. `full` mostra una scheda con titolo, badge di stato, barra complessiva con quantità, percentuale e tempo residuo, contatori, primi errori, passaggi con registri, azioni e risultato finale. `row` occupa una riga di tabella: durante l’attività mostra una barra sottile con percentuale e tempo, poi un badge di stato e le azioni come icone. Il nome è nella cella della tabella. Fuori da una tabella usa `notice`: una riga per un pannello d’angolo con anello, nome, cifre e «Espandi». L’applicazione cambia la vista mantenendo i dati. L’attributo si chiama `look` perché `view` appartiene all’elemento base. Il precedente valore `compact` produce `row` fino al 2027-01-01 e viene registrato in `SF.deprecations`. |
| `label` | stringa | vuoto | — | Nome dell’attività, per esempio «Importazione prodotti da Listino_novembre.xlsx». Fornisce sia il titolo di livello `heading-level` sia il nome della regione. Se manca, il nome accessibile italiano è «Avanzamento» e nella vista completa la riga del titolo non compare. |
| `heading-level` | stringa | `3` | `1`, `2`, `3`, `4`, `5`, `6` | Livello semantico del titolo, da h1 a h6 (predefinito 3). Il titolo rimane una riga in grassetto della dimensione prevista dalla densità e dalla scala mobile. |
| `caption` | stringa | vuoto | — | Testo semplice sotto il titolo con luogo e ora, per esempio «Catalogo Elettronica · avviato alle 14:02». |
| `value` | numero | — | da 0 | Quantità completata, nelle stesse unità di `total`. Con un totale noto la barra mostra la frazione, per esempio «4.812 di 12.000 prodotti · 40%». In sua assenza la barra è indeterminata e il numero mostra quanto è stato completato. |
| `total` | numero | — | da 0 | Quantità totale. Se manca o vale zero, la barra è indeterminata finché l’attività è in corso o in pausa, con o senza passaggi. Quando arriva il totale, la stessa barra passa all’avanzamento misurabile. |
| `unit` | stringa | vuoto | — | Unità accanto ai numeri. Separa le forme grammaticali con `\|`, nell’ordine delle categorie della lingua della pagina (per esempio `prodotto\|prodotti` in italiano). Una forma singola vale per tutti i numeri. |
| `remaining` | numero | — | da 0 | Tempo residuo in millisecondi, se noto. Altrimenti viene stimato dalla crescita di `value` dopo almeno cinque secondi di variazioni. La stima è arrotondata per eccesso, per esempio «circa 6 min rimanenti» o «manca meno di un minuto». |
| `started-at` | stringa | vuoto | — | Inizio dell’attività in formato ISO 8601. Permette di indicare il tempo trascorso quando il totale non è noto e la durata finale, per esempio «ha richiesto 8:08». In sua assenza il conteggio parte dalla prima osservazione dell’attività in corso. |
| `finished-at` | stringa | vuoto | — | Fine dell’attività in formato ISO 8601. Per un risultato generato dal server la durata è `finished-at` meno `started-at`. |
| `run-state` | stringa | `auto` | `auto`, `running`, `paused`, `done`, `partial`, `failed`, `cancelled` | Stato dell’attività. Il nome `state` è riservato all’elemento base. Con `auto` un passaggio fallito produce `failed`, uno attivo `running`, tutti completati o saltati `done`; negli altri casi lo stato è `waiting` («In coda»). Senza passaggi ma con un totale positivo, l’attività rimane in corso finché `value` raggiunge `total`. Se al termine `errors-total` o un contatore di errori è positivo, l’esito diventa `partial` («Con errori») in tutte le viste. Con `paused` l’attività potrà riprendere e badge e barra assumono il colore di avviso. Anche `partial` usa il colore di avviso. Con `cancelled` l’interruzione è definitiva e l’aspetto è neutro. |
| `result-text` | stringa | vuoto | — | Descrivi il risultato, per esempio «Sito creato», «Spazio su disco insufficiente» o le azioni successive per un risultato parziale. Senza testo personalizzato: «Fatto», «Fatto con errori», «Non riuscito» o «Annullato». |
| `errors-total` | numero | — | da 0 | Numero complessivo degli errori. Se supera quello degli errori visibili, il comando «altri 35 errori» emette `report`. Un totale positivo rende parziale il risultato automatico quando i passaggi terminano o il valore raggiunge il totale. |
| `output` | stringa | vuoto | — | Output corrente in testo semplice fornito dal server e aggiornabile con `chunk`. Viene mostrato in caratteri monospaziati senza interpretare markup. Il pulsante «Output» compare solo quando è presente del testo. |
| `output-label` | stringa | — | — | Dicitura del comando che apre il pannello. Il testo predefinito italiano è «Output». |
| `file-name` | stringa | `output.txt` | — | Nome del file di testo scaricato. |
| `cancelable` | booleano | falso | — | Mostra «Annulla» durante l’esecuzione. Il pulsante emette `sf-progress-run-cancel`. |
| `pausable` | booleano | falso | — | Mostra «Pausa» durante l’esecuzione e «Riprendi» durante la pausa. I comandi emettono rispettivamente `pause` e `resume`. Abilitalo solo se l’applicazione può sospendere e riprendere l’attività. |
| `retryable` | booleano | falso | — | Permette di riprovare dopo un errore, un annullamento o un risultato parziale. «Riprova i non riusciti» richiede `retry {scope: "failed"}`. «Riprova» richiede `scope: "all"` e, dopo un errore, indica il passaggio non riuscito in `from`. |
| `hideable` | booleano | falso | — | Mostra «Nascondi» al termine dell’attività. Emette `sf-progress-run-close`. |
| `minimizable` | booleano | falso | — | Mostra «Riduci» nella vista completa. Il comando emette `minimize`; l’applicazione visualizza la notifica nel pannello d’angolo predisposto dalla pagina. |
| `size` | stringa | `1` | `1/2`, `1` | Regola titolo del passaggio, testo, durata, output e altezza della riga. Usa `1/2` per un pannello laterale stretto. |
| `output-open` | booleano | falso | — | Apre il pannello di output. Oltre al pulsante può aprirlo la pagina, per esempio in caso di errore. Il pannello segue le nuove righe solo se l’utente si trova in fondo. |
| `steps` | elenco | `[]` | — | Passaggi ordinati come oggetti `{id, title, state, text?, value?, total?, unit?, log?, started?, finished?, duration?}`. Gli stati supportati sono `waiting`, `running`, `done`, `failed` e `skipped`; uno stato sconosciuto equivale a `waiting`. Passali nella proprietà o in un blocco JSON del server. Riassegna l’elenco o usa `step` per un solo passaggio. La durata deriva da `duration` in millisecondi (es. 800 o 4000), altrimenti da `finished` meno `started` in formato ISO 8601. Con `started` un passaggio attivo aggiorna la durata ogni secondo. La durata è arrotondata al secondo, con un minimo di 0:01 per valori positivi. Con `value` e `total` puoi anteporre alla descrizione un conteggio, per esempio «18.240 di 42.600 file». Il server fornisce il registro di testo in `log`; `chunk({text, step})` aggiunge altro testo. |
| `counters` | elenco | `[]` | — | Contatori riepilogativi su una riga con cifre tabulari, per esempio «Aggiunti 9.227 · Aggiornati 2.755 · 18 errori». Ogni voce ha la forma `{id, label, value, status?, zero?}`. Il valore segue l’etichetta, oppure sostituisce `{n}`. Per il plurale separa le forme con `\|`, per esempio `{n} errore\|{n} errori`. I contatori a zero sono nascosti, salvo il contatore degli errori che al termine mostra il testo `zero` («nessun errore») in un colore discreto. Solo un numero di errori positivo è evidenziato ed è un link che emette `report`. |
| `errors` | elenco | `[]` | — | Primi errori, nel formato `{where?, key?, text}`: posizione (per esempio la riga «218»), elemento (articolo «TV-55-QL») e causa. Il risultato mostra fino a cinque errori; il totale si indica in `errors-total`. |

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
| `chunk(args: object\|string)` | oggetto | Aggiunge testo con `chunk({text, step?})` o nella forma breve `chunk(text)`. Con `step` scrive nel registro del passaggio, che si apre dalla riga e si apre automaticamente in caso di errore. Senza `step` scrive nell’output generale. Un carattere di nuova riga conclude la riga. Il pannello segue il nuovo testo solo se l’utente si trova in fondo. Risponde con `{reason: invalid}` per testo mancante o `{reason: missing}` per un passaggio inesistente. |
| `clear()` | oggetto | Svuota l’output, per esempio al riavvio dell’attività. |
| `step(args: object)` | oggetto | Aggiorna i campi forniti di un solo passaggio: `state`, `text`, `value`, `total`, `started`, `finished` o `duration`. Per un passaggio inesistente risponde con `{reason: missing}`. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-progress-run-cancel` | oggetto vuoto | Clic su «Annulla» durante l’attività. L’applicazione gestisce la richiesta, ferma l’attività e imposta `cancelled` (o contrassegna un passaggio come fallito). Il componente non cambia lo stato da solo. |
| `sf-progress-run-retry` | `{ scope: "all" \| "failed", from?: string }` | Clic su «Riprova». Dopo un risultato parziale, `{scope: "failed"}` indica solo le parti non riuscite. Dopo un errore o un annullamento ricevi `{scope: "all", from?}`; in caso di errore `from` identifica il passaggio fallito. L’applicazione riavvia l’attività e riassegna i passaggi. |
| `sf-progress-run-close` | `{ reason: any }` | Clic su «Nascondi» al termine. Se accoglie la richiesta, l’applicazione rimuove l’attività o chiude il pannello. Il componente rimane visibile fino a tale intervento. |
| `sf-progress-run-download` | `{ fileName: string }` | Richiesta di download dell’output. Per impostazione predefinita il browser salva il testo con il nome in `file-name`. L’applicazione può annullare l’evento e fornire il registro completo. |
| `sf-progress-run-toggle` | `{ open: boolean }` | Il pulsante apre o chiude l’output. Il campo `open` contiene lo stato dopo il cambiamento. |
| `sf-progress-run-pause` | oggetto vuoto | Clic su «Pausa» durante l’esecuzione con `pausable`. L’applicazione sospende l’attività e assegna `run-state="paused"`. |
| `sf-progress-run-resume` | oggetto vuoto | Clic su «Riprendi» durante la pausa con `pausable`. L’applicazione riprende l’attività e assegna `run-state="running"`. |
| `sf-progress-run-minimize` | oggetto vuoto | Clic su «Riduci» nella vista completa con `minimizable`. L’applicazione passa alla notifica nel proprio pannello d’angolo. |
| `sf-progress-run-expand` | oggetto vuoto | Clic su «Espandi» nella vista di notifica. L’applicazione mostra la vista completa nel pannello laterale o nella stessa posizione. |
| `sf-progress-run-report` | oggetto vuoto | L’utente seleziona il conteggio degli errori o «altri N errori». Se l’evento non viene annullato, il link raggiunge l’elenco degli errori nel risultato. L’applicazione può fornire un rapporto completo come file o pagina. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-progress-run>`, contratto `smart.progress-run`, versione `1.6.1` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Regione con nome. Tab percorre il link agli errori, i registri dei passaggi, il comando Output, il registro generale, i pulsanti di copia e download e le azioni. Invio o la barra spaziatrice attivano i pulsanti; Invio segue il link agli errori. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/progress-run` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-progress-run` |

## Vedi anche

- [Barra di avanzamento](/it/smart/feedback/progress-bar/) — per una sola barra.
- [Passaggi](/it/smart/navigation/steps/) — sequenza percorsa dall’utente.
- [Pulsante di copia](/it/smart/actions/copy-button/) — copia utilizzabile separatamente.
- Ricette: [Operazione lunga](/it/recipes/progress/long-job/) e [Caricamento di file con avanzamento](/it/recipes/progress/file-upload-progress/).
