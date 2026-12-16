---
title: "Posizione del marcatore di elenco"
description: "Posiziona il marcatore di una voce di elenco all’esterno o all’interno dell’area di testo."
---

# Posizione del marcatore di elenco

Le classi posizionano il marcatore fuori dall’area del testo (`list-outside`) o al suo interno (`list-inside`). Usa `list-inside` per elenchi in colonne strette senza spazio a sinistra.

## Esempio

Lo sfondo evidenzia l’area dell’elenco. Con `list-inside` il marcatore occupa parte della prima riga e il testo che va a capo riparte sotto il marcatore.

:::example {id="utilities/typography/list-style-position" label="list-outside e list-inside"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `list-inside` | `list-style-position: inside` | — |
| `list-outside` | `list-style-position: outside` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

Per impostazione predefinita il marcatore è esterno e `ul` gli riserva spazio. Con `list-inside` puoi eliminare tale rientro:

```html
<ul class="list-inside p-0">
  <li>Voce in una colonna stretta</li>
</ul>
```

## Limitazioni

- Con `list-inside` le righe successive iniziano sotto il marcatore anziché sotto
  il testo. Per voci lunghe mantieni `list-outside`.
- La famiglia non prevede prefissi di larghezza o di stato.

## Vedi anche

- [Stile del marcatore di elenco](/it/utilities/typography/list-style-type/)
