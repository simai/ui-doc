---
title: "Pulsante di chiusura"
description: "Mostra il simbolo di chiusura sul pulsante che chiude una finestra, un pannello o una notifica."
profile: reference
---

# Pulsante di chiusura

:badge[sf-button-close]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Il pulsante di chiusura chiude finestre, pannelli e notifiche e rimuove i tag. Questa pagina descrive le classi per costruirlo nel tuo markup. Nella maggior parte dei casi puoi usare il [pulsante di chiusura smart](/it/smart/actions/close/), che genera lo stesso markup e assegna al pulsante il nome «Chiudi».

## Esempio

:::example {id="components/close/overview" label="Pulsante di chiusura"}
:::

## Markup

L’esempio mostra il markup minimo. L’ordine di annidamento è `button.sf-icon-button.sf-icon-button--close` → `span.sf-close` → `span.sf-close-icon`.

- Usa un `<button type="button">` nativo con `sf-icon-button sf-icon-button--size-* sf-icon-button--close` per le dimensioni e l’area del pulsante con icona. Aggiungi `sf-button-close` e le classi che definiscono aspetto e colore, ad esempio `sf-button-close--ghost sf-button-close--on-surface`.
- `sf-close`, con `aria-hidden="true"`, racchiude il simbolo e lascia spazio attorno al segno. Al suo interno `sf-close-icon` disegna la croce.
- La dimensione del simbolo `sf-close--size-*` corrisponde a quella del pulsante `sf-icon-button--size-*`.
- La finestra modale, la notifica o lo script dell’applicazione gestiscono la chiusura e il ripristino del focus. `sf-close` non ha uno script JavaScript proprio.

## Varianti

### Dimensione

Il pulsante di chiusura usa le dimensioni dei pulsanti con icona: `1/3`, `1/2`, `1`, `2` e `3`. Scegli la dimensione in base ai controlli vicini. Nell’intestazione di una finestra usa la stessa dei pulsanti adiacenti; in un tag usa una dimensione più piccola.

:::example {id="components/close/sizes" label="Dimensioni del pulsante di chiusura"}
:::

### Aspetto

