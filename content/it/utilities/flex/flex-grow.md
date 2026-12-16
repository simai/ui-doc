---
title: "Espansione degli elementi flex"
description: "Stabilisci se un elemento flex può occupare lo spazio libero nel contenitore."
---

# Espansione degli elementi flex

Le classi `grow` e `grow-none` impostano `flex-grow`, che determina se l’elemento flex può espandersi lungo l’asse principale. Usa `grow` per assegnare a un elemento lo spazio lasciato libero dagli altri.

## Esempio

### grow e grow-none

L'etichetta sopra ogni esempio mostra quali elementi hanno la classe.

:::example {id="utilities/flex/flex-grow" label="grow e grow-none"}
:::

### Larghezza del viewport

Il prefisso applica la classe dalla larghezza indicata in poi. Ridimensiona il viewport: l’elemento centrale si espande da `md` in poi.

:::example {id="utilities/flex/flex-grow-responsive" label="grow-none md:grow"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `grow` | `flex-grow: 1` | — |
| `grow-none` | `flex-grow: 0` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:grow`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- `grow` consente all’elemento di occupare lo spazio libero. Se più elementi hanno `grow`, ciascuno riceve una quota uguale dello spazio aggiuntivo, oltre alla larghezza del proprio contenuto.
- `grow-none` mantiene la dimensione dell’elemento. È il comportamento predefinito. Usa questa classe per sostituire `grow` a un altro breakpoint.

### Campo e pulsante sulla stessa riga

```html
<div class="flex gap-1">
  <input class="grow" type="search" aria-label="Cerca">
  <button type="button">Cerca</button>
</div>
```

Per assegnare agli elementi la stessa larghezza indipendentemente dal contenuto usa [`flex-1`](/it/utilities/flex/flexibility/). Combina la possibilità di espandersi con una base flex pari a zero.

## Limiti

- Questa classe si applica solo ai figli diretti di un contenitore flex.
- `grow` non impone una larghezza massima. Aggiungi `max-w-*` per limitarla.

## Vedi anche

- [Proprietà abbreviata flex](/it/utilities/flex/flexibility/)
- [Contrazione degli elementi flex](/it/utilities/flex/flex-shrink/)
- [Dimensione iniziale degli elementi flex](/it/utilities/flex/flex-basis/)
