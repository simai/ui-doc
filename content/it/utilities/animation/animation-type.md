---
title: "Tipo di animazione"
description: "Fa comparire l’elemento con una dissolvenza o un ingresso laterale, una sola volta o in ciclo."
---

# Tipo di animazione

La classe `animation` fa comparire l’elemento con una dissolvenza quando il browser lo disegna. Le classi di direzione aggiungono un breve spostamento da sinistra, da destra o dal basso. La classe `infinite` ripete l’animazione senza interruzione. Usale per far comparire schede, notifiche o altri blocchi nella pagina.

## Esempio

### Direzione

Ogni esempio si ripete in ciclo per rendere visibile il movimento. L’etichetta indica la classe della direzione.

:::example {id="utilities/animation/animation-type" label="Dissolvenza e ingresso da tre direzioni"}
:::

### Una volta o in ciclo

Senza `infinite` l’animazione viene eseguita una volta, al primo rendering dell’elemento. Il pulsante «Ripeti» rimuove e riapplica la classe `animation` all’esempio a sinistra.

:::example {id="utilities/animation/animation-type-repeat" label="Animazione singola e in ciclo"}
:::

### Quando l’elemento entra nell’area visibile

Con `animation-on-view` l’animazione attende che sia visibile almeno il 15% dell’elemento e viene eseguita una sola volta. Scorri nell’area: le schede compaiono quando entrano nel riquadro.

:::example {id="utilities/animation/animation-on-view" label="Animazione all’ingresso nell’area visibile"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `animation` | `animation-name: sf-animation-fade; animation-duration: var(--sf-duration-normal); animation-timing-function: var(--sf-ease-enter); animation-fill-mode: both; (prefers-reduced-motion: reduce): animation-duration: 0.01ms; animation-iteration-count: 1` | — |
| `infinite` | `animation-iteration-count: infinite; (prefers-reduced-motion: reduce): animation-duration: 0.01ms; animation-iteration-count: 1` | — |
| `animation-on-view` (`.animation-on-view[data-sf-on-view=waiting]`) | `animation-play-state: paused; (prefers-reduced-motion: reduce): animation-play-state: running` | — |

Per i nomi precedenti delle classi di questo modulo e le relative sostituzioni, vedi [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-duration-normal` | `0.3S` |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` |
| `--sf-b0` | `0.625rem` |

## Utilizzo

### Classe base e direzione

`animation` imposta nome, durata, curva e modalità di riempimento dell’animazione. Le classi `animation-from-*` modificano soltanto il nome. Abbinale sempre alla classe base: senza di essa la durata è zero e l’elemento resta fermo.

```html
<div class="animation">Compare gradualmente</div>
<div class="animation animation-from-bottom">Sale dal basso</div>
```

Lo spostamento è breve: 10 px con `1rem = 16px` (token `--sf-b0`). Mentre raggiunge la posizione finale, l’elemento passa da trasparente a visibile.

### Durata

L’animazione dura in genere `--sf-duration-normal` (0,3 s). Per modificare la durata usa le classi di [durata dell’animazione](/it/utilities/animation/animation-duration/):

```html
<div class="animation animation-from-left animation-duration-slow">Lentamente</div>
```

### Ripetizione

`infinite` ripete l’animazione all’infinito. È utile per indicatori ed esempi. Evitalo sui contenuti da leggere, perché il movimento continuo distrae.

```html
<div class="animation infinite">Si ripete</div>
```

### Quando l’elemento entra nell’area visibile

Abbina `animation-on-view` a `animation` e, se necessario, a una classe di direzione. Il core del Framework avvia l’animazione quando è visibile almeno il 15% dell’elemento. Per un blocco molto alto basta che ne appaia il bordo. L’animazione viene eseguita una volta sola, anche se si torna indietro durante lo scorrimento. I blocchi inseriti successivamente attendono a loro volta di entrare nell’area visibile.

```html
<div class="animation animation-from-bottom animation-on-view">Compare durante lo scorrimento</div>
```

Senza JavaScript o con la preferenza di sistema per ridurre il movimento (`prefers-reduced-motion: reduce`), il blocco compare subito. Questa classe sostituisce `wow` delle versioni precedenti del Framework.

### Avviare l’animazione in seguito

L’animazione inizia quando si inserisce nel documento l’elemento con la classe o quando si applica la classe a un elemento esistente. Per avviarla in risposta a un’azione, aggiungi la classe da script. Per ripeterla, rimuovi la classe e riapplicala.

## Limiti

- Senza `animation-on-view` l’animazione non attende l’ingresso nell’area visibile. Un blocco più in basso nella pagina compare già durante il caricamento e l’utente non ne vede l’animazione.
- Le direzioni sono fisiche: `animation-from-left` entra da sinistra anche nella scrittura da destra a sinistra.
- A eccezione dell’attesa di `animation-on-view`, queste classi non tengono conto della preferenza di sistema per ridurre il movimento (`prefers-reduced-motion`). Se il movimento è puramente decorativo, disattivalo negli stili del progetto con la media query `prefers-reduced-motion: reduce`.
- Questa famiglia non prevede prefissi per breakpoint o stati.

## Vedi anche

- [Durata dell’animazione](/it/utilities/animation/animation-duration/)
- [Proprietà della transizione](/it/utilities/animation/animation-transition-property/)
- [Traslazione](/it/utilities/transform/transform-translate/)
