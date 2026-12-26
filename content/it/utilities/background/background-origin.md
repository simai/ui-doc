---
title: "Area di origine dello sfondo"
description: "Sceglie da quale bordo calcolare la posizione dell’immagine di sfondo: bordo esterno, spaziatura interna o area del contenuto."
---

# Area di origine dello sfondo

Le classi `bg-origin-*` impostano `background-origin`, che stabilisce l’area di riferimento per posizione e dimensioni dell’immagine di sfondo. Usale per far cominciare l’immagine sotto il bordo o per allinearla all’inizio del contenuto.

## Esempio

Tutti gli esempi hanno un bordo tratteggiato, una spaziatura interna e un’immagine non ripetuta nell’angolo superiore sinistro. Cambia soltanto il punto di origine.

:::example {id="utilities/background/background-origin" label="bg-origin-border, bg-origin-padding e bg-origin-content"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `bg-origin-border` | `background-origin: border-box` | — |
| `bg-origin-padding` | `background-origin: padding-box` | — |
| `bg-origin-content` | `background-origin: content-box` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): breakpoint `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nessun prefisso di stato. Esempio: `sm:bg-origin-border`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Utilizzo

| Classe | Origine dello sfondo |
| :--- | :--- |
| `bg-origin-border` | Dal bordo esterno |
| `bg-origin-padding` | Dal lato interno del bordo, il valore predefinito del browser |
| `bg-origin-content` | Dal margine del contenuto |

La classe agisce sull’immagine di sfondo e lascia invariato il colore di sfondo. L’effetto è evidente su un’immagine senza ripetizione o con dimensioni in percentuale: `bg-size-100` con `bg-origin-content` estende l’immagine sull’area del contenuto.

```html
<div class="p-4 border-2 bg-origin-content bg-repeat-none bg-size-100"
     style="background-image: url(/images/pattern.svg)">…</div>
```

Con un prefisso di larghezza la classe si applica dalla soglia indicata in poi, per esempio `md:bg-origin-border`.

## Limiti

- L’immagine appare sotto il bordo solo se lo sfondo non viene ritagliato in quell’area. Con `bg-clip-padding` o `bg-clip-content` la classe `bg-origin-border` sposta l’immagine, ma la parte sotto il bordo rimane nascosta.
- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Ritaglio dello sfondo](/it/utilities/background/background-clip/)
- [Posizione dello sfondo](/it/utilities/background/background-position/)
- [Dimensione dello sfondo](/it/utilities/background/background-size/)
