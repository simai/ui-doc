---
title: "Stile del carattere"
description: "Applica il corsivo o lo rimuove, per esempio da un elemento em."
---

# Stile del carattere

La classe `italic` mostra il testo in corsivo, `italic-none` ripristina il tondo. Usale quando il corsivo ha una funzione puramente visiva.

## Esempio

`italic-none` rimuove il corsivo che il browser applica al tag `em`.

:::example {id="utilities/typography/font-style" label="italic e italic-none"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `italic` | `font-style: italic` | — |
| `italic-none` | `font-style: normal` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

Per esprimere enfasi usa `<em>`. Il browser lo mostra in corsivo e gli screen reader possono riconoscerne il significato. Riserva le classi
alla presentazione:

```html
<p class="italic color-on-surface-variant">Didascalia dell’illustrazione</p>
<em class="italic-none weight-bold">Enfasi in grassetto anziché in corsivo</em>
```

## Limitazioni

- Se un carattere non dispone di un corsivo, il browser inclina artificialmente il tondo.
- La famiglia non prevede prefissi di larghezza o di stato.

## Vedi anche

- [Peso del carattere](/it/utilities/typography/font-weight/)
- [Famiglia di caratteri](/it/utilities/typography/font-family/)
