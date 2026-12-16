---
title: "Albero"
description: "Mostra una gerarchia di sezioni, cartelle o categorie con rami espandibili."
profile: reference
---

# Albero

:badge[sf-tree]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

L’albero rappresenta una gerarchia di cartelle, sezioni o categorie e consente di espanderne e comprimerne i rami. Per navigare tra pagine del sito con sottomenu usa il [menu](/it/components/navigation/menu/). Per una gerarchia di soli due livelli in genere basta un [elenco](/it/smart/content/list-item/).

## Esempio

:::example {id="components/tree/overview" label="Albero dei file"}
:::

## Markup

L’esempio mostra il markup minimo. La struttura è `sf-tree` → nodi `sf-tree-item` → riga `sf-tree-item-container` e gruppo di nodi figli `sf-tree-group`.

- La radice `sf-tree` usa `aria-label`. La radice e i nodi sono disposti in colonna. Tra due righe e tra il ramo e il suo gruppo ci sono 4 px di spazio. Lo script assegna il ruolo `tree`.
- Un nodo `sf-tree-item` deve essere figlio diretto della radice o di un gruppo. La sua riga `sf-tree-item-container`, con le utilità `flex items-cross-center`, contiene il controllo di apertura, l’icona di tipo `sf-tree-node-icon` e l’etichetta `sf-tree-item-name`.
- Inserisci i figli in `sf-tree-group` all’interno del padre. Il gruppo applica il rientro del livello e `role="group"`. Se i figli si trovano direttamente nel padre, lo script li riunisce automaticamente in un gruppo.
- Il controllo di apertura è il primo elemento della riga: un pulsante `sf-icon-button` oppure un indicatore `sf-tree-chevron` con la freccia `chevron_right` o `keyboard_arrow_down`. In una foglia lo stesso spazio è occupato da `sf-tree-toggle-spacer`.
- L’etichetta può contenere un link `<a href>`. In quel caso premere Invio sul nodo apre il link.

### Nodo dell’albero

Un nodo `sf-tree-item` corrisponde a una riga dell’albero con un controllo di apertura, un’icona e un’etichetta. In un ramo il gruppo di figli `sf-tree-group` segue immediatamente la riga. Usa il nodo all’interno di un albero: la radice `sf-tree` fornisce l’espansione, i ruoli e la navigazione da tastiera.

Attributi del nodo: `open` segnala un ramo espanso; `data-value` è il valore inviato negli eventi; `data-open-icon` e `data-closed-icon` definiscono le icone del ramo aperto e chiuso (predefinite: `folder_open` e `folder`); `aria-disabled="true"` disattiva il nodo.

:::example {id="components/tree-item/overview" label="Rami e foglie"}
:::

#### Icona del nodo

L'icona del tipo `sf-icon sf-tree-node-icon` appare dopo il pulsante e prima dell’etichetta: in una ramificazione è una cartella, in un foglio è un'icona del tipo elemento (pagina, file, immagine). L'icona è opaca, visibile sottile e assume il colore dell’etichetta nella riga selezionata; un altro colore è definito dalla variabile `--sf-tree-item-icon-color` ([variabili](#variabili)). Se non ci sono icone del tipo in albero, la riga inizia con una freccia.

:::example {id="components/tree-item/icon" label="Nodi con icone"}
:::

#### Etichetta con link

Se il nodo apre una pagina, il segno è un collegamento `<a class="sf-tree-item-name">`: premere Invio sul nodo lo attiva. Rimuovere il collegamento dall'ordine `Tab` (`tabindex="-1"`): il nodo stesso ottiene il focus.

:::example {id="components/tree-item/link" label="Etichette con link"}
:::

## Varianti

### Controllo per espandere un ramo

