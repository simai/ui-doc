---
title: "Layout della tabella"
description: "Sceglie se calcolare la larghezza delle colonne in base al contenuto di tutte le celle o alla prima riga."
---

# Layout della tabella

Le classi `table-auto` e `table-fixed` impostano la proprietà `table-layout`, che stabilisce come il browser distribuisce la larghezza della tabella fra le colonne. Usa `table-fixed` quando la larghezza delle colonne deve essere indipendente dai dati.

## Esempio

Le tabelle hanno lo stesso contenuto e classi diverse. Con `table-auto` il testo lungo fa occupare alla colonna quasi tutta la larghezza. Con `table-fixed` le colonne hanno la stessa larghezza e il testo va a capo.

:::example {id="utilities/tables/table-layout" label="table-auto e table-fixed"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `table-auto` | `table-layout: auto` | — |
| `table-fixed` | `table-layout: fixed` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

| Classe | Larghezza delle colonne |
| :--- | :--- |
| `table-auto` | Dipende dal contenuto di tutte le celle. È il comportamento predefinito |
| `table-fixed` | Dipende dalle larghezze della prima riga o degli elementi `col`. Lo spazio restante si divide in parti uguali |

Con `table-fixed` imposta la larghezza di una colonna sulla cella della prima riga:

```html
<table class="table table-fixed">
  <thead>
    <tr><th class="w-e0">Codice</th><th>Descrizione</th><th class="w-f0">Stato</th></tr>
  </thead>
  …
</table>
```

Con `table-fixed` il browser disegna le tabelle grandi più rapidamente perché può calcolare la larghezza delle colonne senza esaminare tutte le righe.

## Limitazioni

- `table-fixed` ha effetto soltanto se la tabella ha una larghezza definita. La classe `table` imposta `width: 100%`.
- Una parola lunga senza spazi può fuoriuscire da una cella stretta con `table-fixed`. Consenti l’interruzione delle parole nella cella.
- Non sono disponibili prefissi di larghezza o di stato.

## Vedi anche

- [Impostazioni predefinite delle tabelle](/it/utilities/tables/tables-default-parameters/)
- [Bordi e spaziatura delle tabelle](/it/utilities/tables/table-border-spacing/)
