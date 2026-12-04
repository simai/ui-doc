---
title: "Contenuti nascosti visivamente"
description: "Nasconde il testo alla vista mantenendolo accessibile agli screen reader, oppure lo rende nuovamente visibile."
---

# Contenuti nascosti visivamente

La classe `sr-only` nasconde l’elemento sullo schermo mantenendolo nell’albero
di accessibilità, così lo screen reader può leggerlo. `not-sr-only` ne ripristina
la visualizzazione normale. Usa queste classi per le etichette dei pulsanti con la sola icona, i titoli di sezioni già distinguibili visivamente e le spiegazioni destinate agli screen reader.

## Esempio

Il primo pulsante mostra solo «×». La classe `sr-only` nasconde l’etichetta «Chiudi finestra». Nel secondo pulsante `not-sr-only` rende visibile la stessa etichetta.

:::example {id="utilities/interactivity/sr-only" label="sr-only e not-sr-only"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `sr-only` | `position: absolute !important; width: var(--sf-px) !important; height: var(--sf-px) !important; padding: 0 !important; margin: calc(-1 * var(--sf-px)) !important; overflow: hidden !important; clip-path: inset(50%) !important; white-space: nowrap !important; border-width: 0 !important` | — |
| `not-sr-only` | `position: static !important; width: auto !important; height: auto !important; padding: 0 !important; margin: 0 !important; overflow: visible !important; clip-path: none !important; white-space: normal !important` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-px` | `1px` |

## Utilizzo

`sr-only` riduce l’elemento a un pixel, ne ritaglia il contenuto e lo esclude dal flusso, così non occupa spazio. L’elemento rimane nel DOM e nell’ordine di lettura.

```html
<button type="button">
  <span aria-hidden="true">×</span>
  <span class="sr-only">Chiudi finestra</span>
</button>
```

`not-sr-only` annulla `sr-only` sullo stesso elemento, anche quando `sr-only` proviene da un template condiviso.

| Obiettivo | Classe |
| :--- | :--- |
| Nascondere il testo alla vista mantenendolo disponibile allo screen reader | `sr-only` |
| Nasconderlo a tutti | [`hidden`](/it/utilities/layout/display/) o attributo `hidden` |
| Mantenerlo visibile, nascondendolo allo screen reader | Attributo `aria-hidden="true"` |

## Limitazioni

- La famiglia non ha prefissi di larghezza o stato. `focus:not-sr-only` non esiste. Per un collegamento «Vai al contenuto» che appaia al focus, definisci una regola `:focus` nel CSS del progetto.
- Evita di nascondere in questo modo elementi raggiungibili con Tab. Il focus finirebbe in un punto invisibile.
- `sr-only` nasconde visivamente l’etichetta anche dentro `sf-button`: la sua dichiarazione `position: absolute !important` ha la precedenza su `position: relative` nella regola `.sf-button > *`. L’etichetta resta il nome accessibile del pulsante. Se manca un’etichetta testuale, assegna il nome con `aria-label`.

## Vedi anche

- [Modalità di visualizzazione degli elementi](/it/utilities/layout/display/)
- [Visibilità degli elementi](/it/utilities/layout/visibility/)
- [Focus](/it/guide/size-and-type/focus/)
