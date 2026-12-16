---
title: "Scheda di contenuto"
description: "Riunisce più blocchi di contenuto in una scheda con sfondo, bordo sottile e angoli arrotondati."
profile: reference
---

# Scheda di contenuto

:badge[sf-card]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

Una scheda riunisce titolo, paragrafo, elenco e azione in un’area con un bordo sottile e angoli arrotondati. Usala per distinguere un gruppo di contenuti dal resto della pagina, ad esempio un prodotto nel catalogo, un piano tariffario o un elemento del feed. La scheda non richiede JavaScript.

## Esempio

:::example {id="components/card/overview" label="Scheda con intestazione"}
:::

## Markup

L’esempio mostra il markup minimo: `<div class="sf-card">` con blocchi all'interno.

- I blocchi si dispongono in colonna con uno spazio pari all’intervallo usato tra blocchi di testo (`--sf-content--space-text`).
- I margini esterni dei blocchi vengono rimossi: l'intestazione o il paragrafo interno non aggiungono un margine della pagina.
- La scheda non assegna un ruolo semantico. Inserisci al suo interno l’elemento appropriato, ad esempio un articolo o un link.

Il blocco `content.card` usa questo componente e accetta `default` o `plain` in `props.variant`. `content.grid` dispone le schede in colonne. Vedi [Blocchi di contenuto](/it/guide/layouts/content-and-data/content-types/).

## Varianti

### Senza bordo

`sf-card--plain` • [riferimento](#classi)

`sf-card--plain` mantiene la disposizione in colonna e rimuove sfondo, bordo e spaziatura interna. È adatta a una griglia di schede senza cornici.

:::example {id="components/card/plain" label="Scheda con e senza bordo"}
:::

### Parti della scheda

Nella scheda sono presenti blocchi di testo standard: intestazione, paragrafi, elenco, pulsante. Sono disposti in colonna con spazi di testo, la scheda non ha parti autonome. Il pulsante occupa l'intera larghezza della scheda grazie a `sf-button--full-width`.

:::example {id="components/card/composition" label="Scheda del piano tariffario"}
:::

### Griglia di schede

Disponi le schede in una griglia con una colonna su telefono e due o tre sugli schermi più grandi. Per schede omogenee usa un elenco `ul`. Applica il link al titolo: il lettore di schermo annuncerà il titolo anziché l’intero contenuto.

:::example {id="components/card/grid" label="Elenco di articoli in tre schede"}
:::

## Accessibilità

In modalità colori forzati il bordo usa `CanvasText`.
## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-card` |
| Parti | `sf-card-header` |
| Modificatori | `sf-card--plain` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-card`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-card-background-color` | Colore di sfondo della scheda. | `var(--sf-surface-card)` |
| `--sf-card-color` | Colore del testo della scheda. | `var(--sf-on-surface)` |
| `--sf-card-border-color` | Colore del bordo della scheda. | `var(--sf-outline-variant)` |
| `--sf-card-border-width` | Spessore del bordo della scheda. | `var(--sf-px)` |
| `--sf-card-radius` | Raggio degli angoli della scheda. | `var(--sf-radius--surface)` |
| `--sf-card-padding-block` | Spaziatura sopra il contenuto e sotto di esso. | `var(--sf-space-2)` |
| `--sf-card-padding-inline` | Spaziatura a sinistra e destra rispetto al contenuto. | `min(var(--sf-space-2), 8%)` |
| `--sf-card-gap` | Spazio tra i blocchi della scheda. | `var(--sf-content--space-text)` |
| `--sf-card-title-size` | Corpo del titolo della scheda. | `var(--sf-heading-6--size)` |
| `--sf-card-title-weight` | Peso del carattere del titolo della scheda. | `var(--sf-text--font-weight-6)` |

```css
.sf-card {
  --sf-card-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-card`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-card--radius` | `var(--sf-card-radius, var(--sf-radius--surface))` | `border-radius`, `border-start-start-radius`, `border-start-end-radius` |

## Vedi anche

- Ricette: [Scheda del record](/it/recipes/edit/record-card/), [Panoramica a riquadri](/it/recipes/notify/dashboard/), [Modulo delle impostazioni](/it/recipes/edit/settings-form/).
