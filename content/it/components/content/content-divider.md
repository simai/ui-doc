---
title: "Divisore di contenuto"
description: "Separa gruppi di contenuti con una linea che può includere un’etichetta o dei pulsanti."
profile: reference
---

# Divisore di contenuto

:badge[sf-divider]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

Il divisore separa con una linea gruppi di contenuti o azioni adiacenti. Per una semplice separazione tra sezioni basta `<hr>`. Usa il componente quando la linea ha un’etichetta (come «oppure» o il titolo di una sezione), contiene un pulsante oppure deve essere verticale.

## Esempio

:::example {id="components/content-divider/overview" label="Separatore orizzontale"}
:::

## Markup

L’esempio mostra il markup minimo: `<hr class="sf-divider sf-divider-horizontal">`.

- `sf-divider` definisce il colore e lo spessore della linea, la classe di orientamento (`sf-divider-horizontal` o `sf-divider-vertical`) definisce la sua direzione.
- Separatore orizzontale vuoto — linea continua. Se ci sono etichette o pulsanti all'interno, la linea viene disegnata a sinistra e a destra di essi.
- Il componente non ha JavaScript proprio.

## Varianti

### Orientamento

`sf-divider-horizontal` — linea che copre l'intera larghezza tra i blocchi. `sf-divider-vertical` — linea verticale tra gli elementi della stessa riga: si estende sull’altezza della riga. Assegna a questo separatore `role="separator"` e `aria-orientation="vertical"`.

:::example {id="components/content-divider/orientation" label="Orientamento"}
:::

### Etichetta

`sf-divider-content--bold`, `sf-divider-content--small` • [riferimento](#classi)

`sf-divider-content` posiziona il testo al centro della linea: testo sottile e debole, 14/20 (su telefono e in area ridotta 12/16), senza bordi. `sf-divider-content--bold` lo inserisce in grassetto – per il titolo del blocco. I nomi precedenti `sf-divider-content--small` e `sf-divider-content-border` disegnano ancora la stessa firma standard: i bordi dell’etichetta sono ora eliminati. Funzionano fino al 2027-01-01 e vengono indicati in `SF.deprecations`.

:::example {id="components/content-divider/content" label="Etichette sulle linee"}
:::

### Pulsanti sulla linea

`sf-divider-buttons` • [riferimento](#classi)

`sf-divider-buttons` posiziona sulle linee [pulsanti](/it/components/actions/buttons/) `sf-button` e [pulsanti con icona ](/it/components/actions/icon-buttons/) `sf-icon-button` di dimensione 1/2 con aspetto `outline` e mantiene un intervallo di 8 px (in zona compatta 4 px). I pulsanti precedenti `sf-divider-button` (con `--left`, `--right` e `--solo`) funzionano fino al 2027-01-01 e vengono indicati in `SF.deprecations`; scrivere `sf-button`. In questo modo, nei editori si inseriscono blocchi o si modificano l'ordine dei blocchi.

:::example {id="components/content-divider/buttons" label="Pulsanti sulla linea"}
:::

### Bordo del blocco

`sf-divider sf-divider-borders` disegna linee in alto e in basso rispetto al contenuto del blocco, per evidenziare una striscia senza modificare le sue dimensioni.

:::example {id="components/content-divider/borders" label="Blocco con linee in alto e in basso"}
:::

## Stati

### Focus

Quando il pulsante sulla linea riceve il focus con Tab, `:focus-visible` traccia un contorno attorno al pulsante. Nell’esempio il contorno si vede grazie a `focus-visible`, che il CSS gestisce insieme a `:focus-visible`.

:::example {id="components/content-divider/state-focus" label="Pulsante sulla linea con il focus"}
:::

## Accessibilità

- `<hr>` indica un cambio tematico. Per un altro elemento che rappresenta una separazione significativa usa `role="separator"`. Una linea puramente decorativa può restare senza ruolo.
- Se la breve etichetta visibile ripete il significato della linea, ad esempio «oppure», puoi nasconderla alle tecnologie assistive con `aria-hidden="true"` e assegnare il nome al separatore tramite `aria-label`.
- Assegna `aria-label` a un pulsante senza testo. Per due pulsanti correlati usa un gruppo con un nome accessibile.
- In modalità a contrasto elevato, il tratto e i bordi vengono disegnati con il colore del testo di sistema, il cerchio di focus con il colore di selezione.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-divider` |
| Parti | `sf-divider-borders`, `sf-divider-button--left`, `sf-divider-button--right`, `sf-divider-button--solo`, `sf-divider-button-square--left`, `sf-divider-button-square--right`, `sf-divider-buttons`, `sf-divider-content`, `sf-divider-content--bold`, `sf-divider-horizontal`, `sf-divider-vertical` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

La tabella mostra le variabili usate dal componente e i valori assegnati dai modificatori. Queste variabili sono interne e possono cambiare nome o struttura. Per personalizzare il progetto usa i token condivisi. Per modificare più a fondo un componente smart, intervieni sul suo template. Vedi [Variabili del componente](/it/guide/components/what-is/#variabili-del-componente). Il valore predefinito proviene dalla regola di base del blocco (`.sf-divider`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-divider--background-color` | `var(--sf-outline-variant)` | `background-color` |
 | `--sf-divider--border-color` | `var(
      --sf-divider-borders--border-color,
      var(--sf-outline-variant)
    )` | `border-top-color`, `border-bottom-color`, `border-block-color` |
| `--sf-divider--gap` | `var(--sf-space-1/2)` | `gap` |
| `--sf-divider--length` | `var(--sf-text-height-1)` | `min-height`, `min-block-size` |
| `--sf-divider--thickness` | `var(--sf-px)` | `height`, `block-size`, `width`, `inline-size`, `border-top-width`, `border-bottom-width`, `border-block-width`, `border-width`, `border-inline-end-width` |
| `--sf-divider-buttons--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-divider-buttons`: `var(--sf-gap--actions)` | `gap` |
| `--sf-divider-content--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-divider-content--color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-divider-content--font-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-divider-content--line-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-divider-content--padding` | `var(--sf-0)` | `padding` |

## Vedi anche

- [Accordion ](/it/components/content/accordion/) 
