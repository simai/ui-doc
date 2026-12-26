---
title: "Visualizzazione degli elementi in stampa"
description: "Nasconde un elemento sullo schermo e lo mostra soltanto in stampa."
---

# Visualizzazione degli elementi in stampa

Le classi `print-{valore}` nascondono l’elemento sullo schermo (`display: none`) e applicano il valore di `display` scelto durante la stampa. Usale per informazioni che servono solo su carta, come l’indirizzo della pagina, gli estremi del documento o una riga per la firma.

## Esempio

### Solo su carta

Sullo schermo i riquadri mostrano solo le spiegazioni. Apri l’anteprima di stampa (`Ctrl`+`P` oppure `Cmd`+`P`): le spiegazioni con `print-hidden` scompaiono e appaiono gli elementi con `print-block`, `print-inline`, `print-flex` e `print-table`.

:::example {id="utilities/print/display-print" label="print-block, print-inline, print-flex, print-table"}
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

### Scegliere il valore

Il valore che segue `print-` indica il `display` applicato in stampa: `print-block` per un blocco, `print-inline` e `print-inline-block` per una parte della riga, `print-flex` e `print-inline-flex` per una fila di elementi e `print-table` per un layout tabellare.

```html
<footer class="print-block">Documento stampato da example.com</footer>

<p>Indirizzo della pagina<span class="print-inline">: https://example.com/order/42</span></p>
```

### Nascondere in stampa

Nella stessa famiglia, `print-visible`, `print-invisible` e `print-visible-none` modificano `visibility` soltanto in stampa, lasciando invariata la vista sullo schermo. Consulta [Visibilità degli elementi in stampa](/it/utilities/print/display-visibility/).

```html
<nav class="print-hidden">Menu del sito</nav>
```

## Limitazioni

- La classe nasconde sempre l’elemento sullo schermo. Non consente di mostrarlo sia sullo schermo sia in stampa con valori diversi di `display`.
- Usa `print-hidden` per rimuovere l’elemento dal layout in stampa. Per nasconderlo lasciando vuoto lo spazio che occupa, usa `print-invisible`.
- I contenuti nascosti sullo schermo non sono accessibili agli screen reader.
- Le classi di questa famiglia non hanno prefissi per la larghezza dello schermo o per gli stati.

## Vedi anche

- [Visibilità degli elementi in stampa](/it/utilities/print/display-visibility/)
- [Modalità di visualizzazione degli elementi](/it/utilities/layout/display/)
- [Interruzione prima di un elemento](/it/utilities/layout-break/break-before/)
