---
title: "Adattamento dell’oggetto"
description: "Stabilisce come inserire un’immagine o un video in un riquadro di dimensioni definite: per intero, con ritaglio, con deformazione o nelle dimensioni originali."
---

# Adattamento dell’oggetto

Le classi `object-*` impostano la proprietà `object-fit` degli elementi sostituiti, come `<img>` o `<video>`. Usale quando larghezza e altezza dell’immagine sono fisse e le proporzioni del file differiscono da quelle del riquadro.

## Esempio

### Modalità di adattamento

La stessa immagine in formato 4:3 compare in riquadri larghi di dimensioni identiche. Cambia soltanto la classe. Il bordo tratteggiato delimita l’elemento.

:::example {id="utilities/objects/object-fit" label="contain, cover, fill, none, scale-down"}
:::

### Larghezza dello schermo

Con un prefisso di larghezza la classe si applica dalla soglia indicata in poi. Ridimensiona la finestra: a partire da `md` l’immagine viene ritagliata per riempire il riquadro.

:::example {id="utilities/objects/object-fit-responsive" label="object-contain md:object-cover"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `object-contain` | `object-fit: contain` | — |
| `object-cover` | `object-fit: cover` | — |
| `object-fill` | `object-fit: fill` | — |
| `object-none` | `object-fit: none` | — |
| `object-scale-down` | `object-fit: scale-down` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): prefissi di larghezza `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessun prefisso di stato. Esempio: `sm:object-contain`.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

### Quale classe scegliere

- `object-cover` è indicata per copertine, anteprime e avatar. Riempie il riquadro senza deformare l’immagine e taglia le parti eccedenti.
- `object-contain` è adatta a loghi, schemi e immagini di prodotti da mostrare per intero. Può lasciare spazio libero lungo i bordi.
- `object-fill` estende l’immagine fino ai bordi del riquadro e può alterarne le proporzioni.
- `object-none` mostra l’immagine nelle dimensioni originali. Scegli la porzione visibile con le classi di [posizione dell’oggetto](/it/utilities/objects/object-position/).
- `object-scale-down` riduce l’immagine come `object-contain`, ma non ingrandisce un’immagine piccola oltre le dimensioni originali.

Perché la classe abbia effetto, specifica sia la larghezza sia l’altezza dell’elemento:

```html
<img class="w-full h-e6 object-cover" src="cover.jpg" alt="Copertina dell’articolo">
<img class="w-e6 h-e6 object-contain" src="logo.svg" alt="Logo">
```

### Combinare adattamento e posizione

Per impostazione predefinita, l’immagine è centrata. Aggiungi una classe di posizione per mantenere visibile la parte desiderata durante il ritaglio:

```html
<img class="w-full h-e6 object-cover object-top" src="portrait.jpg" alt="Ritratto">
```

## Limitazioni

- Le classi agiscono sugli elementi sostituiti (`<img>`, `<video>`, `<object>` e simili). Non hanno effetto sulle immagini di sfondo o sui comuni blocchi.
- La famiglia non ha prefissi di stato.

## Vedi anche

- [Posizione dell’oggetto](/it/utilities/objects/object-position/)
