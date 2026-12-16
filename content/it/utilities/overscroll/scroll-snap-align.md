---
title: "Allineamento dei punti di aggancio"
description: "Imposta il bordo o il centro del contenitore a cui si allinea l’elemento quando termina lo scorrimento."
---

# Allineamento dei punti di aggancio

Le classi `snap-start`, `snap-center`, `snap-end` e `snap-align-none` impostano `scroll-snap-align`, il punto dell’elemento che si allinea al contenitore quando lo scorrimento si aggancia. Applicale agli elementi di un contenitore con un [tipo di aggancio](/it/utilities/overscroll/scroll-snap-type/).

## Esempio

Scorri gli elenchi in orizzontale e rilascia. L’etichetta indica la classe delle schede: ciascuna si ferma all’inizio, al centro o alla fine dell’elenco.

:::example {id="utilities/overscroll/scroll-snap-align" label="Inizio, centro e fine"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `snap-start` | `scroll-snap-align: start` | — |
| `snap-end` | `scroll-snap-align: end` | — |
| `snap-center` | `scroll-snap-align: center` | — |
| `snap-align-none` | `scroll-snap-align: none` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Utilizzo

### Scegliere l’allineamento

| Classe | Posizione della scheda all’arresto |
| :--- | :--- |
| `snap-start` | All’inizio del contenitore, per elenchi letti da sinistra a destra |
| `snap-center` | Al centro, per caroselli che mettono in evidenza una scheda alla volta |
| `snap-end` | Alla fine del contenitore |
| `snap-align-none` | Nessun aggancio, per escludere un singolo elemento dall’elenco |

```html
<div class="flex gap-2 overflow-auto snap-x snap-mandatory">
  <figure class="snap-center shrink-none w-f6">…</figure>
  <figure class="snap-center shrink-none w-f6">…</figure>
</div>
```

Lo spazio tra il bordo del contenitore e la scheda si regola con la [spaziatura interna](/it/utilities/overscroll/scroll-padding/) e il [margine](/it/utilities/overscroll/scroll-margin/) di scorrimento.

## Limiti

- Le classi hanno effetto solo se il contenitore ha un tipo di aggancio.
- `start` e `end` indicano bordi logici. In un elenco orizzontale con scrittura da destra a sinistra, l’inizio è a destra.
- Questa famiglia non prevede prefissi per breakpoint o stati.

## Vedi anche

- [Tipo di aggancio allo scorrimento](/it/utilities/overscroll/scroll-snap-type/)
- [Arresto sui punti di aggancio](/it/utilities/overscroll/scroll-snap-stop/)
