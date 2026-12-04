---
title: "Allineamento di un elemento sull’asse trasversale"
description: "Allinea un singolo elemento flex o grid sull’asse trasversale, indipendentemente dagli altri elementi."
---

# Allineamento di un elemento sull’asse trasversale

Le classi `self-cross-*` impostano `align-self` e posizionano un singolo elemento sull’asse trasversale, indipendentemente da [`items-cross-*`](/it/utilities/grid-and-flexbox-utilities/align-items/) sul contenitore. Per esempio, permettono di mettere un pulsante in fondo a una scheda o un’icona in un angolo superiore.

## Esempio

### Valori

Il contenitore usa `items-cross-stretch`. I due elementi esterni occupano tutta l’altezza, mentre quello centrale usa una propria classe di allineamento.

:::example {id="utilities/grid-and-flexbox-utilities/align-self" label="self-cross-auto … self-cross-baseline"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `self-cross-auto` | `align-self: auto` | — |
| `self-cross-start` | `align-self: start` | — |
| `self-cross-end` | `align-self: end` | — |
| `self-cross-center` | `align-self: center` | — |
| `self-cross-stretch` | `align-self: stretch` | — |
| `self-cross-baseline` | `align-self: baseline` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:self-cross-auto`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- `self-cross-auto` segue l'impostazione di allineamento del contenitore. Questo è il predefinito. Utilizzarlo per sovrascrivere `self-cross-*` ad una larghezza di vista diversa.
- `self-cross-start`, `self-cross-center` e `self-cross-end` posizionano l’elemento all’inizio, al centro o alla fine mantenendone l’altezza.
- `self-cross-stretch` estende l'elemento per riempire l'altezza della linea.
- `self-cross-baseline` allinea la linea di base del testo dell’elemento con quella degli elementi adiacenti che usano lo stesso tipo di allineamento.

### Pulsante a dimensione invariata

```html
<div class="flex gap-2">
  <p>Descrizione lunga che si estende su più linee.</p>
  <button class="self-cross-start" type="button">Scopri di più</button>
</div>
```

## Limiti

- La classe si applica ai figli diretti di un contenitore flex o grid.
- Con [`flex-col`](/it/utilities/flex/flex-direction/), l'asse è orizzontale e la classe allinea l'elemento attraverso la larghezza.

## Vedi anche

- [Allineamento degli elementi sull’asse trasversale](/it/utilities/grid-and-flexbox-utilities/align-items/)
- [Allineamento di un elemento della griglia sull’asse in linea](/it/utilities/grid-and-flexbox-utilities/justify-self/)
- [Allineamento di un elemento su entrambi gli assi](/it/utilities/grid-and-flexbox-utilities/place-self/)
