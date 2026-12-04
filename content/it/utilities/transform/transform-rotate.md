---
title: "Rotazione"
description: "Ruota l’elemento di un angolo da 1° a 180°, utile per etichette inclinate, frecce e icone."
---

# Rotazione

Le classi `rotate-*` ruotano l’elemento in senso orario del numero di gradi indicato. Usale per frecce e chevron che cambiano direzione, per inclinare un’etichetta o per dare a una scheda un aspetto volutamente irregolare.

## Esempio

### Scala

Il tratteggio mostra la posizione originale. L’elemento ruota attorno al centro e l’etichetta indica la classe.

:::example {id="utilities/transform/transform-rotate" label="Angoli di rotazione"}
:::

### Al passaggio del puntatore

Il prefisso `hover:` applica la rotazione mentre il puntatore si trova sull’elemento. Passa il puntatore sugli esempi: la classe `transition-transform` rende graduale la transizione.

:::example {id="utilities/transform/transform-rotate-hover" label="Rotazione al passaggio del puntatore"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `rotate-0` | `transform: rotate(0deg)` | — |
| `rotate-1` | `transform: rotate(1deg)` | — |
| `-rotate-1` | `transform: rotate(-1deg)` | — |
| `rotate-2` | `transform: rotate(2deg)` | — |
| `-rotate-2` | `transform: rotate(-2deg)` | — |
| `rotate-3` | `transform: rotate(3deg)` | — |
| `-rotate-3` | `transform: rotate(-3deg)` | — |
| `rotate-5` | `transform: rotate(5deg)` | — |
| `-rotate-5` | `transform: rotate(-5deg)` | — |
| `rotate-15` | `transform: rotate(15deg)` | — |
| `-rotate-15` | `transform: rotate(-15deg)` | — |
| `rotate-45` | `transform: rotate(45deg)` | — |
| `-rotate-45` | `transform: rotate(-45deg)` | — |
| `rotate-90` | `transform: rotate(90deg)` | — |
| `-rotate-90` | `transform: rotate(-90deg)` | — |
| `rotate-180` | `transform: rotate(180deg)` | — |
| `-rotate-180` | `transform: rotate(-180deg)` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo. Stati: `hover:`. Esempio: `hover:rotate-0`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Utilizzo

### Scegliere l’angolo

Le classi da `rotate-1` a `rotate-5` producono una lieve inclinazione. Con `rotate-15` e `rotate-45` l’inclinazione è più evidente. Usa `rotate-90` e `rotate-180` per cambiare la direzione di un’icona. Il numero nel nome indica l’angolo in gradi.

### Ruotare una freccia

Puoi ruotare il chevron di una sezione espandibile al passaggio del puntatore o applicando la classe da script:

```html
<span class="sf-icon transition-transform hover:rotate-180" aria-hidden="true">expand_more</span>
```

Per scegliere il punto intorno al quale avviene la rotazione, usa le classi di [origine della trasformazione](/it/utilities/transform/transform-origin/).

## Limiti

- Le classi di rotazione, scala, inclinazione e traslazione impostano tutte l’intera proprietà `transform`. Sullo stesso elemento ne ha effetto solo una: `rotate-45 scale-2` non può ruotarlo e ingrandirlo contemporaneamente. Puoi combinare tra loro solo le traslazioni lungo `x` e `y`.
- La trasformazione non cambia il layout. Gli elementi adiacenti restano al loro posto e l’elemento ingrandito o ruotato può sovrapporsi a essi.
- Non sono previsti angoli negativi. Per ruotare in senso antiorario usa gli stili del progetto.
- L’unico prefisso disponibile è `hover:`. Non esistono varianti per breakpoint.

## Vedi anche

- [Origine della trasformazione](/it/utilities/transform/transform-origin/)
- [Ridimensionamento](/it/utilities/transform/transform-scale/)
- [Proprietà della transizione](/it/utilities/animation/animation-transition-property/)
