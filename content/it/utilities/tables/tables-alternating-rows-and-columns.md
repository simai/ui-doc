---
title: "Alternanza di righe e colonne"
description: "Colora righe o colonne alterne per aiutare l’occhio a seguirle."
---

# Alternanza di righe e colonne

La classe `table-stripe` colora le righe dispari del corpo della tabella, `table-stripe-col` le colonne pari. Usale in tabelle lunghe o larghe dove è facile perdere il punto di lettura.

## Esempio

A sinistra si alternano i colori delle righe, a destra quelli delle colonne.

:::example {id="utilities/tables/tables-alternating-rows-and-columns" label="table-stripe e table-stripe-col"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `table-stripe` | `.table-stripe > tbody > tr:nth-of-type(odd) > * { --sf-table-accent-bg: var(--sf-table-stripe-bg); color: var(--sf-table-stripe-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr:nth-of-type(odd):hover > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr[aria-selected=true]:nth-of-type(odd) > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |
| `table-stripe-col` | `.table-stripe-col > :not(caption) > tr > :nth-child(2n) { --sf-table-accent-bg: var(--sf-table-stripe-bg); color: var(--sf-table-stripe-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe-col > tbody > tr:hover > :nth-child(2n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe-col > tbody > tr[aria-selected=true] > :nth-child(2n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-table-stripe-bg` | definito dal tema |
| `--sf-table-stripe-color` | definito dal tema |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-surface-state-active` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |

## Utilizzo

Applica queste classi alla tabella insieme a `table`. `table` disegna lo sfondo delle celle e le classi per l’alternanza ne cambiano la variabile.

```html
<table class="table table-stripe">…</table>
```

| Classe | Elementi colorati |
| :--- | :--- |
| `table-stripe` | Prima, terza, quinta riga e così via di `tbody`. Esclude l’intestazione |
| `table-stripe-col` | Seconda, quarta colonna e così via, compresa l’intestazione |

Il colore della fascia è definito da `--sf-table-stripe-bg`. Per impostazione predefinita usa `var(--sf-surface-state-hover)`, lo strato al 4% usato al passaggio del puntatore. Il colore del testo è `--sf-table-stripe-color`. Lo sfondo semitrasparente rimane leggibile su qualsiasi superficie in entrambi i temi.

## Limitazioni

- Le fasce prevalgono su `table-active` applicato alla riga e usano lo stesso colore. Consulta [Righe e celle attive](/it/utilities/tables/tables-active-rows-and-cells/).
- La numerazione delle righe ricomincia in ogni `tbody`.
- Non sono disponibili prefissi di larghezza o di stato.

## Vedi anche

- [Righe e celle attive](/it/utilities/tables/tables-active-rows-and-cells/)
- [Impostazioni predefinite delle tabelle](/it/utilities/tables/tables-default-parameters/)
