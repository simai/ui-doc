---
title: "Posizione sull’asse Z"
description: "Stabilisci quale elemento posizionato appare in primo piano quando più elementi si sovrappongono."
---

# Posizione sull’asse Z

Le classi `z-*` impostano l’ordine di sovrapposizione. Tra gli elementi posizionati che si sovrappongono, quello con il livello più alto appare in primo piano. Usale per sovrapposizioni locali, come un’icona su una scheda o una barra fissa sopra il contenuto.

## Esempio

I tre livelli condividono un blocco posizionato. `z-2` si trova in primo piano, `z-1` al livello intermedio e `z-0` sullo sfondo anche se compare per ultimo nel markup.

:::example {id="utilities/layout/z-index" label="Ordine di sovrapposizione"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `z-auto` | `z-index: auto` | — |
| `z--1` | `z-index: var(--sf-z-index--1)` | — |
| `z-1` | `z-index: var(--sf-z-index-1)` | — |
| `z-2` | `z-index: var(--sf-z-index-2)` | — |
| `z-3` | `z-index: var(--sf-z-index-3)` | — |
| `z-4` | `z-index: var(--sf-z-index-4)` | — |
| `z-5` | `z-index: var(--sf-z-index-5)` | — |
| `z-6` | `z-index: var(--sf-z-index-6)` | — |
| `z-7` | `z-index: var(--sf-z-index-7)` | — |
| `z-8` | `z-index: var(--sf-z-index-8)` | — |
| `z-9` | `z-index: var(--sf-z-index-9)` | — |
| `z-0` | `z-index: var(--sf-z-index-0)` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezza del viewport — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; stati — nessuno. Esempio: `sm:z-auto`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Variabili

Queste classi usano i token del tema. Modificare un token influisce su tutte le classi, i componenti e le regole del tema che lo usano. Impostalo nel tema del progetto. Vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-z-index--1` | `-1` |
| `--sf-z-index-1` | `10` |
| `--sf-z-index-2` | `20` |
| `--sf-z-index-3` | `30` |
| `--sf-z-index-4` | `40` |
| `--sf-z-index-5` | `50` |
| `--sf-z-index-6` | `60` |
| `--sf-z-index-7` | `70` |
| `--sf-z-index-8` | `80` |
| `--sf-z-index-9` | `90` |
| `--sf-z-index-0` | `0` |

## Utilizzo

### Portare un elemento sopra quelli vicini

Applicare la classe su un elemento posizionato (`relative`, `absolute`, `fixed`, o `sticky` ) o su un elemento flex o griglia.

```html
<div class="relative">
  <img src="product.jpg" alt="Poltrona Comfort">
  <span class="absolute top-0 inline-end-0 z-1">Sconto 20 %</span>
</div>
```

### Collocare un livello dietro il contenuto

`z--1` mette un elemento dietro i fratelli nello stesso contesto di sovrapposizione. Utilizzalo per un livello decorativo dietro il testo, per esempio.

### Mantenere i livelli all’interno di un blocco

I livelli si confrontano solo all’interno dello stesso contesto di sovrapposizione. Applica [`isolate`](/it/utilities/layout/isolation/) a un blocco per rendere i suoi livelli indipendenti dagli altri livelli della pagina.

## Limiti

- `z-index` non ha alcun effetto su un elemento posizionato staticamente al di fuori di un layout flessibile o griglia.
- Un livello non può sollevare un elemento al di sopra del suo contesto di sovrapposizione. Un discendente di un blocco `z-1` rimane sotto quel blocco `z-2` fratello.
