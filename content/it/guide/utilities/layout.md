---
title: "Layout"
description: "Come disporre gli elementi in riga, in colonna o su una griglia e gestire il contenitore, la spaziatura e la visibilità."
---

# Layout

Il layout dispone gli elementi in righe, colonne o griglie. Nel Framework lo definisci con le utilità nel markup. Qui trovi Flex, Grid, il contenitore della pagina, la spaziatura e la visibilità.

## Il layout delle parti di un componente

Nel Framework **il CSS del componente definisce l'aspetto delle parti**, inclusi colore, dimensioni, bordi e arrotondamento. Per disporle, aggiungi nel markup le utilità che creano e configurano il contenitore flex.

La stessa parte può comparire in composizioni diverse. Chi costruisce la pagina ne sceglie la disposizione, mentre il componente ne definisce l'aspetto.

Se dimentichi una classe non viene segnalato un errore. L'elemento però non diventa un contenitore e le parti possono finire tutte in un angolo.

```html
<span class="sf-radio-button-box flex">…</span>
<span class="sf-radio-button-box flex content-main-center items-cross-center">…</span>
```

Nella prima riga il punto del pulsante di opzione appare nell'angolo dell'anello. Nella seconda è al centro.

I componenti Smart generano il proprio markup (vedi [Markup e template](/it/guide/smart-components/markup/)). Il problema riguarda il markup scritto a mano, come quello di un template del progetto, di un esempio o di una pagina.

**Indicazioni nel sorgente.** Nel CSS del componente, il commento `utility-hint` sopra ogni regola che richiede un layout elenca le utilità previste dal progetto grafico. Le voci predefinite `flex-row`, `flex-nowrap` e `justify-start` non cambiano il risultato e si possono omettere. Occorrono invece `flex` e le opzioni che impostano colonna, ritorno a capo o un allineamento diverso da quello iniziale. Il suggerimento scrive `.items-center` per l'asse trasversale: nel markup usa `items-cross-center`, come negli esempi del riferimento. Anche `items-center` esiste, ma centra su entrambi gli assi con `place-items: center`.

```css
/* utility-hint: display/flex (.flex) flex-direction/row (.flex-row)
   flex-wrap/nowrap (.flex-nowrap) justify-content/center (.justify-center)
   align-items/center (.items-center) */
.sf-radio-button .sf-radio-button-box { … }
```

**Verifica sulla pagina.** Il valore può provenire da un'utilità, dal CSS del progetto, dallo stile in linea o da un modificatore. Il CSS pubblicato contiene anche `@supports`, `@layer` e `:where()` annidati. Solo il browser conosce il valore effettivo; per questo la documentazione fornisce una verifica da eseguire sulla pagina:

```html
<script src="/it/assets/tools/layout-check.js"></script>
```

Puoi anche incollare il contenuto del file nella console. Il risultato appare come tabella nella console e come array restituito da `sfLayoutCheck()`. Passa una radice alla funzione per limitare la verifica a una parte della pagina. Lo strumento di sviluppo lascia intatta la pagina, non invia dati e va escluso dalla build di produzione.

La verifica segnala solo due situazioni osservabili:

- l'elemento è un contenitore, ma conserva l'allineamento predefinito: quello previsto dal layout non è stato applicato;
- l'elemento ha un `gap` ma non è un contenitore, quindi la distanza prevista tra le parti non viene applicata.

Un modificatore come `sf-menu--horizontal` può determinare intenzionalmente la disposizione. La verifica rimuove temporaneamente i modificatori della parte e osserva se cambia il valore, per sapere se dipende da uno di essi. La pagina può ottenere lo stesso aspetto anche con `text-align`, margini o la griglia del genitore: questo non è un errore. Vengono esclusi gli elementi nascosti e le etichette prive di elementi figli.

## Flex per righe e colonne

Un contenitore flex è lo strumento principale per disporre gli elementi lungo una linea.

