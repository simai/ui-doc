---
title: "Indicatore di stato"
description: "Indica con un punto colorato disponibilità, attività o esito di un elemento."
profile: reference
---

# Indicatore di stato

:badge[sf-dot]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

L’indicatore di stato usa un punto colorato per segnalare la disponibilità di una persona o di un servizio, un’operazione in corso o il suo esito. È adatto alle righe di un elenco e agli spazi in cui un [badge](/it/components/feedback/badges/) con testo occuperebbe troppo spazio.

## Esempio

:::example {id="components/dot/basic" label="Punto accanto all’etichetta"}
:::

## Markup

L’esempio contiene il blocco `sf-dot` con un unico elemento `sf-dot-item` al suo interno.

- `sf-dot` è un contenitore in linea delle dimensioni del punto, senza spazio intorno. Imposta qui dimensione, stato e forma.
- Inserisci il testo in `sf-dot`, dopo `sf-dot-item`. Lo spazio tra punto ed etichetta è 12 px, oppure 8 px su telefono e negli spazi compatti. Nascondi il punto al lettore di schermo tramite `sf-dot-item`. Il lettore annuncerà il testo.
- `sf-dot-item` disegna il punto. Senza questo elemento il blocco resta vuoto.
- Senza classe di stato il punto usa il colore principale. Senza classe di dimensione usa il livello `1`.

## Varianti

### Stato

`sf-dot--info`, `sf-dot--success`, `sf-dot--warning`, `sf-dot--error` • [riferimento](#classi)

`sf-dot--info`, `sf-dot--success`, `sf-dot--warning`, `sf-dot--error` e `sf-dot--neutral` (nessuno stato) determinano il colore del punto. Scegli lo stato in base alla condizione effettiva dell’elemento. Senza modificatore il punto assume il colore principale `sf-dot--primary`, che nel tema predefinito coincide con il blu di `info`. Per indicare uno stato, imposta esplicitamente `info`.

:::example {id="components/dot/tones" label="Stati del punto"}
:::

### Dimensione

`sf-dot--size-1/4`, `sf-dot--size-1/3`, `sf-dot--size-1/2`, `sf-dot--size-1`, `sf-dot--size-2`, `sf-dot--size-3` • [riferimento](#classi)

I sei livelli cambiano il diametro del punto. Usa il livello del testo adiacente. Il diametro minimo di un punto colorato è 6 px.

| Livello | `1/4` | `1/3` | `1/2` | `1` | `2` | `3` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Diametro, px | 6 | 6 | 6 | 8 | 12 | 16 |

:::example {id="components/dot/overview" label="Dimensioni del punto"}
:::

### Forma

`sf-dot--ring`, `sf-dot--hollow` • [riferimento](#classi)

La forma rende riconoscibile lo stato oltre al colore. Il punto pieno, predefinito, indica attività, disponibilità o completamento. `sf-dot--ring` segnala l’elemento corrente con un anello esterno del colore del punto, separato da uno spazio del colore di sfondo. `sf-dot--hollow` indica un elemento futuro o una persona assente con un anello vuoto dello stesso diametro. Senza stato l’anello vuoto è grigio, altrimenti usa il colore dello stato.

:::example {id="components/dot/forms" label="Tre forme di punto"}
:::

## Accessibilità

- Affianca al punto un’etichetta visibile per comunicarne il significato anche senza colore. In questo caso il punto è decorativo e riceve `aria-hidden="true"`.
- Se manca un’etichetta visibile, assegna al blocco `role="img"` e un nome con `aria-label`. Nascondi `sf-dot-item` tramite `aria-hidden="true"`.
- In modalità colori forzati il punto usa il colore di sistema del testo con un bordo a contrasto.

:::example {id="components/dot/label" label="Punti con nome accessibile"}
:::

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-dot` |
| Parti | `sf-dot-item` |
| Modificatori | `sf-dot--error`, `sf-dot--hollow`, `sf-dot--info`, `sf-dot--neutral`, `sf-dot--primary`, `sf-dot--ring`, `sf-dot--success`, `sf-dot--tertiary`, `sf-dot--warning` |
| Dimensioni | `sf-dot--size-1`, `sf-dot--size-1/2`, `sf-dot--size-1/3`, `sf-dot--size-1/4`, `sf-dot--size-2`, `sf-dot--size-3` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

La tabella mostra le variabili usate dal componente e i valori assegnati dai modificatori. Queste variabili sono interne e possono cambiare nome o struttura. Per personalizzare il progetto usa i token condivisi. Per modificare più a fondo un componente smart, intervieni sul suo template. Vedi [Variabili del componente](/it/guide/components/what-is/#variabili-del-componente). Il valore predefinito proviene dalla regola di base del blocco (`.sf-dot`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-dot-item--background-color` | `var(--sf-primary)` | `box-shadow`, `background-color` |
| `--sf-dot-item--border-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dot .sf-dot-item`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-dot-item--ring` | `var(--sf-a2)` | `box-shadow`, `gap`, `outline`, `outline-offset` |
| `--sf-dot-item--size` | `var(--sf-a8)` | `height`, `block-size`, `width`, `inline-size` |

## Vedi anche

- [Badges](/it/components/feedback/badges/) 
