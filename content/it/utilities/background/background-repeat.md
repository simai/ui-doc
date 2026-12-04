---
title: "Ripetizione dello sfondo"
description: "Stabilisce se ripetere l’immagine di sfondo e lungo quali assi."
---

# Ripetizione dello sfondo

Le classi `bg-repeat*` impostano `background-repeat`. Lo sfondo può ripetersi in orizzontale, in verticale o in entrambe le direzioni, oppure apparire una sola volta. Usale per trame a tessere e immagini singole.

## Esempio

La stessa tessera con modalità di ripetizione diverse. Poiché la larghezza del riquadro non è un multiplo della tessera, `bg-repeat` taglia le tessere ai bordi, `bg-repeat-space` distribuisce tessere intere lasciando spazi e `bg-repeat-round` le ridimensiona.

:::example {id="utilities/background/background-repeat" label="Classi di ripetizione"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `bg-repeat` | `background-repeat: repeat` | — |
| `bg-repeat-none` | `background-repeat: no-repeat` | — |
| `bg-repeat-x` | `background-repeat: repeat-x` | — |
| `bg-repeat-y` | `background-repeat: repeat-y` | — |
| `bg-repeat-round` | `background-repeat: round` | — |
| `bg-repeat-space` | `background-repeat: space` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): breakpoint `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nessun prefisso di stato. Esempio: `sm:bg-repeat`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Utilizzo

### Come scegliere

| Classe | Disposizione dell’immagine |
| :--- | :--- |
| `bg-repeat` | Su entrambi gli assi, con le tessere ai bordi ritagliate. È l’impostazione predefinita del browser |
| `bg-repeat-x` | Un’unica fila in orizzontale |
| `bg-repeat-y` | Un’unica colonna in verticale |
| `bg-repeat-none` | Una sola immagine senza ripetizione |
| `bg-repeat-space` | Tessere intere a distanze uguali |
| `bg-repeat-round` | Tessere intere ridimensionate per riempire l’elemento |

### Immagine singola

Per un’illustrazione o un’icona combina `bg-repeat-none` con la posizione e la dimensione:

```html
<div class="bg-repeat-none bg-center bg-contain h-f0"
     style="background-image: url(/images/empty-state.svg)"></div>
```

Con un prefisso di larghezza la classe si applica dalla soglia indicata in poi, per esempio `md:bg-repeat-none`.

## Limiti

- Se l’immagine supera le dimensioni dell’elemento, `bg-repeat` e `bg-repeat-space` mostrano una sola tessera ritagliata.
- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Dimensione dello sfondo](/it/utilities/background/background-size/)
- [Posizione dello sfondo](/it/utilities/background/background-position/)
- [Motivo di sfondo](/it/utilities/background/background-pattern/)
