---
title: "Larghezza massima del contenitore"
description: "Imposta un limite di larghezza personalizzato per i contenitori annidati sugli schermi larghi, sostituendo i limiti dei breakpoint."
---

# Larghezza massima del contenitore

Applica `max-container-{1–8}` a un elemento antenato per cambiare il limite di larghezza degli elementi [`container`](/it/utilities/layout/container/) annidati. Usalo quando, sugli schermi larghi, la pagina o una sezione deve essere più stretta o più larga del contenitore abituale.

## Esempio

Il contorno tratteggiato indica l’elemento `max-container-*`; lo sfondo indica il contenitore `container m-inline-auto` annidato. Allarga il viewport fino a `lg` o oltre per vedere il limite in azione. Sotto `lg` i tre contenitori hanno la stessa larghezza.

:::example {id="utilities/layout/max-container" label="container dentro max-container-1 e max-container-8"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `max-container-1` (`.max-container-1 .container`) | `width: 100%; da lg: max-width: var(--sf-container-1--size-max)` | — |
| `max-container-2` (`.max-container-2 .container`) | `width: 100%; da lg: max-width: var(--sf-container-2--size-max)` | — |
| `max-container-3` (`.max-container-3 .container`) | `width: 100%; da lg: max-width: var(--sf-container-3--size-max)` | — |
| `max-container-4` (`.max-container-4 .container`) | `width: 100%; da lg: max-width: var(--sf-container-4--size-max)` | — |
| `max-container-5` (`.max-container-5 .container`) | `width: 100%; da lg: max-width: var(--sf-container-5--size-max)` | — |
| `max-container-6` (`.max-container-6 .container`) | `width: 100%; da lg: max-width: var(--sf-container-6--size-max)` | — |
| `max-container-7` (`.max-container-7 .container`) | `width: 100%; da lg: max-width: var(--sf-container-7--size-max)` | — |
| `max-container-8` (`.max-container-8 .container`) | `width: 100%; da lg: max-width: var(--sf-container-8--size-max)` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezza del viewport — nessuna; stati — nessuno.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Variabili

Queste classi usano i token del tema. Modificare un token influisce su tutte le classi, i componenti e le regole del tema che lo usano. Impostalo nel tema del progetto. Vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-container-1--size-max` | `da lg: var(--sf-h5)` |
| `--sf-container-2--size-max` | `da lg: var(--sf-h6)` |
| `--sf-container-3--size-max` | `da lg: var(--sf-h8)` |
| `--sf-container-4--size-max` | `da lg: var(--sf-i0)` |
| `--sf-container-5--size-max` | `da lg: var(--sf-i1)` |
| `--sf-container-6--size-max` | `da lg: var(--sf-i2)` |
| `--sf-container-7--size-max` | `da lg: var(--sf-i3)` |
| `--sf-container-8--size-max` | `da lg: var(--sf-i4)` |

## Utilizzo

### Come funziona la classe

`max-container-{N}` agisce su ogni elemento nidificato con la classe `container`. Lascia l'elemento che porta la classe invariata:

- A ogni larghezza di visualizzazione, imposta `width: 100%`.
- Da `lg` verso l'alto, imposta `max-width: var(--sf-container-{N}--size-max)` al posto del limite del breakpoint del contenitore.

Il contenitore conserva la spaziatura interna. Sotto `lg` continua a seguire il normale dimensionamento per breakpoint.

```html
<body class="max-container-4">
  <header class="container m-inline-auto">…</header>
  <main class="container m-inline-auto">…</main>
</body>
```

### Scelta del valore

Numeri più alti consentono contenitori più larghi. Un limite inferiore alla larghezza prevista dal breakpoint restringe il contenitore; uno superiore ne consente l’espansione. `max-container-1` corrisponde al limite `lg`, `max-container-3` a `xl` e `max-container-4` a `xxl`. I limiti predefiniti sono 60rem per `1`, 64rem per `2`, 72rem per `3`, 80rem per `4`, 88rem per `5`, 96rem per `6`, 104rem per `7` e 112rem per `8`. Per modificarli in tutto il progetto, imposta nel tema le variabili `--sf-container-{N}--size-max` elencate nella tabella precedente.

## Limiti

- La classe mira agli elementi con la classe `container` semplice. Non ha alcun effetto su contenitori prefissati al breakpoint come `md:container`.
- Questa classe non ha alcun breakpoint o varianti di stato. Ad esempio, non c'è `md:max-container-4`.
- Il breakpoint `lg` dipende dalla larghezza del viewport, indipendentemente da quella dell’antenato.

## Vedi anche

- [Contenitore](/it/utilities/layout/container/)
- [Larghezza massima](/it/utilities/sizes/max-width/)
