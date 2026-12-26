---
title: "Ancorare un pannello"
description: "SF.Position ancora un pannello a un pulsante o a un campo, scegliendo lato e allineamento e correggendo la posizione ai bordi della finestra."
---

# Ancorare un pannello

Elenchi a discesa, menu, calendari e suggerimenti del Framework si aprono accanto al controllo sul lato scelto. Vicino al bordo cambiano lato o si spostano per restare visibili. `SF.Position` applica queste regole a un pannello del progetto e lo mantiene accanto all’ancora anche durante lo scorrimento o il ridimensionamento.

## Sintassi

```js
const anchored = SF.Position.anchor(button, panel, {side: 'block-end', align: 'start'});
await anchored.update();   // ricalcola subito
anchored.side;             // lato su cui si trova il pannello
anchored.stop();           // scollega il pannello
```

| Opzione | Funzione |
|:---|:---|
| `side` | Lato dell’ancora: `block-end` (sotto, predefinito), `block-start`, `inline-start`, `inline-end`. I lati in linea si invertono con la scrittura da destra a sinistra. |
| `align` | Allineamento lungo l’ancora: `start` (predefinito), `center`, `end`. |
| `offset` | Distanza dall’ancora in pixel o come lunghezza CSS, anche tramite variabile (predefinita `var(--sf-space-1\/4)`). |
| `alignmentOffset` | Spostamento lungo il bordo dell’ancora. |
| `padding` | Margine dai bordi della finestra (predefinito `var(--sf-space-1\/2)`). |
| `flip`, `shift` | Prova l’altro lato se manca spazio e riporta il pannello entro la finestra. Entrambe le opzioni sono attive. |
| `matchWidth` | Imposta la larghezza del pannello su quella dell’ancora. |
| `fitHeight` | Limita l’altezza allo spazio disponibile nella finestra (attivo). |
| `autoUpdate` | Segue scorrimento e ridimensionamento (attivo). |
| `topLayer` | Mantiene il pannello nello strato superiore della pagina finché è ancorato (attivo). |
| `onPosition({side, placement, x, y})` | Callback eseguita dopo ogni calcolo. |

`anchor` restituisce `{update(), stop(), side}`. Finché è ancorato, il pannello espone in `data-sf-side` il lato corrente. `stop()` ripristina gli stili modificati dall’ancoraggio e rimuove il pannello dallo strato superiore.

Altri membri: `resolveLength(value, context)` converte una lunghezza CSS in pixel. `logicalSide` e `physicalPlacement` convertono fra lato logico e posizione sullo schermo. `anchorReference`, `referenceRect` e `liftToTopLayer` sono le funzioni su cui si basa `anchor`.

## Disponibilità

Nel core, appena eseguito `core.js`.

## Esempio

Il pannello viene ancorato al pulsante «Ancora» una volta sola. Scorri il frame: vicino al bordo inferiore il pannello passa sopra il pulsante, vicino a quello destro rientra nella finestra. Il testo del pannello indica il lato scelto dall’ultimo calcolo. Nella scheda JavaScript trovi la chiamata a `SF.Position.anchor`.

:::example {id="guide/functions/position" label="Ancorare un pannello" preview=sandbox log_console=true}
:::

## Casi particolari

- Se l’ancora non ha un proprio rettangolo, come un elemento Smart con `display: contents` (ad esempio `sf-button`), si misura il suo contenuto visibile.
- `anchor` genera un `TypeError` se l’ancora non è un elemento o il pannello non è un elemento HTML. Un lato o un allineamento sconosciuto causa il rifiuto di `update()` con `TypeError`.
- I limiti di altezza e larghezza impostati dagli stili del pannello rimangono validi. L’ancoraggio può solo ridurli per far entrare il pannello nella finestra.

## Vedi anche

- [Finestre e pannelli](/it/guide/smart-components/layers/) — strato superiore e ordine dei pannelli.
- [Pannello a comparsa](/it/smart/overlays/popover/) — pannello ancorato pronto all’uso.
