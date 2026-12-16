---
title: "Suggerimento"
description: "Mostra una breve spiegazione quando il puntatore passa su un elemento o quando l’elemento riceve il focus."
profile: reference
---

# Suggerimento

:badge[sf-tooltip]{variant=outline scheme=on-surface size=1/2} :badge[1.8.3]{variant=outline scheme=on-surface size=1/2}

Il suggerimento mostra una breve spiegazione al passaggio del puntatore o quando il controllo riceve il focus da tastiera. Lascia visibili nella pagina le informazioni indispensabili per completare l’azione: su uno schermo tattile il suggerimento si apre solo con una pressione prolungata.

## Esempio

Passa il puntatore sul pulsante o raggiungilo con Tab. Il suggerimento rimane visibile finché il puntatore vi si trova sopra. Premi Esc per chiuderlo mantenendo il focus sul pulsante.

:::example {id="components/tooltip/overview" label="Suggerimento di un pulsante"}
:::

## Markup

L’esempio mostra il markup minimo. Il contenitore `sf-tooltip-anchor` racchiude il controllo di attivazione e la superficie `sf-tooltip`. Al suo interno, `sf-tooltip-content` contiene `sf-tooltip-wrap` con `sf-tooltip-text` e `sf-tooltip-supporting-text`, seguiti dalla freccia `sf-tooltip-tail`.

- Il controllo di attivazione deve poter ricevere il focus, come un pulsante, un collegamento o un campo nativo. Se usi il tag di uno smart component come `<sf-button-icon>`, la descrizione viene associata al tag stesso e il pulsante interno ne rimane privo. Usa quindi il pulsante con la classe `sf-icon-button`. Il suo attributo `data-tooltip` contiene l’identificatore `id` della superficie. Se `data-tooltip` è vuoto, viene usata la superficie nello stesso contenitore.
- Imposta sulla superficie l’aspetto, le dimensioni e la posizione della freccia. L’attributo `hidden` la nasconde fino alla prima apertura.
- Inserisci il testo principale in `sf-tooltip-text` e la spiegazione in `sf-tooltip-supporting-text`. Per una scorciatoia, aggiungi dopo il testo in `sf-tooltip-text` un `<kbd class="sf-kbd--group sf-tooltip-shortcut">` con un `<kbd>` per ogni tasto. La freccia `sf-tooltip-tail` è nascosta ai lettori di schermo.
- Un pulsante con icona non richiede un suggerimento che ne ripeta il nome. Lo smart component [`<sf-button-icon>`](/it/smart/actions/icon-buttons/) lo mostra già.
- Senza il contenitore e il controllo di attivazione, la superficie rimane visibile e non viene posizionata. Questa variante è adatta ai componenti che gestiscono autonomamente la visibilità, come il [cursore di intervallo](/it/components/forms/range-slider/).

## Varianti

### Aspetto

