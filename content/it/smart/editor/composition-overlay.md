---
title: "Livello di modifica della composizione"
description: "Aggiunge all’editor di pagine contorni, etichette, una barra delle azioni, punti di inserimento e un albero della struttura sopra la pagina visualizzata."
---

# Livello di modifica della composizione

:badge[sf-editor-overlay]{variant=outline scheme=on-surface size=1/2} :badge[1.12.12]{variant=outline scheme=on-surface size=1/2}

Il livello permette di modificare direttamente la pagina generata da un Composition Document. Mostra un contorno al passaggio del puntatore e alla selezione, il nome e i badge del blocco, una barra delle azioni, punti di inserimento tra blocchi e un albero navigabile da tastiera. Il contenuto sottostante resta intatto, quindi la pagina pubblicata ha lo stesso aspetto con l’editor aperto o chiuso.

## Esempio

:::example {id="smart-components/composition-overlay/overview" label="Selezione di un blocco"}
:::

## Markup

Inserisci il livello prima dell’area di lavoro e indica l’area con l’attributo `for`.

```html
<sf-editor-overlay for="canvas" label="Struttura della pagina"></sf-editor-overlay>
<div id="canvas">
  <section data-sf-composition-id="page">
    <h3 data-sf-composition-id="title">Chi siamo</h3>
  </section>
</div>
```

L’area di lavoro è l’elemento con l’HTML prodotto da `SF.Composition.render`. Ogni nodo del Document è contrassegnato con `data-sf-composition-id`. L’attributo `for` indica l’identificatore `id` dell’area. Puoi anche passarla esplicitamente a `attach({canvas})`. Il loader di SIMAI Framework carica il codice solo nelle pagine con il tag `sf-editor-overlay`. Attendi `customElements.whenDefined('sf-editor-overlay')` prima di chiamarne i metodi.

Colloca il livello prima dell’area di lavoro nella stessa regione scorrevole. L’albero viene raggiunto per primo nell’ordine di `Tab`, mentre i contorni e la barra scorrono insieme al contenuto. Il livello occupa zero spazio, ma un genitore con `gap` (flex o grid) aggiunge comunque un `gap`. Per questo è preferibile un normale contenitore a blocchi.

Passa il Document con `setDocument({document, options: {describe}})`. `describe(node)` restituisce il nome e i badge del nodo nel formato `{label, badges}`, ad esempio `{label: 'Strumenti di intestazione del sito', badges: ['Condiviso']}` per un blocco riutilizzato in più pagine. Se manca il nome, il livello mostra `id`. Mostra al massimo quattro badge.

## Comportamento

### Azioni

`setActions({actions})` definisce fino a 16 azioni per il nodo selezionato. Sono obbligatori soltanto `id`, conforme a `^[a-z][a-z0-9-]{0,63}$`, e `label`.

La barra inizia con l’icona e il nome del blocco selezionato forniti da `describe(node)` (`{label, icon}`). Un nome lungo viene troncato con i puntini di sospensione. Non compare un’etichetta sopra la cornice: un’azione come «Impostazioni» apre i parametri nel pannello laterale dell’applicazione. Seguono le azioni con icona. Le azioni consecutive con lo stesso `priority` formano un gruppo e la maniglia `drag_indicator` forma un gruppo separato. Tra i pulsanti rimane uno spazio di 4 e tra i gruppi un separatore di 1 px. La barra mostra al massimo cinque azioni con icona. Le altre, comprese quelle senza icona, vanno nel menu ⋯ «Altro» in fondo alla riga. L’applicazione assegna un’icona alle azioni frequenti e le mette per prime.

