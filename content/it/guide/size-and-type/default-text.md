---
title: "Testo predefinito"
description: "Come Core imposta il testo senza classi, separa paragrafi e titoli e associa dimensione del carattere e interlinea ai ruoli del testo."
---

# Testo predefinito

Core imposta gli stili del testo anche in assenza di classi. L’elemento `body` legge dalle variabili famiglia, dimensione e interlinea. Paragrafi ed elenchi hanno un margine inferiore e gli elementi da `h1` a `h6` hanno ciascuno un ruolo di titolo. Per cambiare il testo in tutto il progetto, ridefinisci le variabili usate da questi elementi.

## Quando usarlo

Consulta questa pagina per capire l’aspetto del testo senza classi o per cambiare in tutto il sito il carattere, lo spessore dei titoli o la spaziatura dei paragrafi. Per scegliere un ruolo in base alla funzione del testo vedi [Tipografia](/it/guide/size-and-type/typography/).

## Variabili del testo

L’elemento `body` legge sei variabili: stile, dimensione, interlinea, spessore, famiglia e spaziatura dei caratteri. Gli elementi discendenti ereditano i valori se non ne impostano di propri.

| Variabile | Valore predefinito | Funzione |
| :--- | :--- | :--- |
| `--sf-text--size` | `var(--sf-text--size-1)` | Dimensione del corpo del testo |
| `--sf-text--height` | `var(--sf-text--height-1)` | Interlinea del corpo del testo |
| `--sf-text--family` | `"Inter Variable", "Inter Fallback", system-ui, …` | Famiglia del corpo del testo |
| `--sf-text--weight` | `400` | Spessore del corpo del testo |
| `--sf-text--style` | `inherit` | Stile del carattere, ad esempio normale o corsivo |
| `--sf-text--tracking` | `inherit` | Spaziatura tra i caratteri |
| `--sf-heading--family` | Stessa sequenza di caratteri del corpo del testo | Famiglia dei titoli |
| `--sf-heading--weight` | `700` | Spessore dei titoli |
| `--sf-display--family` | Stessa sequenza di caratteri del corpo del testo | Famiglia del testo in evidenza |
| `--sf-display--weight` | `300` | Spessore del testo in evidenza |

I titoli e il testo in evidenza hanno famiglie di caratteri indipendenti. Quando cambi il carattere del progetto, imposta tutte e tre le variabili di famiglia.

Dimensione e interlinea sono responsive. I valori di `--sf-text--size-1` e `--sf-text--height-1` variano con la larghezza del viewport: il testo senza classi cresce sugli schermi ampi senza markup condizionale.

## Spaziatura del testo

Le variabili di spaziatura separano paragrafi, elenchi, tabelle, citazioni e titoli. Per i valori dei livelli vedi [Spaziatura](/it/guide/size-and-type/spacing/).

| Elementi | Margine superiore | Margine inferiore |
| :--- | :--- | :--- |
| `p`, `table`, `ol`, `ul`, `q`, `blockquote` | — | `--sf-text--space-bottom` |
| `h1`, `.sf-h-1` | `0` | `--sf-heading--space-bottom` |
| `h2`–`h6`, `.sf-h-2` … `.sf-h-6` | `--sf-heading--space-top` | `--sf-heading--space-bottom` |
| `.sf-display-1` … `.sf-display-6` | `0` | `--sf-heading--space-bottom` |
| `.sf-body-large`, `.sf-body-medium`, `.sf-body-small` | `0` | `--sf-text--space-bottom` |

Sia `--sf-text--space-bottom` sia `--sf-heading--space-bottom` usano `--sf-content--space-text`. Per il margine superiore dei titoli, `--sf-heading--space-top`, si usa `--sf-content--space-section`: prima del titolo di una sezione c’è più spazio che tra due paragrafi.

## Ruoli del testo

Un ruolo imposta insieme dimensione del carattere e interlinea. Gli elementi da `h1` a `h6` ricevono automaticamente il proprio ruolo. Applica gli altri ruoli tramite classi.

