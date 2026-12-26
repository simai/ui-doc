---
title: "Valori"
description: "Come scegliere i valori delle utilità tra scale del sistema, misure, frazioni, colori semantici e valori specifici delle proprietà."
---

# Valori

Il valore è l'ultima parte del nome di un'utilità. Le proprietà accettano famiglie di valori diverse. Qui trovi i criteri per scegliere la famiglia appropriata.

## Scala dell'interfaccia: `0`, `1/4`, `1/3`, `1/2`, da `1` a `8`

Le spaziature e gli intervalli (`p-`, `m-`, `gap-`, `space-x-`) usano i livelli della scala semantica. Ogni livello fa riferimento a un token `--sf-space-*`:

```css
.p-2 { padding: var(--sf-space-2); }
```

Sono valori **proporzionali**: conta la posizione sulla scala, quindi `2` è maggiore di `1` e `1/2` è minore di `1`. La scala è la stessa delle dimensioni dei componenti (vedi [Livelli proporzionali](/it/guide/size-and-type/scales/#livelli-proporzionali) e [Scala di spaziatura](/it/guide/size-and-type/spacing/#scala-delle-spaziature)). I livelli frazionari servono per le distanze ridotte, quelli interi per le maggiori.

Il token cambia con il dispositivo. Su uno schermo stretto `--sf-space-1` vale `--sf-b2`; da `lg` in poi vale `--sf-b6`. La classe `p-1` rimane la stessa, ma lo spazio aumenta. Di solito il ritmo dell'interfaccia si adatta quindi senza una condizione di larghezza (vedi [Modalità mobile e desktop](/it/guide/utilities/conditions/#modalità-mobile-e-desktop)). Consulta la tabella dei [valori di spaziatura](/it/guide/size-and-type/spacing-scale/) per i valori su telefono e desktop.

Lo stesso principio vale per il testo. Le classi da `text-1` a `text-12` e quelle frazionarie da `text-1/4` a `text-1/2` ricavano dimensione del carattere e altezza di riga dai token tipografici. Vedi [Tipografia](/it/guide/size-and-type/typography/).

## Valori assoluti da `a0` a `i9`

Per una dimensione precisa usa la scala di base, che identifica ogni valore con una lettera per l'intervallo e una cifra, da `a0` a `i9`. Ogni valore corrisponde a un primitivo da `--sf-a0` a `--sf-i9`, espresso in `rem`.

```html
<div class="w-c4 h-b8">…</div>
<div class="p-b4">…</div>
```

Puoi usare valori assoluti per dimensioni, spaziature, posizione e traslazione (`p-a4`, `m-top-b2`, `top-c0`, `translate-x-a8`). Sceglili quando la misura deve restare fissa, ad esempio per un'icona, un avatar o una colonna di larghezza prestabilita. Per il ritmo dell'interfaccia preferisci la [scala dell'interfaccia](#scala-dell-interfaccia-0-1-4-1-3-1-2-da-1-a-8), che si adatta al dispositivo.

Il valore speciale `px` corrisponde a un pixel CSS e serve per linee sottili (`h-px`). Le utilità non ammettono altre dimensioni espresse in pixel. I pixel delle tabelle di riferimento sono conversioni calcolate con `1rem = 16px`, utili per leggere la tabella.

## Frazioni, percentuali e finestra

Le dimensioni relative al genitore si esprimono con una **frazione**: `w-1/2`, `w-2/3`, `w-3/4`, `w-5/12`. I denominatori ammessi sono 2, 3, 4, 5, 6 e 12; i dodicesimi corrispondono alla griglia a dodici colonne. `full` equivale al 100% (`w-full`, `h-full`).

La larghezza accetta anche **percentuali** intere da 1 a 99: `w-23` assegna `width: 23%`.

Usa `screen` per una misura relativa alla finestra: `w-screen`, `h-screen`, `h-screen-1/2`, `min-h-screen`. Per i browser mobili, in cui la barra degli indirizzi modifica l'altezza visibile, esistono `h-screen-small`, `h-screen-large` e `h-screen-dynamic`. I rispettivi token usano le unità di viewport corrispondenti.

Per dimensionare in base al contenuto usa `min`, `max` e `fit`, ad esempio `w-min`, `w-fit` e `min-w-fit`. Per le tracce di una griglia usa `fr`, come in `auto-cols-fr` e `auto-rows-fr`.

## Valori con nome e valori binari

Molte proprietà accettano parole come `auto`, `none`, `hidden`, `scroll`, `cover`, `contain` e `subgrid`. Per le proprietà a due stati si usano coppie come `italic` e `italic-none`, `visible` e `invisible`, `grow` e `grow-none`, `shrink` e `shrink-none`.

## Numeri specifici delle proprietà

In alcune utilità il numero rappresenta un'unità della proprietà stessa. I valori sono pochi e prestabiliti:

- rotazione e inclinazione si esprimono in gradi: `rotate-45` (45°), `rotate-90`, `skew-x-3`. I valori sono 0, 1, 2, 3, 5, 15, 45, 90 e 180; per l'inclinazione si arriva a 15;
- l'opacità si esprime in decimi: `opacity-5` vale 0,5 e `opacity-full` vale 1;
- l'ordine usa i numeri da `order-1` a `order-12`, più `order-first` e `order-last`;
- il livello di sovrapposizione usa `z-0` fino a `z-9`, `z--1` e `z-auto`;
- le proporzioni si esprimono tramite il rapporto tra i lati: `aspect-16x9`, `aspect-1x1`.

## Colori

Il colore dell'utilità è un **ruolo cromatico**, il cui valore cambia automaticamente tra tema chiaro e scuro. Consulta [Ruoli cromatici](/it/guide/colour/colour-roles/).

```html
<div class="bg-primary color-on-primary">…</div>
<div class="bg-surface-container border-1 border-outline-variant">…</div>
```

Abbina lo sfondo al ruolo di primo piano corrispondente: per `bg-primary` usa il testo `color-on-primary`, per `bg-surface-container` usa `color-on-surface`. Per i bordi dei controlli usa `border-outline` e per quelli delle regioni `border-outline-variant`.

Tra i valori speciali ci sono `inherit` per ereditare il colore del genitore, `current` per usare il colore corrente del testo (utile per bordi e icone) e `transparent`.

Non esistono classi per i singoli gradini della palette. Nell'interfaccia scegli i ruoli e, se ti serve una tonalità che non corrisponde a un ruolo, consulta la [palette statica](/it/guide/colour/palettes/#palette-statica).

## Direzioni e allineamento

La direzione o l'allineamento può essere il valore stesso della classe:

| Valore | Uso |
|:---|:---|
| `row`, `col` | Direzione di Flex: `flex-row`, `flex-col` |
| `x`, `y` | Asse di ripetizione o scorrimento: `bg-repeat-x`, `resize-y`, `snap-x` |
| `start`, `end`, `center` | Allineamento lungo l'asse secondo la direzione di scrittura |
| `between`, `around`, `evenly` | Distribuzione dello spazio libero |
| `stretch`, `baseline` | Estensione o allineamento alla linea di base |
| `top`, `middle`, `bottom` | Allineamento verticale sulla riga: `text-middle` |

`start` ed `end` sono logici: in un documento RTL, `text-start` allinea il testo a destra.

**Vedi anche:** [Ruoli cromatici](/it/guide/colour/colour-roles/) per i colori, [Livelli proporzionali](/it/guide/size-and-type/scales/#livelli-proporzionali) e [Scala di spaziatura](/it/guide/size-and-type/spacing/#scala-delle-spaziature) per le dimensioni e [Tipografia](/it/guide/size-and-type/typography/) per i token di testo.