| Operazione | Utilità |
|:---|:---|
| Attivare Flex | `flex`, `inline-flex` |
| Direzione | `flex-row`, `flex-col`, `flex-row-reverse`, `flex-col-reverse` |
| Ritorno a capo | `flex-wrap`, `flex-nowrap`, `flex-wrap-reverse` |
| Distanza tra elementi | `gap-*`, `gap-x-*`, `gap-y-*` |
| Allineamento sull'asse principale | `justify-start`, `justify-center`, `justify-between`… |
| Allineamento sull'asse trasversale | `items-cross-start`, `items-cross-center`, `items-cross-stretch`… |
| Entrambi gli assi | `center-center`, `start-center`, `end-end`… |
| Comportamento di un elemento | `flex-1`, `flex-none`, `grow`, `shrink-none`, `basis-1/3` |
| Allineamento di un singolo elemento | `self-cross-center`, `self-main-end` |

```html
<div class="flex items-cross-center content-main-between gap-1">
  <span>Titolo</span>
  <button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
    <span class="sf-button-text-container">Azione</span>
  </button>
</div>
```

**Assi `main` e `cross`.** L'asse principale (`main`) segue il flusso; quello trasversale (`cross`) gli è perpendicolare. Con `flex-col` l'asse principale è verticale e `justify-center` centra in verticale. I nomi `items-cross-*` e `self-cross-*` richiamano l'asse trasversale.

Per l'allineamento sull'asse principale usa le utilità `justify-*`.

Le abbreviazioni per i due assi, come `center-center`, si leggono nell'ordine «principale, trasversale»: `start-center` allinea all'inizio dell'asse principale e al centro di quello trasversale.

## Grid per le griglie

Usa una griglia per allineare gli elementi su due assi contemporaneamente.

| Operazione | Utilità |
|:---|:---|
| Attivare Grid | `grid`, `inline-grid` |
| Numero di colonne | Da `grid-col-1` a `grid-col-12`, `grid-col-none`, `grid-col-subgrid` |
| Posizionamento di un elemento | `col-span-2`, `col-span-full`, `col-start-3`, `row-span-2` |
| Tracce automatiche | `auto-cols-fr`, `auto-rows-min`, flusso `grid-flow-*` |
| Distanze | `gap-*`, `col-gap-*`, `row-gap-*` |

`grid-col-3` crea tre colonne uguali con `repeat(3, minmax(0, 1fr))`: il contenuto non ne forza l'allargamento. `subgrid` allinea una griglia annidata alle colonne del genitore.

```html
<ul class="grid grid-col-1 md:grid-col-2 lg:grid-col-3 gap-3">
  <li>…</li>
  <li class="md:col-span-2">…</li>
</ul>
```

## Contenitore della pagina

`container` occupa la larghezza disponibile e aggiunge spazio interno ai lati. A ciascun breakpoint aumentano sia la larghezza massima sia lo spazio interno laterale. Usalo per racchiudere il contenuto principale della pagina. Non imposta margini esterni: per centrarlo aggiungi `m-inline-auto`.

`sm:container`, `md:container` e le altre varianti condizionali occupano tutta la larghezza finché non raggiungono il rispettivo breakpoint. Da quel punto la larghezza è limitata a quel livello e non cresce ulteriormente.

Da `max-container-1` a `max-container-8` su un antenato limitano la larghezza dei `container` discendenti su desktop. I livelli fanno riferimento alla scala da `--sf-h5` a `--sf-i4`. Una sola classe sull'elemento esterno può così regolare la larghezza di un'intera sezione.

```html
<body class="max-container-3">
  <main class="container m-inline-auto">…</main>
</body>
```

