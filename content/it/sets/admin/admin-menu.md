---
title: "Menu di amministrazione"
description: "Il menu costruisce la navigazione dalle risposte dell’applicazione e mostra sezioni, ricerca, preferiti, notifiche e profilo."
---

# Menu di amministrazione

:badge[sf-admin-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.18.0]{variant=outline scheme=on-surface size=1/2}

Il menu di amministrazione organizza la navigazione in una barra delle sezioni e in una colonna per la sezione aperta. Include ricerca, preferiti, notifiche e profilo. L’applicazione decide cosa mostrare e quali operazioni consentire. Il menu richiede le informazioni e le visualizza. Usalo in un’interfaccia di amministrazione o in un’altra applicazione con menu laterale. L’[intestazione di pagina](/it/smart/composite/page-header/) mostra il titolo, il numero di record e le azioni della pagina.

**Componente del set `admin`.** Il componente è distribuito con [`admin`](/it/sets/admin/) dal repository `simai/ui-admin`, con licenza [Pro](/it/sets/licence/). Il sito [admin.simai.io](https://admin.simai.io/ru/components/admin-menu/) documenta l’intero set, la struttura dell’interfaccia amministrativa e le notifiche.

## Esempio

Scegli una sezione nella barra laterale, apri la ricerca con la lente o con `Cmd+K` / `Ctrl+K` e contrassegna una riga con la stella. Puoi cambiare server dal pulsante in alto e aprire il profilo in basso. Il registro sotto l’esempio mostra le richieste che il menu ha inviato all’applicazione.

:::example {id="smart-components/admin-menu/overview" label="Menu collegato alla porta" log="sf-admin-menu-navigate sf-admin-menu-query sf-admin-menu-toggle sf-admin-menu-open sf-admin-menu-save sf-admin-menu-read sf-admin-menu-sign-out sf-admin-menu-column-change"}
:::

Un host di dimostrazione in memoria risponde alle richieste degli esempi. Una pagina di produzione riceve risposte dal proprio server.

## Utilizzo

### Collegare un set

L’elemento viene caricato quando la pagina dichiara il set  `admin`  sullo script principale:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="admin"></script>
```

Per aggiungere una versione, aggiungerla al nome:  `data-sf-sets="admin@1.2.2"`. Per utilizzare un URL di compilazione personalizzato, impostare  `SF_BOOT_CONFIG.packages.admin`  prima di caricare lo script principale. Vedere  [Collegare un set](/it/sets/connect/).

### Porta di navigazione

La porta è un oggetto con i campi `port`, `version` e `capabilities` e il metodo `raise(intent, payload)`, che restituisce la risposta dell’applicazione. Il menu accetta la porta `simai.admin-navigation-port` nelle versioni da `1.0.0` a `1.2.0` tramite l’azione `connectPort(port)` e rifiuta le altre porte. In attesa della porta mostra il segnaposto della navigazione.

`capabilities`  elenca le funzionalità supportate dall’applicazione. Il menu visualizza i controlli solo per le funzionalità supportate.

| Funzionalità | Effetto nell’interfaccia | Intenzioni |
|:---|:---|:---|
| — | Menu e navigazione attraverso le sue righe | `navigation.load`, `item.open` |
| `site-switch` | Selettore del sito quando è disponibile più di un sito | `site.switch`, `sites.search` |
| `search` | La finestra di dialogo  [`sf-search`](/it/smart/composite/search/)  viene avviata con  `Cmd+K`  o  `Ctrl+K`  per sezioni, record e comandi. I gruppi di applicazioni fungono da filtri. Include query recenti e  [`sf-kbd`](/it/components/content/kbd/)  keycap. | `search.query`, `search.choose` |
| `favourites` | Stelle sulle righe e una sezione preferita | `favourite.toggle` |
| `menu-profiles` | Profili di menu e modalità di personalizzazione | `view.profile`, `view.create`, `view.rename`, `view.delete`, `view.save`, `view.reset` |
| `notifications` | Campana di notifica con conteggio non letto | `notifications.load`, `notifications.read` |
| `preferences` | Il tema viene visualizzato come una riga  [`sf-settings`](/it/smart/navigation/settings/)  nel menu del profilo. | `preference.theme`, `preference.language` |
| `sign-out` | Esci dal menu del profilo | `session.sign-out` |

La risposta all’intento è un oggetto con il campo `answer`: `applied`, `refused` o `unavailable`. L’oggetto considerato risposta nel menu `raise` è la risposta `unavailable`. La risposta `applied` relativa a `navigation.load` include l’intero menu: `revision`, `current`, `items`, `favourites`, `profiles`, `rights` e `person`, mentre per un oggetto aperto include il suo menu `context`. La stringa in `items` – `{key, kind, level, label, icon, href, children}`; `kind` assume i valori `root`, `section`, `page`, `divider`, `heading`, `link`, e `level="install"` evidenzia le stringhe comuni a tutti i siti. I contatori nelle stringhe indicano solo il testo non letto e in attesa; il numero di record mostra [Intestazione della pagina](/it/smart/composite/page-header/).

L’interazione tramite la linea del menu non viene eseguita: solleva `item.open`, e dopo aver ricevuto `applied`, invia `sf-admin-menu-navigate` con `{key, href}`. L’applicazione, con il suo router, reagisce a questo evento. Una pagina che non è pronta per uscire (con modifiche non salvate) annulla l’evento `preventDefault`: la riga corrente, lo schermo e il focus rimangono invariati. Ogni intento viene duplicato da un evento relativo al suo verbo – `sf-admin-menu-open`, `-toggle`, `-save`, `-query` e altri (elenco disponibile nel manuale): la pagina vede che l’utente ha richiesto qualcosa, ma risponde solo con la porta.

Se i preferiti o le sezioni cambiano al di fuori del menu, ad esempio attraverso una stella nell’intestazione della pagina, chiamare nuovamente  `refresh()`  per richiedere  `navigation.load`.

```js
const menu = document.querySelector('sf-admin-menu');
await customElements.whenDefined('sf-admin-menu');
menu.connectPort({
  port: 'simai.admin-navigation-port',
  version: '1.0.0',
  capabilities: ['search', 'favourites', 'preferences'],
  raise: (intent, payload) => api.adminNavigation(intent, payload),
});

document.addEventListener('sf-admin-menu-navigate', (event) => {
  if (event.detail.href) router.push(event.detail.href);
});
```

### Menu dell’oggetto

Quando un server, un sito o un altro oggetto è aperto, l’applicazione restituisce il menu in  `context`. La seconda colonna visualizza quel menu al posto della sezione.

:::example {id="smart-components/admin-menu/object" label="Menu del server aperto"}
:::

### Prima risposta inclusa nella pagina

Il server può stampare la prima risposta al `navigation.load` nell’area `data-sf-settings` (impostazione `first-answer`): il menu disegna i sezioni immediatamente, senza preparazione, e la porta risponde successivamente. L’esempio sottostante funziona completamente senza la porta.

:::example {id="smart-components/admin-menu/first-answer" label="Menu ricavato dalla prima risposta"}
:::

In attesa di una risposta su schermi ampi, il segnaposto riserva il numero di colonne specificate da  `expected-columns`:  `1`  senza sezione aperta o  `2`  con una sezione aperta. Il conteggio corretto impedisce che la larghezza del menu cambi quando arriva la risposta.

### Colonna della sezione

Gli utenti possono nascondere o mostrare direttamente la colonna di sezione o premere  `Ctrl/Cmd+B`. L’opzione  [vista personale](/it/guide/smart-components/view-preferences/)  salva questa opzione in  `sf-admin-menu/main`. La pagina può chiamare  `showColumn()`,  `hideColumn()`  e  `toggleColumn()`. L’evento  `sf-admin-menu-column-change`  segnala il risultato in  `{open}`.

Su schermi ristretti il menu rimane bloccato fino a quando la pagina non imposta  `open`, ad esempio in risposta al proprio pulsante di menu.

## Accessibilità

- Il menu è un punto di riferimento  `navigation`. Dare un  `aria-label`  nella lingua della pagina, ad esempio ”Sezioni di amministrazione”. Il predefinito è in inglese.
- Le righe sono collegamenti e pulsanti nell’ordine regolare  `Tab`.  `Enter`  e  `Space`  aprono una riga o una sezione.
- I menu contestuali concentrano la prima voce disponibile sull’apertura.  `Escape`  ripristina la messa a fuoco sul pulsante che ha aperto il menu.
- `Cmd+K`  o  `Ctrl+K`  ( `search-shortcut` ) apre la ricerca sulla pagina.  `Escape`  respinge la ricerca, il selettore del sito e il menu del profilo in sequenza.
- Fatto,  `Escape`, e Finish personalizzazione uscita modalità di personalizzazione e tornare a fuoco al pulsante che lo ha aperto.

## Riferimento API

Questo riferimento proviene dal componente del pacchetto  `admin`  manifesto nella versione  `admin-5e9efe2d552a`, costruito contro la versione di Framework  `ui-22467e65a6a9`. Si aggiorna con ogni versione. Per correggere una descrizione, modificare il manifesto.

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `search-placeholder` corrisponde `searchPlaceholder`. La proprietà di `template` si chiama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-admin-menu>` |
| Scopo | Navigazione dell’amministratore attraverso la porta di navigazione dell’applicazione: guida icona, colonna di sezione, ricerca, preferiti, notifiche e modalità di personalizzazione. |
| Contratto | `smart.admin-menu`, versione  `1.18.0` |
| Distribuzione | `admin`  pacchetto ( `SF_BOOT_CONFIG.packages.admin` ) |
| [Ciclo di vita](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. L’API può cambiare tra le versioni. |
| [Stato di preparazione](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | `host-required` |
| Placeholder prima che lo script venga caricato | Il server scrive  `data-sf-skeleton="menu"`. Non c’è scheletro incorporato durante il caricamento dei dati (vedi  [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice) ). |

### Attributi

- `template`   `string`. Default:  `default`. Valori:  `default`. Nome del modello di rendering.  `default`  è integrato.
- `root-class` — `string`. Svuotare per impostazione predefinita. Classi CSS personalizzate per l’elemento reso.
- `root-style` — `string`. Vuoto per impostazione predefinita. Stili personalizzati per l’elemento reso, ad esempio  `max-width: 20rem`.
- `search-shortcut`   `string`, predefinito  `mod+k`. Apre la ricerca da qualsiasi punto della pagina. Impostare un valore vuoto per disabilitare la scorciatoia.
- `current` — `string`, vuoto per impostazione predefinita. Chiave della riga della pagina corrente. Quando è vuoto, il menu utilizza la riga corrispondente all’URL della pagina.
- `expected-columns`   `integer`, default  `2`, range 1 — 2. Colonne segnaposto su schermi ampi prima che l’applicazione risponda. Utilizzare  `1`  senza sezione aperta, come su un cruscotto, e  `2`  con una sezione aperta. Abbinando il layout finale mantiene stabile la larghezza del menu. Questo valore non limita il conteggio finale delle colonne.
- `open` — `boolean`, valore predefinito `false`. La pagina lo definisce quando apre il menu con un proprio pulsante. Sul telefono il menu rimane nascosto finché il valore è `false` (`data-open`). Se non lo imposti fuori da `sf-admin-shell`, il menu mostra il proprio pulsante Menu e un pannello scorrevole. In `sf-admin-shell`, lo apre il pulsante della barra superiore.
- `first-level` — `string`, valore predefinito `overlay`. Valori: `expanded`, `overlay`, `rail`. Su desktop, `overlay` mostra una barra di icone. Se il puntatore rimane sulla barra per 300 ms o se il focus entra nella barra, il primo livello si apre sopra il contenuto. Si chiude 150 ms dopo l’uscita del puntatore. `expanded` mostra nomi e icone nel flusso. `rail` mostra solo le icone, con nome e contatore in un suggerimento. La preferenza Vista del menu nel profilo ha la precedenza e si salva in `SF.Preferences`, chiave `sf-admin-menu/main`, campo `firstLevel`. Su tablet con `adapt="auto"`, `expanded` diventa `overlay` (R10). Su telefono si usa il pannello scorrevole (R11). Con input tattile, `overlay` funziona come `rail` (R14). Si riflette in `data-first-level` (`expanded`, `overlay`, `rail` o `drawer`) e `data-resolved`.
- `panels` — `string`, valore predefinito `two`. Valori: `one`, `two`. `two` mostra il primo livello accanto alla colonna della sezione. `one` mostra entrambi i livelli in un pannello unico. L’attributo `branches` determina come si aprono le voci radice. Il pulsante per nascondere la colonna diventa una puntina che alterna la vista espansa e quella ridotta. La preferenza si salva per utente in `sf-admin-menu/main`, campo `collapsed`. Si riflette in `data-panels`.
- `branches` — `string`, valore predefinito `inline`. Valori: `inline`, `flyout`, `drill`. Si applica al layout a pannello unico. `inline` apre le voci radice sul posto. `flyout` apre un pannello accanto alla voce radice solo nella barra di icone (R7). In `expanded` e `overlay`, le voci si aprono sul posto (R8). `drill` apre il contenuto della voce e offre una riga Indietro. Su telefono, `flyout` diventa `drill` (R12). Il layout a due pannelli ignora l’attributo. Si riflette in `data-branches`.
- `side` — `string`, valore predefinito `start`. Valori: `start`, `end`. Imposta il bordo logico della pagina a cui si allinea il menu, speculare per i layout da destra a sinistra. Sovrapposizioni e pannelli a comparsa si aprono verso l’interno della pagina. Su telefono, il pannello scorre a partire da quel bordo. Con `side="end"`, `sf-admin-shell` mette il menu alla fine della riga. Si riflette in `data-side`.
- `adapt` — `string`, valore predefinito `auto`. Valori: `auto`, `none`. Con `auto`, su tablet da 44rem a 72rem, `expanded` viene visualizzato come `overlay` per lasciare spazio al contenuto (R10). Con `none`, la vista configurata si mantiene fino alle dimensioni di un telefono. Entrambe le modalità usano il pannello scorrevole sui telefoni.
- `aria-label` — `string`, di default `Admin menu`, valori: almeno 1.
- `first-answer`   `object`. Prima risposta dell’applicazione a  `navigation.load`, incorporata nella pagina come JSON in  `data-sf-settings`. Il menu la rende immediatamente senza segnaposto, quindi riceve la risposta della porta.

### Proprietà nel documento di layout

Un nodo  `smart.admin-menu`  in un  [documento di layout](/it/guide/layouts/building/smart-component/)  ( `simai.composition.document.v1` ) accetta quanto segue:

- Proprietà:  `template`,  `search-shortcut`,  `current`,  `expected-columns`,  `open`, `first-level`, `panels`, `branches`, `side`, `adapt` e `aria-label`.

Utilizzare gli stessi valori e tipi degli attributi corrispondenti. Fornire stringhe come stringhe, ad esempio  `"size": "1"`. Un numero come  `1`  viene rifiutato con  `schema_enum`  o  `schema_type`. Usare  `true`  o  `false`  per i booleani.

### Metodi

- `refresh()`  restituisce  `object`. Ricarica il menu dall’applicazione dopo una modifica esterna, ad esempio contrassegnando un preferito nell’intestazione della pagina. Non ha effetto prima che la porta si connetta.
- `toggle(args: object)`  restituisce  `object`. Aggiungi una riga ai preferiti dell’utente o rimuovila ( `favourite.toggle` ). Rifiuta la richiesta senza una porta.
- `showColumn()`  restituisce  `object`. Mostra nuovamente la colonna della sezione, con il menu dell’oggetto corrente o la sezione contenente la pagina. Se non c’è nulla da mostrare, la colonna rimane chiusa. Il pulsante Mostra colonna della pagina chiama questo metodo.
- `hideColumn()`  restituisce  `object`. Nascondere la colonna della sezione senza riservare spazio vuoto. La guida dell’icona rimane visibile.
- `toggleColumn()`  restituisce  `object`. Commuta visibilità della colonna della sezione, come Ctrl/Cmd+B.
- `setHostPort(host: object)`  restituisce  `object`. Collegare l’applicazione rispondendo tramite  `simai.admin-navigation-port`. Il menu sostituisce il segnaposto con la navigazione dalla risposta.
- `connectPort(port: object)`  restituisce  `object`. L’azione base SIMAI Framework  `connect-port {port}`  fornisce la porta di navigazione, memorizzata come  `sfPort`. Restituisce un risultato, incluso  `refused other-port`  per una porta diversa o  `port-unsupported`  per una versione non supportata.  `setHostPort`  fornisce la stessa integrazione.

### Eventi

Tutti gli eventi vengono attivati sull’elemento e sulla bolla. Vedere  [Nomi e vocabolario comune](/it/guide/smart-components/names/)  per i verbi utilizzati nei nomi degli eventi. Gli eventi degli elementi di base condivisi sono elencati in  [Modello del componente → Interfaccia di base](/it/guide/smart-components/model/#interfaccia-di-base).

- `sf-admin-menu-query`   `detail`:  `{ kind: "site" | "search", query: string, requestId?: string, intent?: string, payload?: object }`. Richiede un sito o una query di ricerca.
- `sf-admin-menu-reset` — `detail`: `{ kind: any, id?: any, intent?: string, payload?: object }`. kind view.
- `sf-admin-menu-navigate` — `detail`: `{ id: any, key: string, href: string|null, region?: boolean }`. L’applicazione ha confermato `item.open`: la pagina ora corrisponde a questa riga. L’evento è destinato alle applicazioni che usano il proprio router anziché l’indirizzo restituito. Se la pagina ha modifiche non salvate, può annullarlo con `preventDefault`. In tal caso riga corrente, schermata e focus restano invariati e non si apre il collegamento del menu dell’oggetto. Se l’utente conferma in seguito, la pagina esegue la navigazione e indica la riga tramite `current`. In assenza di annullamento la riga diventa corrente.
- `sf-admin-menu-refresh`   `detail`:  `{ kind: string, intent: string, payload: object, reason?: string|null, site?: any }`. Richieste  `navigation.load`  o  `notifications.load`  dall’applicazione.
- `sf-admin-menu-open`   `detail`:  `{ kind: string, intent: string, payload: object, id: any, href?: string|null, group?: string|null }`. Richieste  `item.open`,  `site.switch`,  `view.profile`, o  `search.choose`.
- `sf-admin-menu-toggle` — `detail`: `{ kind: string, intent: string, payload: object, id: any, on: boolean, layer?: "overlay" | "drawer" | "flyout" | "inline", open?: boolean, source?: "user" | "method" | "adapt" }`. Richiede `favourite.toggle` con `kind: "favourite"`. All’apertura o alla chiusura di un livello, l’evento comunica `kind: "layer"`, il livello (`layer`), lo stato (`open`), l’origine (`source`) e l’`id` della voce radice per un pannello a comparsa o una diramazione sul posto. Per la sovrapposizione e il pannello scorrevole, `id` vale `null`.
- `sf-admin-menu-save`   `detail`:  `{ kind: string, intent: string, payload: object, values?: object, id?: any, revision?: number|null }`. Richiede un salvataggio delle preferenze o  `view.save`.
- `sf-admin-menu-create`   `detail`:  `{ kind: string, intent: string, payload: object }`. Richieste  `view.create`.
- `sf-admin-menu-rename`   `detail`:  `{ kind: string, intent: string, payload: object, id: any, title: string }`. Richieste  `view.rename`.
- `sf-admin-menu-delete`   `detail`:  `{ kind: string, intent: string, payload: object, ids: array }`. Richieste  `view.delete`.
- `sf-admin-menu-read`   `detail`:  `{ kind: string, intent: string, payload: object, ids: array }`. Richieste  `notifications.read`.  `ids`  elenca le chiavi degli elementi letti (vuoti per tutti).  `payload`  contiene il port  `{keys, all}`.
- `sf-admin-menu-sign-out`   `detail`:  `{ kind: string, intent: string, payload: object }`. Richieste  `session.sign-out`.
- `sf-admin-menu-column-change`   `detail`:  `{ open: boolean }`. L’utente o la pagina hanno mostrato o nascosto la colonna della sezione.  `open`  ne segnala la visibilità. La preferenza viene salvata per utente ( `SF.Preferences`,  `sf-admin-menu/main`,  `second` ).
- `sf-admin-menu-layout` — `detail`: `{ firstLevel: "expanded" | "overlay" | "rail" | "drawer", branches: "inline" | "flyout" | "drill" | "column", panels: "one" | "two", side: "start" | "end", collapsed: boolean, resolved: array, source: "user" | "adapt" | "method" }`. Il layout visualizzato del menu è cambiato. Il campo `resolved` elenca gli identificatori delle regole che hanno modificato i valori configurati. `source` è `user` per un cambio da Vista del menu nel profilo, Cmd/Ctrl+B o la puntina. Vale `adapt` per un cambio di fascia di larghezza o metodo di input e `method` quando la pagina modifica il pannello scorrevole tramite `open`. L’evento non viene emesso alla prima visualizzazione.
- `sf-host-port-request`   `detail`:  `{ component: object, context: object }`. Richiede la porta dell’applicazione dalla pagina in connessione. L’alimentazione  `simai.admin-navigation-port`  visualizza il menu. Senza una risposta, il segnaposto rimane fino a quando una porta si connette. L’integrazione precedente passa la porta attraverso  `connectPort({port})`. L’evento viene emesso fino al 2026-12-01.

### Accessibilità

- Ruolo: navigazione ( `navigation` ).
- Nome accessibile: obbligatorio.
- Tasti:  `Tab`,  `Enter`,  `Space`,  `Escape`.
- Focus: i menu contestuali concentrano la loro prima voce disponibile dopo il rendering. Escape restituisce il focus al trigger. Tab e Shift+Tab chiudono il menu e continuano dal trigger. Il focus al di fuori del menu non è influenzato. Fine, Escape e Finish personalizzazione uscita modalità di personalizzazione e ripristinare messa a fuoco al suo trigger.

### Markup minimo

```html
<sf-admin-menu aria-label="Admin menu" expected-columns="2"></sf-admin-menu>
```

### Origine

- `simai/ui-admin@5e9efe2d552a3e0ffd692814881143fc8066a95b:package/src/smart/admin-menu`
- `simai/ui-admin@5e9efe2d552a3e0ffd692814881143fc8066a95b:package/src/smart/admin-menu/rule.js#name=cl-admin-menu`

## Vedi anche

- [Intestazione della pagina](/it/smart/composite/page-header/)  per l’intestazione accanto al menu.
- [Vista delle proprietà](/it/sets/view/properties/)  per una scheda record dal set  `view`.
- [Amministrazione](/it/sets/admin/) — componenti, release e collegamento del set `admin`.
- [Documentazione del set `admin`](https://admin.simai.io/) — struttura dell’interfaccia amministrativa, notifiche e menu.
- [Admin Menu](/it/components/internal/admin-menu/)  per le classi SIMAI Framework sottostanti al menu.
