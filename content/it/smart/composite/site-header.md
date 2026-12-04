---
title: "Intestazione del sito"
description: "Riunisce marchio, sezioni, link e strumenti in una barra e sposta la navigazione in un pannello laterale quando lo spazio è ridotto."
---

# Intestazione del sito

:badge[sf-header-site]{variant=outline scheme=on-surface size=1/2} :badge[1.17.1]{variant=outline scheme=on-surface size=1/2}

L’intestazione del sito riunisce marchio, sezioni, link e strumenti su una riga larga quanto il contenitore. Quando lo spazio si riduce, il pulsante Menu apre le sezioni e i link in un pannello laterale. La stessa intestazione serve il catalogo degli effetti, i siti di documentazione e il portale SIMAI.

L’intestazione fornisce la struttura. Il sito inserisce nei suoi slot il marchio, la navigazione, la ricerca e i controlli della lingua, del tema e del colore, usando i componenti SIMAI Framework.

## Esempio

:::example {id="smart-components/site-header/overview" label="Intestazione del sito" preview=sandbox}
:::

## Markup

Inserisci il marchio in `brand`, la navigazione nello slot senza nome, i link in `actions` e gli strumenti in `tools`. L’intestazione riposiziona gli elementi originali: la navigazione nella pagina è unica e conserva stato e gestori di eventi.

```html
<sf-header-site>
  <a slot="brand" href="/"><span>SIMAI</span></a>
  <nav aria-label="Sezioni">
    <a href="/framework/">Framework</a>
    <a href="/docara/">Docara</a>
  </nav>
  <a slot="actions" href="https://github.com/simai">GitHub</a>
  <sf-segmented slot="tools" appearance="track" theme-switch size="1/2" aria-label="Tema"></sf-segmented>
</sf-header-site>
```

| Slot | Barra estesa | Barra compatta |
|:---|:---|:---|
| `brand` | All’inizio. | Rimane nella barra. |
| Senza nome (`nav`) | Dopo il marchio, nello spazio disponibile; con `navigation-align="center"` al centro. | Nel pannello, in colonna. |
| `actions` | Alla fine, prima degli strumenti. | Nel pannello, sotto le sezioni. |
| `tools` | Alla fine. | Ricerca, profilo e altri strumenti rimangono nella barra; lingua (`sf-language`) e tema (`theme-switch`) passano in «Impostazioni» sotto le sezioni del pannello. |
| `sheet` | Nascosto. | Alla fine del pannello. |

- Usa il `<nav aria-label>` del sito o un [menu](/it/smart/navigation/menu/) con `orientation="horizontal" collapse="none"`. Nel pannello laterale l’intestazione cambia l’orientamento del menu in verticale.
- Inserisci in `tools` gli strumenti da tenere a portata di mano: ricerca, profilo, lingua, tema (`<sf-segmented theme-switch>`) e colore. Nella barra compatta restano pulsante Menu, marchio, ricerca e profilo. Lingua e tema passano nel gruppo «Impostazioni» sotto le sezioni, ciascuno sulla propria riga con etichetta e controllo. Gli elementi sono gli stessi anche dopo un cambio di larghezza. Inserisci i link secondari in `actions`: nella barra compatta passano nel pannello.
- Usa `sheet` per contenuti riservati al pannello, per esempio l’albero della documentazione. Puoi caricarli quando ricevi `sf-header-site-opened`.

## Varianti

### Larghezza di passaggio alla barra compatta

`collapse` stabilisce la larghezza del contenitore sotto la quale si usa la barra compatta: `sm` (32rem), `md` (44rem), `lg` (60rem, predefinito) o `xl` (72rem). Con `always` il pannello è disponibile a qualsiasi larghezza; con `none` la barra resta estesa. La soglia dipende dalla larghezza dell’intestazione. Funziona anche in una colonna, una scheda o un esempio stretto dentro una finestra larga: il menu si contrae senza sovrapporsi agli strumenti. Una query CSS sul contenitore applica la soglia fin dal primo rendering, anche senza JavaScript.

Con `auto` l’intestazione misura lo spazio della riga. Prima riduce a icona gli strumenti compatibili (`sf-button` con `shrink="icon"`), poi il menu sposta le sezioni una alla volta in «Altro». Solo quando lo spazio non basta per una sezione e «Altro» compaiono il pulsante Menu e il pannello. Prima del caricamento del codice, il CSS tratta `auto` come `md`.

:::example {id="smart-components/site-header/collapse" label="Larghezza di passaggio" preview=sandbox}
:::

### Posizione del pulsante Menu

