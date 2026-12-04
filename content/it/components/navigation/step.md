---
title: "Indicatore dei passaggi"
description: "Mostra le fasi di un processo lineare e indica quella in cui si trova l’utente."
profile: reference
---

# Indicatore dei passaggi

:badge[sf-steps]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

L’indicatore mostra a chi compila un ordine, pubblica un articolo o configura un progetto quali passaggi ha completato, quale è in corso e quali deve ancora affrontare. Usalo per almeno tre passaggi con un ordine stabile. Per sezioni consultabili in qualsiasi ordine usa le [schede](/it/components/navigation/tabs/). Per una sequenza di istruzioni nel testo, ad esempio «1. Apri le impostazioni. 2. Premi…», usa la [procedura](/it/components/content/procedure/): il suo numero ha lo stesso aspetto del marcatore, senza dover costruire l’istruzione con `sf-steps`.

## Esempio

:::example {id="components/step/overview" label="Passaggi per completare un ordine"}
:::

## Markup

Il componente smart [`sf-steps`](/it/smart/navigation/steps/) genera l’indicatore. Usando le classi, il server può produrre lo stesso markup. La struttura è `sf-steps` → elenco `ol.sf-steps-container` → passaggi `li.sf-step` → `sf-step-body` → marcatore `sf-step-marker` e `sf-step-content` con etichetta `sf-step-container`.

- La radice `sf-steps` specifica il tipo di marcatore (`sf-steps--marker-number` o `sf-steps--marker-dot`) e la disposizione (`sf-steps--layout-row`, `-column` o `-count`).
- L’elenco è un `ol` con `role="list"` e `aria-label` per il nome del processo.
- A ogni passaggio assegna lo stato `sf-step--state-<parola>`. Ai passaggi precedenti quello corrente aggiungi `sf-step--passed`: la linea che li segue assume il colore di avanzamento. Assegna `aria-current="step"` al passaggio corrente.
- Ogni passaggio disegna la linea che lo collega al successivo; non occorrono separatori aggiuntivi.
- Il marcatore è decorativo (`aria-hidden="true"`). Ripeti lo stato a parole in un `sr-only` all’interno dell’etichetta.

## Varianti

### Stato del passaggio

