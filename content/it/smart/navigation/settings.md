---
title: "Impostazioni"
description: "Modifica interruttori, opzioni e cursori in un pannello compatto vicino al pulsante di apertura o nel flusso della pagina."
---

# Impostazioni

:badge[sf-settings]{value=1.13.4 variant=outline scheme=on-surface size=1/2}

Usa il pannello delle impostazioni per preferenze che si modificano sul posto: tema e dimensione del testo di un lettore, densità di una tabella o suoni di una chat. Ogni impostazione contiene il proprio valore. La pagina applica il risultato, ad esempio cambia tema o aggiorna la tabella. Per affiancare una o due preferenze ai comandi di un oggetto usa il [menu contestuale](/it/smart/navigation/context-menu/).

## Esempio

:::example {id="smart-components/settings/overview" label="Preferenze di lettura" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

## Markup

Passa `items` in un blocco JSON generato dal server dentro l’elemento oppure assegna `settings.items = [...]`. Inserisci il pulsante di apertura come figlio senza attributo `slot`.

```html
<sf-settings look="drill" label="Impostazioni di lettura">
  <sf-button-icon icon="tune" appearance="ghost" scheme="on-surface" size="1/2" aria-label="Impostazioni di lettura"></sf-button-icon>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "theme", "type": "choice", "text": "Tema", "icon": "contrast", "value": "system", "options": [
        {"id": "system", "text": "Come il sistema", "icon": "computer"},
        {"id": "light", "text": "Chiaro", "icon": "light_mode"},
        {"id": "dark", "text": "Scuro", "icon": "dark_mode"}]},
      {"id": "sound", "type": "switch", "text": "Suono", "icon": "volume_up", "value": true}
    ]}
  </script>
</sf-settings>
```

Il campo `type` determina il tipo di riga.

| `type` | Riga | `value` |
|:---|:---|:---|
| `switch` | Etichetta e interruttore. | `true` o `false` |
| `choice` | Etichetta e `options: [{id, text, icon?}]`. | ID dell’opzione scelta |
| `range` | Etichetta, cursore e numero con `min`, `max`, `step` e `unit`. | Numero |
| `color` | Campione e nome del colore, tavolozza e selezione personalizzata. Accetta `options` e `custom`. | Nome della tinta o `#rrggbb` |
| `heading` | Titolo della sezione. | — |
| `separator` | Divisore. | — |
| `group` | Impostazioni in `items` sotto il titolo `text`. | — |

Ogni impostazione ha un `id` usato da eventi e metodi e un’etichetta `text`. `icon`, `caption` (seconda riga) e `disabled` sono opzionali. Leggi tutti i valori correnti nella proprietà `values`, una mappa per ID, ad esempio `{theme: "dark", font: 16}`.

Il componente utilizza il [menu contestuale](/it/smart/navigation/context-menu/) per righe, interruttori, opzioni, cursori e comandi da tastiera. Le variabili pubbliche del menu si applicano anche a questo pannello.

## Varianti

### Aspetto

`look` • predefinito `drill` • [attributi](#attributi)

Puoi presentare le stesse preferenze in due modi, oppure usare `panel` per le impostazioni di un elenco. Il vecchio nome `tiles` è accettato come `drill` fino al 1º gennaio 2027; gli interruttori diventano righe.

#### Navigazione per livelli

La modalità predefinita mostra il valore corrente sotto ogni etichetta e una freccia all’estremità. Aprendo una riga si vedono le opzioni nello stesso pannello, con un pulsante per tornare indietro. Le opzioni occupano la larghezza del pannello e uno sfondo tenue distingue la scelta, senza segno di spunta. Gli interruttori restano in righe proprie. È adatta a elenchi lunghi di temi, lingue o dimensioni del testo.

:::example {id="smart-components/settings/drill" label="Navigazione per livelli" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

#### Disposizione in righe

L’etichetta si trova all’inizio della riga e il controllo alla fine. Opzioni brevi, interruttore o cursore restano a portata di mano senza aprire un altro livello. È utile per personalizzare una tabella o un elenco.

:::example {id="smart-components/settings/rows" label="Impostazioni in righe" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

#### Pannello per le impostazioni di un elenco

`look`, `apply`, `search` • [attributi](#attributi)

Usa `look="panel"` per filtri, colonne e ordinamento di elenchi o tabelle. Inserisci il pulsante in `sf-settings`. Il pannello compare sotto il pulsante sopra la pagina, o dal basso su telefono.

- **Sezioni e schede.** I gruppi (`type: "group"`) diventano sezioni in una sola area scorrevole. Se sono presenti la ricerca e un gruppo con un elenco di campi, diventano schede.
- **Elenco di campi.** Usa `type: "fields"` per molte caselle, ad esempio le colonne di una tabella. Il campo selezionato ha uno sfondo tenue e una spunta finale. Con `sortable` puoi riordinare dalla maniglia o con Alt e frecce. Con `pinnable` puoi fissare i campi in alto.
- **Ricerca.** `search` aggiunge un campo che filtra mentre si digita, utile da una decina di righe.
- **Applicazione.** Con `apply="instant"` le modifiche hanno effetto subito e il piè di pagina offre il ripristino. Con `apply="button"` si accumulano fino a «Applica (N)». Chiudere senza applicare le scarta.

:::example {id="smart-components/settings/panel" label="Filtri e colonne" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-open sf-settings-close" log_console=true log_open=false}
:::

```html
<sf-settings look="panel" apply="button" label="Filtro">
  <sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="Filtro"></sf-button>
</sf-settings>
```

### Dimensioni

`size` • predefinito `1` • [attributi](#attributi)

Livello della scala delle dimensioni del menu: `1` (predefinito) produce righe alte 40 px, `1/2` righe di 32 px. Una schermata compatta è data dall’area (vedi «Densità» più avanti), non da `size`. La larghezza del pannello è indipendente dalla dimensione.

:::example {id="smart-components/settings/sizes" label="Taglie 1/2 e 1" preview=sandbox}
:::

### Densità

`data-sf-density` • [densità](/it/guide/size-and-type/density/)

Nella densità compatta, con `data-sf-density="compact"` sulla radice della
schermata o del pannello, le righe del pannello scendono di un livello insieme a pulsanti e campi. Non
esiste un attributo di densità separato; un `size` esplicito prevale sulla
densità. Sul telefono i due esempi sono uguali: lì la densità non ha effetto.

:::example {id="smart-components/settings/density" label="Normale e compatta" preview=inline}
:::

## Stati

### Impostazione disabilitata

Con `disabled` la riga viene saltata dalle frecce e il valore non cambia. Su un’opzione di scelta `disabled` riguarda solo quell’opzione.

:::example {id="smart-components/settings/state-disabled" label="Impostazione disabilitata" preview=sandbox}
:::

## Comportamento

### Vicino a un pulsante o nel flusso della pagina

Per aprire il pannello sopra la pagina, inserisci il pulsante senza slot (slot predefinito del controllo di apertura) o collega con `for` uno o più ID separati da spazi. Il pannello si apre sotto il pulsante nel livello superiore, senza essere tagliato dalle aree scorrevoli. Esc o un clic esterno lo chiude e restituisce il focus al pulsante.

```html
<sf-button id="table-view-settings" icon-start="tune" text="Vista"></sf-button>
<sf-settings for="table-view-settings" look="rows" label="Vista della tabella">…</sf-settings>
```

:::example {id="smart-components/settings/for" label="Pulsante esterno" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

Senza pulsante né `for` il pannello resta aperto nel flusso normale, ad esempio nella barra laterale o nella pagina delle impostazioni.

### Tema e colore

`type: color` • [attributi](#attributi)

Usa lo stesso menu compatto per tema e colore principale. La riga del colore mostra il campione corrente e il nome sotto l’etichetta. Aprendola compaiono dieci campioni e l’opzione per un colore personalizzato. Quest’ultima chiude il menu e apre il componente [Colore](/it/smart/forms/color/). Il valore è il nome di una tinta (`blue`) o un colore personalizzato (`#00838f`). Usa `options` per una tavolozza diversa o `custom: false` per limitare ai campioni.

Il menu conserva i valori. La pagina applica `theme-light` o `theme-dark` alla propria area e la tavolozza generata da `SF.ThemePalette`. Vedi la scheda JavaScript.

:::example {id="smart-components/settings/theme-color" label="Tema e colore" preview=sandbox log="sf-settings-change sf-settings-changed" log_console=true log_open=false}
:::

### Larghezza

Le tre disposizioni sono larghe 280 px per impostazione predefinita. Le etichette lunghe possono andare a capo, i valori lunghi si abbreviano con puntini e si leggono per intero nel suggerimento. Per cambiare la larghezza usa `--sf-context-menu-inline-size`.

:::example {id="smart-components/settings/long" label="Nomi e valori lunghi" preview=sandbox}
:::

### Telefono e computer

`device` • predefinito `auto` • [attributi](#attributi)

Con `devices: ["phone"]` o `["desktop"]` una voce, un’opzione o un campo appare solo nella disposizione indicata. Le voci nascoste conservano i valori in `values`, nel ripristino e in `remember`. Sotto 600 px di spazio disponibile nel contenitore dimensionale più vicino, o nella pagina se manca, vale `phone`; da 600 px vale `desktop`. Vedi [Schermi tattili](/it/guide/size-and-type/touch-screens/).

Con `phoneSwitch: true` un solo elenco gestisce le colonne su computer e telefono. La casella regola la visibilità su computer e l’interruttore per il telefono il campo `phone`. L’ordine è condiviso. Il valore diventa `[{id, checked, pinned, phone}]`. Su un’opzione, `phoneSwitch: false` riserva spazio ma non mostra l’interruttore, ad esempio per una colonna di sistema. Sui dispositivi tattili l’area del controllo misura 44 px.

:::example {id="smart-components/settings/phone-columns" label="Colonne su computer e telefono" preview=sandbox log="sf-settings-change sf-settings-changed" log_console=true log_open=false}
:::

```js
settings.items = [{type: 'group', text: 'Colonne', items: [{
  id: 'columns', type: 'fields', text: 'Colonne', sortable: true, phoneSwitch: true,
  options: [
    {id: 'title', text: 'Ordine', checked: true, phone: true, sortable: false, phoneSwitch: false},
    {id: 'client', text: 'Cliente', checked: true, phone: true},
    {id: 'manager', text: 'Responsabile', checked: true},
  ],
}]}, {id: 'nowrap', type: 'switch', text: 'Mantieni il testo su una riga', value: false, devices: ['desktop']}];
```

### Cambiare un valore

La modifica dell’utente genera prima una richiesta e poi una notifica.

| Evento | Quando viene emesso |
|:---|:---|
| `sf-settings-change` | Prima della scrittura del valore. Annullabile. Contiene `{id, value, previous, item}`. |
| `sf-settings-changed` | Dopo aver scritto e visualizzato il nuovo valore. Contiene `{id, value, previous, item}`. |
| `sf-settings-reset` | Quando l’utente richiede i valori dichiarati inizialmente. Annullabile. |

Applica il risultato quando arriva `sf-settings-changed`. Se deve approvarlo il server, annulla `sf-settings-change` e chiama `setValue` dopo la conferma. Nel frattempo la riga mostra il valore precedente. Gli eventi interni del menu rimangono nel componente.

```js
settings.addEventListener('sf-settings-change', async (event) => {
  event.preventDefault();
  const {id, value} = event.detail;
  if (await save(id, value)) settings.setValue(id, value);
});
```

Nella demo il server accetta ogni modifica tranne l’attivazione delle notifiche push. L’interruttore corrispondente resta spento.

:::example {id="smart-components/settings/server" label="Conferma del server" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

### Metodi

| Metodo | Operazione | Risultato |
|:---|:---|:---|
| `setValue(id, value)` | Imposta un valore senza eventi. | `applied` o `refused` con motivo `not-found` o `invalid` |
| `setAll(values)` | Imposta una mappa di ID e valori senza eventi. | `{outcome: "applied", count}` o `not-found` se nessun ID corrisponde |
| `show(id)` | Apre e porta il focus sull’impostazione, entrando nel relativo livello in modalità drill. | `applied`, `refused/not-found`, `unavailable/no-trigger` o `cancelled` |
| `reset()` | Richiede `sf-settings-reset`, ripristina i valori dichiarati ed emette `sf-settings-changed` per quelli cambiati. | `{outcome: "applied", count}` o `cancelled` |

I valori dichiarati sono quelli forniti inizialmente dalla pagina in `items`.

:::example {id="smart-components/settings/api" label="Metodi da JavaScript" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

### Memorizzare le preferenze

Con `remember="nome"` i valori vengono salvati sotto `sf-settings/nome` in `SF.Preferences` e nel browser sotto `sf-pref:sf-settings/nome` in `localStorage`. Li riceve anche un host registrato con `SF.Preferences.useHost`. Dopo ogni modifica vengono salvati e all’avvio ripristinati prima del rendering, senza cambiamenti visibili né eventi. Leggi `values` dopo la registrazione dell’elemento.

```js
await customElements.whenDefined('sf-settings');
applyTheme(settings.values.theme);
```

Nella demo cambia un’impostazione e ricrea il componente. Il nuovo elemento, pur avendo gli stessi valori iniziali dichiarati, mostra quelli salvati.

:::example {id="smart-components/settings/remember" label="Valori memorizzati" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

## Accessibilità

- Il pannello è un menu con il nome in `label`, per impostazione predefinita «Impostazioni» nella lingua della pagina. Gli interruttori hanno ruolo `menuitemcheckbox`, le opzioni `menuitemradio` e i cursori `slider`.
- Il pulsante di apertura espone `aria-haspopup="menu"` e `aria-expanded`. Aprendo il pannello, il focus passa alla prima riga; alla chiusura torna sul pulsante. Un pannello in linea lascia il focus al suo posto.
- Su e Giù scorrono le righe, Home ed End raggiungono gli estremi. Invio o Spazio azionano un interruttore, scelgono un’opzione o aprono un livello. Destra entra nel livello, Sinistra o Esc tornano indietro. Al livello principale Esc chiude. Su un cursore le frecce orizzontali cambiano il valore di un incremento. Tab esce dal pannello e lo chiude se è aperto sopra la pagina.
- Assegna `aria-label` al pulsante di apertura con sola icona.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `look` | stringa | `drill` | `drill`, `rows`, `panel` | `drill` apre le opzioni in un livello, `rows` mostra i controlli in riga, `panel` offre un pannello per filtri o colonne. Il vecchio nome `tiles` equivale a `drill` fino al 1º gennaio 2027. |
| `apply` | stringa | `instant` | `instant`, `button` | Modalità di applicazione: subito oppure premendo il pulsante di conferma. Chiudere senza confermare scarta le modifiche in sospeso. |
| `search` | booleano | falso | — | Aggiunge la ricerca alle voci del pannello. |
| `size` | stringa | `1` | `1/2`, `1` | Taglia delle righe del menu: 40 px con `1` o 32 px con `1/2`. |
| `for` | stringa | vuoto | — | ID dei controlli di apertura esterni, separati da spazi. |
| `remember` | stringa | vuoto | — | Chiave delle preferenze personali per le impostazioni. |
| `device` | stringa | `auto` | `auto`, `phone`, `desktop` | Mostra le voci per telefono o computer. In `auto` la soglia è la larghezza disponibile di 600 px. |
| `label` | stringa | — | — | Nome accessibile del pannello. |
| `apply-count` | numero | — | — | Numero visualizzato nell’azione di applicazione, ad esempio il totale dei risultati del filtro. |
| `close-label` | stringa | — | — | Nome del controllo di chiusura. |
| `reset-label` | stringa | — | — | Testo dell’azione di ripristino. |
| `search-placeholder` | stringa | — | — | Segnaposto del campo di ricerca. |
| `empty-text` | stringa | — | — | Testo da mostrare quando non ci sono risultati. |
| `pin-label` | stringa | — | — | Nome dell’azione che fissa un campo. |
| `unpin-label` | stringa | — | — | Nome dell’azione che rimuove il fissaggio. |
| `move-label` | stringa | — | — | Nome del controllo usato per spostare un campo. |
| `items` | elenco | `[]` | — | Ogni impostazione ha il proprio valore. Gli interruttori usano un valore booleano. Nelle impostazioni di tipo `choice` il valore è l’ID dell’opzione e ciascuna opzione accetta `id`, `text`, `icon` e `swatch`. `swatch` accetta un colore CSS o una coppia `{light, dark}`. Un colore valido appare come un cerchio prima dell’etichetta in qualsiasi vista e prevale sull’icona. I colori non validi vengono ignorati. Gli intervalli accettano `min`, `max`, `step` e `unit`. I colori accettano un tono della palette o `#rrggbb`, con dieci toni predefiniti, `options` opzionale e `custom: false` per omettere «Colore personalizzato», che apre `sf-input-color` nella vista personalizzata. Sono disponibili titoli, separatori e gruppi. Le impostazioni accettano `icon` e `caption`. Impostazioni e opzioni accettano `disabled`. Il vecchio flag `tile` viene ignorato. Fornisci i dati come proprietà o in un blocco JSON generato dal server. Nella vista `panel`, le opzioni dei campi accettano `id`, `text`, `checked`, `pinned` e `disabled`. Con `sortable` si possono ordinare usando la maniglia o Alt+frecce. Con `pinnable` i campi fissati appaiono in cima. Il valore è l’elenco ordinato `[{id, checked, pinned}]`. Anche le opzioni di `choice` possono essere ordinabili e fissabili, per esempio per i filtri salvati. Lo sfondo indica la selezione, la maniglia è all’inizio e il pulsante di fissaggio alla fine. Il valore rimane l’ID selezionato e gli eventi `arrange` e `arranged` comunicano l’ordine come `[{id, pinned}]`. Un’opzione con `sortable: false` o `pinnable: false` mantiene la sua posizione e riserva lo spazio del controllo corrispondente. Le impostazioni, le voci di un gruppo e le opzioni di `fields` e `choice` possono usare `devices: ["phone"]` o `["desktop"]` con SF.device. Nelle altre disposizioni vengono nascoste, conservando il valore. Con `phoneSwitch: true`, ogni campo ha anche l’interruttore «Su telefono» e il valore è `[{id, checked, pinned, phone}]`. Per un’opzione con `phoneSwitch: false` si riserva lo spazio senza mostrare l’interruttore. |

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
| `setValue(args: object)` | oggetto | Imposta il valore di una voce senza eventi. Rifiuta ID sconosciuti e valori non ammessi. |
| `setAll(args: object)` | oggetto | Applica una mappa di valori senza eventi. Il risultato include il numero di corrispondenze. |
| `show(args: object\|string)` | `Promise<object>` | Apre il pannello e raggiunge l’impostazione indicata. |
| `reset()` | oggetto | Ripristina i valori dichiarati dopo un evento annullabile. Notifica ciascun cambiamento applicato. |
| `open(args?: object)` | `Promise<object>` | Apre il pannello associato al pulsante di apertura. |
| `close()` | oggetto | Chiude il pannello aperto e riporta il focus al pulsante. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-settings-change` | `{ id: string, value: any, previous: any, item: object }` | Richiesta annullabile prima della modifica. |
| `sf-settings-changed` | `{ id: string, value: any, previous: any, item: object }` | Dopo l’applicazione e la visualizzazione del valore. |
| `sf-settings-reset` | oggetto vuoto | Richiesta annullabile di ripristino. |
| `sf-settings-open` | oggetto vuoto | Prima dell’apertura. Annullabile. |
| `sf-settings-opened` | oggetto vuoto | Dopo l’apertura. |
| `sf-settings-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | Prima della chiusura. Annullabile. |
| `sf-settings-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Dopo la chiusura. |
| `sf-settings-arrange` | `{ id: string, order: array, previous: array, value: any, item: object }` | Richiesta di modifica dell’ordine o del fissaggio dei campi. |
| `sf-settings-arranged` | `{ id: string, order: array, previous: array, value: any, item: object }` | Dopo aver applicato la nuova disposizione. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-settings>`, contratto `smart.settings`, versione `1.13.4` |
| Distribuzione | Versione del Framework `ui-87018fb0417e` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Il server riserva lo spazio con `data-sf-skeleton="block"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Menu con nome accessibile. Frecce, Home ed End percorrono le righe; Invio e Spazio attivano. Esc torna indietro o chiude e riporta il focus al pulsante. |
| Sorgente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/settings` |
| Regola delle classi | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-settings` |

## Vedi anche

- [Menu contestuale](/it/smart/navigation/context-menu/) — righe e controlli utilizzati nel pannello.
- [Selettore della lingua](/it/smart/navigation/language/) — controllo dedicato alla lingua del sito.
- [Pulsanti con icona](/it/smart/actions/icon-buttons/) — possibili controlli di apertura.
- [Barra degli strumenti di un elenco](/it/recipes/find/list-toolbar/) — ricetta in inglese.
