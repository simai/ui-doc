---
title: "Schede"
description: "Permette di passare da una sezione correlata all’altra senza lasciare la pagina."
profile: reference
---

# Schede

:badge[sf-tabs]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

Le schede mostrano una alla volta più sezioni correlate dello stesso oggetto, nello stesso spazio della pagina. Usa etichette brevi. Per un processo con fasi da seguire in ordine usa l’[indicatore dei passaggi](/it/components/navigation/step/).

## Esempio

:::example {id="components/tabs/overview" label="Schede sottolineate"}
:::

## Markup

L’esempio mostra il markup minimo. Le parti sono nidificate così: `sf-tabs` → `sf-tabs-top-container` → elenco `sf-tabs-top` con punti, e accanto — `sf-tabs-main-container` con panelli `sf-tabs-main-tab`.

- La radice `sf-tabs` usa le utilità `flex flex-col`. I suoi modificatori definiscono aspetto e dimensioni.
- `sf-tabs-top-container`, con l’utilità `flex`, disegna la linea sotto la fila delle schede.
- `sf-tabs-top`, con l’utilità `flex` e `aria-label`, contiene direttamente le voci.
- Ogni voce è un pulsante `sf-button` (o `sf-icon-button`) con aspetto, schema di colori e dimensioni del pulsante, in genere `sf-button--default sf-button--primary sf-button--size-1`. Inserisci l’etichetta in `sf-button-text-container`. L’aspetto delle schede imposta i colori dei pulsanti e la voce dispone icona e testo. Non servono le utilità `flex items-cross-center` sul pulsante.
- I pannelli `sf-tabs-main-tab` in `sf-tabs-main-container` corrispondono alle voci nello stesso ordine. Deve esserci un pannello per ogni voce.
- La fila delle schede non va a capo e non scorre. Le voci che non entrano passano nel pulsante «Altre (n)» in fondo alla fila. La selezione rimane sempre visibile e l’ordine delle voci rimane invariato.

## Varianti

### Aspetto

