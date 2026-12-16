---
title: "Fisarmonica"
description: "Raggruppa i contenuti in sezioni che si possono aprire e chiudere dal titolo."
profile: reference
---

# Fisarmonica

:badge[sf-accordion]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

La fisarmonica permette di aprire o chiudere ogni sezione dal suo titolo. Usala per accorciare pagine con sezioni indipendenti, come domande frequenti, dettagli o impostazioni, conservando la gerarchia dei titoli. Lascia sempre visibili i messaggi critici e l’azione da compiere quando è l’unica disponibile.

## Esempio

:::example {id="components/accordion/overview" label="Fisarmonica con due sezioni"}
:::

## Markup

L’esempio mostra il markup minimo. Le parti sono nidificate così: `article.sf-accordion` → intestazione `sf-accordion-heading` → pulsante `sf-accordion-trigger` con etichetta `sf-accordion-title` e icona `sf-icon`, poi il pannello `sf-accordion-content`.

- Usa un’intestazione HTML da `<h2>` a `<h6>`, scegliendo il livello adatto alla pagina. Il CSS ne azzera i margini e ne uniforma lo stile.
- Il pulsante nativo `<button type="button">` espone `aria-expanded`. Lo script lo associa al pannello tramite `id` e `aria-controls` e assegna `aria-labelledby` al pannello con `role="region"`.
- Il pannello chiuso ha l’attributo `hidden` e la classe `hidden`. Nel pannello aperto entrambi sono assenti. Il markup stabilisce lo stato iniziale, poi interviene lo script.
- Lo script inserisce il simbolo in `sf-icon`. Usa `chevron_right` oppure, nella variante con i segni più e meno, `add` e `remove`.
- Lo script inizializza le fisarmoniche presenti al caricamento della pagina e quelle aggiunte successivamente.

## Varianti

### Superficie

