---
title: "Menu contestuale"
description: "Mostra le azioni disponibili per un oggetto in un menu compatto utilizzabile da tastiera."
---

# Menu contestuale

:badge[sf-menu-context]{value=1.29.1 variant=outline scheme=on-surface size=1/2}

Il menu contestuale raggruppa le azioni su una pagina, riga di tabella, file o profilo. Puoi percorrere le voci con la tastiera. Fornisci i dati e chiama `openFor` per aprire il menu accanto a un pulsante. Per scegliere un valore in un modulo usa l’[elenco a discesa](/it/smart/navigation/dropdown/). Per un pannello dedicato alle preferenze usa [Impostazioni](/it/smart/navigation/settings/).

Per la versione in markup statico senza JavaScript vedi [Menu contestuale con classi CSS](/it/components/navigation/context-menu/).

## Esempio

:::example {id="smart-components/context-menu/overview" label="Azioni su un file"}
:::

## Markup

Assegna al menu un nome accessibile e delle voci. Con `popup` rimane nascosto fino all’apertura.

```html
<sf-menu-context popup aria-label="Azioni della pagina"></sf-menu-context>
```

Per un menu di azioni, specifica `entries` e `popup`. Chiama `toggleFor({anchor: button})` per aprirlo accanto al pulsante o chiuderlo se è già aperto lì. La selezione emette `sf-menu-context-select`.

:::example {id="smart-components/context-menu/standard" label="Menu delle azioni"}
:::

### Voci da dati

Passa `entries` come proprietà array o attributo JSON. Ha priorità su `items` e sul markup figlio. Un record senza `type` è una normale voce di menu.

- `id` identifica la voce negli eventi e `text` è l’etichetta.
- `icon` indica un’icona Material Symbols prima dell’etichetta. `caption` aggiunge una seconda riga.
- `value` mostra un valore corrente, ad esempio la lingua, e `shortcut` una scorciatoia. Sono indicazioni visive alla fine della riga.
- `kind: "check"` o `"radio"` rende la voce selezionabile. `checked` ne indica lo stato. Le caselle mostrano una spunta nella colonna delle icone; per la scelta singola si evidenzia la riga.
- `submenu` è un array di voci per il livello successivo.
- `danger` indica un’azione distruttiva, `disabled` una non disponibile e `current` la posizione corrente.
- `href` rende la voce un collegamento e `lang` specifica la lingua dell’etichetta.
- `avatar` mostra una foto o un logo al posto dell’icona iniziale. Senza immagine puoi fornire `initials`.

Usa `{type: "separator"}` per un divisore e `{type: "heading", text}` per il titolo di un gruppo. Se una voce ha un’icona, tutte riservano la colonna per mantenere allineate le etichette.

### Voci nel markup

Senza `entries`, il menu disegna gli elementi in `slot="content"`, inclusi `<sf-button>`, `<button>` e `<a href>`. Una voce tipica usa un `sf-button` di taglia `1/2`, aspetto `ghost` e schema `on-surface`. Usa la stessa taglia per tutte le voci. Le etichette sono allineate all’inizio.

In alternativa, passa a `items` un array di `{component, props}`. Per `component: "sf-button"` sono supportati `text`, `type` (aspetto), `scheme`, `size`, `iconLeft`, `iconRight`, `ariaLabel`, `disabled` e il gestore `"@click"`. Con il solo `text` compare testo semplice.

## Varianti

### Taglia delle voci

Le taglie sono `size="1/2"` (predefinita) e `"1"`. Le righe hanno l’altezza dei campi di pari taglia. Testo, icone, spaziature, ricerca e piè di pagina si ridimensionano insieme. I sottomenu ereditano la taglia.

:::example {id="smart-components/context-menu/sizes" label="Taglie del menu"}
:::

### Densità

`data-sf-density` • [densità](/it/guide/size-and-type/density/)

