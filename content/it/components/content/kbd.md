---
title: "Tasti"
description: "Rappresenta un tasto o una combinazione di tasti nelle istruzioni e nei suggerimenti."
profile: reference
---

# Tasti

:badge[sf-kbd]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

Il componente mostra il tasto o la combinazione da premere con l’aspetto dell’etichetta sulla tastiera, ad esempio «premi `Ctrl` + `S`». Usalo nelle istruzioni, nei suggerimenti e nei riferimenti alle scorciatoie.

## Esempio

:::example {id="components/kbd/overview" label="Tasto nel testo"}
:::

## Markup

L’esempio mostra il markup minimo: l'elemento semantico `<kbd>` con il nome del tasto. Il componente formatta `<kbd>` senza classe; la classe `sf-kbd` dà lo stesso aspetto a un altro elemento.

- Ogni combinazione viene inserita in un singolo `<kbd>`.
- Scrivi la combinazione dipendente dalla piattaforma in `data-sf-shortcut`, ad esempio `mod+k`. Il componente mostra ⌘ su Mac e Ctrl sulle altre piattaforme. Per un singolo tasto usa il nome riportato sulla tastiera, come `Esc` o `Enter`.
- Il loader trova automaticamente `<kbd>` sulla pagina e collega lo stile e lo script del componente; non è necessario collegarli manualmente.

## Varianti

### Combinazione di tasti

