---
title: "Feed"
description: "Colonna scorrevole con le voci più recenti in fondo, per conversazioni, commenti, cronologie e registri."
---

# Feed

:badge[sf-list-feed]{value=1.6.0 variant=outline scheme=on-surface size=1/2}

Un feed è una colonna scorrevole che colloca in fondo le voci più recenti: messaggi, commenti di un’attività, azioni, registri o aggiornamenti di un processo. La cronologia precedente viene aggiunta in alto mantenendo la posizione di lettura. Una nuova voce porta al fondo solo se il lettore si trovava già lì o se la voce è sua.

Per aprire, rinominare o eseguire altre azioni sulle singole righe usa un [elenco](/it/smart/content/list/). Il feed emette richieste come eventi. L’applicazione carica le voci, ne definisce i dati e decide come presentarle.

## Esempio

:::example {id="smart-components/list-feed/overview" label="Commenti" preview=sandbox log="sf-list-feed-load-more sf-list-feed-completed sf-list-feed-failed sf-list-feed-cancelled" log_console=true log_open=false}
:::

## Markup

Assegna un nome accessibile al feed e un’altezza al contenitore. Il feed ne occupa tutta l’altezza disponibile e scorre al suo interno:

```html
<div style="display: flex; flex-direction: column; block-size: 32rem">
  <sf-list-feed label="Commenti">
    <div slot="empty">Ancora nessun commento</div>
  </sf-list-feed>
</div>
```

```js
const feed = document.querySelector('sf-list-feed');
feed.setItems({items: await api.comments(taskId), options: {hasMore: true}});
```

Una voce è un oggetto di dati. Il feed legge `id` (chiave stabile obbligatoria), `author`, `own`, `growing`, `revision`, `wait` (`delayed`, `stopped`, `network`, `none`) ed `error` (`{reason, message}`). Per la presentazione e gli annunci predefiniti usa `author-name` e `text`. I campi aggiuntivi sono disponibili alla funzione di rendering dell’applicazione.

Quando non ci sono voci, lo slot `empty` prende il posto della colonna.

## Stati

### Feed vuoto

Inserisci il messaggio da mostrare al posto delle voci nello slot `empty`.

:::example {id="smart-components/list-feed/state-empty" label="Feed vuoto"}
:::

### Voce in aggiornamento

Per una risposta ricevuta in più parti, usa `growing: true` finché la scrittura è in corso. A ogni parte chiama `upsert()` con il testo aggiornato. Durante la composizione la voce espone `aria-busy` e non viene annunciata.

:::example {id="smart-components/list-feed/state-growing" label="Risposta in scrittura"}
:::

## Comportamento

### Dati da una sorgente

`data-sf-source` • `data-sf-fields`

