---
title: "Ritorno a capo degli elementi flex"
description: "Permetti agli elementi flex di andare a capo quando lo spazio su una riga non basta."
---

# Ritorno a capo degli elementi flex

Le classi `flex-wrap`, `flex-wrap-reverse` e `flex-nowrap` impostano `flex-wrap`. Determinano se gli elementi flex restano su una sola riga o vanno a capo. Usa `flex-wrap` per gruppi che possono contenere un numero variabile di etichette, pulsanti o schede.

## Esempio

### Layout multilinea e su una sola riga

Sette elementi della stessa larghezza condividono un contenitore stretto. L’etichetta sopra ciascun esempio indica la classe del contenitore. Senza ritorno a capo, gli elementi superano la larghezza disponibile e il contenitore diventa scorrevole.

:::example {id="utilities/flex/flex-wrap" label="flex-nowrap, flex-wrap, flex-wrap-reverse"}
:::

### Larghezza del viewport

Il prefisso applica la classe dalla larghezza indicata in poi. Ridimensiona il viewport: sugli schermi stretti gli elementi vanno a capo; da `md` in poi rimangono sulla stessa riga.

:::example {id="utilities/flex/flex-wrap-responsive" label="flex-wrap md:flex-nowrap"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `flex-wrap` | `flex-wrap: wrap` | — |
| `flex-wrap-reverse` | `flex-wrap: wrap-reverse` | — |
| `flex-nowrap` | `flex-wrap: nowrap` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:flex-wrap`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- `flex-nowrap` mantiene gli elementi su una sola riga. È il comportamento predefinito dei contenitori flex. Gli elementi si restringono oppure, se non possono restringersi abbastanza, escono dai bordi.
- `flex-wrap` aggiunge le righe dopo la prima, verso il basso.
- `flex-wrap-reverse` aggiunge le righe dopo la prima, verso l’alto.

### Gruppo di etichette

```html
<ul class="flex flex-wrap gap-1">
  <li>Progettazione</li>
  <li>Sviluppo</li>
  <li>Documentazione</li>
</ul>
```

Usa le classi [`gap-*`](/it/utilities/grid-and-flexbox-utilities/gap/) per distanziare gli elementi e le righe. Usa [`content-cross-*`](/it/utilities/grid-and-flexbox-utilities/align-content/) per allineare le righe nel contenitore.

## Limiti

- Le classi di allineamento delle righe `content-cross-*` richiedono il ritorno a capo. Un contenitore senza ritorno a capo ha una sola riga da disporre.
- `flex-wrap-reverse` cambia l’ordine visivo. Il focus della tastiera e i lettori di schermo seguono l’ordine del markup.

## Vedi anche

- [Direzione flex](/it/utilities/flex/flex-direction/)
- [Dimensione iniziale degli elementi flex](/it/utilities/flex/flex-basis/)
- [Spaziatura tra gli elementi](/it/utilities/grid-and-flexbox-utilities/gap/)
