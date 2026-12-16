---
title: "Spaziatura tra gli elementi"
description: "Imposta la distanza tra gli elementi di una griglia o di un contenitore flex usando la scala di spaziatura del framework."
---

# Spaziatura tra gli elementi

Le classi `gap-*`, `col-gap-*` e `row-gap-*` impostano la distanza tra gli elementi flex o grid su entrambi gli assi o su uno solo, usando la scala di spaziatura. Usale al posto dei margini per lasciare spazio solo tra elementi adiacenti e mantenere liberi i bordi del contenitore.

## Esempio

### Scala

La griglia ha quattro colonne e due righe. L'etichetta sopra ogni esempio mostra la classe del contenitore.

:::example {id="utilities/grid-and-flexbox-utilities/gap" label="gap-0 … gap-8"}
:::

### Assi

`col-gap-*` imposta la distanza tra colonne, `row-gap-*` quella tra righe. Abbina una delle due a `gap-*` per modificare la spaziatura su un solo asse. Il comportamento è identico nei contenitori flex multilinea.

:::example {id="utilities/grid-and-flexbox-utilities/gap-axes" label="col-gap-4, row-gap-4, gap-1 col-gap-6 e un contenitore flex"}
:::

### Larghezza del viewport

Il prefisso applica la classe dalla larghezza indicata in poi. Ridimensiona il viewport: la spaziatura aumenta da `md` e di nuovo da `lg`.

:::example {id="utilities/grid-and-flexbox-utilities/gap-responsive" label="gap-1/4 md:gap-2 lg:gap-6"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `gap-{value}` | `gap: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `gap-x-{value}` | `column-gap: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `gap-y-{value}` | `row-gap: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Per i nomi precedenti delle classi di questo modulo e i relativi sostituti, vedi [Aggiornamento di un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:gap-0`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Variabili

Queste classi usano i seguenti token del tema. Modificare un token influisce su tutte le classi, i componenti e le impostazioni del tema che lo usano. Imposta il token nel tema del progetto. Per l’elenco completo vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
| :--- | :--- |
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

Nel selettore di classe CSS, anteponi una barra inversa alla barra: `var(--sf-space-1\/4)`.

## Utilizzo

### Scala

La scala usa i token `--sf-space-*`. La maggior parte dei valori aumenta da `lg` in poi.

| Classe | Sotto `lg` | Da `lg` |
| :--- | ---: | ---: |
| `gap-0` | 0 | 0 |
| `gap-1/4` | 4px | 4px |
| `gap-1/3` | 8px | 8px |
| `gap-1/2` | 8px | 12px |
| `gap-1` | 12px | 16px |
| `gap-2` | 16px | 20px |
| `gap-3` | 16px | 24px |
| `gap-4` | 24px | 32px |
| `gap-5` | 32px | 40px |
| `gap-6` | 32px | 48px |
| `gap-7` | 40px | 64px |
| `gap-8` | 48px | 80px |

I valori indicati presuppongono `1rem = 16px`. Sotto `lg` le coppie di passi adiacenti `1/3` e `1/2`, `2` e `3`, `5` e `6` hanno lo stesso valore.

### Spaziatura generale e per asse

A parità di condizioni prevale la classe specifica dell’asse. Con `gap-1 col-gap-6` la distanza tra righe usa il passo `1` e quella tra colonne il passo `6`, indipendentemente dall’ordine delle classi. Evita di assegnare allo stesso asse valori diversi come in `col-gap-2 col-gap-6`.

```html
<div class="grid grid-col-3 gap-2 row-gap-4">
  <!-- gap di colonna al passo 2, gap di riga al passo 4 -->
</div>
```

### Alias

- `g-*` è equivalente a `gap-*`.
- `gap-x-*` e `g-x-*` sono equivalenti a `col-gap-*`.
- `gap-y-*` e `g-y-*` sono equivalenti a `row-gap-*`.

Utilizzare `gap-*`, `col-gap-*`, e `row-gap-*` in markup.

## Limiti

- La spaziatura compare solo tra elementi adiacenti. Per lasciare spazio lungo i bordi del contenitore, usa le classi di spaziatura interna `p-*`.
- La scala non prevede valori negativi. La spaziatura non dipende dalla direzione di scrittura, neppure con `dir="rtl"`.
- `col-gap-*` imposta `column-gap`, che controlla anche la distanza tra le colonne di un testo multicolonna.

## Vedi anche

- [Definizione delle colonne della griglia](/it/utilities/grid/grid-template-columns/)
- [Ritorno a capo degli elementi flex](/it/utilities/flex/flex-wrap/)
- [Spaziatura](/it/guide/size-and-type/spacing/)