Nella densità compatta, con `data-sf-density="compact"` sulla radice della
schermata o del pannello, le righe del menu scendono di un livello insieme a pulsanti e campi. Non
esiste un attributo di densità separato; un `size` esplicito prevale sulla
densità. Sul telefono i due esempi sono uguali: lì la densità non ha effetto.

:::example {id="smart-components/context-menu/density" label="Normale e compatta" preview=inline}
:::

## Stati

### Voce disabilitata

`disabled` impedisce la selezione ed esclude la voce dalla navigazione con le frecce. `danger` segnala un’azione distruttiva e `current` la posizione corrente.

:::example {id="smart-components/context-menu/state-disabled" label="Voce disabilitata"}
:::

### Caselle di controllo

Con `kind: "check"` le caselle sono indipendenti. `checked` indica la spunta nella colonna iniziale delle icone. Se un livello contiene una casella, tutte le righe riservano la colonna. Una voce non selezionata può mostrare lì la propria icona. Lo stato è conservato dall’applicazione. Vedi [Selezionare una voce](#selezionare-una-voce).

:::example {id="smart-components/context-menu/state-checked" label="Caselle selezionate"}
:::

### Riga selezionata

Per una scelta singola (`kind: "radio"` o elenco aperto nello stesso pannello), uno sfondo tenue identifica la riga attiva. Senza spunta finale né spazio riservato, `value` si allinea al margine interno. Il passaggio del puntatore usa uno sfondo neutro e il focus da tastiera un contorno. La classe della selezione è `.sf-context-menu-item--chosen`.

:::example {id="smart-components/context-menu/state-chosen" label="Riga selezionata"}
:::

## Comportamento

### Aprire il menu accanto a un pulsante

`openFor({anchor: button, options})` apre il menu nel livello superiore della pagina, senza ritagli dovuti ad aree scorrevoli o tabelle. Parte sotto il pulsante, all’inizio della riga, e cambia lato o posizione vicino ai bordi. Se è più alto della finestra, le righe scorrono. Il sottomenu si apre a lato con la prima voce allineata al genitore. La larghezza segue la voce più lunga, fra `--sf-e8` e `--sf-g2`. Regola il minimo con `--sf-context-menu--min-inline-size`.

In `options`, `side` accetta `block-end` (predefinito), `block-start`, `inline-start`, `inline-end`; `align` accetta `start` (predefinito), `center`, `end`; `focus` accetta `first` (predefinito), `last`, `none`. `toggleFor({anchor: button, options})` chiude il menu se già aperto sullo stesso pulsante, altrimenti lo apre. `close()` chiude anche i sottomenu.

Con `openFor`, Esc chiude un livello. Tab, un clic esterno o una selezione chiudono il menu e ripristinano il focus precedente o sul pulsante. `sf-menu-context-open` e `sf-menu-context-close` segnalano apertura e chiusura. Le promesse restituite da `openFor` e `toggleFor` si risolvono con `{outcome: "applied", value}` per lo stato finale, `refused` con `prevented` o `invalid` per apertura annullata o argomento non valido, o `unavailable` in assenza di un punto di apertura. Attendi il risultato se l’operazione successiva ne dipende.

Ogni pulsante della demo apre lo stesso menu su un lato diverso. Il registro indica apertura e chiusura.

:::example {id="smart-components/context-menu/open-side" label="Apertura sui quattro lati" preview=sandbox log="sf-menu-context-open sf-menu-context-close" log_console=true log_open=false}
:::

### Selezionare una voce

A qualsiasi profondità la scelta emette un solo `sf-menu-context-select` sull’elemento. `event.detail` contiene `id` ed `entry`; per le voci selezionabili `checked` indica lo stato richiesto, altrimenti vale `null`. Dopo la scelta il menu si chiude. Per permettere più selezioni chiama `preventDefault()` sull’evento o imposta `keepOpen: true` sulla voce.

L’applicazione gestisce lo stato di `check` e `radio`. Dopo la scelta aggiorna `checked` e `value` in `entries`.

La demo delle colonne imposta `keepOpen: true` per permettere più modifiche senza riaprire il menu.

:::example {id="smart-components/context-menu/select" label="Visibilità delle colonne" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

### Larghezza e piè di pagina

Usa l’attributo `width` o `openFor({anchor: button, options: {width}})`.

- `content` (predefinito) adatta la larghezza alla riga più lunga fra `--sf-context-menu--min-inline-size` e `--sf-context-menu--max-inline-size`.
- `trigger` segue la larghezza del pulsante, ad esempio per un selettore di sito o un menu profilo. Il testo lungo viene abbreviato con puntini.
- Per una dimensione precisa usa una lunghezza CSS, ad esempio `16rem`.

In un pannello personalizzato con `slot="content"` usa `.sf-context-menu-top` per il titolo o la ricerca, `.sf-context-menu-body` per le righe scorrevoli e `slot="footer"` per azioni come Ripristina e Applica. I pulsanti hanno uguale larghezza e restano visibili mentre scorrono le righe.

```html
<sf-menu-context popup size="1/2" aria-label="Impostazioni">
  <div slot="content" class="sf-context-menu-body">…</div>
  <sf-button slot="footer" size="1/2" appearance="outline" scheme="on-surface" text="Ripristina"></sf-button>
  <sf-button slot="footer" size="1/2" text="Applica"></sf-button>
</sf-menu-context>
```

Nella demo il selettore del sito ha la larghezza del pulsante e abbrevia le righe lunghe. Nel filtro i pulsanti finali hanno larghezza uguale.

:::example {id="smart-components/context-menu/width-footer" label="Larghezza del pulsante e azioni finali"}
:::

### Menu gestito dalla pagina

Senza `popup` il menu viene generato sul posto. La pagina lo mostra dopo un clic sul pulsante o un clic contestuale e chiama `focus()` al termine del rendering. Dopo Esc o la selezione, nascondi il menu e riporta il focus al pulsante. La pagina controlla anche `aria-expanded`.

```js
const layer = document.querySelector('#file-menu-layer');
const menu = layer.querySelector('sf-menu-context');
const opener = document.querySelector('#file-menu-button');

opener.addEventListener('click', async () => {
  layer.hidden = false;
  opener.setAttribute('aria-expanded', 'true');
  await menu.whenRendered();
  menu.focus();
});

layer.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  layer.hidden = true;
  opener.setAttribute('aria-expanded', 'false');
  opener.focus();
});
```

Il pulsante File mostra e nasconde il menu nella demo. Esc o una selezione lo nasconde e riporta il focus al pulsante.

:::example {id="smart-components/context-menu/page-owned" label="Menu gestito dalla pagina"}
:::

### Un solo menu per la pagina

Con `SF.menu.open()` puoi aprire il menu delle azioni senza markup personalizzato. Posizionalo rispetto a un pulsante o alle coordinate della finestra. Tutta la pagina condivide una sola istanza. Al primo uso il Loader carica `<sf-menu-context>`. In una finestra di dialogo aperta il menu resta al suo interno. La promessa si risolve con `{id, entry}` oppure con `null` alla chiusura senza scelta; non viene rifiutata.

```js
const choice = await SF.menu.open({
  anchor: button,                       // oppure coordinate x e y nella finestra
  label: 'Azioni sul file',            // nome accessibile del menu
  entries: [{id: 'rename', text: 'Rinomina'}, {id: 'delete', text: 'Elimina', danger: true}],
  returnTo: row,                        // elemento a cui restituire il focus
});
if (choice?.id === 'delete') remove(row);
```

Premere di nuovo lo stesso pulsante chiude il menu. Aprirne un altro chiude il precedente e risolve la sua richiesta con `null`. Passa le stesse `entries` del componente. Indica la taglia o eredita quella del pulsante. Il focus torna a `returnTo` o all’elemento che lo aveva prima. Le azioni possono essere aperte dai puntini di una riga, da «Altro» nella barra, dal clic contestuale o dal tasto Menu.

:::example {id="smart-components/context-menu/page-menu" label="Azioni su una riga" preview=sandbox log_console=true log_open=false}
:::

### Sottomenu nello stesso pannello

Per impostazione predefinita `submenu="flyout"` apre il sottomenu accanto al genitore. Con `submenu="drill"` le voci sostituiscono quelle correnti nello stesso pannello. Il titolo del genitore e la freccia Indietro compaiono nell’intestazione. La larghezza resta costante a ogni livello.

```html
<sf-menu-context id="menu" popup submenu="drill" width="280px" aria-label="Vista"></sf-menu-context>
```

In modalità `drill` il `value` appare sotto il titolo. Un valore lungo viene abbreviato con puntini, con il testo completo nel suggerimento. La freccia resta allineata e i titoli possono andare a capo.

Esc o Freccia sinistra torna al livello superiore e riporta il focus alla voce di apertura. Solo al livello principale il menu si chiude. Destra e Invio aprono il livello successivo. Anche il clic sposta il focus, senza l’anello da tastiera.

Anche nei menu gestiti dalla pagina, Esc e Sinistra risalgono di un livello. I livelli annidati gestiscono Esc internamente, così la pagina nasconde il menu solo alla radice.

Apri la voce di ordinamento. Il valore lungo è abbreviato sotto il titolo; la freccia dell’intestazione riporta al menu precedente.

:::example {id="smart-components/context-menu/drill" label="Sottomenu nello stesso pannello" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

### Menu del profilo

Con `type: "header"` mostra un nome in `text`, una o più righe in `caption` e una foto in `avatar`. In assenza di foto, usa `initials` o le iniziali del nome. Una voce `choice` dispone le `options` in riga, ad esempio per scegliere il tema. La selezione evidenzia subito l’opzione ed emette il suo `id` con l’ID della riga in `group`. Il menu resta aperto salvo `keepOpen: false`. Con `type: "note"` puoi aggiungere una breve spiegazione.

Per cercare dentro un sottomenu, assegna alla voce `search: {placeholder, empty}`. Il filtro considera etichette, descrizioni e `keywords`, e mostra `empty` se non trova corrispondenze. All’apertura con mouse o tastiera il focus raggiunge il campo.

:::example {id="smart-components/context-menu/profile" label="Menu del profilo"}
:::

### Righe con valori

Le voci di tipo `switch`, `choice` o `range` mostrano e modificano valori. Usale per una o due preferenze accanto ai comandi, ad esempio il tema del profilo. `sf-menu-context-change` precede la scrittura ed è annullabile, `sf-menu-context-changed` la segue. Da codice usa `setValue`, `setAll`, `show` o `reset`. Per un pannello dedicato con tre disposizioni e salvataggio delle preferenze vedi [Impostazioni](/it/smart/navigation/settings/).

Nella demo trovi due comandi, un interruttore e il cursore dello zoom. Il registro riporta `sf-menu-context-changed` con il valore precedente e quello nuovo.

:::example {id="smart-components/context-menu/value-rows" label="Comandi e preferenze insieme" preview=sandbox log="sf-menu-context-changed" log_console=true log_open=false}
:::

### Ricerca

Imposta `search: {placeholder, empty}` sul menu o su una voce con sottomenu per aggiungere un campo di ricerca. Filtra etichette, descrizioni e `keywords`. Il testo `empty` appare in assenza di corrispondenze. All’apertura il campo riceve il focus; Freccia giù raggiunge le voci.

Il campo resta fisso sopra le righe scorrevoli. Il margine di 8 px segue la spaziatura del pannello in entrambe le taglie. Le righe mantengono l’allineamento di un menu senza ricerca, anche nei sottomenu e nella navigazione per livelli.

:::example {id="smart-components/context-menu/search" label="Ricerca nelle voci" preview=sandbox log_console=true log_open=false}
:::

### Ricerca gestita dall’applicazione

Quando le voci sono troppe per caricarle tutte, usa `search: {remote: true}`. Aggiunge il campo e disattiva il filtro locale. Ogni query emette `sf-menu-context-search` con `detail.query`. L’applicazione inserisce i risultati in `entries`. La stessa opzione su una voce abilita la ricerca remota nel suo sottomenu. Chiudere il menu non genera richieste.

```js
menu.search = {placeholder: 'Cerca un sito', empty: 'Nessun risultato', remote: true};
menu.addEventListener('sf-menu-context-search', async (event) => {
  menu.entries = await findSites(event.detail.query);
});
```

L’applicazione stabilisce quanti risultati restituire e come scartare quelli superati. La demo simula una risposta ritardata, restituisce i primi sei siti e ignora le risposte precedenti arrivate in ritardo.

:::example {id="smart-components/context-menu/host-search" label="Ricerca di siti" preview=sandbox log_console=true log_open=false}
:::

### Pannello per le impostazioni di un elenco

Per colonne, filtri e aspetto di un elenco organizzati in sezioni o schede, usa [Impostazioni](/it/smart/navigation/settings/) con `look="panel"`.

## Utilizzo

### Selettore della lingua nell’intestazione

Il pulsante con icona `translate` apre il menu delle lingue. Scrivi ogni etichetta nella lingua stessa e assegnale `lang`. Uno sfondo evidenzia la voce `radio` selezionata. La pagina chiama `SF.language.use(code)` e imposta `lang` e `dir`. Nella demo l’arabo usa la direzione da destra a sinistra. Il nome accessibile del pulsante identifica la lingua attiva, ad esempio «Lingua: Italiano», mentre l’icona rimane la stessa. Vedi [Lingua dell’interfaccia](/it/guide/size-and-type/language/).

:::example {id="smart-components/context-menu/language" label="Menu delle lingue"}
:::

## Accessibilità

- Su schermi tattili le righe di comandi e opzioni sono alte almeno 44 px. Con il mouse seguono la scala delle taglie.
- Assegna `aria-label` al menu. Un sottomenu prende il nome dall’etichetta del genitore.
- Le voci usano `menuitem`, `menuitemcheckbox` o `menuitemradio` con `aria-checked` quando pertinente. I genitori di sottomenu espongono `aria-haspopup` e `aria-expanded`. Titoli del profilo e note sono testo; le opzioni affiancate sono `menuitemradio` raggruppati.
- Una sola voce è nell’ordine di Tab. Su e Giù scorrono ciclicamente le voci, Home ed End raggiungono gli estremi, Invio e Spazio selezionano. Le voci nascoste e disabilitate vengono saltate.
- Con `openFor`, Destra apre il sottomenu, Sinistra o Esc chiude il livello e Tab chiude il menu. Digitare lettere porta il focus alla prossima voce che inizia così. Nelle righe di opzioni Sinistra e Destra cambiano scelta.
- Nella ricerca il campo conserva la digitazione e le frecce orizzontali. Freccia giù raggiunge le voci.
- La scelta singola espone `aria-checked="true"` oltre allo sfondo visibile.
- Un pulsante che apre il menu riceve `aria-haspopup="menu"` e `aria-expanded`. Se la pagina gestisce il menu, aggiorna direttamente lo stato del pulsante.
- Un valore di `role` diverso da `menu` disattiva i comandi da tastiera del menu. Usalo quando le voci non sono comandi.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `text` | stringa | vuoto | — | Testo semplice in assenza di voci. |
| `content-class` | stringa | vuoto | — | Classi aggiuntive del contenitore dei contenuti. |
| `popup` | booleano | falso | — | Nasconde il menu fino all’apertura e abilita il posizionamento e la chiusura gestiti dal componente. |
| `submenu` | stringa | `flyout` | `flyout`, `drill` | `flyout` apre il sottomenu a lato; `drill` riutilizza lo stesso pannello con un comando Indietro. |
| `size` | stringa | `1/2` | `1/2`, `1` | Taglia delle righe e delle relative spaziature. I sottomenu la ereditano. |
| `width` | stringa | `content` | — | `content` adatta alla voce più lunga, `trigger` segue il pulsante. Sono accettate anche lunghezze CSS. |
| `active-tab` | stringa | vuoto | — | Scheda attiva del pannello. |
| `closable` | booleano | falso | — | Abilita la chiusura del pannello quando prevista. |
| `for` | stringa o elenco | vuoto | — | Identificativo del controllo che apre il menu. |
| `aria-label` | stringa | vuoto | — | Nome accessibile del menu. |
| `role` | stringa | `menu` | — | Ruolo semantico del pannello. |
| `items` | elenco: oggetto | `[]` | — | Descrittori di componenti con `component` e `props`. `entries` ha la precedenza. |
| `entries` | elenco: oggetto | `[]` | — | Voci del menu. Specificano identificativo, etichetta, icona, descrizione, scorciatoia, opzioni, sottomenu e stati. Una scelta può restare aperta con `keepOpen`; usa `kind` per le voci selezionabili e `type` per titoli, divisori o controlli. |
| `search` | oggetto | — | — | Opzioni di ricerca del livello, fra cui `placeholder`, `empty` e `remote`. In modalità remota l’applicazione riceve la query e aggiorna i dati. |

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
| `openFor(args: object)` | `Promise<object>` | Apre il menu accanto al controllo `anchor` con le opzioni indicate. Restituisce la promessa dell’esito. |
| `toggleFor(args: object)` | `Promise<object>` | Apre o chiude rispetto allo stesso controllo. |
| `openAt(args: object)` | `Promise<object>` | Apre alle coordinate indicate della finestra. |
| `close(args: object)` | booleano | Chiude il menu e i suoi sottomenu. |
| `chooseTab(args: object)` | oggetto | Rende attiva la scheda richiesta. |
| `requestClose()` | booleano | Richiede la chiusura del pannello. |
| `setValue(args: object)` | oggetto | Imposta il valore di una voce da codice. |
| `setAll(args: object)` | oggetto | Applica una mappa di valori per ID. |
| `show(args: object\|string)` | oggetto | Mostra la voce richiesta e vi porta il focus quando possibile. |
| `reset()` | oggetto | Ripristina i valori dichiarati. |
| `focus(options?: object)` | vuoto | Sposta il focus nel menu secondo le opzioni fornite. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-menu-context-select` | `{ id: string\|null, entry: object, checked: boolean\|null, group: string\|null }` | Selezione di una voce a qualsiasi profondità. |
| `sf-menu-context-change` | `{ id: string\|null, value: any, previous: any, entry: object }` | Prima della modifica di un valore. Annullabile. |
| `sf-menu-context-changed` | `{ id: string\|null, value: any, previous: any, entry: object }` | Dopo la modifica del valore. |
| `sf-menu-context-reset` | oggetto vuoto | Richiesta di ripristino delle preferenze. |
| `sf-menu-context-open` | `{ target: object\|null, targets: array }` | Prima dell’apertura. |
| `sf-menu-context-opened` | oggetto vuoto | Dopo l’apertura. |
| `sf-menu-context-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | Prima della chiusura. |
| `sf-menu-context-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Dopo la chiusura. |
| `sf-menu-context-search` | `{ query: string }` | Quando cambia la query di ricerca. |
| `sf-menu-context-tab` | `{ id: string, index: number }` | Quando cambia la scheda attiva. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-menu-context>`, contratto `smart.menu-context`, versione `1.29.1` |
| Distribuzione | Versione del Framework `ui-87018fb0417e` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Menu con nome accessibile. Supporta frecce, Home, End, Invio, Spazio, Esc, Tab e ricerca per iniziale. |
| Sorgente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/menu-context` |
| Regola delle classi | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-menu-context` |

## Vedi anche

- [Popover](/it/smart/overlays/popover/) — apertura accanto a un pulsante e ripristino del focus.
- [Elenco a discesa](/it/smart/navigation/dropdown/) — scelta di valori.
- [Menu contestuale con classi CSS](/it/components/navigation/context-menu/) — markup statico.
- [Scheda di un record](/it/recipes/edit/record-card/) — ricetta in inglese.
