---
title: "Interruzione dell’affiancamento agli elementi flottanti"
description: "Sposta un blocco sotto gli elementi flottanti precedenti sul lato selezionato, così che non venga più affiancato a essi."
---

# Interruzione dell’affiancamento agli elementi flottanti

Le classi `clear-*` impostano `clear`. Il blocco inizia sotto gli elementi flottanti precedenti sul lato selezionato. Usale per far iniziare un blocco su una nuova riga dopo un’immagine o un riquadro con [elementi flottanti](/it/utilities/layout/float/).

## Esempio

Ogni esempio contiene due elementi flottanti prima del blocco: uno basso all’inizio della riga e uno alto alla fine. L’etichetta sopra l’esempio indica la classe del blocco.

:::example {id="utilities/layout/clear" label="clear-none, clear-inline-start, clear-inline-end e clear-both"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `clear-inline-start` | `clear: inline-start` | — |
| `clear-inline-end` | `clear: inline-end` | — |
| `clear-both` | `clear: both` | — |
| `clear-none` | `clear: none` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezza del viewport — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; stati — nessuno. Esempio: `sm:clear-inline-start`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta del lato

- `clear-inline-start` fa iniziare il blocco sotto gli elementi con `float-inline-start`.
- `clear-inline-end` fa iniziare il blocco sotto gli elementi con `float-inline-end`.
- `clear-both` avvia il blocco sotto tutti i flottanti.
- `clear-none` consente al blocco di affiancare gli elementi flottanti. Usala per annullare l’interruzione imposta da un’altra classe o a un breakpoint inferiore.

```html
<img class="float-inline-start w-e5 m-inline-end-2" src="photo.jpg" alt="Foto">
<p>Il testo avvolge l'immagine.</p>
<h2 class="clear-both">La sezione successiva inizia sotto l'immagine</h2>
```

### Interrompere l’affiancamento a determinati breakpoint

Un prefisso del viewport applica la classe dalla larghezza indicata in poi:

```html
<div class="clear-both md:clear-none"></div>
```

### Contenitore con elementi flottanti

Per racchiudere gli elementi figli flottanti, applica [`flow-root`](/it/utilities/layout/display/) al contenitore, evitando di aggiungere un blocco `clear-both` vuoto alla fine.

## Limiti

- `clear-inline-start` imposta `clear: left` e `clear-inline-end` imposta `clear: right` indipendentemente dalla direzione del testo. In un documento scritto da destra verso sinistra (`dir="rtl"`) questi lati non corrispondono a [`float-inline-start`](/it/utilities/layout/float/) e `float-inline-end`. Usa `clear-both`.
- `clear` non ha effetto sui figli diretti di contenitori flex o grid perché gli elementi flottanti non partecipano a questi layout.
- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Elementi flottanti](/it/utilities/layout/float/)
- [Visualizzazione](/it/utilities/layout/display/)
