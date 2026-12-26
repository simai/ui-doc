---
title: "Stile delle linee decorative"
description: "Imposta una linea decorativa continua, doppia, puntinata, tratteggiata o ondulata."
---

# Stile delle linee decorative

Le classi impostano il motivo della linea decorativa. Usale per distinguere una sottolineatura particolare, per esempio una linea ondulata sotto un errore o una tratteggiata sotto un termine con spiegazione.

## Esempio

Testi sottolineati con stili di linea diversi. L’etichetta sopra ogni esempio indica la classe applicata.

:::example {id="utilities/text-formatting/text-decoration-style" label="Stili delle linee"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `decoration-solid` | `text-decoration-style: solid` | — |
| `decoration-double` | `text-decoration-style: double` | — |
| `decoration-dotted` | `text-decoration-style: dotted` | — |
| `decoration-dashed` | `text-decoration-style: dashed` | — |
| `decoration-wavy` | `text-decoration-style: wavy` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

Lo stile non disegna la linea. Aggiungilo a un elemento con `underline`, `overline` o `line-through` oppure a un collegamento. La linea predefinita è continua e `decoration-solid` ripristina questo stile.

```html
<abbr class="underline decoration-dotted" title="Cascading Style Sheets">CSS</abbr>
<span class="underline decoration-wavy decoration-error">refuso</span>
```

## Limitazioni

- Una linea puntinata o tratteggiata troppo sottile è difficile da vedere. Usa uno spessore `decoration-2` o maggiore.
- Non affidare il significato al solo motivo della linea.

## Vedi anche

- [Linee decorative del testo](/it/utilities/text-formatting/text-decoration/)
- [Spessore delle linee decorative](/it/utilities/text-formatting/text-formatting-thickness/)
- [Colore delle linee decorative](/it/utilities/text-formatting/text-decoration-color/)
