---
title: "Schede"
description: "La vista a schede mostra una raccolta di record con le informazioni e le azioni stabilite dall’applicazione."
---

# Schede

:badge[sf-view-cards]{variant=outline scheme=on-surface size=1/2} :badge[1.5.4]{variant=outline scheme=on-surface size=1/2}

La vista a schede dispone i record in una griglia che adatta il numero di colonne allo spazio disponibile. Ogni scheda ha un’immagine di copertina proveniente da un campo file, un titolo e fino a quattro campi. Mostra altro chiede all’applicazione un altro gruppo di record e li aggiunge alla fine della griglia. Usa le schede per record riconoscibili dall’immagine, come prodotti, foto o documenti con copertina.

**Componente del set `view`, in anteprima.** È distribuito con [SIMAI View](/it/sets/view/) (`simai/ui-view`, pacchetto npm `@simai-studio/view`), con licenza [Pro](/it/sets/licence/). La versione del componente nella release del set è indicata in [Viste dei dati](/it/sets/view/#release-del-set).

## Esempio

Questa griglia di ordine visualizza sei carte per pagina. Selezionare una carta per inviare  `record.open`  all’applicazione. Mostra più richieste alla pagina successiva e aggiunge alla fine della griglia.

:::example {id="smart-components/view-cards/overview" label="Ordini visualizzati come schede" preview=sandbox}
:::

## Markup

Il  [vista dei dati](/it/sets/view/view/)  di solito rende le carte con  `layout="cards"`. Richiede una finestra  `{page, per_page}`  (24 record per impostazione predefinita), la fornisce alle carte e gestisce gli eventi per aprire un record, selezionare record o agire su una selezione. Selezionando una carta si apre il suo  [scheda del record](/it/sets/view/properties/)  accanto all’elenco.

```html
<sf-view layout="cards" aria-label="Prodotti" preferences-key="shop.products"></sf-view>
```

## Risposta alla richiesta di una finestra

```js
{
  answer: 'applied',
  sequence: payload.sequence,
  data: {
    columns: [/* campi del record, come nella tabella */],
    records: [/* record del gruppo corrente */],
    total: 240,
    view_config: {layouts: {cards: {/* impostazioni delle schede */}}},
  },
}
```

Se il numero dei record è sconosciuto, l’applicazione restituisce `has_next: true` anziché `total`. «Mostra altri» rimane disponibile finché ci sono record da caricare.

## Impostazioni delle schede

L’applicazione restituisce le impostazioni in  `view_config.layouts.cards`.

| Chiave | Cosa imposta |
|:---|:---|
| `cover_field` | Campo file contenente immagini, o  `null`  per omettere la copertina. Defaults to the first image field. |
| `cover` | `fit`:  `cover`  colture per riempire il telaio,  `contain`  mostra l’intera immagine.  `ratio`:  `1:1`,  `4:3`,  `3:4`,  `16:9`. |
| `title_field` | Campo titolo. Limitato a due linee con ellissi. |
| `card_fields` | Fino a quattro campi sotto il titolo, visualizzati dai rendering di campo condivisi di SIMAI Framework. |
| `card_labels` | I lettori di schermo possono ancora leggere etichette visivamente nascoste. |
| `size` | `s`,  `m`,  `l`: larghezza minima della carta. |
| `density` | `default` oppure `compact` |
| `more` | `button`: mostra il pulsante Mostra più sotto la griglia. |

Per i record raggruppati in colonne per valore di campo, utilizzare una  [bacheca](/it/sets/view/board/). Le carte visualizzano una griglia non raggruppata.

## Accessibilità

I tasti freccia navigano nella griglia per riga. Invio apre un record, Spazio seleziona una scheda, Maiusc + F10 apre il menu e Escape cancella la selezione. Mostra più foglie messa a fuoco in posizione.

## Vedi anche

- [Vista dei dati](/it/sets/view/view/) — `layout="cards"`  e la porta dati.
- [Bacheca](/it/sets/view/board/) — — Registrazioni nelle colonne per valore di campo.

## Riferimento API

Questo riferimento proviene dal componente del pacchetto  `view`  manifesto nella versione  `view-b3726e054f88`, costruito contro la versione di Framework  `ui-22467e65a6a9`. Si aggiorna con ogni versione. Per correggere una descrizione, modificare il manifesto.

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `search-placeholder` corrisponde `searchPlaceholder`. La proprietà di `template` si chiama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-view-cards>` |
| Scopo | Schede del set  `view`  Visualizza i record in una griglia reattiva con una copertina opzionale resa dal layout, un titolo e fino a quattro campi nel posizionamento Riepilogo. Mostra più appendici alla pagina successiva.  `<sf-view layout="cards">`  rende le carte in cui un autore le abilita. |
| Contratto | `smart.view-cards`, versione  `1.5.4` |
| Distribuzione | `view`  pacchetto ( `SF_BOOT_CONFIG.packages.view` ) |
| [Ciclo di vita](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. L’API può cambiare tra le versioni. |
| [Stato di preparazione](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | `host-required` |
| Placeholder prima che lo script venga caricato | Il server scrive  `data-sf-skeleton="block"`  e rende il proprio scheletro mentre i dati vengono caricati (vedi  [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice) ). |

### Attributi

- `template`   `string`. Default:  `default`. Valori:  `default`. Nome del modello di rendering.  `default`  è integrato.
- `root-class` — `string`. Svuotare per impostazione predefinita. Classi CSS personalizzate per l’elemento reso.
- `root-style` — `string`. Vuoto per impostazione predefinita. Stili personalizzati per l’elemento reso, ad esempio  `max-width: 20rem`.
- `size`   `string`. Default:  `1/2`. Valori:  `1/2`,  `1`. Passo di dimensioni per testo e controlli della scheda.
- `card-size` — `string`, di default vuoto, valori: vuoto, `s`, `m`, `l`. Dimensioni della scheda sopra `size` da `layouts.cards`: `s`, `m`, `l` — la larghezza minima della scheda è 224, 288, 352 px su computer (`--sf-measure-28`, `--sf-measure-36`, `--sf-measure-44`); le colonne seguono la larghezza. Vuoto — dimensione dalle impostazioni (`m`).
- `selectable`   `boolean`. Default:  `true`. Aggiunge le caselle di controllo per la selezione delle carte. Space ne seleziona una e Shift+Space seleziona un intervallo.
- `creatable`   `boolean`. Default:  `false`. Mostra Crea in un elenco vuoto (evento  `create` ).
- `total`   `integer`. Minimo: 0. Conteggio totale dei record filtrati forniti dall’host. Defaults to the number showed.
- `has-next`   `boolean`. Default:  `false`. Indica che è disponibile un’altra pagina ( `has_next`  nella risposta). Se omesso, confronta  `total`  con il conteggio visualizzato.
- `count-known`   `boolean`. Default:  `true`.  `false`  quando l’host non conta i record. Mostra ”N mostrato” senza ”di M”.
- `keep-selection`   `boolean`. Default:  `false`. Mantiene i record offscreen selezionati.  `sf-view`  imposta l’attributo per mantenere le selezioni tra le pagine delle carte. Ogni modalità di visualizzazione ha una propria selezione.  `selected`  può includere record su altre pagine e la barra degli strumenti conta tutti.
- `all-selected`   `boolean`. Default:  `false`. Seleziona ogni record filtrato utilizzando Seleziona tutto N nella barra degli strumenti della scheda. La tabella mantiene il proprio stato selezionato Tutto N. Ogni scheda viene selezionata, la barra degli strumenti mostra il totale e un’azione richiede  `scope: all`. Deselezionando una carta esce da questa modalità.
- `bulk-bar`   `boolean`. Default:  `true`. Controlla se le schede rendono una barra degli strumenti di selezione.  `sf-view`  imposta  `false`  per utilizzare la barra degli strumenti di elenco, quindi il passaggio dalla tabella mostra solo una barra degli strumenti.
- `current` — `string`. Vuoto per impostazione predefinita. Registrare aperto nella scheda di dettaglio accanto all’elenco. La sua scheda griglia è evidenziata.
- `aria-label` — `string`. Vuoto per impostazione predefinita.
- `records`   `array`. Default:  `[]`. Record visibili in ordine di visualizzazione, incluse tutte le pagine richieste (finestra  `{page, per_page}` ).
- `fields`   `array`. Default:  `[]`. Definizioni di campo (colonne  `sf-view` ), inclusi campi di copertina, titolo e carta. I rendering di campo condivisi di SIMAI Framework visualizzano i campi della carta.
- `options`   `object`. Default:  `{}`.  `layouts.cards`  in  `simai.view-config/1`:  `cover_field`  (campo file o  `null`, predefinito per il primo campo immagine),  `cover {fit: cover|contain, ratio: 1:1|4:3|3:4|16:9}`,  `title_field`,  `card_fields`  (fino a quattro),  `card_labels`,  `size`   `s|m|l`,  `density`   `default|compact`,  `more`  ( `button` ), — ( `per_page` ).
- `actions`   `array`. Default:  `[]`. Azioni host per record selezionati ( `sf-view`  azioni bulk). Il menu scheda li offre per quel singolo record.
- `selected`   `array`. Predefinito:  `[]`. Selezionato  `id`.
- `empty-context`   `object`. Default:  `{}`. Motivo di elenco vuoto determinato da  `sf-view`:  `{kind: no-data|nothing-found|no-access|error, message?}`, reso da  `sf-empty-state`.

### Metodi

- `appendRecords(args: object)` – restituisce `object`. La prossima pagina dell’host (risposta a `more`) per un host senza `sf-view`: viene aggiunta alla fine, e la registrazione già visualizzata non viene ripetuta.

### Eventi

Tutti gli eventi vengono attivati sull’elemento e sulla bolla. Vedere  [Nomi e vocabolario comune](/it/guide/smart-components/names/)  per i verbi utilizzati nei nomi degli eventi. Gli eventi degli elementi di base condivisi sono elencati in  [Modello del componente → Interfaccia di base](/it/guide/smart-components/model/#interfaccia-di-base).

- `sf-view-cards-open`   `detail`:  `{ id: any, trigger: string }`. L’utente ha fatto clic su una scheda, premuto Invio o ha scelto Apri dal suo menu (vocabolario:  `open`,  `trigger`  è  `pointer|keyboard|menu|api` ). L’host apre la scheda record ( `sf-view-properties`  accanto alla lista).
- `sf-view-cards-select`   `detail`:  `{ ids: array, all: boolean }`. La selezione è cambiata (vocabolario:  `select` ).  `all`  è  `true`  mentre All N selected copre l’intera lista filtrata e  `false`  quando questo termina.
- `sf-view-cards-more`   `detail`:  `{ page: number, offset: number, per_page: number }`. Mostra più richieste dalla pagina successiva dall’host.  `sf-view`  aggiunge ( `records` ). Senza una visualizzazione dei dati, l’host chiama  `appendRecords`.
- `sf-view-cards-menu`   `detail`:  `{ id: any }`. Il menu della scheda sta per aprirsi da un clic destro, Maiusc+F10, o ” —.” Annullare per visualizzare un menu host personalizzato.
- `sf-view-cards-apply`   `detail`:  `{ action: any, ids: array, scope: string }`. Azione host dalla barra degli strumenti di selezione ( `scope: selection` ) o dal menu della scheda ( `scope: record` ).  `scope: all`  si applica quando viene selezionato ogni record filtrato.
- `sf-view-cards-create` — Nessun payload. Crea in un elenco vuoto.
- `sf-view-cards-reset` — — Nessun carico utile. Reimpostare il filtro quando non corrispondono record. L’host cancella la ricerca e filtri.
- `sf-view-cards-refresh` — Nessun carico utile. Riprova dopo un errore di caricamento.

### Accessibilità

- Ruolo: lista.
- Nome accessibile: fornito internamente.
- Chiavi:  `Tab`,  `ArrowLeft`,  `ArrowRight`,  `ArrowUp`,  `ArrowDown`,  `Home`,  `End`,  `PageUp`,  `PageDown`,  `Enter`,  `Space`,  `Escape`.
- Focus: Il nome dell’elenco deriva da  `aria-label`  e include il conteggio, ritornando a ”Cards, N.” La griglia ha un arresto della scheda. I tasti freccia navigano nelle righe visualizzate, Invio apre una scheda e Space la seleziona. Una regione live educata annuncia posizione, selezione e deselezione. Chiudendo la scheda record torna a fuoco sulla sua scheda griglia.

### Origine

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-cards`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-cards/rule.js#name=cl-view-cards`
