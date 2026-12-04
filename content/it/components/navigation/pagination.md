---
title: "Paginazione"
description: "Suddivide un elenco lungo in pagine e permette di raggiungere la pagina successiva o una pagina specifica."
profile: reference
---

# Paginazione

:badge[sf-pagination]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

La paginazione divide i risultati in pagine, indica quella corrente e permette di passare a una pagina adiacente o a un numero preciso. Posizionala subito dopo l’elenco cui si riferisce.

Le classi definiscono la riga dei numeri e il campo per inserire il numero di pagina. Il componente [Paginazione smart](/it/smart/navigation/pagination/) offre le seguenti varianti complete, configurate con `appearance`:

| Aspetto | Come è fatto | Dove |
| :--- | :--- | :--- |
| `field` | `⇤ ‹ [3] di 12 › ⇥` | tavola densa |
| `numbers` | `‹ 1 … 4 [5] 6 … 12 ›` | sito, catalogo, risultati della ricerca |
| `arrows` | `‹ Indietro · Pagina 3 · Avanti ›` | numero di pagine sconosciuto o approssimativo |
| `cursor` | `All'inizio · Successivamente ›` | elenco senza numeri e senza l'ultima pagina |
| `more` | `Mostra di più 20` | Striscia, scelta nell'anteprima |

Lì anche il contatore «41–60 su 240» e la scelta «20 ▾».

## Esempio

:::example {id="components/pagination/overview" label="Pagine sotto l’elenco e intervallo accanto alla paginazione"}
:::

## Markup

L’esempio mostra il markup minimo: `<nav class="sf-pagination">` → elenco `sf-pagination-list` → elementi `sf-pagination-item`.

- La radice è un `<nav>` con `aria-label`. La paginazione contiene solo i controlli per cambiare pagina. L’intervallo «41–60 di 96» e il selettore «20 per pagina ▾» appartengono all’elenco e vanno su una riga accanto alla paginazione, fuori da `<nav>`.
- Usa un elenco `<ol class="sf-pagination-list">` con le utilità `list-none m-0 p-0`. Ogni voce contiene un numero di pagina o una freccia. La distanza tra gli elementi è 8 px, ridotta a 4 px in modalità compatta.
- Il numero di pagina è un `sf-page-number` con le utilità `flex items-cross-center content-main-center`. Ha la dimensione di un controllo del primo livello: quadrato per una cifra, più largo se il numero occupa più spazio.
- Le frecce indietro e avanti sono pulsanti icona `sf-icon-button` con aspetto `sf-icon-button--ghost`, schema `sf-icon-button--on-surface` e classe `sf-pagination-direction`, che specchia la freccia nella scrittura da destra verso sinistra.
- Il componente non ha uno script: numeri, indirizzi e navigazione sono gestiti dall’applicazione o dal componente smart.
- Gli altri elementi della tabella delle classi — selezione del numero di righe (`sf-pagination-count`), indicatore delle righe selezionate e intervallo — vengono composti dalla paginazione smart.

In una colonna stretta, su telefono o in una barra laterale, i pulsanti si restringono al proprio numero e rimangono su un’unica riga.

La linea sotto la riga chiude un elenco collocato direttamente sulla pagina. In una scheda, su una superficie grigia, in un blocco `bg-surface-*`, in un pannello ancorato o in una finestra a comparsa, il contenitore delimita già l’elenco. Qui la linea diventa trasparente per evitare un secondo tratto a un pixel dal bordo. Continua a occupare un pixel, quindi l’altezza della riga non cambia. La variabile pubblica `--sf-pagination-divider-color` controlla questa linea e quella di «Mostra altri». Se applichi un bordo personalizzato alla pagina fuori da una superficie, impostala su `transparent`:

```css
.list-box { border: var(--sf-px) solid var(--sf-outline-variant); --sf-pagination-divider-color: transparent; }
```

## Varianti

### Dimensione

