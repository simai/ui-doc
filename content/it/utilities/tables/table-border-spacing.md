---
title: "Bordi e spaziatura delle tabelle"
description: "Unisce i bordi delle celle adiacenti oppure li separa e imposta la distanza tra le celle."
---

# Bordi e spaziatura delle tabelle

Le classi `border-collapse` e `border-separate` stabiliscono se i bordi delle celle adiacenti si uniscono in una linea singola. `border-spacing-*` imposta la distanza tra le celle secondo la scala delle spaziature. Usale per creare una griglia continua o per separare le celle in riquadri distinti.

## Esempio

### Bordi uniti e separati

Ogni cella ha un bordo. Con `border-collapse` i bordi adiacenti si fondono in una sola linea. Con `border-separate` ogni cella mantiene il proprio bordo.

:::example {id="utilities/tables/table-border-spacing" label="border-collapse e border-separate"}
:::

### Scala delle spaziature

La distanza tra le celle segue la scala delle spaziature. Sotto ogni tabella trovi la classe applicata.

:::example {id="utilities/tables/table-border-spacing-scale" label="Scala border-spacing"}
:::

### Lungo un solo asse

`border-spacing-x-*` distanzia le colonne, `border-spacing-y-*` le righe.

:::example {id="utilities/tables/table-border-spacing-axis" label="border-spacing-x e border-spacing-y"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `border-collapse` | `border-collapse: collapse` | — |
| `border-separate` | `border-collapse: separate` | — |
| `border-spacing-{valore}` | `border-spacing: var(--sf-space-{valore})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `border-spacing-x-0` | `border-spacing: var(--sf-space-0) 0` | — |
| `border-spacing-y-0` | `border-spacing: 0 var(--sf-space-0)` | — |
| `border-spacing-x-{valore}` | `border-spacing: var(--sf-space-{valore}) 0` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `border-spacing-y-{valore}` | `border-spacing: 0 var(--sf-space-{valore})` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; a partire dalla larghezza lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; a partire dalla larghezza lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; a partire dalla larghezza lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); a partire dalla larghezza lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); a partire dalla larghezza lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); a partire dalla larghezza lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); a partire dalla larghezza lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); a partire dalla larghezza lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); a partire dalla larghezza lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); a partire dalla larghezza lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); a partire dalla larghezza lg: var(--sf-e0)` |

Nel CSS la barra obliqua nel nome della classe richiede un carattere di escape: `var(--sf-space-1\/4)`.

## Utilizzo

La spaziatura ha effetto solo con bordi separati. Abbina quindi `border-spacing-*` a `border-separate`:

```html
<table class="border-separate border-spacing-2">…</table>
```

Quando una pagina contiene una tabella con la classe [`table`](/it/utilities/tables/tables-default-parameters/), tutti gli elementi `table` della pagina ricevono `border-collapse: collapse`. Usa `border-separate` per attivare i bordi separati su una singola tabella.

La scala è quella delle spaziature e i valori aumentano sugli schermi larghi:

| Classe | Sotto `lg` | Da `lg` in poi |
| :--- | ---: | ---: |
| `border-spacing-0` | 0 | 0 |
| `border-spacing-1/4` | 4px | 4px |
| `border-spacing-1/3` | 8px | 8px |
| `border-spacing-1/2` | 8px | 12px |
| `border-spacing-1` | 12px | 16px |
| `border-spacing-2` | 16px | 20px |
| `border-spacing-3` | 16px | 24px |
| `border-spacing-4` | 24px | 32px |
| `border-spacing-5` | 32px | 40px |
| `border-spacing-6` | 32px | 48px |
| `border-spacing-7` | 40px | 56px |
| `border-spacing-8` | 48px | 64px |

I valori si riferiscono a `1rem = 16px`.

## Limitazioni

- `border-spacing-x-*` imposta la distanza orizzontale e azzera quella verticale. `border-spacing-y-*` fa il contrario. Le classi `border-spacing-x-4 border-spacing-y-2` non si sommano: una sola ha effetto. Per impostare distanze diverse sui due assi assegna `border-spacing` con una regola CSS.
- Sotto la larghezza `lg` le coppie di livelli `1/3` e `1/2`, `2` e `3`, `5` e `6` danno la stessa distanza.
- Le classi agiscono soltanto sulle tabelle e sugli elementi con `display: table` e `inline-table`.
- Queste famiglie non hanno prefissi di larghezza o di stato.

## Vedi anche

- [Bordi della tabella](/it/utilities/tables/table-border/)
- [Impostazioni predefinite delle tabelle](/it/utilities/tables/tables-default-parameters/)
- [Layout della tabella](/it/utilities/tables/table-layout/)
