---
title: "Calendario"
description: "Il calendario mostra i record nel tempo e comunica all’applicazione le azioni dell’utente."
---

# Calendario

:badge[sf-view-calendar]{variant=outline scheme=on-surface size=1/2} :badge[1.3.3]{variant=outline scheme=on-surface size=1/2}

Il calendario mostra i record per data, con una griglia mensile di sei settimane, una vista settimanale o giornaliera per ora oppure un elenco per giorno. Usa il mouse, il tocco o la tastiera per spostare un record o ridimensionarlo trascinandone il bordo. Il calendario mostra subito la nuova posizione. L’applicazione salva la modifica oppure spiega perché la rifiuta. Usa il calendario quando la data è il criterio principale per organizzare i record.

**Componente del set `view`, in anteprima.** È distribuito con [SIMAI View](/it/sets/view/) (`simai/ui-view`, pacchetto npm `@simai-studio/view`), con licenza [Pro](/it/sets/licence/). La versione del componente nella release del set è indicata in [Viste dei dati](/it/sets/view/#release-del-set).

## Esempio

Questo esempio mostra le consegne degli ordini per il mese corrente. Sposta una consegna in un altro giorno o aprila. Usa il selettore sopra la griglia per vedere la settimana e le visualizzazioni dell’elenco. L’applicazione non consegna la domenica. Se provi a spostare una consegna lì, ritorna al suo giorno originale.

:::example {id="smart-components/view-calendar/overview" label="Consegne del mese" preview=sandbox}
:::

## Markup

Il  [vista dei dati](/it/sets/view/view/)  rende il calendario con  `layout="calendar"`. Richiede i record per i giorni visibili e li passa al calendario. Le impostazioni del calendario sono in  `options`  o  `view_config.layouts.calendar`  nella risposta dell’applicazione.

```html
<sf-view layout="calendar" aria-label="Consegne">
  <sf-view-calendar slot="content"
    options='{"date_field":"start","end_field":"end","color_field":"status","event_fields":["client","amount"]}'>
  </sf-view-calendar>
</sf-view>
```

| Personalizzazione | Cosa imposta |
|:---|:---|
| `date_field` | Campo di inizio:  `date`  per eventi di tutto il giorno,  `datetime`  per eventi a tempo |
| `end_field` | Campo finale dello stesso tipo. Il ridimensionamento cambia questo campo. |
| `mode`, `modes` | Modalità iniziali e disponibili:  `month`,  `week`,  `day`,  `list` |
| `color_field` | Campo di scelta la cui opzione fornisce il colore dell’evento |
| `event_fields` | Fino a tre campi nella riga di elenco e nel tooltip dell’evento |
| `per_day` | Eventi massimi visualizzati al mese prima della comparsa di ”+N” |
| `hours`, `slot` | Ore visibili nelle modalità settimana e giorno e l’incremento di movimento in minuti |
| `weekends` | `show` oppure `hide` |
| `undated` | `button`,  `panel`  o  `none`  per la gestione di record non datati |

## Richiesta e risposta

La richiesta  `query.change`  specifica i giorni e il contesto visibili:

```js
query.window   // {range: ['2026-10-26', '2026-12-07'], date_field: 'start', end_field: 'end'}
query.context  // {timeZone: 'Europe/Moscow', weekStart: 1, locale: 'ru'}
```

L’applicazione risponde con i record dei giorni richiesti e con le regole del campo data in `rules`: `past`, `sunday` … `saturday`, `weekdays`, `min`, `max` e `dates`, ciascuna con il proprio motivo `reason`. Spostamento e ridimensionamento generano la richiesta `record.set` con `patch` dei campi data e `revision`. In attesa della risposta l’evento appare attenuato. Se l’applicazione rifiuta (`refused` con `message`), l’evento torna alla posizione precedente e il calendario mostra il motivo. Un record con `can: {update: false, reason}` non può essere spostato.

## Accessibilità

La griglia ha un solo arresto della scheda. Utilizzare i tasti freccia per spostarsi di giorno o settimana, Home e Fine per l’inizio e la fine di una settimana, PageUp e PageDown per modificare il periodo (tenere premuto Shift per cambiare l’anno) e T per oggi. Inserire le mosse negli eventi del giorno. Entrare in un evento apre il record e Shift+F10 apre il menu. Ctrl+Shift+arrow sposta un evento di un giorno o un incremento di tempo. Ogni mossa è annunciata ai lettori.

## Vedi anche

- [Vista dei dati](/it/sets/view/view/) — `layout="calendar"`  e la porta dati.
- [Calendario di SIMAI Framework](/it/smart/forms/datepicker/) — — Selezionare una data in un campo modulo.

## Riferimento API

Questo riferimento proviene dal componente del pacchetto  `view`  manifesto nella versione  `view-b3726e054f88`, costruito contro la versione di Framework  `ui-22467e65a6a9`. Si aggiorna con ogni versione. Per correggere una descrizione, modificare il manifesto.

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `search-placeholder` corrisponde `searchPlaceholder`. La proprietà di `template` si chiama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-view-calendar>` |
| Scopo | Calendario dal set  `view`. Mese, settimana, giorno e modalità elenco visualizzano i record per il loro campo data. Spostando o ridimensionando un record, i campi data vengono aggiornati in base all’accettazione host.  `<sf-view layout="calendar">`  visualizza il calendario da una finestra di giorni. |
| Contratto | `smart.view-calendar`, versione  `1.3.3` |
| Distribuzione | `view`  pacchetto ( `SF_BOOT_CONFIG.packages.view` ) |
| [Ciclo di vita](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. L’API può cambiare tra le versioni. |
| [Stato di preparazione](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | `host-required` |
| Placeholder prima che lo script venga caricato | Il server scrive  `data-sf-skeleton="block"`. Non c’è scheletro incorporato durante il caricamento dei dati (vedi  [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice) ). |

### Attributi

- `template`   `string`. Default:  `default`. Valori:  `default`. Nome del modello di rendering.  `default`  è integrato.
- `root-class` — `string`. Svuotare per impostazione predefinita. Classi CSS personalizzate per l’elemento reso.
- `root-style` — `string`. Vuoto per impostazione predefinita. Stili personalizzati per l’elemento reso, ad esempio  `max-width: 20rem`.
- `size`   `string`. Default:  `1/2`. Valori:  `1/2`,  `1`. Passo di dimensioni per la barra degli strumenti, i numeri di giorno, ”+”, ”+N” e le righe di elenco.
- `title-field`   `string`. Default:  `title`. Chiave di registrazione per il titolo dell’evento, che torna a  `title`,  `name`  o  `id`.
- `mode`   `string`. Vuoto per impostazione predefinita. Valori:  `month`,  `week`,  `day`,  `list`. Modalità visibile, che ritorna a  `mode`  da  `layouts.calendar`, quindi  `month`. Sui telefoni la settimana si estende su tre giorni e la modalità giorno non è disponibile.
- `date` — `string`. Svuota per impostazione predefinita. Giorno nel periodo visualizzato,  `yyyy-mm-dd`. Defaults to Today nel fuso orario della query.
- `time-zone`   `string`. Vuoto per impostazione predefinita. Fuso orario di query ( `context.timeZone` ) utilizzato per visualizzare e scrivere date e orari. Defaults to the reader’s browser time zone.
- `week-start` — `integer`. Intervallo: 0 — 7. Primo giorno della settimana di query ( `context.weekStart` ): 0 o 7 per la domenica fino a 6 per il sabato. Defaults to the page locale (lunedì per  `ru` ). Questo valore non è persistito nella visualizzazione.
- `locale` — `string`. Svuotare per impostazione predefinita. Localizzare per nome mese e giorno (Intl). Defaults to the page locale.
- `now`   `string`. Vuoto per impostazione predefinita. Tempo corrente fisso per una pagina che rappresenta un istante ( `yyyy-mm-ddThh:mm` ), utilizzato per la data di oggi e la linea di tempo corrente. Defaults to the clock.
- `selectable` — `boolean`. Predefinito:  `true`. Aggiunge caselle di controllo di selezione in modalità elenco. Spazio seleziona una riga.
- `creatable`   `boolean`. Default:  `false`. Aggiunge ”+” a un giorno in hover o focus (sempre visibile sui touchscreen). Emette  `create`  con la data.
- `movable`   `boolean`. Default:  `true`. Offre azioni di spostamento e ridimensionamento.  `false`  rifiuta ciascuna con ”Non hai l’autorizzazione per modificare”.
- `truncated` — `boolean`, di default `false`. L’host ha mostrato solo i primi 1000 record del periodo: ”Non sono visualizzati tutti i record – restringi il filtro”.
- `undated-total`   `integer`. Minimo: 0. Numero di record filtrati senza date, mostrato in ”Nessuna data N.” Riscende alla lunghezza dell’elenco non datato.
- `undated-open`   `boolean`. Default:  `false`. La colonna No date è aperta. La visualizzazione salva questo tramite  `save`.
- `current` — `string`. Vuoto per impostazione predefinita. Registra attualmente aperto nella scheda di registrazione. Il suo evento è evidenziato.
- `aria-label` — `string`. Vuoto per impostazione predefinita.
- `records` — `array`, di default `[]`. Visualizzazione dei giorni sullo schermo (finestra `{range}`), fino a 1000; per ciascuno `id`, si indica la revisione, i campi di data e `can {update, reason}`, dove l’host impone dei limiti.
- `undated`   `array`. Default:  `[]`. Record non datati ( `{undated}`  finestra query) per la colonna No data.
- `fields`   `array`. Default:  `[]`. Definizioni di campo (colonne  `sf-view` ), inclusi i campi data ( `date`  per tutto il giorno,  `datetime`  per il fuso orario,  `timeZone`  per il fuso orario di origine), le opzioni di campo colore e i campi riepilogo.
- `options` — `object`, di default `{}`. `layouts.calendar` in `simai.view-config/1`: `date_field`, `end_field`, `all_day_field`, `mode`, `modes`, `color_field`, `event_fields` (fino a 3), `per_day` (3), `hours` (`["08:00", "20:00"]`), `slot` (30), `weekends` `show|hide`, `undated` `button|panel|none`, `span_days` (31, fino a 366: quanto indietro cerca il sistema, partendo dalle date visualizzate), `rules` (regole di trasferimento, come nelle impostazioni `rules`).
- `rules` — `array`, di default `[]`. Regole per il trasferimento dell’host (`describe().rules` del campo data e `layouts.calendar.rules` in `simai.view-config/1`): `[{code, reason}]` — `past`; `weekdays {days}` (giorni ISO 1…7, che possono corrispondere all’inizio); `locked {field, in}` (il campo che contiene un valore, non viene trasferito); `ability {ability}` (la risposta a ogni registrazione in `can {update, code, reason}`); oltre a `sunday`…`saturday`, `min {date}`, `max {date}`, `dates {dates}`. Il giorno proibito, finché l’evento è attivo, è spento e indica la causa; le regole senza causa e il rifiuto dell’host con il codice `storage_calendar_update_*` (`past`, `weekday`, `locked`, `denied`, `end_before_start`, `too_long`, `patch_invalid`) sono chiamate termini del pacchetto linguistico. Gli altri codici sono codici del server.
- `actions`   `array`. Default:  `[]`. Azioni host per record selezionati in modalità elenco, dopo Spostarsi alla data.
- `selected` — `array`. Predefinito:  `[]`.  `id`  selezionato in modalità elenco.

### Metodi

- `settleMove(args: object)` – restituisce `object`. La risposta dell’host al cambio: `{answer: applied, record?}` lo lascia; `refused` oppure `conflict` (`{reason, message}`) riporta l’evento al suo posto e spiega perché.
- `setMode(args: object)` — Restituisce  `boolean`. Visualizza una modalità ( `month`,  `week`,  `day`,  `list` ).
- `goTo(args: object)` — Restituisce  `boolean`. Visualizza il periodo contenente il giorno ( `yyyy-mm-dd` ).
- `focusRecord(args: object)` — Restituisce  `boolean`. Concentra l’evento del record. Chiudendo la sua scheda record, si ripristina la messa a fuoco qui.

### Eventi

Tutti gli eventi vengono attivati sull’elemento e sulla bolla. Vedere  [Nomi e vocabolario comune](/it/guide/smart-components/names/)  per i verbi utilizzati nei nomi degli eventi. Gli eventi degli elementi di base condivisi sono elencati in  [Modello del componente → Interfaccia di base](/it/guide/smart-components/model/#interfaccia-di-base).

- `sf-view-calendar-move`   `detail`:  `{ id: any, patch: object, from: object, revision: string|null, how: string }`. Un evento è stato spostato o ridimensionato usando trascinamento, tocco, tastiera, menu, Sposta ad oggi, o un trasferimento da o verso la data No.  `patch`  conserva i formati del campo data nativo. L’evento appare immediatamente nella sua nuova posizione, attenuato fino a quando l’host risponde con  `settleMove`. Annullando l’evento rifiuta immediatamente la modifica.
- `sf-view-calendar-open`   `detail`:  `{ id: any }`. L’utente ha selezionato un evento o Apri (vocabolario:  `open` ). L’host apre la sua scheda di registrazione ( `sf-view-properties`  accanto alla lista).
- `sf-view-calendar-create`   `detail`:  `{ date: string, time?: string, field: string }`. L’utente ha selezionato ”+” in un giorno. L’host apre un nuovo record con quella data e ora, se applicabile.
- `sf-view-calendar-range`   `detail`:  `{ from: string, to: string, mode: string, window: object, context: object }`. I giorni visibili sono cambiati a causa della navigazione, di un cambio di modalità o di un layout del telefono. L’host risponde con record  `window.range [from, to)`.
- `sf-view-calendar-select`   `detail`:  `{ ids: array }`. La selezione è cambiata (vocabolario:  `select` ).
- `sf-view-calendar-save`   `detail`:  `{ mode: string, undated_open: boolean }`. Modifica della colonna di modalità o di Nessuna data. La visualizzazione salva la scelta dell’utente ( `mode`  in  `layouts.calendar` ).
- `sf-view-calendar-apply`   `detail`:  `{ action: any, ids: array, scope: string }`. È stata selezionata un’azione host per le carte selezionate dalla barra delle azioni.

### Accessibilità

- Ruolo: regione ( `region` ).
- Nome accessibile: fornito internamente.
- Chiavi:  `Tab`,  `ArrowLeft`,  `ArrowRight`,  `ArrowUp`,  `ArrowDown`,  `Home`,  `End`,  `PageUp`,  `PageDown`,  `Enter`,  `Space`,  `Escape`.
- Focus: La regione prende il nome da  `aria-label`, tornando a ”Calendario”. I controlli della barra degli strumenti precedono un arresto della scheda per la griglia, che supporta la navigazione della tastiera della griglia della data W3C. Una regione live educata annuncia ogni mossa e rifiuto. La messa a fuoco rimane sull’evento dopo una mossa accettata.

### Origine

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-calendar`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-calendar/rule.js#name=cl-view-calendar`
