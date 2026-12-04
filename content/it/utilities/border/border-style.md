---
title: "Stile del bordo"
description: "Imposta lo stile del bordo, continuo, tratteggiato, puntinato o doppio, per tutto l’elemento, un asse o un solo lato."
---

# Stile del bordo

Le classi `border-{stile}` impostano `border-style` su tutti i lati, su un asse o su un solo lato. La linea può essere continua, tratteggiata, puntinata, doppia o incassata. Scegli uno stile diverso dal continuo per una zona di rilascio, una bozza o uno spazio di inserimento.

## Esempio

### Stili

Sotto ogni campione trovi la classe dello stile. `border-4` e `border-outline` impostano lo spessore e il colore.

:::example {id="utilities/border/border-style" label="Stili della linea"}
:::

### Lati e assi

La classe di un lato cambia solo lo stile di quel lato. Gli altri mantengono la linea continua.

:::example {id="utilities/border/border-style-sides" label="Stile di un lato o di un asse"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `border-{valore}` | `border-style: {valore}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-inline-start-{valore}` | `border-inline-start-style: {valore}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-inline-end-{valore}` | `border-inline-end-style: {valore}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-top-{valore}` | `border-top-style: {valore}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-bottom-{valore}` | `border-bottom-style: {valore}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-x-{valore}` | `border-inline-start-style: {valore}; border-inline-end-style: {valore}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-y-{valore}` | `border-top-style: {valore}; border-bottom-style: {valore}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Utilizzo

### Come scegliere

| Classe | Linea |
| :--- | :--- |
| `border-solid` | linea continua, lo stile predefinito per tutti gli elementi |
| `border-dashed` | Tratteggiata |
| `border-dotted` | Punteggiata |
| `border-double` | Doppia: le due linee si distinguono a partire da uno spessore di `border-3` |
| `border-inset` | bordo incassato, più scuro sui lati superiore e sinistro |
| `border-hidden`, `border-none` | nessun bordo |

Il core imposta `border-style: solid` per tutti gli elementi. Per tracciare un bordo continuo basta quindi una classe di spessore. Usa una classe di stile per cambiare linea o per ripristinare quella continua.

```html
<div class="border-2 border-dashed border-outline radius-surface p-4">
  Trascina qui i file
</div>
```

### Lati

| Schema | Cosa modifica |
| :--- | :--- |
| `border-top-{stile}`, `border-bottom-{stile}` | il lato superiore o inferiore |
| `border-inline-start-{stile}`, `border-inline-end-{stile}` | il lato iniziale o finale della riga |
| `border-x-{stile}` | entrambi i lati orizzontali dell’asse inline |
| `border-y-{stile}` | i lati superiore e inferiore |

## Limiti

- I lati sull’asse orizzontale usano nomi logici. Nelle scritture da destra a sinistra `inline-start` e `inline-end` si scambiano posizione.
- `border-hidden` e `border-none` differiscono solo nelle tabelle con bordi compressi, dove `hidden` elimina anche il bordo della cella adiacente.
- Questa famiglia non prevede prefissi di breakpoint o di stato.

## Vedi anche

- [Spessore del bordo](/it/utilities/border/border-width/)
- [Colore del bordo](/it/utilities/border/border-color/)
- [Stile del divisore](/it/utilities/divider/divider-style/)
