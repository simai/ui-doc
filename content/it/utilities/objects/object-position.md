---
title: "Posizione dell’oggetto"
description: "Seleziona la parte visibile di un’immagine o di un video quando le sue dimensioni differiscono da quelle del riquadro."
---

# Posizione dell’oggetto

Le classi `object-*` impostano la proprietà `object-position`, che determina il punto di allineamento dell’immagine o del video nel riquadro. Combinale con `object-cover` o `object-none` per mantenere visibile la parte desiderata durante il ritaglio.

## Esempio

### Punti di allineamento

I riquadri hanno le stesse dimensioni e contengono la stessa immagine a grandezza originale (`object-none`). La classe di posizione determina la porzione visibile. L’etichetta sopra ciascun esempio indica la classe applicata.

:::example {id="utilities/objects/object-position" label="Nove punti di allineamento"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `object-bottom` | `object-position: bottom` | — |
| `object-center` | `object-position: center` | — |
| `object-inline-start` | `object-position: left` | — |
| `object-inline-start-bottom` | `object-position: left bottom` | — |
| `object-inline-start-top` | `object-position: left top` | — |
| `object-inline-end` | `object-position: right` | — |
| `object-inline-end-bottom` | `object-position: right bottom` | — |
| `object-inline-end-top` | `object-position: right top` | — |
| `object-top` | `object-position: top` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): prefissi di larghezza `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessun prefisso di stato. Esempio: `sm:object-bottom`.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

Per impostazione predefinita l’immagine è centrata (`object-center`). La posizione è visibile solo quando l’immagine supera il riquadro lungo almeno
un asse: con `object-cover` determina il lato da ritagliare, con `object-none`
la porzione da mostrare.

```html
<img class="w-full h-e6 object-cover object-top" src="portrait.jpg" alt="Ritratto">
<img class="w-e6 h-e6 object-none object-inline-start-bottom" src="map.png" alt="Mappa">
```

Un prefisso di larghezza cambia la posizione a partire dalla soglia indicata: `object-center md:object-top`.

## Limitazioni

- `inline-start` e `inline-end` indicano i lati logici. Nella scrittura da sinistra a destra corrispondono al bordo sinistro e a quello destro. Con `dir="rtl"` si scambiano. `object-inline-start` allinea l’immagine all’inizio della riga.
- Le classi agiscono sugli elementi sostituiti, come `<img>` e `<video>`. Con `object-fill` la posizione non ha effetto perché l’immagine occupa tutto il riquadro.
- La famiglia non ha prefissi di stato.

## Vedi anche

- [Adattamento dell’oggetto](/it/utilities/objects/object-fit/)
