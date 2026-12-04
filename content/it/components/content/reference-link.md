---
title: "Link di riferimento"
description: "Accompagna il link con un percorso, una fonte o una breve spiegazione della destinazione."
profile: reference
---

# Link di riferimento

:badge[sf-reference-link]{variant=outline scheme=on-surface size=1/2} :badge[1.4.3]{variant=outline scheme=on-surface size=1/2}

Il link di riferimento accompagna la destinazione con una breve precisazione, ad esempio il percorso, la fonte o l’identificatore del record. L’intera scheda è cliccabile. Per un collegamento nel testo senza altre informazioni usa un normale [link](/it/components/navigation/link/).

## Esempio

:::example {id="components/reference-link/overview" label="Collegamento con percorso"}
:::

## Markup

L’esempio mostra il markup minimo. Le parti sono nidificate come segue: `sf-reference-link` → `sf-reference-link__main` con icona `sf-reference-link__icon` e collegamento `sf-reference-link__link`, seguito dal percorso o dal numero del record `sf-reference-link__meta`. I nomi precedenti delle parti `sf-reference-link-left` e `sf-reference-link-text` vengono anche letti.

- Usa `<a href>` per il link. L’area cliccabile si estende a tutta la scheda.
- Icona e spiegazione opzionali. Icona decorativa: `aria-hidden="true"`.
- Il componente non ha JavaScript proprio.

## Varianti

### Dimensione

