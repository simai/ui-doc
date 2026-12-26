---
title: "Passo delle strisce"
description: "Imposta la distanza tra le linee dello sfondo a righe, da 2 a 5 pixel."
---

# Passo delle strisce

Le classi `stripe-size-{n}` impostano la distanza tra due linee consecutive disegnate dalle [utilità per le strisce](/it/utilities/stripes/stripes/). Le linee mantengono uno spessore di 1 px. Scegli un passo ampio per una griglia evidente e uno breve per un motivo fitto.

## Esempio

### Scala

L’etichetta indica il passo. `stripe-1 stripe-primary` imposta il motivo e il colore.

:::example {id="utilities/stripes/stripes-size" label="stripe-size-1 … stripe-size-4"}
:::

### Larghezza dello schermo

Con un prefisso di breakpoint, la classe si applica dalla larghezza indicata in su. Ridimensiona la finestra: dal breakpoint `md` aumenta il passo della griglia.

:::example {id="utilities/stripes/stripes-size-responsive" label="Passo in base alla larghezza dello schermo"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `stripe-size-1` | `--sf-stripe--size: var(--sf-space-1/4)` | — |
| `stripe-size-2` | `--sf-stripe--size: var(--sf-space-1/3)` | — |
| `stripe-size-3` | `--sf-stripe--size: var(--sf-space-1/2)` | — |
| `stripe-size-4` | `--sf-stripe--size: var(--sf-space-1)` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): breakpoint `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nessun prefisso di stato. Esempio: `sm:stripe-size-1`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-space-1/4` | `0.25rem; da lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; da lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; da lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); da lg: var(--sf-b6)` |

Nel CSS la barra nel nome della classe richiede un carattere di escape: `var(--sf-space-1\/4)`.

## Utilizzo

| Classe | Passo con `1rem = 16px` |
| :--- | :--- |
| `stripe-size-1` | 2px |
| `stripe-size-2` | 3px |
| `stripe-size-3` | 4px |
| `stripe-size-4` | 5px |

Il passo è espresso in `rem` e aumenta con la dimensione del carattere. La classe modifica la variabile `--sf-stripe--size`.

```html
<div class="stripe-3 stripe-size-4 stripe-surface-container-strong h-f0"></div>
```

## Limiti

- Senza la classe, il passo coincide con lo spessore della linea (1 px) e le righe formano un colore uniforme.
- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Strisce](/it/utilities/stripes/stripes/)
- [Colore delle strisce](/it/utilities/stripes/stripes-color/)
