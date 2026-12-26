---
title: "Ricerca nel sito"
description: "Apre una finestra con ricerca, filtri, risultati e azioni rapide tramite un pulsante nell’intestazione o una scorciatoia da tastiera."
---

# Ricerca nel sito

:badge[sf-search]{value=1.14.0 variant=outline scheme=on-surface size=1/2}

La ricerca nel sito si apre dal pulsante nell’intestazione o con Comando/Ctrl+K e /. Mostra un campo arrotondato e i risultati su uno sfondo leggermente oscurato. Su telefono occupa tutto lo schermo con il campo in alto e un pulsante Indietro. Il sito fornisce i risultati tramite un indice JSON, una funzione o una sorgente collegata.

## Esempio

:::example {id="smart-components/search/overview" label="Pulsante di ricerca"}
:::

## Markup

Inserisci in `<sf-search>` il pulsante di apertura e fornisci una sorgente con `index` o `provider`:

```html
<sf-search index="/search-index.json">
  <sf-button icon-start="search" text="Cerca" appearance="tonal" scheme="on-surface" radius="rounded"></sf-button>
</sf-search>
```

- Gli elementi figli senza attributo slot (slot trigger) aprono la finestra al clic. Il pulsante appartiene al markup della pagina: l’intestazione conserva il proprio aspetto anche prima del caricamento del codice.
- Con `for` puoi indicare l’id di uno o più pulsanti esterni, separati da spazi.
- `index` è l’URL di un indice statico. `provider` è la funzione che risponde alla ricerca. Vedi [Dati](#dati).

Pulsante di apertura in un altro punto della pagina:

```html
<sf-button-icon id="search-button" icon="search" aria-label="Cerca"></sf-button-icon>
<sf-search for="search-button" index="/search-index.json"></sf-search>
```

## Varianti

### Pulsante con l’aspetto di un campo

Un [pulsante](/it/smart/actions/buttons/) con schema `on-surface-variant`, etichetta all’inizio (`text-position="start"`) e scorciatoia alla fine (`shortcut="mod+k"`) ha l’aspetto di un campo di ricerca.

:::example {id="smart-components/search/field" label="Pulsante con aspetto di campo"}
:::

### Icona su schermi stretti

Un pulsante con sola icona occupa meno spazio nell’intestazione del telefono. Usa `keys="false"` per nascondere la guida ai tasti in fondo e `popular="false"` per nascondere le ricerche frequenti.

:::example {id="smart-components/search/icon" label="Icona"}
:::

### Solo risultati

I blocchi della finestra sono configurabili e attivi per impostazione predefinita. Per un sito piccolo puoi nascondere filtri (`scopes`), ricerche recenti (`recent`), azioni rapide (`actions`) e percorso dei risultati (`path`).

:::example {id="smart-components/search/quiet" label="Solo risultati"}
:::

### Sorgente collegata

Una sorgente può dichiarare le funzioni che supporta. Nell’esempio abilita il suggerimento «Forse cercavi…?» e il pannello di anteprima. Usa il controllo di anteprima responsiva per provare la finestra a più larghezze. Vedi [Collegare una sorgente di risultati](#collegare-una-sorgente-di-risultati).

:::example {id="smart-components/search/host" label="Sorgente collegata"}
:::

## Comportamento

### Contenuto della finestra

La finestra è una superficie arrotondata con ombra sopra uno sfondo oscurato. Il campo occupa l’intestazione, senza bordo proprio e con un divisore sotto. Seguono filtri e risultati; dopo il primo uso delle frecce compaiono i suggerimenti da tastiera. Ogni riga porta un’icona di 20 px o un [avatar](/it/smart/content/avatars/) di misura 1/2 per una persona. Tipo e orario stanno alla fine. Il testo corrispondente alla query è in grassetto senza sfondo.

Quando il campo è vuoto sono disponibili ricerche recenti, ricerche frequenti e azioni rapide. Dopo la digitazione compaiono i filtri, seguiti dai risultati raggruppati.

| Impostazione | Contenuto |
|:---|:---|
| `scopes` | Filtri: «Tutto» seguito dai gruppi con il rispettivo conteggio. |
| `recent` | Query recenti con rimozione individuale e comando «Cancella». |
| `popular` | Query frequenti nel campo vuoto e sotto un risultato vuoto. |
| `actions` | Comandi rapidi con la scorciatoia da tastiera. |
| `path` | Percorso sotto il titolo del risultato. |
| `keys` | Guida ai tasti: frecce per scegliere, Invio per aprire, Escape per cancellare o chiudere. |

Durante la ricerca i risultati precedenti restano visibili con minore enfasi. Dopo un secondo compare «Ricerca…» con un indicatore; una risposta rapida li sostituisce subito. Una risposta vuota mostra «Nessun risultato per …» e propone ricerche frequenti. Una sorgente indisponibile permette di riprovare. Un rifiuto per mancanza di permessi mostra il relativo messaggio.

Apri la ricerca nell’esempio e digita una parola: «медленно» risponde dopo tre
secondi, «пусто» non trova nulla, «ошибка» mostra una sorgente non disponibile
con «Riprova», «закрыто» mostra lo stato «accesso negato». Il registro mostra
ogni richiesta alla sorgente e la sua risposta.

:::example {id="smart-components/search/states" label="Attesa, risposta vuota ed errore" preview=sandbox log="sf-search-intent" log_console=true log_open=false}
:::

Sotto 60rem, su telefono o in un contenitore stretto, la finestra occupa tutto lo spazio e mostra «Indietro» accanto al campo.

### Dati

`index` è l’URL di un file JSON. La sorgente integrata lo legge una sola volta e cerca tutte le parole della query tra titolo, percorso e testo, senza distinguere maiuscole e minuscole. Vengono prima i titoli che iniziano con la query, poi quelli che la contengono, infine gli altri risultati.

```json
{
  "groups": [
    {"id": "pages", "label": "Pagine"},
    {"id": "components", "label": "Componenti"},
    {"id": "actions", "label": "Azioni"}
  ],
  "popular": ["tabella", "tema", "pulsante"],
  "items": [
    {"group": "pages", "title": "Tabella con bordo", "path": "Utilità › Tabelle", "href": "/it/utilities/", "icon": "table", "text": "bordo scorrimento"},
    {"group": "components", "title": "sf-button", "path": "Componente Smart", "href": "/it/smart/actions/buttons/", "icon": "widgets"},
    {"group": "actions", "title": "Cambia tema", "path": "Comando", "action": "theme", "icon": "contrast", "shortcut": "⇧⌘L"}
  ]
}
```

Come indice puoi fornire anche un semplice array di record. Il campo `url` è accettato come `href`. Il percorso può essere un elenco: le parti vengono unite con ›.

La proprietà `provider` accetta una funzione, normalmente asincrona, che risponde alla query. Gli esempi della pagina usano questo metodo.

```js
document.querySelector('sf-search').provider = async (query, {scope, signal}) => {
  const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`, {signal});
  return response.json(); // {groups, items, popular}
};
```

- All’apertura la funzione riceve una query vuota. Rispondi con le azioni rapide (elementi con action) e con popular.
- Dopo la digitazione viene chiamata con una pausa di 120 ms; la richiesta precedente viene annullata tramite signal.
- scope indica il filtro scelto. Restituisci comunque tutti i gruppi per mantenere corretti i conteggi. Il componente applica il filtro.
- Ogni risultato può avere id, group, title, path, href o action, icon (Material Symbols), shortcut e text. Il testo serve all’indice statico per cercare e non è visualizzato.

### Ricerca da una sorgente dati

`data-sf-source` • `data-sf-fields` • `data-sf-scope-field` • `data-sf-more`

Con l’attributo `data-sf-source` la ricerca interroga da sola una sorgente sul server, se la pagina non ha collegato una propria porta: le parole vengono inviate come query di ricerca, i record diventano risultati secondo i ruoli della sorgente, `data-sf-scope-field` indica il campo dei gruppi filtro (se la sorgente supporta `aggregate`) e `data-sf-more` l’indirizzo della pagina con tutti i risultati. La sorgente salva le ricerche recenti nelle impostazioni personali, se supporta `settings`. Questa ricerca non offre ricerche frequenti, correzione dei refusi, anteprima e comandi. Per i dettagli vedi [Ricerca dalla sorgente](/it/guide/smart-components/data/#ricerca-dalla-sorgente).

```html
<sf-search data-sf-source="site-search" data-sf-endpoint="/data"
           data-sf-scope-field="section" data-sf-more="/search/"></sf-search>