Per intestazioni, barre laterali e regioni di una pagina completa consulta [Layout e composizione](/it/guide/layouts/) e [Regioni della pagina](/it/guide/layouts/building/slots/#aree-della-pagina). Le utilità forniscono gli elementi di base del layout.

### Esempio con intestazione, sezione iniziale e schede

Per assemblare una pagina semplice senza documento di composizione bastano utilità e componenti pronti:

```html
<header class="border-bottom-1 border-outline-variant">
  <div class="container m-inline-auto p-y-2 flex flex-wrap items-cross-center content-main-between gap-2">
    <a href="/">Nome del progetto</a>
    <nav aria-label="Menu principale">
      <ul class="list-none m-0 p-0 flex flex-wrap gap-2">
        <li><a href="/catalog/">Catalogo</a></li>
        <li><a href="/contacts/">Contatti</a></li>
      </ul>
    </nav>
  </div>
</header>

<main class="container m-inline-auto flex flex-col gap-4 p-y-4">
  <section class="flex flex-col gap-2 md:w-2/3">
      <h1 class="sf-h-1 m-0">Titolo di apertura</h1>
      <p class="sf-body-large m-0 color-on-surface-variant">Una frase per spiegare al visitatore cosa troverà.</p>
    <a href="/start/" class="sf-button sf-button--default sf-button--primary sf-button--size-2 self-cross-start">
        <span class="sf-button-text-container">Inizia</span>
    </a>
  </section>

  <ul class="list-none m-0 p-0 grid grid-col-1 md:grid-col-2 lg:grid-col-3 gap-3">
    <li class="p-2 radius-surface bg-surface-container flex flex-col gap-1">
        <h2 class="sf-h-4 m-0">Prima scheda</h2>
        <p class="m-0 color-on-surface-variant">Breve descrizione.</p>
    </li>
      <!-- Altre schede -->
  </ul>
</main>
```

Il contenuto del contenitore è centrato. Su uno schermo stretto il menu dell'intestazione passa alla riga successiva. Da `md` la sezione iniziale occupa due terzi della larghezza. Le schede sono su una colonna sul telefono, due da `md` e tre da `lg`. I valori della scala di spaziatura aumentano automaticamente sul desktop. L'invito all'azione è un link con le classi di un pulsante perché apre un'altra pagina. Consulta [Accessibilità del componente e responsabilità dell'autore](/it/guide/components/surfaces-and-accessibility/#accessibilità-del-componente-e-responsabilità-dell-autore).

Un menu che si chiude in un pulsante sul telefono richiede anche un comportamento interattivo. Usa un componente o uno script del progetto, ad esempio un [pannello laterale](/it/smart/overlays/drawer/) con il menu al suo interno.

## Distanze con `gap`, `space` e margini

La distanza tra elementi adiacenti si può definire in tre modi:

- **`gap-*`** per Flex e Grid. Il contenitore stabilisce la distanza per tutti i figli. È il metodo principale: `gap-*`, `gap-x-*`, `gap-y-*`.
- **`space-x-*` e `space-y-*`** per il flusso normale quando il contenitore non usa Flex o Grid. L'utilità assegna un margine a ciascun figlio dopo il primo.
- **`m-*`** per un singolo elemento quando il margine appartiene a quell'elemento anziché all'intera riga.

## Visibilità e stampa

`hidden` rimuove l'elemento dal layout, mentre `invisible` lo nasconde conservandone lo spazio. Unendo una condizione puoi modificare la visualizzazione: con `hidden lg:block` l'elemento appare solo da desktop.

`sr-only` nasconde visivamente l'elemento lasciandolo disponibile ai lettori di schermo. `not-sr-only` lo rende di nuovo visibile. Per la stampa esistono `print-hidden`, `print-block` e `print-flex`.

**Vedi anche:** [Anatomia del componente](/it/guide/components/what-is/#anatomia-radice-parti-modificatori-e-stati), [Markup e template dei componenti Smart](/it/guide/smart-components/markup/) e [Regioni della pagina](/it/guide/layouts/building/slots/#aree-della-pagina).
