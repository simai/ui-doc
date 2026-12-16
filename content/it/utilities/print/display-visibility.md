---
title: "Visibilità degli elementi in stampa"
description: "Rende un elemento invisibile o visibile soltanto in stampa, senza modificare la vista sullo schermo."
---

# Visibilità degli elementi in stampa

Le classi `print-invisible` e `print-visible` impostano la proprietà `visibility` soltanto durante la stampa. Sullo schermo l’elemento rimane invariato. Usale per eliminare dalla copia stampata menu, pulsanti e spiegazioni senza spostare il resto del layout.

## Esempio

### Nascondere mantenendo lo spazio

Sullo schermo sono visibili tutti gli elementi. Apri l’anteprima di stampa (`Ctrl`+`P` oppure `Cmd`+`P`): il secondo elemento con `print-invisible` scompare lasciando il suo spazio vuoto. Nel secondo esempio scompare l’intero riquadro con `print-invisible`, tranne il discendente con `print-visible`.

:::example {id="utilities/print/display-visibility" label="print-invisible e print-visible"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `print-visible` | In stampa: `visibility: visible` | — |
| `print-hidden` | In stampa: `display: none` | — |
| `print-invisible` | In stampa: `visibility: hidden` | — |
| `print-only` | Sullo schermo: `display: none` | — |

Per i vecchi nomi delle classi e i relativi sostituti, consulta [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

### Nascondere in stampa

`print-hidden` rimuove l’elemento e i suoi discendenti dal layout in stampa. `print-visible-none` è un altro nome per `print-invisible` con lo stesso effetto.

```html
<header>
  <nav class="print-hidden">Menu del sito</nav>
</header>
```

### Mostrare un discendente di un blocco nascosto

`print-visible` ripristina la visibilità di un discendente di un blocco con `print-invisible`: solo quel discendente rimane visibile sulla carta.

```html
<aside class="print-invisible">
  <p>Nota per chi legge sullo schermo</p>
  <p class="print-visible">Estremi del documento per la stampa</p>
</aside>
```

## Limitazioni

- Un elemento invisibile conserva il suo spazio sulla pagina. Le classi della famiglia che modificano `display` (come `print-block`) nascondono l’elemento sullo schermo. Consulta [Visualizzazione degli elementi in stampa](/it/utilities/print/display-print/).
- Le classi di questa famiglia non hanno prefissi per la larghezza dello schermo o per gli stati.

## Vedi anche

- [Visualizzazione degli elementi in stampa](/it/utilities/print/display-print/)
- [Visibilità degli elementi](/it/utilities/layout/visibility/)
