---
title: "Anello di avanzamento"
description: "Mostra la frazione completata in un anello delle stesse dimensioni di un controllo, usando solo classi CSS."
profile: reference
---

# Anello di avanzamento

:badge[sf-progress-ring]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

L’anello rappresenta un valore da 0 a 100 in un’area della dimensione di un controllo, ad esempio in una barra degli strumenti, nella riga di un elenco o attorno a un avatar. Il componente usa solo CSS: imposta il valore con una variabile sul blocco. Se il valore cambia nel tempo, l’[anello di avanzamento smart](/it/smart/feedback/progress-ring/) genera lo stesso markup e tiene aggiornati valore, ruolo e nome. Per un’attività lunga nel corpo della pagina è adatta una [barra di avanzamento](/it/components/feedback/progress-bar/).

## Esempio

:::example {id="components/progress-ring/basic" label="Anello con percentuale"}
:::

## Markup

```html
<div class="sf-progress-ring sf-progress-ring--size-2" style="--sf-progress-ring--value: 62">
  <span class="sf-progress-ring-indicator" role="progressbar" aria-label="Caricamento dei file"
        aria-valuemin="0" aria-valuemax="100" aria-valuenow="62"></span>
  <span class="sf-progress-ring-content" aria-hidden="true">62&nbsp;%</span>
</div>
```

- `sf-progress-ring` delimita l’anello. La variabile `--sf-progress-ring--value` ne imposta il valore, un numero da 0 a 100.
- `sf-progress-ring-indicator` contiene la pista e l’arco riempito. Assegna a questo elemento ruolo, valore e nome accessibile.
- `sf-progress-ring-content` contiene una percentuale o un’immagine. Nascondi la percentuale al lettore di schermo perché l’anello comunica già il valore. Separa numero e simbolo con uno spazio unificatore, ad esempio «62 %».
- Per valori lunghi come «100 %» usa `sf-progress-ring-content--long` per ridurre il testo di un livello.
- Quando il valore cambia, la pagina deve aggiornare sia la variabile sia `aria-valuenow`.

## Varianti

### Dimensione