Con l’attributo `data-sf-source` il feed legge da solo una sorgente sul server. Mentre la prima pagina è in arrivo, al posto dello stato vuoto si vede una riga con spinner «Caricamento voci». Se la lettura non riesce: «Impossibile caricare le voci» con «Riprova» (evento `sf-list-feed-retry`), «Accesso negato» oppure la frase del server; una risposta senza voci è il normale stato vuoto. Senza sorgente lo stesso si attiva con l’impostazione `loading` e il metodo `loadFailed()`. Per i dettagli vedi [Dati di pagina](/it/guide/smart-components/data/#dati-di-pagina-data-sf-source).

```html
<sf-list-feed label="Cronologia dell’ordine" data-sf-source="order-events" data-sf-endpoint="/data"></sf-list-feed>
```

### Cronologia precedente

Con `has-more` compare il pulsante «Mostra precedenti». Quando raggiungi l’inizio della colonna, il feed richiede una sola volta le voci precedenti emettendo `sf-list-feed-load-more` con `{direction: 'before', before}`, dove `before` è l’identificatore della prima voce visibile. Passa la risposta a `prependItems({items, options: {hasMore}})`: le voci vengono inserite in alto senza spostare il testo che stai leggendo. In caso di errore chiama `earlierFailed()` per riattivare il pulsante.

```js
feed.addEventListener('sf-list-feed-load-more', async (event) => {
  const page = await api.comments(taskId, {before: event.detail.before});
  feed.prependItems({items: page.items, options: {hasMore: page.hasMore}});
});
```

### Voci nuove e aggiornate

Con `upsert({item})` aggiungi una voce in fondo o aggiorni quella esistente senza sostituirne l’elemento. Il focus di un pulsante interno rimane così al suo posto. Con `upsert({item: saved, options: {replaces: localKey}})` sostituisci la voce provvisoria con quella restituita dal server nella stessa posizione. Per confrontare due versioni con lo stesso `id`, `changes="content"` considera campi e `view` (predefinito); con `revision` l’applicazione incrementa il numero di revisione a ogni aggiornamento.

Il pulsante «Vai al più recente» scorre fino all’ultima voce e le assegna il focus. Da codice usa `scrollToLatest({options: {instant, focus}})`. Il metodo `isAtLatest()` indica se la fine del feed è visibile.

### Personalizzare le voci

Assegna alla proprietà `renderItem(entry, context)` una funzione che restituisca un nodo, una stringa (visualizzata come testo) o `null`. Il contesto comprende `view`, `previous`, `next`, `first` e `last` (estremi di una serie dello stesso autore), `own`, `growing`, `index`, `document` e `feed`. In assenza di una funzione, il feed scrive il nome dell’autore sopra la prima voce della serie e mostra il messaggio come testo semplice. L’applicazione che inserisce HTML ne gestisce sia il rendering sia la sanificazione.

:::example {id="smart-components/list-feed/custom-render" label="Presentazione personalizzata delle voci"}
:::

Per lo stile delle voci puoi usare `.sf-list-feed__item` con i modificatori `--own`, `--first` e `--last` (serie dello stesso autore) e `--end` (ultima voce del feed).

### Eventi dello streaming

Una nuova voce in streaming emette `sf-list-feed-begun`. Ogni aggiornamento visualizzato emette `sf-list-feed-chunk`. Alla fine viene emesso uno solo fra `sf-list-feed-completed`, `sf-list-feed-failed` (con `{id, reason, message}`) e `sf-list-feed-cancelled`. Con `cancel(id)` interrompi immediatamente la visualizzazione degli aggiornamenti. L’applicazione deve comunicare l’interruzione alla sorgente.

### Metodi

Tutti i metodi, tranne `isAtLatest()`, restituiscono un esito nella forma `{outcome: 'applied'}` oppure `{outcome: 'refused', reason}`.

| Metodo | Funzione |
|:---|:---|
| `setItems({items, options: {hasMore}})` | Sostituisce tutte le voci e mostra la fine del feed, senza annunciare il contenuto iniziale. |
| `prependItems({items, options: {hasMore}})` | Inserisce le voci precedenti in alto mantenendo la posizione di lettura e conclude la richiesta. |
| `upsert({item, view?, options: {replaces?}})` | Aggiunge una voce in fondo o la aggiorna nella stessa posizione; ripete il rendering solo se cambia il contenuto visualizzato. |
| `setView({id, view})` | Aggiorna i dati di `view` della voce già visibile. |
| `detach(id)` | Rimuove una voce e conclude il relativo streaming come annullato. Il metodo nativo `remove()` rimane disponibile. |
| `cancel(id)` | Interrompe subito la visualizzazione degli aggiornamenti e conclude lo streaming come annullato. |
| `redraw(id?)` | Ripete il rendering di una voce o di tutte, per esempio dopo una modifica dei dati utilizzati dalla funzione personalizzata. |
| `requestEarlier()` | Richiede la cronologia precedente come il pulsante o il raggiungimento dell’inizio. Fino alla conclusione della richiesta non ne avvia altre. Possibili rifiuti: `loading`, `no-more`, `prevented`. |
| `earlierFailed()` | Segnala che il caricamento della cronologia precedente non è riuscito e riabilita il pulsante. |
| `scrollToLatest({options: {instant, focus}})` | Scorre fino all’ultima voce e con `focus` le assegna il focus. |
| `announce(text)` | Annuncia il testo una volta tramite la regione live con priorità moderata, fino a 240 caratteri. |

## Accessibilità

- La regione scorrevole è raggiungibile con una sola pressione di `Tab`. Il nome proviene da `label` e in italiano il predefinito è «Feed».
- Al suo interno si trova un registro (`role="log"`) con `aria-live` disattivato. Una sola regione live con priorità moderata comunica gli aggiornamenti. Con `live="polite"` (predefinito) ogni voce completata da un altro autore viene annunciata una volta. Con `live="off"` gli annunci sono affidati all’applicazione tramite `announce()`. Puoi personalizzare la frase con `announceItem(entry, context)`.
- Con il focus su una voce, `↑` e `↓` raggiungono le voci adiacenti, `Home` ed `End` la prima e l’ultima caricate. Premendo `↑` sulla prima si richiede la cronologia precedente. I pulsanti interni conservano la propria tastiera.
- Lo scorrimento graduale rispetta `prefers-reduced-motion`.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `changes` | stringa | `content` | `content`, `revision` | Confronto fra due voci con lo stesso `id`. |
| `has-more` | booleano | falso | — | Indica la disponibilità di cronologia precedente. Mostra il pulsante e consente di richiedere altre voci raggiungendo l’inizio. |
| `loading` | sì/no | no | — | Prima pagina in arrivo: al posto dello stato vuoto, sf-empty-state processing inline, uno spinner e «Caricamento voci» (`loading-text`), e mai «Ancora nessuna voce». Termina con `set-items` e `load-failed`. |
| `label` | stringa | — | — | Nome accessibile della regione. Se vuoto usa la dicitura nella lingua della pagina. |
| `live` | stringa | `polite` | `polite`, `off` | Con `polite` una voce completata di un altro autore viene annunciata una volta. Con `off` l’applicazione può annunciarla tramite `announce()`. |
| `items` | elenco: oggetto | `[]` | — | Voci in ordine di visualizzazione, dalle meno recenti alle più recenti. Ciascuna deve avere un `id`. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | `default` | Nome del modello di rendering. Quello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento disegnato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento disegnato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Restituisce | Funzione |
|:---|:---|:---|
| `setItems(args: object)` | oggetto | Sostituisce tutte le voci e mostra la fine del feed, senza annunciare il contenuto iniziale. |
| `prependItems(args: object)` | oggetto | Inserisce le voci precedenti in alto mantenendo la posizione di lettura e conclude la richiesta. |
| `upsert(args: object)` | oggetto | Aggiunge una voce in fondo o la aggiorna nella stessa posizione; ripete il rendering solo se cambia il contenuto visualizzato. |
| `setView(args: object)` | oggetto | Aggiorna i dati di `view` della voce già visibile. |
| `detach(args: object\|string)` | oggetto | Rimuove una voce e conclude il relativo streaming come annullato. Il metodo nativo `remove()` rimane disponibile. |
| `cancel(args: object\|string)` | oggetto | Interrompe subito la visualizzazione degli aggiornamenti e conclude lo streaming come annullato. |
| `redraw(args?: object\|string)` | oggetto | Ripete il rendering di una voce o di tutte, per esempio dopo una modifica dei dati utilizzati dalla funzione personalizzata. |
| `requestEarlier()` | oggetto | Richiede la cronologia precedente come il pulsante o il raggiungimento dell’inizio. Fino alla conclusione della richiesta non ne avvia altre. Possibili rifiuti: `loading`, `no-more`, `prevented`. |
| `earlierFailed()` | oggetto | Segnala che il caricamento della cronologia precedente non è riuscito e riabilita il pulsante. |
| `loadFailed(args: object)` | oggetto | La prima lettura non è riuscita e non c’è nulla da mostrare: al posto dello stato vuoto compare un errore, come in sf-search (sf-empty-state). `error`: sorgente non disponibile, «Riprova» invia `retry`; `no-access`: accesso negato; `refused`: frase dell’host (`text`), nulla da premere. Il successivo `set-items` lo rimuove. La sorgente sf.data (`data-sf-source`) lo chiama da sola. |
| `scrollToLatest(args?: object)` | oggetto | Scorre fino all’ultima voce e con `focus` le assegna il focus. |
| `announce(args: object\|string)` | oggetto | Annuncia il testo una volta tramite la regione live con priorità moderata, fino a 240 caratteri. |
| `isAtLatest()` | booleano | Indica se la fine del feed è visibile. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-list-feed-load-more` | `{ direction?: any, before: any }` | Il feed richiede la cronologia precedente con `direction: "before"` e l’identificatore iniziale. Annullare l’evento equivale a chiamare `earlierFailed()`. |
| `sf-list-feed-retry` | oggetto vuoto | «Riprova» nell’errore (`load-failed error`; vocabolario §5, `retry`): il componente mostra l’indicatore di caricamento e l’host ripete la stessa richiesta (la sorgente sf.data lo fa da sola). Annullare l’evento lascia l’errore. |
| `sf-list-feed-begun` | `{ id: any }` | È arrivata una voce in streaming. |
| `sf-list-feed-chunk` | `{ id: any, revision?: string }` | Il contenuto in streaming è stato aggiornato e visualizzato nella stessa posizione. |
| `sf-list-feed-completed` | `{ id: any }` | Il messaggio è stato completato. |
| `sf-list-feed-failed` | `{ id: any, reason: string, message: string }` | Lo streaming è terminato con un errore. L’evento contiene identificatore, motivo e messaggio. |
| `sf-list-feed-cancelled` | `{ id: any }` | Lo streaming è stato annullato con `cancel`, con l’interruzione dell’attesa, con la rimozione della voce o con la sostituzione dell’intero feed. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-list-feed>`, contratto `smart.list-feed`, versione `1.6.0` |
| Distribuzione | Versione del Framework `ui-87018fb0417e` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Regione della pagina con nome assegnato dal componente. Si usa con Tab, Invio, barra spaziatrice, ↑, ↓, Home ed End. |
| Sorgente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list-feed` |
| Regola delle classi | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list-feed` |

## Vedi anche

- [Elenco](/it/smart/content/list/) — per eseguire azioni sulle righe.
- [Posizione di lettura](/it/guide/functions/screen/reading-position/) — il feed usa `SF.readingPosition` per mantenere la posizione.
- Ricetta: [Elenco di email e conversazioni](/it/recipes/find/mail-chat-list/).