`sf-accordion--outline`, `sf-accordion--flush` • [riferimento](#classi)

Senza modificatori, la fisarmonica si presenta come una scheda con sfondo. Usa `sf-accordion--outline` su una superficie esistente per ottenere un bordo con sfondo trasparente. Per un elenco compatto in un contenitore comune scegli `sf-accordion--flush`, che elimina sfondo e angoli arrotondati e mantiene il separatore inferiore.

:::example {id="components/accordion/appearance" label="Varianti della superficie"}
:::

### Dimensione

`sf-accordion--size-1/3`, `sf-accordion--size-1/2`, `sf-accordion--size-1` • [riferimento](#classi)

Per impostazione predefinita il titolo ha una spaziatura adatta a una pagina di testo. In un’interfaccia compatta, come un pannello delle proprietà o una barra laterale, applica una classe di dimensione a ogni `.sf-accordion`. Puoi scegliere `sf-accordion--size-1/3`, `sf-accordion--size-1/2`, `sf-accordion--size-1`, `sf-accordion--size-2` o `sf-accordion--size-3`.

- L’intestazione ha la stessa altezza di un campo o un pulsante della dimensione scelta. Cresce se un titolo lungo va a capo.
- Il titolo usa il corpo e l’interlinea della dimensione scelta. La freccia è alta quanto una riga.
- La spaziatura orizzontale interna segue la dimensione scelta. Il contenuto si allinea al testo del titolo.

La dimensione si applica alla singola fisarmonica. Una fisarmonica annidata mantiene la dimensione predefinita se non ha una propria classe. La classe imposta anche le spaziature: dichiara eventuali valori personalizzati dopo la classe.

:::example {id="components/accordion/sizes" label="Dimensioni della fisarmonica"}
:::

### Icona

`sf-accordion--plus-minus` • [riferimento](#classi)

La freccia in fondo all’intestazione punta in basso a sezione chiusa e in alto a sezione aperta. La freccia verso destra è riservata alla vista ad albero. Per inserire un’icona fissa prima del titolo, usa `sf-accordion-lead`. Con `sf-accordion-summary` puoi aggiungere un breve riepilogo prima della freccia, ad esempio «2 selezionati» o «Corriere», nel colore delle indicazioni secondarie. La freccia è adatta a menu, gerarchie e sequenze di passaggi. Per domande frequenti o dettagli da mostrare e nascondere, `sf-accordion--plus-minus` presenta un più a sezione chiusa e un meno a sezione aperta.

:::example {id="components/accordion/icon" label="Freccia e segni più e meno"}
:::

### Una sola sezione aperta

Per impostazione predefinita, i blocchi si aprono in modo indipendente. Il contenitore `.sf-accordion-group` con `data-mode="single"` lascia aperto un solo blocco: l'apertura del successivo chiude quello precedente. Gli accordion sono figli diretti del contenitore.

:::example {id="components/accordion/single" label="Una sola sezione aperta"}
:::

### Fisarmonica all’interno di una sezione

All’interno di una sezione la fisarmonica annidata usa soltanto linee, senza riempimento, bordo o spaziatura laterale propria. Titoli e testo si allineano al testo della sezione esterna. Limita l’annidamento a un livello. Per strutture più profonde usa un [albero](/it/components/navigation/tree/). Nell’esempio ogni sezione esterna ha un’icona prima del titolo e un riepilogo in fondo all’intestazione.

:::example {id="components/accordion/nested" label="Sezione con fisarmonica annidata, icona e riepilogo"}
:::

### Una sola sezione

`sf-accordion--static` • [riferimento](#classi)

Se il gruppo `.sf-accordion-group` contiene un solo `.sf-accordion`, oppure se una sezione ha la classe `sf-accordion--single`, il contenuto resta visibile. Al posto del pulsante compare un elemento `span.sf-accordion-trigger` con attributo `data-sf-accordion-static` e l’elemento radice riceve `sf-accordion--static`. Scompaiono la freccia, l’effetto al passaggio del puntatore e la tappa nella sequenza di `Tab`. Il separatore e l’altezza dell’intestazione restano invariati. Aggiungendo una seconda sezione, il pulsante ricompare e la prima sezione rimane aperta. Rimuovendo la seconda, la prima torna statica. Usa `data-single-section="toggle"` per conservare il comportamento interattivo anche con una sola sezione, ad esempio in un elenco da popolare.

:::example {id="components/accordion/single-section" label="Una sola sezione"}
:::

## Stati

Sul titolo, il puntamento e il clic mostrano il componente.

### Stato aperto

Quando la sezione è aperta, il pulsante espone `aria-expanded="true"` e il pannello perde `hidden`. Lo script assegna la classe `active` alla fisarmonica, ruota la freccia e mostra un separatore tra titolo e pannello.

:::example {id="components/accordion/state-open" label="Sezione chiusa e sezione aperta"}
:::

### Focus

Spostando il focus con Tab, il contorno appare all’interno dell’intestazione, senza estendersi al pannello né essere tagliato sul bordo. Per renderlo visibile nell’esempio si usa `focus-visible`, gestita dal CSS insieme a `:focus-visible`.

:::example {id="components/accordion/state-focus" label="Intestazione del pannello con il focus"}
:::

## Accessibilità

- Il pulsante nell’intestazione espone ruolo, nome e stato `aria-expanded`. Invio e Spazio aprono e chiudono la sezione.
- Il titolo breve indica il contenuto della sezione.
- Applicare  `role="region"`  ai pannelli solo quando ci sono poche sezioni. Ogni pannello diventa un punto di riferimento della pagina.
- Ogni intestazione riceve il focus con Tab. I tasti freccia non spostano il focus tra le sezioni.
- La freccia si specchia nella scrittura da destra a sinistra. Con la preferenza di movimento ridotto l’icona cambia stato senza animazione. In modalità a contrasto elevato il contorno del focus usa il colore del testo.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-accordion` |
| Parti | `sf-accordion-content`, `sf-accordion-group`, `sf-accordion-heading`, `sf-accordion-lead`, `sf-accordion-summary`, `sf-accordion-title`, `sf-accordion-trigger` |
| Modificatori | `sf-accordion--flush`, `sf-accordion--legacy`, `sf-accordion--outline`, `sf-accordion--plus-minus`, `sf-accordion--single`, `sf-accordion--static` |
| Dimensioni | `sf-accordion--size-1`, `sf-accordion--size-1/2`, `sf-accordion--size-1/3`, `sf-accordion--size-2`, `sf-accordion--size-3` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-accordion`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-accordion-background-color` | Sfondo della sezione predefinita. Le varianti outline e flush hanno sfondo trasparente. Gli stati al passaggio del puntatore e alla pressione usano uno sfondo proprio. | `var(--sf-surface-container)`; dipende da variante |
| `--sf-accordion-border-color` | Colore del bordo nella variante outline e della linea inferiore nella variante flush. | `var(--sf-outline-variant)`; dipende da variante |
| `--sf-accordion-border-width` | Spessore del bordo, della linea inferiore e del separatore sotto l’intestazione di una sezione aperta. | `var(--sf-px)`; dipende da variante |
| `--sf-accordion-radius` | Raggio degli angoli della sezione. La variante flush mantiene gli angoli retti. | `var(--sf-radius--surface)`; dipende da variante |
| `--sf-accordion-title-color` | Colore del titolo della sezione. | `var(--sf-on-surface)` |
| `--sf-accordion-content-color` | Colore del testo del contenuto della sezione. | `var(--sf-on-surface)` |
| `--sf-accordion-icon-color` | Colore della freccia o dei segni più e meno e dell’icona che precede il titolo. Le sezioni disabilitate usano un colore proprio. | `var(--sf-on-surface-icon)` |
| `--sf-accordion-divider-color` | Colore della linea sotto l’intestazione di una sezione aperta o dell’unica sezione presente. | `var(--sf-outline-variant)` |

```css
.sf-accordion {
  --sf-accordion-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-accordion`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-accordion--background-color` | `var(--sf-accordion-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-accordion--border-color` | `var(--sf-accordion-border-color, var(--sf-outline-variant))` | `border`, `border-bottom`, `border-block-end` |
| `--sf-accordion--border-width` | `var(--sf-accordion-border-width, var(--sf-px))` | `--sf-accordion--frame-block`, `border`, `border-bottom`, `border-block-end`, `height` |
| `--sf-accordion--content-padding` | `var(--sf-accordion--trigger-padding-inline)` | `padding`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-accordion--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition` |
| `--sf-accordion--easing` | `var(--sf-ease-move)` | `transition` |
| `--sf-accordion--frame-block` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-accordion.sf-accordion--outline`: `calc(var(--sf-accordion--border-width) * 2)` | `min-height`, `min-block-size`, `padding` |
| `--sf-accordion--icon-size` | `var(--sf-text-height-1)` | `font-size`, `height`, `width` |
| `--sf-accordion--radius` | `var(--sf-accordion-radius, var(--sf-radius--surface))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-accordion--text-height` | `var(--sf-text--height)` | `--sf-accordion--trigger-padding-block`, `line-height` |
| `--sf-accordion--text-size` | `var(--sf-text--size)` | `font-size` |
| `--sf-accordion--trigger-min-block-size` | `var(--sf-ui-3--control-height)` | `min-height`, `min-block-size` |
| `--sf-accordion--trigger-padding-block` | `max(calc(var(--sf-px) * 0), calc((var(--sf-ui-3--control-height) - var(--sf-accordion--text-height)) / 2))` | `padding` |
| `--sf-accordion--trigger-padding-inline` | `var(--sf-space-3)` | `--sf-accordion--content-padding`, `padding` |

## Vedi anche

- [Contenuto divisore ](/it/components/content/content-divider/) 
