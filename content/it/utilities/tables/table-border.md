---
title: "Bordi della tabella"
description: "Disegna un bordo intorno a ogni cella e al perimetro della tabella."
---

# Bordi della tabella

La classe `table-border` aggiunge linee verticali tra le colonne e un bordo esterno. Le righe ricevono un bordo sopra e sotto, le celle a sinistra e a destra. È adatta alle tabelle dense in cui occorre distinguere le colonne.

## Esempio

A sinistra, la tabella con `table` ha solo linee orizzontali sotto le righe. A destra, aggiungendo `table-border`, ogni cella ha un bordo.

:::example {id="utilities/tables/table-border" label="table e table table-border"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `table-border` | `.table-border > :not(caption) > * { border-width: var(--sf-px) var(--sf-0) }; .table-border > :not(caption) > * > * { border-width: var(--sf-0) var(--sf-px) }` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-px` | `1px` |
| `--sf-0` | `0` |

## Utilizzo

Applica la classe all’elemento `table` insieme a `table`, che imposta il colore delle linee e la spaziatura interna delle celle:

```html
<table class="table table-border">
  <thead>…</thead>
  <tbody>…</tbody>
</table>
```

Le linee usano il colore `--sf-table-border-color` definito dalla classe `table`, corrispondente per impostazione predefinita al ruolo `outline-variant`. Per cambiare il colore in una sola tabella, imposta la variabile sulla tabella.

## Limitazioni

- Il bordo completo è formato dai bordi delle righe e delle celle. Si vede per intero solo con i bordi uniti, modalità predefinita per le tabelle su una pagina che usa la classe `table`. Con `border-separate` i bordi delle righe non vengono disegnati.
- La classe agisce sui figli diretti `thead`, `tbody` e `tfoot` e sulle loro righe. La didascalia `caption` non riceve un bordo.
- Non sono disponibili prefissi di larghezza o di stato.

## Vedi anche

- [Impostazioni predefinite delle tabelle](/it/utilities/tables/tables-default-parameters/)
- [Bordi e spaziatura delle tabelle](/it/utilities/tables/table-border-spacing/)
