---
title: "Strisce"
description: "Riempie lo sfondo con linee sottili verticali, orizzontali, a griglia o diagonali."
---

# Strisce

Le classi da `stripe-1` a `stripe-4` disegnano sullo sfondo linee spesse 1 px: verticali, orizzontali, a griglia o diagonali. Scegli il [colore delle strisce](/it/utilities/stripes/stripes-color/) e il [passo](/it/utilities/stripes/stripes-size/) con le rispettive classi. Usale per uno sfondo segnaposto, un’area di trascinamento o una griglia millimetrata.

## Esempio

### Motivi

Sotto ogni esempio compare la classe del motivo. `stripe-size-4` imposta il passo e il colore è quello predefinito.

:::example {id="utilities/stripes/stripes" label="stripe-1 … stripe-4"}
:::

### Larghezza dello schermo

Con un prefisso di breakpoint, la classe si applica dalla larghezza indicata in su. Ridimensiona la finestra: inizialmente le linee sono verticali. Dal breakpoint `md` diventano una griglia e da `xl` diventano diagonali.

:::example {id="utilities/stripes/stripes-responsive" label="Motivo in base alla larghezza dello schermo"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `stripe-1` | `background-image: repeating-linear-gradient(90deg, var(--sf-stripe--color) 0 var(--sf-px), transparent var(--sf-px) var(--sf-stripe--size))` | — |
| `stripe-2` | `background-image: repeating-linear-gradient(0deg, var(--sf-stripe--color) 0 var(--sf-px), transparent var(--sf-px) var(--sf-stripe--size))` | — |

Per i nomi precedenti delle classi di questo modulo e le relative sostituzioni, vedi [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): breakpoint `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nessun prefisso di stato. Esempio: `sm:stripe-1`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-stripe--color` | `var(--sf-surface-state-select)` |
| `--sf-px` | `1px` |
| `--sf-stripe--size` | `var(--sf-space-1\/2)` |

## Utilizzo

| Classe | Linee |
| :--- | :--- |
| `stripe-1` | Verticali |
| `stripe-2` | Orizzontali |
| `stripe-3` | Griglia di linee verticali e orizzontali |
| `stripe-4` | Diagonali a 135° |

Abbina la classe del motivo a quella del passo. Senza una distanza tra le linee lo sfondo diventa uniforme.

```html
<div class="stripe-3 stripe-size-4 stripe-surface-container-strong h-f0 radius-surface">
  Spazio per il grafico
</div>
```

Senza una classe colore, le linee usano `surface-inverse`: scure nel tema chiaro e chiare nel tema scuro.

## Limiti

- Il passo predefinito e lo spessore della linea sono entrambi di 1 px. Senza la classe `stripe-size-*` lo sfondo assume il colore uniforme delle strisce.
- La classe imposta `background-image` e sostituisce l’immagine o il gradiente di sfondo dell’elemento. Il colore di sfondo rimane visibile tra le linee.
- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Colore delle strisce](/it/utilities/stripes/stripes-color/)
- [Passo delle strisce](/it/utilities/stripes/stripes-size/)
- [Motivo di sfondo](/it/utilities/background/background-pattern/)
