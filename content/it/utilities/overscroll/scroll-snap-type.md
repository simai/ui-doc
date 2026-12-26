---
title: "Tipo di aggancio allo scorrimento"
description: "Attiva l’aggancio di scorrimento sul contenitore, scegliendo l’asse e quanto strettamente lo scorrimento deve fermarsi sui singoli elementi."
---

# Tipo di aggancio allo scorrimento

Le classi `snap-x`, `snap-y`, `snap-both`, `snap-mandatory`, `snap-proximity` e `snap-none` impostano `scroll-snap-type`, l’aggancio dello scorrimento del contenitore ai suoi elementi. Usale per caroselli, gallerie e sequenze guidate che devono fermarsi su un elemento intero.

## Esempio

### Obbligatorietà dell’aggancio

Scorri gli elenchi in orizzontale e rilascia tra due schede. Con `snap-mandatory` si raggiunge sempre una scheda. Con `snap-proximity` avviene solo se è vicina. Con `snap-none` si può restare in qualsiasi posizione. Le schede usano `snap-start`.

:::example {id="utilities/overscroll/scroll-snap-type" label="Aggancio obbligatorio, per prossimità o disattivato"}
:::

### Asse verticale

`snap-y` attiva l’aggancio verticale. Scorri l’elenco e rilascia vicino all’inizio di una voce.

:::example {id="utilities/overscroll/scroll-snap-type-axis" label="Aggancio verticale"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `snap-x` | `scroll-snap-type: x var(--sf-snap-strictness, proximity)` | — |
| `snap-y` | `scroll-snap-type: y var(--sf-snap-strictness, proximity)` | — |
| `snap-both` | `scroll-snap-type: both var(--sf-snap-strictness, proximity)` | — |
| `snap-mandatory` | `--sf-snap-strictness: mandatory` | — |
| `snap-proximity` | `--sf-snap-strictness: proximity` | — |
| `snap-none` | `scroll-snap-type: none` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Utilizzo

### Contenitore ed elementi

Imposta il tipo di aggancio sul contenitore scorrevole e il punto su ciascun elemento con le classi di [allineamento](/it/utilities/overscroll/scroll-snap-align/). Se gli elementi non hanno una classe di allineamento, non si agganciano.

```html
<div class="flex gap-2 overflow-auto snap-x snap-mandatory">
  <div class="snap-start shrink-none w-f4">…</div>
  <div class="snap-start shrink-none w-f4">…</div>
</div>
```

### Scegliere l’asse e la modalità

| Classe | Quando usarla |
| :--- | :--- |
| `snap-x` | Elenco orizzontale. Si usa il comportamento predefinito del browser: aggancio per prossimità. |
| `snap-y` | Elenco verticale o diapositive a schermo intero |
| `snap-both` | Area che scorre in entrambe le direzioni |
| `snap-mandatory` | Elenco orizzontale che si ferma sempre su un elemento |
| `snap-proximity` | Elenco orizzontale che si aggancia solo in prossimità di un elemento |
| `snap-none` | Disattiva l’aggancio |

## Limiti

- `snap-mandatory` e `snap-proximity` impostano già l’asse, che è sempre `x`. Evita di combinarle con `snap-y` o `snap-both`: l’asse verrebbe sostituito da quello orizzontale. Per l’aggancio verticale obbligatorio imposta `scroll-snap-type: y mandatory` nel CSS del progetto.
- Questa famiglia non prevede prefissi per breakpoint o stati.

## Vedi anche

- [Allineamento dei punti di aggancio](/it/utilities/overscroll/scroll-snap-align/)
- [Arresto sui punti di aggancio](/it/utilities/overscroll/scroll-snap-stop/)
- [Spaziatura interna di scorrimento](/it/utilities/overscroll/scroll-padding/)
