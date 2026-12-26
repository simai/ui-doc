---
title: "Scale e unità di base"
description: "Le scale definiscono le serie di misure condivise dal framework."
---

# Scale e unità di base

Tutte le dimensioni del framework provengono da una scala. Questa pagina descrive l’unità di base, la scala delle primitive e i livelli proporzionali.

## Scegliere le misure dalle scale

Una scala è una serie condivisa di misure ammesse. Le scale danno ritmo all’interfaccia e consentono di modificarne le dimensioni in un unico punto, agendo su una variabile.

### Perché usare le scale

Un’interfaccia con poche misure ben ordinate è più facile da leggere. Le scale offrono tre vantaggi:

- **Ritmo.** Spaziature, altezze e corpi del testo seguono una griglia comune.
- **Modifiche centralizzate.** Il progetto aggiorna una variabile senza dover cambiare centinaia di valori CSS.
- **Adattamento allo schermo.** Il valore del ruolo cambia automaticamente tra mobile e desktop. Il componente non ha bisogno di una regola specifica per la larghezza dello schermo ([Dimensioni adattive](/it/guide/size-and-type/adaptive-sizing/)).

### Tre livelli di misure

| Livello | Descrizione | Esempi | Quando usarlo |
|:---|:---|:---|:---|
| Primitive | Livelli fissi della scala di base in `rem` | `--sf-b6`, `--sf-c2`, `--sf-px` | Serve una dimensione precisa del sistema o un valore di base per un token personalizzato |
| Scale adattive | Livelli proporzionali con valori per mobile e desktop | `--sf-space-1`, `--sf-text--size-3`, `--sf-radius-2` | Per il ritmo dell’interfaccia e del testo |
| Ruoli | Misure con una funzione specifica | `--sf-content--space-block`, `--sf-heading-2--size`, `--sf-radius--surface`, `--sf-ui-1--control-height`, `--sf-focus--width` | Nella maggior parte del codice applicativo |

Il ruolo fa riferimento a un livello della scala, che a sua volta usa una primitiva. Quando il progetto modifica la scala, i ruoli si aggiornano di conseguenza.

### Ordine di scelta

Nel CSS di progetto, scegli una misura in questo ordine:

1. Un’utility esistente o un token con il ruolo adatto.
2. Un livello della scala adattiva.
3. Una primitiva da `--sf-a0` a `--sf-i9`, se serve una dimensione precisa.
4. Un token di progetto che faccia riferimento a un token di sistema.

Regole:

- Evita i valori numerici inseriti direttamente nel CSS applicativo.
- I pixel nelle tabelle di riferimento servono solo a illustrare le dimensioni equivalenti.
- Le misure rilevate dal browser fanno eccezione: coordinate di una finestra sovrapposta, posizione durante il trascinamento e larghezza della barra di scorrimento. Sono misurazioni e rimangono in pixel.

### Tipi di valori

A ogni misura corrisponde un tipo di valore. La pagina [Valori](/it/guide/utilities/values/) spiega come scriverli nei nomi delle classi.

