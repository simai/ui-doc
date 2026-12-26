---
title: "Colore dell’ombra del riquadro"
description: "Le ombre colorate sono in dismissione dal 1º gennaio 2027. Come usare ombra e colore secondo il loro ruolo."
---

# Colore dell’ombra del riquadro

Le classi `shadow-{colore}` verranno rimosse da SIMAI Framework dopo il **1º gennaio 2027**, senza sostituzione diretta. Un alone colorato suggerisce il focus o uno stato. Usa l’[anello di focus](/it/utilities/outline/ring/) per segnalare il focus e il colore dell’elemento per segnalarne lo stato. Fino alla scadenza la classe colora ancora entrambi gli strati disegnati dalle classi di [ombra del riquadro](/it/utilities/shadows/element-shadow/). Evitala nel nuovo markup.

## Esempio

### Colore applicato all’ombra del livello

Ogni etichetta indica la classe colore. `shadow-overlay` imposta l’ombra.

:::example {id="utilities/shadows/element-color" label="Colori dell’ombra"}
:::

### Stati

Il prefisso cambia il colore dell’ombra solo nello stato indicato. Passa il puntatore sul pulsante, quindi tienilo premuto.

:::example {id="utilities/shadows/element-color-states" label="hover: e active:"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `shadow-primary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-primary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-primary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-secondary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-secondary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-secondary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-tertiary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-tertiary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-tertiary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-error` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-error) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-error) var(--sf-shadow--alfa-shade))` | — |
| `shadow-warning` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-warning) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-warning) var(--sf-shadow--alfa-shade))` | — |
| `shadow-success` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-success) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-success) var(--sf-shadow--alfa-shade))` | — |
| `shadow-info` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-info) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-info) var(--sf-shadow--alfa-shade))` | — |
| `shadow-on-surface` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-shade))` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso di breakpoint. Stati: `active:` e `hover:`. Esempio: `active:shadow-primary`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-shadow--alfa-fill` | `24%` |
| `--sf-shadow--alfa-shade` | `8%` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |

## Utilizzo

Alternative all’ombra colorata:

| Obiettivo | Soluzione |
| :--- | :--- |
| Evidenziare una scheda selezionata | Riempimento `primary-container` o bordo nel colore del ruolo |
| Mostrare il focus | [Anello di focus](/it/utilities/outline/ring/) |
| Indicare uno stato, per esempio errore o successo | Colore dello sfondo, del bordo o dell’icona dell’elemento |
| Dare rilievo a un pulsante di accento | Ombra neutra del livello `shadow-raised` |

La tabella in [Aggiornare un progetto](/it/guide/connection/updating/#nuovi-nomi-delle-ombre) mostra come usare i nuovi nomi delle ombre.

## Limiti

- La classe modifica soltanto i colori `--sf-shadow-key-color` e `--sf-shadow-ambient-color` sull’elemento. L’ombra viene disegnata solo se è presente anche la classe corrispondente.
- Il colore non modifica l’[ombra proiettata](/it/utilities/shadows/drop-shadow/), che ha le proprie classi colore, in dismissione alla stessa data.

## Vedi anche

- [Ombra del riquadro](/it/utilities/shadows/element-shadow/)
- [Superficie e ombra](/it/guide/colour/elevation/)
