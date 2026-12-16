---
title: "Avatar"
description: "Rappresenta una persona, un’organizzazione o un oggetto con una foto, le iniziali o un’icona."
profile: reference
---

# Avatar

:badge[sf-avatar]{variant=outline scheme=on-surface size=1/2} :badge[1.12.2]{variant=outline scheme=on-surface size=1/2}

Un avatar permette di riconoscere una persona, un’organizzazione o un oggetto del sistema da una foto, dalle iniziali o da un’icona. Diventa interattivo solo quando lo inserisci in un link o in un pulsante.

## Esempio

:::example {id="components/avatars/overview" label="Avatar accanto ai nomi"}
:::

## Markup

L’esempio mostra il markup minimo: un elemento con le classi di blocco `sf-avatar`, di tipo contenuto e dimensione (`sf-avatar--size-1`).

- Contenuto: uno dei tre, foto `<img class="sf-avatar-image">`, iniziali con modificatore `sf-avatar--text` o icona `sf-icon` con modificatore `sf-avatar--placeholder`.
- Il componente definisce dimensioni, forma e colori, ma non la disposizione: l'allineamento del contenuto è definito dalle utilità `flex items-cross-center content-main-center`.
- Nascondi l'avatar accanto al nome visibile dalle tecnologie assistive (`aria-hidden="true"` sull'avatar, `alt=""` sulla foto).
- Usa un link o un pulsante soltanto se l’avatar esegue un’azione, ad esempio l’apertura del profilo: `<a class="sf-avatar">` o `<button class="sf-avatar">`.

## Varianti

### Contenuto