`sf-tabs--underline`, `sf-tabs--pills` • [riferimento](#classi)

Negli schede ci sono due tipi. Linea — il tipo predefinito, senza modificatore (`sf-tabs--underline` lo indica esplicitamente): punti testuali allineati, sotto il selezionato appare la linea per l’etichetta. Questo è il tipo principale per i blocchi di pagina e per la scheda. Pannello, `sf-tabs--pills`, — punti a 4 px di distanza; il selezionato è riempito con un colore base morbido (`--sf-primary-container`), gli altri hanno testo senza riempimento e senza bordo, che viene evidenziato solo quando il cursore è sopra. Il pannello è adatto ai filtri e al cambio di periodo.

L’etichetta selezionata è in grassetto. La larghezza della voce resta invariata, così la selezione non sposta le voci adiacenti.

:::example {id="components/tabs/appearance" label="Sottolineatura e pulsanti arrotondati"}
:::

### Dimensione

`sf-tabs--size-1-2`, `sf-tabs--size-1`, `sf-tabs--size-2` • [riferimento](#classi)

Le schede seguono la scala dei pulsanti. Il modificatore sulla radice imposta la dimensione del testo, la spaziatura interna e la distanza dall’icona. Assegna lo stesso livello ai pulsanti delle voci (`sf-button--size-1/2`, `sf-button--size-1`, `sf-button--size-2`). Una voce di dimensione 1 è alta 40 px, come il pulsante corrispondente.

:::example {id="components/tabs/sizes" label="Tre dimensioni"}
:::

### Orientamento

`sf-tabs--vertical` • [riferimento](#classi)

Per impostazione predefinita le voci formano una riga sopra i pannelli. `sf-tabs--vertical` le dispone in una colonna accanto al pannello, adatta a impostazioni con molte sezioni. Usa le utilità `flex flex-row` sulla radice e `flex flex-col` sull’elenco: la navigazione da tastiera avverrà con Freccia su e Freccia giù.

:::example {id="components/tabs/orientation" label="Orientamento"}
:::

### Solo icone

Una voce può essere un pulsante icona `sf-icon-button`, ad esempio in una barra degli strumenti compatta. Assegna `aria-label` a ogni pulsante e nascondi l’icona decorativa con `aria-hidden="true"`.

:::example {id="components/tabs/icons" label="Schede con sole icone"}
:::

## Stati

### Selezionato

La voce selezionata e il suo pannello ricevono la classe `selected`; gli altri pannelli ricevono `hidden`. Imposta la scheda iniziale con l’attributo `data-active-index` sulla radice (indice da zero) o con la classe `selected` sulla voce. In assenza di entrambi si apre la prima scheda. Lo script mantiene `data-active-index` sincronizzato con la scheda aperta; modificare l’attributo cambia scheda.

:::example {id="components/tabs/state-selected" label="Seconda scheda aperta"}
:::

### Stato disabilitato

L’attributo `disabled` sul pulsante (oppure la classe `disabled` o `aria-disabled="true"`) impedisce di selezionare la voce sia con un clic sia con le frecce.

:::example {id="components/tabs/disabled" label="Scheda disattivata"}
:::

### Focus

L'elemento con il focus riceve un anello di pulsante tramite `:focus-visible`. Nell'esempio il focus è indicato dalla classe `focus-visible`, che il CSS legge insieme al pseudo-classe.

:::example {id="components/tabs/state-focus" label="Scheda con focus"}
:::

## Utilizzo

### Nomi precedenti

I nomi precedenti rimangono validi fino al 01/01/2027 e sono indicati in `SF.deprecations`.

| Prima | Ora |
| :--- | :--- |
| `sf-tabs` senza modificatore — pulsanti riempiti | Nessuna vista: senza modificatore di scheda disegna una linea |
| `sf-tabs--full` | Riga; i punti dividono la riga in parti uguali, ognuno non più grande della propria etichetta |
| `sf-tab` da `nav > ul > li` e parti `sf-tab-inactive` / `sf-tab-active` | `sf-tabs` con pulsanti in `sf-tabs-top` |
| `data-active` sulla radice `sf-tab` | `data-active-index` sulla radice o sulla classe `selected` sul punto |
| `SF.Tab` | `SF.Tabs.init()` e `SF.Tabs.activate()` |
| evento `sf:tab-change` | le schede basate sulle classi non emettono un evento: osserva `data-active-index` oppure usa `<sf-tabs>` con l’evento `sf-tabs-change` |

Il vecchio indirizzo della pagina dedicata alla singola scheda rimanda qui.

## Accessibilità

Lo script assegna automaticamente ruoli e relazioni:

- `sf-tabs-top` riceve `role="tablist"` e `aria-orientation` (`vertical` con `sf-tabs--vertical`); se l’elenco non ha `aria-label`, lo eredita dalla radice;
- le voci ricevono `role="tab"`, `aria-selected`, `aria-controls` e il nome ricavato dall’etichetta. I pannelli ricevono `role="tabpanel"`, `aria-labelledby` e `tabindex="0"`;
- nell’ordine di Tab rimane solo la voce selezionata.

Freccia sinistra e Freccia destra, oppure Freccia su e Freccia giù nelle schede verticali, selezionano la voce disponibile adiacente e la aprono subito. Nell’orientamento orizzontale le direzioni si invertono per le lingue scritte da destra a sinistra. Home ed End attivano la prima e l’ultima voce. Invio e Spazio premono il pulsante. Assegna a ogni gruppo di schede un nome distinto con `aria-label`.

## JavaScript

Lo script si carica automaticamente e gestisce ogni `.sf-tabs`, compresi quelli aggiunti in seguito. Osserva le voci e i pannelli: si possono aggiungere nuove coppie senza reinizializzare il componente. Ignora le radici generate dal componente smart `<sf-tabs>`. Lo script non emette eventi di cambio scheda; è il componente smart a emettere `sf-tabs-change`.

:::example {id="components/tabs/dynamic" label="Aggiunta di una scheda"}
:::

`SF.Tabs.activate(root, index)` apre una scheda per indice; `SF.Tabs.init(target)` inizializza le radici dentro `target` e ricalcola il markup modificato. Il componente registra la classe `Tabs`. `SF.Loader` è disponibile all’evento `sf-loader-init` su `window`, mentre `SF.Loader.ready('Tabs', callback)` invoca `callback` dopo il caricamento dello script.

:::example {id="components/tabs/activate" label="Apertura di una scheda da codice" preview=sandbox}
:::

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-tabs` |
| Parti | `sf-tabs-count`, `sf-tabs-errors`, `sf-tabs-icon-only`, `sf-tabs-main-container`, `sf-tabs-more`, `sf-tabs-more-errors`, `sf-tabs-name`, `sf-tabs-overflowed`, `sf-tabs-said`, `sf-tabs-settings`, `sf-tabs-settings-handle`, `sf-tabs-settings-label`, `sf-tabs-settings-list`, `sf-tabs-settings-pin`, `sf-tabs-settings-row`, `sf-tabs-squeezed`, `sf-tabs-top`, `sf-tabs-top-container`, `sf-tabs-top-container--tools` |
| Modificatori | `sf-tabs--edge-fade`, `sf-tabs--overflow-more`, `sf-tabs--overflow-wrap`, `sf-tabs--pills`, `sf-tabs--sticky`, `sf-tabs--underline`, `sf-tabs--vertical` |
| Dimensioni | `sf-tabs--size-1`, `sf-tabs--size-1-2`, `sf-tabs--size-2` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-tabs`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-tabs-color` | Colore del segno e dell'icona della scheda in modalità "inattività" per i tipi `underline` e `full`; per la scheda selezionata il valore è personalizzato. | `var(--sf-on-surface-variant)`; dipende da variante |
| `--sf-tabs-indicator-color` | Colore della linea sottolineata sulla scheda selezionata nella vista `underline`. | `var(--sf-primary)`; dipende da variante |
| `--sf-tabs-indicator-width` | Spessore della linea sotto le lettere della scheda selezionata in forma di underline; l'altezza della scheda non cambia. | `calc(var(--sf-px) * 2)`; dipende da variante, dimensione |
| `--sf-tabs-border-color` | Colore del separatore tra le schede; nei tipi `pills`, `full` e nelle schede orizzontali non ce ne è. | `var(--sf-outline-variant)`; dipende da variante |
| `--sf-tabs-border-width` | Spessore del separatore tra le schede in orizzontale; la riga `underline` si trova su di esso. | `var(--sf-px)`; dipende da variante |
| `--sf-tabs-gap` | Spazio tra le schede: come linea non presente, le schede sono allineate l'una all'altra, tra i blocchi --sf-space-1, tra le righe delle schede orizzontali --sf-space-1/4. | `var(--sf-space-0)`; dipende da variante, dimensione |
| `--sf-tabs-padding-inline` | Spaziatura laterale della scheda nelle varianti con linea e verticale. L’etichetta non ha spaziatura, quindi la linea ha la larghezza del testo. Nella variante con linea si usa la spaziatura del pulsante di pari dimensione (--sf-ui-N--space-x, dove N è la dimensione). Se la riga non è divisa in parti uguali (fit), la prima scheda non ha spaziatura iniziale e l’ultima non ha spaziatura finale. Nella variante verticale si usa --sf-space-1, come nella colonna del menu. | `var(--sf-ui-1--space-x)`; dipende da variante, dimensione |
| `--sf-tabs-sticky-top` | Distanza dal bordo superiore della finestra alla quale si fissa la barra delle schede. Corrisponde all’altezza della barra fissa che la precede. | `var(--sf-0)` |

```css
.sf-tabs {
  --sf-tabs-color: var(--sf-on-surface-variant);
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-tabs`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-tabs--bar-pad` | nessun valore di base; viene impostata dai modificatori, ad esempio `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs, .sf-tabs:has(> .sf-tabs-top-container.sf-bar)):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `calc(var(--sf-ui-1--space-y-tightness-default) + var(--sf-bar--gap, var(--sf-space-1/3)))` | `--sf-button--padding-top`, `--sf-button--padding-bottom`, `--sf-icon-button--padding-top`, `--sf-icon-button--padding-bottom` |
| `--sf-tabs--fade` | nessun valore di base; viene impostata dai modificatori, ad esempio `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-space-2)` | `--sf-tabs--fade-start`, `--sf-tabs--fade-end`, `mask-image`, `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--fade-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-right`, `--sf-tabs--fade-left` |
| `--sf-tabs--fade-left` | nessun valore di base; viene impostata dai modificatori, ad esempio `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-start)` | `mask-image` |
| `--sf-tabs--fade-right` | nessun valore di base; viene impostata dai modificatori, ad esempio `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-end)` | `mask-image` |
| `--sf-tabs--fade-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--focus-ink` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tabs-top .sf-button`: `var(--sf-on-surface)` | `--sf-focus--color` |
| `--sf-tabs--icon-gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tabs.sf-tabs--size-1-2:is(.sf-tabs--underline, .sf-tabs--vertical, :not(.sf-tabs--pills)) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-ui-1/2--text-space-x)` | `-moz-column-gap`, `column-gap` |
| `--sf-tabs--icon-line` | nessun valore di base; viene impostata dai modificatori, ad esempio `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))).sf-tabs--size-1-2 > .sf-tabs-top-container > .sf-tabs-top .sf-icon-button`: `var(--sf-text-height-1/2)` | `width`, `inline-size` |
| `--sf-tabs--line-drop` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tabs:is(.sf-tabs--underline, :not(.sf-tabs--pills):not(.sf-tabs--vertical)) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-button--padding-bottom)` | `bottom`, `inset-block-end` |
| `--sf-tabs--narrow` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tabs-top-container > .sf-tabs-top`: `1` | — |
| `--sf-tabs--padding-inline` | nessun valore di base; viene impostata dai modificatori, ad esempio `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-tabs-padding-inline, var(--sf-ui-1--space-x))` | `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end`, `flex` |
| `--sf-tabs-top--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tabs.sf-tabs--full > .sf-tabs-top-container > .sf-tabs-top`: `0` | `gap` |
| `--sf-tabs-top--margin` | nessun valore di base; viene impostata dai modificatori, ad esempio `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top`: `0 0 calc(var(--sf-tabs-border-width, var(--sf-tabs--border-width, var(--sf-px))) * -1) 0` | `margin` |
| `--sf-tabs-top-container--border-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tabs--pills > .sf-tabs-top-container`: `transparent` | `border-color` |
| `--sf-tabs-top-container--border-width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tabs--pills > .sf-tabs-top-container`: `0` | `border-width` |
| `--sf-tabs-top-container--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-bottom` |
| `--sf-tabs-top-container--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-end` |
| `--sf-tabs-top-container--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-start` |
| `--sf-tabs-top-container--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-top` |

## Vedi anche

- [Passaggi ](/it/components/navigation/step/) 
- [Tabelle componente smart](/it/smart/navigation/tabs/) 
