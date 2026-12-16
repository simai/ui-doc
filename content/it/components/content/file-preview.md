---
title: "Anteprima del file"
description: "Mostra il nome, la dimensione e le azioni di un file allegato, con un’icona del tipo di file o una miniatura."
profile: reference
---

# Anteprima del file

:badge[sf-file-preview]{variant=outline scheme=on-surface size=1/2} :badge[1.5.0]{variant=outline scheme=on-surface size=1/2}

L’anteprima mostra in un’unica riga un file selezionato o allegato: icona del tipo o miniatura, nome, dimensioni e azioni. Usala per un elenco di allegati o per mostrare un file selezionato prima dell’invio di un modulo. Per l’avanzamento del trasferimento e i tentativi di invio successivi usa il [caricamento di file](/it/components/forms/file-upload/).

## Esempio

:::example {id="components/file-preview/overview" label="Anteprima del file"}
:::

## Markup

L’esempio mostra il markup minimo. Le parti `sf-file-preview` vanno in riga: il supporto `sf-file-preview-holder` con icona `sf-icon`, la parte principale `sf-file-preview-main` con nome `sf-file-preview-name` e dimensione `sf-file-preview-size`, poi le azioni `sf-file-preview-actions`.

- Mostra il nome del file in chiaro. La classe base lo dispone su due righe e aggiunge i puntini di sospensione alla fine. Il componente smart può troncarlo al centro per mantenere sempre visibile l’estensione.
- Nel supporto c'è l'icona del tipo di file: `picture_as_pdf` per PDF, `table_chart` per la tabella, `image` per l'immagine. Accanto al nome c'è il tipo, la dimensione e la data separati da « · ».
- Per un file appena selezionato usa «Rimuovi», prima dell’invio del modulo. Per un file già salvato usa «Elimina» e chiedi conferma.
- Usa [pulsanti con icona](/it/components/actions/icon-buttons/) nativi. Includi il nome del file nel nome accessibile di ogni pulsante.
- Il gruppo di azioni è facoltativo. Quando manca, restano l’icona o la miniatura e il nome del file.
- Il componente non ha JavaScript proprio: l'eliminazione e il download sono gestiti dall'applicazione.
- Il loader individua automaticamente il markup `sf-file-preview` e collega lo stile del componente.

## Varianti

### Aspetto

