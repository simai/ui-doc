---
title: "Origine della trasformazione"
description: "Imposta il punto attorno al quale l’elemento ruota, cambia scala o si inclina: centro, lato o angolo."
---

# Origine della trasformazione

Le classi `origin-*` impostano `transform-origin`, il punto che resta fermo durante una rotazione, un ridimensionamento o un’inclinazione. Per impostazione predefinita è il centro dell’elemento. Cambialo per ruotare un elemento intorno a un angolo o per aprirlo a partire da un bordo, come un menu sotto un pulsante.

## Esempio

### Rotazione

Tutti gli elementi sono ruotati di 15° (`rotate-15`). Il tratteggio indica la posizione originale. L’etichetta identifica la classe che fissa il lato o l’angolo di rotazione.

:::example {id="utilities/transform/transform-origin" label="Punto di rotazione"}
:::

### Scala

Gli elementi vengono rimpiccioliti (`scale-1/4`) rispetto a punti diversi.

:::example {id="utilities/transform/transform-origin-scale" label="Origine del ridimensionamento"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `origin-center` | `transform-origin: center` | — |
| `origin-top` | `transform-origin: top` | — |
| `origin-top-inline-end` | `transform-origin: top right` | — |
| `origin-inline-end` | `transform-origin: right` | — |
| `origin-bottom-inline-end` | `transform-origin: bottom right` | — |
| `origin-bottom` | `transform-origin: bottom` | — |
| `origin-bottom-inline-start` | `transform-origin: bottom left` | — |
| `origin-inline-start` | `transform-origin: left` | — |
| `origin-top-inline-start` | `transform-origin: top left` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Utilizzo

### Scegliere il punto

| Classe | Punto |
| :--- | :--- |
| `origin-center` | Centro (valore predefinito) |
| `origin-top`, `origin-bottom` | Centro del lato superiore o inferiore |
| `origin-inline-start`, `origin-inline-end` | Centro del lato sinistro o destro |
| `origin-top-inline-start`, `origin-top-inline-end` | Angolo superiore sinistro o destro |
| `origin-bottom-inline-start`, `origin-bottom-inline-end` | Angolo inferiore sinistro o destro |

### Aprire un menu a partire dal pulsante

Per aprire un menu verso il basso a partire dal pulsante, imposta l’origine sul lato superiore:

```html
<div class="origin-top transition-transform scale-1/2">…</div>
```

## Limiti

- Le classi `inline-start` e `inline-end` indicano i lati fisici `left` e `right`. Rimangono gli stessi anche quando la scrittura procede da destra a sinistra.
- La sola origine non sposta l’elemento. Abbinala a una classe di rotazione, ridimensionamento o inclinazione.
- Questa famiglia non prevede prefissi per breakpoint o stati.

## Vedi anche

- [Rotazione](/it/utilities/transform/transform-rotate/)
- [Ridimensionamento](/it/utilities/transform/transform-scale/)
- [Inclinazione](/it/utilities/transform/transform-skew/)