```

### Collegare una sorgente di risultati

La ricerca comunica tramite la porta `simai.search-port` versione 1.0.0. Le sorgenti integrate index e provider usano la stessa interfaccia. Per collegare un servizio del server usa `connectPort`: la sorgente collegata ha la precedenza su entrambe.

Prova l’esempio della [sorgente collegata](#sorgente-collegata).

```js
search.connectPort({
  port: 'simai.search-port',
  version: '1.0.0',
  capabilities: ['scopes', 'recent', 'popular', 'actions', 'preview', 'spelling'],
  async raise(intent, payload, {signal} = {}) {
    if (intent === 'query.change') {
      const data = await askServer(payload, signal);
      return {answer: 'applied', sequence: payload.sequence, data};
    }
    return {answer: 'unavailable', reason: 'intent-unknown'};
  },
});
```

`raise` restituisce `{answer, reason?, text?, data?, sequence?}`, dove answer può essere applied, refused o unavailable. Le letture query.change e result.preview hanno un proprio sequence che permette di scartare risposte superate. L’evento sf-search-intent registra ogni richiesta e risposta.

| Richiesta | Quando | Funzione richiesta |
| --- | --- | --- |
| `query.change` | Digitazione, filtro, scelta di una query, correzione o query vuota all’apertura. | Nessuna. |
| `result.open` | Apertura di una pagina. Se rifiutata, la finestra rimane aperta e indica il motivo. | Nessuna. |
| `action.run` | Scelta di un comando. | `actions` |
| `recent.forget`, `recent.clear` | Rimozione di una ricerca o cancellazione della cronologia. | `recent` |
| `result.preview` | Il risultato è attivo e vi è spazio per il pannello. | `preview` |

La sorgente dichiara quali funzioni supporta e la pagina sceglie quelle da usare. Un blocco compare solo se la funzione è dichiarata e la sua impostazione è attiva.

Anteprima e suggerimenti ortografici dipendono rispettivamente dalle funzioni preview e spelling dichiarate dalla sorgente. L’anteprima richiede una finestra larga almeno 60rem e aumenta la larghezza della ricerca. La correzione è una proposta: selezionandola si avvia una nuova query.

| Sorgente | Funzioni dichiarate | Salvataggio delle ricerche recenti |
| --- | --- | --- |
| `index` | `scopes`, `recent`, `popular`, `actions` | Preferenze dell’utente. |
| `provider` | `scopes`, `recent`, `popular`, `actions` | Preferenze dell’utente. |
| Nessuna delle due | Solo campo, risultati e tastiera. | Nessuno. |
| Sorgente collegata | Le funzioni dichiarate dalla sorgente. | Gestito dalla sorgente; recent-key non viene letto. |

### Scelta di un risultato

Invio apre il risultato attivo; il clic apre la riga indicata. La finestra si chiude, la query viene registrata tra le recenti e la pagina riceve `sf-search-navigate` con `{id, href, action, query, group}`. Se l’evento prosegue, il browser segue href. Un risultato di tipo comando contiene action senza href e deve essere gestito dalla pagina. Gli esempi annullano la navigazione e mostrano la scelta sotto il pulsante.

```js
search.addEventListener('sf-search-navigate', (event) => {
  if (event.detail.action === 'theme') {
    event.preventDefault();
    toggleTheme();
  }
});
```

### Scorciatoie di apertura

In `shortcut` elenca le scorciatoie separate da spazi. `mod` indica Comando su Mac e Ctrl sugli altri sistemi. Un carattere singolo come / agisce solo fuori dai campi di testo. Il valore predefinito è `mod+k /`; un valore vuoto disabilita le scorciatoie. Con più ricerche nella stessa pagina scegli scorciatoie diverse. Negli esempi sono disabilitate per lasciare attiva la ricerca della documentazione.

### Ricerche recenti

Una query entra nella cronologia quando si apre uno dei suoi risultati. Le sorgenti integrate usano `SF.Preferences` e la chiave `sf-search/<recent-key>`, con recent-key pari a site per impostazione predefinita. Nel browser il valore risiede in localStorage sotto `sf-pref:sf-search/site`; un’applicazione con preferenze lato server può conservarlo sul server. Assegna una chiave distinta a ciascuna ricerca. Con chiave vuota o archiviazione del browser disabilitata, la cronologia dura quanto la pagina.

### Finestra e livelli

La ricerca condivide i livelli sovrapposti SIMAI Framework con la [finestra modale](/it/smart/overlays/modal/) e il [pannello laterale](/it/smart/overlays/drawer/). Solo il livello superiore riceve Escape e Tab; la pagina sottostante non scorre. In un elemento con `[data-sf-overlay-container]` la ricerca rimane al suo interno senza bloccare l’intera pagina, come negli esempi.

Da codice puoi usare `open()`, `close({reason})` e `toggle()`. Puoi annullare sf-search-open e sf-search-close. Gli eventi sf-search-opened e sf-search-closed confermano il cambio. Il motivo di chiusura è disponibile in detail.reason.

### Aspetto

| Variabile | Funzione |
|:---|:---|
| `--sf-search-inline-size` | Larghezza della finestra: 36rem o 48rem con anteprima. |
| `--sf-search-inset-block-start` | Distanza dal bordo superiore della finestra del browser (4rem). |
| `--sf-search-background-color` | Sfondo della finestra. |
| `--sf-search-scrim-color` | Sfondo oscurato, normalmente quello comune alle finestre. |
| `--sf-search-mark-color` | Sfondo del testo corrispondente. Per impostazione predefinita il testo è in grassetto e non usa uno sfondo. |
| `--sf-search-radius` | Raggio della finestra. |
| `--sf-search-list-max-block-size` | Altezza massima dell’area dei risultati. |

I siti SIMAI usano i valori del Framework. Le variabili consentono di gestire l’aspetto a livello di tema o area.

## Accessibilità

- La finestra aperta è un dialogo modale identificato da label (in italiano «Ricerca nel sito»).
- Il campo è un combobox: le frecce cambiano il risultato attivo lasciando il focus nel campo. Una listbox contiene le opzioni raggruppate. Una regione live discreta annuncia il numero dei risultati.
- Il pulsante di apertura riceve aria-haspopup="dialog", aria-expanded, aria-controls quando la finestra è aperta e aria-keyshortcuts.
- La croce nel campo funziona come Escape: cancella la query e mantiene il focus, oppure chiude la finestra se il campo è vuoto. Anche lo sfondo chiude la finestra.

| Tasto | Funzione |
|:---|:---|
| `Command/Control+K`, `/` | Apre la finestra o seleziona la query quando è già aperta. |
| `↓` `↑` | Sposta la selezione. |
| `Enter` | Apre il risultato attivo o inserisce nel campo una query recente. |
| `Escape` | Cancella il testo; se il campo è vuoto chiude la finestra e restituisce il focus. |
| `Tab` | Scorre i controlli all’interno della finestra. |

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `index` | stringa | vuoto | — | URL dell’indice JSON statico: elenco di elementi o {groups, items, popular}. Viene letto una volta e consente una ricerca senza distinzione di maiuscole. Dichiara scopes, recent, popular e actions. Non viene letto quando esiste un provider o una sorgente collegata. |
| `for` | stringa | vuoto | — | Id di uno o più pulsanti esterni separati da spazi. |
| `shortcut` | stringa | `mod+k /` | — | Scorciatoie per aprire la finestra, separate da spazi. mod indica Comando o Ctrl. Un carattere singolo agisce solo fuori dai campi di testo. La stringa vuota disabilita le scorciatoie. |
| `label` | stringa | — | — | Nome accessibile del dialogo, per impostazione predefinita «Ricerca nel sito». |
| `placeholder` | stringa | — | — | Segnaposto del campo, per impostazione predefinita «Cerca nel sito». |
| `scopes` | booleano | vero | — | Mostra i filtri dei gruppi con conteggio sopra i risultati, con una sola scelta attiva. Richiede la funzione scopes della sorgente. |
| `recent` | booleano | vero | — | Mostra fino a cinque ricerche recenti e tre pagine aperte dalla ricerca, con comandi per cancellare una voce o tutta la cronologia. Richiede recent. |
| `recent-key` | stringa | `site` | — | Chiave delle preferenze usata dalle sorgenti integrate per la cronologia. Una sorgente collegata gestisce la propria cronologia. |
| `popular` | booleano | vero | — | Mostra le query frequenti nel campo vuoto e sotto un risultato vuoto, se la sorgente supporta popular. |
| `actions` | booleano | vero | — | Mostra risultati che eseguono un comando invece di aprire una pagina, con scorciatoia facoltativa. Richiede actions. |
| `path` | booleano | vero | — | Mostra il percorso sotto il titolo del risultato. È un’impostazione di presentazione della finestra. |
| `keys` | booleano | vero | — | Mostra la guida ai tasti dopo il primo uso delle frecce. Visualizza fino a tre indicazioni, due su schermi stretti e nessuna su touch. Non richiede una funzione della sorgente. |
| `provider` | oggetto | `null` | — | Funzione asincrona `(query, {scope, signal})` che restituisce groups, items e popular. Gli elementi possono includere id, group, title, path, href o action, icon e shortcut. La query vuota richiede comandi rapidi e ricerche frequenti. La sorgente integrata dichiara scopes, recent, popular e actions; una sorgente collegata tramite connectPort ha la precedenza. |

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
| `open()` | oggetto | Apre la finestra con il campo vuoto. Rifiuta se sf-search-open è annullato. |
| `close(args: object)` | oggetto | Chiude la finestra. Rifiuta se è già chiusa o se sf-search-close è annullato. |
| `toggle()` | oggetto | Alterna apertura e chiusura. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-search-open` | oggetto vuoto | Prima dell’apertura. La richiesta può essere annullata. |
| `sf-search-opened` | oggetto vuoto | Dopo l’apertura, quando il focus è nel campo. |
| `sf-search-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Prima della chiusura, con il motivo: comando di chiusura o Indietro, Escape, sfondo, annullamento o chiamata da codice. |
| `sf-search-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Dopo la chiusura con il relativo motivo. |
| `sf-search-navigate` | `{ id: string, href: string, action: string, query: string, group: string }` | Alla scelta del risultato tramite Invio o clic. La query viene registrata e la finestra si chiude. Annulla l’evento per gestire una navigazione o un comando. Un comando porta action senza href. |
| `sf-search-intent` | `{ intent: "query.change" \| "result.open" \| "result.preview" \| "action.run" \| "recent.forget" \| "recent.clear", payload: object, answer: object }` | Dopo ogni scambio con simai.search-port. Contiene richiesta e risposta (applied, refused o unavailable), comprese quelle gestite dal pannello, per osservare la comunicazione. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-search>`, contratto `smart.search`, versione `1.14.0` |
| Distribuzione | Versione del Framework `ui-87018fb0417e` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Dialogo con campo combobox e risultati in una listbox. Le frecce selezionano i risultati, Invio apre ed Escape cancella o chiude. |
| Sorgente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/search` |
| Regola delle classi | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-search` |

## Vedi anche

- [Intestazione del sito](/it/smart/composite/site-header/) — ospita il pulsante di ricerca nello slot tools.
- [Pulsanti](/it/smart/actions/buttons/) — pulsante di apertura con scorciatoia.
- Ricetta: [Intestazione del sito](/it/recipes/navigate/site-header/).
