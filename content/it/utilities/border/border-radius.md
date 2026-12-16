---
title: "Arrotondamento degli angoli"
description: "Arrotonda tutti gli angoli dell’elemento, quelli di un lato o un solo angolo, usando la scala dei raggi o un ruolo semantico."
---

# Arrotondamento degli angoli

Le classi `radius-*` impostano `border-radius` secondo la scala dei raggi del Framework, per l’intero elemento, per un lato o per un singolo angolo. Usale per assegnare a un elemento un raggio diverso da quello del suo ruolo o per arrotondare un blocco personalizzato come gli altri componenti.

## Esempio

### Scala

La scala va dagli angoli retti al cerchio. Sotto ogni campione trovi la classe che ne arrotonda gli angoli.

:::example {id="utilities/border/border-radius" label="Scala dei raggi"}
:::

### Raggi semantici

`radius-ui` è il raggio dei controlli, `radius-surface` quello dei blocchi. Un controllo interno ha angoli meno arrotondati del blocco che lo contiene.

:::example {id="utilities/border/border-radius-semantic" label="Raggi semantici e nomi alternativi"}
:::

### Lati

La classe di un lato ne arrotonda entrambi gli angoli e lascia gli altri due retti.

:::example {id="utilities/border/border-radius-sides" label="Arrotondamento di un lato"}
:::

### Angoli

La classe arrotonda un solo angolo. Il nome usa il lato logico orizzontale, quindi nelle scritture da destra a sinistra l’angolo passa al lato opposto.

:::example {id="utilities/border/border-radius-corners" label="Arrotondamento di un angolo"}
:::

### Larghezza dello schermo

Con un prefisso di larghezza, la classe si applica a partire dalla soglia indicata. Ridimensiona la finestra. All’inizio gli angoli sono retti, da `md` sono arrotondati e da `xl` la barra assume la forma di una capsula.

