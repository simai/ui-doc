---
title: "Segnaposto"
description: "Spiega perché un’area è vuota, ad esempio se mancano i dati, una ricerca non ha risultati o una sezione non contiene ancora elementi."
profile: reference
---

# Segnaposto

:badge[sf-placeholder]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

Il segnaposto spiega perché un’area è vuota, ad esempio quando mancano dati, una ricerca non restituisce risultati o una sezione deve ancora essere compilata. Se i dati sono in caricamento, usa un [segnaposto di caricamento](/it/components/feedback/skeleton/). Il [componente smart per lo stato vuoto](/it/smart/feedback/empty-state/) (`kind="processing"`, `value`) include anche le cause predefinite con pulsanti e lo stato di preparazione, con un indicatore di attesa o un anello percentuale nell’area dell’icona.

## Esempio

:::example {id="components/placeholder/basic" label="Sezione vuota con azione"}
:::

## Markup

Il contenitore `sf-placeholder` racchiude l’illustrazione `sf-placeholder__visual` e `sf-placeholder__content`. Al suo interno, `sf-placeholder__header` contiene `sf-placeholder__title` e `sf-placeholder__description`, seguiti da `sf-placeholder__actions`.

- Sono obbligatori il blocco, `sf-placeholder__content` e il titolo `sf-placeholder__title`, che descrive lo stato.
- `sf-placeholder__description` suggerisce la causa o l'azione successiva.
- `sf-placeholder__visual` è un’illustrazione o una grande icona. Inseriscila come figlio diretto del blocco. Non si restringe quando lo spazio è limitato.
- Se l’utente può risolvere la situazione, inserisci in `sf-placeholder__actions` un solo pulsante con un’azione chiara.
- Il componente funziona senza JavaScript.

## Varianti

### Composizione

`sf-placeholder--column`, `sf-placeholder--row` • [riferimento](#classi)

`sf-placeholder--column`, la disposizione predefinita, centra il contenuto con l’immagine sopra il testo. Usala al centro di una sezione. `sf-placeholder--row` affianca immagine e testo e allinea il testo all’inizio della riga. È adatta a un’area ampia, ad esempio sopra una tabella.

:::example {id="components/placeholder/overview" label="Disposizioni dello stato vuoto"}
:::

### Vuoto, non trovato, errore

Lo stesso markup copre tre situazioni. In una sezione ancora vuota il titolo indica cosa conterrà e il pulsante crea il primo elemento. Per una ricerca senza risultati, il testo riporta la ricerca e il pulsante la azzera. Se i dati non sono stati caricati, l’icona usa il colore di errore, il testo spiega il motivo e il pulsante riprova il caricamento.

:::example {id="components/placeholder/states" label="Sezione vuota, nessun risultato ed errore di caricamento"}
:::

## Accessibilità

- Usa un titolo HTML (`h2`–`h4`) del livello appropriato alla sezione. In questo modo lo stato vuoto fa parte della struttura della pagina.
- L’illustrazione è decorativa. Usa `aria-hidden="true"` sull’icona o un `alt` vuoto sull’immagine.
- Se lo stato vuoto compare dopo una ricerca o un filtro, annuncialo con `role="status"` sull’area che contiene il componente.
- Indica sul pulsante l’azione disponibile, per esempio «Crea progetto».

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-placeholder` |
| Parti | `sf-placeholder__actions`, `sf-placeholder__content`, `sf-placeholder__description`, `sf-placeholder__header`, `sf-placeholder__title`, `sf-placeholder__visual` |
| Modificatori | `sf-placeholder--column`, `sf-placeholder--row` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

La tabella mostra le variabili usate dal componente e i valori assegnati dai modificatori. Queste variabili sono interne e possono cambiare nome o struttura. Per personalizzare il progetto usa i token condivisi. Per modificare più a fondo un componente smart, intervieni sul suo template. Vedi [Variabili del componente](/it/guide/components/what-is/#variabili-del-componente). Il valore predefinito proviene dalla regola di base del blocco (`.sf-placeholder`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-placeholder--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-placeholder--color` | `var(--sf-on-surface)` | `color` |
| `--sf-placeholder--description-color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-placeholder--description-height` | `var(--sf-text--height)` | `line-height` |
| `--sf-placeholder--description-size` | `var(--sf-text--size)` | `font-size` |
| `--sf-placeholder--gap` | `var(--sf-space-1)` | `gap` |
| `--sf-placeholder--title-height` | `var(--sf-heading-4--height)` | `line-height` |
| `--sf-placeholder--title-size` | `var(--sf-heading-4--size)` | `font-size` |
| `--sf-placeholder-actions--gap` | `var(--sf-gap--actions)` | `gap` |
| `--sf-placeholder-content--gap` | `var(--sf-placeholder-right--gap, var(--sf-space-1))` | `gap` |
| `--sf-placeholder-header--gap` | `var(--sf-placeholder-top--gap, var(--sf-space-1/3))` | `gap` |

## Vedi anche

- [Skeleton](/it/components/feedback/skeleton/) 
- [Icona caratteristica](/it/components/content/featured-icon/) 
