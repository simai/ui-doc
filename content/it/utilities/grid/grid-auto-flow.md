---
title: "Posizionamento automatico nella griglia"
description: "Disponi automaticamente gli elementi della griglia per righe o colonne, eventualmente riempiendo i vuoti."
---

# Posizionamento automatico nella griglia

Le classi `grid-flow-*` impostano `grid-auto-flow`. La proprietà determina in quale direzione la griglia dispone gli elementi privi di una posizione esplicita e se riempie gli spazi vuoti. Usale per disporre gli elementi in colonne o per accostare schede di larghezze diverse.

## Esempio

### Righe e colonne

Con `grid-flow-row` gli elementi riempiono una riga prima di passare alla successiva. Con `grid-flow-col` riempiono una colonna dall’alto verso il basso, come mostra questa griglia di due righe.

:::example {id="utilities/grid/grid-auto-flow" label="grid-flow-row e grid-flow-col"}
:::

### Riempire gli spazi vuoti

Gli elementi 2 e 3 occupano più colonne. Senza il posizionamento denso restano celle vuote. Con `grid-flow-row-dense` gli elementi successivi riempiono gli spazi liberi e l’ordine visivo cambia.

:::example {id="utilities/grid/grid-auto-flow-dense" label="grid-flow-row e grid-flow-row-dense"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `grid-flow-row` | `grid-auto-flow: row` | — |
| `grid-flow-col` | `grid-auto-flow: column` | — |
| `grid-flow-row-dense` | `grid-auto-flow: row dense` | — |
| `grid-flow-col-dense` | `grid-auto-flow: column dense` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:grid-flow-row`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- `grid-flow-row` dispone gli elementi per righe. È il comportamento predefinito della griglia. Usa la classe per ripristinarlo a un altro breakpoint.
- `grid-flow-col` dispone gli elementi per colonna. Imposta il numero di righe con [`grid-row-*`](/it/utilities/grid/grid-template-rows/), altrimenti tutti gli elementi appariranno su una sola riga.
- `grid-flow-row-dense` e `grid-flow-col-dense` si comportano allo stesso modo, ma gli elementi successivi riempiono gli spazi vuoti lasciati da quelli più larghi.

### Galleria compatta

```html
<div class="grid grid-col-4 grid-flow-row-dense gap-2">
  <figure class="col-span-2">Foto larga</figure>
  <figure class="col-span-3">Panorama</figure>
  <figure>Fotografia</figure>
  <figure>Fotografia</figure>
</div>
```

## Limiti

- Con il posizionamento denso l’ordine visivo può differire da quello del markup, seguito dal focus della tastiera e dai lettori di schermo. Evitalo quando l’ordine è importante, ad esempio negli elenchi di link, nei moduli e nelle sequenze di passaggi.

## Vedi anche

- [Definizione delle colonne della griglia](/it/utilities/grid/grid-template-columns/)
- [Definizione delle righe della griglia](/it/utilities/grid/grid-template-rows/)
- [Larghezza delle colonne implicite della griglia](/it/utilities/grid/grid-auto-columns/)
