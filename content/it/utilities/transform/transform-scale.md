---
title: "Ridimensionamento"
description: "Riduce o ingrandisce l’intero elemento o una sola delle sue dimensioni, per esempio al passaggio del puntatore o durante la comparsa."
---

# Ridimensionamento

Le classi `scale-*` ridimensionano l’elemento rispetto al centro senza cambiare lo spazio che occupa nel layout. Usale per dare riscontro al passaggio del puntatore su schede e pulsanti, animare una comparsa o comprimere una sola dimensione.

## Esempio

### Scala

Il tratteggio indica le dimensioni prima della trasformazione. L’etichetta indica la classe.

:::example {id="utilities/transform/transform-scale" label="Livelli di ridimensionamento"}
:::

### Un solo asse

`scale-x-*` e `scale-y-*` modificano solo la larghezza o solo l’altezza.

:::example {id="utilities/transform/transform-scale-axis" label="Ridimensionamento lungo un asse"}
:::

### Al passaggio del puntatore

Il prefisso `hover:` ridimensiona l’elemento mentre il puntatore si trova al suo interno. Prova sugli esempi: la classe `transition-transform` rende graduale la transizione.

:::example {id="utilities/transform/transform-scale-hover" label="Ridimensionamento al passaggio del puntatore"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `scale-0` | `transform: scale(0)` | — |
| `scale-x-0` | `transform: scaleX(0)` | — |
| `scale-y-0` | `transform: scaleY(0)` | — |
| `scale-80` | `transform: scale(0.8)` | — |
| `scale-x-80` | `transform: scaleX(0.8)` | — |
| `scale-y-80` | `transform: scaleY(0.8)` | — |
| `scale-90` | `transform: scale(0.9)` | — |
| `scale-x-90` | `transform: scaleX(0.9)` | — |
| `scale-y-90` | `transform: scaleY(0.9)` | — |
| `scale-95` | `transform: scale(0.95)` | — |
| `scale-x-95` | `transform: scaleX(0.95)` | — |
| `scale-y-95` | `transform: scaleY(0.95)` | — |
| `scale-100` | `transform: scale(1)` | — |
| `scale-x-100` | `transform: scaleX(1)` | — |
| `scale-y-100` | `transform: scaleY(1)` | — |
| `scale-105` | `transform: scale(1.05)` | — |
| `scale-x-105` | `transform: scaleX(1.05)` | — |
| `scale-y-105` | `transform: scaleY(1.05)` | — |
| `scale-110` | `transform: scale(1.1)` | — |
| `scale-x-110` | `transform: scaleX(1.1)` | — |
| `scale-y-110` | `transform: scaleY(1.1)` | — |
| `scale-120` | `transform: scale(1.2)` | — |
| `scale-x-120` | `transform: scaleX(1.2)` | — |
| `scale-y-120` | `transform: scaleY(1.2)` | — |

Per i nomi precedenti delle classi di questo modulo e le relative sostituzioni, vedi [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo. Stati: `hover:`. Esempio: `hover:scale-0`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Utilizzo

### Scala

Il numero del livello non è il fattore di scala. I livelli inferiori a 1 riducono l’elemento e quelli superiori a 1 lo ingrandiscono.

| Livello | Scala |
| :--- | ---: |
| `0` | 0 |
| `1/4` | 0,8 |
| `1/3` | 0,9 |
| `1/2` | 0,95 |
| `1` | 1 |
| `2` | 1,05 |
| `3` | 1,1 |
| `4` | 1,2 |

I livelli sono gli stessi per `scale-*`, `scale-x-*` e `scale-y-*`. Per il passaggio del puntatore bastano `scale-2` o `scale-3`. Per simulare la pressione usa `scale-1/2`.

```html
<div class="transition-transform hover:scale-2">Scheda</div>
```

### Nascondere e mostrare

`scale-0` riduce l’elemento a un punto, ma l’elemento resta nel layout e nell’albero di accessibilità. Per nasconderlo del tutto combina la trasformazione con una [classe di visibilità](/it/utilities/layout/visibility/).

## Limiti

- Le classi di rotazione, scala, inclinazione e traslazione impostano tutte l’intera proprietà `transform`. Sullo stesso elemento ne ha effetto solo una: `rotate-45 scale-2` non può ruotarlo e ingrandirlo contemporaneamente. Puoi combinare tra loro solo le traslazioni lungo `x` e `y`.
- La trasformazione non cambia il layout. Gli elementi adiacenti restano al loro posto e l’elemento ingrandito o ruotato può sovrapporsi a essi.
- L’ingrandimento dilata l’elemento già disegnato. Con `scale-4` il testo piccolo e le linee sottili possono apparire sfocati.
- L’unico prefisso disponibile è `hover:`. Non esistono varianti per breakpoint.

## Vedi anche

- [Origine della trasformazione](/it/utilities/transform/transform-origin/)
- [Rotazione](/it/utilities/transform/transform-rotate/)
- [Proprietà della transizione](/it/utilities/animation/animation-transition-property/)
