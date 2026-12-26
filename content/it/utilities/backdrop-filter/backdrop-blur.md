---
title: "Sfocatura dello sfondo dell’elemento"
description: "Sfoca ciò che è visibile dietro l’elemento per ottenere un effetto vetro satinato."
---

# Sfocatura dello sfondo dell’elemento

Le classi `backdrop-blur-*` sfocano ciò che si trova dietro l’elemento, lasciando nitidi l’elemento e il suo contenuto. Usale per pannelli e intestazioni sovrapposti a immagini o contenuti scorrevoli.

## Esempio

### Scala

In ogni esempio il riquadro centrale è l’elemento a cui è applicata la classe. L’immagine sottostante cambia solo dentro il riquadro. `backdrop-blur` e `backdrop-blur-medium` danno lo stesso risultato.

:::example {id="utilities/backdrop-filter/backdrop-blur" label="Livelli di sfocatura dello sfondo"}
:::

### Al passaggio del puntatore

Passa il puntatore sull’immagine per sfocare lo sfondo dietro il riquadro.

:::example {id="utilities/backdrop-filter/backdrop-blur-hover" label="hover:backdrop-blur-large"}
:::

### Pannello effetto vetro

Il pannello combina un colore di sfondo semitrasparente definito dal ruolo, sfocatura e saturazione dello sfondo.

:::example {id="utilities/backdrop-filter/backdrop-blur-combined" label="Combinare i filtri di sfondo"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `backdrop-blur-small` | `--sf-backdrop-blur: blur(var(--sf-blur-small)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-medium` | `--sf-backdrop-blur: blur(var(--sf-blur-medium)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-large` | `--sf-backdrop-blur: blur(var(--sf-blur-large)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-none` | `--sf-backdrop-blur: blur(var(--sf-blur-none)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |

Per i nomi precedenti delle classi di questo modulo e le relative sostituzioni, vedi [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo. Stati: `hover:`. Esempio: `hover:backdrop-blur-small`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-blur-small` | `var(--sf-a2); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-backdrop-brightness` | Definito dal tema |
| `--sf-backdrop-contrast` | Definito dal tema |
| `--sf-backdrop-grayscale` | Definito dal tema |
| `--sf-backdrop-hue-rotate` | Definito dal tema |
| `--sf-backdrop-invert` | Definito dal tema |
| `--sf-backdrop-opacity` | Definito dal tema |
| `--sf-backdrop-saturate` | Definito dal tema |
| `--sf-backdrop-sepia` | Definito dal tema |
| `--sf-blur-medium` | `var(--sf-a4); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-large` | `var(--sf-a8); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-none` | `var(--sf-a0)` |

## Utilizzo

### Scegliere il livello

| Classe | Token | Raggio |
| :--- | :--- | ---: |
| `backdrop-blur-none` | `--sf-blur-none` | 0 |
| `backdrop-blur-small` | `--sf-blur-small` | 2px |
| `backdrop-blur`, `backdrop-blur-medium` | `--sf-blur-medium` | 4px |
| `backdrop-blur-large` | `--sf-blur-large` | 8px |

I valori si riferiscono a `1rem = 16px`. Gli stessi token sono usati dalle classi di [sfocatura dell’elemento](/it/utilities/filters/filter-blur/).

### Pannello effetto vetro

La sfocatura richiede uno sfondo semitrasparente, che mantiene il contrasto del testo mentre la sfocatura attenua i dettagli sottostanti.

```html
<header class="sticky top-0 bg-surface-container-strong backdrop-blur-large backdrop-saturate-3">…</header>
```

Puoi combinare sullo stesso elemento più famiglie di filtri di sfondo. Una classe con `hover:` si aggiunge agli altri filtri già attivi.

## Limiti

- L’effetto è visibile attraverso uno sfondo trasparente o semitrasparente. Uno sfondo opaco nasconde ciò che si trova dietro l’elemento.
- I filtri di sfondo possono combinarsi tra elementi annidati: un elemento con `backdrop-*` dentro un altro elemento filtrato risente anche del filtro dell’antenato. Per esempio, `backdrop-sepia` dentro `backdrop-blur` combina seppia e sfocatura.
- Ogni valore crea un nuovo contesto di sovrapposizione e un blocco contenitore per i discendenti con `position: fixed`.

## Vedi anche

- [Sfocatura dell’elemento](/it/utilities/filters/filter-blur/)
- [Luminosità dello sfondo dell’elemento](/it/utilities/backdrop-filter/backdrop-brightness/)
- [Saturazione dello sfondo](/it/utilities/backdrop-filter/backdrop-saturate/)