`sf-kbd--group` • [riferimento](#classi)

Puoi scrivere una combinazione in tre modi. Il più semplice consiste nel separare gli elementi `<kbd>` con «+». Se usi `<kbd>` per racchiudere i singoli tasti, come previsto dalla semantica HTML, l’elemento esterno perde il bordo e dispone i tasti in fila a breve distanza. `sf-kbd--group` produce lo stesso risultato su un elemento senza `<kbd>` annidati.

:::example {id="components/kbd/group" label="Tre modi per rappresentare una combinazione"}
:::

### Combinazione nel testo

`data-sf-shortcut`

In un’istruzione come «Premi … per cercare», usa la stessa sintassi di `shortcut` nei pulsanti e nei campi. Inseriscila in `data-sf-shortcut` su un `<kbd>` vuoto. Il componente genera i tasti: `mod` diventa ⌘ su Mac o Ctrl sulle altre piattaforme. Nel testo i tasti compaiono affiancati, senza «+». Un testo accessibile nella lingua della pagina indica i nomi dei tasti («Comando K», «Invio»). I simboli visivi sono nascosti al lettore di schermo, quindi non occorre aggiungere `aria-label`. Lo script viene caricato solo sulle pagine con `<kbd>`. L’elemento `<kbd>` resta invisibile finché i tasti non sono pronti.

:::example {id="components/kbd/shortcut" label="Combinazioni nel testo"}
:::

### Tasto quadrato

`sf-kbd--square` • [riferimento](#classi)

Un tasto con un solo carattere (lettera, numero o simbolo come `⌘`) è quadrato. Per i nomi di più caratteri, come `Esc` e `Enter`, la larghezza segue il testo. Per un simbolo senza testo usa `aria-label` per esprimere il nome del tasto a parole.

:::example {id="components/kbd/square" label="Tasti con un segno e con una parola"}
:::

### Dimensione in base al contesto

La dimensione del tasto segue il contesto: nel testo usa un livello in meno del testo circostante, in un pulsante o in un campo un livello in meno del controllo. Non occorre una classe di dimensione.

| Posto | Striscia / lettere |
| :--- | :--- |
| testo 16/24 | 20 / 14 |
| testo 14/20 | 16 / 12 |
| Pulsante e campo 1/3 e 1/2 | 16 / 12 |
| Pulsante e campo 1 | 20 / 14 |
| Pulsante e campo 2 | 24 / 16 |
| Pulsante e campo 3 | 28 / 20 |

Su telefono e in densità compatta funziona la stessa regola per le loro gradazioni. Il tasto nella riga di testo non sposta la riga e si trova al centro della riga.

:::example {id="components/kbd/sizes" label="Tasti nel testo in tre dimensioni"}
:::

### Nei pulsanti e nei menu

`sf-kbd-join` • [riferimento](#classi)

L'aspetto del pulsante dipende dal contesto:

| Posto | Aspetto | Come è fatto |
| :--- | :--- | :--- |
| testo della pagina | `key` | tasto con cornice sottile e bordo inferiore |
| Pulsante e campo | `cap` | etichetta morbida senza bordi del colore del testo del pulsante — leggibile anche su un pulsante riempito |
| menu, elenco di scelta, suggerimento | `plain` | Segni senza marcatori di dimensioni uguali a quelle dell’etichetta della riga, in colore opaco |

Per scegliere esplicitamente l’aspetto usa `appearance="key"`, `"cap"` o `"plain"` sul tasto o sul gruppo. La scelta esplicita prevale su quella dettata dal contesto.

Nel pulsante la scorciatoia segue l’etichetta in `sf-button-shortcut` con `aria-hidden="true"`. Il pulsante comunica la combinazione tramite `aria-keyshortcuts`. Nei pulsanti i tasti hanno un contorno, mentre nei menu, negli elenchi di scelta e nei suggerimenti si vedono solo i simboli. `sf-kbd-join` rappresenta il «+» tra i tasti: compare nei menu e resta nascosto nei pulsanti.

:::example {id="components/kbd/places" label="Combinazione nel pulsante e nel menu"}
:::

## Accessibilità

- `<kbd>` indica alle tecnologie assistive un input da tastiera. Applicare `sf-kbd` a un altro elemento ne cambia solo l’aspetto.
- Un lettore di schermo può pronunciare in modo ambiguo un tasto indicato dal solo simbolo (`⌘`, `⇧`). Nell’istruzione scrivi il nome a parole, ad esempio con `aria-label="Command"` sull’elemento del tasto.
- L'istruzione deve funzionare sulla piattaforma per cui è stata scritta.
- In modalità a contrasto elevato, il bordo del tasto assume il colore del testo di sistema.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-kbd` |
| Parti | `sf-kbd-join`, `sf-kbd-spoken` |
| Modificatori | `sf-kbd--group`, `sf-kbd--square` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`kbd`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-kbd-size` | Altezza e larghezza minima del tasto, pari all’interlinea del livello immediatamente inferiore a quello del pulsante, del campo o del testo circostante. | `var(--sf-text-height-1\/2)` |
| `--sf-kbd-padding-inline` | Spaziatura ai lati del testo del tasto. | `var(--sf-space-1\/4)` |
| `--sf-kbd-gap` | Distanza tra i tasti di una combinazione. | `var(--sf-space-1\/4)` |
| `--sf-kbd-font-size` | Corpo del testo sul tasto. Usa il livello immediatamente inferiore a quello del pulsante, del campo o del testo circostante. | `var(--sf-text-size-1\/2)` |
| `--sf-kbd-font-family` | Famiglia di caratteri del tasto. | `var(--sf-text--family)` |
| `--sf-kbd-radius` | Arrotondamento del componente e del tasto. | `var(--sf-radius--ui)` |
| `--sf-kbd-background-color` | Sfondo del tasto in un pulsante o in un campo, ottenuto miscelando il colore del testo circostante con la trasparenza. | `color-mix(in srgb, currentColor 8%, transparent)` |
| `--sf-kbd-color` | Il colore del testo del tasto o del campo: il contrasto tra il testo e il fondo del tasto deve essere almeno 4,5:1 in ogni versione `sf-button`. | `currentColor` |
| `--sf-kbd-border-color` | Colore del contorno e del bordo inferiore del tasto nel testo. | `var(--sf-outline-variant)` |
| `--sf-kbd-plain-color` | Colore dei simboli senza riquadro nei menu e negli elenchi di scelta. | `var(--sf-on-surface-variant)` |

```css
kbd {
  --sf-kbd-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-kbd`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-kbd--inline-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `:where(kbd.sf-kbd--square, .sf-kbd.sf-kbd--square)`: `var(--sf-kbd--size)` | `width`, `inline-size` |
| `--sf-kbd--padding-inline` | nessun valore di base; viene impostata dai modificatori, ad esempio `:where(kbd:not(.sf-kbd--group):not(:has(> kbd)), .sf-kbd:not(.sf-kbd--group))`: `var(--sf-kbd-padding-inline, var(--sf-space-1/4))` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-kbd--size` | nessun valore di base; viene impostata dai modificatori, ad esempio `:where(kbd:not(.sf-kbd--group):not(:has(> kbd)), .sf-kbd:not(.sf-kbd--group))`: `var(--sf-kbd-size, var(--sf-kbd--step-size, var(--sf-text-height-1/2)))` | `margin`, `min-width`, `min-inline-size`, `height`, `block-size`, `--sf-kbd--inline-size` |
| `--sf-kbd--step-font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `:where(button, [role=button], [role=combobox], [role=searchbox])`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-kbd--step-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `:where(button, [role=button], [role=combobox], [role=searchbox])`: `var(--sf-text-height-1/2)` | `--sf-kbd--size`, `line-height` |

## Vedi anche

- [Strumenti ](/it/components/overlays-media/tooltip/) 