`sf-tooltip--dark`, `sf-tooltip--light` • [riferimento](#classi)

`sf-tooltip--dark` offre una superficie scura ad alto contrasto, distinguibile su qualsiasi sfondo. `sf-tooltip--light` offre una superficie chiara in rilievo, senza bordo. Entrambe usano una sola ombra per la superficie e la freccia. Una `.sf-tooltip` senza una classe di aspetto usa lo stile scuro.

:::example {id="components/tooltip/appearances" label="Aspetto del suggerimento"}
:::

Il suggerimento ha una sola dimensione. Il testo è di 12 px con interlinea di 16 px e spaziatura interna di 4 × 8 px. Queste misure rimangono uguali per pulsanti, campi e icone di qualsiasi dimensione. Le precedentle classi `sf-tooltip--size-*` possono restare nel markup perché non modificano l’aspetto.

### Posizione della freccia

`sf-tooltip--arrow-inline-end`, `sf-tooltip--arrow-inline-start`, `sf-tooltip--arrow-none` • [riferimento](#classi)

Per impostazione predefinita il suggerimento non ha freccia e appare 4 px sotto il controllo. Se manca spazio lungo il bordo inferiore della finestra, passa sopra. Aggiungi la classe della freccia solo quando serve. La punta resta a 4 px dal controllo. Una freccia in basso (`sf-tooltip--arrow-bottom-*`) posiziona il suggerimento sopra il controllo, una in alto (`sf-tooltip--arrow-top-*`) lo posiziona sotto. `sf-tooltip--arrow-inline-end` lo posiziona prima del controllo e `sf-tooltip--arrow-inline-start` dopo. I suffissi `center`, `inline-start` e `inline-end` allineano il suggerimento al centro, all’inizio o alla fine del controllo in base alla direzione di scrittura. `sf-tooltip--arrow-none` rimuove la freccia. Se manca spazio sul lato previsto, il suggerimento passa al lato opposto e la freccia si inverte. Le classi `left`, `right`, `top-left`, `top-right`, `bottom-left` e `bottom-right` indicano posizioni fisiche e non si invertono nelle scritture da destra a sinistra.

:::example {id="components/tooltip/arrows" label="Posizioni della freccia"}
:::

### Testo lungo

Un suggerimento breve occupa la larghezza del testo. Un testo più lungo raggiunge al massimo la larghezza `--sf-tooltip--max-inline-size`. Il suggerimento mostra al massimo due righe: se contiene solo il testo principale o la spiegazione, li tronca dopo la seconda riga. Se contiene entrambi, riserva una riga a ciascuno. Per i testi che superano il limite viene emesso un avviso in console una sola volta per pagina. Sposta una spiegazione estesa nel controllo «?» ([`sf-help-mark`](/it/smart/feedback/help-mark/)) accanto all’elemento.

:::example {id="components/tooltip/wrapping" label="Suggerimento con testo lungo"}
:::

## Accessibilità

- Lo script imposta `role="tooltip"` sulla superficie e aggiunge il suo `id` a `aria-describedby` del controllo mantenendo le descrizioni già presenti. Il suggerimento completa il nome del controllo. Se il controllo è un pulsante con icona, usa `aria-label` per assegnargli un nome. Se il testo del suggerimento ripete il nome, lo script evita di aggiungerlo a `aria-describedby`; il lettore di schermo annuncia così il nome una sola volta.
- Il suggerimento si apre dopo mezzo secondo al passaggio del puntatore e subito quando il controllo riceve il focus da tastiera. I suggerimenti adiacenti al primo si aprono senza ritardo. Rimane aperto finché il puntatore vi si trova sopra. Esc lo chiude e mantiene il focus sul controllo.
- Su uno schermo tattile, tieni premuto per mezzo secondo. Il suggerimento resta visibile finché tieni il dito sullo schermo e per un altro secondo e mezzo dopo il rilascio. La pressione prolungata mostra il suggerimento. Un tocco breve attiva il pulsante.
- Per contenuti interattivi come collegamenti, pulsanti o campi usa una finestra di dialogo o un pannello a comparsa.
- Ometti `aria-expanded` e `aria-haspopup` sul controllo di attivazione. Un suggerimento non funziona come una finestra a comparsa controllata dal pulsante.

## JavaScript

Lo script individua i controlli `[data-tooltip]` al caricamento e nel markup aggiunto successivamente, senza ulteriori chiamate. Il modulo di posizionamento del Framework mantiene il suggerimento accanto al controllo durante lo scorrimento e il ridimensionamento della finestra. Il componente non emette eventi.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-tooltip` |
| Parti | `sf-tooltip-anchor`, `sf-tooltip-content`, `sf-tooltip-shortcut`, `sf-tooltip-supporting-text`, `sf-tooltip-tail`, `sf-tooltip-text`, `sf-tooltip-wrap` |
| Modificatori | `sf-tooltip--arrow-bottom-center`, `sf-tooltip--arrow-bottom-inline-end`, `sf-tooltip--arrow-bottom-inline-start`, `sf-tooltip--arrow-bottom-left`, `sf-tooltip--arrow-bottom-right`, `sf-tooltip--arrow-inline-end`, `sf-tooltip--arrow-inline-start`, `sf-tooltip--arrow-left`, `sf-tooltip--arrow-none`, `sf-tooltip--arrow-right`, `sf-tooltip--arrow-top-center`, `sf-tooltip--arrow-top-inline-end`, `sf-tooltip--arrow-top-inline-start`, `sf-tooltip--arrow-top-left`, `sf-tooltip--arrow-top-right`, `sf-tooltip--dark`, `sf-tooltip--light` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-tooltip`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-tooltip-background-color` | Colore di sfondo del suggerimento e della freccia. | `var(--sf-surface-inverse)`; dipende da variante |
| `--sf-tooltip-color` | Colore del testo principale e della spiegazione. | `var(--sf-on-surface-inverse)`; dipende da variante |
| `--sf-tooltip-border-color` | Colore del bordo per entrambe le varianti. La variante scura mostra il bordo solo quando ne imposti lo spessore. | `var(--sf-outline-variant)`; dipende da variante |
| `--sf-tooltip-border-width` | Spessore del bordo sui quattro lati. La variante chiara usa una linea sottile. Per la variante scura devi impostare esplicitamente lo spessore. | `0`; dipende da variante |
| `--sf-tooltip-radius` | Raggio degli angoli. | `var(--sf-radius--ui)` |
| `--sf-tooltip-padding-inline` | Spazio prima e dopo il testo lungo l’asse in linea. | `var(--sf-a8)`; dipende da dimensione |
| `--sf-tooltip-padding-block` | Spazio sopra e sotto il testo. | `var(--sf-a4)`; dipende da dimensione |
| `--sf-tooltip-gap` | Spazio tra il testo principale e la spiegazione. | `var(--sf-space-1/4)` |

```css
.sf-tooltip {
  --sf-tooltip-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-tooltip`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-tooltip--tail-gap` | `calc(var(--sf-tooltip-tail-half) * 1.4142 + var(--sf-space-1/4))` | `bottom`, `inset-block-end`, `top`, `inset-block-start`, `inset-inline-end`, `inset-inline-start` |
| `--sf-tooltip-content--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tooltip--dark .sf-tooltip-content`: `var(--sf-tooltip-background-color, var(--sf-surface-inverse))` | `background-color` |
| `--sf-tooltip-content--border-end-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-tooltip-content--border-end-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-tooltip-content--border-start-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-tooltip-content--border-start-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-tooltip-supporting-text--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tooltip.sf-tooltip--dark .sf-tooltip-supporting-text`: `var(--sf-tooltip-color, var(--sf-on-surface-inverse))` | `color` |
| `--sf-tooltip-supporting-text--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-tooltip-supporting-text--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-tooltip-supporting-text--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tooltip-supporting-text--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-tooltip-tail--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tooltip.sf-tooltip--dark .sf-tooltip-tail`: `var(--sf-tooltip-background-color, var(--sf-surface-inverse))` | `background-color` |
| `--sf-tooltip-tail-corner-offset` | `var(--sf-b6)` | `inset-inline-start`, `inset-inline-end` |
| `--sf-tooltip-tail-half` | `calc(var(--sf-tooltip-tail-size) / 2)` | `--sf-tooltip--tail-gap`, `inset-inline-start`, `top`, `inset-block-start`, `bottom`, `inset-block-end`, `inset-inline-end` |
| `--sf-tooltip-tail-size` | `var(--sf-b2)` | `--sf-tooltip-tail-half`, `width`, `height` |
| `--sf-tooltip-text--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tooltip--dark .sf-tooltip-text`: `var(--sf-tooltip-color, var(--sf-on-surface-inverse))` | `color` |
| `--sf-tooltip-text--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tooltip .sf-tooltip-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-tooltip-text--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tooltip .sf-tooltip-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tooltip-wrap--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tooltip .sf-tooltip-wrap`: `transparent` | `background-color` |
| `--sf-tooltip-wrap--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tooltip .sf-tooltip-wrap`: `var(--sf-tooltip-gap, var(--sf-space-1/4))` | `gap` |

## Vedi anche

- [Suggerimento smart](/it/smart/feedback/tooltip/)