`menu-placement` • predefinito: `inline-start` • [attributi](#attributi)

Il pulsante Menu e il pannello laterale stanno sullo stesso lato. Con `inline-start` il pulsante precede il marchio e il pannello si apre dal bordo iniziale. Con `inline-end` il pulsante segue gli strumenti e il pannello si apre dal bordo finale. Entrambi seguono la direzione della pagina, anche da destra a sinistra.

:::example {id="smart-components/site-header/menu-placement" label="Pulsante Menu all’inizio o alla fine" preview=sandbox}
:::

### Pulsante Menu personalizzato

`data-header-site`, `aria-controls` • [metodi](#metodi)

Puoi aprire il pannello da un pulsante del sito, per esempio «Catalogo» in una barra sotto l’intestazione. Imposta `data-header-site="toggle"` e in `aria-controls` l’id dell’intestazione: il pulsante alterna apertura e chiusura e il componente aggiorna `aria-expanded`. Usa `data-header-site="open"` per la sola apertura o `"close"` per la sola chiusura.

Quando il pulsante esterno è visibile fuori dal pannello, l’intestazione nasconde il proprio pulsante Menu.

:::example {id="smart-components/site-header/own-toggle" label="Aprire il pannello da un pulsante della pagina" preview=sandbox}
:::

### Dimensione e posizione fissa

`size` indica la misura dei controlli: `1` (predefinito) o `1/2`. L’altezza della barra comprende l’altezza del controllo, `--sf-space-1` sopra e sotto e un bordo di 1 px. Assegna lo stesso `size` ai pulsanti negli slot. Con `sticky` la barra rimane in cima alla finestra durante lo scorrimento.

:::example {id="smart-components/site-header/compact" label="Dimensione e posizione fissa" preview=sandbox}
:::

### Navigazione centrata

Con `navigation-align="start"` le sezioni seguono il marchio. Con `center` stanno al centro della barra tra marchio e strumenti, come in Docara. Finché c’è spazio rimangono al centro geometrico; se un lato è più largo, si adattano allo spazio rimanente senza sovrapporsi. Con `actions` occupato, si centrano tra marchio e link. Il CSS le posiziona già al primo rendering. Per l’aspetto della navigazione Docara usa un [menu nell’intestazione](/it/smart/navigation/menu/#navigazione-nell-intestazione) con `appearance="navigation"`.

:::example {id="smart-components/site-header/center" label="Sezioni al centro della barra" preview=sandbox}
:::

## Comportamento

### Pannello ed eventi

Il pannello si apre dal lato del pulsante sopra uno sfondo oscurato. Condivide la gestione dei livelli SIMAI Framework con il [pannello laterale](/it/smart/overlays/drawer/) e la [finestra modale](/it/smart/overlays/modal/). Escape e Tab agiscono solo sul livello in primo piano. Durante l’apertura la pagina sottostante rimane ferma.

I metodi `open()`, `close({reason})` e `toggle()` controllano lo stesso pannello del pulsante Menu. Per impedire l’apertura annulla `sf-header-site-open`. L’evento `sf-header-site-close` indica il motivo: `close`, `escape`, `outside`, `cancelled` o `api`.

Nell’esempio la pagina genera l’albero della documentazione nello slot `sheet` alla prima apertura.

:::example {id="smart-components/site-header/sheet" label="Contenuto caricato all’apertura" preview=sandbox log="sf-header-site-open sf-header-site-opened sf-header-site-close" log_open=true}
:::

Il pannello si chiude quando attivi lo sfondo oscurato, il pulsante di chiusura o un link al suo interno, oppure quando l’intestazione torna alla modalità estesa.

### Margini e posizione nella pagina

I margini laterali provengono da `.container`. Il sito imposta `--sf-container-gutter` una volta per tutta la pagina. Le variabili pubbliche dell’intestazione sono `--sf-site-header-background-color`, `--sf-site-header-color`, `--sf-site-header-border-color`, `--sf-site-header-block-size`, `--sf-site-header-gap`, `--sf-site-header-tools-gap` (distanza tra strumenti, usata anche tra campione di colore e pulsante di ripristino), `--sf-site-header-brand-size`, `--sf-site-header-sheet-inline-size` e `--sf-site-header-z-index`.

## Utilizzo

### Ricerca, lingua, tema e menu utente

Inserisci tutti gli strumenti del sito in `tools`. Nella barra compatta ricerca e profilo restano visibili mentre lingua e tema passano al gruppo «Impostazioni». Nell’esempio si susseguono [ricerca](/it/smart/composite/search/), menu della lingua, pulsante del [tema](/it/components/tools/theme/) e [avatar con menu utente](/it/smart/content/avatar/#menu-utente). Hanno tutti la misura `1/2`, come la barra. Riduci la larghezza dell’esempio per aprire il pannello.

:::example {id="smart-components/site-header/tools" label="Intestazione con strumenti" preview=sandbox}
:::

## Accessibilità

- Il componente genera `<header>`. È il punto di riferimento banner quando si trova fuori da main, article, aside, nav e section.
- Il punto di riferimento di navigazione è il `<nav>` della pagina con il proprio `aria-label`. L’intestazione usa quello fornito.
- Il pulsante Menu espone `aria-haspopup="dialog"`, `aria-controls` e `aria-expanded`. Il pannello aperto è un dialogo identificato dal titolo (`label`).
- Tab percorre marchio, sezioni, link e strumenti. Nel pannello aperto rimane al suo interno. Invio o la barra spaziatrice sul pulsante Menu aprono il pannello e spostano il focus sul link della pagina corrente, altrimenti sul primo link. Escape chiude il pannello e riporta il focus sul pulsante.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `collapse` | stringa | `lg` | `none`, `sm`, `md`, `lg`, `xl`, `auto`, `always` | Soglia sul contenitore per spostare navigazione e link nel pannello: sm 32rem, md 44rem, lg 60rem o xl 72rem. always mantiene il pannello a ogni larghezza, none mantiene la barra estesa. Il CSS applica subito le soglie. Con auto il componente misura la riga, riduce gli strumenti compatibili a icona, sposta le sezioni in «Altro» con sf-menu overflow="more" e infine mostra il pannello se non c’è spazio per una sezione e «Altro». Prima del codice viene applicata la soglia md; data-fitted indica che la misura è stata completata. |
| `fit` | booleano | falso | — | Con soglie sm, md, lg o xl, usa l’adattamento automatico a partire dalla soglia: prima riduce gli strumenti (sf-button shrink="icon", sf-language shrink="code"), poi sposta le sezioni in «Altro» e infine mostra il pannello. Sotto la soglia la barra rimane sempre compatta grazie al CSS. Al di sopra, data-fitted indica che lo spazio è stato misurato prima del rendering. Ignorato per auto, always e none (C371, C372). |
| `menu-placement` | stringa | `inline-start` | `inline-start`, `inline-end` | Lato logico del pulsante e del pannello: inline-start li colloca all’inizio, inline-end alla fine dopo gli strumenti. Entrambi seguono la direzione della pagina. |
| `sticky` | booleano | falso | — | Mantiene la barra in cima alla finestra. In cima alla pagina è piatta, mentre durante lo scorrimento riceve un’ombra raised e lo stato data-scrolled. |
| `size` | stringa | `1` | `1/2`, `1` | Misura della barra e dei pulsanti Menu e Chiudi. Il sito imposta la stessa misura sui controlli inseriti negli slot. |
| `navigation-align` | stringa | `start` | `start`, `center` | Allineamento nella barra estesa. Con start il menu segue il marchio. Con center è centrato tra marchio e azioni, nell’intera barra se c’è spazio o nella parte libera; non copre gli altri elementi. In modalità compatta la navigazione rimane nel pannello. |
| `label` | stringa | — | — | Titolo e nome accessibile del pannello. Il valore italiano predefinito è «Menu». |
| `menu-label` | stringa | — | — | Nome accessibile del pulsante Menu. Il valore italiano predefinito è «Apri menu». |
| `close-label` | stringa | — | — | Nome accessibile del pulsante di chiusura. Il valore italiano predefinito è «Chiudi menu». |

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
| `open()` | oggetto | Apre il pannello. La richiesta viene rifiutata se la barra è estesa o se la pagina annulla sf-header-site-open. |
| `close(args: object)` | oggetto | Chiude il pannello. La richiesta viene rifiutata se è già chiuso o se la pagina annulla sf-header-site-close. |
| `toggle()` | oggetto | Apre un pannello chiuso o chiude un pannello aperto. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-header-site-open` | oggetto vuoto | Prima dell’apertura. La pagina può annullare la richiesta. |
| `sf-header-site-opened` | oggetto vuoto | Dopo l’apertura. Puoi riempire lo slot sheet in questo momento. |
| `sf-header-site-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Prima della chiusura. Il motivo distingue pulsante, Escape, sfondo e chiamata da codice; il link nel pannello e il ritorno alla barra estesa sono segnalati come api. |
| `sf-header-site-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Dopo la chiusura, con il relativo motivo. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-header-site>`, contratto `smart.header-site`, versione `1.17.1` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Il server riserva un blocco con `data-sf-skeleton="block"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Intestazione del sito. Tab percorre marchio, sezioni, link e strumenti; Invio o la barra spaziatrice aprono il pannello dal pulsante Menu. Escape lo chiude e riporta il focus al pulsante. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/header-site` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-header-site` |

## Vedi anche

- [Menu](/it/smart/navigation/menu/) — sezioni del sito in riga o colonna.
- [Pannello laterale](/it/smart/overlays/drawer/) — usa la stessa gestione dei livelli.
- [Intestazione della pagina](/it/smart/composite/page-header/) — riga sopra il contenuto della pagina di lavoro.
- Ricetta: [Intestazione del sito](/it/recipes/navigate/site-header/).