`sf-avatar--text`, `sf-avatar--placeholder` • [riferimento](#classi)

Usa una foto per aiutare a riconoscere la persona. Se conosci il nome ma non hai una foto, scegli le iniziali (`sf-avatar--text`). Per un ospite o un oggetto sconosciuto usa l’icona segnaposto (`sf-avatar--placeholder`). Le iniziali e l’icona hanno uno sfondo neutro.

:::example {id="components/avatars/content" label="Fotografia, iniziali e icona"}
:::

### Dimensione

I livelli `1/4`, `1/3`, `1/2`, `1`, `2` e `3` allineano l’avatar ai controlli della stessa dimensione. Scegli in base alla densità: in un elenco o una tabella sono adatti `1/2` o `1`, in una scheda profilo `2` o `3`.

:::example {id="components/avatars/sizes" label="Dimensioni dell'avatar"}
:::

### Dimensione in base alla riga di testo

`sf-avatar--line-1/2`, `sf-avatar--line-1`, `sf-avatar--line-2` • [riferimento](#classi)

Usa `sf-avatar--line-1/2`, `sf-avatar--line-1` o `sf-avatar--line-2` al posto della classe di dimensione per allineare l’altezza dell’avatar a quella della riga di testo corrispondente. Queste classi sono adatte a frasi, commenti e celle di una tabella.

:::example {id="components/avatars/line" label="Avatar per l'altezza della riga"}
:::

### Forma

`sf-avatar--square` • [riferimento](#classi)

Gli avatar delle persone sono circolari. `sf-avatar--square` usa gli angoli arrotondati dei controlli ed è adatta ad aziende, applicazioni e altri oggetti per i quali la foto di una persona sarebbe fuorviante.

:::example {id="components/avatars/shapes" label="Avatar circolare e quadrato"}
:::

### Stato

`sf-online-indicator--online`, `sf-online-indicator--offline` • [riferimento](#classi)

L'indicatore `sf-online-indicator` nell'angolo dell'avatar mostra la disponibilità: `sf-online-indicator--online` — online, `sf-online-indicator--offline` — offline. Il badge `sf-avatar-badge sf-avatar-badge--company` mostra l'organizzazione collegata. La dimensione dell'indicatore e del badge (`--size-1/4` … `--size-3`) deve essere uguale a quella dell'avatar; la posizione nell'angolo è gestita dalle utilità `relative` sull'avatar e dalle utilità `absolute bottom-0 inline-end-0` sull'indicatore. L'indicatore varia solo in colore, mentre l'avatar è nascosto dalle tecnologie assistive, perciò la disponibilità deve essere indicata in testo: «Anna Belova — online».

:::example {id="components/avatars/status" label="Stato"}
:::

### Contatore e indicatore a punto

Per segnalare messaggi non letti aggiungi `<span class="sf-badge sf-badge--anchored" data-count="3"></span>`, oppure lo stesso elemento con `data-dot`, come figlio diretto di `sf-avatar`. Il Framework posiziona il centro del badge sul bordo superiore destro, o sinistro nella scrittura da destra a sinistra. Su un avatar circolare lo colloca a 45° sulla circonferenza. Per la forma quadrata `sf-avatar--square` sceglie il punto corrispondente sull’angolo arrotondato. L’indicatore di stato rimane nell’angolo inferiore, visibile insieme al badge.

:::example {id="components/avatars/badge-sizes" label="Contatore e indicatore a punto"}
:::

La dimensione dell’avatar determina quella del badge:

| Dimensione dell'avatar | Contatore | Punto | Anello |
| :--- | :--- | :--- | :--- |
| `sf-avatar--size-1/4`, `--size-1/3`, `--line-1/2`, `--line-1` | viene disegnato come punto | 6px | 1px |
| `sf-avatar--size-1/2`, `--line-2` | viene disegnato come punto | 8px | 2px |
| `sf-avatar--size-1` | altezza 16px | 10px | 2px |
| `sf-avatar--size-2` | altezza 20px | 12px | 2px |
| `sf-avatar--size-3` | altezza 24px | 14px | 2px |

I valori si riferiscono a un corpo base di 16 px. Negli avatar piccoli (`1/4`, `1/3`, `1/2`) il badge diventa un punto. Il conteggio esatto resta disponibile nel nome accessibile e nel suggerimento. Un badge di una cifra è circolare, con due o tre cifre si allarga. Oltre il limite `data-cap` (valore predefinito `99`) mostra `99+`.

:::example {id="components/avatars/badge-kinds" label="Punto e soglia"}
:::

Il numero e il punto sono nascosti alle tecnologie assistive. Lo script del badge aggiunge il conteggio a `aria-label` dell’avatar. La forma dipende dalla lingua e dal numero: il russo distingue, ad esempio, 1, 21 e 101 da 3, 5 e 120. In inglese le diciture sono «3 unread» e «new». Il nome accessibile mantiene il numero esatto: se il badge mostra `99+`, il lettore di schermo può annunciare «Anna Belova, 120 messaggi non letti». Con `0` il badge scompare e il nome torna al valore iniziale. Personalizza le diciture con `data-label`. Vedi [Badge ancorato](/it/components/feedback/badges/#badge-ancorato-a-un-elemento).

Il contorno separa il badge dall’avatar e riprende il colore della superficie sottostante. Nei menu, sottomenu, pannelli di amministrazione, pannelli a scomparsa, popup, finestre modali e toast segue la superficie in entrambi i temi. Per una superficie personalizzata imposta `--sf-badge-ring-color`.

### Etichetta

`sf-avatar-label-group` posiziona accanto all'avatar il nome (`sf-avatar-label-group-title`) e la seconda riga (`sf-avatar-label-group-text`) all'interno di `sf-avatar-label-group-container`. Il dimensionamento del gruppo `sf-avatar-label-group--size-*` deve essere uguale a quello dell'avatar: esso allinea il testo e il margine.

:::example {id="components/avatars/label" label="Avatar con etichetta"}
:::

### Gruppo

`sf-avatar-group--size-xs` • [riferimento](#classi)

`sf-avatar-group` sovrappone gli avatar dei partecipanti all’interno di `sf-avatar-group-avatars`. `sf-avatar-group--size-xs`, `--size-sm` e `--size-md` regolano la sovrapposizione. Il contenitore `sf-add-button` chiude il gruppo con un pulsante con icona e bordo per l’azione «Aggiungi».

:::example {id="components/avatars/group" label="Gruppi di avatar"}
:::

### Scheda di contenuto

`sf-avatar-card--square`, `sf-avatar-card--portrait` • [riferimento](#classi)

`sf-avatar-card` mostra l’immagine ingrandita con il nome (`sf-avatar-card-title`) e la seconda riga (`sf-avatar-card-row`) sotto l’immagine. `sf-avatar-card--square` imposta il rapporto 1:1, `sf-avatar-card--portrait` il rapporto 9:16. Usa le utilità per la superficie e la spaziatura della scheda.

:::example {id="components/avatars/cards" label="Scheda di contenuto"}
:::

### Colore delle iniziali

Per le iniziali puoi usare `.sf-avatar--text.sf-hue-<nome>` scegliendo una delle sedici tonalità della [palette statica](/it/guide/colour/palettes/#palette-statica). I toni `--sf-hue-container` e `--sf-on-hue-container` producono uno sfondo tenue e un testo leggibile in entrambi i temi. La foto e il segnaposto restano invariati. `--sf-avatar-background-color` e `--sf-avatar-color` mantengono la precedenza. Per scegliere il colore sul server a partire dal nome, vedi [Avatar smart](/it/smart/content/avatar/#colore-delle-iniziali).

:::example {id="components/avatars/tones" label="Otto colori per le iniziali"}
:::

## Stati

### Focus

Quando il puntatore passa su un avatar con link (`a.sf-avatar`) o su un pulsante avatar (`button.sf-avatar`), compare un bordo sottile nel colore d’accento. Con Tab, `:focus-visible` rende visibile il contorno del focus. Nell’esempio lo mostra la classe `focus-visible`, gestita dal CSS insieme a `:focus-visible`.

:::example {id="components/avatars/state-focus" label="Avatar con link e focus da tastiera"}
:::

## Accessibilità

- Se la foto identifica da sola una persona, descrivila con `alt`. Quando il nome è già visibile accanto alla foto usa `alt=""`.
- Nascondi le iniziali, l'icona, l'indicatore e il badge alle tecnologie assistive quando il loro significato è già espresso dal testo vicino.
- Indica lo stato anche con testo, ad esempio «online», oppure nel nome accessibile del link. Il colore dell’indicatore da solo non basta.
- L'avatar con collegamento ottiene il nome tramite `aria-label` o il testo visibile: «Profilo: Anna Belova».
- Assegna al gruppo `role="group"` e un nome che indichi il numero, ad esempio «Partecipanti: 3». Come nel componente smart, ogni avatar ha `role="img"` e indica il nome del partecipante in `aria-label`.
- Indicatore, badge e pila di gruppo si trovano sui lati logici e si riflettono quando si scrive da destra a sinistra.

## Classi

**`sf-avatar`**

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-avatar` |
| Parti | `sf-avatar-anchor`, `sf-avatar-badge`, `sf-avatar-badge--company`, `sf-avatar-badge--size-1`, `sf-avatar-badge--size-1/2`, `sf-avatar-badge--size-1/3`, `sf-avatar-badge--size-1/4`, `sf-avatar-badge--size-2`, `sf-avatar-badge--size-3`, `sf-avatar-badge--verified`, `sf-avatar-badge-glyph`, `sf-avatar-badge-plate`, `sf-avatar-card`, `sf-avatar-card--portrait`, `sf-avatar-card--square`, `sf-avatar-card-content`, `sf-avatar-card-image`, `sf-avatar-card-initials`, `sf-avatar-card-placeholder`, `sf-avatar-card-placeholder--text`, `sf-avatar-card-portrait`, `sf-avatar-card-row`, `sf-avatar-card-square`, `sf-avatar-card-title`, `sf-avatar-group`, `sf-avatar-group-avatars`, `sf-avatar-group-list`, `sf-avatar-group-list-item`, `sf-avatar-group-list-name`, `sf-avatar-group-more`, `sf-avatar-image`, `sf-avatar-label-group`, `sf-avatar-label-group--size-1`, `sf-avatar-label-group--size-1/2`, `sf-avatar-label-group--size-1/3`, `sf-avatar-label-group--size-1/4`, `sf-avatar-label-group--size-2`, `sf-avatar-label-group--size-3`, `sf-avatar-label-group-container`, `sf-avatar-label-group-text`, `sf-avatar-label-group-title`, `sf-avatar-text` |
| Modificatori | `sf-avatar--expressive`, `sf-avatar--line-1`, `sf-avatar--line-1/2`, `sf-avatar--line-2`, `sf-avatar--picture`, `sf-avatar--placeholder`, `sf-avatar--square`, `sf-avatar--text` |
| Dimensioni | `sf-avatar--size-1`, `sf-avatar--size-1/2`, `sf-avatar--size-1/3`, `sf-avatar--size-1/4`, `sf-avatar--size-2`, `sf-avatar--size-3` |

**`sf-online-indicator`**

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-online-indicator` |
| Modificatori | `sf-online-indicator--away`, `sf-online-indicator--online` |
| Dimensioni | `sf-online-indicator--size-1`, `sf-online-indicator--size-1/2`, `sf-online-indicator--size-1/3`, `sf-online-indicator--size-1/4`, `sf-online-indicator--size-2`, `sf-online-indicator--size-3` |

**`sf-add-button`**

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-add-button` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-avatar`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-avatar-background-color` | Sfondo delle iniziali o del segnaposto. Se è presente una foto, questa copre lo sfondo. | `var(--sf-surface-container)`; dipende da variante |
| `--sf-avatar-color` | Colore delle iniziali e dell’icona segnaposto. | `var(--sf-on-surface-variant)` |
| `--sf-avatar-border-color` | Colore del bordo a riposo. Al passaggio del puntatore si applica un colore diverso. | `transparent` |
| `--sf-avatar-border-width` | Spessore del bordo sui quattro lati. | `var(--sf-px)` |
| `--sf-avatar-radius` | Arrotondamento dei bordi uguale per forma circolare e quadrata. | `var(--sf-radius-circle)`; dipende da variante |

```css
.sf-avatar {
  --sf-avatar-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-avatar`, `.sf-online-indicator`, `.sf-add-button`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-avatar--background-color` | `var(--sf-avatar-background-color, transparent)` | `background-color` |
| `--sf-avatar--border-bottom-left-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-end-start-radius` |
| `--sf-avatar--border-bottom-right-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-end-end-radius` |
| `--sf-avatar--border-bottom-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-bottom-width` |
| `--sf-avatar--border-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.disabled .sf-avatar`: `transparent` | `outline`, `border-color` |
| `--sf-avatar--border-inline-end-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-inline-end-width` |
| `--sf-avatar--border-inline-start-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-inline-start-width` |
| `--sf-avatar--border-style` | nessun valore di base; viene impostata dai modificatori, ad esempio `:is(button, a).sf-avatar:not(:disabled):not(.disabled):hover`: `solid` | `border-style` |
| `--sf-avatar--border-top-left-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-start-start-radius` |
| `--sf-avatar--border-top-right-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-start-end-radius` |
| `--sf-avatar--border-top-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-top-width` |
| `--sf-avatar--border-width` | nessun valore di base; viene impostata dai modificatori, ad esempio `:is(button, a).sf-avatar:not(:disabled):not(.disabled):hover`: `var(--sf-px)` | `border-width` |
| `--sf-avatar--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar--text:is(.sf-hue-red, .sf-hue-orange, .sf-hue-amber, .sf-hue-yellow, .sf-hue-lime, .sf-hue-green, .sf-hue-teal, .sf-hue-cyan, .sf-hue-sky, .sf-hue-blue, .sf-hue-indigo, .sf-hue-violet, .sf-hue-purple, .sf-hue-pink, .sf-hue-brown, .sf-hue-gray, .sf-hue-primary, .sf-hue-secondary, .sf-hue-tertiary)`: `var(--sf-avatar-color, var(--sf-on-hue-container))` | `color` |
| `--sf-avatar--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar--size-1`: `var(--sf-text-size-1)` | `font-size` |
 | `--sf-avatar--glyph-size` | nessun valore di base; i modificatori lo impostano, ad esempio `.sf-avatar .sf-icon`: `calc(var(--sf-b2)
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c2) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c6) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c8) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-d1) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-d3) + var(--sf-a1)) * 1000, var(--sf-a4)))` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-avatar--height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar--size-1`: `var(--sf-ui-1--control-height)` | `height` |
| `--sf-avatar--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar--size-1`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-avatar--square-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar--square`: `var(--sf-radius--ui)` | `--sf-avatar--border-bottom-right-radius`, `--sf-avatar--border-bottom-left-radius`, `--sf-avatar--border-top-right-radius`, `--sf-avatar--border-top-left-radius` |
| `--sf-avatar--width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar--size-1`: `var(--sf-ui-1--control-height)` | `width`, `--sf-avatar--glyph-size`, `background-size` |
| `--sf-avatar-badge--border` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `border-color` |
| `--sf-avatar-badge--border-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-surface-place)` | `border-color` |
| `--sf-avatar-badge--border-end-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-avatar-badge--border-end-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-avatar-badge--border-start-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-avatar-badge--border-start-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-avatar-badge--border-style` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `solid` | `border-style` |
| `--sf-avatar-badge--border-width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-px)` | `border-width` |
| `--sf-avatar-badge--width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar-badge--size-1`: `var(--sf-micro--badge-1)` | `width`, `height` |
| `--sf-avatar-group--overlap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar-group .sf-avatar-group-avatars > *`: `var(--sf-space-1/4)` | `margin-inline-start` |
| `--sf-avatar-group--ring` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar-group .sf-avatar--size-1/4`: `var(--sf-micro--ring-1/4)` | `border`, `border-width` |
| `--sf-avatar-label-group--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar-label-group`: `var(--sf-space-1/2)` | `gap` |
| `--sf-avatar-label-group-text--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar-label-group--size-3 .sf-avatar-label-group-text`: `var(--sf-text-size-2)` | `font-size` |
| `--sf-avatar-label-group-text--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar-label-group--size-3 .sf-avatar-label-group-text`: `var(--sf-text-height-2)` | `line-height` |
| `--sf-avatar-label-group-title--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar-label-group--size-3 .sf-avatar-label-group-title`: `var(--sf-text-size-3)` | `font-size` |
| `--sf-avatar-label-group-title--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar-label-group--size-3 .sf-avatar-label-group-title`: `var(--sf-text-height-3)` | `line-height` |
| `--sf-online-indicator--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-online-indicator--online`: `var(--sf-success)` | `background-image` |
| `--sf-online-indicator--height` | `var(--sf-micro--point-2)` | `height` |
| `--sf-online-indicator--ring-fill` | `color-mix(in srgb, var(--sf-surface-place-fill) 100%, var(--sf-surface-underlay) 0%)` | `outline` |
| `--sf-online-indicator--ring-width` | `var(--sf-micro--ring-2)` | `box-shadow`, `outline`, `--sf-dot-item--ring`, `border-width` |
| `--sf-online-indicator--width` | `var(--sf-micro--point-2)` | `width`, `--sf-dot-item--size` |

## Vedi anche

- [Componente intelligente avatar](/it/smart/content/avatar/) 
- [Componente intelligente di avatar](/it/smart/content/avatars/) 
- [Tags ](/it/components/content/tags/) 
