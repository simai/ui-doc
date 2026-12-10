---
title: "Menu"
description: "Navigazione tra le sezioni del sito, con sottomenu: in verticale nella barra laterale o in orizzontale nell’intestazione."
profile: reference
---

# Menu

:badge[sf-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.10.8]{variant=outline scheme=on-surface size=1/2}

Il menu consente di spostarsi tra le sezioni del sito, di un’area o dell’account personale e di espandere gruppi di sottosezioni. Lo stesso componente può apparire come menu verticale nella barra laterale, menu orizzontale nell’intestazione o albero della documentazione. Per le azioni su un oggetto selezionato usa il [menu contestuale](/it/components/navigation/context-menu/). Il componente smart [Menu](/it/smart/navigation/menu/) genera il menu dai dati e gestisce pagina corrente e stato dei rami. Lo script del menu basato sulle classi ignora il markup generato dal componente smart.

## Esempio

:::example {id="components/menu/overview" label="Menu verticale"}
:::

## Markup

L’esempio mostra il markup minimo: elenco `<ul class="sf-menu">` all'interno di `<nav>` con `aria-label`, elementi `<li class="sf-menu-item">`.

- Una voce semplice contiene un link `<a class="sf-menu-element">`.
- Un ramo è una voce con un `<ul class="sf-menu">` annidato e il testo dell’etichetta direttamente dentro `<li>`. Lo script trasforma l’etichetta in un pulsante di apertura `sf-menu-element` con freccia, lo associa al sottomenu tramite `aria-expanded` e `aria-controls` e nasconde il sottomenu chiuso. Ogni sottomenu ha un `id` proprio, al quale fa riferimento `aria-controls`.
- All’inizializzazione, una voce con link e sottosezioni (`<a class="sf-menu-element" href>` e un elenco annidato) viene suddivisa in un link che apre la pagina e un pulsante con freccia che espande il ramo.
- Lo script inserisce l’etichetta in `sf-menu-element-wrap` e `sf-menu-element-text` e assegna i livelli da `sf-menu-element--level-1` a `--level-4`. Non è necessario indicare queste classi a mano.
- Attributi della voce: `icon="nome"` imposta l’icona prima del testo, `trailing-icon="nome"` sostituisce la freccia del ramo e `text="Testo"` fornisce l’etichetta quando manca nel markup.
- Il loader carica il menu quando trova la classe `sf-menu`, insieme alle icone e ai pulsanti icona. Lo stato si imposta nel markup. Il componente non espone metodi o eventi pubblici.

## Varianti

### Aspetto

