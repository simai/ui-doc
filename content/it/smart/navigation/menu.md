---
title: "Menu"
description: "Crea la navigazione del sito da dati o collegamenti, in una colonna con rami espandibili o in una riga con sottomenu."
---

# Menu

:badge[sf-menu]{value=1.18.0 variant=outline scheme=on-surface size=1/2}

Il menu permette di navigare fra sezioni e sottosezioni di un sito o di un’area personale. Indica la pagina corrente e apre o chiude i rami. Puoi fornirgli dati o collegamenti annidati e collocarlo nell’intestazione, in una barra laterale o in un sommario. Per le azioni su un oggetto usa il [menu contestuale](/it/smart/navigation/context-menu/). Per la navigazione completa del pannello amministrativo vedi [Menu di amministrazione](/it/sets/admin/admin-menu/).

Per il markup statico senza JavaScript, vedi [Menu con classi CSS](/it/components/navigation/menu/).

## Esempio

:::example {id="smart-components/menu/overview" label="Navigazione del sito con sezione attiva e voci in eccesso"}
:::

Il menu indica la pagina corrente. Normalmente il collegamento apre un’altra pagina, che indica a sua volta la propria voce. Nelle demo il gestore annulla la navigazione e aggiorna esplicitamente l’indicatore. Vedi [Navigazione ed eventi](#navigazione-ed-eventi).

## Markup

Assegna a `items`, come proprietà o attributo JSON, un array di oggetti `{id, label, href, icon, badge, current, disabled, open, children}`. I rami contengono un array `children`. Il `label` del menu dà il nome accessibile al suo elemento `nav`.

```html
<sf-menu label="Sezioni" items='[{"id":"about","label":"Chi siamo","href":"/about/"}]'></sf-menu>
```

In assenza di `items`, il componente legge la struttura annidata `<ul><li><a>`. I collegamenti in `<sf-menu>` funzionano anche senza script. Il componente aggiunge l’apertura dei rami e i comandi da tastiera. Indica il collegamento corrente con `aria-current="page"`.

:::example {id="smart-components/menu/markup" label="Menu da collegamenti con Contatti come pagina corrente"}
:::

## Varianti

### Riga orizzontale

Con `orientation="horizontal"` le voci principali formano una riga. I rami aprono pannelli sottostanti e i livelli successivi pannelli affiancati. Se la riga non entra, un pulsante Menu può aprire gli stessi collegamenti in colonna. `collapse` accetta `auto`, `always`, `narrow` o `none`. Con `overflow="more"` le ultime voci passano nel ramo «Altro». Il mouse può aprire i rami al passaggio (`open-on="hover"`, predefinito) o solo al clic (`click`). Con tocco o tastiera si usa la freccia.

Su telefono l’[intestazione del sito](/it/smart/composite/site-header/) sposta la navigazione in un [pannello con struttura ad albero](#telefono). Le demo impostano `collapse="md"` sull’intestazione e `collapse="none"` sul menu per delegare la trasformazione a `sf-header-site`. La riga orizzontale non è prevista per schermi stretti.

Il secondo livello si apre sotto la voce, il terzo e il quarto di lato, invertendo direzione quando si avvicinano al bordo. Una linea di 2 px nel colore principale sul bordo del pannello e il testo semigrassetto distinguono il percorso corrente. La freccia › indica le voci con figli. La demo usa `open(id)` per aprire i pannelli all’avvio.

:::example {id="smart-components/menu/horizontal" label="Catalogo con pannelli laterali annidati"}
:::

### Mega menu

`region` su una voce principale della riga • [attributi](#attributi)

Una sezione ampia può aprire un mega menu esteso a tutta l’intestazione. Una voce con `region: "nome"` usa il contenuto di `<template slot="region-nome">` nel menu. Senza template, le sottosezioni diventano colonne con titoli e collegamenti; quelle prive di figli formano una riga in basso. Aprilo con la freccia o lasciando il puntatore sulla voce per mezzo secondo.

:::example {id="smart-components/menu/mega" label="Mega menu del catalogo"}
:::

### Barra laterale del sito

`bordered`, `search` • [attributi](#attributi)

Con `appearance="navigation"` e disposizione verticale il menu forma una barra laterale fino a quattro livelli. Ogni livello aggiunge un rientro. Il percorso della pagina corrente è aperto e la pagina è evidenziata. Aggiungi `bordered` per il bordo: se il ramo corrente è chiuso, una linea di 2 px nel colore principale resta sul bordo. `search` aggiunge la ricerca sopra la colonna.

:::example {id="smart-components/menu/column" label="Barra laterale con ricerca e quattro livelli"}
:::

### Navigazione dell’area amministrativa

In un pannello amministrativo semplice o nell’area personale usa una colonna a due livelli, icone solo al primo livello e `data-sf-density="compact"` sul contenitore. Le etichette del secondo livello si allineano a quelle del primo. I titoli dei gruppi hanno la stessa dimensione del testo ma un colore più tenue.

:::example {id="smart-components/menu/admin" label="Navigazione compatta nell’area amministrativa"}
:::

### Telefono

Su telefono l’[intestazione del sito](/it/smart/composite/site-header/) sostituisce la riga con un pannello scorrevole. Il menu appare ad albero e il ramo della pagina corrente è aperto. Nella demo premi Menu.

Le righe del pannello sono alte 44 px per il tocco. I rami del percorso corrente si aprono automaticamente.

:::example {id="smart-components/menu/phone" label="Intestazione del sito su telefono"}
:::

### Albero della documentazione

`appearance="documentation-tree"` crea un albero senza bordo con un rientro per livello, adatto a un indice della documentazione.

:::example {id="smart-components/menu/documentation-tree" label="Indice della documentazione"}
:::

### Barra di icone

`appearance="rail"` mostra una barra con le icone del primo livello. Le etichette restano nei nomi accessibili dei collegamenti. I rami non si espandono.

:::example {id="smart-components/menu/rail" label="Barra di icone"}
:::

### Navigazione nell’intestazione

Con `appearance="navigation"` le voci delle sezioni non hanno bordo o sfondo a riposo. Al passaggio del puntatore appare uno sfondo leggero; il colore principale e il semigrassetto indicano la pagina corrente. Altezza, spaziatura, testo e raggio seguono le righe standard del menu, con il consueto anello di focus. Come `default`, può funzionare in riga o in colonna secondo `orientation`, con gli stessi rami, pannelli, pulsante Menu e comandi da tastiera.

In una riga, l’etichetta semigrassetta e una linea di 2 px in fondo all’intestazione evidenziano la sezione che contiene la pagina corrente (`indicator="line"`, predefinito). Usa `indicator="fill"` per un’intestazione senza bordo inferiore, trasparente o sopra una foto. La sezione aperta ha uno sfondo grigio.

:::example {id="smart-components/menu/navigation" label="Indicatore con linea o sfondo"}
:::

| Stato | Sfondo |
|:---|:---|
| A riposo | Trasparente |
| Al passaggio del puntatore | `--sf-surface-state-hover` (4%) |
| Premuto | `--sf-surface-state-active` (12%) |
| Ramo aperto nella riga | `--sf-surface-state-select` (8%) |
| Pagina corrente | `--sf-primary-container-active` (colore principale al 20% nel tema chiaro e al 32% in quello scuro) |

La voce corrente conserva lo sfondo al passaggio del puntatore. Nella modalità a colori forzati è delimitata da un bordo. Fra le voci vale `--sf-space-1/4`, regolabile con `--sf-menu-gap`.

### Gruppi di sezioni

`group`, `collapsible` e `open` nelle voci di `items` • [attributi](#attributi)

Una voce principale con `group: true` raggruppa sezioni del sito, del record o delle impostazioni sotto un titolo. Le voci in `items` o `children` si allineano alle altre del primo livello senza rientro aggiuntivo. Il titolo distingue il gruppo dai collegamenti.

I gruppi partono aperti, salvo `open: false`. Con `collapsible: true` il titolo diventa un pulsante: Invio e Spazio alternano l’apertura ed emettono `sf-menu-toggle` con l’ID del gruppo. Senza `collapsible` il gruppo resta aperto.

Nella riga orizzontale e nella barra di icone, al posto del gruppo appaiono direttamente le sue voci, senza il titolo.

:::example {id="smart-components/menu/groups" label="Due gruppi di sezioni" preview=sandbox log_console=true log_open=false}
:::

### Indicatore di stato e conteggio

`status` e `count` nelle voci di `items` • [attributi](#attributi)

`status` aggiunge un punto colorato alla fine della riga: `success`, `warning`, `error`, `info` o `neutral`. Il lettore di schermo annuncia lo stato con l’etichetta, ad esempio successo, avviso, errore, nuova attività o assenza di dati. `count` o un `badge` numerico mostra il totale dopo l’etichetta. Oltre 99 appare «99+» e zero è nascosto. Se presenti entrambi, il punto precede il conteggio.

:::example {id="smart-components/menu/status" label="Cinque indicatori di stato"}
:::

## Stati

### Voce corrente

Assegna a `current` l’ID della pagina attiva. Il suo collegamento riceve `aria-current="page"`. Con `current-from-location` la voce viene trovata dall’URL della pagina.

Le voci antenate hanno un’etichetta di peso medio. In riga la sezione principale ha una linea di 2 px in fondo all’intestazione (`indicator="line"`) o uno sfondo (`indicator="fill"`). In colonna la pagina corrente è evidenziata e il percorso che la contiene resta riconoscibile.

:::example {id="smart-components/menu/state-current" label="Computer portatili come voce corrente"}
:::

L’indicatore segue la pagina corrente. Normalmente è la pagina di destinazione a impostare la propria voce. Le demo annullano la navigazione e aggiornano l’indicatore da codice. Vedi [Navigazione ed eventi](#navigazione-ed-eventi).

### Voce disabilitata

Con `disabled: true` la voce non può essere attivata.

:::example {id="smart-components/menu/state-disabled" label="Voce disabilitata"}
:::

## Comportamento

### Dati da una sorgente

`data-sf-source` • `data-sf-fields`

Con l’attributo `data-sf-source` il menu legge da solo le proprie voci da una sorgente sul server. Mentre sono in arrivo, al posto del menu c’è una riga con spinner «Caricamento menu» e `aria-busy`; in un menu compresso in un pulsante questa riga si trova nel pannello del pulsante. Se la lettura non riesce: «Impossibile caricare il menu» con «Riprova», «Accesso negato» oppure la frase del server. Senza sorgente lo stesso si attiva con l’impostazione `loading` e il metodo `loadFailed()`. Per i dettagli vedi [Dati di pagina](/it/guide/smart-components/data/#dati-di-pagina-data-sf-source).

```html
<sf-menu label="Sezioni" data-sf-source="navigation" data-sf-endpoint="/data"></sf-menu>
```

### Navigazione ed eventi

Prima di seguire un collegamento, il menu emette `sf-menu-navigate` con `id`, `href` e `item`. Annullalo per navigare tramite il router della pagina. I clic con modificatori e con il pulsante centrale mantengono il comportamento nativo. `sf-menu-toggle` segnala l’apertura e la chiusura dei rami.

:::example {id="smart-components/menu/navigate" label="Aggiornare la pagina corrente all’attivazione" log="sf-menu-navigate sf-menu-toggle" log_console=false log_open=true}
:::

```js
const menu = document.querySelector('sf-menu');
menu.addEventListener('sf-menu-navigate', (event) => {
  event.preventDefault();
  router.go(event.detail.href);
});
```

### Controllare i rami

Usa `open(id)`, `close(id)`, `toggle(id)`, `isOpen(id)` e `closeAll()`. I primi tre accettano anche un oggetto, ad esempio `open({id})`. Una modifica restituisce `{outcome: "applied"}`; se l’azione è rifiutata il risultato indica il motivo.

## Accessibilità

- Il componente genera un `<nav>` con il nome in `label` e collegamenti nativi. I rami hanno pulsanti con `aria-expanded` e `aria-controls`. Se il ramo è anche una pagina, il collegamento e il pulsante sono affiancati.
- Tab percorre collegamenti e pulsanti. Invio segue il collegamento, Invio o Spazio azionano il pulsante. Esc chiude il ramo o il pannello aperto e riporta il focus sul controllo di apertura.
- La pagina corrente è identificata da `aria-current="page"`. Gli stati e i conteggi accompagnano i nomi accessibili.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `loading` | sì/no | no | — | Prima lettura in corso: al posto del menu vuoto, una riga con spinner e «Caricamento menu» (sf-empty-state processing inline, `loading-text`), con `aria-busy`. Termina con `items` e `load-failed`; la sorgente sf.data (`data-sf-source`) la imposta da sola. Quando il menu è compresso in un pulsante, la riga si trova nel pannello che il pulsante apre. |
| `orientation` | stringa | `vertical` | `vertical`, `horizontal` | Voci principali in colonna o in riga. |
| `appearance` | stringa | `default` | `default`, `documentation-tree`, `rail`, `navigation`, `framed` | `default` mostra il menu del sito come navigazione, con righe senza cornice e una pagina corrente evidenziata da uno sfondo in colonna o da una linea di 2 px nell’intestazione. `documentation-tree` è un albero senza bordi con un rientro per livello. `rail` è il vecchio nome di `first-level="rail"`, valido fino al 1º gennaio 2027. Mostra le icone del primo livello con i relativi nomi nei suggerimenti e apre i rami in pannelli flottanti. `SF.deprecations` lo registra come `value-menu-appearance-rail-to-first-level`. `navigation` mostra le sezioni dell’intestazione in riga o colonna secondo `orientation`. Le righe non hanno bordi né sfondo a riposo. Al passaggio del puntatore compare il livello di stato e un indicatore contrassegna la pagina corrente. `framed` conserva il precedente stile predefinito, con un bordo da 1 px su ogni riga e senza indicatore per la pagina corrente. È valido fino al 1º gennaio 2027 e la classe risultante `sf-menu--framed` viene registrata come `class-c238-menu-default-navigation`. Il vecchio valore `compact` resta un alias di `rail` fino al 1º gennaio 2027 ed è registrato come `value-menu-appearance-compact-to-rail`. Ora `compact` riguarda solo la densità. |
| `first-level` | stringa | `expanded` | `expanded`, `overlay`, `rail` | Controlla il primo livello su computer. `expanded` mostra nomi e icone nel flusso normale. `overlay` mostra una barra di icone. Se il puntatore vi rimane per 300 ms o se il focus vi entra da tastiera, il primo livello si espande sopra il contenuto, nel livello superiore. Si chiude 150 ms dopo l’uscita del puntatore. `rail` mostra solo le icone, con nomi e conteggi nei suggerimenti, e apre il secondo livello in pannelli flottanti. Su tablet, da md a xl, `adapt="auto"` sostituisce `expanded` con `overlay` (R10). Su telefono, un menu verticale si apre in un pannello a scomparsa tramite il pulsante «Menu», salvo con `collapse="none"` (R11). Su schermi tattili, `overlay` si comporta come `rail` (R14). `data-first-level` indica la modalità effettiva (`expanded`, `overlay`, `rail` o `drawer`) e `data-resolved` indica le regole che l’hanno modificata. |
| `panels` | stringa | `one` | `one`, `two` | `one` riunisce il primo e il secondo livello in un pannello. `two` è destinato al menu di amministrazione `sf-admin-menu`. Su `sf-menu` viene visualizzato come `one` (R1). |
| `branches` | stringa | `inline` | `inline`, `flyout`, `drill` | Controlla l’apertura del secondo livello e dei successivi in un menu a pannello singolo. `inline` apre il ramo nella stessa posizione, come una fisarmonica. `flyout` apre un pannello accanto alla voce radice ed è disponibile solo nella barra di icone stretta (R7). Con `expanded` e `overlay` diventa `inline` (R8). `drill` entra nel ramo e aggiunge una riga «Indietro». Su telefono, `flyout` diventa `drill` (R12). Il menu orizzontale ignora l’attributo (R6). |
| `side` | stringa | `start` | `start`, `end` | Bordo logico della pagina sul quale si trova il menu verticale. Si inverte nelle scritture da destra a sinistra. Le sovrapposizioni e i pannelli flottanti si aprono dalla parte opposta, mentre il pannello del telefono entra da questo bordo. Il valore appare in `data-side`. Il menu orizzontale lo ignora (R6). |
| `adapt` | stringa | `auto` | `auto`, `none` | `auto` visualizza `expanded` come `overlay` sui tablet da md a xl per lasciare più spazio al contenuto (R10). `none` mantiene la modalità configurata fino alla disposizione per telefono. La regola per telefoni (R11) vale in entrambi i casi. |
| `remember` | stringa | vuoto | — | Nome con cui si salva lo stato di Cmd/Ctrl+B e del pulsante di fissaggio. La chiave di SF.Preferences è `sf-menu/<remember>` e il valore è `{v: 1, collapsed, from}`. Lo stato viene letto prima del primo rendering e scartato se `from` non corrisponde a `first-level`. Se il nome è vuoto, la scorciatoia funziona senza salvare lo stato. |
| `current-from-location` | booleano | falso | — | Determina la pagina corrente dall’indirizzo. |
| `collapse` | stringa | `auto` | `auto`, `always`, `narrow`, `none` | `auto` adatta la riga allo spazio disponibile; `always` mostra sempre il pulsante, `narrow` limita il ripiegamento alle larghezze strette e `none` lo disattiva. Il pulsante apre i collegamenti in colonna. |
| `overflow` | stringa | `collapse` | `more`, `collapse`, `none` | `more` sposta le ultime voci in un ramo aggiuntivo, `collapse` trasforma la riga in un pulsante quando serve, `none` disattiva la gestione delle eccedenze. |
| `more-label` | stringa | — | — | Nome localizzato del ramo per le voci che non entrano nella riga. |
| `keep-current` | booleano | vero | — | Mantiene la sezione corrente nella riga accanto ad «Altro» quando lo spazio lo consente, scambiandola con un’altra voce. |
| `open-on` | stringa | `hover` | `click`, `hover` | Con il mouse, `hover` apre un ramo dopo 300 ms o una regione dopo 500 ms; `click` attende il clic. Con tastiera o tocco si utilizza il controllo di apertura. |
| `indicator` | stringa | `line` | `line`, `fill` | `line` sottolinea di 2 px la sezione principale corrente o antenata. `fill` la distingue con lo sfondo, utile in intestazioni senza bordo. |
| `label` | stringa | vuoto | — | Nome accessibile del landmark di navigazione. In sua assenza usa `aria-label` del componente o del `nav` interno. |
| `toggle-label` | stringa | — | — | Testo del pulsante che apre il menu compresso, localizzato per impostazione predefinita. |
| `sticky` | booleano | falso | — | Mantiene il menu visibile durante lo scorrimento (`--sf-menu-sticky-top`, predefinito 0) e permette di scorrere la colonna se più alta della finestra. |
| `bordered` | booleano | falso | — | Bordo in outline-variant con raggio di superficie e spaziatura interna. Sul bordo evidenzia il ramo della pagina corrente. |
| `search` | booleano | falso | — | Campo di ricerca sopra la colonna. Filtra per etichette delle voci e titoli dei gruppi mentre si digita, senza distinguere maiuscole e minuscole. |
| `search-placeholder` | stringa | — | — | Segnaposto e nome accessibile della ricerca, localizzato per impostazione predefinita. |
| `current` | stringa | vuoto | — | ID della pagina corrente; con `current-from-location` prevale l’indirizzo. |
| `aria-label` | stringa | vuoto | — | Nome accessibile del menu. |
| `items` | elenco: oggetto | `[]` | ad esempio `[{"id":"about","label":"Azienda","href":"/about/"},{"id":"catalog","label":"Catalogo","children":[{"id":"solutions","label":"Soluzioni","href":"/catalog/solutions/"}]},{"id":"contacts","label":"Contatti","href":"/contacts/","badge":"3"}]`, `[{"id":"site","label":"Sito","group":true,"items":[{"id":"address","label":"Indirizzo","href":"#address","icon":"language","status":"warning"},{"id":"code","label":"Codice","href":"#code","icon":"code"}]},{"id":"data","label":"Dati","group":true,"collapsible":true,"items":[{"id":"tables","label":"Tabelle","href":"#tables","count":12}]}]` | Array di sezioni e voci annidate. Ogni voce può avere un identificatore, etichetta, collegamento, icona, stato, conteggio e figli. In alternativa il componente legge i collegamenti annidati nel markup. |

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
| `open(args: object\|string)` | oggetto | Apre il ramo indicato. |
| `close(args: object\|string)` | oggetto | Chiude il ramo indicato. |
| `toggle(args: object\|string)` | oggetto | Alterna lo stato di apertura del ramo. |
| `closeAll()` | oggetto | Chiude tutti i rami aperti. |
| `isOpen(id: string)` | booleano | Indica se il ramo con questo ID è aperto. |
| `loadFailed(args: object)` | oggetto | La prima lettura non è riuscita e non c’è nulla da mostrare: al posto del menu vuoto compare una riga di errore, come in sf-search (sf-empty-state inline). `error`: sorgente non disponibile, «Impossibile caricare il menu» e «Riprova», che invia `retry`; `no-access`: accesso negato; `refused`: frase dell’host (`text`), nulla da premere. Gli `items` successivi la rimuovono. La sorgente sf.data (`data-sf-source`) la chiama da sola. |
| `toggleCollapsed()` | oggetto | Esegue la stessa azione di Cmd/Ctrl+B. Passa da `expanded` a `rail` e viceversa, oppure fissa `overlay` espanso nel flusso o lo sgancia. Salva lo stato con `remember`. Restituisce `applied` o rifiuta con `drawer` per il pannello su telefono, `row` per il menu orizzontale o `fixed` per l’albero della documentazione. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-menu-navigate` | `{ id: any, href: string, item: object }` | Prima della navigazione a una voce. L’applicazione può annullare l’evento e gestire il percorso. |
| `sf-menu-toggle` | `{ id: any, open: boolean, source: "user" \| "method" \| "adapt", item: object\|null, layer?: "overlay" \| "drawer" \| "flyout" \| "panel" \| "inline" }` | Apertura o chiusura di un ramo. Include `id` e `item` del ramo (`null` per il pannello aperto dal pulsante di un menu compresso), `open` e `source`. `user` comprende l’attivazione, la tastiera, la sosta o l’uscita del puntatore e lo spostamento del focus fuori dal menu. `method` comprende `open`, `close`, `toggle` e `closeAll`. Si attiva una volta per ciascun ramo che cambia. `layer` indica cosa si è aperto: `overlay` o `drawer` con `id` e `item` nulli, `flyout` con l’ID della voce radice, `panel` per un menu orizzontale o un pannello aperto da un pulsante, e `inline` per un ramo verticale o l’ingresso in modalità `drill`. |
| `sf-menu-retry` | oggetto vuoto | «Riprova» nell’errore (`load-failed error`; vocabolario §5, `retry`): il componente mostra l’indicatore di caricamento e l’host ripete la stessa richiesta (la sorgente sf.data lo fa da sola). Annullare l’evento lascia l’errore. |
| `sf-menu-overflow` | `{ hidden: array, fits: boolean }` | Cambia l’insieme delle voci spostate nel menu delle eccedenze. |
| `sf-menu-search` | `{ query: string, count: number }` | La ricerca filtra le voci della colonna. |
| `sf-menu-layout` | `{ firstLevel: "expanded" \| "overlay" \| "rail" \| "drawer", branches: "inline" \| "flyout" \| "drill" \| "column" \| "row", panels: "one" \| "two", side: "start" \| "end", collapsed: boolean, resolved: array, source: "user" \| "adapt" \| "method" }` | Cambia la disposizione effettiva del menu. Riporta `firstLevel`, `branches`, `panels`, `side`, `collapsed` e `resolved`, gli identificatori delle regole che hanno modificato i valori configurati. `source` vale `user` per Cmd/Ctrl+B o per il pulsante di fissaggio, `adapt` per un cambiamento di larghezza o metodo di input e `method` per `toggleCollapsed()`. L’evento si attiva solo per modifiche successive al primo rendering. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-menu>`, contratto `smart.menu`, versione `1.18.0` |
| Distribuzione | Versione del Framework `ui-87018fb0417e` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Il server riserva lo spazio con `data-sf-skeleton="block"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Landmark di navigazione con nome accessibile. Supporta Tab, Invio, Spazio ed Esc. |
| Sorgente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/menu` |
| Regola delle classi | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-menu` |

## Vedi anche

- [Menu con classi CSS](/it/components/navigation/menu/) — versione statica.
- [Menu contestuale](/it/smart/navigation/context-menu/) — azioni sull’oggetto selezionato.
- Ricette: [Layout di amministrazione](/it/recipes/navigate/admin-frame/), [Primo rendering](/it/recipes/progress/first-paint/), [Intestazione del sito](/it/recipes/navigate/site-header/).
