---
title: "Gruppo di pulsanti"
description: "Unisce pulsanti correlati in un singolo elemento con un contorno esterno comune."
profile: reference
---

# Gruppo di pulsanti

:badge[sf-button-group]{variant=outline scheme=on-surface size=1/2} :badge[1.7.2]{variant=outline scheme=on-surface size=1/2}

Il gruppo riunisce più pulsanti correlati in un solo elemento compatto. I bordi adiacenti formano una sola linea e gli angoli esterni mantengono il raggio dei pulsanti. Usalo per azioni relative allo stesso oggetto. Per scegliere un valore tra più opzioni, usa il [selettore segmentato](/it/smart/actions/segmented/), disponibile sia con pulsanti sia con una pista incassata e un indicatore mobile.

## Esempio

:::example {id="components/button-group/overview" label="Gruppo di pulsanti"}
:::

## Markup

L’esempio mostra il markup minimo: un contenitore `<div class="sf-button-group">` e, come figli diretti, i [pulsanti](/it/components/actions/buttons/) `sf-button`.

- Il gruppo unisce solo i pulsanti che sono figli diretti del contenitore. I pulsanti con icona `sf-icon-button` si collegano come quelli con etichetta.
- Assegna al contenitore un nome accessibile con `aria-label` o `aria-labelledby`. Se manca il ruolo, lo script applica `group`.
- Lo script assegna ai pulsanti le classi `segment-start`, `segment-middle` e `segment-end` in base all’ordine e le aggiorna quando aggiungi o rimuovi un pulsante. Non occorre impostarle nel markup.
- Tutti i pulsanti del gruppo hanno la stessa dimensione e lo stesso schema cromatico. Un sottile bordo grigio circonda il gruppo e una sola linea separa i pulsanti. La variante modifica solo il riempimento, perciò anche un pulsante trasparente appare delimitato da un bordo.
- Per associare un pulsante a un menu, usa un [pulsante diviso](/it/components/actions/buttons/#pulsante-con-menu).

## Varianti

### Orientamento

Per impostazione predefinita i pulsanti stanno su una riga. Con `data-orientation="vertical"` sul contenitore si dispongono in colonna, occupano tutta la larghezza e mantengono un solo contorno. È una disposizione adatta a una barra laterale stretta. Lo script accetta anche `aria-orientation="vertical"` e trasferisce il valore in `data-orientation`.

:::example {id="components/button-group/orientation" label="Orientamento"}
:::

### Pulsanti con icona

Puoi raggruppare i pulsanti con icona per comporre una barra di formattazione. Una sola linea separa i pulsanti: gli angoli interni rimangono retti e quelli esterni sono arrotondati. Nello stesso gruppo puoi usare pulsanti con icona e pulsanti con etichetta della stessa dimensione.

:::example {id="components/button-group/icon-buttons" label="Pulsanti con icona nello stesso gruppo"}
:::

### Quando manca spazio in larghezza

Se il gruppo supera la larghezza disponibile, passa a una colonna larga quanto il contenitore, con un unico contorno e una linea tra i pulsanti. Appena lo spazio torna sufficiente, i pulsanti tornano su una riga. Il gruppo non scorre in orizzontale. Se imposti `data-orientation`, lo script mantiene l’orientamento scelto.

Per mantenere una sola riga, imposta `overflow="more"`. Le azioni che non entrano passano nell’ultimo segmento, «Altro» (⋯), che ha dimensioni e aspetto degli altri pulsanti. Il menu mostra icone ed etichette delle azioni spostate. Scegliere una voce attiva il pulsante originale. I pulsanti si spostano a partire dalla fine della riga. Imposta `priority` per cambiare priorità. `priority="1"` indica quella più alta; i numeri maggiori spostano il pulsante prima, quelli senza attributo escono per primi e `priority="pin"` mantiene sempre il pulsante nella riga. Anche il pulsante principale e quello premuto rimangono visibili. Lo script assegna automaticamente `sf-button-group-out` ai pulsanti spostati.

:::example {id="components/button-group/overflow" label="Contenitore stretto: disposizione in colonna e menu «Altro»"}
:::

## Stati

### Pulsante premuto

Un pulsante con `aria-pressed="true"` o con la classe `active` si sovrappone ai vicini così che il suo bordo rimanga visibile. Usa `aria-pressed` solo su un vero pulsante a due stati, che attiva o disattiva l’opzione indipendentemente dagli altri. Per un gruppo di pulsanti di tema `sf-theme-button` con `data-theme`, il Framework imposta `aria-pressed` per indicare il tema selezionato. Vedi [Tema](/it/components/tools/theme/).

:::example {id="components/button-group/state-pressed" label="Gruppo di pulsanti a due stati"}
:::

### Focus

Quando si passa da un pulsante all’altro con Tab, l’anello di focus appare all’interno del pulsante corrente e sopra i bordi condivisi. I segmenti vicini non lo ritagliano. Il clic del mouse non lo mostra. Nell’esempio la classe `focus-visible` applica lo stesso stile di `:focus-visible`.

:::example {id="components/button-group/state-focus" label="Focus su un pulsante del gruppo"}
:::

## Accessibilità

- Il ruolo `group` e il nome accessibile del contenitore comunicano che i pulsanti sono collegati.
- Ogni pulsante rimane raggiungibile individualmente con Tab e mantiene la propria azione nativa. Il gruppo non intercetta la pressione.
- Per scegliere un valore fra più alternative usa Smart Button Group: crea un `radiogroup` con una sola tappa nell’ordine di tabulazione. Riserva il ruolo `toolbar` alle vere barre degli strumenti con navigazione completa tramite i tasti freccia.
- Lo script mantiene `aria-orientation` solo per i ruoli che lo supportano (`toolbar`, `radiogroup`, `tablist`, `menu`, `listbox`, `tree`) e lo rimuove dal ruolo `group`.
- Nelle scritture da destra a sinistra gli angoli esterni e i bordi dei segmenti si rispecchiano.

## JavaScript

Al caricamento della pagina lo script individua i gruppi `.sf-button-group`, imposta il ruolo, l’orientamento e le classi dei segmenti e osserva le modifiche ai pulsanti. Per il markup inserito in seguito sono disponibili due funzioni:

- `SF.ButtonGroup.init(target)` inizializza i gruppi all’interno di `target` (per impostazione predefinita `document`) e anche `target`, se è un gruppo;
- `SF.ButtonGroup.sync(group)` ricalcola una volta il ruolo, l’orientamento e i segmenti di un singolo gruppo.

Il componente non emette eventi. L’oggetto `SF.ButtonGroup` diventa disponibile con lo script, che il Loader carica quando trova `.sf-button-group`. `SF.Loader` è disponibile all’evento `sf-loader-init` su `window`. Dopo la registrazione del componente, `SF.Loader.ready('ButtonGroup', callback)` chiama la funzione:

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ButtonGroup', () => {
  SF.ButtonGroup.init(document.querySelector('#toolbar-area'));
}));
```

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-button-group` |
| Parti | `sf-button-group-message`, `sf-button-group-message--size-1/2`, `sf-button-group-message--size-1/3`, `sf-button-group-message--size-2`, `sf-button-group-out` |
| Modificatori | `sf-button-group--invalid` |

