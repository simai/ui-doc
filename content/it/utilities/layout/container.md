---
title: "Contenitore"
description: "Limita la larghezza del contenuto in base al viewport e aggiunge spaziatura interna orizzontale."
---

# Contenitore

`container` occupa la larghezza disponibile fino al limite previsto per il breakpoint corrente e aggiunge spaziatura interna su entrambi i lati. Usalo per la colonna principale, l’intestazione e il piè di pagina: sugli schermi larghi il contenuto mantiene una larghezza contenuta, su quelli stretti rimane distanziato dai bordi.

## Esempio

### Contenitore e centratura

La linea tratteggiata indica la larghezza disponibile. Lo sfondo chiaro mostra il contenitore con la sua spaziatura interna, quello scuro il contenuto. Ridimensiona il viewport per vedere come cambiano il limite di larghezza e la spaziatura a ogni breakpoint. Senza `m-inline-auto` il contenitore si allinea all’inizio della riga.

:::example {id="utilities/layout/container" label="container e m-inline-auto"}
:::

### Applicare il contenitore da un breakpoint

Il prefisso del viewport applica la classe a partire dalla larghezza specificata. Ridimensiona il viewport: sotto `md` l’elemento non ha né la spaziatura interna né il limite di larghezza del contenitore. Da `md` in poi si comporta come un contenitore.

:::example {id="utilities/layout/container-responsive" label="md:container"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `container` | `width: 100%; padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-1))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-1))); da sm: width: 100%; max-width: var(--sf-breakpoint-sm); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-2))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-2))); da md: width: 100%; max-width: var(--sf-breakpoint-md); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-3))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-3))); da lg: width: 100%; max-width: var(--sf-breakpoint-lg); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-4))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-4))); da xl: width: 100%; max-width: var(--sf-breakpoint-xl); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-5))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-5))); da xxl: width: 100%; max-width: var(--sf-breakpoint-xxl); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-6))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-6)))` | — |
| `container-flush` | `--sf-container--inset: 0px` | — |
| `container-breakout` | `width: auto; max-width: none; margin-inline-start: calc(50% - var(--sf-container-breakout-page, var(--sf-container-breakout--page, 100vw)) / 2); margin-inline-end: calc(50% - var(--sf-container-breakout-page, var(--sf-container-breakout--page, 100vw)) / 2); html:has(.container-breakout) { container-type: inline-size }; html:has(.container-breakout) body { --sf-container-breakout--page: 100cqi }` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezza del viewport — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; stati — nessuno. Esempio: `sm:container`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Variabili

Queste classi usano i token del tema. Modificare un token influisce su tutte le classi, i componenti e le regole del tema che lo usano. Impostalo nel tema del progetto. Vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-container-gutter` | Definito dal tema |
| `--sf-space-1` | `var(--sf-b2); da lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); da lg: var(--sf-c0)` |
| `--sf-breakpoint-sm` | `da sm: var(--sf-g6)` |
| `--sf-space-3` | `var(--sf-b6); da lg: var(--sf-c2)` |
| `--sf-breakpoint-md` | `da md: var(--sf-h1)` |
| `--sf-space-4` | `var(--sf-c2); da lg: var(--sf-c6)` |
| `--sf-breakpoint-lg` | `da lg: var(--sf-h5)` |
| `--sf-space-5` | `var(--sf-c6); da lg: var(--sf-d0)` |
| `--sf-breakpoint-xl` | `da xl: var(--sf-h8)` |
| `--sf-space-6` | `var(--sf-c6); da lg: var(--sf-d2)` |
| `--sf-breakpoint-xxl` | `da xxl: var(--sf-i0)` |
| `--sf-container-breakout-page` | Definito dal tema |

## Utilizzo

### Breakpoint del contenitore

`container` usa sempre `width: 100%` e non supera mai la larghezza dell’elemento padre. Le altre dimensioni dipendono dal breakpoint del viewport:

| Larghezza del viewport | Larghezza massima | Spaziatura interna all’inizio e alla fine della riga |
|:---|:---|:---|
| Sotto `sm` | Nessuno | `--sf-space-1` |
| Da `sm` | `--sf-breakpoint-sm` | `--sf-space-2` |
| Da `md` | `--sf-breakpoint-md` | `--sf-space-3` |
| Da `lg` | `--sf-breakpoint-lg` | `--sf-space-4` |
| Da `xl` | `--sf-breakpoint-xl` | `--sf-space-5` |
| Da `xxl` | `--sf-breakpoint-xxl` | `--sf-space-6` |

Con la dimensione dei caratteri predefinita del browser, la larghezza massima di ogni intervallo è almeno pari alla larghezza del viewport all’inizio dell’intervallo. Inizialmente il contenitore occupa tutto il viewport. Smette di crescere quando il viewport supera il limite.

### Centratura

Per impostazione predefinita il contenitore non ha margini esterni. Aggiungi `m-inline-auto` per centrarlo:

```html
<main class="container m-inline-auto">
  <!-- contenuto della pagina -->
