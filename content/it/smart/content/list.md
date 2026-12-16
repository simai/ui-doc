---
title: "Elenco"
description: "Presenta righe interattive con raggruppamento per giorno o chiave, azioni, modifica del nome, selezione e caricamento della pagina successiva."
---

# Elenco

:badge[sf-list]{value=1.27.0 variant=outline scheme=on-surface size=1/2}

Usa un elenco per gli elementi su cui si può agire: conversazioni, messaggi, modelli, file, partecipanti o versioni. Ogni riga contiene un titolo e può avere un testo secondario. L’elenco indica la riga aperta, riunisce le azioni in un menu e permette di cambiare nome sul posto. L’applicazione carica e ordina le righe e risponde alle richieste ricevute tramite eventi.

Ogni elemento usa una [riga di elenco](/it/smart/content/list-item/) (`sf-list-item`). Per una sequenza da leggere a partire dall’ultima voce in fondo usa un [feed](/it/smart/content/list-feed/).

## Esempio

:::example {id="smart-components/list/overview" label="Messaggi" preview=sandbox log="sf-list-open sf-list-apply sf-list-rename" log_console=true log_open=false}
:::

## Markup

Assegna un nome accessibile all’elenco nel markup e fornisci le righe da codice:

```html
<sf-list label="Messaggi" renamable></sf-list>
```

```js
const list = document.querySelector('sf-list');
list.actions = [
  {id: 'copy', text: 'Copia', icon: 'content_copy'},
  {id: 'delete', text: 'Elimina', icon: 'delete', destructive: true},
];
list.setItems({items: await api.letters(), options: {hasMore: true}});
```

Una riga contiene dati nella forma `{id, text, supporting?, icon?, date?, group?, disabled?, actions?}`. `text` è il titolo, `supporting` la seconda riga, `date` la data usata per raggruppare per giorno e `group` la chiave del gruppo. Per limitare le azioni comuni per una riga usa un elenco di identificatori in `actions`; con `false` le nascondi tutte.

Lo slot `empty` sostituisce l’intero stato vuoto.

## Varianti

### Gruppi per giorno