Lo stesso foglio di stile contiene anche le classi della pista del [selettore segmentato](/it/smart/actions/segmented/#per-lo-sviluppatore). Le applica `sf-segmented`: `sf-button-group--backdrop-color`, `sf-button-group--backdrop-media`, `sf-button-group--folded`, `sf-button-group--full-width`, `sf-button-group--on-surface`, `sf-button-group--plate-raised`, `sf-button-group--primary`, `sf-button-group--radius-default`, `sf-button-group--radius-rounded`, `sf-button-group--radius-square`, `sf-button-group--secondary`, `sf-button-group--segmented`, `sf-button-group--size-1/2`, `sf-button-group--size-1/3`, `sf-button-group--size-2`, `sf-button-group--size-3`, `sf-button-group-count`, `sf-button-group-icon-only`, `sf-button-group-label--hidden`, `sf-button-group-narrow`, `sf-button-group-plate`, `sf-button-group-segment`. Il gruppo di pulsanti non le usa.

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-button-group`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-button-group-background-color` | Riempimento di base della pista nella variante segmentata. | `var(--sf-surface-container)`; dipende da variante |
| `--sf-button-group-padding` | Spaziatura interna della pista su tutti i lati e distanza tra i segmenti. L’indicatore mantiene angoli concentrici con la pista. | `var(--sf-a4)`; dipende da variante, dimensione |
| `--sf-button-group-radius` | Raggio degli angoli della pista. Per impostazione predefinita è il raggio di sistema usato anche dai pulsanti adiacenti. Per il segmento e l’indicatore della selezione si sottrae la spaziatura interna da questo raggio, fino a un minimo di `a2`, in modo che gli angoli restino concentrici. Se presente, l’attributo `radius` ha la precedenza. | `var(--sf-button-radius, var(--sf-radius--ui))`; dipende da variante, dimensione |
| `--sf-button-group-color` | Colore dell’etichetta e dell’icona nei segmenti non selezionati a riposo. Il passaggio del puntatore, la pressione e lo stato disabilitato mantengono i rispettivi colori. | `var(--sf-on-surface-container-variant)`; dipende da variante |
| `--sf-button-group-plate-background-color` | Riempimento dell’indicatore sotto il segmento selezionato. Lo stato disabilitato conserva il proprio riempimento. | `var(--sf-place--plate, light-dark(var(--sf-surface-raised), var(--sf-surface-container-active)))`; dipende da variante, schema cromatico |
| `--sf-button-group-plate-color` | Colore dell’etichetta, dell’icona e del numero nell’indicatore del segmento selezionato. | `var(--sf-place--on-plate, var(--sf-on-surface))`; dipende da variante, schema cromatico |
| `--sf-button-group-count-color` | Colore del numero nel segmento non selezionato. Nel segmento selezionato il numero segue il colore del contenuto dell’indicatore. | `currentColor`; dipende da variante |

```css
.sf-button-group {
  --sf-button-group-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-button-group`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-button-group--count-gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button-group.sf-button-group--segmented`: `var(--sf-ui-1--text-space-x)` | `margin-inline-start` |
| `--sf-button-group--padding` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-padding, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-ui-1--space-y-tightness-low)))` | `--sf-button-group--plate-inner-radius`, `gap`, `padding`, `--sf-button-group--segment-padding-block`, `--sf-button-group--segment-padding-inline-start`, `--sf-button-group--segment-padding-inline-end` |
| `--sf-button-group--plate-fill` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button-group--segmented.sf-button-group--primary`: `var(--sf-button-group-plate-background-color, var(--sf-primary))` | `--sf-button--background-color`, `background-color` |
| `--sf-button-group--plate-inner-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button-group.sf-button-group--segmented`: `max(var(--sf-a2), calc(var(--sf-button-group--plate-radius) - var(--sf-button-group--padding)))` | `border-radius` |
| `--sf-button-group--plate-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-radius, var(--sf-button-radius, var(--sf-radius--ui)))` | `--sf-button-group--radius`, `--sf-button-group--plate-inner-radius` |
| `--sf-button-group--plate-shadow` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button-group--segmented.sf-button-group--primary`: `none` | `--sf-button--box-shadow`, `box-shadow` |
| `--sf-button-group--plate-variant` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button-group--segmented.sf-button-group--plate-raised`: `var(--sf-on-surface-raised-variant)` | `--sf-on-surface-variant` |
| `--sf-button-group--radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group--plate-radius)` | `border-radius` |
| `--sf-button-group--segment-padding-block` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-top) - var(--sf-button-group--padding)))` | `padding-top`, `padding-bottom`, `padding-block`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-button-group--segment-padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-end) - var(--sf-button-group--padding)))` | `padding-inline-end` |
| `--sf-button-group--segment-padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-start) - var(--sf-button-group--padding)))` | `padding-inline-start` |
| `--sf-button-group--text-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button-group.sf-button-group--segmented`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-button-group--text-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button-group.sf-button-group--segmented`: `var(--sf-text-size-1)` | `font-size` |

## Vedi anche

- [Pulsanti](/it/components/actions/buttons/)
- [Selettore segmentato, componente smart](/it/smart/actions/segmented/)
