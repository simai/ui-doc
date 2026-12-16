---
title: "Ordine"
description: "Modifica l’ordine visivo di un elemento flex o grid mantenendo l’ordine del markup."
---

# Ordine

Le classi `order-*` impostano `order`, che determina la posizione visiva di un elemento tra quelli adiacenti in un layout flex o grid. I numeri più bassi vengono prima. Le classi consentono di variare l’ordine a diversi breakpoint mantenendo l’ordine del markup.

## Esempio

### Ordine degli elementi

Gli elementi sono numerati secondo l’ordine del markup. Accanto a ciascun numero appare la classe applicata. Un elemento senza classe ha ordine `0`.

:::example {id="utilities/grid-and-flexbox-utilities/order" label="order-1 fino a order-last e order-none"}
:::

### Larghezza del viewport

Il prefisso applica la classe dalla larghezza indicata in poi. Ridimensiona il viewport: l’elemento 1 compare per ultimo sugli schermi stretti e per primo da `md` in poi.

:::example {id="utilities/grid-and-flexbox-utilities/order-responsive" label="order-last md:order-first"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `order-1` | `order: 1` | — |
| `order-2` | `order: 2` | — |
| `order-3` | `order: 3` | — |
| `order-4` | `order: 4` | — |
| `order-5` | `order: 5` | — |
| `order-6` | `order: 6` | — |
| `order-7` | `order: 7` | — |
| `order-8` | `order: 8` | — |
| `order-9` | `order: 9` | — |
| `order-10` | `order: 10` | — |
| `order-11` | `order: 11` | — |
| `order-12` | `order: 12` | — |
| `order-first` | `order: -9999` | — |
| `order-last` | `order: 9999` | — |
| `order-none` | `order: 0` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:order-1`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- Le classi da `order-1` a `order-12` impostano l’ordine rispetto agli elementi adiacenti. A parità di numero prevale l’ordine del markup.
- `order-first` colloca l’elemento al primo posto. `order-last` lo colloca all’ultimo.
- `order-none` ripristina l'ordine predefinito ( `0` ). Utilizzarlo per sovrascrivere `order-*` ad una larghezza di vista diversa.

### Immagine sotto il testo sui telefoni

```html
<div class="flex flex-col md:flex-row gap-2">
  <img class="order-last md:order-first" src="photo.jpg" alt="Foto">
  <p>Testo che appare prima sui telefoni</p>
</div>
```

## Limiti

- Le classi cambiano l’ordine visivo. Il focus della tastiera e i lettori di schermo seguono l’ordine del markup. Riordina i link e i campi del modulo nel markup.
- La classe si applica solo ai figli diretti di un contenitore flex o grid.

## Vedi anche

- [Direzione flex](/it/utilities/flex/flex-direction/)
- [Posizionamento automatico nella griglia](/it/utilities/grid/grid-auto-flow/)
