---
title: "Livelli di un layout"
description: "Scopri come si ripartiscono le responsabilità tra pagine, sezioni e componenti e quali tipi di nodo include SIMAI Framework."
---

# Livelli di un layout

Un layout organizza una pagina in livelli di responsabilità. Ogni nodo ha un tipo che definisce il suo ruolo e come rende.

## Tre livelli di responsabilità

Leggi il layout dall'alto verso il basso.

| Livello | Responsabilità | Vincolo |
|:---|:---|:---|
| **Pagina** | Definisce il confine del documento e il suo contenitore esterno | Non può essere annidata in un’altra pagina |
| **Sezione** | Gruppo una parte significativa della pagina, come introduzione, benefici, risultati, o informazioni di contatto | Non carica dati né esegue azioni |
| **Componente** | Rappresenta un singolo elemento all'interno di una sezione, come un pulsante, una scheda o un campo | Non controlla gli altri nodi allo stesso livello |

Scegliere un livello in base a ciò che la parte deve fare:

- Utilizzare una **sezione** per organizzare gli elementi adiacenti e dare loro un tema condiviso.
- Se una sezione su un singolo argomento appare su più pagine, salvalo come un **block**, un model Recipe riutilizzabile. Vedi [Blocco](/it/guide/layouts/building/block/).
- Per un elemento UI ripetibile, utilizzare un **componente** dal catalogo.
- Per un elemento con comportamento e stato, utilizzare un componente **smart**. Vedi [Componenti smart e componenti compositi in un layout](/it/guide/layouts/building/smart-component/#contratto-dichiarativo).

Avvolgere ogni paragrafo nella propria sezione aggiunge inutile nidificazione.

Per esempio, una sezione del catalogo può contenere un titolo e due colonne, una per i filtri e una per le schede prodotto. Il pulsante che azzera i filtri è un componente. La struttura è visibile in Document.

:::code {src="../../../../../examples/guide/layout-inspector/assets/catalog.it.json" lang="json" title="Pagina, sezione e colonne del catalogo"}
:::

## Tipo di nodo

Ogni nodo ha un **tipo**. Il suo contratto dichiara i dati e le impostazioni che accetta, gli slot disponibili, il comportamento del renderer e le risorse necessarie. Ogni [manifest del tipo](/it/guide/layouts/reference/type-manifest/) definisce un contratto. L’insieme dei manifest costituisce il **registro dei tipi**. Il framework rifiuta i nodi di tipo sconosciuto.

I nomi di tipo combinano uno spazio di nome e un nome, come in `layout.section`, `content.paragraph`, `smart.button`, e `project.product-card`.

## Tipi integrati

Il framework include abbastanza tipi integrati per costruire una pagina senza definire i tipi personalizzati.

| Tipo | Scopo | Uscita |
|:---|:---|:---|
| `layout.page` | Radice Document con uno slot `default` | `<main>` |
| `layout.section` | Sezione semantica con slot `default` | `<section>` |
| `layout.columns` | Colonne con uno slot `columns` e un'impostazione `columns` da 1 a 12 | Griglia di colonne |
| `layout.container` | Parte di una sezione con la sua larghezza e uno slot `default` | Contenitore `<div>` |
| `layout.grid` | Griglia di blocchi (questo è il nome nel catalogo): celle uguali con uno slot `default`, predefinito a tre colonne su tutti gli schermi e un gap di 5; un blocco che non disegna nulla non riceve una cella | Griglia `<div>` |
| `layout.spacer` | Spazio verticale con impostazione `size` da 1 a 8 | `<div>` vuoto |
| `layout.area` | Area modificabile dall'autore all'interno di un layout | `<div>` |
| `content.heading` | Titolo di livello da 1 a 6 con testo strutturato | `<h1>`–`<h6>` |
| `content.paragraph` | Paragrafo con testo strutturato | `<p>` |
| `layout.regions`, `layout.region` | [aree della pagina](/it/guide/layouts/building/slots/#aree-della-pagina) con nome | Segnali fissi come `header`, `main`, e `aside` |
| `layout.scope` | Padre condiviso per [collegamento dei componenti tramite route](/it/guide/layouts/building/composite-smart-component/) | `<sf-composition-scope>` |
| `element.button`, `element.button-icon`, `element.badge`, `element.icon` | Pulsante (un collegamento in stile pulsante con `href`), pulsante icona, distintivo e icona | `<sf-button>`, `<sf-button-icon>`, `<sf-badge>`, `<sf-icon>` |
| `form.form`, `form.input`, `form.textarea`, `form.checkbox`, `form.switch`, `form.select`, `form.button-submit` | Modulo che racchiude i propri blocchi (`method` vale `post` o `get`) e i campi. Se un campo è privo di etichetta, viene usato il suo nome (`name`, `phone`, `email`, `message`) oppure la parola «Campo» nella lingua del documento. | `<form>`, `<sf-input>`, `<sf-input-textarea>`, `<sf-checkbox>`, `<sf-switch>`, `<sf-dropdown>`, e un `<sf-button>` che presenta il modulo |

Nel catalogo dell’editor due blocchi non hanno mai lo stesso nome, quindi la
ricerca per nome inserisce proprio quel blocco: `layout.grid` è «Griglia di
blocchi», `form.select` è «Elenco a discesa», `form.textarea` è «Campo
multiriga».

La variante `accent` di `layout.section` imposta lo sfondo `accent` con `bg-primary color-on-primary`. Il testo nella sezione utilizza ruoli `on-primary`.

Vedi il registro di tipo nella distribuzione `ui` (`distr/core/contracts/composition-types.v1.json`) per la lista completa dei tipi e dei valori accettati.

Ogni nodo integrato viene generato con l’attributo `data-sf-composition-id` impostato sull’ID del nodo. L’editor usa l’attributo per individuare il nodo nell’elemento [area di modifica](/it/guide/layouts/editor/overview/#area-di-modifica-e-livello-sovrapposto). Un componente smart genera il proprio tag senza questo attributo. Per rendere selezionabile un tipo personalizzato nell’editor, il renderer deve aggiungere l’attributo.

I seguenti tipi incorporati accettano queste impostazioni:

| Tipo | Campi nodi | Opzioni `presentation` |
|:---|:---|:---|
| `layout.page` | Slot `default` | — |
| `layout.section` | Slot `default` | Preimposta `surface`, `contrast` e modificatori `contained`, `spacious` |
| `layout.columns` | `props.columns` è un numero intero da 1 a 12. Lo slot `columns` accetta da 1 a 12 nodi figli. | Modificatori `equal`, `responsive` |
| `content.heading` | `data.level` da 1 a 6, `data.content` per testo strutturato, e `props.align` e `props.hidden` per punto di interruzione | — |
| `content.paragraph` | `data.content` per testo strutturato e `props.align` e `props.hidden` per punto di interruzione | Modificatori `lead`, `muted` |

Le slot `default` e `columns` accettano nodi nelle categorie `layout`, `content`, e `smart`.

I renderizzatori incorporati producono la seguente uscita:

- `layout.columns` (1.1.0) usa le utilità di griglia SIMAI Framework. Genera `<div class="sf-composition-columns grid gap-4 grid-col-N" data-composition-columns="N">` e racchiude ogni figlio dello slot `columns` in `<div class="sf-composition-column">`. Ogni figlio occupa una colonna. Puoi impostare `columns` e `gap` per breakpoint. Per esempio, `"columns": {"xs": 1, "md": 2}` produce `grid-col-1 md:grid-col-2`. Un valore singolo come `"columns": 2` vale su tutti gli schermi, compresi i telefoni. Per raggruppare più nodi in una colonna, aggiungi un solo `layout.section` allo slot `columns` e inserisci i nodi nel relativo slot `default`. La sezione così ottenuta raggruppa elementi dello stesso livello. Il renderer non confronta il numero di figli con `columns`. Con `columns: 2`, un terzo figlio genera una terza colonna senza segnalazioni diagnostiche.
- Il manifest del tipo valida `presentation`. I preset e i modificatori di sezioni e colonne non compaiono nell’HTML. I modificatori dei paragrafi generano classi di utilità. `lead` produce `text-large color-on-surface-variant` e `muted` produce `color-on-surface-variant`.
- `content.heading` e `content.paragraph` generano rispettivamente gli elementi da `<h1>` a `<h6>` e l’elemento `<p>`. Senza impostazioni, questi elementi sono privi di classi e usano gli stili di testo predefiniti. L’impostazione `align` genera `text-start`, `text-center` o `text-end`, mentre `hidden` genera `hidden` o `block`. Entrambe supportano i breakpoint. Per esempio, `"align": {"xs": "center", "md": "start"}` produce `text-center md:text-start`. Per il rendering della formattazione e dei collegamenti, vedi [Testo strutturato](/it/guide/layouts/content-and-data/structured-text/).
- Con impostazioni predefinite, `layout.section` (1.2.0) spazia le pagine e un contenitore: `<section class="p-y-8">` con parti `frame` e `content`. Vedi [Sezione](/it/guide/layouts/building/section/).
- `layout.page` emette sempre `<main>`. Se la pagina host ha già un `<main>`, utilizzare `layout.section` o un altro tipo per la radice del documento.
- Per le colonne, `render()` include `composition/layout` nell’elenco `assets`. Il foglio di stile della pagina fornisce la risorsa. Nella distribuzione non esiste un file separato con quel nome.

### Colonne su schermi stretti

A partire da `layout.columns` 1.1.0, la griglia delle colonne usa le utilità del framework e non richiede CSS personalizzato. Un valore numerico di `columns` si applica a tutte le larghezze. Per disporre le colonne una sotto l’altra sui telefoni, imposta il loro numero per breakpoint.

```text
"props": {"columns": {"xs": 1, "md": 3}, "gap": 4}
```

La griglia utilizza lo stesso [punti di interruzione come utility](/it/guide/utilities/conditions/#larghezza-della-finestra-e-breakpoint) e prende `gap` dal [Scala di spaziatura](/it/guide/size-and-type/spacing-scale/). I modificatori `equal` e `responsive` non appaiono in HTML.