`group-by` • predefinito: `none` • [attributi](#attributi)

Con `group-by="day"` l’elenco raggruppa le righe secondo il giorno di `date` nel fuso del lettore. Le intestazioni indicano «Oggi», «Ieri», il giorno della settimana o una data. A mezzanotte si aggiornano.

:::example {id="smart-components/list/group-day" label="Conversazioni per giorno"}
:::

### Gruppi per chiave

`group-by`, `groups`, `heading-level` • [attributi](#attributi)

Con `group-by="key"` le righe vengono raggruppate secondo il campo `group`. Definisci l’ordine in `groups` (`[{key, text}]`). Una chiave assente dall’elenco va in fondo con il proprio valore come intestazione. Imposta con `heading-level` il livello dei titoli di gruppo (predefinito `3`).

:::example {id="smart-components/list/group-key" label="File per gruppo"}
:::

### Intestazione di gruppo

`sf-group-heading` • classi utilizzabili senza JavaScript

L’intestazione di gruppo è condivisa da elenco, cronologia, pannello delle notifiche e feed di una conversazione. Per ottenere la stessa presentazione nel tuo markup puoi usare le classi seguenti:

- `sf-group-heading` — titolo in grassetto della stessa misura del testo delle righe. Una data secondaria può usare `sf-group-heading-date`. Lo spazio superiore è omesso per il primo gruppo.
- `sf-group-heading--size-1/2` e `sf-group-heading--size-2` — adattano il titolo alla misura delle righe e mostrano la data una misura più piccola.
- `sf-group-heading--sticky` — mantiene visibile il titolo mentre l’elenco scorre.
- `sf-group-heading--divider` — separatore tra giorni in una conversazione, con il testo centrato tra due linee sottili e `role="separator"`.

Per un’intestazione personalizzata assegna `role="heading"` e il valore di `aria-level` appropriato alla struttura della pagina.

:::example {id="smart-components/list/group-heading" label="Intestazione di gruppo con classi"}
:::

### Dimensioni

`size` • predefinito: `1` • [attributi](#attributi)

`size` determina la misura delle righe secondo la stessa scala di sf-list-item: `1/2`, `1` (predefinito) o `2`. Il pulsante ⋯ e il campo di modifica del nome usano la stessa misura.

:::example {id="smart-components/list/sizes" label="Misure 1/2, 1 e 2"}
:::

## Stati

### Caricamento

`loading` • [attributi](#attributi)

Imposta `loading` mentre attendi la prima pagina. Appaiono segnaposto delle stesse dimensioni delle righe.

:::example {id="smart-components/list/state-loading" label="Elenco durante il caricamento"}
:::

### Elenco vuoto

`empty-text` • [attributi](#attributi)

Senza righe compare lo [stato vuoto](/it/smart/feedback/empty-state/). Il titolo è definito da `empty-text`; in italiano il valore predefinito è «Ancora niente».

:::example {id="smart-components/list/state-empty" label="Nessun messaggio"}
:::

### Errore di caricamento

`loadFailed()` • `sf-list-retry` • [riferimento](#metodi)

Se la prima pagina non arriva, l’elenco non mostra lo stato vuoto ma un
errore: «Impossibile caricare l’elenco» con il pulsante «Riprova» (`kind: 'error'`),
«Accesso negato» senza nuovo tentativo (`no-access`) oppure la frase dell’host
(`refused`). «Riprova» mostra di nuovo il caricamento e invia `sf-list-retry`;
il successivo `setItems` rimuove l’errore.

:::example {id="smart-components/list/state-failed" label="Errore con nuovo tentativo e accesso negato"}
:::

## Comportamento

### Dati da una sorgente

`data-sf-source` • `data-sf-fields`

Con l’attributo `data-sf-source` l’elenco legge da solo una sorgente sul
server: mostra il caricamento, le righe, lo stato vuoto o un errore con
«Riprova» e ripete la lettura da solo. Quale campo del record diventa titolo,
indirizzo e immagine lo decidono i ruoli della sorgente, e `data-sf-fields` li
ridefinisce. `sf-pagination` con `data-sf-for` accanto sfoglia la stessa
sorgente. Per i dettagli vedi
[Dati di pagina](/it/guide/smart-components/data/#dati-di-pagina-data-sf-source).

Il server può stampare la prima risposta direttamente nell’elenco con
un’isola `data-sf-data`: in questo caso l’elenco mostra subito le righe e non
invia la prima richiesta.

```html
<sf-list label="Messaggi" data-sf-source="letters" data-sf-endpoint="/data">
  <script type="application/json" data-sf-data>
    {"request_key": "sq1:…", "request": {"format": "sf.data/1.0", "op": "read", "source": "letters"},
     "response": {"format": "sf.data/1.0", "answer": "applied", "locale": "ru",
       "records": [{"id": "m1", "subject": "Fattura di dicembre", "from": "Contabilità"}],
       "schema": {"revision": "s1", "fields": {"subject": {"type": "string"}, "from": {"type": "string"}}},
       "view": {"title_field": "subject", "columns": [{"field": "from", "role": "caption"}]},
       "page": {"size": 20, "has_more": false}, "echo": {"page": {"size": 20}},
       "cache": {"key": "sd1:…", "tags": ["src:letters"], "scope": "public"}}}
  </script>
</sf-list>
```

### Riga aperta

Un clic o Invio su una riga emettono `sf-list-open` con `{id, trigger}`, dove `trigger` è `pointer` o `keyboard`. L’applicazione apre la riga e assegna il suo id a `selected`. Quella riga riceve `aria-current` e viene evidenziata.

```js
list.addEventListener('sf-list-open', (event) => {
  openLetter(event.detail.id);
  list.selected = event.detail.id;
});
```

Apri un messaggio con un clic o raggiungilo con le frecce e premi Invio. Nel registro compare sf-list-open e la riga risulta aperta.

:::example {id="smart-components/list/open" label="Messaggio aperto" preview=sandbox log="sf-list-open" log_console=true log_open=false}
:::

### Azioni sulla riga

Assegna ad `actions` le azioni del menu condiviso dall’intero elenco: `[{id, text, icon?, destructive?}]`. Con `renamable` la prima voce è «Rinomina». Quando l’utente sceglie un’azione, il componente emette `sf-list-apply` con `{action, scope: "entry", ids}`. Dopo aver eliminato un elemento, chiama `detach(id)` per rimuovere la riga e spostare il focus su quella adiacente.

Apri ⋯ sulla riga o premi Maiusc+F10 e scegli «Elimina»: la pagina rimuove la riga.

:::example {id="smart-components/list/actions" label="Azioni sui file" preview=sandbox log="sf-list-apply" log_console=true log_open=false}
:::

### Rinominare una riga

Con `renamable` puoi cambiare nome sul posto. F2 o il comando del menu aprono il campo. Invio salva ed Escape annulla. Il nuovo nome compare subito e viene trasmesso da `sf-list-rename` in `{id, text}`. Annullando l’evento ripristini il nome precedente. Se il salvataggio fallisce successivamente, ripristinalo con `upsert()`.

Seleziona una cartella e premi F2. Nell’esempio un nome vuoto ripristina quello precedente.

:::example {id="smart-components/list/rename" label="Rinominare una cartella" preview=sandbox log="sf-list-rename" log_console=true log_open=false}
:::

### Pagina successiva

Dopo l’elenco inserisci la [paginazione](/it/smart/navigation/pagination/#caricare-altri-elementi) `sf-pagination` con `appearance="more"`. Mostra un pulsante e un riepilogo («40 di 240 mostrati»). Puoi chiedere altri dati su richiesta o durante lo scorrimento, con `load="button"` o `load="auto"`. A `sf-pagination-load-more` aggiungi il nuovo blocco con `appendItems({items})` e aggiorna `current` sulla paginazione.

:::example {id="smart-components/list/more" label="Versioni" log="sf-pagination-load-more" log_open=false}
:::

### Metodi

Ogni metodo restituisce un esito: `{outcome: "applied"}` oppure `{outcome: "refused", reason}`.

| Metodo | Funzione |
|:---|:---|
| `setItems({items, options: {hasMore}})` | Sostituisce le righe, indica se ne restano altre e termina il caricamento della pagina. |
| `appendItems({items, options: {hasMore}})` | Aggiunge il blocco successivo dopo le righe visibili. |
| `upsert({item})` | Inserisce una riga in cima o aggiorna quella esistente al suo posto. |
| `detach(id)` | Rimuove una riga. |
| `rename(id)` | Avvia la modifica del nome come F2. Possibili motivi di rifiuto: not-renamable, unknown e disabled. |
| `openMenu(id)` | Apre le azioni come ⋯ o Maiusc+F10. Può rifiutare con no-actions o unknown. |

## Accessibilità

- L’intero elenco occupa una sola posizione nella sequenza di Tab: l’ultima riga attiva, altrimenti quella aperta o la prima. Frecce, Home e Fine attraversano tutti i gruppi. Invio apre la riga.
- Maiusc+F10 o il tasto Menu aprono le azioni della riga. Il pulsante ⋯ è attivabile con il puntatore e non aggiunge una posizione nella sequenza di Tab.
- F2 porta il focus sul campo del nome. Dopo Invio o Escape il focus torna sulla riga.
- Senza gruppi, l’elenco prende il nome da label, per impostazione predefinita «Elenco». Con i gruppi, il contenitore è un gruppo identificato da label e ogni elenco è identificato dalla propria intestazione.
- La riga aperta è evidenziata e contrassegnata da aria-current.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `selected` | stringa | vuoto | — | Id della riga aperta, evidenziata e contrassegnata da aria-current. L’applicazione imposta il valore alla ricezione di sf-list-open. |
| `group-by` | stringa | `none` | `none`, `day`, `key` | Con none l’elenco è unico, con day si raggruppa per giorno nel fuso del lettore, con key si usa il gruppo di ogni riga nell’ordine di groups. |
| `selection` | stringa | `none` | `none`, `many` | Con many le caselle all’inizio delle righe compaiono al focus o al passaggio del puntatore. Dopo la prima selezione rimangono visibili su tutte le righe. Un clic seleziona, Invio apre, Maiusc seleziona un intervallo, la barra spaziatrice seleziona la riga attiva e una pressione prolungata seleziona su telefono. Il menu resta su ⋯. In fondo sf-bulk-actions mostra selection-actions; × o Escape annullano la selezione. Lo stato è disponibile in chosen e nell’evento sf-list-select. |
| `renamable` | booleano | falso | — | Consente di rinominare con F2 o «Rinomina». L’evento sf-list-rename contiene id e text. |
| `loading` | booleano | falso | — | Mostra tre righe segnaposto all’altezza delle righe reali. Dopo il primo caricamento ricorda la forma delle righe mostrate, compreso l’eventuale spazio di icone o avatar; per le parole usa le barre animate del core (C130, C136, C148 (1)). |
| `leading` | stringa | `auto` | `auto`, `none`, `icon`, `avatar` | Spazio iniziale del segnaposto. auto usa la forma delle righe già mostrate o nessuno spazio al primo caricamento. icon riserva un quadrato alto quanto la riga con angoli da controllo. avatar usa il blocco di sf-avatar della misura dell’elenco: alto quanto un controllo per due righe di testo o quanto una riga per il testo singolo. none elimina lo spazio. L’attributo agisce solo sui segnaposto (C130, C148 (1)). |
| `lines` | stringa | `auto` | `auto`, `1`, `2` | Numero di righe di testo dei segnaposto. auto segue i dati precedenti o inizialmente riserva spazio per il testo secondario. 1 riserva una sola riga e allinea l’avatar al testo. 2 riserva anche il testo secondario e usa un avatar alto quanto un controllo. Non modifica le righe reali (C130). |
| `size` | stringa | `1` | `1/2`, `1`, `2` | Misura delle righe, del pulsante ⋯ e del campo per il nuovo nome. |
| `no-wrap` | booleano | falso | — | Compatibilità: assegna al title il testo completo anche se la riga non è troncata. Titolo e testo secondario restano su una riga ciascuno, con puntini di sospensione. Se troncato, il testo completo è disponibile come suggerimento e al lettore di schermo (C148 (5)). |
| `divided` | booleano | falso | — | Linea rientrata tra le righe di un gruppo, dal testo fino al bordo sotto ⋯. Non compare dopo l’ultima riga. Senza divided i gruppi si distinguono tramite i titoli (C148 (4), C40). |
| `time-format` | stringa | `none` | `none`, `auto`, `relative`, `exact` | Ora ricavata da date nella colonna finale di sf-list-item, sulla riga del titolo sopra a conteggio e icona. Usa sf-time senza ulteriore focus né suggerimento. Il testo è secondario, principale per una riga non letta. none nasconde l’ora. auto mostra l’orario sotto un’intestazione giornaliera, altrimenti usa il formato automatico di sf-time. relative mostra sempre un tempo relativo. exact mostra l’ora nei gruppi giornalieri e data e ora altrove (C40, C148 (2)). |
| `label` | stringa | — | — | Nome accessibile. Predefinito italiano: «Elenco». |
| `heading-level` | intero | `3` | da 2 a 6 | Livello semantico delle intestazioni dei gruppi. |
| `sticky-headings` | booleano | falso | — | Mantiene visibili le intestazioni su uno sfondo opaco durante lo scorrimento. |
| `rows-window` | stringa | `auto` | `auto`, `off` | Con auto tutte le voci restano nel DOM sotto la soglia predefinita di 1.000, contando anche le intestazioni. Da 100 voci usa content-visibility per consentire ricerca nella pagina e stampa. Alla soglia rows-window-from rende solo le voci visibili e due elementi spaziatori. Con off tutte le righe restano sempre nel DOM. |
| `rows-window-from` | numero | `1000` | — | Numero di voci a partire dal quale auto applica la finestra di rendering. Accetta un intero positivo, predefinito 1.000. |
| `accept-files` | booleano | falso | — | Accetta file trascinati dal computer sull’intera area. Durante il trascinamento compare il messaggio «Rilascia per caricare in …». Il rilascio emette sf-list-attach: il trasferimento spetta alla pagina. |
| `empty-text` | stringa | — | — | Titolo dello stato vuoto sf-empty-state di tipo no-data. Lo slot empty sostituisce l’intero stato. |
| `items` | elenco di oggetti | `[]` | — | Righe nell’ordine fornito dall’applicazione: `{id, text, supporting?, icon?, avatar?, date?, group?, count?, badge?, pinned?, disabled?, actions?}`. |
| `groups` | elenco | `[]` | — | Gruppi ordinati per group-by="key", in forma `[{key, text}]`. Le chiavi sconosciute seguono i gruppi definiti e usano la chiave come titolo. |
| `actions` | elenco | `[]` | — | Azioni nel menu della riga dopo «Rinomina»: `[{id, text, icon?, destructive?}]`. L’azione scelta emette sf-list-apply con scope entry. |
| `selection-actions` | elenco | `[]` | — | Con selezione multipla, azioni per sf-bulk-actions nella forma `[{id, text, icon?, status?, confirm?, undo?}]`. Fino a tre sono pulsanti, le altre stanno in ⋯. L’azione distruttiva è ultima e chiede conferma. La scelta emette sf-list-apply con scope selection e gli id selezionati. |
| `chosen` | elenco | `[]` | — | Id delle righe selezionate in ordine di elenco. Puoi assegnare un elenco di id per selezionarle. Le righe rimosse escono anche dalla selezione. selected indica invece la singola riga aperta. |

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
| `setItems(args: object)` | oggetto | Sostituisce le righe, imposta la disponibilità del blocco successivo e chiude la richiesta in corso. |
| `appendItems(args: object)` | oggetto | Aggiunge le nuove righe in coda e chiude la richiesta in corso. |
| `upsert(args: object)` | oggetto | Inserisce una nuova riga in testa o aggiorna quella esistente sul posto. |
| `detach(args: object\|string)` | oggetto | Rimuove una riga e sposta il focus su quella adiacente. |
| `rename(args: object\|string)` | oggetto | Avvia la modifica del nome come F2. |
| `openMenu(args: object\|string)` | oggetto | Apre il menu della riga come ⋯ o Maiusc+F10. |
| `loadFailed(args: object)` | oggetto | La prima lettura non è riuscita e non c’è nulla da mostrare: al posto dello stato vuoto compare un errore, come in sf-search (sf-empty-state). `error`: sorgente non disponibile, «Riprova» invia `retry`; `no-access`: accesso negato; `refused`: frase dell’host (`text`), nulla da premere. Il successivo `set-items` lo rimuove. La sorgente sf.data (`data-sf-source`) lo chiama da sola. |
| `clearSelection()` | oggetto | Annulla la selezione multipla ed emette sf-list-select. Restituisce empty se non c’erano righe selezionate. |
| `toggleChosen(args: object)` | oggetto | Alterna la selezione di una riga. Con range seleziona l’intervallo dall’ultima riga attivata. Rifiuta la richiesta se selection è diverso da many o se la riga è sconosciuta o disabilitata. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-list-open` | `{ id: any, trigger: "pointer" \| "keyboard" }` | Alla richiesta di apertura tramite clic o Invio. L’applicazione apre la riga e aggiorna selected. |
| `sf-list-apply` | `{ action: string, scope: "entry" \| "selection", ids: array }` | Alla scelta di un’azione della riga (scope entry) o della selezione multipla (scope selection). ids identifica i destinatari. |
| `sf-list-rename` | `{ id: any, text: string }` | Appena la riga viene rinominata. Annulla l’evento per ripristinare il nome precedente. |
| `sf-list-retry` | oggetto vuoto | «Riprova» nell’errore (`load-failed error`; vocabolario §5, `retry`): il componente mostra l’indicatore di caricamento e l’host ripete la stessa richiesta (la sorgente sf.data lo fa da sola). Annullare l’evento lascia l’errore. |
| `sf-list-attach` | `{ files: array, skipped: array }` | Quando vengono rilasciati file sopra l’elenco con accept-files. files contiene i file e skipped le cartelle ignorate. L’applicazione gestisce il caricamento. |
| `sf-list-select` | `{ chosen: array, count: number, total: number }` | Al cambio della selezione multipla: identificatori selezionati, conteggio della selezione e numero complessivo di righe. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-list>`, contratto `smart.list`, versione `1.27.0` |
| Distribuzione | Versione del Framework `ui-87018fb0417e` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Il server riserva un blocco con `data-sf-skeleton="block"`; il componente mostra i propri segnaposto durante il caricamento dei dati. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Elenco con nome accessibile. Usa Tab, frecce verticali, Home, Fine, Invio, F2, Maiusc+F10 o il tasto Menu. |
| Sorgente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list` |
| Regola delle classi | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list` |

## Vedi anche

- [Riga di elenco](/it/smart/content/list-item/) — struttura di una riga.
- [Feed](/it/smart/content/list-feed/) — flusso di voci da leggere.
- [Stato vuoto](/it/smart/feedback/empty-state/) — contenuto per un elenco senza righe.
- Ricette: [Primi passi](/it/recipes/progress/onboarding-checklist/), [Primo rendering](/it/recipes/progress/first-paint/), [Sezione vuota e prima azione](/it/recipes/progress/empty-state/), [Elenco dei record](/it/recipes/find/resource-list/), [Messaggi e conversazioni](/it/recipes/find/mail-chat-list/), [Elenco delle notifiche](/it/recipes/notify/notifications/) e [Eliminazione](/it/recipes/remove/delete/).
