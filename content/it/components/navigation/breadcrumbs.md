---
title: "Percorso di navigazione"
description: "Mostra la posizione della pagina nella gerarchia del sito e consente di risalire alle sezioni superiori."
profile: reference
---

# Percorso di navigazione

:badge[sf-breadcrumbs]{variant=outline scheme=on-surface size=1/2} :badge[1.3.7]{variant=outline scheme=on-surface size=1/2}

Il percorso di navigazione mostra come arrivare dalla home alla pagina corrente e consente di risalire a qualsiasi livello superiore. Integra il [menu](/it/components/navigation/menu/) e descrive la struttura del sito, indipendentemente dalle pagine visitate in precedenza.

## Esempio

:::example {id="components/breadcrumbs/overview" label="Percorso fino alla pagina corrente"}
:::

## Markup

L’esempio precedente mostra il markup minimo. La [variante con elenco](#elenco) usa la stessa struttura logica. Le parti sono:

1. La radice `<nav class="sf-breadcrumbs flex items-cross-center">` con `aria-label`. Il CSS del blocco non imposta `display`: il layout dipende dall’utilità `flex`, mentre il blocco gestisce spaziatura e ritorno a capo.
2. Le voci `sf-breadcrumbs-item` devono essere figlie dirette della radice: lo script comprime soltanto queste voci. I livelli superiori sono link `<a>` con modificatore `sf-breadcrumbs-item--link`; la pagina corrente è un `<span>` con `aria-current="page"`.
3. Ogni voce contiene `sf-breadcrumbs-item-container` con etichetta e icona. Le utilità `flex items-cross-center` le allineano su una riga.
4. Tra due voci compare il separatore `sf-breadcrumbs-item--separator` con icona `chevron_right` e attributo `aria-hidden="true"`.

## Varianti

### Elenco

Il markup consigliato è un elenco `nav.sf-breadcrumbs > ol > li`, con un `li` per voce. Il separatore va nel `li` prima della voce ed è assente dal primo elemento. Il lettore di schermo annuncia così, ad esempio, «elenco, tre voci». Stili e script supportano anche la struttura piatta dell’esempio precedente. Inserisci il testo in uno `<span>` dentro `sf-breadcrumbs-item-container`; se manca lo span, lo script lo crea. L’elenco non richiede utilità di layout.

:::example {id="components/breadcrumbs/list" label="Percorso in un elenco"}
:::

### Percorso sopra il titolo

Sopra il titolo della pagina, il percorso contiene solo i livelli superiori: il titolo identifica già la pagina corrente.

:::example {id="components/breadcrumbs/above-heading" label="Sezioni superiori sopra il titolo"}
:::

### Aspetto delle voci

`sf-breadcrumbs-item--link` • [riferimento](#classi)

Il link (`sf-breadcrumbs-item--link`) usa il colore attenuato del testo; al passaggio del puntatore assume il colore del testo principale. Una voce senza modificatore conserva il colore attenuato e rappresenta un livello privo di una propria pagina. La pagina corrente con `aria-current="page"` usa il colore principale e un peso medio. Il separatore `sf-breadcrumbs-item--separator` compare tra le voci, mai all’inizio di una riga, e si specchia nelle lingue scritte da destra a sinistra.

:::example {id="components/breadcrumbs/items" label="Aspetto delle voci"}
:::

### Icona

Inserisci l’icona in `sf-breadcrumbs-item-container` prima dell’etichetta. La sua altezza corrisponde all’interlinea della voce. La home è spesso rappresentata solo dall’icona `home`: in questo caso il link richiede `aria-label`.

:::example {id="components/breadcrumbs/icon" label="Icona"}
:::

### Percorsi lunghi

Il percorso occupa una riga e si comprime solo quando manca spazio, indipendentemente dalla larghezza dello schermo. La parte centrale passa sotto il pulsante «…», seguita dalla prima voce. La sezione immediatamente superiore e la pagina corrente restano visibili; i puntini nascondono almeno due voci. Se un nome viene comunque ridotto a meno di tre lettere, anche la sezione superiore passa sotto «…». Quando lo spazio basta, il percorso resta intero anche sul telefono.

`data-max-items="4"` imposta un numero massimo di voci; per impostazione predefinita non c’è un limite. `data-expand-label` definisce il nome accessibile del pulsante «…», altrimenti viene usata l’etichetta predefinita che invita a mostrare i livelli nascosti. Il pulsante apre un menu con le voci nascoste: alla prima compressione il framework carica il [menu contestuale](/it/components/navigation/context-menu/). Solo in una pagina senza loader e senza questo menu il percorso si espande sul posto e il focus passa alla prima voce appena rivelata.

:::example {id="components/breadcrumbs/long-path" label="Livelli intermedi compressi"}
:::

### Etichette lunghe

La pagina corrente occupa lo spazio residuo e il suo nome va a capo tra una parola e l’altra. Le voci superiori si restringono e vengono troncate con i puntini; un suggerimento mostra il nome completo. Sotto 60rem il percorso rimane su una riga. Se continua a mancare spazio dopo la compressione, viene troncato per primo il più lungo dei due nomi.

:::example {id="components/breadcrumbs/long-labels" label="Nomi lunghi"}
:::

## Stati

Al passaggio del puntatore e alla pressione, link e icona assumono il colore principale del testo `--sf-on-surface`. Il componente gestisce entrambi gli stati.

### Focus

Quando il link riceve il focus tramite Tab, compare l’indicatore previsto da `:focus-visible`. Nell’esempio viene applicata la classe `focus-visible`, che il CSS tratta come la pseudoclasse corrispondente.

:::example {id="components/breadcrumbs/state-focus" label="Link con focus"}
:::

## Accessibilità

- Usa una radice `<nav>` con `aria-label` localizzato, ad esempio «Percorso di navigazione», affinché il lettore di schermo elenchi l’area tra i punti di riferimento.
- I livelli superiori sono link nativi. La pagina corrente è testo con `aria-current="page"`.
- Un link composto dalla sol’icona richiede `aria-label`. Assegna `aria-hidden="true"` alle icone decorative e ai separatori.
- Il pulsante con i puntini è un `<button>` nativo con `aria-expanded="false"`. Il suo nome deriva da `data-expand-label`: impostalo nella lingua della pagina.
- Il tasto Tab segue l’ordine del percorso. Il componente disegna l’indicatore di focus.

## JavaScript

Lo script si carica automaticamente e gestisce ogni `.sf-breadcrumbs` sulla pagina, anche quando viene aggiunto in seguito. Comprime i percorsi lunghi e li ricalcola quando vengono aggiunte o rimosse voci o cambiano `data-max-items` e `data-expand-label`. Dopo una modifica un percorso espanso torna a essere compresso.

Il pulsante con i puntini genera sulla radice l’evento `sf-breadcrumb-click`, che risale il DOM ed è annullabile. In `detail` trovi `root`, `index` (`'ellipsis'`), `items` (le voci del percorso, esclusi i separatori), `originalEvent` e `item`, che contiene le voci nascoste con i campi `label`, `ellipsis: true` e `hiddenItems`. Con `preventDefault()` il percorso resta compresso: puoi, per esempio, mostrare i livelli nascosti in un menu personalizzato.

:::example {id="components/breadcrumbs/hidden-items" label="Livelli nascosti" preview=sandbox log="sf-breadcrumb-click" log_open=true}
:::

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-breadcrumbs` |
| Parti | `sf-breadcrumbs-item`, `sf-breadcrumbs-item--link`, `sf-breadcrumbs-item--separator`, `sf-breadcrumbs-item-container` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-breadcrumbs`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-breadcrumbs-gap` | Distanza tra i pezzi e i separatori. | `var(--sf-space-1/3)` |
| `--sf-breadcrumbs-color` | Piccolo che non è un collegamento e non è la pagina corrente. | `var(--sf-on-surface-variant)` |
| `--sf-breadcrumbs-link-color` | Pezzetto con collegamento alla propria pagina in modalità statica (grigia). | `var(--sf-on-surface-variant)` |
| `--sf-breadcrumbs-link-hover-color` | Linketto visibile con il puntatore o su clic. | `var(--sf-on-surface)` |
| `--sf-breadcrumbs-current-color` | Pezzetto della pagina corrente. | `var(--sf-on-surface)` |
| `--sf-breadcrumbs-separator-color` | Segnalatore tra due pezzi. | `var(--sf-on-surface-variant)` |

```css
.sf-breadcrumbs {
  --sf-breadcrumbs-gap: var(--sf-space-1/3);
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-breadcrumbs`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-breadcrumbs--target` | `var(--sf-ui-1/3--control-height)` | `min-height`, `min-block-size`, `min-width`, `min-inline-size`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-breadcrumbs--text-height` | `var(--sf-text-height-1)` | `--sf-breadcrumbs-item-container--line-height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-breadcrumbs--text-size` | `var(--sf-text-size-1)` | `--sf-breadcrumbs-item-container--font-size` |
| `--sf-breadcrumbs-item--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-breadcrumbs-item`: `transparent` | `background-color` |
| `--sf-breadcrumbs-item--box-shadow` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-breadcrumbs-item`: `none` | `box-shadow` |
| `--sf-breadcrumbs-item-container--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `transparent` | `background-color` |
| `--sf-breadcrumbs-item-container--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-breadcrumbs-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-breadcrumbs-item-container--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-text--family)` | `font-family` |
| `--sf-breadcrumbs-item-container--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-breadcrumbs--text-size, var(--sf-text-size-1/2))` | `font-size` |
| `--sf-breadcrumbs-item-container--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-breadcrumbs-item-container--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-space-1/4)` | `gap` |
| `--sf-breadcrumbs-item-container--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-breadcrumbs--text-height, var(--sf-text-height-1/2))` | `line-height` |

## Vedi anche

- [Menu](/it/components/navigation/menu/)]
- [Link](/it/components/navigation/link/)]
- [Componente intelligente per le briciole](/it/smart/navigation/breadcrumbs/) 
