---
title: "Colore del cursore di inserimento"
description: "Imposta il colore del cursore di inserimento nei campi e nelle aree di testo usando un ruolo del tema."
---

# Colore del cursore di inserimento

Le classi `caret-*` impostano `caret-color`, il colore del cursore lampeggiante che indica il punto di inserimento. Usale per abbinare il cursore al colore di accento del campo o per segnalare un campo in errore.

## Esempio

Fai clic nel campo: il cursore lampeggia nel colore della classe. Con `caret-transparent` diventa invisibile.

:::example {id="utilities/forms/caret-color" label="Colore del cursore di inserimento"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `caret-transparent` | `caret-color: var(--sf-transparent)` | — |
| `caret-current` | `caret-color: var(--sf-current)` | — |
| `caret-on-surface` | `caret-color: var(--sf-on-surface)` | — |
| `caret-primary` | `caret-color: var(--sf-primary)` | — |
| `caret-secondary` | `caret-color: var(--sf-secondary)` | — |
| `caret-tertiary` | `caret-color: var(--sf-tertiary)` | — |
| `caret-error` | `caret-color: var(--sf-error)` | — |
| `caret-warning` | `caret-color: var(--sf-warning)` | — |
| `caret-success` | `caret-color: var(--sf-success)` | — |
| `caret-info` | `caret-color: var(--sf-info)` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Utilizzo

Di solito si sceglie il colore del bordo di focus o quello dello stato del campo:

```html
<input class="border border-error caret-error" aria-invalid="true">
```

Per impostazione predefinita il cursore usa il colore del testo del campo. `caret-current` lo specifica esplicitamente, per esempio per ripristinare il colore del testo in un blocco che personalizza il cursore.

## Limitazioni

- Questa famiglia non ha prefissi di larghezza o stato. Il cursore è visibile solo quando il campo ha il focus, quindi `focus:` non serve.
- `caret-transparent` nasconde il punto di inserimento. Usalo solo dove un altro indicatore ne mostra la posizione, per esempio in un campo con un cursore personalizzato.

## Vedi anche

- [Colore di accento](/it/utilities/forms/accent-color/)
- [Colore del segnaposto](/it/utilities/forms/placeholder-color/)
- [Campi di input](/it/components/forms/inputs/)