</main>
```

### Contenitore con prefisso del viewport

Le classi da `sm:container` a `xxl:container` si applicano a partire dalla larghezza indicata. Impostano il limite e la spaziatura di un solo intervallo. I breakpoint successivi non li modificano: a `xl`, `md:container` usa ancora il limite di `--sf-breakpoint-md`. Usa un prefisso per estendere il contenuto fino ai bordi sugli schermi più stretti, ad esempio per una galleria a schermo intero.

```html
<section class="md:container m-inline-auto">
  <!-- da bordo a bordo sotto md -->
</section>
```

### Spaziatura interna personalizzata

Imposta `--sf-container-gutter` nel tema del progetto o su un antenato comune per usare la stessa spaziatura interna in tutto il sito. Tutti i contenitori, compresi quelli con prefisso del viewport, la usano per allineare intestazione, contenuto e piè di pagina. Se la variabile non è impostata, la spaziatura segue gli intervalli della tabella precedente.

```css
:root {
  --sf-container-gutter: var(--sf-space-4);
}
```

La variabile assegna lo stesso valore a tutte le larghezze del viewport. Per aumentare la spaziatura sugli schermi più larghi, imposta valori diversi in corrispondenza dei breakpoint del tema oppure lascia la variabile non impostata.

### Contenitore annidato

Il contenitore esterno distanzia già il contenuto dai bordi. Aggiungi `container-flush` a un contenitore annidato, per esempio in un blocco o in una fascia a tutta larghezza, per rimuovere la sua spaziatura interna. La modifica riguarda solo quel contenitore. I contenitori ai livelli successivi mantengono la propria spaziatura.

```html
<main class="container m-inline-auto">
  <section class="bg-surface-container">
    <div class="container container-flush m-inline-auto">
      <!-- contenuto del blocco allineato al resto della pagina -->
    </div>
  </section>
</main>
```

### Impostare un limite di larghezza diverso

Per impostare un limite diverso sugli schermi larghi, aggiungi [`max-container-{1–8}`](/it/utilities/layout/max-container/) a un elemento antenato.

## Limiti

- La spaziatura interna segue i lati logici: resta all’inizio e alla fine di ogni riga anche nei testi scritti da destra verso sinistra.
- `container` imposta `max-width` e la spaziatura interna. Altre classi di larghezza o spaziatura sullo stesso elemento possono sovrascriverle.
- Gli intervalli del contenitore dipendono dalla larghezza del viewport. Per adattare un blocco allo spazio a sua disposizione, usa [query sul contenitore](/it/utilities/layout/query-container/).

## Vedi anche

- [Larghezza massima del contenitore](/it/utilities/layout/max-container/)
- [Query sul contenitore](/it/utilities/layout/query-container/)
- [Margine](/it/utilities/indents/margin/)
