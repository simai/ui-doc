---
title: "Visualizzazione"
description: "Scegli come l’elemento partecipa al layout: come blocco, elemento in linea, contenitore flex o grid, parte di una tabella oppure elemento nascosto."
---

# Visualizzazione

Le classi di visualizzazione impostano `display`. Un elemento può comportarsi come un blocco, un elemento in linea, un contenitore flex o grid, una parte di tabella o un elemento nascosto. Usale per cambiare il comportamento di un tag nel layout o per mostrarlo e nasconderlo in base alla larghezza del viewport.

## Esempio

### Blocco e flusso in linea

Lo stesso elemento è inserito all'interno di un paragrafo con una larghezza specificata e spaziatura interna. L'etichetta sopra ogni campione identifica la sua classe.

:::example {id="utilities/layout/display" label="inline, inline-block e block"}
:::

### Flex e grid

`flex` e `grid` definiscono il layout dei figli diretti. Le rispettive varianti `inline-` fanno lo stesso, ma il contenitore partecipa al flusso di una riga di testo.

:::example {id="utilities/layout/display-flex-grid" label="Contenitori flex e grid"}
:::

### Elementi flottanti e contenitori

`flow-root` racchiude un elemento flottante. `content` rimuove il riquadro del contenitore, permettendo ai figli di partecipare al layout del padre. Il bordo rosso indica un contenitore che altrimenti resterebbe un singolo elemento flex.

:::example {id="utilities/layout/display-flow" label="flow-root e content"}
:::

### Tabella

Le classi di visualizzazione della tabella organizzano blocchi ordinari in righe e colonne. La cellula più ampia determina la sua larghezza di colonna.

:::example {id="utilities/layout/display-table" label="Layout tabellare"}
:::

### Visibilità in base alla larghezza del viewport

`hidden` rimuove l’elemento dal layout. Un prefisso del viewport applica la classe dalla larghezza indicata in poi. Ridimensiona il viewport: da `md` alcuni esempi appaiono, altri scompaiono e l’ultimo passa a una disposizione in riga.

:::example {id="utilities/layout/display-responsive" label="hidden e prefissi del viewport"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `block` | `display: block` | — |
| `inline-{value}` | `display: inline-{value}` | `block`, `flex`, `table`, `grid` |
| `inline` | `display: inline` | — |
| `flex` | `display: flex` | — |
| `table` | `display: table` | — |
| `display-table` | `display: table` | — |
| `table-{value}` | `display: table-{value}` | `caption`, `cell`, `column`, `row` |
| `table-{value}-group` | `display: table-{value}-group` | `column`, `footer`, `header`, `row` |
| `flow-root` | `display: flow-root` | — |
| `grid` | `display: grid` | — |
| `content` | `display: contents` | — |
| `list-item` | `display: list-item` | — |
| `hidden` | `display: none` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezza del viewport — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; stati — nessuno. Esempio: `sm:block`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Blocco e flusso in linea

`block` inizia una nuova riga e ne occupa la larghezza. `inline` segue il testo, ignora la larghezza esplicita e non aumenta l’interlinea per la spaziatura interna verticale. `inline-block` segue il testo ma accetta dimensioni e spaziatura di blocco. `list-item` crea un blocco con un marcatore di elenco.

```html
<span class="inline-block p-1">In linea, con spaziatura interna</span>
```

### Flex e grid

La direzione, il ritorno a capo, l’allineamento e le colonne si impostano con famiglie di utilità separate. `flex` e `grid` attivano i rispettivi layout.

```html
<div class="flex gap-1">
  <span class="flex-1">Elemento 1</span>
  <span class="flex-1">Elemento 2</span>
</div>

<div class="grid grid-col-3 gap-1">
  <!-- elementi della griglia -->
</div>
```

### Layout tabellare

`table`, `table-row-group`, `table-row`, `table-cell` e le classi correlate dispongono elementi comuni come una tabella. `display-table` è un alias di `table`. Per i dati tabellari usa `<table>`: le classi di visualizzazione modificano l’aspetto senza aggiungere la semantica di una tabella.

```html
<div class="table w-full">
  <div class="table-row-group">
    <div class="table-row">
      <div class="table-cell">Cella 1</div>
      <div class="table-cell">Cella 2</div>
    </div>
  </div>
</div>
```

### Contenitore senza riquadro

`content` imposta `display: contents`. Il contenitore non genera più un riquadro proprio e i figli partecipano direttamente al layout del padre.

```html
<div class="flex gap-1">
  <div class="flex-1">1</div>
  <div class="content">
    <div class="flex-1">2</div>
    <div class="flex-1">3</div>
  </div>
  <div class="flex-1">4</div>
</div>
```

### Mostrare e nascondere a un breakpoint

Combinare una classe base con una classe prefissata per cambiare la visibilità ad un breakpoint.

```html
<nav class="hidden md:block">Visibile da md</nav>
<button type="button" class="md:hidden">Visibile sotto md</button>
```

## Limiti

- Un elemento con `content` non genera un riquadro. Il suo sfondo, il bordo e la spaziatura interna non vengono disegnati.
- `hidden` nasconde anche l'elemento dai lettori di schermo. Per nascondere solo il testo visivo, utilizzare [`sr-only`](/it/utilities/interactivity/sr-only/).
- Questa famiglia non ha prefissi di stato come `hover:hidden`.

## Vedi anche

- [Flex dimensionamento](/it/utilities/flex/flexibility/)
- [Colonne di modelli di griglia](/it/utilities/grid/grid-template-columns/)
- [Imballaggio a galleggiamento](/it/utilities/layout/float/)
- [Visibilità](/it/utilities/layout/visibility/)
- [Contenuto nascosto visualmente](/it/utilities/interactivity/sr-only/)