`sf-progress-ring--size-1/4` … `sf-progress-ring--size-3` • [riferimento](#classi)

Ogni livello occupa lo stesso spazio di un avatar della dimensione corrispondente. L’anello si allinea così con avatar e pulsanti icona. La percentuale centrale compare dalla dimensione `2`. Ai livelli inferiori il centro rimane vuoto e il valore viene comunicato dal nome accessibile.

:::example {id="components/progress-ring/sizes" label="Sei livelli di dimensione"}
:::

### Stato

`sf-progress-ring--neutral`, `--info`, `--success`, `--warning`, `--error` • [riferimento](#classi)

Lo stato determina il colore dell’arco secondo i colori di stato comuni. Senza stato l’arco usa il colore principale del tema. L’anello non ricava lo stato dal valore. La pagina deve applicare eventuali soglie, ad esempio un avviso dall’80%.

:::example {id="components/progress-ring/status" label="Senza stato e cinque stati"}
:::

## Stati

### Valore sconosciuto

`sf-progress-ring--indeterminate` • [riferimento](#classi)

Se il valore è sconosciuto, un arco ruota sulla pista. Ometti `aria-valuenow` e la percentuale centrale. Con la riduzione del movimento attiva, la pista rimane ferma e uniformemente colorata.

:::example {id="components/progress-ring/indeterminate" label="Preparazione del report"}
:::

## Utilizzo

### Avatar al centro

Un anello intorno all’avatar può indicare la quota occupata o il completamento del profilo senza spostare l’immagine. Un avatar di un livello più piccolo (`sf-avatar--size-1` in un anello `2`) lascia 2 px di spazio dal bordo. Per una misura compresa tra limiti noti, come lo spazio occupato, usa il ruolo `meter` invece di `progressbar`.

:::example {id="components/progress-ring/avatar" label="Avatar e quota utilizzata"}
:::

## Accessibilità

- Su `sf-progress-ring-indicator` imposta il ruolo `progressbar` per l’avanzamento di un’attività o `meter` per una quantità entro limiti noti, insieme a `aria-valuemin="0"`, `aria-valuemax="100"` e al valore corrente `aria-valuenow`. Se il valore è sconosciuto, ometti `aria-valuenow`.
- Assegna un nome con `aria-label`, ad esempio «Caricamento file», oppure collega un’etichetta visibile tramite `aria-labelledby`. Usa `aria-valuetext` per esprimere il valore in parole, come «3 file su 5».
- Nascondi la percentuale centrale al lettore di schermo con `aria-hidden="true"` per evitare un doppio annuncio.
- Annuncia separatamente la conclusione o l’errore con un messaggio e `role="status"`. Il lettore di schermo non annuncia ogni cambiamento di valore.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-progress-ring` |
| Parti | `sf-progress-ring-content`, `sf-progress-ring-content--long`, `sf-progress-ring-indicator` |
| Modificatori | `sf-progress-ring--error`, `sf-progress-ring--indeterminate`, `sf-progress-ring--info`, `sf-progress-ring--neutral`, `sf-progress-ring--success`, `sf-progress-ring--warning` |
| Dimensioni | `sf-progress-ring--size-1`, `sf-progress-ring--size-1/2`, `sf-progress-ring--size-1/3`, `sf-progress-ring--size-1/4`, `sf-progress-ring--size-2`, `sf-progress-ring--size-3` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-progress-ring`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-progress-ring-size` | Dimensione dell’anello. Se omessa, corrisponde all’altezza del controllo di pari livello. | `var(--sf-ui-1--control-height)`; dipende dalla dimensione |
| `--sf-progress-ring-line-width` | Spessore della linea. Accetta anche zero senza unità. | `var(--sf-a2)` |
| `--sf-progress-ring-gap` | Distanza tra la linea e il contenuto centrale. Accetta anche zero senza unità. | `var(--sf-a2)` |
| `--sf-progress-ring-fill-color` | Colore dell’arco riempito. Se omesso, dipende dallo stato. | `var(--sf-primary)`; dipende dallo stato |
| `--sf-progress-ring-track-color` | Colore della pista sotto il segmento riempito. | `var(--sf-surface-container)` |
| `--sf-progress-ring-color` | Colore della percentuale centrale. | `var(--sf-on-surface)` |

```css
.sf-progress-ring {
  --sf-progress-ring-size: var(--sf-ui-1--control-height);
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-progress-ring`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-progress-ring--content-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-progress-ring .sf-progress-ring-content`: `calc(var(--sf-progress-ring--size) - 2 * (var(--sf-progress-ring--line-width) + var(--sf-progress-ring--gap)))` | `width`, `inline-size`, `height`, `block-size`, `font-size`, `line-height`, `max-width`, `max-inline-size` |
| `--sf-progress-ring--fill` | `var(--sf-progress-ring-fill-color, var(--sf-primary))` | `background` |
| `--sf-progress-ring--font-size` | `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-progress-ring--gap` | `var(--sf-progress-ring-gap, var(--sf-a2))` | `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--line-width` | `var(--sf-progress-ring-line-width, var(--sf-progress-ring--step-line-width))` | `mask`, `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
 | `--sf-progress-ring--point-inset` | non definita; definisce modificatori, ad esempio `.sf-progress-ring .sf-progress-ring-content > sf-avatar .sf-online-indicator`: `calc(
      (var(--sf-progress-ring--size) / 2 - var(--sf-progress-ring--line-width) - var(--sf-progress-ring--gap))
      - (var(--sf-progress-ring--size) / 2 - var(--sf-progress-ring--line-width) / 2) * sin(45deg)
      - var(--sf-online-indicator--width) / 2
    )` | `bottom`, `inset-block-end`, `inset-inline-end` |
| `--sf-progress-ring--size` | `var(--sf-progress-ring-size, var(--sf-progress-ring--step-size))` | `width`, `inline-size`, `height`, `block-size`, `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--step-line-width` | `var(--sf-a2)` | `--sf-progress-ring--line-width` |
| `--sf-progress-ring--step-size` | `var(--sf-ui-1--control-height)` | `--sf-progress-ring--size` |
| `--sf-progress-ring--track` | `var(--sf-progress-ring-track-color, var(--sf-surface-container))` | `background` |
| `--sf-progress-ring--value` | `var(--sf-progress-ring-value, 0)` | `background` |

## Vedi anche

- [Corso intelligente dell'anello di progresso](/it/smart/feedback/progress-ring/) 
- [Barra di avanzamento](/it/components/feedback/progress-bar/) 
- [Spinner](/it/components/feedback/spinner/) 
- [Avatar](/it/components/content/avatars/) 