`sf-pagination--size-1/2` • [riferimento](#classi)

Senza modificatore di numero e freccia, i controlli della prima fase (40 px). `sf-pagination--size-1/2` riduce l'intera riga a metà (32 px, icona 20): in questo modo la paginazione si posiziona sotto una tabella densa. Le frecce vengono scritte `sf-icon-button--size-1` — il modificatore di riga ridurrà anche quelle.

:::example {id="components/pagination/sizes" label="Dimensioni 1 e 1/2"}
:::

### Link alle pagine

Quando ogni pagina ha un proprio indirizzo, numeri e frecce sono link `<a href>`. Questo permette di copiare l’indirizzo, aprire la pagina in una nuova scheda e navigare senza JavaScript. Le frecce mantengono l’aspetto dei pulsanti icona ma sono link con `rel="prev"` e `rel="next"`. Alla prima e all’ultima pagina la freccia non disponibile perde l’indirizzo e riceve `aria-disabled="true"`. Usa pulsanti se uno script aggiorna l’elenco senza cambiare indirizzo. Nell’esempio lo script cambia la pagina selezionata senza uscire dalla documentazione.

:::example {id="components/pagination/links" label="Numeri di pagina come link"}
:::

### Ampio intervallo

`sf-page-number--ellipsis` • [riferimento](#classi)

Negli elenchi lunghi mostra la prima e l’ultima pagina, quella corrente e le pagine adiacenti. Indica le omissioni con `sf-page-number--ellipsis`. I puntini sono testo: non ricevono il focus e la voce che li contiene viene nascosta con `aria-hidden="true"`.

:::example {id="components/pagination/long-range" label="Pagine con intervalli omessi"}
:::

### Campo per il numero di pagina

Per gli elenchi lunghi, ad esempio nelle viste tabellari, inserisci il numero di pagina in un campo tra le frecce. L’utente vede la propria posizione e può digitare la destinazione. Il campo è `sf-pagination-page-field` con input `sf-input` e classe `sf-pagination-page-input`. Se il numero delle pagine è noto, mostra dopo il campo il testo secondario `sf-pagination-of`, ad esempio «di 12». I controlli prima, precedente, successiva e ultima pagina sono pulsanti icona con `sf-pagination-direction`. Il codice dell’applicazione gestisce il numero inserito. Il componente smart [`<sf-pagination>`](/it/smart/navigation/pagination/) crea automaticamente questa disposizione: calcola le pagine da `total` e `page-size`, cambia pagina con `Enter` e comunica il passaggio tramite l’evento `sf-page-change`.

:::example {id="components/pagination/page-field" label="Campo per il numero di pagina"}
:::

## Stati

Il numero ha l’aspetto di un pulsante trasparente. A riposo è privo di sfondo; al passaggio del puntatore e alla pressione usa gli sfondi del pulsante. Il componente gestisce automaticamente questi stati.

### Pagina corrente

Il componente `selected` (o `aria-current="page"`) evidenzia la pagina corrente con un'ombreggiatura morbida del colore principale `--sf-primary-container`, senza bordi. Aggiungere `aria-current="page"`.

:::example {id="components/pagination/state-current" label="Pagina standard e pagina corrente"}
:::

### Stato disabilitato

Il componente `disabled` annulla il numero; assegna l'attributo `disabled` al pulsante per evitargli il focus. Disattiva la freccia disabilitato sulla prima o sull'ultima pagina tramite l'attributo `disabled`, come nell'esempio principale.

:::example {id="components/pagination/state-disabled" label="Numero di pagina disattivato"}
:::

### Focus

Il numero con il focus riceve un anello tramite `:focus-visible`. Nell'esempio il focus è mostrato attraverso la classe `focus-visible`, che il componente CSS legge insieme al pseudoclass.

:::example {id="components/pagination/state-focus" label="Numero di pagina con focus"}
:::

## Utilizzo

### Nomi precedenti

`sf-page-number--circle` — nome precedente: il cerchio non esiste più, la classe disegna un quadrato fino al 2027-01-01 e viene indicato in `SF.deprecations`. La classe `sf-page-number--square` può essere mantenuta o rimossa — il quadrato è la forma unica. Il contatore «Trovato: …» all'interno di `<nav>` (`sf-pagination-total`) deve essere sostituito con un intervallo accanto alla riga.

## Accessibilità

- Radice — `<nav>` con `aria-label`, ad esempio «Pagine dei risultati»; numeri — elenco.
- Pagina attuale — `selected` e `aria-current="page"`.
- Ai numeri assegna `aria-label` del tipo «Pagina 4», alle frecce «Pagina precedente» e «Pagina successiva»; alle icone `aria-hidden="true"`.
- La ellissa è nascosta dall'assistente schermico e non compare nell'ordine Tab.
- I numeri e le frecce si attivano con Invio, i pulsanti con spazio; l'anello di focus disegna il componente.

## Classi

**`sf-pagination`**

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-pagination` |
| Parti | `sf-pagination-actions`, `sf-pagination-actions-count`, `sf-pagination-actions-separator`, `sf-pagination-bottom`, `sf-pagination-container`, `sf-pagination-count`, `sf-pagination-gap`, `sf-pagination-item`, `sf-pagination-item-field`, `sf-pagination-left`, `sf-pagination-link`, `sf-pagination-list`, `sf-pagination-main`, `sf-pagination-marked`, `sf-pagination-marked-text`, `sf-pagination-more`, `sf-pagination-of`, `sf-pagination-page`, `sf-pagination-page-field`, `sf-pagination-page-input`, `sf-pagination-pages-label`, `sf-pagination-place`, `sf-pagination-progress`, `sf-pagination-range`, `sf-pagination-shown`, `sf-pagination-slot`, `sf-pagination-top`, `sf-pagination-total` |
| Modificatori | `sf-pagination--footer`, `sf-pagination--more` |
| Dimensioni | `sf-pagination--size-1/2` |

**`sf-page-number`**

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-page-number` |
| Modificatori | `sf-page-number--ellipsis`, `sf-page-number--square` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

La tabella mostra le variabili usate dal componente e i valori assegnati dai modificatori. Queste variabili sono interne e possono cambiare nome o struttura. Per personalizzare il progetto usa i token condivisi. Per modificare più a fondo un componente smart, intervieni sul suo template. Vedi [Variabili del componente](/it/guide/components/what-is/#variabili-del-componente). Il valore predefinito proviene dalla regola di base del blocco (`.sf-pagination`, `.sf-page-number`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-pagination--block-size` | `calc(2 * var(--sf-pagination--padding-block) + var(--sf-pagination--control-height) + var(--sf-px))` | `min-height`, `min-block-size` |
| `--sf-pagination--control-height` | `var(--sf-ui-1--control-height)` | `--sf-pagination--block-size`, `flex`, `min-width`, `min-inline-size`, `--sf-page-number--width`, `height`, `block-size` |
| `--sf-pagination--padding-block` | `var(--sf-space-1)` | `--sf-pagination--block-size`, `--sf-pagination-main--padding-bottom`, `--sf-pagination-main--padding-top` |
| `--sf-pagination--place-x` | `var(--sf-ui-1--text-space-x)` | `min-width`, `min-inline-size`, `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end`, `--sf-page-number--space-x` |
| `--sf-pagination--space-x` | `var(--sf-ui-1--space-x)` | `flex` |
| `--sf-pagination--text-height` | `var(--sf-text-height-1)` | `line-height` |
| `--sf-pagination--text-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-pagination-actions--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination-actions`: `var(--sf-surface-raised)` | `background-color` |
| `--sf-pagination-actions--border-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination-actions`: `var(--sf-outline-variant)` | `border-top-color`, `border-block-start-color` |
| `--sf-pagination-actions--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination-actions`: `var(--sf-gap--groups)` | `gap` |
| `--sf-pagination-actions--padding-block` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination-actions`: `var(--sf-space-1)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-pagination-actions--padding-inline` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination-actions`: `var(--sf-space-2)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-pagination-actions--radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination-actions`: `var(--sf-radius--surface)` | `border-radius` |
| `--sf-pagination-block-size-1` | nessun valore di base; viene impostata dai modificatori, ad esempio `:root`: `calc(2 * var(--sf-space-1) + var(--sf-ui-1--control-height) + var(--sf-px))` | — |
| `--sf-pagination-bottom--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-bottom`: `transparent` | `background-color` |
| `--sf-pagination-bottom--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-bottom`: `var(--sf-space-1/2)` | `gap` |
| `--sf-pagination-bottom--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-bottom`: `var(--sf-space-1)` | `padding-bottom` |
| `--sf-pagination-bottom--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-bottom`: `var(--sf-space-1)` | `padding-top` |
| `--sf-pagination-container--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-container`: `transparent` | `background-color` |
| `--sf-pagination-container--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-container--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-container`: `var(--sf-pagination-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-pagination-container--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-count--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-count`: `transparent` | `background-color` |
| `--sf-pagination-count--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-count--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-count`: `var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-count--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-left--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-left`: `transparent` | `background-color` |
| `--sf-pagination-left--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-left`: `var(--sf-space-1)` | `gap` |
| `--sf-pagination-main--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-main`: `transparent` | `background-color` |
| `--sf-pagination-main--border-bottom-width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-main`: `var(--sf-px)` | `border-bottom-width` |
| `--sf-pagination-main--border-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-main`: `var(--sf-pagination-divider-color, var(--sf-pagination-main--line-on-place, var(--sf-outline-variant)))` | `border-color` |
| `--sf-pagination-main--border-style` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-main`: `solid` | `border-style` |
| `--sf-pagination-main--line-on-place` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-main`: `color-mix(in srgb, transparent, var(--sf-place--ink-variant) 0%)` | `--sf-pagination-main--border-color` |
| `--sf-pagination-main--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-main`: `var(--sf-pagination--padding-block)` | `padding-bottom` |
| `--sf-pagination-main--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-main`: `var(--sf-pagination--padding-block)` | `padding-top` |
| `--sf-pagination-marked--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-marked`: `transparent` | `background-color` |
| `--sf-pagination-marked--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-marked`: `var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-marked-text--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-marked-text:nth-child(1)`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-pagination-marked-text--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-marked-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-pagination-marked-text--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-marked-text--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-marked-text:nth-child(1)`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-pagination-marked-text--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-page-input--digits` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-page-field`: `1` | `width`, `inline-size` |
| `--sf-pagination-top--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-top`: `transparent` | `background-color` |
| `--sf-pagination-top--border-bottom-width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-top`: `var(--sf-px)` | `border-bottom-width` |
| `--sf-pagination-top--border-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-top`: `var(--sf-pagination-divider-color, var(--sf-outline-variant))` | `border-color` |
| `--sf-pagination-top--border-style` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-top`: `solid` | `border-style` |
| `--sf-pagination-top--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-top`: `calc(var(--sf-space-3) - var(--sf-space-1))` | `padding-bottom` |
| `--sf-pagination-total--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-total`: `transparent` | `background-color` |
| `--sf-pagination-total--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-total--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination .sf-pagination-total`: `var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-total--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-page-number--background-color` | `var(--sf-pagination-page-background-color, transparent)` | `background-color` |
| `--sf-page-number--border-end-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-page-number--border-end-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-page-number--border-start-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-page-number--border-start-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-page-number--border-width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-page-number--ellipsis`: `0` | `border-width` |
| `--sf-page-number--color` | `var(--sf-pagination-page-color, var(--sf-on-surface))` | `color` |
| `--sf-page-number--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-page-number--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-page-number--ellipsis`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-page-number--height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-ui-1/2--control-height)` | `height`, `block-size` |
| `--sf-page-number--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-page-number--space-x` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-ui-1/2--space-x)` | `padding-left`, `padding-right`, `padding-inline`, `min-width`, `min-inline-size` |
| `--sf-page-number--width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-ui-1/2--control-height)` | `min-width`, `min-inline-size` |

## Vedi anche

- [Componente intelligente di paginazione](/it/smart/navigation/pagination/) 
- [Pulsanti con icona](/it/components/actions/icon-buttons/)