| Classe o tag | Dimensione | Interlinea |
| :--- | :--- | :--- |
| `h1`, `.sf-h-1` | `--sf-heading-1--size` | `--sf-heading-1--height` |
| `h2`–`h6`, `.sf-h-2` … `.sf-h-6` | `--sf-heading-{n}--size` | `--sf-heading-{n}--height` |
| `.sf-display-1` … `.sf-display-6` | `--sf-display-{n}--size` | `--sf-display-{n}--height` |
| `.sf-body-large`, `.text-large` | `--sf-text-large--size` | `--sf-text-large--height` |
| `.sf-body-medium`, `.text`, `.text-medium` | `--sf-text-medium--size` | `--sf-text-medium--height` |
| `.sf-body-small`, `.text-small` | `--sf-text-small--size` | `--sf-text-small--height` |
| `.sf-label-large`, `.label-large` | `--sf-label-large--size` | `--sf-label-large--height` |
| `.sf-label-medium`, `.label`, `.label-medium` | `--sf-label-medium--size` | `--sf-label-medium--height` |
| `.sf-label-small`, `.label-small` | `--sf-label-small--size` | `--sf-label-small--height` |

Le classi complete `.sf-…` impostano anche famiglia e spessore. Titoli e testo in evidenza usano le rispettive variabili. Corpo del testo ed etichette usano la famiglia del corpo e lo spessore `400`. Le classi del corpo applicano anche il margine inferiore di paragrafo. Le classi brevi `.text-*` e `.label-*` impostano soltanto dimensione e interlinea, ereditando famiglia e spessore.

Core offre anche classi brevi per il testo in evidenza: da `.display1` a `.display6` e da `.d1` a `.d6` equivalgono a quelle da `.sf-display-1` a `.sf-display-6`.

Le variabili dei ruoli attingono alla scala comune:

| Ruolo | Dimensione | Interlinea |
| :--- | :--- | :--- |
| `heading-1` … `heading-6` | `--sf-text--size-6`, `-5`, `-3`, `-2`, `-1`, `-1` | `--sf-title--height-6`, `-5`, `-3`, `-2`, `-1`, `-1` ([Scala dei titoli](/it/guide/size-and-type/typography/#scala-dei-titoli)) |
| `display-1` … `display-6` | `--sf-text--size-12` … `--sf-text--size-7` | `--sf-title--height-12` … `--sf-title--height-7` |
| `text-large` | `--sf-text--size-2` | `--sf-text--height-2` |
| `text-medium` | `--sf-text--size-1` | `--sf-text--height-1` |
| `text-small` | `--sf-text--size-1/2` | `--sf-text--height-1/2` |
| `label-large` | `--sf-b4` | `--sf-c0` |
| `label-medium` | `--sf-text--size-1/3` | `--sf-text--height-1/3` |
| `label-small` | `--sf-text--size-1/4` | `--sf-text--height-1/4` |

I ruoli non prevedono varianti con prefissi per viewport o stato. Le variabili di scala si adattano già al viewport: titoli, testo in evidenza e paragrafi crescono sugli schermi ampi, mentre le etichette mantengono la stessa dimensione.

## Esempio

Confronta il testo senza classi e i ruoli tipografici sulla stessa schermata:

:::example {id="guide/fundamentals/default-text" label="Testo senza classi e ruoli tipografici"}
:::

Per cambiare il carattere e lo spessore dei titoli in tutto il progetto, imposta queste variabili su `:root`:

```css
:root {
    --sf-text--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--family: "Golos Text", system-ui, sans-serif;
    --sf-display--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--weight: var(--sf-weight--semi-bold);
}
```

Per applicare un ruolo di titolo a un elemento diverso da un titolo:

```html
<p class="sf-h-4">Sottotitolo della scheda</p>
<span class="text-1/4">Aggiornato ieri</span>
```