- `icon` indica il nome dell’icona. Il pulsante è un `sf-icon-button` di dimensione `1/2` (32 px, 44 px sul telefono). `label` ne fornisce il nome accessibile. Il suggerimento mostra `label` e la scorciatoia. Le azioni senza icona compaiono nel menu «Altro».
- `priority` stabilisce quali gruppi spostare in «Altro» quando manca spazio. Si spostano i gruppi interi, prima quelli senza numero, poi quelli con il numero più alto. Un gruppo con `"pin"` e la maniglia restano sempre nella barra.
- `shortcut` indica la combinazione di tasti mostrata nel suggerimento: `⌥↑`, `⌥↓`, `⌘D`, `⌫` o `Enter`. Quando il focus è nell’albero, sulla barra o nel frame, la scorciatoia esegue sul nodo selezionato la stessa azione del pulsante. `⌘` indica Command o Control, `⌫` Backspace o Delete.
- `disabled` attenua il pulsante lasciandolo al suo posto. I vicini non si spostano e la scorciatoia viene disattivata.
- `tone: 'danger'` modifica il colore solo al passaggio del puntatore.
- L’azione con icona `drag_indicator` è la maniglia per trascinare il blocco. Vedi «Inserimento e spostamento».

Sui telefoni con larghezza inferiore a `sm` (32rem) la barra compare in fondo allo schermo con pulsanti di 44 px. Il pulsante «+» aggiunge un blocco dopo quello selezionato. La maniglia viene nascosta.

Una pressione emette `sf-editor-overlay-apply` con `{action, scope: 'entry', ids}`. L’applicazione decide quale modifica applicare al nodo. La barra aggiorna i pulsanti sul posto in base a `id`. Puoi ripetere `setActions` a ogni modifica senza perdere il focus o chiudere il suggerimento.

`placement` controlla la posizione della barra. `top`, il valore predefinito, la mostra sopra il blocco, allineata a destra. Funziona a qualsiasi larghezza e lascia visibile il blocco. Per lasciare spazio sopra il primo blocco, assegna alla regione scorrevole una spaziatura superiore di almeno 40 px più il distacco. In caso contrario la barra va sotto il blocco. `side` mostra la barra di lato quando c’è spazio, altrimenti sopra. Se il blocco supera l’altezza dello schermo, la barra rimane fissata al bordo dell’area finché il blocco è visibile.

Seleziona un paragrafo e usa la barra per spostarlo, duplicarlo o eliminarlo. Da tastiera usa `⌥↑`, `⌥↓`, `⌘D` e `⌫`. Quando non puoi proseguire in una direzione, il relativo pulsante rimane al suo posto e appare attenuato.

:::example {id="smart-components/composition-overlay/actions" label="Barra delle azioni del blocco selezionato" preview=sandbox log="sf-editor-overlay-apply" log_console=true log_open=false}
:::

### Selezione del nodo

La selezione con il mouse, la tastiera o il metodo `select({id})` emette `sf-editor-overlay-select` con `{ids, id}` e, per l’host della composizione, anche `node_id`. Il valore `null` indica che la selezione è stata rimossa. `select({id, options: {emit: false}})` seleziona un nodo senza emettere eventi, ad esempio quando la richiesta proviene dal pannello laterale. Il puntatore mostra un contorno di 1 px e la selezione un contorno di 2 px. Nessuno dei due aggiunge un riempimento o altera il colore della pagina.

Un secondo clic sul nodo selezionato, un doppio clic oppure `Enter` sul nodo selezionato nell’albero emettono `sf-editor-overlay-open` con `trigger` impostato a `click`, `dblclick` o `enter`. L’applicazione apre le proprietà o la modifica del nodo.

