---
title: "Colore del bordo"
description: "Colora il bordo con un ruolo cromatico del tema, così il colore si adatta al tema chiaro e a quello scuro."
---

# Colore del bordo

Le classi `border-{colore}` impostano `border-color` tramite i ruoli cromatici del tema. Usa `border-outline-variant` per i normali bordi divisori e `border-outline` per il bordo di un campo. Scegli un colore di accento o di stato se il bordo segnala una selezione, un errore o un esito positivo.

## Esempio

### Ruoli

Ecco i principali ruoli cromatici del bordo. Sotto ogni campione trovi la classe del colore. `border-4` imposta lo spessore.

:::example {id="utilities/border/border-color" label="Ruoli cromatici del bordo"}
:::

### Colori tenui e colori di superficie

`-container` e `-transparent-overlay` danno al bordo una sfumatura tenue del rispettivo ruolo. I colori di superficie corrispondono allo sfondo della pagina. Su una campitura di un altro colore il bordo sembra un ritaglio.

:::example {id="utilities/border/border-color-soft" label="-container, -transparent-overlay e colori di superficie"}
:::

### Stati

Il prefisso applica il colore solo nello stato indicato. Porta il puntatore sul campo, poi fai clic al suo interno. Premi il pulsante e tienilo premuto.

:::example {id="utilities/border/border-color-states" label="hover:, focus: e active:"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `border-{valore}` | `border-color: var(--sf-{valore})` | `transparent`, `current`, `outline` |
| `border-outline-variant` | `border-color: var(--sf-outline-variant)` | — |
| `border-surface-{valore}` | `border-color: var(--sf-surface-{valore})` | `page`, `area`, `veil`, `inverse` |
| `border-{valore}-container` | `border-color: var(--sf-{valore}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `border-{valore}-container-strong` | `border-color: var(--sf-{valore}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `border-on-surface` | `border-color: var(--sf-on-surface)` | — |
| `border-on-surface-variant` | `border-color: var(--sf-on-surface-variant)` | — |
| `border-{valore}` | `border-color: var(--sf-{valore}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |

Per i nomi precedenti delle classi di questo modulo e le relative sostituzioni, vedi [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Le altre classi elencate nella voce `utility-c17-legacy-palette-classes` del registro delle modifiche sono in dismissione e funzionano fino al 1º gennaio 2027. Nel nuovo markup usa la classe di ruolo dalla tonalità più vicina, ad esempio `border-on-surface` ([Come aggiornare il progetto](/it/guide/connection/updating/)).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso di breakpoint. Stati: `active:`, `focus:` e `hover:`. Esempio: `active:border-transparent`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-container` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-surface-veil` | `light-dark(var(--sf-black--alfa-8), var(--sf-white--alfa-8))` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-inverse` | `light-dark(var(--sf-neutral-20), var(--sf-neutral-90))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-primary-container-strong` | `light-dark(var(--sf-primary-50--alfa-24), var(--sf-primary-90--alfa-24))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-secondary-container-strong` | `light-dark(var(--sf-secondary-50--alfa-24), var(--sf-secondary-90--alfa-24))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-tertiary-container-strong` | `light-dark(var(--sf-tertiary-50--alfa-24), var(--sf-tertiary-90--alfa-24))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-error-container` | `light-dark(var(--sf-error-50--alfa-12), var(--sf-error-50--alfa-24))` |
| `--sf-error-container-strong` | `light-dark(var(--sf-error-50--alfa-24), var(--sf-error-90--alfa-24))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-warning-container` | `light-dark(var(--sf-warning-50--alfa-12), var(--sf-warning-50--alfa-24))` |
| `--sf-warning-container-strong` | `light-dark(var(--sf-warning-50--alfa-24), var(--sf-warning-90--alfa-24))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-success-container` | `light-dark(var(--sf-success-50--alfa-12), var(--sf-success-50--alfa-24))` |
| `--sf-success-container-strong` | `light-dark(var(--sf-success-50--alfa-24), var(--sf-success-90--alfa-24))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |
| `--sf-info-container` | `light-dark(var(--sf-info-50--alfa-12), var(--sf-info-50--alfa-24))` |
| `--sf-info-container-strong` | `light-dark(var(--sf-info-50--alfa-24), var(--sf-info-90--alfa-24))` |
| `--sf-hue-outline` | Definito dal tema |

## Utilizzo

### Come scegliere

| Obiettivo | Classe |
| :--- | :--- |
| Bordo discreto di una scheda, divisore | `border-outline-variant` |
| Bordo di un campo di input, contorno ben visibile | `border-outline` |
| Elemento selezionato, focus | `border-primary` |
| Errore, avviso, successo, informazione | `border-error`, `border-warning`, `border-success`, `border-info` |
| Bordo del colore del testo | `border-current` |
| Ritaglio intorno a un avatar su sfondo colorato | `border-surface-area`, `border-surface-page` |
| Bordo invisibile che mantiene le dimensioni | `border-transparent` |

Per rendere visibile il bordo, imposta anche lo [spessore del bordo](/it/utilities/border/border-width/). La classe `border` del core crea un bordo di 1 px di colore `outline-variant`. Una classe di colore permette di cambiarne la tinta.

```html
<div class="border border-primary radius-surface p-3">Piano selezionato</div>
<input class="border-1 border-outline hover:border-on-surface-variant focus:border-primary">
```

### Un bordo che lascia fermi gli elementi vicini

Se il bordo deve apparire solo in un determinato stato, impostalo inizialmente come trasparente. In questo modo l’elemento mantiene le sue dimensioni.

```html
<button class="border-2 border-transparent hover:border-primary">Piano</button>
```

## Limiti

- Questa famiglia non prevede prefissi di breakpoint. Gli stati disponibili sono `hover:`, `focus:` e `active:`.
- I lettori di schermo non rilevano lo stato dal colore del bordo. Associa il campo che contiene un errore al testo del messaggio.

## Vedi anche

- [Spessore del bordo](/it/utilities/border/border-width/)
- [Stile del bordo](/it/utilities/border/border-style/)
- [Arrotondamento degli angoli](/it/utilities/border/border-radius/)
- [Bordi](/it/guide/size-and-type/borders-and-radii/#bordi)
