---
title: "Spaziatura tra le colonne"
description: "Imposta la distanza tra le colonne usando la scala di spaziatura."
---

# Spaziatura tra le colonne

Le classi `col-gap-*` impostano `column-gap` su un valore della scala di spaziatura (`--sf-space-*`). Usale per distanziare le colonne di un blocco multicolonna ([`layout-col-*`](/it/utilities/layout-break/column/)) o gli elementi di un contenitore grid o flex.

## Esempio

### Scala

Ogni esempio mostra tre colonne con una spaziatura diversa. La linea tratteggiata evidenzia la separazione tra le colonne. L’etichetta sopra l’esempio indica la classe di spaziatura.

:::example {id="utilities/layout-break/column-gap" label="Scala della spaziatura tra colonne"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|

Per i nomi precedenti delle classi e i relativi sostituti, vedi [Nomi di classe precedenti](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

[Condizioni](/it/guide/utilities/conditions/): larghezza del viewport — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; stati — nessuno. Esempio: `sm:col-gap-0`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Variabili

Queste classi usano i token del tema. Modificare un token influisce su tutte le classi, i componenti e le regole del tema che lo usano. Impostalo nel tema del progetto. Vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; da lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; da lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; da lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); da lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); da lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); da lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); da lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); da lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); da lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); da lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); da lg: var(--sf-e0)` |

Nel CSS anteponi una barra inversa alla barra nel nome: `var(--sf-space-1\/4)`.

## Utilizzo

### Testo su più colonne

```html
<div class="layout-col-2 col-gap-4">
  <!-- paragrafi -->
</div>
```

### Grid e flex

`col-gap-*` modifica solo la spaziatura tra colonne. Per distanziare le righe usa `row-gap-*` o la classe comune `gap-*`. A parità di condizioni, `col-gap-*` sostituisce il valore di `gap-*` per le colonne. Per esempio, con `gap-8 col-gap-2` le righe usano il passo `8` e le colonne il passo `2`.

```html
<div class="grid grid-col-3 gap-8 col-gap-2">
  <!-- elementi della griglia -->
</div>
```

### Larghezza del viewport

Il prefisso di breakpoint applica la classe dalla larghezza indicata in poi.

```html
<div class="layout-col-2 col-gap-2 md:col-gap-6">
  <!-- paragrafi -->
</div>
```

## Limiti

- Queste utilità non tracciano una linea tra colonne.
- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Colonne](/it/utilities/layout-break/column/)
- [Colonne di modelli di griglia](/it/utilities/grid/grid-template-columns/)
