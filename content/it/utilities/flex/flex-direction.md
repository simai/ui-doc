---
title: "Direzione flex"
description: "Disponi gli elementi flex in riga o in colonna, nell’ordine del markup o in ordine inverso."
---

# Direzione flex

Le classi `flex-row` e `flex-col` impostano `flex-direction` e orientano l’asse principale del contenitore flex in riga o in colonna. Le varianti con `-reverse` invertono l’ordine degli elementi. Combinale con [`flex`](/it/utilities/layout/display/) per impostare la direzione o cambiarla a un determinato breakpoint.

## Esempio

### Riga e colonna

I tre elementi mantengono lo stesso ordine nel markup in ogni esempio. L’etichetta sopra l’esempio indica la classe del contenitore.

:::example {id="utilities/flex/flex-direction" label="flex-row, flex-row-reverse, flex-col, flex-col-reverse"}
:::

### Larghezza del viewport

Il prefisso applica la classe dalla larghezza indicata in poi. Ridimensiona il viewport: gli elementi si dispongono in colonna sugli schermi stretti e in riga da `md` in poi.

:::example {id="utilities/flex/flex-direction-responsive" label="flex-col md:flex-row"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `flex-row` | `flex-direction: row` | — |
| `flex-col` | `flex-direction: column` | — |
| `flex-row-reverse` | `flex-direction: row-reverse` | — |
| `flex-col-reverse` | `flex-direction: column-reverse` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:flex-row`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- `flex-row` è la direzione predefinita di un contenitore flex. Usala per ripristinare la disposizione in riga dopo `flex-col` a un altro breakpoint.
- `flex-col` dispone gli elementi in verticale, come in un modulo, un menu o un elenco di schede su un telefono.
- `flex-row-reverse` e `flex-col-reverse` invertono l’ordine visivo degli elementi. L’ordine del markup rimane invariato.

### Una colonna sui telefoni, una riga sugli schermi più larghi

```html
<div class="flex flex-col md:flex-row gap-2">
  <aside class="md:basis-1/4">Filtri</aside>
  <main class="md:basis-3/4">Elenco</main>
</div>
```

La direzione influisce anche sulle altre classi. Con `flex-col`, le classi [`justify-*`](/it/utilities/grid-and-flexbox-utilities/justify-content/) allineano gli elementi in verticale e le classi [`items-cross-*`](/it/utilities/grid-and-flexbox-utilities/align-items/) li allineano in orizzontale.

## Limiti

- `flex-row` segue la direzione di scrittura. Con `dir="rtl"` una riga procede da destra verso sinistra, mentre con `flex-row-reverse` procede da sinistra verso destra.
- Le varianti con `-reverse` cambiano l’ordine visivo. Il focus della tastiera e i lettori di schermo seguono l’ordine del markup. Se l’ordine ha valore semantico, modifica il markup.

## Vedi anche

- [Visualizzazione](/it/utilities/layout/display/)
- [Ritorno a capo degli elementi flex](/it/utilities/flex/flex-wrap/)
- [Ordine](/it/utilities/grid-and-flexbox-utilities/order/)
- [Allineamento del contenuto sull’asse principale](/it/utilities/grid-and-flexbox-utilities/justify-content/)
