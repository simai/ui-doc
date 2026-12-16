---
title: "Ridimensionamento"
description: "Permette o impedisce di ridimensionare un’area di testo o un blocco trascinando un angolo."
---

# Ridimensionamento

Le classi `resize-*` impostano `resize` e determinano se e in quale direzione l’utente può ridimensionare un elemento trascinandone l’angolo inferiore destro. Usale per aree di testo e blocchi con scorrimento.

## Esempio

### Area di testo

Trascina l’angolo inferiore destro dei campi. Sotto ciascuno trovi la classe applicata.

:::example {id="utilities/forms/resize" label="resize, resize-x, resize-y, resize-none"}
:::

### Blocco

Un blocco normale può essere ridimensionato soltanto se `overflow` è diverso da `visible`. In caso contrario la maniglia non compare.

:::example {id="utilities/forms/resize-block" label="resize su un blocco con e senza overflow-auto"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `resize-none` | `--sf-resize: none; resize: var(--sf-resize)` | — |
| `resize-y` | `--sf-resize: vertical; resize: var(--sf-resize)` | — |
| `resize-x` | `--sf-resize: horizontal; resize: var(--sf-resize)` | — |
| `resize` | `--sf-resize: both; resize: var(--sf-resize)` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

| Classe | Direzione |
| :--- | :--- |
| `resize` | Entrambi gli assi |
| `resize-y` | Solo in altezza |
| `resize-x` | Solo in larghezza |
| `resize-none` | Ridimensionamento disabilitato |

Nei moduli si consente in genere di ridimensionare le aree di testo solo in altezza, perché la larghezza è stabilita dalla griglia.

```html
<textarea class="resize-y w-full" rows="4"></textarea>
```

La classe scrive il valore scelto nella variabile `--sf-resize` sull’elemento stesso e da lì lo legge.

## Limitazioni

- Oltre alla classe, un blocco deve avere [`overflow-*`](/it/utilities/layout/overflow/) impostato su `auto`, `hidden` o `scroll`. Un elemento `textarea` soddisfa già questo requisito.
- Con `resize-x` o `resize` si può superare la larghezza del genitore. Imposta un limite con `max-w-*`.
- Alcuni browser mobili non mostrano la maniglia per il trascinamento con il mouse.
- Le classi di questa famiglia non hanno prefissi per la larghezza dello schermo o per gli stati.

## Vedi anche

- [Overflow dell’elemento](/it/utilities/layout/overflow/)
- [Campi di input](/it/components/forms/inputs/)
