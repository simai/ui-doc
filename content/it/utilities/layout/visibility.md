---
title: "Visibilità"
description: "Nascondi un elemento mantenendo il suo spazio nel layout oppure rendilo nuovamente visibile."
---

# Visibilità

Le classi `visible` e `invisible` impostano `visibility`. Un elemento invisibile non viene disegnato né riceve clic, ma continua a occupare spazio, quindi quelli adiacenti restano al loro posto. Usa queste classi per cambiarne la visibilità mantenendo il layout.

## Esempio

In ogni esempio, il secondo blocco ha la classe mostrata nell'etichetta. Per confronto, il terzo esempio utilizza [`hidden`](/it/utilities/layout/display/), che rimuove sia l'elemento che il suo spazio.

:::example {id="utilities/layout/visibility" label="visible, invisible e hidden"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `visible` | `visibility: visible` | — |
| `invisible` | `visibility: hidden` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezza del viewport — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; stati — nessuno. Esempio: `sm:visible`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Nascondere un elemento mantenendo fermi quelli vicini

`invisible` lascia vuoto lo spazio dell'elemento. Utilizzarlo quando il layout deve rimanere stabile, come per un pulsante che appare dopo che l'utente fa una selezione.

```html
<button type="button" class="invisible">Salva</button>
```

### Mostrare un elemento a determinati breakpoint

`visible` ha la precedenza su `invisible`. Un prefisso di breakpoint applica la classe dalla larghezza indicata in poi:

```html
<div class="invisible md:visible">Visibile da md</div>
```

### Scegliere tra invisible, hidden e sr-only

- `invisible` nasconde l'elemento e ne conserva lo spazio.
- [`hidden`](/it/utilities/layout/display/) nasconde l'elemento e ne rimuove lo spazio.
- [`sr-only`](/it/utilities/interactivity/sr-only/) nasconde visivamente l'elemento mantenendolo disponibile per i lettori di schermo.

## Limiti

- `invisible` nasconde l’elemento anche ai lettori di schermo e gli impedisce di ricevere il focus da tastiera.
- Un discendente con `visible` rimane visibile all'interno di un genitore con `invisible`.
- Questa famiglia non ha varianti di stato come `hover:visible`.

## Vedi anche

- [Visualizzazione](/it/utilities/layout/display/)
- [Contenuto nascosto visualmente](/it/utilities/interactivity/sr-only/)
- [Opacità](/it/utilities/filters/opacity/)
