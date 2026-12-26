---
title: "Anello interno"
description: "Sposta l’anello all’interno dell’elemento per evitare che venga tagliato da un contenitore che nasconde il contenuto in eccesso."
---

# Anello interno

La classe `ring-inset` disegna l’[anello](/it/utilities/outline/ring/) all’interno del bordo. È utile per voci di elenco, celle e schede racchiuse in un contenitore con `overflow-hidden`, che taglierebbe un anello esterno.

## Esempio

La seconda voce è evidenziata in un contenitore che nasconde il contenuto in eccesso. L’anello esterno viene tagliato ai bordi, mentre quello interno resta interamente visibile.

:::example {id="utilities/outline/ring-inset" label="ring-2 e ring-2 ring-inset"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `ring-inset` | `--sf-ring-inset: inset` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso di breakpoint. Stati: `focus-visible:`, `focus:` e `hover:`. Esempio: `focus-visible:ring-inset`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Utilizzo

`ring-inset` cambia soltanto la posizione dell’anello. Imposta spessore e colore con `ring-{n}` e `ring-{colore}`. Con un prefisso di stato l’anello passa all’interno solo nello stato indicato.

```html
<ul class="overflow-hidden radius-surface border border-outline-variant">
  <li tabindex="0" class="p-2 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset">Voce</li>
</ul>
```

## Limiti

- L’anello interno si sovrappone alla spaziatura interna. Se questa manca, può coprire il bordo del contenuto.
- Questa famiglia non prevede prefissi di breakpoint. Gli stati disponibili sono `hover:`, `focus:` e `focus-visible:`.

## Vedi anche

- [Anello di selezione](/it/utilities/outline/ring/)
- [Contenuto in eccesso](/it/utilities/layout/overflow/)
