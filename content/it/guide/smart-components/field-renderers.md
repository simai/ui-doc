---
title: "Campi per tipo di proprietà"
description: "SF.fieldRenderers visualizza ogni proprietà secondo il suo tipo e fornisce i controlli per la modifica, le celle e i filtri. L’host riceve i nuovi valori."
---

# Campi per tipo di proprietà

Una proprietà del record, che sia una stringa, un numero, una data, un’opzione, un riferimento a un record, un file o un colore, deve essere riconoscibile nella scheda del record, in una riga della tabella e nella finestra dei filtri. Le funzioni di `SF.fieldRenderers` scelgono come rappresentarla in base al tipo. Il componente o la pagina che le chiama, ossia l’host, fornisce il valore e risponde alle richieste. Le funzioni non conservano i dati né accedono al server.

> Questa pagina descrive la distribuzione usata per compilare il sito. Secondo lo standard, per una cella che visualizza un valore basta il markup basato sulle classi. L’elemento smart compare durante la modifica e la scrittura attende `settle`. Vedi [Modificare un record in una cella](/it/guide/smart-components/entries/#modificare-un-record-in-una-cella).

## Funzioni di rendering disponibili

Per ogni tipo di proprietà sono disponibili fino a quattro modalità:

- **Visualizzazione:** mostra il valore nella scheda del record in sola lettura.
- **Modifica:** presenta un controllo del modulo per cambiare il valore.
- **Cella:** mostra il valore in una riga della tabella.
- **Filtro:** presenta un controllo per questa proprietà nella finestra dei filtri.

La tabella `<sf-view-table>` usa le funzioni per celle e filtri. La scheda del record `<sf-view-properties>` usa quelle per visualizzare e modificare i campi. Entrambi appartengono al kit `view`. Vedi [Vista dati](/it/sets/view/table/) e [Vista proprietà](/it/sets/view/properties/). Una pagina può chiamare le stesse funzioni per mostrare un campo senza usare questi componenti.

Le funzioni sono esposte in `window.SF.fieldRenderers`:

| Membro | Descrizione |
|:---|:---|
| `renderViewField(field, value, host, options)` | Template per la visualizzazione. |
| `renderEditField(field, value, host, options)` | Template per la modifica. |
| `renderCellField(field, value, host)` | Contenuto della cella. |
| `renderFilterField(field, host)` | Template del controllo per il filtro. |
| `FILTER_RENDERERS` | Funzioni di filtro indicizzate per tipo di proprietà e per nome del controllo. |
| `dateTime` | Funzioni per leggere e scrivere date e orari: `split`, `compose`, `normalizeTime`, `splitTime`, `composeTime`. |
| `registry` | Registro dei tipi di proprietà, con template, parametri e modalità. |

## Quando sono disponibili le funzioni di rendering

Il gruppo di funzioni non ha un tag che ne attivi il caricamento dal markup. I file di `<sf-view-table>`, `<sf-view>` e `<sf-view-properties>` del kit `view` ne contengono e pubblicano una copia. Puoi caricare anche il file dedicato della distribuzione, `smart/field-renderers/js/field-renderers.js`, dalla directory dei componenti smart indicata da `SF.Loader.smartPath`.

`SF.whenFieldRenderers()` restituisce una Promise che si risolve con il gruppo di funzioni. Se non è già disponibile, la funzione ne carica il file una sola volta. Con `SF.Loader.minified` sceglie quello con suffisso `.min.js`. Quando uno dei file pubblica le funzioni, emette `sf-field-renderers-ready` su `document` e la Promise si risolve. Puoi quindi attendere direttamente:

```js
const set = await SF.whenFieldRenderers();
```

`SF.whenFieldRenderers` è disponibile dopo l’avvio del Loader. Se lo script si esegue prima, attendi innanzitutto `await SF.ready`.

La Promise attende anche i testi nella lingua della pagina, fino a `SF_BOOT_CONFIG.languageWait` millisecondi (800 per impostazione predefinita). In attesa delle traduzioni, i nomi dei tipi e dei template del `registry` (per esempio `label.ru`) sono in inglese. Se copi questi nomi nel markup, esegui il rendering dopo `await SF.whenFieldRenderers()` e aggiornalo quando arrivano nuovi testi. `SF.language.onChange(listener)` segnala ogni aggiornamento dei testi della pagina.

## Descrittore del campo

Il primo argomento è il descrittore `field`, un normale oggetto. Il tipo viene ricavato dalla prima chiave valorizzata tra `propertyType`, `type` e `dataType`, in quest’ordine. Il filtro verifica prima `filter.control`. Se manca il tipo, mostra una ricerca testuale. Le altre chiavi sono:

| Chiave | Funzione |
|:---|:---|
| `key` | Nome del campo. L’attributo `name` del controllo è `sf_field_<key>`, quello del filtro è `sf_filter_<key>`. |
| `label` | Etichetta del campo, usata come `aria-label` o `label` del controllo e come etichetta del colore. |
| `template` | Template del tipo: `stepper`, `scale` o `meter` per i numeri, `buttons` per la scelta singola, `checklist` o `badges` per la scelta multipla, `image`, `image_card` o `image_list` per i file. Se omesso, si usa il template predefinito nella tabella dei [tipi di proprietà](#tipi-di-proprietà). |
| `templateParams` | Parametri del template: `size`, `swatches`, `trueText`, `falseText`, `badge` e `language`, descritti di seguito. |
| `options` | Opzioni di scelta nella forma `{value, label}`. La proprietà `color` specifica il colore dell’etichetta, come schema del Framework o codice esadecimale. Se mancano le opzioni, vengono cercate in `filter.options` e poi in `constraints.options`. |
| `required` | Imposta `required` sui controlli per stringa, testo, numero, data, scelta da elenco, selezione di un record e codice. Per un booleano nel modulo con pulsanti si usa una casella di controllo al posto dei due pulsanti. |
| `readonly` | Con `true`, per qualsiasi tipo, `renderEditField` restituisce la visualizzazione in sola lettura al posto di un controllo disabilitato. |
| `unit` | Unità visualizzata dopo il numero. |
| `placeholder` | Testo segnaposto per una stringa o un testo vuoto, per la selezione di un record e per i menu vuoti a scelta singola o multipla. |
| `mask` | Maschera di una stringa semplice (porta per la vista del record 1.16.0), secondo `mask-pattern` del [campo di input](/it/smart/forms/inputs/). I tipi `phone` e `password` la ignorano. |
| `nullable` | Con `false` su una stringa con maschera, svuotando il campo si trasmette `""` anziché `null`. |
| `templateParams.size` | Dimensione dei pulsanti per il template `buttons`: `1/2`, `1` o `2`. Se omessa, si usa la dimensione del pannello. |
| `searchPlaceholder` | Segnaposto per la ricerca di un record. |
| `multiple` | Consente di selezionare più file. |
| `accept`, `formats`, `uploadText`, `uploadHint`, `uploadSupportingText` | Vincoli e testi dell’area di caricamento dei file. |
| `templateParams.swatches` | Tavolozza dei colori: campioni per la modifica e opzioni per il filtro. |
| `inheritedValue` | Colore ereditato dal tema finché l’utente non ne sceglie uno proprio. |
| `templateParams.trueText`, `templateParams.falseText` | Etichette per «Sì» e «No» nei campi booleani. Si possono usare anche `labels.true` e `labels.false`. |
| `templateParams.badge` | Aspetto del badge in visualizzazione e nella cella. Il valore predefinito è `tonal`. Per le opzioni di scelta, `true` mostra un badge e `false` un cerchio colorato. |
| `templateParams.language` | Linguaggio del codice per il tipo `include`, esposto nell’attributo `data-language`. |
| `filter` | Impostazioni del filtro: `control`, `operators`, `defaultOperator`, `options`, `searchable`. |

In `constraints` viene letta solo la proprietà `constraints.options`.

## Valori per tipo

Il secondo argomento è il valore del campo. Puoi passare un valore semplice nella forma `{value, text}`, con i dati in `value` e il testo già formattato dall’host in `text`. La vista mostra `text`. Per disegnare una scala numerica serve anche il numero in `value`.

| Tipo | Valore |
|:---|:---|
| `string`, `text`, `include` | Stringa. |
| `email` | Indirizzo email, per esempio `name@example.com`. In visualizzazione e nella cella diventa un collegamento `mailto:`. |
| `password` | `{set: true}` o `{set: false}`. L’host non trasmette la password. |
| `number` | Numero oppure stringa decimale, per esempio `"1500.50"`. Il template `scale` ammette da 0 a 100. Fuori da questo intervallo viene mostrato il testo. |
| `date` | Data in formato `AAAA-MM-GG`, oppure data e ora. Modificare il giorno conserva l’ora. |
| `datetime` | Data e ora ISO 8601, per esempio `2026-11-15T10:30:00`, con o senza secondi, frazioni di secondo e fuso orario. È accettata anche la sola data `AAAA-MM-GG`. |
| `time` | Ora in formato `hh:mm`, oppure `hh:mm:ss` con eventuali frazioni se l’host conserva i secondi. |
| `boolean` | `true` o `false`. Un valore assente indica «non impostato». |
| `choice` | Valore di una voce di `options`. |
| `choices` | Array di valori di `options`. In una cella con template `badges`, ogni elemento può avere forma `{value, text}`. |
| `user` | `{value, label, avatarText, href}` |
| `record`, `relation` | `{value, label, href}`. Fornisci `href` solo quando è possibile aprire il record. |
| `lookup` | `{value, label}`, oppure un array di questi oggetti con `multiple`. Il valore non apre alcun collegamento. |
| `file` | `{label, mime, href, size}` o un array di questi oggetti. Puoi usare `name` al posto di `label` e `mimeType` al posto di `mime`. Nella cella è richiesto `label`. |
| `color` | Stringa che rappresenta un colore, per esempio `#1d4ed8`. |

L’host deve fornire i nomi delle persone e dei record già pronti per la visualizzazione. I renderer non risolvono gli identificatori.

Il kit `view` (`sf-view-properties`, `sf-view-flow`) gestisce visualizzazione e modifica dei tipi `money`, `percent`, `items`, `complex` e `ru.requisites`. Per questi tipi `SF.fieldRenderers` fornisce soltanto cella e filtro. Un importo ha forma `{amount, currency}` oppure contiene la sola somma se è già indicato `currency`, per esempio «1.500,50 €». Una percentuale è una stringa decimale, visualizzata per esempio come «12,5%». Per le righe viene mostrato il conteggio, per esempio «3 righe». I valori numerici arrivano come stringhe decimali.

## Valori restituiti

`renderViewField(field, value, host, options)` restituisce un template Lit. Se non c’è nulla da mostrare restituisce `SF.nothing`. Se il tipo non dispone di una vista, restituisce `null`. L’argomento `host` è facoltativo.

`renderEditField(field, value, host, options)` restituisce un template Lit oppure `null` se il tipo non dispone di un editor o se manca `host.setFieldValue`. Per un campo con `readonly: true` restituisce il template di sola lettura. Per `user`, `record` e `relation` restituisce `null` anche quando l’host non implementa `getFieldOptionsPage` e `loadFieldOptions` o risponde con `status: 'unsupported'`.

Per inserire il template nella pagina usa `SF.render(template, container)`. Con `options.size` imposti la dimensione dei controlli: `'1/2'` oppure `'1'` (predefinita). In visualizzazione imposta l’altezza di riga (`line`) di badge, link e avatar.

In sola lettura, ogni valore di `choices` è un’etichetta `<sf-tag>` larga quanto il suo testo. Se le etichette non entrano su una riga, vanno a capo senza restringersi. Anche cento valori rimangono leggibili in una colonna stretta. La vista non consente di comprimere la lista: nella scheda del record l’intero campo è già il pulsante che apre la modifica del gruppo e non può contenere un secondo controllo.

In modifica, `choices` presenta un menu a scelta multipla fino a 12 opzioni. Da 13 in su mostra caselle di controllo, su due colonne se lo spazio lo consente e su una sola negli altri casi. Così tutte le voci selezionate restano visibili senza una seconda area di scorrimento. Per imporre una presentazione indipendente dal numero di opzioni, scegli `template: 'checklist'` per le caselle o `template: 'dropdown'` per il menu.

Per modificare un valore `datetime` si usa un solo [calendario](/it/smart/forms/datepicker/) `<sf-input-date mode="datetime">`, con la riga dell’ora sotto al calendario. Il campo accetta per esempio «15/11/2026 10:30», ha la stessa dimensione degli altri controlli e usa l’etichetta del campo come nome accessibile. Per l’ora (`time`), lo stesso elemento in `mode="time"` mostra solo la riga dell’ora e accetta valori come «10:30». I limiti `min` e `max` sono date ISO o date con ora per `datetime` e valori `hh:mm` per `time`. L’intervallo `step` va da 1 a 60 minuti.

- Un campo che l’utente non ha modificato non trasmette alcun valore.
- Modificare il giorno conserva l’ora, i secondi e il fuso del record. Modificare l’ora conserva il fuso. Un valore interamente nuovo non ha un fuso esplicito e usa quindi l’ora locale dell’host. In un campo con la sola ora, confermare lo stesso minuto restituisce il testo originale. Cambiarlo conserva il formato di archiviazione, per esempio `hh:mm:00` se l’host registra i secondi.
- Svuotando il campo si trasmette `null`. Tornando al valore originale viene trasmesso `undefined`, che indica l’assenza di modifiche.
- Il controllo accetta solo valori completi. Ogni giorno deve avere un’ora. Se il testo non è interpretabile, il campo ripristina il valore precedente senza inviare all’host quello incompleto.

Un host che disegna direttamente i controlli può usare le stesse funzioni da `SF.fieldRenderers.dateTime`:

| Funzione | Risultato |
|:---|:---|
| `split(value)` | Scompone il valore in `{date, time, rest, zone, known}`. Se non rappresenta una data con ora, `known` vale `false`. |
| `compose(stored, {date, time})` | Prepara il valore da salvare: `{value}` oppure `{error}` con `dateMissing`, `dateInvalid`, `timeMissing` o `timeInvalid`. |
| `normalizeTime(text)` | Restituisce l’ora in formato `hh:mm`, una stringa vuota per l’input vuoto o `null` se il testo non rappresenta un’ora. |
| `splitTime(value)` | Scompone un’ora nello stesso modo in cui `split` scompone data e ora. |
| `composeTime(stored, text)` | Prepara l’ora da salvare: `{value}` (`null` per cancellare) oppure `{error: 'timeInvalid'}`. |

```js
const {split, compose} = SF.fieldRenderers.dateTime;
const stored = split('2026-11-15T10:30:00+03:00');
compose(stored, {date: '2026-11-16', time: '10:30'});
// {value: '2026-11-16T10:30:00+03:00'}
compose(stored, {date: '2026-11-16', time: ''});
// {error: 'timeMissing'}
```

Il tipo `password` non mostra mai la password salvata. L’host trasmette soltanto `{set: true}` o `{set: false}`. Un valore assente o `null` equivale a «non impostata». La vista, la cella e il campo con `readonly: true` mostrano soltanto «Impostata» o «Non impostata» nella lingua della pagina. In modifica compare un campo vuoto con `autocomplete="new-password"`. Il pulsante alterna «Mostra password» e «Nascondi password», indicando sempre l’azione successiva. Se la password è già impostata, il segnaposto spiega che la nuova password sostituirà quella esistente e `required` non si applica. Se il campo resta vuoto, quella salvata si conserva. Il renderer chiama `setFieldValue` solo quando l’utente digita qualcosa. Salvare senza modificare il campo non cancella né ritrasmette la password. Questo controllo non consente di cancellare una password esistente.

```js
const set = await SF.whenFieldRenderers();
const changes = {};
const host = {
  setFieldValue(field, value) {
// undefined: l’utente ha cancellato il testo digitato. La chiave viene omessa al salvataggio.
    if (value === undefined) delete changes[field.key];
    else changes[field.key] = value;
  },
};
const field = {key: 'secret', label: 'Password di archiviazione', propertyType: 'password'};
SF.render(set.renderEditField(field, {set: true}, host), document.querySelector('#secret'));
```

**Stringa con maschera.** Con la chiave `mask` una stringa semplice si modifica in un [campo di input](/it/smart/forms/inputs/) che applica la maschera. L’host riceve il testo così come appare a schermo, compresi i caratteri fissi. Un campo vuoto trasmette `null`, oppure una stringa vuota con `nullable: false`. Se l’input è incompleto, il renderer chiama `setFieldError(field, "Completa il campo")`, passando all’host anche il testo digitato. Quando il campo perde il focus, mostra l’errore. Se manca `setFieldError`, l’host riceve `undefined` e il campo viene omesso al salvataggio. L’errore scompare appena l’input è completo.

**Scelta con il template `buttons`.** Un elenco breve di viste, livelli o risposte come «Sì», «No» e «Forse» usa un [controllo segmentato](/it/smart/actions/segmented/) con un pulsante per opzione. Tab porta il focus nel gruppo, le frecce lo spostano selezionando l’opzione, Spazio e Invio confermano la selezione. I lettori di schermo lo identificano come un gruppo di pulsanti di opzione. Se manca spazio, i pulsanti vanno a capo e il controllo rimane lo stesso. `size` accetta `1/2`, `1` o `2`; il valore predefinito è la dimensione del pannello. La barra ha la stessa altezza di un pulsante della stessa dimensione e si allinea ai campi adiacenti. La scelta conserva il tipo del valore: se l’opzione «2» ha valore numerico, l’host riceve il numero `2`. Un secondo clic sull’opzione selezionata svuota il campo facoltativo (`null`). In un campo obbligatorio la selezione rimane attiva. Con `readonly: true` la scelta corrente è visibile ma non si può cambiare. Con un campo disabilitato è disabilitato l’intero gruppo.

`renderCellField(field, value, host)` restituisce il contenuto della cella nel formato che l’host fornisce alla tabella: stringa, oggetto `{component: {type, props}}` o array di tali valori. Per colori e codice restituisce un template Lit. Il valore `null` indica di mostrare il valore originale. Gli elementi della cella usano `line` pari a `1/2`, invece di una dimensione del controllo, per non aumentare l’altezza della riga.

`renderFilterField(field, host)` restituisce il template del controllo di filtro. `FILTER_RENDERERS` espone le stesse funzioni per tipo di proprietà o per nome del controllo: `range`, `date-range`, `multi-select`, `single-select`, `entity-multi-select`, `entity-single-select`.

## Host e modifiche

Le funzioni di rendering non emettono eventi propri. L’editor ascolta `change` sul controllo del modulo e, per stringa, testo, numero e codice, anche `input`. Chiama quindi `host.setFieldValue(field, value)`. L’host salva il valore e decide quando ridisegnare il campo.

| Tipo | Valore ricevuto da `setFieldValue` |
|:---|:---|
| `string`, `text`, `include` | Stringa. Con una maschera, il testo visibile comprende anche i caratteri fissi. |
| `email` | Indirizzo senza spazi iniziali o finali. Se la forma dell’indirizzo non è valida, il campo segnala «Inserisci un indirizzo email». Agli host con `setFieldError` trasmette il valore insieme all’errore; agli altri trasmette `undefined`. |
| `password` | Password digitata oppure `undefined` se il testo digitato è stato cancellato. |
| `number` | Numero oppure `null` per un campo vuoto. Se il valore iniziale è una stringa o se è impostato `precision`, restituisce una stringa decimale (per esempio `"1500.50"`) e blocca le cifre decimali in eccesso. Il template `stepper` usa il numero del [campo quantità](/it/smart/forms/quantity/), con incremento `step` e limiti `min` e `max`. Per i decimali usa `precision`, in sua assenza le cifre di `step`, altrimenti due cifre. Per gli interi non usa cifre decimali. |
| `date` | Stringa con la data. Se il valore contiene anche un’ora, conserva l’ora originale. |
| `datetime` | Data e ora ISO 8601, `null` quando il campo viene svuotato, `undefined` quando si torna al valore precedente. |
| `time` | Ora come stringa, `null` quando il campo viene svuotato, `undefined` quando si torna al valore precedente. |
| `boolean` | `true` o `false`. Un campo facoltativo ammette anche `null`. |
| `choice` | Valore dell’opzione. Il template `buttons` può restituire anche `null` se si preme di nuovo il pulsante selezionato. |
| `choices` | Array di valori. |
| `user`, `record`, `relation` | `{value, label}` del record selezionato oppure `null`. |
| `lookup` | `{value, label}` dell’opzione selezionata o `null`. Con `multiple` restituisce un array. |
| `file` | File rimasti dopo la rimozione, nella forma di un array, di un singolo file o di `null`. Con il template `image` per un solo file, il [campo immagine](/it/smart/forms/image-field/) restituisce un oggetto con il `File` in `file` e l’indirizzo in `href`, oppure `null` dopo «Rimuovi». |
| `color` | Stringa del colore. |

Gli altri metodi dell’host sono facoltativi. Ciascuno abilita una funzione specifica:

| Metodo dell’host | Funzione |
|:---|:---|
| `formatFieldValue(field, value)` | Formatta il valore per la vista e per le celle con data o numero. Restituisce una stringa oppure nessun valore. |
| `getFieldText(key)` | Fornisce i testi, per esempio «Sì», «Riprova» e «Carica altri». |
| `setFieldError(field, message)` | Riceve un errore che il controllo ha già mostrato (per esempio su una stringa con maschera). `null` indica che l’errore è stato corretto. |
| `getFieldOptionsPage(field)` | Restituisce una pagina di record candidati alla selezione, in forma `{items, status, nextCursor}`. |
| `loadFieldOptions(field, {cursor, search})` | Richiede la pagina successiva o avvia una ricerca. |
| `getFieldOptionSearch(field)`, `setFieldOptionSearch(field, text)` | Leggono e aggiornano il testo di ricerca nel selettore dei record. |
| `startFieldUpload(field, items)`, `getFieldUploads(field)` | Gestiscono il trasferimento dei file. L’area di caricamento compare solo se entrambi i metodi sono disponibili. |
| `retryFieldUpload(field, index)` | Riprova il caricamento di un file. |

Il filtro usa come host lo stato della finestra dei filtri della tabella. `getFilterControlValue(key)` e `patchTempFilterValue(key, {value, values, operator, currency})` leggono e aggiornano il valore. L’elenco `values` contiene i valori incollati nella condizione `in`. Nei campi monetari che supportano più valute, `currency` identifica la valuta. Gli identificatori degli operatori usano il formato `snake_case`, ad esempio `not_empty`, `last_days` e `next_days`. `getFilterOperatorLabel(operator)` restituisce l’etichetta dell’operatore. `getVisibleFilterOptions(field)` e `renderFilterOption(field, option)` gestiscono le opzioni visibili. `getFilterOptionSearch(key)` e `patchTempFilterOptionSearch(key, search)` gestiscono la ricerca nelle opzioni. `getEndpointFilterPage(field)` e `loadEndpointFilterPage(field, cursor, search)` caricano le opzioni dal server. `host.size` imposta la dimensione dei controlli del filtro.

## Chiamare le funzioni di rendering

### Valore in sola lettura

```js
const set = await SF.whenFieldRenderers();
const field = {key: 'weight', label: 'Peso', propertyType: 'number', unit: 'kg'};
SF.render(set.renderViewField(field, 2.5), document.querySelector('#weight'));
```

### Campo modificabile

```js
const values = {title: 'SIMAI: Pagamenti'};
const host = {
  setFieldValue(field, value) {
    values[field.key] = value;
  },
};
const field = {key: 'title', label: 'Nome', propertyType: 'string', required: true};
SF.render(set.renderEditField(field, values.title, host, {size: '1/2'}), document.querySelector('#title'));
```

### Cella di tabella

```js
const status = {key: 'status', propertyType: 'choice', options: [
  {value: 'live', label: 'Pubblicato', color: 'success'},
]};
set.renderCellField(status, 'live');
// {component: {type: 'badge', props: {line: '1/2', text: 'Pubblicato', appearance: 'tonal', scheme: 'success'}}}
```

### Esempio di visualizzazione, modifica e rendering in una cella

La pagina attende le funzioni con `SF.whenFieldRenderers()` e disegna quattro campi in sola lettura e due modificabili. Sotto i campi mostra ciò che riceve l’host e il contenuto di una cella:

:::example {id="guide/field-renderers/overview" label="Anteprima"}
:::

La [galleria dei tipi di proprietà](/it/guide/smart-components/property-types/) mostra ciascun tipo e template nelle modalità di visualizzazione e modifica.

## Tipi di proprietà

La tabella viene generata dal registro della distribuzione, lo stesso esposto nella pagina tramite `SF.fieldRenderers.registry`, con `node scripts/build-property-types-reference.mjs`. Eventuali modifiche manuali non coinciderebbero con la distribuzione al controllo successivo.

Le colonne «Visualizzazione» e «Modifica» indicano se il tipo dispone di una vista e di un controllo di modifica propri. Per «Cella» e «Filtro», «dedicata» indica la presenza di una funzione specifica per il tipo. Con «testuale» la cella mostra il valore così com’è e il filtro usa la ricerca testuale.

| Tipo | Nome | Template | Parametri | Visualizzazione | Modifica | Cella | Filtro |
|:---|:---|:---|:---|:---|:---|:---|:---|
| `string` | Stringa | `input` — Campo di input (predefinito) | `placeholder`, `mask`, `nullable`, `required`, `readonly` | sì | sì | dedicata | dedicata |
| `phone` | Telefono | `phone_input` — Telefono con prefisso internazionale (predefinito) | `defaultCountry`, `required`, `readonly` | sì | sì | dedicata | dedicata |
| `password` | Password | `input` — Campo password (predefinito) | `placeholder`, `required`, `readonly` | sì | sì | dedicata | dedicata |
| `url` | Indirizzo web | `input` — Campo indirizzo (predefinito) | `placeholder`, `required`, `readonly` | sì | sì | dedicata | dedicata |
| `email` | Email | `input` — Campo email (predefinito) | `placeholder`, `autocomplete`, `required`, `readonly` | sì | sì | dedicata | dedicata |
| `link` | Collegamento con testo | `link` — Collegamento (predefinito) | `required`, `readonly` | sì | sì | dedicata | dedicata |
| `ru.inn` | Identificativo fiscale russo (INN) | `input` — Campo numerico (predefinito) | `holder`, `placeholder`, `required`, `readonly` | sì | sì | dedicata | dedicata |
| `text` | Testo | `textarea` — Campo su più righe (predefinito) | `placeholder`, `required`, `readonly` | sì | sì | testuale | dedicata |
| `html` | Testo formattato | `editor` — Editor (predefinito) | `placeholder`, `required`, `readonly` | sì | sì | dedicata | testuale |
| `number` | Numero | `input` — Campo numerico (predefinito), `stepper` — Pulsanti «−» e «+», `scale` — Scala di livello, `meter` — Quota rispetto al limite | `decimals`, `unit`, `min`, `max`, `step`, `precision`, `low`, `high`, `optimum`, `required`, `readonly` | sì | sì | dedicata | dedicata |
| `date` | Data | `datepicker` — Campo data con calendario (predefinito) | `min`, `max`, `format`, `required`, `readonly` | sì | sì | dedicata | dedicata |
| `datetime` | Data e ora | `datepicker` — Campo data e ora (predefinito) | `min`, `max`, `step`, `format`, `required`, `readonly` | sì | sì | dedicata | dedicata |
| `time` | Ora | `timepicker` — Campo ora (predefinito) | `min`, `max`, `step`, `required`, `readonly` | sì | sì | dedicata | dedicata |
| `boolean` | Sì o no | `switch` — Interruttore (predefinito), `checkbox` — Casella di controllo, `buttons` — Pulsanti «Sì / No» | `trueText`, `falseText`, `required`, `readonly` | sì | sì | dedicata | dedicata |
| `choice` | Scelta singola | `dropdown` — Menu a discesa (predefinito), `buttons` — Pulsanti | `options`, `required`, `readonly` | sì | sì | dedicata | dedicata |
| `choices` | Scelta multipla | `dropdown` — Menu a discesa (predefinito), `checklist` — Caselle di controllo, `badges` — Badge | `options`, `required`, `readonly` | sì | sì | dedicata | dedicata |
| `user` | Utente | `reference_picker` — Selettore dipendenti (predefinito) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | sì | sì | dedicata | dedicata |
| `record` | Record | `reference_picker` — Selettore record (predefinito) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | sì | sì | dedicata | dedicata |
| `relation` | Relazione | `reference_picker` — Selettore record (predefinito) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | sì | sì | dedicata | dedicata |
| `lookup` | Voce di un repertorio | `source_picker` — Selettore del repertorio (predefinito) | `options`, `multiple`, `placeholder`, `searchPlaceholder`, `required`, `readonly` | sì | sì | dedicata | dedicata |
| `file` | File | `upload` — Caricamento file (predefinito), `image` — Immagine, `image_card` — Scheda immagine, `image_list` — Elenco immagini | `accept`, `multiple`, `formats`, `uploadText`, `uploadSupportingText`, `uploadHint`, `required`, `readonly` | sì | sì | dedicata | dedicata |
| `color` | Colore | `color_picker` — Selettore colore (predefinito) | `required`, `readonly` | sì | sì | dedicata | dedicata |
| `include` | Codice | `script` — Codice (predefinito) | `required`, `readonly` | sì | sì | dedicata | testuale |
| `money` | Importo | `money_input` — Importo con valuta (predefinito) | `currency`, `currencies`, `currencyDisplay`, `min`, `max`, `placeholder`, `required`, `readonly` | sì | sì | dedicata | dedicata |
| `percent` | Percentuale | `input` — Campo numerico (predefinito), `stepper` — Pulsanti «−» e «+», `scale` — Scala di livello, `meter` — Quota rispetto al limite | `decimals`, `min`, `max`, `step`, `precision`, `placeholder`, `required`, `readonly` | sì | sì | dedicata | dedicata |
| `items` | Righe | `rows` — Tabella di righe (predefinito) | `columns`, `minRows`, `maxRows`, `required`, `readonly` | no | no | dedicata | dedicata |
| `complex` | Composto | `parts` — Parti (predefinito) | `parts`, `required`, `readonly` | no | no | testuale | testuale |
| `ru.requisites` | Dati identificativi russi | `requisites` — Blocco di dati identificativi (predefinito) | `parts`, `required`, `readonly` | no | no | testuale | testuale |