`sf-menu--horizontal`, `sf-menu--documentation-tree` • [riferimento](#classi)

Senza modificatori il menu è verticale, adatto a barre laterali, cataloghi e impostazioni. Le righe usano lo stile di navigazione (`sf-menu--navigation`, vedi sotto): nessun bordo, 4 px di spazio tra righe e pagina corrente evidenziata con uno sfondo. Il vecchio aspetto predefinito — bordo di 1 px per riga, 8 px tra righe e nessuna evidenziazione della pagina corrente — si chiama `sf-menu--framed`. Questo nome è valido fino al 1º gennaio 2027; il loader ne registra l’uso in `SF.deprecations`. Applica `sf-menu--horizontal` solo all’elenco radice per disporre le sezioni di primo livello in una riga nell’intestazione. `sf-menu--documentation-tree` crea un albero compatto senza bordi, con rientri per livello, adatto alla documentazione.

:::example {id="components/menu/layouts" label="Menu verticale e orizzontale"}
:::

### Navigazione nell’intestazione

`sf-menu--navigation`, `sf-menu--horizontal` • [riferimento](#classi)

Sull’elenco radice, `sf-menu--navigation` presenta le sezioni come nell’intestazione del sito. Le righe non hanno bordo né sfondo a riposo. Al passaggio del puntatore usano `--sf-surface-state-select` all’8%, come negli altri elenchi e menu; alla pressione usano `--sf-surface-state-active`. Un ramo aperto è riconoscibile dal suo sottomenu visibile. La pagina corrente (`aria-current="page"` o `"true"` sulla voce o sul link) ha uno sfondo `--sf-primary-container-active` nel colore principale, al 20% nel tema chiaro e al 32% in quello scuro. Il testo ha peso medio e condivide il colore `--sf-on-primary-container` con l’icona. Al passaggio del puntatore lo sfondo non cambia. Altezza, spaziatura e carattere restano quelli di una riga normale. Questa modalità funziona con o senza `sf-menu--horizontal`. Con i colori forzati la pagina corrente ha un bordo.

La riga delle sezioni non va a capo. Se sugli schermi stretti supera lo spazio disponibile, racchiudila in un contenitore a scorrimento orizzontale (`overflow-x-auto`), come nell’esempio, oppure sposta le sezioni nel menu dell’intestazione.

:::example {id="components/menu/navigation" label="Sezioni del sito nell’intestazione"}
:::

### Sottomenu del menu orizzontale

Nel menu orizzontale i sottomenu di primo livello si aprono verso il basso e i successivi di lato. Le voci dei pannelli sono sempre disposte in verticale. La freccia di primo livello punta in basso a ramo chiuso e in alto a ramo aperto. Nei livelli successivi rimane › anche quando il pannello cambia lato per rientrare nello schermo. Il raggio degli angoli è di 8 px (`--sf-radius--surface`). Il pannello si apre 4 px sotto la riga o a 4 px dal pannello padre. Il testo dista 16 px dal bordo, oppure 12 px su telefono e in modalità compatta. Il pannello si apre dopo 300 ms di permanenza del puntatore e si chiude dopo 500 ms dall’uscita del puntatore sia dalla riga sia dal pannello. All’avvio, una voce con link e sottomenu (`a.sf-menu-element[href]` con un elenco annidato) diventa un link alla pagina affiancato da un pulsante che apre il sottomenu. Ogni pannello ha un ID come `<menu>--submenu-1-2`, con gli indici a partire dalla radice, e ogni pulsante lo richiama con `aria-controls`. Aprire un ramo di primo livello chiude quello adiacente. Un clic fuori dal menu chiude il ramo aperto. La direzione di apertura segue automaticamente il verso di scrittura. Le voci del menu principale restano su un’unica riga: sugli schermi stretti mostra le stesse voci in un menu verticale dentro un pannello espandibile.

:::example {id="components/menu/horizontal" label="Menu orizzontale"}
:::

### Livelli di annidamento

Un sottomenu è un elenco `sf-menu` annidato. Lo script distingue quattro livelli. Dal quinto in poi applica lo stile del quarto. Per gerarchie più profonde, suddividi le sezioni in più pagine o menu.

:::example {id="components/menu/nesting" label="Quattro livelli di menu"}
:::

### Icone

`icon` posiziona l'icona prima del punto o del ramo. `trailing-icon` sostituisce la freccia del ramo con un'icona.

:::example {id="components/menu/icons" label="Icone"}
:::

### Densità

A densità compatta (`data-sf-density="compact"` per area o per `<html>`), le voci del menu si posizionano sotto il testo: la voce misura 32 px invece che 40, il testo 14/20. Una densità compatta non significa una colonna stretta: `sf-menu--rail` disegna una colonna composta solo da icone (vedi sotto).

:::example {id="components/menu/density" label="Densità normale e compatta"}
:::

### Contatore e barra laterale compatta

`sf-menu--rail` • [riferimento](#classi)

Il contatore della riga è `.sf-badge` con `data-count`, dentro `sf-menu-element-wrap` dopo `sf-menu-element-text`. Compare alla fine della riga, mostra `99+` oltre la soglia e si nasconde con `0`. Il suo messaggio completa il nome accessibile del link, ad esempio «Posta in arrivo, 3 messaggi non letti».

Con `sf-menu--rail` sull’elenco radice il menu diventa una barra verticale stretta per le sezioni di primo livello. Ogni voce mostra solo l’icona o l’avatar, ma il link conserva l’etichetta nel nome accessibile. Il contatore si sposta nell’angolo superiore dell’icona, come un [badge ancorato](/it/components/feedback/badges/#badge-ancorato-a-un-elemento) di dimensione `1` con anello. In questa variante i rami non si espandono. Anche la variante compatta del [Menu di amministrazione](/it/sets/admin/admin-menu/) sposta il contatore sull’icona della voce.

:::example {id="components/menu/compact" label="Contatori e linea di collegamento"}
:::

### Gruppi di sezioni

`sf-menu-item--group`, `sf-menu-group-heading`, `sf-menu-group-label` • [classi](#classi)

Gruppo — intestazione per gli elementi di primo livello, come nelle colonne delle sezioni del sito o nelle impostazioni. Si scrive così:

```html
<li class="sf-menu-item sf-menu-item--group">
  <span class="sf-menu-group-heading" id="group-site">
    <span class="sf-menu-group-label">Sito</span>
  </span>
  <ul class="sf-menu" aria-labelledby="group-site">
    <li class="sf-menu-item">…</li>
  </ul>
</li>
```

I punti del gruppo sono allineati senza margine, come le righe di primo livello, mentre i termini del titolo sono allineati sulla stessa linea dei termini delle righe. Nel campo, il titolo ha l'altezza di una riga, lo stesso dimensionamento e stile del font, ma con un colore più sottile (`--sf-on-surface-variant`); tra i gruppi c'è uno spazio ridotto. Se il gruppo può essere ripiegato, il titolo è un pulsante `<button class="sf-menu-group-heading">` con `aria-expanded`: sotto il cursore appare un'ombra leggera, in fase di focus appare un anello di focus generale. Alla fine della riga può esserci un punto di stato colorato `.sf-dot` — prima del contatore, e il testo relativo per il lettore di schermo è posizionato accanto in modo nascosto `.sf-menu-element-status`.

Lo script del menu di gruppo non costruisce né si ripiega: considera un elemento con elenco annidato come ramo. Le gruppi dai dati li disegna e li ripiega con il componente smart [Menu](/it/smart/navigation/menu/#gruppi-di-sezioni)], mentre questle classi gli danno l'aspetto.

:::example {id="components/menu/groups" label="Gruppi definiti con le classi"}
:::

## Stati

### Voce corrente

`sf-menu--documentation-tree`, `sf-menu--navigation`, `sf-menu-element--holds-current` • [riferimento](#classi)

Assegna `aria-current="page"` al link della pagina corrente. L’albero della documentazione (`sf-menu--documentation-tree`) e il menu di navigazione (`sf-menu--navigation`) usano uno sfondo di selezione (`--sf-primary-container-active`) e un carattere di peso medio. Nei menu verticali e orizzontali privi di questi modificatori l’attributo comunica comunque la pagina corrente ai lettori di schermo.

Una voce che contiene la pagina corrente in un ramo chiuso ha un’etichetta di peso medio. Il menu individua il ramo dal markup oppure, se il sottoelenco è assente, dalla classe `sf-menu-element--holds-current`. Con `sf-menu--bordered` sull’elenco radice, la colonna ha un bordo sottile `--sf-outline-variant` e angoli arrotondati. In corrispondenza della voce, sul bordo compare una linea `--sf-primary` larga 2 px e alta quanto la riga. La freccia del ramo rimane neutra e indica la presenza di un livello inferiore. Nella barra compatta la voce corrente riceve uno sfondo, mentre il ramo che la contiene mostra la linea sul bordo iniziale della colonna.

Nel menu orizzontale la voce di primo livello che corrisponde alla pagina corrente o la contiene usa un testo di peso medio e una linea di 2 px sul bordo inferiore dell’intestazione, come nelle schede. Con `sf-menu--indicator-fill` sull’elenco radice la linea viene sostituita da uno sfondo, adatto alle intestazioni senza bordo inferiore. Un ramo aperto usa uno sfondo neutro di selezione. Nei pannelli del menu orizzontale ogni voce del percorso ha un testo di peso medio e una linea sul bordo iniziale del pannello.

La colonna di navigazione del sito o della documentazione supporta fino a quattro livelli.

Nell’esempio centrale la pagina corrente «Pompe» è nel ramo chiuso «Catalogo». La linea sul bordo della colonna ne indica la posizione.

:::example {id="components/menu/state-current" label="Voce corrente"}
:::

### Ramo espanso e ramo disattivato

La classe `open` su un ramo apre il sottomenu al caricamento; poi lo script ne gestisce l’apertura e la chiusura. L’attributo o la classe `disabled` impedisce di espandere il ramo e attenua l’etichetta. È preferibile rimuovere dalla navigazione i link non disponibili.

:::example {id="components/menu/states" label="Ramo espanso e ramo disattivato"}
:::

## Accessibilità

- Racchiudi il menu in un `<nav>` con `aria-label` o `aria-labelledby`. Mantieni la semantica di elenco di link della navigazione e ometti `role="menu"`.
- Il pulsante di un ramo ha `aria-expanded` e `aria-controls`. Lo script aggiorna entrambi gli attributi.
- Pagina attuale: `aria-current="page"`.

| Tasto | Risultato |
| :--- | :--- |
| `Enter` o `Spazio` sulla ramification | Apre o chiude un sottomenu |
| `Escape` nel menu orizzontale | Chiude la ramificazione corrente e restituisce il focus sul suo pulsante |
| `Tab` | Passa ai collegamenti e ai rami in ordine |

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-menu` |
| Parti | `sf-menu-element`, `sf-menu-element--holds-current`, `sf-menu-element--level-1`, `sf-menu-element--level-2`, `sf-menu-element--level-3`, `sf-menu-element--level-4`, `sf-menu-element-external`, `sf-menu-element-icon`, `sf-menu-element-status`, `sf-menu-element-text`, `sf-menu-element-wrap`, `sf-menu-group-heading`, `sf-menu-group-label`, `sf-menu-item`, `sf-menu-item--group`, `sf-menu-item--has-submenu`, `sf-menu-region`, `sf-menu-region-column`, `sf-menu-region-columns`, `sf-menu-region-foot`, `sf-menu-region-head`, `sf-menu-region-link`, `sf-menu-region-list`, `sf-menu-region-list--small`, `sf-menu-region-small` |
| Modificatori | `sf-menu--documentation-tree`, `sf-menu--horizontal`, `sf-menu--rail` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-menu`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-menu-background-color` | Sfondo dell’intero elenco. Per impostazione predefinita è trasparente. | `transparent` |
| `--sf-menu-gap` | Distanza tra le righe della lista; per l'albero della documentazione c'è un'altra, più piccola. | `var(--sf-space-1/3)`; dipende da variante |
| `--sf-menu-item-color` | Colore dei testi e dell'icona per la riga in stato di inattività; diverso per le righe disabilitati. | `var(--sf-on-surface)` |
| `--sf-menu-item-background-color` | Righe riempite in modalità statica; quelle in stato di focus e apertura della ramification sono diverse. | `var(--sf-transparent)` |
| `--sf-menu-item-border-color` | Colore della sottile linea del bordo della riga in stato di riposo; diverso in stato di sottolineatura e in stato aperto. | `var(--sf-surface-container)` |
| `--sf-menu-item-radius` | Raggio degli angoli della riga. | `var(--sf-radius--ui)` |
| `--sf-menu-submenu-background-color` | Riempimento del pannello del menu orizzontale; i contatori all'interno sono delimitati nello stesso colore. | `var(--sf-surface-popup)`; dipende da orientation |
| `--sf-menu-submenu-border-color` | Colore del bordo della parte del menu orizzontale. | `var(--sf-outline-variant)`; dipende da orientation |
| `--sf-menu-submenu-radius` | Arrotondamento dei bordi del pannello del menu orizzontale. | `var(--sf-radius--surface)`; dipende da orientation |
| `--sf-menu-sticky-top` | A che distanza dal bordo superiore della finestra si ferma il menu fisso (`sticky`): altezza della barra fisso sopra di esso. | `0` |

```css
.sf-menu {
  --sf-menu-item-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-menu`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-menu--border-width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-px)` | `border-width`, `--sf-menu--line-border`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu)))`: `var(--sf-menu-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-menu--inset` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-menu-horizontal-submenu--padding, calc(var(--sf-space-1/4) - var(--sf-px)))` | `padding-top`, `padding-bottom`, `padding-block`, `padding-inline`, `padding-inline-end`, `inset-inline-start`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--inset-block` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-menu-horizontal-submenu--padding, var(--sf-space-1/4))` | `padding-top`, `padding-bottom`, `padding-block`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--line-border` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu)`: `var(--sf-menu--border-width, var(--sf-px))` | `inset-inline-start` |
| `--sf-menu--radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-menu-horizontal-submenu--radius, var(--sf-menu-submenu-radius, var(--sf-radius--surface)))` | `border-radius`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--row-padding` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))):not(.sf-menu--horizontal)`: `var(--sf-space-1/2)` | `--sf-menu-element--padding-inline-start`, `--sf-menu-element--padding-inline-end`, `padding-inline` |
| `--sf-menu--split-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu-element > button.sf-icon-button`: `min(var(--sf-menu--split-grow) / 2, var(--sf-menu-element--padding-right, var(--sf-menu-element--padding-inline-end, var(--sf-space-1))))` | `margin-inline-start`, `margin-inline-end`, `padding-inline-end`, `margin-inline` |
| `--sf-menu--split-grow` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu-element > button.sf-icon-button`: `calc(var(--sf-menu--split-plate) - var(--sf-menu-element--line-height, var(--sf-text-height-1)))` | `--sf-menu--split-end`, `margin-inline-start` |
| `--sf-menu--split-plate` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu-element > button.sf-icon-button`: `var(--sf-ui-1--control-height)` | `--sf-menu--split-grow`, `min-width`, `min-inline-size`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-menu--split-toggle` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu.sf-menu:not(.sf-menu--horizontal):not(.sf-menu--horizontal .sf-menu) > .sf-menu-item > .sf-menu-element > a.sf-menu-element-wrap + button.sf-icon-button`: `calc(var(--sf-menu-element--line-height, var(--sf-text-height-1)) + var(--sf-menu-element--padding-top, var(--sf-menu-element--padding-block, calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-menu-element--border-width)))) + var(--sf-menu-element--padding-bottom, var(--sf-menu-element--padding-block, calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-menu-element--border-width)))) + 2 * var(--sf-menu--wrap-padding-block, calc(var(--sf-px) * 0)) + 2 * var(--sf-menu-element--border-width, var(--sf-px)))` | `margin-left`, `margin-right`, `min-width`, `min-inline-size`, `margin-inline` |
| `--sf-menu--step-1` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu-item:has(> .sf-menu-element--level-1)`: `var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--step-2` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu-item:has(> .sf-menu-element--level-2)`: `var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--step-3` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu-item:has(> .sf-menu-element--level-3)`: `var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--wrap-padding-block` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc((var(--sf-ui-1--control-height) - var(--sf-menu-element--line-height, var(--sf-text-height-1))) / 2)` | `padding-top`, `padding-bottom`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu--wrap-padding-inline` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `var(--sf-space-1/2)` | `padding-inline`, `padding-inline-start` |
| `--sf-menu-element--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu-element`: `var(--sf-menu-item-background-color, var(--sf-transparent))` | `background-color`, `--sf-surface-place-fill` |
| `--sf-menu-element--border-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu-element`: `var(--sf-menu-item-border-color, var(--sf-surface-container))` | `border-color` |
| `--sf-menu-element--border-width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu-element`: `var(--sf-px)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `padding-inline-end`, `padding-inline-start`, `border-top-width`, `border-block-start-width`, `border-bottom-width`, `border-block-end-width`, `border-inline-start-width`, `border-inline-end-width`, `margin-top`, `margin-block-start`, `margin-bottom`, `margin-block-end`, `height`, `block-size`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu-element`: `var(--sf-menu-item-color, var(--sf-on-surface))` | `--sf-icon--color`, `color` |
| `--sf-menu-element--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-small`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-menu-element--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-head`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-menu-element--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu-element`: `var(--sf-space-1/3)` | `gap`, `margin-inline-start` |
| `--sf-menu-element--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-small`: `var(--sf-text-height-1/2)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `height`, `block-size`, `--sf-menu--split-grow`, `margin-top`, `margin-bottom`, `margin-block`, `--sf-menu-element--padding-right`, `--sf-menu--wrap-padding-block`, `margin-left`, `margin-right`, `--sf-menu--split-toggle`, `margin-inline` |
| `--sf-menu-element--padding-block` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-link`: `calc((var(--sf-ui-1/2--control-height) - var(--sf-text-height-1)) / 2)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `margin-top`, `margin-block-start`, `margin-bottom`, `margin-block-end`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc(var(--sf-px) * 0)` | `padding-bottom`, `padding-block-end`, `margin-bottom`, `margin-block-end`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu.sf-menu--horizontal .sf-menu .sf-menu-element`: `var(--sf-space-1/2)` | `padding-inline-end`, `--sf-menu--split-end`, `padding-inline` |
| `--sf-menu-element--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu-element--level-1`: `var(--sf-menu--row-padding, var(--sf-space-1))` | `padding-inline-start`, `margin-inline-start` |
| `--sf-menu-element--padding-right` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc((var(--sf-ui-1--control-height) - var(--sf-menu-element--line-height, var(--sf-text-height-1))) / 2)` | `padding-inline-end`, `--sf-menu--split-end` |
| `--sf-menu-element--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc(var(--sf-px) * 0)` | `padding-top`, `padding-block-start`, `margin-top`, `margin-block-start`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu-element`: `var(--sf-menu-item-radius, var(--sf-radius--ui))` | `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius` |
| `--sf-menu-group-heading--border-width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu-group-heading`: `var(--sf-px)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-menu-item--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu .sf-menu-item`: `transparent` | `background-color` |
| `--sf-menu-item--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu .sf-menu-item`: `var(--sf-space-1/3)` | `gap` |
| `--sf-menu-path--block-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu) > .sf-menu-item:last-child > .sf-menu-element`: `max(calc(var(--sf-px) * 0), calc(var(--sf-menu--radius, calc(var(--sf-px) * 0)) - var(--sf-menu--inset-block, var(--sf-menu--inset, calc(var(--sf-px) * 0))) - var(--sf-menu--border-width, var(--sf-px))))` | `bottom`, `inset-block` |
| `--sf-menu-path--block-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu) > .sf-menu-item:first-child > .sf-menu-element`: `max(calc(var(--sf-px) * 0), calc(var(--sf-menu--radius-block-start, var(--sf-menu--radius, calc(var(--sf-px) * 0))) - var(--sf-menu--inset-block, var(--sf-menu--inset, calc(var(--sf-px) * 0))) - var(--sf-menu--border-width, var(--sf-px))))` | `top`, `inset-block` |

## Vedi anche

- [Menu di contesto ](/it/components/navigation/context-menu/) 
- [Panecrumbs ](/it/components/navigation/breadcrumbs/) 
- [Menu — componente smart](/it/smart/navigation/menu/)]
- [Menu amministratore — componente smart](/it/sets/admin/admin-menu/)]