Sono disponibili tre varianti. Quella predefinita, `sf-button-close--ghost`, mostra una croce del colore del contesto. Al passaggio del puntatore compare uno sfondo semitrasparente della stessa forma dei pulsanti con icona adiacenti. `sf-button-close--radius-rounded` lo rende circolare. In `sf-button-close--plain` lo sfondo rimane assente: al passaggio del puntatore si scurisce solo la croce e il focus appare come un anello. Usa questa variante per rimuovere un tag o una riga. Per svuotare un campo si usa il [pulsante con icona senza sfondo](/it/components/actions/icon-buttons/#senza-sfondo). `sf-button-close--media` mostra una croce bianca in un cerchio scuro semitrasparente, uguale nei due temi, da sovrapporre a foto e video. Imposta il colore della croce con `sf-button-close--on-surface` o `sf-button-close--on-surface-variant`. Su una superficie colorata usa `sf-button-close--backdrop-color`: la croce riprende il colore del testo, lo sfondo al passaggio del puntatore usa la stessa tinta e la croce disabilitata ne dimezza l’intensità.

Puoi personalizzare il colore con la variabile pubblica `--sf-close-color`. Per il simbolo da solo il valore predefinito è `--sf-on-surface-variant`. Su un pulsante la croce usa il colore della variante (`--on-surface`, `--on-surface-variant` o il colore della superficie). Se imposti la variabile, questa ha la precedenza.

:::example {id="components/close/appearance" label="Aspetti del pulsante di chiusura"}
:::

### Dimensione del simbolo

Il componente smart supporta la scala da `1/4` a `7`. Riserva le dimensioni grandi a composizioni specifiche, come un’ampia area di anteprima. L’area su cui fare clic è sempre quella del pulsante.

:::example {id="components/close/glyph-sizes" label="Dimensioni del simbolo di chiusura"}
:::

## Stati

Il pulsante gestisce automaticamente il passaggio del puntatore e la pressione.

### Stato disabilitato

L’attributo nativo `disabled` attenua il pulsante e la croce. Il pulsante non riceve il focus e non si attiva.

:::example {id="components/close/state-disabled" label="Stato disabilitato"}
:::

### Focus

Con Tab il pulsante mostra l’anello di focus tramite `:focus-visible`. Nell’esempio la classe `focus-visible` applica lo stesso stile di `:focus-visible`.

:::example {id="components/close/state-focus" label="Focus sui pulsanti di chiusura"}
:::

## Accessibilità

- Con `aria-label`, specifica che cosa chiude il pulsante, ad esempio «Chiudi la finestra» o «Chiudi la notifica». Così si distinguono anche più pulsanti di chiusura nella stessa pagina.
- Nascondi il simbolo alle tecnologie assistive con `aria-hidden="true"`. Focus, stato e azione appartengono al pulsante.
- Dopo la chiusura, riporta il focus sull’elemento che aveva aperto la finestra o il pannello.
- In modalità contrasto elevato, la croce usa il colore di sistema del testo, oppure `GrayText` se il pulsante è disabilitato.

## Classi

**`sf-close`**

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-close` |
| Parti | `sf-close-icon` |
| Dimensioni | `sf-close--size-1`, `sf-close--size-1/2`, `sf-close--size-1/3`, `sf-close--size-1/4`, `sf-close--size-2`, `sf-close--size-3`, `sf-close--size-4`, `sf-close--size-5`, `sf-close--size-6`, `sf-close--size-7` |

**`sf-button-close`**

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-button-close` |
| Modificatori | `sf-button-close--backdrop-color`, `sf-button-close--ghost`, `sf-button-close--media`, `sf-button-close--on-surface-variant`, `sf-button-close--plain`, `sf-button-close--radius-rounded` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-close`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-close-color` | Colore della croce, disegnata tramite il riempimento di una maschera. La modalità a colori forzati mantiene il proprio colore. | `var(--sf-on-surface)` |
| `--sf-close-background-color` | Riempimento dietro la croce. Per impostazione predefinita lo sfondo è trasparente e il pulsante sottostante applica il proprio. | `transparent` |
| `--sf-close-glyph-size` | Larghezza e altezza della croce. | `var(--sf-text-size-1/3)`; dipende da dimensione |
| `--sf-close-padding-inline` | Spaziatura prima e dopo la croce. | `var(--sf-a4)`; dipende da dimensione |
| `--sf-close-padding-block` | Spaziatura sopra e sotto la croce. | `var(--sf-a4)`; dipende da dimensione |

```css
.sf-close {
  --sf-close-color: var(--sf-on-surface);
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-close`, `.sf-button-close`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-close--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-close--size-1`: `var(--sf-a4)` | `padding-bottom` |
| `--sf-close--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-close--size-1`: `var(--sf-a4)` | `padding-inline-end` |
| `--sf-close--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-close--size-1`: `var(--sf-a4)` | `padding-inline-start` |
| `--sf-close--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-close--size-1`: `var(--sf-a4)` | `padding-top` |
| `--sf-close-icon---webkit-mask-image` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-close.sf-close--size-1 .sf-close-icon`: `url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cdefs%3E%3Cmask%20id=%27m%27%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20fill=%27white%27/%3E%3Cpolygon%20points=%270,0%201.4142,0%200,1.4142%27/%3E%3Csvg%20x=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,1.4142%27/%3E%3C/svg%3E%3Csvg%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%201.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3Csvg%20x=%27100%25%27%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3C/mask%3E%3C/defs%3E%3Cg%20mask=%27url%28%23m%29%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cline%20x1=%270%27%20y1=%270%27%20x2=%27100%25%27%20y2=%27100%25%27/%3E%3Cline%20x1=%27100%25%27%20y1=%270%27%20x2=%270%27%20y2=%27100%25%27/%3E%3C/g%3E%3C/svg%3E")` | — |
| `--sf-close-icon---webkit-mask-repeat` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-close .sf-close-icon`: `no-repeat` | — |
| `--sf-close-icon---webkit-mask-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-close .sf-close-icon`: `contain` | — |
| `--sf-close-icon--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-close .sf-close-icon`: `var(--sf-close-color, var(--sf-on-surface-variant))` | `background-color` |
| `--sf-close-icon--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-close.sf-close--size-1 .sf-close-icon`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-close-icon--height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-close.sf-close--size-1 .sf-close-icon`: `var(--sf-text-size-1)` | `height` |
| `--sf-close-icon--mask-image` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-close.sf-close--size-1 .sf-close-icon`: `url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cdefs%3E%3Cmask%20id=%27m%27%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20fill=%27white%27/%3E%3Cpolygon%20points=%270,0%201.4142,0%200,1.4142%27/%3E%3Csvg%20x=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,1.4142%27/%3E%3C/svg%3E%3Csvg%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%201.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3Csvg%20x=%27100%25%27%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3C/mask%3E%3C/defs%3E%3Cg%20mask=%27url%28%23m%29%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cline%20x1=%270%27%20y1=%270%27%20x2=%27100%25%27%20y2=%27100%25%27/%3E%3Cline%20x1=%27100%25%27%20y1=%270%27%20x2=%270%27%20y2=%27100%25%27/%3E%3C/g%3E%3C/svg%3E")` | `mask-image` |
| `--sf-close-icon--mask-repeat` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-close .sf-close-icon`: `no-repeat` | `mask-repeat` |
| `--sf-close-icon--mask-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-close .sf-close-icon`: `contain` | `mask-size` |
| `--sf-close-icon--width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-close.sf-close--size-1 .sf-close-icon`: `var(--sf-text-size-1)` | `width` |
| `--sf-button-close--base` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon-button.sf-button-close.sf-button-close--plain`: `var(--sf-on-surface)` | `--sf-button-close--ink` |
| `--sf-button-close--ink` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon-button.sf-button-close`: `var(--sf-on-surface)` | `--sf-close-icon--background-color` |

## Vedi anche

- [Pulsanti con icona](/it/components/actions/icon-buttons/)
- [Pulsante di chiusura, componente smart](/it/smart/actions/close/)
