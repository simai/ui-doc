---
title: "Spessore del contorno"
description: "Imposta lo spessore del contorno da 0 a 4 pixel."
---

# Spessore del contorno

Le classi `outline-{n}` impostano `outline-width`, lo spessore del contorno. Abbinale a `outline` o a una classe di stile. La scala principale comprende `outline-0`, `outline-1` e `outline-2`; la scala estesa aggiunge `3` e `4`. Il Framework segnala già il [focus da tastiera](/it/guide/size-and-type/focus/). Le classi con `focus-visible:` servono solo per personalizzare il contorno dell’elemento.

## Esempio

### Scala

L’etichetta indica la classe di spessore. `outline-primary outline-offset-2` imposta colore e distanza.

:::example {id="utilities/outline/outline-width" label="outline-0 … outline-4"}
:::

### Focus

Il contorno si ispessisce soltanto con il focus. Fai clic sul primo pulsante e raggiungi il secondo con Tab: `focus:` si attiva in entrambi i casi, `focus-visible:` solo con la tastiera.

:::example {id="utilities/outline/outline-width-states" label="focus: e focus-visible:"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `outline-1` | `outline-width: var(--sf-line--border); :where(.outline-1) { outline-style: solid }` | — |
| `outline-2` | `outline-width: var(--sf-line--indicator); :where(.outline-2) { outline-style: solid }` | — |
| `outline-3` | `outline-width: var(--sf-a3); :where(.outline-3) { outline-style: solid }` | — |
| `outline-4` | `outline-width: var(--sf-a4); :where(.outline-4) { outline-style: solid }` | — |
| `outline-0` | `outline-width: var(--sf-0); :where(.outline-0) { outline-style: solid }` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso di breakpoint. Stati: `focus-visible:` e `focus:`. Esempio: `focus-visible:outline-1`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-0` | `0` |

## Utilizzo

| Classe | Spessore con `1rem = 16px` |
| :--- | :--- |
| `outline-0` | 0 |
| `outline-1` | 1px |
| `outline-2` | 2px |
| `outline-3` | 3px |
| `outline-4` | 4px |

La classe di spessore non attiva il contorno, perché lo stile predefinito è `none`. Aggiungi `outline` del core o una classe di [stile](/it/utilities/outline/outline-style/).

### Classi outline e outline-none del core

| Classe | CSS |
| :--- | :--- |
| `outline` | `outline: var(--sf-px) var(--sf-outline-variant) solid` |
| `outline-none` | `outline-width: var(--sf-0)` |

`outline` disegna un contorno continuo di 1 px nel colore del bordo della superficie. Imposta insieme spessore, colore e stile. Le classi di spessore e colore consentono poi di regolare la singola proprietà. `outline-none` azzera lo spessore. Queste classi non hanno prefissi di breakpoint o di stato.

Il core disegna il focus da tastiera con la regola `:focus-visible` e le relative variabili. Vedi [Focus](/it/guide/size-and-type/focus/). Applicare `outline-none` a un elemento che riceve il focus nasconde anche questo indicatore. Anche `outline` può sostituirlo con il proprio contorno sottile. Per mantenerlo visibile, aggiungi classi di stato come `focus-visible:outline-2 focus-visible:outline-primary`.

```html
<button class="outline outline-1 outline-primary outline-offset-2 focus-visible:outline-4">Invia</button>
```

## Limiti

- `outline-0` azzera lo spessore del contorno. Su un elemento con il focus questo nasconde l’indicatore visivo.
- Questa famiglia non prevede breakpoint. Gli stati disponibili sono `focus:` e `focus-visible:`.

## Vedi anche

- [Stile del contorno](/it/utilities/outline/outline-style/)
- [Colore del contorno](/it/utilities/outline/outline-color/)
- [Distanza del contorno](/it/utilities/outline/outline-offset/)
- [Focus](/it/guide/size-and-type/focus/)
