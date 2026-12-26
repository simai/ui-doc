---
title: "Tipo di gradiente"
description: "Disegna un gradiente di sfondo lineare con direzione o angolo specificato, radiale o conico, a due o tre tappe."
---

# Tipo di gradiente

Le classi `bg-gradient-to-*` e `gr-*` disegnano un gradiente di sfondo usando i colori delle classi `from-*`, `via-*`, `to-*` oppure `gr1-*`, `gr2-*`, `gr3-*`. Usa `bg-gradient-to-*` per una transizione lineare in una direzione e `gr-*` per un gradiente lineare con angolo specificato, radiale o conico. `bg-none` rimuove l’immagine di sfondo.

## Esempio

### Direzione

Gradiente lineare da `from-primary` a `to-tertiary` in otto direzioni.

:::example {id="utilities/background/background-gradient-type" label="bg-gradient-to-*"}
:::

### Tipo e numero di tappe

Colori `gr1-primary gr2-tertiary gr3-warning`. Le classi con `-2` usano le prime due tappe, quelle con `-3` le usano tutte e tre.

:::example {id="utilities/background/background-gradient-type-kinds" label="gr-line, gr-radial e gr-conic"}
:::

### Angolo

Il gradiente lineare `gr-line-*` segue l’angolo impostato dalla variabile `--sf-gradient--angle`. Il valore predefinito `90deg` va da sinistra a destra.

:::example {id="utilities/background/background-gradient-type-angle" label="--sf-gradient--angle"}
:::

### Larghezza dello schermo

Con un prefisso di larghezza la classe si applica dalla soglia indicata in poi. Ridimensiona la finestra: il gradiente è inizialmente lineare, diventa radiale da `md` e conico da `xl`.

:::example {id="utilities/background/background-gradient-type-responsive" label="Tipo di gradiente secondo la larghezza dello schermo"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `bg-none` | `background-image: none` | — |
| `bg-gradient-to-t` | `background-image: linear-gradient(to top in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-tr` | `background-image: linear-gradient(to top right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-r` | `background-image: linear-gradient(to right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-br` | `background-image: linear-gradient(to bottom right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-b` | `background-image: linear-gradient(to bottom in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-bl` | `background-image: linear-gradient(to bottom left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-l` | `background-image: linear-gradient(to left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-tl` | `background-image: linear-gradient(to top left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |

Per i nomi precedenti delle classi di questo modulo e le relative sostituzioni, vedi [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): breakpoint `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nessun prefisso di stato. Esempio: `sm:gr-line-2`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-gradient--color-1` | Definito dal tema |
| `--sf-gradient--color-2` | Definito dal tema |
| `--sf-gradient--color-3` | Definito dal tema |
| `--sf-gradient--angle` | `90deg` |

## Utilizzo

### Come scegliere

| Classi | Risultato |
| :--- | :--- |
| `bg-gradient-to-t`, `-tr`, `-r`, `-br`, `-b`, `-bl`, `-l`, `-tl` | Transizione lineare verso un lato o un angolo dell’elemento |
| `gr-line-2`, `gr-line-3` | Transizione lineare con angolo `--sf-gradient--angle` |
| `gr-radial-2`, `gr-radial-3` | Transizione dal centro ai bordi |
| `gr-conic-2`, `gr-conic-3` | Transizione circolare intorno al centro |
| `bg-none` | Rimuove l’immagine di sfondo |

Le classi `bg-gradient-to-*` suppliscono alla tappa mancante e funzionano con due o tre colori. Nelle classi `gr-*` il numero nel nome indica quante tappe vengono usate.

```html
<div class="bg-gradient-to-br from-primary via-tertiary to-warning h-f0"></div>
<div class="gr-radial-2 gr1-primary-container gr2-surface-page h-f0"></div>
```

### Angolo personalizzato

Imposta l’angolo del gradiente lineare `gr-line-*` con una variabile nel CSS del progetto:

```css
.hero {
  --sf-gradient--angle: 135deg;
}
```

## Limiti

- Senza un colore iniziale (`from-*` o `gr1-*`) il gradiente non viene disegnato.
- `gr-*` supporta i prefissi di larghezza. `bg-gradient-to-*` e `bg-none` non li supportano.
- Le classi di gradiente impostano `background-image` e sostituiscono l’immagine di sfondo sullo stesso elemento.

## Vedi anche

- [Tappe del gradiente](/it/utilities/background/background-gradient-stops/)
- [Gradiente di sfondo](/it/utilities/background/background-gradient-background/)
- [Ritaglio dello sfondo](/it/utilities/background/background-clip/)
