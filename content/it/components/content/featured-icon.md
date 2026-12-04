---
title: "Icona in evidenza"
description: "Usa un’icona su sfondo colorato per presentare una scheda, indicare uno stato o illustrare uno stato vuoto."
profile: reference
---

# Icona in evidenza

:badge[sf-featured-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

L’icona in evidenza presenta un’[icona](/it/components/content/icons/) su uno sfondo colorato per introdurre una scheda, una sezione, uno stato o una schermata vuota. Usala in apertura di un blocco di contenuto. Per un’icona all’interno di una riga di testo o di un pulsante non occorre uno sfondo separato.

## Esempio

:::example {id="components/featured-icon/overview" label="Icona in evidenza"}
:::

## Markup

L’esempio mostra il markup minimo: `<span class="sf-featured-icon">` con icona `<i class="sf-icon">` all'interno.

- Senza modificatori, il fondo è un cerchio grigio `--sf-surface-container` con un'icona di colore opacizzato `--sf-on-surface-variant`, di dimensione `1`; i colori principali e gli altri sono personalizzabili. I modificatori modificano ciascun asse separatamente.
- L'icona è posizionata a 12 px dal testo adiacente (`gap-1/2`; su telefono e in area compatta 8).
- Lo sfondo determina dimensione e colore dell’icona. Non occorrono classi di dimensione su `sf-icon`.

## Varianti

### Aspetto

`sf-featured-icon--soft`, `sf-featured-icon--solid` • [riferimento](#classi)

Sono disponibili due varianti. `sf-featured-icon--soft` — tonalità tenue predefinita, per la maggior parte delle schede; `sf-featured-icon--solid` — riempimento completo con il colore del ruolo, per un singolo accento principale. I nomi precedenti `--medium`, `--light`, `--mid`, `--modern` e `--elevated` disegnano il tono morbido, `--dark` il riempimento; sono validi fino al 2027-01-01 e sono indicati in `SF.deprecations`. Non ci sono ombre sul segno.

:::example {id="components/featured-icon/tones" label="Sfondo tenue e riempimento pieno"}
:::

### Colore

Il colore definisce il ruolo: `primary` — tema del prodotto, `neutral` — sezione neutra, `info`, `success`, `warning` e `error` — stati.

:::example {id="components/featured-icon/colors" label="Colori dell'icona d'accento"}
:::

### Forma

`sf-featured-icon--circle`, `sf-featured-icon--square` • [riferimento](#classi)

`sf-featured-icon--circle` — cerchio, forma predefinita. `sf-featured-icon--square` arrotonda i lati con un raggio coerente con le dimensioni e si adatta alle carte con angoli retti.

:::example {id="components/featured-icon/shapes" label="Supporto circolare e quadrato"}
:::

### Dimensione

I valori `1/3`, `1/2`, `1`, `2` e `3` modificano in modo coerente il margine del fondo, l'icona e il raggio della forma quadrata. Prendete il livello del titolo, accanto al quale c'è l'icona.

:::example {id="components/featured-icon/sizes" label="Dimensioni dell’icona in evidenza"}
:::

## Accessibilità

- Se il significato trasmette il testo adiacente, nascondi interamente il fondo: `aria-hidden="true"`.
- Un'icona significativa e autonoma ottiene `role="img"` e un nome breve tramite `aria-label`; l'elemento `sf-icon` all'interno rimane nascosto.
- Lo stato non lo si deve trasmettere solo con il colore: è necessario avere sempre una firma o del testo accanto.
- In modalità a contrasto elevato, il fondo diventa il fondo sistema con un bordo del colore del testo.

:::example {id="components/featured-icon/accessibility" label="Icona decorativa e icona con significato"}
:::

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-featured-icon` |
| Modificatori | `sf-featured-icon--circle`, `sf-featured-icon--error`, `sf-featured-icon--info`, `sf-featured-icon--neutral`, `sf-featured-icon--primary`, `sf-featured-icon--soft`, `sf-featured-icon--solid`, `sf-featured-icon--square`, `sf-featured-icon--success`, `sf-featured-icon--warning` |
| Dimensioni | `sf-featured-icon--size-1`, `sf-featured-icon--size-1/2`, `sf-featured-icon--size-1/3`, `sf-featured-icon--size-2`, `sf-featured-icon--size-3` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

La tabella mostra le variabili usate dal componente e i valori assegnati dai modificatori. Queste variabili sono interne e possono cambiare nome o struttura. Per personalizzare il progetto usa i token condivisi. Per modificare più a fondo un componente smart, intervieni sul suo template. Vedi [Variabili del componente](/it/guide/components/what-is/#variabili-del-componente). Il valore predefinito proviene dalla regola di base del blocco (`.sf-featured-icon`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-featured-icon--background-color` | `var(--sf-featured-icon--container)` | `background-color` |
| `--sf-featured-icon--box-shadow` | `none` | `box-shadow` |
| `--sf-featured-icon--container` | `var(--sf-surface-container)` | `--sf-featured-icon--background-color`, `border-color` |
| `--sf-featured-icon--foreground-color` | `var(--sf-featured-icon--on-container)` | `--sf-icon--color` |
| `--sf-featured-icon--icon-size` | `var(--sf-text-height-1)` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `--sf-featured-icon--padding` |
| `--sf-featured-icon--on-container` | `var(--sf-on-surface-variant)` | `--sf-featured-icon--foreground-color` |
| `--sf-featured-icon--on-tone` | `var(--sf-on-surface-inverse)` | `--sf-featured-icon--foreground-color` |
| `--sf-featured-icon--padding` | `var(--sf-ui-1--space-y-tightness-default)` | `padding` |
| `--sf-featured-icon--radius` | `var(--sf-radius-circle)` | `border-radius` |
| `--sf-featured-icon--square-radius` | `var(--sf-radius-1)` | `--sf-featured-icon--radius` |
| `--sf-featured-icon--tone` | `var(--sf-on-surface)` | `--sf-featured-icon--background-color` |

## Vedi anche

- [Icone](/it/components/content/icons/)
