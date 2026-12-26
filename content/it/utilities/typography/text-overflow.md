---
title: "Troncamento del testo"
description: "Tronca il testo che non entra in una sola riga con i puntini di sospensione o al bordo del blocco."
---

# Troncamento del testo

Le classi determinano come visualizzare la fine di un testo che supera la larghezza del blocco: con i puntini di sospensione o tagliandolo al bordo. Usa `truncate` per titoli, indirizzi e nomi di file su una riga.

## Esempio

`truncate` applica tutte le proprietà necessarie. `t-ellipsis` e `t-clip` funzionano soltanto insieme a `overflow-hidden` e a `wrap-none` per impedire il ritorno a capo.

:::example {id="utilities/typography/text-overflow" label="truncate, t-ellipsis, t-clip"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `truncate` | `overflow: hidden; white-space: nowrap; text-overflow: ellipsis` | — |

Per i vecchi nomi delle classi e i relativi sostituti, consulta [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

`truncate` impedisce il ritorno a capo, nasconde il testo eccedente e aggiunge i puntini di sospensione con una sola classe:

```html
<p class="truncate">Nome molto lungo del file del resoconto.xlsx</p>
```

`t-ellipsis` e `t-clip` impostano soltanto `text-overflow`. Usale se l’overflow e il ritorno a capo sono già gestiti da altre classi o dagli stili del componente.

Per impostazione predefinita un elemento flex non si restringe al di sotto delle dimensioni del contenuto e il testo non viene troncato. Assegnagli `min-w-0`:

```html
<div class="flex gap-2">
  <span class="sf-icon" aria-hidden="true">description</span>
  <span class="truncate min-w-0">Nome molto lungo del file del resoconto.xlsx</span>
</div>
```

## Limitazioni

- I puntini di sospensione compaiono soltanto alla fine di una singola riga. Per più righe usa `line-clamp-*`.
- Il testo nascosto rimane nel markup. Se il lettore deve poter conoscere il valore completo, mostralo in un suggerimento o su una pagina dedicata.
- La famiglia non prevede prefissi di larghezza o di stato.

## Vedi anche

- [Numero massimo di righe](/it/utilities/typography/line-clamp/)
- [Gestione degli spazi bianchi](/it/utilities/typography/white-space/)
- [Overflow](/it/utilities/layout/overflow/)