L’[esempio all’inizio della pagina](#esempio) mostra come selezionare un blocco e annullare la selezione.

### Inserimento e spostamento

Quando il puntatore passa tra due blocchi, compaiono una linea sottile e un pulsante «+» di 24 px. Restano visibili per 140 ms dopo l’uscita del puntatore. Solo il pulsante intercetta i clic, così i blocchi sotto la linea restano utilizzabili. Da tastiera, dopo la barra delle azioni trovi un solo punto di inserimento subito dopo il blocco selezionato. La scelta emette `sf-editor-overlay-insert` con `{parent, slot, index}`, che include anche `parent_id` per l’host della composizione. Se trascini dalla libreria, `{item, from, mode}` identifica l’elemento, l’elenco di origine e la modalità. In `accepts` indica i gruppi di [`sf-sortable`](/it/smart/editor/sortable/) accettati dall’area. Trascina un blocco con la maniglia `drag_indicator`: il blocco appare attenuato, una linea indica la posizione e l’area scorre automaticamente vicino ai bordi. `Escape` annulla. Se questa azione manca, in un’area con `for` puoi usare l’etichetta del nodo selezionato. Lo spostamento emette `sf-editor-overlay-move` con `{ids, id, parent, position, slot}`. Il campo `position` indica la posizione tra gli altri nodi dello stesso livello, escluso il blocco spostato. Per l’host rimangono anche `node_id`, `parent_id` e `index`. Un clic senza trascinamento non emette l’evento.

Quando un nuovo Document o elenco di nodi cambia l’ordine, aggiunge o rimuove un nodo, i blocchi e il contorno raggiungono la nuova posizione in 180 ms. Con `prefers-reduced-motion` lo spostamento avviene senza animazione.

`setDropFilter({filter: (place, item) => boolean})` nasconde le destinazioni che l’applicazione rifiuterebbe. La convalida finale spetta al Document. `setInsertionTarget({target: {parent_id, slot, index}})` contrassegna il punto in cui l’applicazione inserirà un blocco. `{target: null}` rimuove il contrassegno.

Passa il puntatore tra due paragrafi e premi «+» per inserirne uno. In alternativa, seleziona un paragrafo e trascinalo per la maniglia. Il registro mostra la posizione di inserimento e lo spostamento.

:::example {id="smart-components/composition-overlay/insert-move" label="Inserimento e spostamento di paragrafi" preview=sandbox log="sf-editor-overlay-insert sf-editor-overlay-move" log_console=true log_open=false}
:::

### Area di lavoro in un frame

Per un frame della stessa origine indica il suo `id` in `frame` al posto di `for` oppure chiama `attachFrame({iframe})`. Il livello non legge il documento interno. L’applicazione passa un elenco piatto di nodi a `setNodes({nodes, options: {describe}})`, dove `describe(node)` restituisce il nome e i badge del nodo. Contorni, barra delle azioni, punti di inserimento e albero da tastiera compaiono sopra il frame come nell’area normale. Per l’elenco di primo livello, `parent_id` in `sf-editor-overlay-insert` è vuoto e `slot` vale `default`.

Per modificare sul posto un nodo contrassegnato come modificabile, premi `Enter` nell’albero o chiama `edit({id})`. Si modifica una stringa di testo semplice. `Enter` salva e `Escape` annulla. L’evento `sf-editor-overlay-change` comunica il valore salvato con `id`, `value` e `previous`. Se annulli l’evento, viene ripristinato il testo precedente. Se l’applicazione modifica direttamente il documento del frame, chiama `setNodes` dopo la modifica per riposizionare i nodi senza ricaricarlo. La barra spaziatrice non avvia lo spostamento dentro al frame. Usa le scorciatoie delle azioni impostate dall’applicazione (`⌥↑`, `⌥↓`).

Questa pagina non include un esempio interattivo del frame. Le dimostrazioni della documentazione si aprono in un ambiente isolato che impedisce al livello di accedere a un frame annidato. Le altre funzioni si comportano come negli esempi precedenti.

### Modifiche applicate dall’applicazione

Gli eventi comunicano la richiesta dell’utente. L’applicazione modifica il Document, lo salva con la revisione attesa, lo convalida e rigenera l’area di lavoro. A quel punto passa di nuovo il Document al livello.

Dopo il caricamento, `SF.CompositionOverlay` espone i nomi degli eventi in `OVERLAY_EVENTS`, i nodi del Document nel loro ordine in `overlayNodes(document)` e la funzione `checkOverlayActions(actions)` per convalidare le azioni prima di passarle al livello.

### Etichette

L’albero, la barra e gli annunci usano la lingua della pagina. Le etichette integrate sono in russo e inglese. Per personalizzarle, usa `setMessages({messages})`.

```js
await customElements.whenDefined('sf-editor-overlay');
overlay.attach({canvas});
overlay.setDocument({document, options: {
  describe: (node) => ({label: titleOf(node), badges: node.shared ? ['Condiviso'] : []}),
}});
overlay.setActions({actions: [
  {id: 'move', label: 'Sposta', icon: 'drag_indicator'},
  {id: 'move-up', label: 'Sposta su', icon: 'arrow_upward', shortcut: '⌥↑'},
  {id: 'remove', label: 'Elimina', icon: 'delete', shortcut: '⌫', tone: 'danger'},
]});
overlay.setDropFilter({filter: (place, item) => place.slot === 'default'});
overlay.addEventListener('sf-editor-overlay-apply', (event) => {
  applyAction(event.detail.action, event.detail.ids[0]);
});
```

## Accessibilità

- L’albero della struttura (`role="tree"`) permette di lavorare da tastiera. Assegnagli un nome con `label`, ad esempio «Struttura della pagina».
- Le frecce su e giù percorrono i nodi nell’ordine del documento. La freccia sinistra passa al genitore e quella destra al primo figlio. `Home` e `End` raggiungono le estremità. `Enter` apre la barra delle azioni. `Escape` torna indietro o annulla la selezione.
- `Space` avvia lo spostamento del nodo selezionato. Scegli la posizione con le frecce, conferma con `Enter` o annulla con `Escape`. La selezione e ogni passaggio vengono annunciati.
- La barra delle azioni occupa una sola posizione nella sequenza di `Tab`. `Tab` riporta il focus all’ultima azione usata, `Home` e `End` raggiungono le estremità. Le frecce scorrono lungo la barra.
- Le scorciatoie delle azioni (`shortcut`) hanno la precedenza su questi tasti.
- Il livello compare sotto pannelli scorrevoli e finestre modali. Usa i colori del tema e disattiva le animazioni con `prefers-reduced-motion`.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `for` | stringa | vuoto | — | ID dell’area di lavoro su cui disegnare il livello. |
| `frame` | stringa | vuoto | — | ID dell’area di lavoro nel frame della stessa origine. In questa modalità i nodi provengono da `setNodes`. |
| `accepts` | stringa | vuoto | — | Gruppi di `sf-sortable` che possono depositare elementi sull’area di lavoro, separati da spazi. |
| `label` | stringa | vuoto | — | Nome accessibile dell’albero della struttura. In sua assenza si usa `runtime.tree` dal file della lingua. |
| `placement` | stringa | `top` | `top`, `side` | Posizione della barra delle azioni. `top`, il valore predefinito, la mostra sopra il blocco allineata a destra. `side` la mostra di lato se c’è spazio, altrimenti sopra. |
| `passive` | sì/no | no | — | Quando è attivo, il livello lascia passare clic, doppi clic, tasti, passaggi del puntatore e trascinamenti alla pagina o all’editor che l’applicazione ha inserito nel blocco. La selezione e il suo contorno restano visibili. Barra, punti di inserimento e maniglia scompaiono e l’albero esce dall’ordine di tabulazione. Disattivando l’opzione, il livello torna a ricevere gli input. |
| `actions` | elenco | `[]` | — | Fino a 16 azioni del nodo selezionato nel formato `{id, label}`, con `icon`, `shortcut`, `disabled`, `tone` e `priority` facoltativi. La convalida è la stessa di `setActions`. La barra può mostrare cinque azioni con icona in gruppi di voci consecutive con la stessa priorità. La maniglia `drag_indicator` occupa un gruppo separato. Le azioni in eccesso e quelle senza icona vanno nel menu ⋯ «Altro». Come previsto da C155, `priority` accetta un intero da 1 in su o `"pin"`. I gruppi senza priorità passano per primi nel menu, seguiti da quelli con il valore più alto. Con l’ultimo valore rimangono nella barra. |
| `messages` | oggetto | `{}` | — | Testi dell’applicazione che sostituiscono quelli del file di lingua. Si impostano con `setMessages`. |
| `insertion-target` | oggetto | `{}` | — | Punto di inserimento mantenuto evidenziato dall’applicazione (`{parent_id, slot, index}`). Si imposta con `setInsertionTarget`. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `template` | stringa | `default` | — | Nome del template di rendering. `default` è quello integrato. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento generato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento generato, ad esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento con lo stesso nome in camelCase. Ad esempio `icon-start` diventa `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Valore restituito | Effetto |
| :--- | :--- | :--- |
| `attach(args: object)` | — | Disegna il livello sopra l’area di lavoro senza modificarne il contenuto. |
| `attachFrame(args: object)` | — | Disegna il livello sopra l’area in un frame della stessa origine alimentato da `set-nodes`. |
| `setDocument(args: object)` | — | Legge i blocchi del documento della pagina. |
| `setNodes(args: object)` | — | Legge l’elenco piatto di nodi per la modalità in un frame. |
| `setDropFilter(args: object)` | — | `filter({parent_id, slot, index}, item)` nasconde le destinazioni che non accettano lo spostamento. |
| `setActions(args: object)` | — | Imposta le azioni disponibili per il nodo selezionato (opzione actions). |
| `setMessages(args: object)` | — | Imposta le etichette dell’applicazione (opzione messages). |
| `setInsertionTarget(args: object)` | — | Imposta il punto di inserimento evidenziato (opzione insertion-target). |
| `select(args: object)` | — | Seleziona il nodo. `{focus, emit}`. |
| `edit(args: object)` | sì/no | Avvia la modifica di una stringa di testo in un nodo modificabile. |
| `refresh()` | — | Ricalcola le dimensioni e le posizioni nell’area di lavoro. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `sf-editor-overlay-select` | `{ ids: array, id: any, node_id: any }` | La selezione è cambiata o è stata rimossa. `detail` include `node_id`. |
| `sf-editor-overlay-apply` | `{ action: string, scope: any, ids: array }` | L’utente ha scelto dalla barra un’azione del nodo selezionato. L’evento identifica l’azione definita dall’applicazione. |
| `sf-editor-overlay-insert` | `{ parent: any, slot: string, index: integer, item?: string, from?: string, mode?: "move" \| "copy", parent_id: any }` | L’utente ha scelto un punto di inserimento o ha rilasciato un elemento della libreria nell’area di lavoro. L’evento fornisce la posizione `{parent, slot, index}` e, per un trascinamento, l’elemento. `detail` include `parent_id`. |
| `sf-editor-overlay-move` | `{ ids: array, id: any, parent: any, position: number, slot: string, node_id: any, parent_id: any, index: integer }` | Un nodo è stato spostato con il mouse o la tastiera. L’evento include `{id, parent, position}`. In `detail` si trovano `node_id`, `parent_id` e `index`. |
| `sf-editor-overlay-change` | `{ id: any, value: string, previous: string }` | La modifica del testo semplice è stata confermata. Annullando l’evento si ripristina il testo precedente. |
| `sf-editor-overlay-open` | `{ ids: array, id: any, node: any, point: object\|null, trigger: "click" \| "dblclick" \| "enter" }` | L’utente ha richiesto l’apertura del nodo con un secondo clic sul nodo selezionato, un doppio clic o Invio sul nodo selezionato nell’albero. Viene emesso un solo evento per gesto. In modalità passiva non viene emesso. Nel frame, un nodo modificabile si apre con il proprio editor di testo semplice. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-editor-overlay>`, contratto `smart.editor-overlay`, versione `1.12.12` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. Può cambiare nelle versioni successive. Funziona in Studio e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Non è previsto un segnaposto. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il lettore di schermo riconosce un albero. Fornisci un’etichetta o `aria-label`. Comandi da tastiera: `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter`, `Spazio`, `Esc`. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/editor-overlay` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-editor-overlay` |

## Vedi anche

- [Trascinamento](/it/smart/editor/sortable/) per copiare i blocchi dalla libreria nell’area di lavoro.
- [Editor in linea](/it/smart/editor/inline-editor/) per modificare il testo del nodo selezionato.
- [Struttura dell’editor di pagine](/it/guide/layouts/editor/overview/#modificare-la-pagina-tramite-intenti) per capire come interagiscono le parti dell’editor.
