---
title: "Opacità"
description: "Rende semitrasparenti l’elemento e il suo contenuto."
---

# Opacità

Le classi `opacity-*` impostano l’opacità dell’intero elemento, compresi sfondo, testo, bordo ed elementi figli. Usale per attenuare un elemento o per farlo apparire al passaggio del puntatore.

## Esempio

### Scala

Il numero del livello indica le decine percentuali di opacità: `opacity-3` corrisponde al 30% e `opacity-full` al 100%.

:::example {id="utilities/filters/opacity" label="Livelli di opacità"}
:::

### Al passaggio del puntatore

Passa il puntatore sul pulsante per renderlo opaco.

:::example {id="utilities/filters/opacity-hover" label="hover:opacity-full"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `opacity-1` | `opacity: var(--sf-opacity-10, 0.1)` | — |
| `opacity-2` | `opacity: var(--sf-opacity-20, 0.2)` | — |
| `opacity-3` | `opacity: var(--sf-opacity-30, 0.3)` | — |
| `opacity-4` | `opacity: var(--sf-opacity-40, 0.4)` | — |
| `opacity-5` | `opacity: var(--sf-opacity-50, 0.5)` | — |
| `opacity-6` | `opacity: var(--sf-opacity-60, 0.6)` | — |
| `opacity-7` | `opacity: var(--sf-opacity-70, 0.7)` | — |
| `opacity-8` | `opacity: var(--sf-opacity-80, 0.8)` | — |
| `opacity-9` | `opacity: var(--sf-opacity-90, 0.9)` | — |
| `opacity-full` | `opacity: 1` | — |
| `opacity-0` | `opacity: 0` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo. Stati: `hover:`. Esempio: `hover:opacity-1`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-opacity-10` | `10%` |
| `--sf-opacity-20` | `20%` |
| `--sf-opacity-30` | `30%` |
| `--sf-opacity-40` | `40%` |
| `--sf-opacity-50` | `50%` |
| `--sf-opacity-60` | `60%` |
| `--sf-opacity-70` | `70%` |
| `--sf-opacity-80` | `80%` |
| `--sf-opacity-90` | `90%` |

## Utilizzo

### Scala

| Classe | Token | Opacità risultante |
| :--- | :--- | ---: |
| `opacity-0` | — | 0 |
| `opacity-1` … `opacity-9` | `--sf-opacity-10` … `--sf-opacity-90` | 10% … 90% |
| `opacity-full` | — | 1 |

### Opacità dell’elemento o del colore

`opacity-*` rende trasparente tutto il contenuto, testo compreso. Se vuoi uno sfondo semitrasparente, scegli un ruolo di sfondo adatto (`bg-*-state-*`, `bg-*-container`) e lascia opaco il testo per conservarne il contrasto.

```html
<button class="opacity-6 hover:opacity-full transition" type="button">Dettagli</button>
```

## Limiti

- Un elemento trasparente, anche con `opacity-0`, continua a occupare spazio, ricevere clic e focus ed essere letto dai lettori di schermo. Per ignorare i clic aggiungi [`pointer-events-none`](/it/utilities/forms/pointer-events/). Per nasconderlo del tutto, rimuovilo sia dal flusso sia dall’albero di accessibilità.
- Il testo su un elemento semitrasparente perde contrasto. Controllalo sia nel tema chiaro sia in quello scuro.
- Un valore inferiore a `1` crea un nuovo contesto di sovrapposizione.

## Vedi anche

- [Opacità dell’elemento](/it/utilities/filters/filter-opacity/)
- [Opacità](/it/guide/colour/transparency/)
- [Fusione dei colori](/it/utilities/filters/mix-blend-mode/)
