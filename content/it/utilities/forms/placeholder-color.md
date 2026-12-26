---
title: "Colore del segnaposto"
description: "Colora il testo segnaposto di un campo vuoto secondo un ruolo del tema, anche al passaggio del puntatore o al focus."
---

# Colore del segnaposto

Le classi `placeholder-*` impostano il colore del testo segnaposto (`::placeholder`) visibile quando il campo è vuoto. Usale per rendere il segnaposto leggibile su uno sfondo particolare o per distinguerlo in base allo stato.

## Esempio

### Ruoli

L’etichetta sotto ogni campo indica la classe del segnaposto. Sullo sfondo `bg-primary` si usa il ruolo abbinato `placeholder-on-primary`.

:::example {id="utilities/forms/placeholder-color" label="Colore del segnaposto per ruolo"}
:::

### Passaggio del puntatore e focus

Il prefisso applica il colore soltanto nello stato indicato. Passa il puntatore sul primo campo e fai clic nel secondo: il segnaposto del secondo scompare.

:::example {id="utilities/forms/placeholder-color-states" label="hover:placeholder-* e focus:placeholder-*"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `placeholder-{valore}` | `.placeholder-{valore}::-webkit-input-placeholder { color: var(--sf-{valore}) }; .placeholder-{valore}::-moz-placeholder { color: var(--sf-{valore}) }; .placeholder-{valore}:-ms-input-placeholder { color: var(--sf-{valore}) }; .placeholder-{valore}::-ms-input-placeholder { color: var(--sf-{valore}) }; .placeholder-{valore}::placeholder { color: var(--sf-{valore}) }` | `transparent`, `current`, `inherit`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-{valore}` | `.placeholder-on-{valore}::-webkit-input-placeholder { color: var(--sf-on-{valore}) }; .placeholder-on-{valore}::-moz-placeholder { color: var(--sf-on-{valore}) }; .placeholder-on-{valore}:-ms-input-placeholder { color: var(--sf-on-{valore}) }; .placeholder-on-{valore}::-ms-input-placeholder { color: var(--sf-on-{valore}) }; .placeholder-on-{valore}::placeholder { color: var(--sf-on-{valore}) }` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-surface-{valore}` | `.placeholder-on-surface-{valore}::-webkit-input-placeholder { color: var(--sf-on-surface-{valore}) }; .placeholder-on-surface-{valore}::-moz-placeholder { color: var(--sf-on-surface-{valore}) }; .placeholder-on-surface-{valore}:-ms-input-placeholder { color: var(--sf-on-surface-{valore}) }; .placeholder-on-surface-{valore}::-ms-input-placeholder { color: var(--sf-on-surface-{valore}) }; .placeholder-on-surface-{valore}::placeholder { color: var(--sf-on-surface-{valore}) }` | `fixed`, `variant`, `inverse`, `disabled` |
| `placeholder-on-surface-inverse-fixed` | `.placeholder-on-surface-inverse-fixed::-webkit-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::-moz-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed:-ms-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::-ms-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::placeholder { color: var(--sf-on-surface-inverse-fixed) }` | — |
| `placeholder-on-{valore}-container` | `.placeholder-on-{valore}-container::-webkit-input-placeholder { color: var(--sf-on-{valore}-container) }; .placeholder-on-{valore}-container::-moz-placeholder { color: var(--sf-on-{valore}-container) }; .placeholder-on-{valore}-container:-ms-input-placeholder { color: var(--sf-on-{valore}-container) }; .placeholder-on-{valore}-container::-ms-input-placeholder { color: var(--sf-on-{valore}-container) }; .placeholder-on-{valore}-container::placeholder { color: var(--sf-on-{valore}-container) }` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-{valore}-container-graphic` | `.placeholder-on-{valore}-container-graphic::-webkit-input-placeholder { color: var(--sf-on-{valore}-container-graphic) }; .placeholder-on-{valore}-container-graphic::-moz-placeholder { color: var(--sf-on-{valore}-container-graphic) }; .placeholder-on-{valore}-container-graphic:-ms-input-placeholder { color: var(--sf-on-{valore}-container-graphic) }; .placeholder-on-{valore}-container-graphic::-ms-input-placeholder { color: var(--sf-on-{valore}-container-graphic) }; .placeholder-on-{valore}-container-graphic::placeholder { color: var(--sf-on-{valore}-container-graphic) }` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |

Per i vecchi nomi delle classi e i relativi sostituti, consulta [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): larghezza dello schermo — nessun prefisso; stati — `focus:`, `hover:`. Esempio: `focus:placeholder-transparent`.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-fixed` | `var(--sf-neutral-10)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-on-surface-inverse` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-10))` |
| `--sf-on-surface-inverse-fixed` | `var(--sf-neutral-90)` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-on-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-on-primary` | `light-dark(var(--sf-white), var(--sf-primary-20))` |
| `--sf-on-primary-container` | `light-dark(var(--sf-primary-10), var(--sf-primary-90))` |
| `--sf-on-primary-container-graphic` | `light-dark(var(--sf-primary-50), var(--sf-primary-70))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-on-secondary` | `light-dark(var(--sf-white), var(--sf-secondary-20))` |
| `--sf-on-secondary-container` | `light-dark(var(--sf-secondary-10), var(--sf-secondary-90))` |
| `--sf-on-secondary-container-graphic` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-70))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-on-tertiary` | `light-dark(var(--sf-white), var(--sf-tertiary-20))` |
| `--sf-on-tertiary-container` | `light-dark(var(--sf-tertiary-10), var(--sf-tertiary-90))` |
| `--sf-on-tertiary-container-graphic` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-70))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-on-error` | `light-dark(var(--sf-white), var(--sf-error-20))` |
| `--sf-on-error-container` | `light-dark(var(--sf-error-10), var(--sf-error-90))` |
| `--sf-on-error-container-graphic` | `light-dark(var(--sf-error-50), var(--sf-error-70))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-on-warning` | `light-dark(var(--sf-white), var(--sf-warning-20))` |
| `--sf-on-warning-container` | `light-dark(var(--sf-warning-10), var(--sf-warning-90))` |
| `--sf-on-warning-container-graphic` | `light-dark(var(--sf-warning-50), var(--sf-warning-70))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-on-success` | `light-dark(var(--sf-white), var(--sf-success-20))` |
| `--sf-on-success-container` | `light-dark(var(--sf-success-10), var(--sf-success-90))` |
| `--sf-on-success-container-graphic` | `light-dark(var(--sf-success-50), var(--sf-success-70))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-info` | `light-dark(var(--sf-white), var(--sf-info-20))` |
| `--sf-on-info-container` | `light-dark(var(--sf-info-10), var(--sf-info-90))` |
| `--sf-on-info-container-graphic` | `light-dark(var(--sf-info-50), var(--sf-info-70))` |

