---
title: "Gradienti"
description: "Sei gradienti pronti per la pagina: alone, tinta, riquadro acceso, copertina, ombreggiatura sotto una didascalia e dissolvenza al bordo."
---

# Gradienti

I gradienti decorano la pagina preservando la leggibilità: un alone nella sezione iniziale, una tinta leggera sotto l’intestazione, un riquadro acceso per un piano tariffario, una copertina segnaposto senza foto, un’ombreggiatura per una didascalia sull’immagine o una dissolvenza al bordo di un testo lungo. Ogni variante richiede una sola classe `gradient-<tipo>`. I colori derivano dai toni della tavolozza e dai livelli di opacità, così il gradiente si adatta ai temi chiaro e scuro. Il gradiente si sovrappone sempre allo sfondo uniforme della superficie.

Per transizioni personalizzate consulta [Tipo di gradiente](/it/utilities/background/background-gradient-type/) e [Tappe del gradiente](/it/utilities/background/background-gradient-stops/).

## Esempio

### Sei varianti

:::example {id="utilities/background/gradient" label="gradient-glow, -tint, -duo, -cover, -scrim, -fade"}
:::

### Colore e direzione

`gradient-color-<tonalità>` imposta il colore principale, `gradient-to-<tonalità>` il secondo colore e `gradient-dir-<lato>` la direzione. In loro assenza vengono usati primary e tertiary del tema.

:::example {id="utilities/background/gradient-colour" label="gradient-color-*, gradient-to-*, gradient-dir-*"}
:::

### Intensità

Le varianti trasparenti (`gradient-glow`, `gradient-tint`) hanno quattro livelli di opacità: 8, 12, 16 (predefinito) e 24. Sotto un testo usa 8 o 12.

:::example {id="utilities/background/gradient-strength" label="gradient-strength-*"}
:::

### Didascalia sull’immagine

`gradient-scrim` scurisce gradualmente la parte inferiore della foto per rendere leggibile una didascalia bianca su qualsiasi immagine. `gradient-scrim-plate` crea una fascia scura uniforme per una didascalia breve.

:::example {id="utilities/background/gradient-scrim" label="gradient-scrim e gradient-scrim-plate"}
:::

## Classi

| Classe | Comportamento |
|:---|:---|
| `gradient-glow` | Due aloni tenui e trasparenti negli angoli superiori, per la sezione iniziale e gli stati vuoti |
| `gradient-glow-spot` | Insieme a `gradient-glow`: un solo alone circolare (`--sf-gradient--spot-x`, `--sf-gradient--spot-y`, `--sf-gradient--spot-size`) |
| `gradient-tint` | Tinta trasparente dal bordo che sfuma a `--sf-gradient--tint-size` |
| `gradient-duo` | Transizione opaca tra due toni. Testo, icone e pulsanti interni diventano automaticamente bianchi |
| `gradient-cover` | Transizione chiara di una sola tonalità, scura nel tema scuro, con testo dello stesso tono. Per copertine segnaposto |
| `gradient-scrim` | Ombreggiatura sotto una didascalia sull’immagine, con testo bianco |
| `gradient-scrim-plate` | Insieme a `gradient-scrim`: fascia scura uniforme al posto della sfumatura |
| `gradient-fade` | Maschera: il bordo dell’elemento scompare gradualmente su `--sf-gradient--fade-size` |
| `gradient-text` | Gradiente all’interno delle lettere |
| `gradient-color-<tonalità>` | Colore principale: `primary`, `secondary`, `tertiary` o una tonalità della tavolozza (da `red` a `gray`). Lo stesso vale per `sf-hue-<tonalità>` |
| `gradient-to-<tonalità>` | Secondo colore della transizione |
| `gradient-strength-8`, `-12`, `-16`, `-24` | Intensità delle varianti trasparenti |
| `gradient-dir-t`, `-tr`, `-r`, `-br`, `-b`, `-bl`, `-l`, `-tl` | Direzione della transizione |

## Variabili

| Variabile | Cosa imposta |
|:---|:---|
| `--sf-gradient--angle` | Angolo della transizione, modificabile con le classi `gradient-dir-*` |
| `--sf-gradient--strength` | Intensità delle varianti trasparenti, valore predefinito 16 |
| `--sf-gradient--tint-size` | Distanza entro cui sfuma `gradient-tint` |
| `--sf-gradient--fade-size` | Larghezza della dissolvenza `gradient-fade` |
| `--sf-gradient--scrim-ramp` | Altezza della porzione sfumata di `gradient-scrim` |
| `--sf-gradient--spot-x`, `--sf-gradient--spot-y`, `--sf-gradient--spot-size` | Posizione e dimensione dell’alone `gradient-glow-spot` |

## Utilizzo

| Obiettivo | Classe |
|:---|:---|
| Sezione iniziale, stato vuoto | `gradient-glow` |
| Intestazione della sezione, scheda delle impostazioni | `gradient-tint` |
| Riquadro acceso per un piano tariffario o un invito all’azione | `gradient-duo` |
| Copertina senza foto, segnaposto da 64 px in su | `gradient-cover` |
| Didascalia su una foto | `gradient-scrim` |
| Indicazione di altro contenuto al bordo di un testo troncato | `gradient-fade` |

```html
<section class="gradient-glow bg-surface-page p-6">…</section>
<div class="gradient-duo gradient-color-teal radius-2 p-4">…</div>
```

## Limiti

- Il gradiente imposta `background-image` e sostituisce l’immagine di sfondo sullo stesso elemento. Inserisci la foto in un elemento separato sotto `gradient-scrim`.
- Le varianti trasparenti vengono disegnate sul fondo della superficie. Assegna all’elemento uno sfondo uniforme (`bg-surface-page`, `bg-surface-container`).
- Gli avatar mantengono un riempimento uniforme. `gradient-cover` è destinato a segnaposto da 64 px in su.

## Vedi anche

- [Tipo di gradiente](/it/utilities/background/background-gradient-type/)
- [Tappe del gradiente](/it/utilities/background/background-gradient-stops/)
- [Colore di sfondo](/it/utilities/background/background-color/)