Interruttore a forma di freccia: lo script scrive nel pulsante `sf-icon-button` o nell'indicatore `sf-tree-chevron` il simbolo `keyboard_arrow_down` per la ramificazione aperta e `chevron_right` per la ramificazione chiusa. Il clic su qualsiasi dei due apre o chiude la ramificazione; il clic su altre parti sposta il focus su di esse, mentre in un albero senza selezione apre la ramificazione o il nodo foglia. Il simbolo tipico della ramificazione viene modificato insieme alla ramificazione: `folder_open` per aperta, `folder` per chiusa. La selezione tramite segni disegna [albero intelligente](/it/smart/navigation/tree/).

:::example {id="components/tree/toggle" label="Pulsante e freccia"}
:::

### Dimensione

`sf-tree--size-1/2`, `sf-tree--size-2` • [riferimento](#classi)

Riga del tree — livello della scala degli elementi di controllo: l'altezza della riga, la colonna del grassetto e il segno, oltre al testo del label, vengono estratti da uno stesso livello. Dimensione 1 — di default (riga 40 px, su telefono 36), `sf-tree--size-1/2` — per una barra sottile, `sf-tree--size-2` — più grande. Ogni livello successivo è spostato di una colonna del grassetto e di un intervallo: il segno del figlio appare sotto il label del padre.

:::example {id="components/tree/sizes" label="Dimensioni 1/2, 1 e 2"}
:::

### Albero statico

`sf-tree--static` • [riferimento](#classi)

`sf-tree--static` mostra la struttura all'interno del testo — i file del progetto, le sezioni della documentazione. È un elenco `ul`/`li` dei gruppi `sf-tree-group`: senza freccette, senza clic, senza interruzione del tasto Tab e senza evidenziazione. Le righe sono righe di testo, le etichette sono stampate in un font monospazio, l'informazione `sf-tree-item-note` dopo l'etichetta viene spostata sotto di essa in una riga stretta. Lo script non modifica tale albero.

:::example {id="components/tree/static" label="Struttura del progetto"}
:::

### Allineamento delle foglie

`sf-tree-toggle-spacer` occupa il posto del pulsante sul foglio e i nomi delle foglie e dei rami si allineano sulla stessa linea. Se nessun nodo dell'albero si apre, l'attributo `data-sf-tree-flat="true"` sull'origine elimina questi margini.

:::example {id="components/tree/alignment" label="Allineamento delle foglie"}
:::

## Stati

L'indicazione evidenzia solamente la riga sotto il puntatore con il colore `--sf-surface-container-hover`, il padre non viene invece evidenziato; lo stato del componente lo mostra stesso.

### Rivelato

La classe o l’attributo `open` su un nodo mostra il suo gruppo di figli. Lo script sincronizza i due valori, assegna `aria-expanded` al ramo e aggiorna l’icona del controllo. Sulle foglie rimuove `open`.

:::example {id="components/tree/states" label="Ramo chiuso e ramo espanso"}
:::

### Stato selezionato

L'attributo `data-selection` sulla radice include una scelta: `single` — un nodo, `multiple` — più nodi (la radice riceve `aria-multiselectable`). Un nodo viene selezionato tramite spazio o premendo il tasto Enter; il nodo selezionato ottiene `aria-selected="true"` e la classe `active` e viene evidenziato in un colore base morbido `--sf-primary-container`. La riga selezionata rimane nel suo colore, ma più scura di un grado. Senza `data-selection`, lo spazio attiva solamente il nodo come il tasto Enter per la lista.

:::example {id="components/tree/state-selected" label="Nodo selezionato"}
:::

### Pagina attuale

Se l’albero serve a navigare tra le pagine, assegna `aria-current="page"` alla pagina corrente. La riga usa uno sfondo nel colore primario e un’etichetta in grassetto. La freccia e l’icona riprendono il colore dell’etichetta. Il ramo chiuso che contiene la pagina corrente ha un’etichetta in grassetto senza sfondo: la posizione dell’utente rimane riconoscibile anche a ramo chiuso.

:::example {id="components/tree/current" label="Pagina corrente all’interno di un ramo chiuso"}
:::

### Stato disabilitato

`aria-disabled="true"` spegne il nodo e disattiva la illuminazione durante il passaggio del mouse; Premi Enter non attiva tale elenco.

:::example {id="components/tree/state-disabled" label="Nodo disattivato"}
:::

### Focus

Il nodo con il focus riceve un anello all'interno della riga in `:focus-visible`. Nell'esempio il focus è indicato dalla classe `focus-visible`, che il componente CSS legge insieme al pseudoclass.

:::example {id="components/tree/state-focus" label="Nodo con focus"}
:::

## Accessibilità

Lo script assegna `role="tree"` alla radice, `role="treeitem"` ai nodi, `role="group"` ai gruppi e `aria-expanded` ai rami. Mantiene un solo nodo nell’ordine di Tab. Assegna alla radice `aria-label` oppure `aria-labelledby`.

Freccia su e Freccia giù passano al nodo visibile adiacente; Home ed End raggiungono il primo o l’ultimo. Freccia destra espande il ramo oppure, se è già aperto, passa al primo figlio. Freccia sinistra comprime il ramo o passa al padre. Invio espande il ramo o attiva la foglia; Spazio seleziona il nodo. Digitando delle lettere, il focus passa al nodo la cui etichetta comincia con quelle lettere.

Il pulsante di apertura offre al mouse la stessa azione delle frecce. Poiché il nodo comunica già lo stato tramite `aria-expanded`, assegna al pulsante `tabindex="-1"` e `aria-hidden="true"`. Tab non si fermerà sul pulsante di ogni ramo e il nome accessibile del nodo non ripeterà l’etichetta del pulsante.

## JavaScript

Lo script si carica automaticamente e gestisce ogni `.sf-tree`, anche quando viene aggiunto in seguito. Ignora le radici all’interno del componente smart `<sf-tree>`.

| Funzione | Effetto |
| :--- | :--- |
| `SF.Tree.init(target)` | inizializza gli alberi dentro `target` |
| `SF.Tree.sync(root)` | ricalcola ruoli, gruppi e icone dopo una modifica del markup |
| `SF.Tree.open(item)`, `SF.Tree.close(item)`, `SF.Tree.toggle(item)` | espandono, comprimono o commutano un ramo; per una foglia restituiscono `false` |

Gli eventi risalgono il DOM e hanno gli stessi nomi degli eventi del componente smart `<sf-tree>`:

| Evento | Origine e condizione | `event.detail` |
| :--- | :--- | :--- |
| `sf-tree-toggle` | sul nodo, quando il ramo viene espanso o compresso | `id`, `open`, `value` |
| `sf-tree-open` | sul nodo, premendo Invio su una foglia la cui etichetta non è un link | `id`, `value` |
| `sf-tree-select` | sulla radice, quando cambia la selezione | `ids`, `id`, `selected` |

`id` e `value` corrispondono all’attributo `data-value` del nodo. `detail` contiene solo i dati. Il nodo stesso è `event.target`; per `sf-tree-select` il destinatario è la radice e il nodo va cercato tramite `id`. La selezione si abilita con `data-selection`, che accetta `single` e `multiple`.

Il componente registra la classe `Tree`. `SF.Loader` è disponibile quando `window` riceve l’evento `sf-loader-init`. `SF.Loader.ready('Tree', callback)` invoca `callback` dopo il caricamento dello script.

Nell’esempio i pulsanti espandono o comprimono il ramo da codice. Premendo Invio su un file viene emesso `sf-tree-open` e la pagina mostra il nome del file aperto.

:::example {id="components/tree/open" label="Controllare l’albero da codice" preview=sandbox log="sf-tree-toggle sf-tree-open" log_open=true}
:::

## Classi

**`sf-tree`**

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-tree` |
| Parti | `sf-tree-check`, `sf-tree-chevron`, `sf-tree-group`, `sf-tree-node-icon`, `sf-tree-toggle-spacer` |
| Modificatori | `sf-tree--static` |
| Dimensioni | `sf-tree--size-1/2`, `sf-tree--size-2` |

**`sf-tree-item`**

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-tree-item` |
| Parti | `sf-tree-item-container`, `sf-tree-item-name`, `sf-tree-item-note`, `sf-tree-item-retry`, `sf-tree-item-spinner` |
| Modificatori | `sf-tree-item--error`, `sf-tree-item--hidden`, `sf-tree-item--holds-current`, `sf-tree-item--loading`, `sf-tree-item--mark`, `sf-tree-item--more` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`sf-tree-item, .sf-tree-item`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-tree-item-gap` | Spazio tra il segnale, il filo, l'icona e il nome; il passo del livello sf-tree lo segue. | `var(--sf-space-1\/2)` |
| `--sf-tree-item-name-color` | Colore del nome fuori dall'albero; all'interno dell'albero il nome prende il colore della propria riga. | `var(--sf-primary)` |
| `--sf-tree-item-icon-color` | Colore del trapezio e dell'emblema. | `var(--sf-on-surface-variant)` |
| `--sf-tree-item-drop-background-color` | Collegamento al nodo su cui cade l'elemento trascinato. | `var(--sf-primary-container)` |
| `--sf-tree-item-drop-outline-color` | Anello a tratti intorno al nodo su cui cade l'elemento trascinabile. | `var(--sf-primary)` |

```css
sf-tree-item, .sf-tree-item {
  --sf-tree-item-gap: var(--sf-space-1\/2);
}
```

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`sf-tree, .sf-tree`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-tree-gap` | Spazio tra le righe: 4, come nella colonna menu. | `var(--sf-space-1\/4)` |
| `--sf-tree-padding-inline` | Spaziatura interna all'interno dell'albero da entrambe le parti rispetto alle righe. | `var(--sf-space-1)` |
| `--sf-tree-indent` | Rientro di ogni livello rispetto al precedente. Il valore predefinito è la somma della larghezza della prima colonna e dello spazio tra le colonne. La prima colonna del figlio si allinea così alla seconda del padre. | `calc(var(--sf-icon-size-3) + var(--sf-tree-item-gap))` |
| `--sf-tree-radius` | Raggio degli angoli della riga. | `var(--sf-radius--ui)` |
| `--sf-tree-color` | Colore del testo della riga. | `var(--sf-on-surface)` |
| `--sf-tree-selected-background-color` | Riempimento della riga selezionata o attuale. | `var(--sf-primary-container)` |

```css
sf-tree, .sf-tree {
  --sf-tree-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-tree`, `.sf-tree-item`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-tree--code-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-tree--column` | `var(--sf-icon-size-3)` | `--sf-tree--indent`, `padding-top`, `padding-bottom`, `padding-block`, `flex`, `width`, `inline-size`, `height`, `block-size`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height`, `font-size`, `--sf-loader-svg-width`, `--sf-loader-svg-height` |
| `--sf-tree--indent` | `var(--sf-tree-indent, var(--sf-tree-item--nested-padding-inline-start, calc(var(--sf-tree--column) + var(--sf-tree--part-gap))))` | `margin-inline-start`, `padding-inline-start` |
| `--sf-tree--inset` | `var(--sf-space-1)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-tree--part-gap` | `var(--sf-tree-item-gap, var(--sf-space-1/2))` | `--sf-tree--indent`, `-moz-column-gap`, `column-gap` |
| `--sf-tree--row` | `var(--sf-ui-1--control-height)` | `min-height`, `min-block-size`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-tree--text-height` | `var(--sf-text-height-1)` | `line-height`, `min-height`, `min-block-size`, `--sf-icon--height` |
| `--sf-tree--text-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-tree-item-icon--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tree:not(.sf-tree--static) .sf-tree-item:not([aria-disabled=true]):not([aria-current=page]):not(.active):not([aria-selected=true]) > .sf-tree-item-container:hover`: `currentColor` | — |

## Vedi anche

- [Menu](/it/components/navigation/menu/)]
- [Elemento intelligente albero](/it/smart/navigation/tree/) 