`sf-step--state-done`, `-current`, `-ahead`, `-error`, `-skipped`, `-running` • [riferimento](#classi)

La forma del marcatore distingue gli stati anche senza colore. Un passaggio completato è pieno e contiene un segno di spunta; quello corrente è pieno, circondato da un anello distanziato; quelli futuri hanno solo il contorno. Un errore mostra «!» nel colore di errore e un passaggio saltato usa il tratteggio. Durante l’esecuzione il componente smart disegna un indicatore di caricamento nel marcatore. Fino al passaggio corrente il collegamento è una linea di 2 px nel colore principale; dopo è una linea sottile.

:::example {id="components/step/stages" label="Completato, saltato, con errore, corrente e da iniziare"}
:::

### Marcatore

`sf-steps--marker-number`, `sf-steps--marker-dot` • [riferimento](#classi)

I passaggi sono numerati per impostazione predefinita. Usa il punto per uno stato semplice o una scheda compatta. Le forme restano le stesse: piena, piena con anello o vuota.

:::example {id="components/step/markers" label="Numero e punto"}
:::

### Disposizione

`sf-steps--layout-row`, `sf-steps--layout-column`, `sf-steps--layout-count` • [riferimento](#classi)

Una riga è adatta a un percorso di tre–sei passaggi con etichette brevi. Nella colonna, la seconda riga `sf-step-text` sotto l’etichetta può mostrare la data, l’ora o il motivo di un errore. Negli spazi stretti la variante con contatore mostra, ad esempio, «Passaggio 2 di 5 · Consegna» sopra la barra di avanzamento. Il componente smart sceglie la disposizione in funzione della larghezza (`layout="auto"`).

:::example {id="components/step/state-current" label="Colonna con una seconda riga"}
:::

Nella variante con contatore la radice contiene, sopra l’elenco, la parte `sf-steps-count`. La riga `sf-steps-count-line` indica la posizione («Passaggio 2 di 4 ·») e il nome del passaggio corrente; sotto compare una [barra di avanzamento](/it/components/feedback/progress-bar/) di dimensione 1/3. L’elenco dei passaggi è nascosto.

:::example {id="components/step/count" label="Passaggio 2 di 4"}
:::

### Dimensione

`sf-steps--size-1/2`, `sf-step--size-1/2` • [riferimento](#classi)

Dimensione 1 — di default, etichetta 24 px. `1/2` — per una panoplia sottile o schermo denso: etichetta 20 px e testo più piccolo. L'etichetta corrisponde al testo della sua riga, quindi in densità compatta e su telefono l'etichetta della dimensione 1 è anche 20 px. I classi vengono impostati sia sull'elemento radice che su ogni livello.

:::example {id="components/step/sizes" label="Dimensioni 1/2 e 1"}
:::

## Stati

### Stato disabilitato

`sf-step--disabled` attenua l’aspetto del passaggio. Aggiungi `aria-disabled="true"`.

:::example {id="components/step/state-disabled" label="Passaggi non disponibili"}
:::

### Navigazione tra i passaggi

Un passaggio a cui è possibile tornare è un pulsante nativo `button.sf-step-body.sf-step-control`: si evidenzia al passaggio del puntatore e mostra un anello quando riceve il focus da tastiera. Il passaggio corrente non è un pulsante.

:::example {id="components/step/state-focus" label="Pulsante per un passaggio completato"}
:::

## Accessibilità

- I passaggi formano un elenco ordinato `ol` con `aria-label`. Il passaggio corrente riceve `aria-current="step"`.
- Ripeti lo stato a parole in `sr-only` all’interno dell’etichetta: la forma decorativa del marcatore non lo comunica al lettore di schermo.
- L’indicatore integra il titolo della schermata e i pulsanti «Indietro» e «Avanti». Mantieni entrambi nella pagina.
- Scegliere il passo dalla tastiera e l'evento `sf-steps-change` fornisce il componente smart `sf-steps`.

## Classi

**`sf-steps`**

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-steps` |
| Parti | `sf-steps-container`, `sf-steps-count`, `sf-steps-count-label`, `sf-steps-count-line`, `sf-steps-count-position` |
| Modificatori | `sf-steps--auto`, `sf-steps--layout-column`, `sf-steps--layout-count`, `sf-steps--layout-row`, `sf-steps--marker-dot`, `sf-steps--marker-number` |
| Dimensioni | `sf-steps--size-1`, `sf-steps--size-1/2` |

**`sf-step`**

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-step` |
| Parti | `sf-step-body`, `sf-step-container`, `sf-step-content`, `sf-step-control`, `sf-step-marker`, `sf-step-text` |
| Modificatori | `sf-step--disabled`, `sf-step--passed`, `sf-step--state-ahead`, `sf-step--state-current`, `sf-step--state-done`, `sf-step--state-error`, `sf-step--state-running`, `sf-step--state-skipped` |
| Dimensioni | `sf-step--size-1`, `sf-step--size-1/2` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-steps`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-steps-gap` | L'intervallo tra due passi in una riga: il limite termina a una distanza prima del successivo segnale — uguale all'intervallo del passo dopo l’etichetta. | `var(--sf-space-1\/3)` |
| `--sf-steps-separator-color` | Linea tra due passi dopo quello attuale. | `var(--sf-outline-variant)` |
| `--sf-steps-step-color` | Etichetta e numero del passo successivo o saltato. | `var(--sf-on-surface-variant)` |
| `--sf-steps-step-border-color` | Contorno del markup vuota (passo avanti o saltato). | `var(--sf-outline)` |
| `--sf-steps-step-radius` | Raggio degli angoli del markup del passo. | `var(--sf-radius-circle)` |
| `--sf-steps-current-border-color` | Anello di segnalazione del passo attuale (2 px attraverso un margine di 2 px). | `var(--sf-steps-completed-icon-color, var(--sf-primary))` |
| `--sf-steps-completed-icon-color` | Colore del turno: segnali dei passi compiuti e del passo attuale e linea fino al passo attuale. | `var(--sf-primary)` |

```css
.sf-steps {
  --sf-steps-step-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-steps`, `.sf-step`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-step--dot` | `var(--sf-a8)` | `width`, `inline-size`, `height`, `block-size`, `--sf-step--marker-reach` |
| `--sf-step--font-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-step--icon` | `var(--sf-text-height-1/2)` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-step--line-height` | `var(--sf-text-height-1)` | `line-height`, `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block`, `top`, `inset-block-start`, `bottom`, `inset-block-end` |
| `--sf-step--marker` | `var(--sf-text-height-1)` | `width`, `inline-size`, `height`, `block-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `grid-template-columns`, `margin-top`, `margin-bottom`, `margin-block`, `top`, `inset-block-start`, `bottom`, `inset-block-end`, `inset-inline-start`, `--sf-step--marker-reach` |
| `--sf-step--marker-reach` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-steps--marker-number .sf-step`: `var(--sf-step--marker)` | `top`, `inset-block-start`, `bottom`, `inset-block-end` |
| `--sf-step--progress` | `var(--sf-steps-completed-icon-color, var(--sf-primary))` | `outline`, `border-color`, `background-color`, `color`, `--sf-icon--color` |
| `--sf-step--ring` | `calc(var(--sf-px) * 2)` | `gap`, `outline`, `outline-offset`, `border-width`, `padding-top`, `padding-bottom`, `padding-block`, `--sf-step--marker-reach` |
| `--sf-step--small-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-step--small-size` | `var(--sf-text-size-1/2)` | `font-size` |

## Vedi anche

- [Tabs ](/it/components/navigation/tabs/) 
- [Passa componente smart](/it/smart/navigation/steps/) 