`sf-reference-link--size-1/2` • [riferimento](#classi)

Senza classe di dimensione, è un componente per una colonna: il percorso o il numero di riga appare sotto il nome, in una riga di livello 1/2 in colore opaco e inizia esattamente dove c'è il nome; il nome lungo occupa due righe e viene interrotto da tre punti. `sf-reference-link--size-1/2`, `--size-1` e `--size-2` inseriscono un collegamento e una spiegazione in una sola riga e allineano i margini e il testo con i campi dello stesso livello.

:::example {id="components/reference-link/sizes" label="Dimensioni del link di riferimento"}
:::

### Dimensione in base alla riga di testo

`sf-reference-link--line-1/2` • [riferimento](#classi)

`sf-reference-link--line-1/2`, `--line-1` e `--line-2` eliminano i margini interni e posizionano il collegamento in una riga con l'altezza del testo dello stesso livello — per il collegamento all'interno del testo o in elenco.

:::example {id="components/reference-link/line" label="Dimensione in base alla riga di testo"}
:::

### Senza bordo

`sf-reference-link--plain` • [riferimento](#classi)

`sf-reference-link--plain` rimuove il bordo, lo sfondo e i margini e riduce la dimensione del testo del collegamento. Usalo dove il collegamento è già contenuto in una sua cornice — nel campo o nella cella di una tabella: la seconda cornice sarebbe interpretata come un controllo separato. Non mettere un'icona con una freccia in quel luogo.

:::example {id="components/reference-link/plain" label="Link con e senza bordo"}
:::

### Nel testo

`sf-reference-link--inline` • [riferimento](#classi)

`sf-reference-link--inline` sul nodo principale `<span>` inserisce un collegamento nel testo: segue il testo, si sposta insieme a lui e assume la dimensione, senza bordi e margini. Posiziona l'icona e la prima parola del nome insieme in `sf-reference-link__start`, senza spazio tra di loro — in questo modo, in una riga stretta, l'icona non rimane sola alla fine della riga. Il nome `sf-reference-link__label` nel testo è sempre sottolineato, il numero `sf-reference-link__number` è opacizzato e non viene riprodotto. Nella scheda e nella riga, il sottolineio appare solo quando il cursore è posizionato e con il tasto tastiera. Il colore di collegamento visitato viene applicato solo all'interno di `data-sf-visited="on"`.

:::example {id="components/reference-link/inline" label="Link di riferimento nel testo"}
:::

## Stati

Al passaggio del puntatore e alla pressione cambiano il colore dello sfondo e quello del bordo.

### Destinazione eliminata o accesso negato

`sf-reference-link--gone` • [riferimento](#classi)

Se il record è stato eliminato o l’utente non ha accesso, rimuovi il link. Applica `sf-reference-link--gone` all’elemento radice, usa l’icona `link_off` e indica il motivo dopo il nome in `sf-reference-link__reason` («eliminato», «accesso negato»). Il testo e l’icona usano un colore attenuato.

:::example {id="components/reference-link/gone" label="Record eliminato e record con accesso negato"}
:::

### Stato disabilitato

`disabled` o `aria-disabled="true"` attenuano l’aspetto della scheda. Sostituisci `<a>` con un elemento non interattivo senza `href`: la sola classe CSS lascia il link attivo.

:::example {id="components/reference-link/state-disabled" label="Stato disabilitato"}
:::

### Focus

Quando si passa con i tasti Tab, il cerchio di focus copre l'intera scheda, e non solo il testo del collegamento. Nell'esempio il focus è indicato attraverso la classe `focus-visible` sul collegamento, che il CSS legge insieme a `:focus-visible`.

:::example {id="components/reference-link/state-focus" label="Link di riferimento con il focus"}
:::

## Accessibilità

- Il testo del collegamento descrive a dove si va; il percorso nel commento non sostituisce il nome accessibile.
- Se il link apre una nuova scheda, aggiungi `rel="noopener"`. Dopo il testo, inserisci l’icona `<i class="sf-reference-link__tab sf-icon" aria-hidden="true">arrow_outward</i>` e un avviso per il lettore di schermo in `sf-reference-link__tab-words`, ad esempio «(si apre in una nuova scheda)». Il componente smart aggiunge questi elementi automaticamente.
- Link non disponibile — non è un link: senza `href` non riceve il focus.
- In modalità a contrasto elevato, il cerchio di focus assume il colore del sistema per la selezione.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-reference-link` |
| Parti | `sf-reference-link-left`, `sf-reference-link-text`, `sf-reference-link__copy`, `sf-reference-link__icon`, `sf-reference-link__label`, `sf-reference-link__link`, `sf-reference-link__main`, `sf-reference-link__meta`, `sf-reference-link__number`, `sf-reference-link__reason`, `sf-reference-link__start`, `sf-reference-link__tab`, `sf-reference-link__tab-words` |
| Modificatori | `sf-reference-link--copy`, `sf-reference-link--gone`, `sf-reference-link--inline`, `sf-reference-link--line-1`, `sf-reference-link--line-1/2`, `sf-reference-link--line-2`, `sf-reference-link--plain` |
| Dimensioni | `sf-reference-link--size-1`, `sf-reference-link--size-1/2`, `sf-reference-link--size-2` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-reference-link`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-reference-link-background-color` | Sfondo della scheda a riposo. Gli stati al passaggio del puntatore, alla pressione e disabilitato hanno sfondi propri. | `transparent` |
| `--sf-reference-link-border-color` | Colore del bordo a riposo. Cambia al passaggio del puntatore e nello stato disabilitato. | `var(--sf-outline-variant)` |
| `--sf-reference-link-radius` | Raggio degli angoli della scheda. | `var(--sf-radius--ui)` |
| `--sf-reference-link-link-color` | Colore del collegamento. | `var(--sf-link)` |
| `--sf-reference-link-padding-inline` | Spaziatura interna prima e dopo il contenuto. La variante `plain` la azzera. | `var(--sf-space-1)`; dipende da dimensione, line, variante |
| `--sf-reference-link-padding-block` | Spaziatura interna sopra e sotto il contenuto. La variante `plain` la azzera. | `var(--sf-space-1)`; dipende da dimensione, line, variante |
| `--sf-reference-link-gap` | Distanza tra il collegamento e il testo che segue. | `var(--sf-space-1)`; dipende da dimensione, line |

```css
.sf-reference-link {
  --sf-reference-link-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-reference-link`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-reference-link--accent` | `var(--sf-primary)` | `color` |
| `--sf-reference-link--background-color` | `var(--sf-reference-link-background-color, transparent)` | `background-color` |
| `--sf-reference-link--border-color` | `var(--sf-reference-link-border-color, var(--sf-outline-variant))` | `border-color` |
| `--sf-reference-link--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-reference-link.sf-reference-link--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-reference-link--gap` | `var(--sf-space-1)` | `gap`, `padding-inline-end` |
| `--sf-reference-link--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-reference-link.sf-reference-link--size-1/2`: `var(--sf-text-height-1/2)` | `line-height`, `height`, `block-size`, `width`, `inline-size`, `font-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `padding-inline-start` |
| `--sf-reference-link--link` | `var(--sf-link)` | `color` |
| `--sf-reference-link--main-gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-reference-link.sf-reference-link--line-1/2`: `var(--sf-space-1/4)` | `gap`, `padding-inline-start` |
| `--sf-reference-link--padding-block` | `calc((var(--sf-ui-3--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-px))` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-reference-link--padding-inline` | `var(--sf-space-1)` | `padding-inline`, `padding-inline-end`, `inset-inline-end` |

## Vedi anche

- [Link](/it/components/navigation/link/)
- [Link di riferimento componente smart](/it/smart/content/reference-link/) 
