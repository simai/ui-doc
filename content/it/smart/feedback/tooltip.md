---
title: "Suggerimento"
description: "Mostra un breve testo, una spiegazione facoltativa e una freccia. Il componente associato decide dove e quando visualizzare il suggerimento."
---

# Suggerimento

:badge[sf-tooltip]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2}

Un suggerimento mostra accanto a un elemento il valore di un cursore, la spiegazione di un numero o una scorciatoia da tastiera. È il componente associato, per esempio il [cursore di intervallo](/it/smart/forms/range-slider/), a rilevare il passaggio del puntatore e a posizionare e mostrare il suggerimento.

Per aprire un suggerimento al passaggio del puntatore su un pulsante o un campo, oppure quando l’elemento riceve il focus, usa le classi CSS descritte in [Suggerimento](/it/components/overlays-media/tooltip/).

## Esempio

:::example {id="smart-components/tooltip/overview" label="Esempi di suggerimenti"}
:::

## Markup

Imposta il testo da visualizzare:

```html
<sf-tooltip appearance="dark" arrow="bottom-center" text="Salva le modifiche"
  supporting-text="Ctrl + S"></sf-tooltip>
```

`text` contiene il testo principale e `supporting-text` una spiegazione o una scorciatoia. Bastano una o due frasi brevi. Gli slot `text` e `supporting-text` sostituiscono le rispettive stringhe con markup personalizzato. Lo slot `content` sostituisce l’intero contenuto e `tail` la freccia.

## Varianti

### Aspetto

`appearance` • predefinito: `dark` • [attributi](#attributi)

`dark` usa una superficie scura ad alto contrasto, visibile su qualsiasi sfondo. `light` usa una superficie chiara senza bordo: risalta su uno sfondo scuro o colorato, ma si distingue poco su uno sfondo chiaro.

:::example {id="smart-components/tooltip/appearance" label="Superficie chiara e scura"}
:::

La dimensione è unica, indipendentemente da quella dell’elemento associato: testo di 12 px con interlinea di 16 px e spaziatura interna di 4 × 8 px. Il vecchio attributo `size` non modifica la resa. Fino al 2027-01-01, ogni valore diverso da `1/3` viene segnalato in `SF.deprecations`.

### Posizione della freccia

`arrow` • predefinito: `none` • [attributi](#attributi)

La freccia indica da quale parte si trova l’elemento associato. `bottom-center`, `bottom-inline-start` e `bottom-inline-end` la posizionano sul bordo inferiore, `top-center` sul bordo superiore. `inline-start` e `inline-end` la dispongono sul lato iniziale o finale secondo la direzione del testo. Con `none`, il valore predefinito, la freccia è nascosta.

:::example {id="smart-components/tooltip/arrow" label="Posizioni della freccia"}
:::

## Comportamento

### Suggerimento associato a un elemento

Ogni elemento gestisce il proprio suggerimento al passaggio del puntatore e quando riceve il focus. Il [pulsante con icona](/it/smart/actions/icon-buttons/#attributi) mostra il proprio nome tramite l’attributo `tooltip`, senza markup aggiuntivo. Per un altro elemento, crea la superficie con le classi `sf-tooltip` illustrate in [Suggerimento](/it/components/overlays-media/tooltip/) e collegala all’elemento con `data-tooltip` e `aria-describedby`.

## Accessibilità

- Il suggerimento integra il nome accessibile del controllo. Per un pulsante con icona, `aria-label` assegna il nome e `aria-describedby` associa la spiegazione.
- Il componente che mostra il suggerimento assegna `role="tooltip"` alla superficie e inserisce il suo `id` nell’attributo `aria-describedby` del controllo.
- La superficie non riceve il focus. Per contenere link, pulsanti o campi usa un [pannello a comparsa](/it/smart/overlays/popover/) o una finestra di dialogo.
- Ometti `aria-expanded` e `aria-haspopup` dal controllo: il suggerimento non è una finestra a comparsa interattiva.
- La freccia è decorativa e rimane nascosta ai lettori di schermo.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `appearance` | stringa | `dark` | `light`, `dark` | `dark` usa la superficie a contrasto invertito tipica dei suggerimenti; `light` usa una superficie chiara in rilievo. |
| `size` | stringa | `1/3` | `1/3`, `1/2`, `1`, `2`, `3` | Attributo precedente, privo di effetto visivo (C160 (3), fino al 2027-01-01). Il testo è sempre di 12/16 px e la spaziatura interna di 4 × 8 px. Un valore diverso da `1/3` viene segnalato in `SF.deprecations`. |
| `arrow` | stringa | `none` | `none`, `top-center`, `bottom-center`, `inline-start`, `inline-end`, `bottom-inline-start`, `bottom-inline-end` | Posizione logica della freccia. |
| `text` | stringa | vuoto | — | Breve testo principale. |
| `supporting-text` | stringa | vuoto | — | Spiegazione aggiuntiva facoltativa. |
| `shortcut` | stringa | vuoto | — | Scorciatoia del pulsante (per esempio `mod+b` o `shift+/`). Dopo l’etichetta, il componente kbd visualizza i tasti in uno stile discreto. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per il pannello. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

Nessun metodo pubblico.

### Eventi

Il componente non emette eventi propri. Per gli eventi comuni vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-tooltip>`, contratto `smart.tooltip`, versione `1.5.5` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Rilasciato e utilizzato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Viene annunciato come suggerimento e il componente assegna il nome. `Esc` chiude il suggerimento aperto lasciando il focus sul controllo. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/tooltip` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-tooltip` |

## Vedi anche

- [Suggerimento](/it/components/overlays-media/tooltip/) — versione con classi CSS che si apre al passaggio del puntatore e al focus.
- [Pannello a comparsa](/it/smart/overlays/popover/) — pannello per contenuti interattivi.
