---
title: "Decorazione del riquadro tra più righe"
description: "Quando un elemento in linea va a capo, scegli se estendere sfondo, bordo, spaziatura interna e angoli arrotondati sull’intero elemento o ripeterli su ogni riga."
---

# Decorazione del riquadro tra più righe

`box-slice` e `box-clone` impostano `box-decoration-break`. Quando un elemento in linea va a capo, il browser lo divide in frammenti. La classe determina se interrompere la decorazione a ogni fine riga o ripeterla su ciascun frammento. Usala per testo evidenziato, etichette o link con sfondo e bordo che possono andare a capo.

## Esempio

Lo stesso elemento in linea, con sfondo, bordo, spaziatura interna e angoli arrotondati, occupa tre righe. L’etichetta sopra ciascun esempio indica la classe applicata.

:::example {id="utilities/layout/box-decoration-break" label="box-slice e box-clone"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `box-slice` | `box-decoration-break: slice` | — |
| `box-clone` | `box-decoration-break: clone` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezza del viewport — nessuna; stati — nessuno.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

`box-slice` è il valore predefinito del browser. Il browser disegna la decorazione come se l’elemento fosse continuo, poi la suddivide a ogni fine riga. Solo l’inizio della prima riga e la fine dell’ultima hanno un bordo e angoli arrotondati. L’interruzione di riga non introduce spaziatura interna orizzontale.

`box-clone` decora ogni frammento separatamente. Ogni riga ha un bordo completo, angoli arrotondati, spaziatura interna e ombra propri, e lo sfondo viene disegnato di nuovo.

```html
<p class="line-loose">
  <span class="box-clone p-x-2 bg-primary-container color-on-primary-container radius-ui">
    Highlighted text that wraps across multiple lines
  </span>
</p>
```

La spaziatura interna verticale di un elemento in linea non distanzia le righe. Se usi sfondo e bordo, aumenta l’interlinea, ad esempio con [`line-loose`](/it/utilities/typography/line-height/), per evitare che i frammenti si sovrappongano.

## Limiti

- La differenza è visibile solo quando l’elemento viene diviso in frammenti, come il testo in linea che va a capo. Su una sola riga le due classi danno lo stesso risultato.
- Questa famiglia non prevede prefissi di viewport o di stato.

## Vedi anche

- [Interlinea](/it/utilities/typography/line-height/)
- [Spaziatura interna](/it/utilities/indents/padding/)