`sf-file-preview--chip`, `sf-file-preview--tile` • [riferimento](#classi)

Senza modificatori, l’anteprima occupa una riga nell’elenco dei file. Per un allegato a un messaggio, `sf-file-preview--chip` usa un riquadro alto 48 px (44 px su telefono) e largo al massimo 18rem. Il riquadro dell’icona misura 32 px. Il nome occupa una riga, seguito da tipo e dimensione del file. Il pulsante circolare usa la dimensione 1/2. La variante `sf-file-preview--tile` mostra una miniatura in formato 4:3, il nome su una riga e una riga con il tipo e i pulsanti di dimensione 1/2.

:::example {id="components/file-preview/looks" label="Allegato e riquadro"}
:::

### Miniatura

Nel supporto c'è un'icona del tipo file o, per le immagini, una miniatura `<img class="sf-file-preview-thumbnail">`: riempie il supporto con taglio ai bordi.

:::example {id="components/file-preview/thumbnail" label="Icona del tipo di file e miniatura"}
:::

### Superficie

`sf-file-preview--surface` • [riferimento](#classi)

La riga è normalmente trasparente e si integra nell’elenco o nel campo. Per un file isolato nella pagina usa `sf-file-preview--surface`, che aggiunge uno sfondo e una spaziatura interna.

:::example {id="components/file-preview/surface" label="Superficie"}
:::

### Variante compatta

`sf-file-preview--compact` • [riferimento](#classi)

La variante compatta conserva solo il riquadro con il tipo di file `sf-file-preview-extension`. È adatta a una griglia compatta o a un campo di inserimento. Poiché il nome non è visibile, il riquadro riceve `role="img"` e il nome del file in `aria-label`.

:::example {id="components/file-preview/compact" label="Anteprime compatte di tre file"}
:::

## Stati

### Stato disabilitato

`disabled` o `aria-disabled="true"` attenuano l’intera riga. Assegna anche l’attributo nativo `disabled` ai pulsanti di azione per impedirne l’attivazione.

:::example {id="components/file-preview/disabled" label="File non disponibile"}
:::

### Caricamento

Durante il caricamento mostra sotto il nome un [indicatore di avanzamento](/it/components/feedback/progress-bar/) `sf-file-preview-progress` con la percentuale e applica `aria-busy="true"` alla riga. L’unica azione disponibile è annullare il caricamento.

:::example {id="components/file-preview/uploading" label="Il file viene caricato"}
:::

### Errore

`sf-file-preview--error` • [riferimento](#classi)

Se il caricamento fallisce, assegna `sf-file-preview--error` alla riga. Indica il motivo accanto al nome in `sf-file-preview-error` e offri «Riprova» (`sf-file-preview-retry`) ed «Elimina». Accompagna il colore di errore con una spiegazione testuale.

:::example {id="components/file-preview/error" label="Il file non è stato caricato"}
:::

## Accessibilità

- Il nome accessibile di ogni pulsante indica l'azione e il file: «Cancella: Report.pdf».
- Nascondi l'icona del tipo (`aria-hidden="true"`); imposta le miniature accanto al nome visibile con `alt=""`.
- Eseguite la lista dei file multilivello `<ul>` con elementi `<li>`.
- Dopo l'eliminazione del file, posizionate il focus su un altro file o sul pulsante di selezione dei file e notificate il risultato nell'area di stato.
- In modalità a contrasto elevato, il supporto e la superficie ricevono un bordo del colore del testo.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-file-preview` |
| Parti | `sf-file-preview-actions`, `sf-file-preview-badge`, `sf-file-preview-error`, `sf-file-preview-extension`, `sf-file-preview-fit`, `sf-file-preview-full`, `sf-file-preview-holder`, `sf-file-preview-holder--picture`, `sf-file-preview-list`, `sf-file-preview-list-add`, `sf-file-preview-list-hint`, `sf-file-preview-list-input`, `sf-file-preview-list-message`, `sf-file-preview-main`, `sf-file-preview-name`, `sf-file-preview-play`, `sf-file-preview-progress`, `sf-file-preview-question`, `sf-file-preview-retry`, `sf-file-preview-retry-icon`, `sf-file-preview-said`, `sf-file-preview-size`, `sf-file-preview-thumbnail` |
| Modificatori | `sf-file-preview--chip`, `sf-file-preview--compact`, `sf-file-preview--error`, `sf-file-preview--surface`, `sf-file-preview--tile` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-file-preview`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-file-preview-background-color` | Sfondo della riga. Normalmente è trasparente. Con `surface` prende il colore del contenitore. | `transparent`; dipende da surface |
| `--sf-file-preview-padding` | Spaziatura interna della riga. Normalmente è nulla. Con `surface` corrisponde a un livello della scala. | `var(--sf-space-0)`; dipende da surface |
| `--sf-file-preview-radius` | Angoli della riga. | `var(--sf-radius--ui)` |
| `--sf-file-preview-gap` | Distanza tra la miniatura, il nome del file e le azioni. | `var(--sf-space-1/2)` |
| `--sf-file-preview-holder-size` | Quadrato della miniatura. | `var(--sf-ui-2--control-height)` |
| `--sf-file-preview-holder-background-color` | Riempimento dell'anteprima sotto l'icona. | `var(--sf-surface-container)` |
| `--sf-file-preview-holder-color` | Icona del file in miniatura. | `var(--sf-on-surface-variant)` |

```css
.sf-file-preview {
  --sf-file-preview-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-file-preview`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-file-preview--background-color` | `var(--sf-file-preview-background-color, transparent)` | `background-color` |
| `--sf-file-preview--gap` | `var(--sf-file-preview-gap, var(--sf-space-1/2))` | `grid-gap`, `gap` |
| `--sf-file-preview--inset` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-preview.sf-file-preview--chip`: `calc((var(--sf-ui-2--control-height) - var(--sf-ui-1/2--control-height)) / 2)` | `--sf-file-preview--gap`, `--sf-file-preview--padding` |
| `--sf-file-preview--padding` | `var(--sf-file-preview-padding, var(--sf-space-0))` | `--sf-file-preview--padding-block`, `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `padding-inline-start`, `padding-inline-end` |
| `--sf-file-preview--padding-block` | `var(--sf-file-preview--padding)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end` |
| `--sf-file-preview--radius` | `var(--sf-file-preview-radius, var(--sf-radius--ui))` | `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius` |
| `--sf-file-preview-holder--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-file-preview-holder--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-file-preview-holder--radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-preview .sf-file-preview-holder`: `var(--sf-radius--ui)` | `border-radius` |
| `--sf-file-preview-holder--size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-size, var(--sf-ui-2--control-height))` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-file-preview-list--inset` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-preview-list`: `calc((var(--sf-file-preview-list--rung) - var(--sf-file-preview-list--tile)) / 2)` | `--sf-file-preview--gap`, `--sf-file-preview--padding`, `gap`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-file-preview-list--rung` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-preview-list`: `var(--sf-ui-3--control-height)` | `--sf-file-preview-list--inset`, `height`, `block-size`, `min-height`, `min-block-size` |
| `--sf-file-preview-list--tile` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-preview-list`: `var(--sf-ui-1--control-height)` | `--sf-file-preview-list--inset`, `--sf-file-preview-holder--size`, `margin-inline-start` |
| `--sf-file-preview-name--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-preview .sf-file-preview-name`: `var(--sf-on-surface)` | `color` |
| `--sf-file-preview-name--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-preview .sf-file-preview-name`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-preview-name--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-preview .sf-file-preview-name`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-preview-name--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-preview .sf-file-preview-name`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-preview-name--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-preview .sf-file-preview-name`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-preview-size--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-preview .sf-file-preview-size`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-file-preview-size--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-preview .sf-file-preview-size`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-preview-size--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-preview .sf-file-preview-size`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-file-preview-size--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-preview .sf-file-preview-size`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-preview-size--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-file-preview .sf-file-preview-size`: `var(--sf-text-height-1/2)` | `line-height` |

## Vedi anche

- [File download ](/it/components/actions/download-file/) 
- [File upload ](/it/components/forms/file-upload/) 
- [File anteprima componente smart](/it/smart/content/file-preview/) 
