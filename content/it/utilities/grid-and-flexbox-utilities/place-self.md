---
title: "Allineamento di un elemento su entrambi gli assi"
description: "Allinea in orizzontale e in verticale un solo elemento della griglia nella sua cella con una sola classe."
---

# Allineamento di un elemento su entrambi gli assi

Le classi `self-*` impostano `place-self` assegnando lo stesso valore a `align-self` e `justify-self`. Permettono di posizionare un elemento nella cella indipendentemente da [`items-*`](/it/utilities/grid-and-flexbox-utilities/place-items/) sul contenitore, ad esempio in un angolo o al centro.

## Esempio

### Valori

La griglia ha una singola cella ad altezza fissa. L'etichetta sopra ogni esempio mostra la classe di elementi.

:::example {id="utilities/grid-and-flexbox-utilities/place-self" label="self-auto … self-stretch"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `self-auto` | `align-self: auto; justify-self: auto; place-self: auto` | — |
| `self-start` | `align-self: start; justify-self: start; place-self: start` | — |
| `self-end` | `align-self: end; justify-self: end; place-self: end` | — |
| `self-center` | `align-self: center; justify-self: center; place-self: center` | — |
| `self-stretch` | `align-self: stretch; justify-self: stretch; place-self: stretch` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:self-auto`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- `self-auto` segue l’impostazione di allineamento del contenitore. È il valore predefinito. Usalo per sostituire `self-*` a un altro breakpoint.
- `self-start`, `self-center` e `self-end` posizionano l’elemento all’inizio, al centro o alla fine su entrambi gli assi mantenendone le dimensioni.
- `self-stretch` estende l'elemento per riempire la sua cella.

### Etichetta nell’angolo di una scheda

```html
<div class="grid">
  <img class="row-start-1 col-start-1" src="photo.jpg" alt="Foto">
  <span class="row-start-1 col-start-1 self-start">Nuovo</span>
</div>
```

## Limiti

- Nei contenitori flex ha effetto solo la parte `align-self`. La classe allinea l’elemento sull’asse trasversale come [`self-cross-*`](/it/utilities/grid-and-flexbox-utilities/align-self/).
- Applicare la classe all'elemento stesso.

## Vedi anche

- [Allineamento degli elementi su entrambi gli assi](/it/utilities/grid-and-flexbox-utilities/place-items/)
- [Allineamento di un elemento sull’asse trasversale](/it/utilities/grid-and-flexbox-utilities/align-self/)
- [Allineamento di un elemento della griglia sull’asse in linea](/it/utilities/grid-and-flexbox-utilities/justify-self/)
