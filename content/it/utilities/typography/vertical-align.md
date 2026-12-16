---
title: "Allineamento verticale"
description: "Allinea verticalmente un elemento in linea alla linea di base, alla parte superiore, al centro o alla parte inferiore della riga."
---

# Allineamento verticale

Le classi controllano l’allineamento verticale di un elemento in linea o di una cella di tabella: linea di base, parte superiore, centro, parte inferiore, apice o pedice. Usale per icone e immagini nel testo o per le celle delle tabelle.

## Esempio

### Posizione nella riga

Il quadrato è un elemento in linea all’interno del testo. Lo sfondo evidenzia l’altezza della riga.

:::example {id="utilities/typography/vertical-align" label="text-baseline, text-top, text-middle, text-bottom"}
:::

### Apici e pedici

`text-sup` e `text-sub` alzano e abbassano l’elemento come un apice e un pedice.

:::example {id="utilities/typography/vertical-align-indices" label="text-sup e text-sub"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `text-baseline` | `vertical-align: baseline` | — |
| `text-top` | `vertical-align: top` | — |
| `text-middle` | `vertical-align: middle` | — |
| `text-bottom` | `vertical-align: bottom` | — |
| `text-sup` | `vertical-align: super` | — |
| `text-sub` | `vertical-align: sub` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

Applica la classe direttamente all’elemento in linea:

```html
<p>Salvato <span class="sf-icon text-middle" aria-hidden="true">check</span></p>
<td class="text-top">Cella allineata alla parte superiore della riga</td>
```

Per apici e pedici con significato semantico, come nelle formule o nelle unità di misura, usa i tag `sup` e `sub`. Usa `text-sup` e `text-sub` soltanto per la presentazione.

## Limitazioni

- Le classi agiscono sugli elementi in linea e sulle celle di tabella. Per allineare i blocchi nei contenitori flex e grid usa `items-*` e `self-*`.
- `text-sup` e `text-sub` non riducono il testo. Aggiungi `text-1/2`.
- La famiglia non prevede prefissi di larghezza o di stato.

## Vedi anche

- [Allineamento del testo](/it/utilities/typography/text-align/)
