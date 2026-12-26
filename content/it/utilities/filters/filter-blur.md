---
title: "Sfocatura dell’elemento"
description: "Sfoca l’elemento e il suo contenuto con intensità bassa, media o alta."
---

# Sfocatura dell’elemento

Le classi `blur-*` sfocano l’intero elemento, compresi immagine, testo e sfondo. Usale per il segnaposto di un’immagine in caricamento, per attenuare lo sfondo di una finestra di dialogo o per un effetto al passaggio del puntatore.

## Esempio

### Scala

Tre livelli di sfocatura e il valore zero. `blur` e `blur-medium` danno lo stesso risultato.

:::example {id="utilities/filters/filter-blur" label="Livelli di sfocatura"}
:::

### Al passaggio del puntatore

Passa il puntatore sull’immagine per renderla nitida.

:::example {id="utilities/filters/filter-blur-hover" label="hover:blur-none"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `blur-small` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-small))` | — |
| `blur-medium` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-medium))` | — |
| `blur-large` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-large))` | — |
| `blur-none` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-none))` | — |

Per i nomi precedenti delle classi di questo modulo e le relative sostituzioni, vedi [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo. Stati: `hover:`. Esempio: `hover:blur-small`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-blur-small` | `var(--sf-a2); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-medium` | `var(--sf-a4); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-large` | `var(--sf-a8); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-none` | `var(--sf-a0)` |

## Utilizzo

### Scegliere il livello

| Classe | Token | Raggio |
| :--- | :--- | ---: |
| `blur-none` | `--sf-blur-none` | 0 |
| `blur-small` | `--sf-blur-small` | 2px |
| `blur`, `blur-medium` | `--sf-blur-medium` | 4px |
| `blur-large` | `--sf-blur-large` | 8px |

I valori si riferiscono a `1rem = 16px`. Le classi di [sfocatura dello sfondo](/it/utilities/backdrop-filter/backdrop-blur/) leggono gli stessi token, perciò modificarne uno influisce su entrambe le famiglie.

### Effetto al passaggio del puntatore

La classe `transition` rende graduale il cambio di filtro:

```html
<img class="blur-large hover:blur-none transition" src="photo.jpg" alt="Fotografia">
```

Usa `blur-none` per rimuovere la sfocatura applicata da una classe con prefisso di stato o di breakpoint.

## Limiti

- Sull’elemento è attiva una sola classe filtro. Ogni classe delle famiglie `blur-*`, `brightness-*`, `contrast-*`, `grayscale`, `hue-rotate-*`, `invert`, `saturate-*` e `sepia` imposta l’intera proprietà `filter` e azzera le funzioni delle altre famiglie. Nella combinazione `blur-small grayscale` prevale quindi la classe la cui regola compare per ultima nel CSS. Per combinare due filtri, applica la seconda classe a un elemento contenitore.
- Anche una classe con `hover:` imposta l’intero filtro: al passaggio del puntatore sostituisce quello dell’elemento.
- Ogni valore, compreso `blur-none`, crea un nuovo contesto di sovrapposizione e un blocco contenitore per i discendenti con `position: fixed`.

## Vedi anche

- [Sfocatura dello sfondo dell’elemento](/it/utilities/backdrop-filter/backdrop-blur/)
- [Opacità](/it/utilities/filters/opacity/)
- [Fusione dei colori](/it/utilities/filters/mix-blend-mode/)