| Tipo | Esempi | Origine |
|:---|:---|:---|
| Dimensionali | `0`, `px`, `a4`, `c2` | Scala delle primitive ([Unità di base e scala delle primitive](#unità-di-base-e-scala-delle-primitive)) |
| Proporzionali | `1/4`, `1/3`, `1/2`, da `1` a `12` | Scale adattive ([Livelli proporzionali](#livelli-proporzionali)) |
| Percentuali e frazioni | `25`, `50`, `full` | Frazioni della larghezza e dell’altezza |
| Colori | `primary`, `surface-container` | [Ruoli dei colori](/it/guide/colour/colour-roles/) |
| Direzioni e allineamento | `inline-start`, `start`, `center` | Lati logici ([Direzione del testo](/it/guide/size-and-type/directions/)) |

### Vedi anche

- [Unità di base e scala delle primitive](#unità-di-base-e-scala-delle-primitive) — scala delle primitive.
- [Dimensioni adattive](/it/guide/size-and-type/adaptive-sizing/) — dimensioni per mobile e desktop.
- [Valori](/it/guide/utilities/values/) — notazione dei valori nelle classi.

## Unità di base e scala delle primitive

La scala delle primitive è una serie fissa di dimensioni in `rem` su cui poggiano tutte le altre scale. Fornisce misure precise del sistema e consente di convertire i pixel di un progetto grafico nei livelli corrispondenti e viceversa.

### Perché usare i `rem`

Tutte le dimensioni del framework sono espresse in `rem`, in proporzione al corpo del carattere dell’elemento radice. Il framework **mantiene il corpo radice impostato dal browser**, sia su mobile sia su desktop. Se l’utente aumenta il carattere nelle impostazioni del browser, l’intera interfaccia cresce proporzionalmente: testo, pulsanti, spaziature e angoli.

Gli equivalenti in pixel dipendono quindi dalle impostazioni del browser. Le tabelle di questa parte assumono `1rem = 16px`. Con un corpo radice diverso cambiano i pixel, mentre la scala rimane la stessa.

Imposta il corpo del testo principale su `body` o sul contenitore esterno dell’applicazione. Lascia a `html` il valore radice.

### Una lettera e una cifra

Ogni primitiva ha un nome composto da una lettera e una cifra, come `a4`, `b6` o `d2`. La lettera identifica il gruppo, con il suo intervallo e il suo incremento. La cifra indica il livello all’interno del gruppo. I gruppi sono nove, ciascuno con dieci livelli.

| Gruppo | Inizio | Incremento | Ultimo livello |
|:---|---:|---:|---:|
| A | 0 px | 1 px | a9 = 9 px |
| B | 10 px | 1 px | b9 = 19 px |
| C | 20 px | 2 px | c9 = 38 px |
| D | 40 px | 4 px | d9 = 76 px |
| E | 80 px | 8 px | e9 = 152 px |
| F | 160 px | 16 px | f9 = 304 px |
| G | 320 px | 32 px | g9 = 608 px |
| H | 640 px | 64 px | h9 = 1216 px |
| I | 1280 px | 128 px | i9 = 2432 px |

Dal gruppo B in poi, ogni lettera raddoppia sia il valore iniziale sia l’incremento. Il gruppo A è un caso particolare e comprende semplicemente i valori da 0 a 9 px.

La precisione relativa si mantiene costante. Ai livelli più bassi conta il singolo pixel, a quelli più alti le decine di pixel. Con dimensioni grandi una differenza di uno o due pixel è impercettibile e non richiede livelli distinti.

Le novanta primitive (equivalenti in pixel calcolati con `1rem = 16px`):

| Token | rem | px | Token | rem | px | Token | rem | px |
|:---|---:|---:|:---|---:|---:|:---|---:|---:|
| `--sf-a0` | 0 | 0 | `--sf-b0` | 0.625 | 10 | `--sf-c0` | 1.25 | 20 |
| `--sf-a1` | 0.0625 | 1 | `--sf-b1` | 0.6875 | 11 | `--sf-c1` | 1.375 | 22 |
| `--sf-a2` | 0.125 | 2 | `--sf-b2` | 0.75 | 12 | `--sf-c2` | 1.5 | 24 |
| `--sf-a3` | 0.1875 | 3 | `--sf-b3` | 0.8125 | 13 | `--sf-c3` | 1.625 | 26 |
| `--sf-a4` | 0.25 | 4 | `--sf-b4` | 0.875 | 14 | `--sf-c4` | 1.75 | 28 |
| `--sf-a5` | 0.3125 | 5 | `--sf-b5` | 0.9375 | 15 | `--sf-c5` | 1.875 | 30 |
| `--sf-a6` | 0.375 | 6 | `--sf-b6` | 1 | 16 | `--sf-c6` | 2 | 32 |
| `--sf-a7` | 0.4375 | 7 | `--sf-b7` | 1.0625 | 17 | `--sf-c7` | 2.125 | 34 |
| `--sf-a8` | 0.5 | 8 | `--sf-b8` | 1.125 | 18 | `--sf-c8` | 2.25 | 36 |
| `--sf-a9` | 0.5625 | 9 | `--sf-b9` | 1.1875 | 19 | `--sf-c9` | 2.375 | 38 |

| Token | rem | px | Token | rem | px | Token | rem | px |
|:---|---:|---:|:---|---:|---:|:---|---:|---:|
| `--sf-d0` | 2.5 | 40 | `--sf-e0` | 5 | 80 | `--sf-f0` | 10 | 160 |
| `--sf-d1` | 2.75 | 44 | `--sf-e1` | 5.5 | 88 | `--sf-f1` | 11 | 176 |
| `--sf-d2` | 3 | 48 | `--sf-e2` | 6 | 96 | `--sf-f2` | 12 | 192 |
| `--sf-d3` | 3.25 | 52 | `--sf-e3` | 6.5 | 104 | `--sf-f3` | 13 | 208 |
| `--sf-d4` | 3.5 | 56 | `--sf-e4` | 7 | 112 | `--sf-f4` | 14 | 224 |
| `--sf-d5` | 3.75 | 60 | `--sf-e5` | 7.5 | 120 | `--sf-f5` | 15 | 240 |
| `--sf-d6` | 4 | 64 | `--sf-e6` | 8 | 128 | `--sf-f6` | 16 | 256 |
| `--sf-d7` | 4.25 | 68 | `--sf-e7` | 8.5 | 136 | `--sf-f7` | 17 | 272 |
| `--sf-d8` | 4.5 | 72 | `--sf-e8` | 9 | 144 | `--sf-f8` | 18 | 288 |
| `--sf-d9` | 4.75 | 76 | `--sf-e9` | 9.5 | 152 | `--sf-f9` | 19 | 304 |

| Token | rem | px | Token | rem | px | Token | rem | px |
|:---|---:|---:|:---|---:|---:|:---|---:|---:|
| `--sf-g0` | 20 | 320 | `--sf-h0` | 40 | 640 | `--sf-i0` | 80 | 1280 |
| `--sf-g1` | 22 | 352 | `--sf-h1` | 44 | 704 | `--sf-i1` | 88 | 1408 |
| `--sf-g2` | 24 | 384 | `--sf-h2` | 48 | 768 | `--sf-i2` | 96 | 1536 |
| `--sf-g3` | 26 | 416 | `--sf-h3` | 52 | 832 | `--sf-i3` | 104 | 1664 |
| `--sf-g4` | 28 | 448 | `--sf-h4` | 56 | 896 | `--sf-i4` | 112 | 1792 |
| `--sf-g5` | 30 | 480 | `--sf-h5` | 60 | 960 | `--sf-i5` | 120 | 1920 |
| `--sf-g6` | 32 | 512 | `--sf-h6` | 64 | 1024 | `--sf-i6` | 128 | 2048 |
| `--sf-g7` | 34 | 544 | `--sf-h7` | 68 | 1088 | `--sf-i7` | 136 | 2176 |
| `--sf-g8` | 36 | 576 | `--sf-h8` | 72 | 1152 | `--sf-i8` | 144 | 2304 |
| `--sf-g9` | 38 | 608 | `--sf-h9` | 76 | 1216 | `--sf-i9` | 152 | 2432 |

L’esempio usa le primitive nel CSS del progetto:

```css
.project-card {
    inline-size: var(--sf-f0); /* 160 px */
    padding: var(--sf-c2);     /* 24 px */
    gap: var(--sf-b2);         /* 12 px */
}
```

Se un valore rappresenta un ruolo ricorrente nell’interfaccia, assegna un nome significativo a una variabile del progetto e falla puntare alla primitiva.

### Conversione da e verso i pixel

Da un livello ai pixel:

```text
pixel = inizio del gruppo + incremento × cifra

c8 = 20 + 2 × 8 = 36 px
d6 = 40 + 4 × 6 = 64 px
f2 = 160 + 16 × 2 = 192 px
```

Dai pixel a un livello:

1. Scegli il gruppo con il valore iniziale più alto che non superi il numero.
2. Sottrai il valore iniziale.
3. Dividi il risultato per l’incremento del gruppo per ottenere la cifra.

```text
48 px → gruppo D (40): 48 − 40 = 8, 8 ÷ 4 = 2 → d2
16 px → gruppo B (10): 16 − 10 = 6, 6 ÷ 1 = 6 → b6
```

Se la divisione non dà un intero, scegli il livello più vicino. La scala offre una serie comune di misure; introdurre un’eccezione costa più di una differenza di due pixel.

**Calcolo mentale.** Ricorda le due serie di raddoppi: i valori iniziali dei gruppi sono 10, 20, 40, 80, 160, 320, 640 e 1280; gli incrementi sono 1, 2, 4, 8, 16, 32, 64 e 128. Una lettera identifica entrambi i valori.

### Valori speciali

- `--sf-0` equivale a zero.
- `--sf-auto` — `auto`.
- `--sf-px` equivale esattamente a un pixel CSS. È lo spessore previsto per i tratti sottili: bordi, separatori, contorni e anelli di focus. `--sf-a1` è espresso in `rem` e crescerebbe insieme al carattere, mentre il tratto deve rimanere sottile.

### Misure di layout

Tre misure sono dedicate alle pagine con pannelli. La pagina le limita in base allo spazio disponibile.

| Variabile | Valore | Uso |
|:---|:---|:---|
| `--sf-layout-reading-width` | `var(--sf-h2)`, 48rem | Larghezza della colonna di lettura, per una conversazione o un articolo tra pannelli |
| `--sf-layout-floating-panel-width` | `g2 + b6`, 25rem | Larghezza di un pannello sospeso nell’angolo della pagina, per esempio una chat o la guida |
| `--sf-layout-floating-panel-height` | `h0 + d0`, 42.5rem | Altezza dello stesso pannello |

La colonna di lettura corrisponde a un livello della scala. Le dimensioni del pannello sospeso combinano due livelli perché non corrispondono a una singola primitiva. Per un set che richiede un pannello sospeso usa queste misure.

```css
.conversation {
  inline-size: 100%;
  max-inline-size: var(--sf-layout-reading-width);
  margin-inline: auto;
}

.chat-window {
  position: fixed;
  inset-block-end: var(--sf-space-2);
  inset-inline-end: var(--sf-space-2);
  inline-size: min(var(--sf-layout-floating-panel-width), 100vi - 2 * var(--sf-space-2));
  block-size: min(var(--sf-layout-floating-panel-height), 100vb - 2 * var(--sf-space-2));
}
```

Per un pannello fisso accanto alla colonna di lettura serve di solito una soglia specifica oltre la quale mantenerlo ancorato. Vedi [Pannello laterale](/it/smart/overlays/drawer/#pannello-ancorato).

### Multipli di quattro

L’altezza finale di un elemento visibile (pulsante, campo, voce di elenco o riga di testo) è un multiplo di `0.25rem`, cioè 4 px se `1rem = 16px`. Le parti interne possono avere dimensioni intermedie. La regola vale per tutte le altezze dei controlli e delle righe del testo principale. Per i titoli tre altezze di riga fanno eccezione e misurano 18 o 26 px ([Una scala dimensionale comune](/it/guide/size-and-type/size-ladder/) e [Tipografia](/it/guide/size-and-type/typography/)).

### Vedi anche

- [Livelli proporzionali](#livelli-proporzionali) — livelli delle scale adattive.
- [Spessore](/it/guide/size-and-type/borders-and-radii/#spessore) — spessore del bordo `--sf-px`.
- [Tutte le variabili](/it/guide/colour/all-tokens/) — ruoli e livelli adattivi basati sulle primitive.

## Livelli proporzionali

Tutte le scale adattive usano la stessa notazione per i livelli proporzionali. Il nome comunica la dimensione relativa senza bisogno di una tabella.

Quasi tutte le scale adattive del framework seguono lo stesso criterio: `1` è il livello normale, le frazioni sono più piccole e i numeri interi superiori a uno sono più grandi.

```text
… 1/4  1/3  1/2  [1]  2  3  4 …
          minore   normale   maggiore
```

`1/2` indica una misura inferiore al normale e `3` una sensibilmente più grande. Per le dimensioni si evitano sigle come `sm` e `lg`, riservate ai prefissi di larghezza dello schermo ([Larghezza dello schermo e breakpoint](/it/guide/utilities/conditions/#larghezza-della-finestra-e-breakpoint)).

In famiglie diverse, uno stesso livello identifica **lo stesso ruolo** e può assumere misure diverse. `--sf-space-1` (12/16 px), `--sf-text--size-1` (14/16 px) e `--sf-radius-1` (8 px) sono il livello normale della propria famiglia. Quando le scale devono corrispondere, il collegamento è esplicito: l’altezza del controllo di dimensione `1` deriva dall’altezza di riga del testo `1` ([Una scala dimensionale comune](/it/guide/size-and-type/size-ladder/)), il raggio di un blocco di livello `3` deriva dalla spaziatura di livello `3` ([Angoli arrotondati](/it/guide/size-and-type/borders-and-radii/#arrotondamenti)).

### Vedi anche

- [Dimensioni adattive](/it/guide/size-and-type/adaptive-sizing/) — valori dei livelli su mobile e desktop.
- [Una scala dimensionale comune](/it/guide/size-and-type/size-ladder/) — scala delle dimensioni dei componenti.
- [Larghezza dello schermo e breakpoint](/it/guide/utilities/conditions/#larghezza-della-finestra-e-breakpoint) — prefissi di larghezza.
