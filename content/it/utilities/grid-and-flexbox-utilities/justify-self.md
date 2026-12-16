---
title: "Allineamento di un elemento della griglia sull’asse in linea"
description: "Allinea orizzontalmente un singolo elemento della griglia all’interno della sua cella."
---

# Allineamento di un elemento della griglia sull’asse in linea

Le classi `self-main-*` impostano `justify-self` e posizionano orizzontalmente un singolo elemento della griglia nella sua cella indipendentemente da [`items-main-*`](/it/utilities/grid-and-flexbox-utilities/justify-items/) sul contenitore. Usale quando un elemento richiede un allineamento diverso dagli altri.

## Esempio

### Valori

La griglia ha una colonna. L'elemento è ampio come il suo testo. L'etichetta sopra ogni esempio mostra la classe di elementi.

:::example {id="utilities/grid-and-flexbox-utilities/justify-self" label="self-main-auto … self-main-stretch"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `self-main-auto` | `justify-self: auto` | — |
| `self-main-start` | `justify-self: start` | — |
| `self-main-end` | `justify-self: end` | — |
| `self-main-center` | `justify-self: center` | — |
| `self-main-stretch` | `justify-self: stretch` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:self-main-auto`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- `self-main-auto` segue l'impostazione di allineamento del contenitore. Questo è il predefinito. Utilizzarlo per sovrascrivere `self-main-*` ad una larghezza di vista diversa.
- `self-main-start`, `self-main-center` e `self-main-end` posizionano l’elemento all’inizio, al centro o alla fine della cella mantenendone la larghezza.
- `self-main-stretch` estende l'elemento per riempire la larghezza della cella.

### Pulsante in fondo al modulo

```html
<form class="grid gap-2">
  <label>First name <input type="text"></label>
  <button class="self-main-end" type="submit">Invia</button>
</form>
```

## Limiti

- La classe si applica solo alle griglie. I contenitori flex ignorano `justify-self`. Utilizzare un margine `m-inline-start-auto` per spingere un singolo elemento flex alla fine di una riga.
- L'inizio di una cella segue la direzione di scrittura. Con `dir="rtl"`, `self-main-start` allinea gli elementi al bordo destro.

## Vedi anche

- [Allineamento degli elementi della griglia sull’asse in linea](/it/utilities/grid-and-flexbox-utilities/justify-items/)
- [Allineamento di un elemento sull’asse trasversale](/it/utilities/grid-and-flexbox-utilities/align-self/)
- [Allineamento di un elemento su entrambi gli assi](/it/utilities/grid-and-flexbox-utilities/place-self/)
