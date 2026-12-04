---
title: "Procedura"
description: "Presenta una sequenza verticale di passaggi numerati. Ogni passaggio può contenere testo, immagini o altri blocchi."
profile: reference
---

# Procedura

:badge[sf-procedure]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Una procedura presenta in ordine, dall’alto verso il basso, le azioni per installare, configurare o migrare qualcosa. Ogni passaggio può contenere paragrafi, elenchi e codice. Sulla prima riga il numero appare in un cerchio, collegato con una linea al passaggio successivo. Il componente usa un contatore CSS per i numeri e uno pseudoelemento per la linea. Non richiede JavaScript.

## Esempio

:::example {id="components/procedure/overview" label="Passi completati"}
:::

## Markup

L’esempio mostra il markup minimo: `<ol class="sf-procedure">` contiene un `<li class="sf-procedure-step">` per ogni passaggio, con `sf-procedure-title` e `sf-procedure-content`.

- `.sf-procedure` è un elenco HTML `ol`. Il componente nasconde i marcatori nativi e numera i passaggi a partire da 1.
- Ogni `.sf-procedure-step` usa il proprio elemento `li`. La prima colonna contiene il numero, la seconda il titolo e il contenuto.
- `.sf-procedure-title` — breve intestazione del passo al centro del marker. Non è obbligatoria: in assenza di essa, la prima riga del contenuto appare accanto al marker.
- `.sf-procedure-content` — blocchi dei passi disposti in colonna con spazio testuale; i margini esterni vengono rimossi.

La linea termina dove inizia il passo successivo, quindi i marker dei passi di qualsiasi altezza rimangono collegati.

Per indicare la schermata corrente di un processo usa [`sf-steps`](/it/components/navigation/step/). I passaggi di una procedura fanno parte del testo da leggere. Il numero ha l’aspetto di `sf-steps`, un cerchio vuoto alto quanto una riga di testo (24 px, oppure 20 px su telefono e in modalità compatta).

Il blocco `content.steps` usa questo componente. `props.current` contrassegna come completati i passaggi precedenti e indica quello corrente. `props.layout` accetta `timeline` o `list`. Vedi [Blocchi di contenuto](/it/guide/layouts/content-and-data/content-types/).

## Varianti

### Senza linea

`sf-procedure--list` • [riferimento](#classi)

`sf-procedure--list` elimina la linea — per una lista breve.

:::example {id="components/procedure/list" label="Elenco breve dei passaggi"}
:::

## Stati

Una procedura guidata può indicare l’avanzamento. `sf-procedure-step--complete` colora l’indicatore del passaggio completato con il colore primario e `sf-procedure-step--current` evidenzia il contorno del passaggio corrente. Senza queste classi gli indicatori sono neutri.

:::example {id="components/procedure/states" label="Passo eseguito, passo attuale e passo successivo"}
:::

## Accessibilità

Segnala il passaggio corrente anche con `aria-current="step"` perché i lettori di schermo possano identificarlo. In modalità colori forzati, i contorni degli indicatori e la linea usano `CanvasText`.
## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-procedure` |
| Parti | `sf-procedure-content`, `sf-procedure-step`, `sf-procedure-step--complete`, `sf-procedure-step--current`, `sf-procedure-title` |
| Modificatori | `sf-procedure--list` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-procedure`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-procedure-marker-background-color` | Sfondo dell’indicatore del passaggio. Normalmente è trasparente, come il cerchio di sf-steps, e cambia per i passaggi completati e quello corrente. Il vecchio nome --sf-procedure-marker-background è supportato come ripiego fino al 1º gennaio 2027. | `transparent` |
| `--sf-procedure-marker-color` | Numero nel marker del passo successivo; colore del suggerimento, come quello del marker sf-steps. Il passo completato disegna una spunta, il passo attuale disegna il proprio numero in colore on-primary. | `var(--sf-on-surface-variant)` |
| `--sf-procedure-line-color` | Colore della linea dal marker al successivo. | `var(--sf-outline-variant)` |
| `--sf-procedure-line-width` | Spessore della linea tra i marker. | `var(--sf-px)` |
| `--sf-procedure-gap` | Intervallo tra i passi. | `var(--sf-content--space-related)` |
| `--sf-procedure-indent` | Spazio tra il marker e il contenuto del passo: 12 su qualsiasi larghezza e densità, come dal marker alla etichetta sf-steps. | `calc(var(--sf-a8) + var(--sf-procedure--ring) * 2)` |

```css
.sf-procedure {
  --sf-procedure-marker-background-color: transparent;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-procedure`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-procedure--check` | `var(--sf-px)` | `background-image` |
| `--sf-procedure--gap` | `var(--sf-procedure-gap, var(--sf-content--space-related))` | `gap`, `bottom`, `inset-block-end` |
| `--sf-procedure--line-width` | `var(--sf-procedure-line-width, var(--sf-px))` | `inset-inline-start`, `width`, `inline-size` |
| `--sf-procedure--marker-size` | `var(--sf-text-height-1)` | `grid-template-columns`, `width`, `inline-size`, `height`, `block-size`, `top`, `inset-block-start`, `inset-inline-start`, `min-height`, `min-block-size`, `padding-top`, `padding-block-start` |
| `--sf-procedure--ring` | `calc(var(--sf-px) * 2)` | `grid-column-gap`, `-moz-column-gap`, `column-gap`, `outline`, `outline-offset`, `top`, `inset-block-start`, `bottom`, `inset-block-end` |