:::example {id="utilities/border/border-radius-responsive" label="Raggio in base alla larghezza dello schermo"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `radius-{valore}` | `border-radius: var(--sf-radius-{valore})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-ui` | `border-radius: var(--sf-radius--ui)` | — |
| `radius-surface` | `border-radius: var(--sf-radius--surface)` | — |
| `radius-top-{valore}` | `border-start-start-radius: var(--sf-radius-{valore}); border-start-end-radius: var(--sf-radius-{valore})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-{valore}` | `border-end-start-radius: var(--sf-radius-{valore}); border-end-end-radius: var(--sf-radius-{valore})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-inline-start-{valore}` | `border-start-start-radius: var(--sf-radius-{valore}); border-end-start-radius: var(--sf-radius-{valore})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-inline-end-{valore}` | `border-start-end-radius: var(--sf-radius-{valore}); border-end-end-radius: var(--sf-radius-{valore})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-inline-start-{valore}` | `border-start-start-radius: var(--sf-radius-{valore})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-inline-end-{valore}` | `border-start-end-radius: var(--sf-radius-{valore})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-inline-start-{valore}` | `border-end-start-radius: var(--sf-radius-{valore})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-inline-end-{valore}` | `border-end-end-radius: var(--sf-radius-{valore})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-ui` | `border-start-start-radius: var(--sf-radius--ui); border-start-end-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-ui` | `border-end-start-radius: var(--sf-radius--ui); border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-inline-start-ui` | `border-start-start-radius: var(--sf-radius--ui); border-end-start-radius: var(--sf-radius--ui)` | — |
| `radius-inline-end-ui` | `border-start-end-radius: var(--sf-radius--ui); border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-top-inline-start-ui` | `border-start-start-radius: var(--sf-radius--ui)` | — |
| `radius-top-inline-end-ui` | `border-start-end-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-inline-start-ui` | `border-end-start-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-inline-end-ui` | `border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-top-surface` | `border-start-start-radius: var(--sf-radius--surface); border-start-end-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-surface` | `border-end-start-radius: var(--sf-radius--surface); border-end-end-radius: var(--sf-radius--surface)` | — |
| `radius-inline-start-surface` | `border-start-start-radius: var(--sf-radius--surface); border-end-start-radius: var(--sf-radius--surface)` | — |
| `radius-inline-end-surface` | `border-start-end-radius: var(--sf-radius--surface); border-end-end-radius: var(--sf-radius--surface)` | — |
| `radius-top-inline-start-surface` | `border-start-start-radius: var(--sf-radius--surface)` | — |
| `radius-top-inline-end-surface` | `border-start-end-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-inline-start-surface` | `border-end-start-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-inline-end-surface` | `border-end-end-radius: var(--sf-radius--surface)` | — |

Per i nomi precedenti delle classi di questo modulo e le relative sostituzioni, vedi [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): breakpoint `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nessun prefisso di stato. Esempio: `sm:radius-0`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-radius-0` | `var(--sf-a0)` |
| `--sf-radius-1/3` | `0.125rem; da lg: var(--sf-a2)` |
| `--sf-radius-1/2` | `0.25rem; da lg: var(--sf-a4)` |
| `--sf-radius-1` | `var(--sf-a8)` |
| `--sf-radius-2` | `var(--sf-b2); da lg: var(--sf-b6)` |
| `--sf-radius-3` | `var(--sf-b6); da lg: var(--sf-c2)` |
| `--sf-radius-4` | `var(--sf-c2); da lg: var(--sf-c6)` |
| `--sf-radius--ui` | `var(--sf-radius-1\/2)` |
| `--sf-radius--surface` | `var(--sf-radius-1)` |
| `--sf-radius-square` | `0` |
| `--sf-radius-rounded` | `1000px` |

Nel CSS la barra nel nome della classe richiede un carattere di escape: `var(--sf-radius-1\/3)`.

## Utilizzo

### Scala

I primi quattro valori restano uguali a tutte le larghezze. A partire da `radius-2` gli angoli diventano più arrotondati sugli schermi di larghezza pari o superiore a `lg`.

| Classe | Token | Sotto `lg` | Da `lg` |
| :--- | :--- | ---: | ---: |
| `radius-0` | `--sf-radius-0` | 0 | 0 |
| `radius-1/3` | `--sf-radius-1\/3` | 2px | 2px |
| `radius-1/2` | `--sf-radius-1\/2` | 4px | 4px |
| `radius-1` | `--sf-radius-1` | 8px | 8px |
| `radius-2` | `--sf-radius-2` | 12px | 16px |
| `radius-3` | `--sf-radius-3` | 16px | 24px |
| `radius-4` | `--sf-radius-4` | 24px | 32px |
| `radius-rounded` | `--sf-radius-rounded` | 1000px | 1000px |

I valori si riferiscono a `1rem = 16px`. La scala è espressa in `rem`, quindi gli angoli crescono con la dimensione del carattere.

### Raggi semantici

Il nome indica l’impiego del raggio. Il valore corrispondente proviene dalla scala.

| Classe | Token | Valore | Utilizzo |
| :--- | :--- | :--- | :--- |
| `radius-ui` | `--sf-radius--ui` | `radius-1/2` — 4px | controllo piccolo, ad esempio un campo, un pulsante o una casella di controllo |
| `radius-surface` | `--sf-radius--surface` | `radius-1` — 8px | blocco grande, ad esempio una scheda, un pannello o una finestra modale |

Un componente standard ha già il raggio previsto per il suo ruolo. Aggiungi una classe se vuoi che un elemento specifico abbia un raggio diverso.

```html
<section class="bg-surface-container p-3 radius-surface">
  <div class="bg-surface p-2 radius-ui">Blocco annidato</div>
</section>
```

### Lati e angoli

Ogni valore della scala e ogni raggio semantico dispone di varianti per un lato o un singolo angolo. I lati orizzontali usano i nomi logici `inline-start` e `inline-end` e si scambiano posizione nelle scritture da destra a sinistra.

| Schema | Angoli arrotondati |
| :--- | :--- |
| `radius-top-{valore}` | entrambi gli angoli superiori |
| `radius-bottom-{valore}` | entrambi gli angoli inferiori |
| `radius-inline-start-{valore}` | entrambi gli angoli sul lato iniziale della riga |
| `radius-inline-end-{valore}` | entrambi gli angoli sul lato finale della riga |
| `radius-top-inline-start-{valore}` | angolo superiore all’inizio della riga |
| `radius-top-inline-end-{valore}` | angolo superiore alla fine della riga |
| `radius-bottom-inline-start-{valore}` | angolo inferiore all’inizio della riga |
| `radius-bottom-inline-end-{valore}` | angolo inferiore alla fine della riga |

Arrotonda il lato superiore dell’intestazione e quello inferiore del piè di pagina per seguire gli angoli della scheda:

```html
<div class="radius-top-surface">Intestazione della scheda</div>
<div class="radius-bottom-surface">Piè di pagina della scheda</div>
```

### Nomi alternativi

- `radius-square` equivale a `radius-0`.

Le classi `radius-round` e `radius-default` sono state rimosse. Sostituisci `radius-round` con `radius-rounded`. Al posto di `radius-default` usa `radius-surface` per un blocco o `radius-ui` per un controllo.

## Limiti

- Le classi per lati e angoli si basano sulle proprietà logiche, come `border-start-start-radius` e quelle correlate. Per i browser che non le supportano, il CSS distribuito imposta gli angoli fisici in base all’attributo `dir="rtl"` di un antenato.
- L’arrotondamento lascia visibile il contenuto che supera gli angoli. Se un’immagine o lo sfondo di un elemento figlio sporge dal bordo, applica `overflow-hidden` all’elemento arrotondato.
- Questa famiglia non dispone di prefissi di stato. Il raggio rimane invariato al passaggio del puntatore e al focus.

## Vedi anche

- [Spessore del bordo](/it/utilities/border/border-width/)
- [Colore del bordo](/it/utilities/border/border-color/)
- [Bordi](/it/guide/size-and-type/borders-and-radii/#bordi)
