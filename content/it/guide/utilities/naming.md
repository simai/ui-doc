---
title: "Struttura del nome di un'utilità"
description: "Leggi il nome di una classe di utilità per riconoscere la proprietà, il valore, l'eventuale limite e le condizioni di applicazione."
---

# Struttura del nome di un'utilità

I nomi delle utilità seguono una grammatica comune. Conoscerla aiuta a leggere una classe e capire quale proprietà modifica e a quali condizioni, anche senza consultare il riferimento.

## Sintassi generale

Il nome si compone di più parti. Solo proprietà e valore sono obbligatori nella forma generale; le altre parti si aggiungono quando servono.

```text
[-][condizione:][limite-]proprietà[-parametro]-valore
```

| Parte | Esempio | Significato |
|:---|:---|:---|
| Segno meno | `-m-2` | Valore negativo |
| Condizione | `md:`, `hover:`, `cq-md:` | Quando si applica la regola (vedi [Condizioni di applicazione](/it/guide/utilities/conditions/)) |
| Limite | `min-`, `max-` | Limite inferiore o superiore della proprietà |
| Proprietà | `p`, `w`, `bg`, `gap` | Proprietà modificata |
| Parametro | `x`, `top`, `inline-start` | Asse, lato o angolo |
| Valore | `2`, `1/2`, `c4`, `primary` | Valore applicato (vedi [Valori](/it/guide/utilities/values/)) |

Ecco come leggere alcune classi:

| Classe | Interpretazione |
|:---|:---|
| `p-2` | Spazio interno su tutti i lati, livello `2` della scala di spaziatura |
| `md:p-x-4` | Da `md` in poi, spazio interno lungo l'asse in linea al livello `4` |
| `max-w-screen` | Larghezza massima pari a quella della finestra |
| `radius-top-inline-end-2` | Arrotondamento dell'angolo superiore alla fine della riga, livello `2` |
| `hover:bg-primary` | Sfondo di colore `primary` al passaggio del puntatore |
| `-lg:m-2` | Da `lg` in poi, margine negativo di livello `2` |

## Proprietà per esteso o abbreviata

Di norma il nome dell'utilità contiene il nome della proprietà CSS o una parte riconoscibile, come `overflow-y-auto`, `opacity-5`, `rotate-45` e `order-first`. Per le proprietà più frequenti esistono abbreviazioni:

| Nome | Proprietà | Esempio |
|:---|:---|:---|
| `m`, `p` | `margin`, `padding` | `m-auto`, `p-2` |
| `w`, `h` | `width`, `height` | `w-full`, `h-screen` |
| `bg` | Sfondo | `bg-primary`, `bg-cover` |
| `color` | Colore del testo | `color-on-surface` |
| `z` | `z-index` | `z-8`, `z--1` |
| `col`, `row` | Posizionamento e spaziatura nella griglia | `col-span-2`, `row-gap-1` |
| `items`, `self`, `content` | Allineamento in Flex e Grid | `items-cross-center` |

Quando il valore identifica già la proprietà, il nome della proprietà si omette. È il caso della modalità di visualizzazione (`block`, `flex`, `grid`, `hidden`), del posizionamento (`static`, `relative`, `absolute`, `sticky`, `fixed`), della famiglia di caratteri (`sans`, `serif`, `mono`), dello stile del testo (`bold`, `italic`) e del troncamento (`truncate`).

Le abbreviazioni vanno verificate singolarmente. Per la larghezza esiste `w-`, mentre per l'opacità si usa solo `opacity-`, senza forma `o-`. Controlla il nome esatto nel riferimento delle utilità.

## Parametri di asse, lato e angolo

Il parametro precisa quale parte dell'elemento è interessata e segue immediatamente la proprietà.

**Assi.** `x` indica l'orizzontale e `y` la verticale: `overflow-x-auto`, `gap-y-2`, `scale-x-2`. Per l'allineamento in Flex e Grid si usano gli assi del layout: `main` è l'asse principale (nella direzione del flusso), `cross` quello trasversale. Due esempi sono `items-cross-center` e `self-main-end`.

**Lati.** Per l'asse verticale si usano i lati fisici `top` e `bottom`. Sull'asse orizzontale si usano i lati **logici** `inline-start` (inizio riga) e `inline-end` (fine riga). L'inizio è a sinistra in un documento scritto da sinistra a destra e a destra in uno scritto da destra a sinistra.

```html
<p class="p-inline-start-2 m-bottom-1">…</p>
```

Per i lati orizzontali e l'allineamento usa i nomi logici `p-inline-start-*`, `m-inline-end-*`, `inline-start-0`, `text-start` e `float-inline-start`. Queste utilità non prevedono i nomi fisici `left` e `right`. Vedi [Tema e direzione di scrittura](/it/guide/utilities/conditions/#tema-e-direzione-di-scrittura).

Esistono anche parametri che interessano entrambi i lati di un asse. Per il padding sono `x` e `y` (`p-x-2`, `p-y-2`), per il margine `inline` e `block` (`m-inline-auto`, `m-block-2`). Entrambe le forme sono logiche: anche `p-x-2` assegna `padding-inline-start` e `padding-inline-end`. Non esistono le famiglie `m-x-*` o `p-inline-*`.

**Angoli.** Indica prima il lato verticale, poi quello orizzontale logico, ad esempio `radius-top-inline-start-2` e `radius-bottom-inline-end-1/2`. Per agire su un intero lato basta un nome: `radius-top-2` o `radius-inline-end-2`.

Un parametro è sempre seguito da un valore. In `p-top-2`, `top` è un parametro. In `bg-top` e `text-start`, l'ultima parola è il valore.

## Limiti con `min-` e `max-`

Il limite si colloca **prima** del nome della proprietà: `min-w-0`, `min-w-fit`, `max-w-full`, `max-w-screen`, `max-h-screen`.

```text
max-w-screen
│   │ └──── valore
│   └────── proprietà
└────────── limite
```

La posizione distingue il limite da un valore omonimo: in `w-min`, `min` è il valore «larghezza minima del contenuto», mentre in `min-w-0` indica il limite inferiore della larghezza.

## Valori negativi

Il segno meno precede **l'intera classe**, compresa la condizione: `-m-2`, `-m-top-1`, `-translate-x-1`, `-lg:m-2`. Usalo solo per proprietà che ammettono valori negativi, come margine, posizione e traslazione. Il padding non può essere negativo.

Fa eccezione `z--1`: il segno meno appartiene al valore `-1` di `z-index`, quindi segue il trattino separatore.

## Caratteri speciali nei nomi

I nomi possono contenere due punti (`md:p-2`) e una barra (`w-1/2`). Scrivili normalmente nell'attributo `class`. Nei selettori CSS e in quelli passati a `querySelector` usa l'escape: `.md\:p-2`, `.w-1\/2`.

**Vedi anche:** [Valori](/it/guide/utilities/values/), [Condizioni di applicazione](/it/guide/utilities/conditions/) e [Tema e direzione di scrittura](/it/guide/utilities/conditions/#tema-e-direzione-di-scrittura) per i lati logici.
