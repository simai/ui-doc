---
title: "Allineamento degli elementi su entrambi gli assi"
description: "Allinea in orizzontale e in verticale tutti gli elementi della griglia nelle rispettive celle con una sola classe."
---

# Allineamento degli elementi su entrambi gli assi

Le classi `items-*` impostano `place-items` assegnando lo stesso valore a `align-items` e `justify-items` per allineare ciascun elemento nella sua cella. Usa `items-center` per centrare il contenuto delle celle.

## Esempio

### Valori

Questa griglia ad altezza fissa ha tre colonne. L'etichetta sopra ogni esempio mostra la classe del contenitore.

:::example {id="utilities/grid-and-flexbox-utilities/place-items" label="items-start, items-center, items-end, items-stretch"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `items-start` | `align-items: start; justify-items: start; place-items: start` | — |
| `items-end` | `align-items: end; justify-items: end; place-items: end` | — |
| `items-center` | `align-items: center; justify-items: center; place-items: center` | — |
| `items-stretch` | `align-items: stretch; justify-items: stretch; place-items: stretch` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:items-start`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- `items-start`, `items-center` e `items-end` posizionano gli elementi all’inizio, al centro o alla fine delle celle su entrambi gli assi mantenendone le dimensioni.
- `items-stretch` estende gli elementi fino a riempire le celle. È il comportamento predefinito della griglia.

### Centrare le icone nelle celle

```html
<div class="grid grid-col-4 auto-rows-fr items-center gap-1">
  <img src="1.svg" alt="Prima">
  <img src="2.svg" alt="Seconda">
  <img src="3.svg" alt="Terza">
  <img src="4.svg" alt="Quarta">
</div>
```

Utilizzare le classi [`items-cross-*`](/it/utilities/grid-and-flexbox-utilities/align-items/) e [`items-main-*`](/it/utilities/grid-and-flexbox-utilities/justify-items/) per l'allineamento a singolo asse.

## Limiti

- Nei contenitori flex ha effetto solo l’allineamento sull’asse trasversale. `flex items-center` allinea gli elementi su quel lato come `items-cross-center`. Per posizionarli sull’asse principale usa le classi [`justify-*`](/it/utilities/grid-and-flexbox-utilities/justify-content/).

## Vedi anche

- [Allineamento degli elementi sull’asse trasversale](/it/utilities/grid-and-flexbox-utilities/align-items/)
- [Allineamento degli elementi della griglia sull’asse in linea](/it/utilities/grid-and-flexbox-utilities/justify-items/)
- [Allineamento di un elemento su entrambi gli assi](/it/utilities/grid-and-flexbox-utilities/place-self/)
