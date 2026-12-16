---
title: "Stile del marcatore di elenco"
description: "Usa punti, numeri o nessun marcatore per le voci di un elenco."
---

# Stile del marcatore di elenco

Le classi scelgono il tipo di marcatore: un punto (`list-disc`), un numero (`list-decimal`) oppure nessun marcatore (`list-none`). Usa `list-none` per elenchi presentati come menu, tag o schede.

## Esempio

La classe cambia il marcatore indipendentemente dal tag. L’esempio mostra un `ol` con punti e un `ul` con numeri.

:::example {id="utilities/typography/list-style-type" label="list-disc, list-decimal, list-none"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `list-none` | `list-style-type: none` | — |
| `list-disc` | `list-style-type: disc` | — |
| `list-decimal` | `list-style-type: decimal` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

Scegli il tag in base al significato: `ol` se l’ordine è importante, `ul` negli altri casi. La classe modifica solo l’aspetto del marcatore.

```html
<ul class="list-none p-0 flex gap-2">
  <li>Home</li>
  <li>Catalogo</li>
</ul>
```

`list-none` conserva il rientro riservato al marcatore. Per rimuoverlo usa `p-0`.

## Limitazioni

- Safari con VoiceOver non annuncia come elenco una lista con `list-style-type: none`. Se questa informazione è importante, aggiungi `role="list"` a `ul` o `ol`.
- La famiglia non prevede prefissi di larghezza o di stato.

## Vedi anche

- [Posizione del marcatore di elenco](/it/utilities/typography/list-style-position/)
