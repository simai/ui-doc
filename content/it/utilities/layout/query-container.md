---
title: "Query sul contenitore"
description: "Definisci un contenitore per le query, così che i discendenti possano adattarsi alla sua larghezza."
---

# Query sul contenitore

`query-container` rende un elemento un contenitore di query. I prefissi da `cq-sm:` a `cq-xl:` sui discendenti rispondono alla sua larghezza indipendentemente dal viewport. Usalo per schede, widget e pannelli che possono apparire in colonne di larghezze diverse.

## Esempio

### Contenitori stretti e larghi

Entrambi i contenitori usano il markup `grid grid-col-1 cq-sm:grid-col-2`. Nel contenitore stretto (`max-w-g4`) le schede si dispongono una sotto l’altra, in quello largo formano due colonne. Su uno schermo stretto entrambi i contenitori sono stretti.

:::example {id="utilities/layout/query-container" label="query-container: stretto e largo"}
:::

### Contenitore con nome

Il blocco esterno è un contenitore largo `query-container/sidebar` che racchiude un contenitore stretto `query-container`. Il prefisso `cq-sm:` considera il contenitore più vicino, quello stretto, quindi gli elementi rimangono in colonna. Il prefisso `cq-sm/sidebar:` considera il contenitore chiamato `sidebar` e dispone gli elementi in riga.

:::example {id="utilities/layout/query-container-named" label="query-container/sidebar e cq-sm/sidebar:"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `query-container` | `container-type: inline-size` | — |
| `query-container/sidebar` | `container-type: inline-size; container-name: sidebar` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezza del viewport — nessuna; stati — nessuno.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Il contenitore e i suoi prefissi

Applica `query-container` al contenitore e le classi con prefisso `cq-*` ai discendenti. Per le classi supportate e le soglie di larghezza vedi [Layout con query sul contenitore](/it/utilities/layout/query-layout/).

```html
<section class="query-container">
  <div class="grid grid-col-1 cq-sm:grid-col-2 gap-2">
    <article>…</article>
    <article>…</article>
  </div>
</section>
```

### Contenitore con nome

`query-container/sidebar` assegna al contenitore il nome `sidebar`. Il prefisso `cq-sm/sidebar:` e le sue varianti `md`, `lg` e `xl` cercano il contenitore più vicino con quel nome, ignorando i contenitori intermedi privi di nome. Un prefisso privo di nome come `cq-sm:` usa il contenitore più vicino, anche se si chiama `sidebar`.

```html
<aside class="query-container/sidebar">
  <div class="query-container">
    <div class="flex flex-col cq-sm/sidebar:flex-row gap-2">…</div>
  </div>
</aside>
```

### Larghezza del contenitore o del viewport

I prefissi da `sm:` a `xxl:` rispondono alla larghezza del viewport. `cq-*` risponde invece alla larghezza del contenitore. Usa i breakpoint del viewport per il layout generale della pagina e le query sul contenitore per i blocchi usati in colonne di larghezze diverse.

## Limiti

- La larghezza del contenitore deve essere indipendente dal contenuto perché `query-container` imposta `container-type: inline-size`. Senza una larghezza esplicita, un elemento in linea di tipo blocco, flottante o con posizionamento assoluto collassa. Assegna una larghezza al contenitore o applica la classe a un blocco che si estende fino alla larghezza del padre.
- Un elemento non può interrogare la propria larghezza. Sul contenitore stesso una classe con prefisso `cq-*` risponde a un contenitore esterno.
- Questo rilascio supporta un nome del contenitore, `sidebar`.
- Queste classi non hanno un breakpoint o varianti di stato.

## Vedi anche

- [Layout con query sul contenitore](/it/utilities/layout/query-layout/)
- [Contenitore](/it/utilities/layout/container/)
- [Condizioni](/it/guide/utilities/conditions/)
