---
title: "Formattazione del testo"
description: "Visualizza il testo in maiuscolo, in minuscolo o con l’iniziale maiuscola per ogni parola."
---

# Formattazione del testo

Le classi cambiano le maiuscole e minuscole visualizzate, mantenendo invariato il testo nel markup. Usale per etichette, pulsanti e titoli di sezione che il progetto grafico prevede in maiuscolo.

## Esempio

L’etichetta sopra ogni esempio indica la classe applicata.

:::example {id="utilities/text-formatting/text-formatting-text" label="uppercase, lowercase, capitalize, normalcase"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `lowercase` | `text-transform: lowercase` | — |
| `uppercase` | `text-transform: uppercase` | — |
| `capitalize` | `text-transform: capitalize` | — |
| `normalcase` | `text-transform: none` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

Scrivi il testo nel markup con le normali maiuscole e minuscole, affidando alla classe la visualizzazione in maiuscolo. In questo modo si copia e si legge correttamente con gli screen reader. `normalcase` annulla una trasformazione impostata con una classe o ereditata dal genitore.

```html
<p class="uppercase tracking-wide text-1/2">Sezione</p>
<h2 class="uppercase">Titolo <span class="normalcase">iOS</span></h2>
```

Il testo maiuscolo appare più fitto. Per etichette brevi aumenta la spaziatura tra le lettere con `tracking-wide`.

## Limitazioni

- `capitalize` rende maiuscola l’iniziale di ogni parola, comprese le preposizioni. Le altre lettere mantengono il loro formato originale.
- Il risultato dipende dalla lingua. Imposta `lang` sul documento o sul blocco per applicare le regole corrette.
- I testi lunghi tutti in maiuscolo risultano più difficili da leggere. Limita questo stile alle etichette e ai titoli brevi.

## Vedi anche

- [Spaziatura delle lettere](/it/utilities/typography/letter-spacing/)
- [Variante del carattere (maiuscoletto)](/it/utilities/typography/font-variant/)