## Utilizzo

Il segnaposto è testo secondario. Su una superficie ordinaria usa `placeholder-on-surface-variant`. Su una superficie piena o un contenitore usa il ruolo `placeholder-on-*` corrispondente: `placeholder-on-primary` su `bg-primary`, `placeholder-on-error-container` su `bg-error-container`.

```html
<input class="bg-surface-area color-on-surface placeholder-on-surface-variant focus:placeholder-transparent"
       placeholder="Nome e cognome">
```

`focus:placeholder-transparent` nasconde il segnaposto appena il campo riceve il focus. Le classi [`placeholder-opacity-*`](/it/utilities/forms/placeholder-opacity/) ne impostano l’opacità indipendentemente dal colore.

## Limitazioni

- Il segnaposto scompare quando si scrive e gli screen reader non sempre lo leggono. Assegna al campo un’etichetta con un elemento `label` o con `aria-label`.
- Un segnaposto chiaro su un campo chiaro può avere un rapporto di contrasto inferiore a 4,5:1. Verificalo in entrambi i temi.
- Questa famiglia non ha prefissi per la larghezza dello schermo.

## Vedi anche

- [Opacità del segnaposto](/it/utilities/forms/placeholder-opacity/)
- [Colore del testo](/it/utilities/text-formatting/text-color/)
- [Campi di input](/it/components/forms/inputs/)
