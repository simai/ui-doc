---
title: "I livelli del framework"
description: "Dai design token ai layout di pagina: cosa offre ogni livello di SIMAI Framework e come scegliere quello adatto."
---

# I livelli del framework

SIMAI Framework è organizzato in livelli che vanno dai design token e dalle classi di utilità fino ai componenti smart e ai layout. Questa pagina illustra cosa offre ciascun livello e quando usarlo.

## I livelli del framework

Ogni livello si appoggia a quelli precedenti, che restano disponibili anche per l’uso diretto.

| Livello | Cosa offre | Esempio | Quando usarlo |
|:---|:---|:---|:---|
| Design token (Core) | Valori condivisi per colori, dimensioni, spaziature, tipografia e temi | `--sf-primary`, `--sf-space-1` | Sempre: sono la base di tutti gli altri livelli |
| Classi di utilità | Una proprietà CSS per classe | `p-4`, `gap-2`, `bg-surface-container` | Per disporre gli elementi o ritoccare uno stile |
| Componenti | Struttura HTML e stili riutilizzabili per un elemento dell’interfaccia | `.sf-button` | Per dare un aspetto uniforme a un elemento che non richiede una logica propria |
| Componenti smart | Un elemento HTML personalizzato con comportamento, stato ed eventi | `<sf-button>`, `<sf-tabs>` | Quando occorre gestire input, stato, eventi o dati |
| Componenti smart composti | Più componenti smart che condividono una logica | `<sf-input-date>`, una tabella dati con ricerca e filtri | Quando si ripete un’intera sequenza di interazioni |
| Layout | Un’intera pagina descritta da dati che si possono convalidare | Un documento JSON che descrive la pagina | Quando occorre gestire la struttura della pagina |

### Design token e Core

**Core** è la base obbligatoria. Include gli stili di base, i design token, i temi, l’ordine dei livelli della cascata CSS e il Loader.

Un **design token** è una proprietà CSS personalizzata con prefisso `--sf-` che rappresenta una singola scelta di design. I token si dividono in due categorie:

- Le **primitive** contengono i valori di base, come le gradazioni della tavolozza (`--sf-primary-40`, `--sf-neutral-90`) e i valori della scala dimensionale.
- I **ruoli** danno un nome alla funzione di un valore nell’interfaccia: il colore principale (`--sf-primary`), il testo su una superficie (`--sf-on-surface`), il contorno di un controllo (`--sf-outline`) o il primo valore della scala delle spaziature (`--sf-space-1`).

Un ruolo fa riferimento a una primitiva. Per esempio, Core definisce così il colore principale:

```css
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));
```

Il tema chiaro e quello scuro assegnano quindi due valori allo stesso ruolo. Nel markup si usano i ruoli, lasciando a Core la scelta delle primitive. Core segue per impostazione predefinita il tema di sistema. Per scegliere un tema esplicito, applica la classe `theme-light` o `theme-dark` all’elemento `<html>`.

Gli stili del framework seguono un ordine di cascata fisso: `sf.reset`, `sf.tokens`, `sf.base`, `sf.paint`, `sf.utilities`, `sf.components`, `sf.overrides`, `sf.states`. Fra regole appartenenti a livelli diversi, l’ordine dei livelli determina la precedenza prima della specificità dei selettori. Consulta [Token, colori e temi](/it/guide/colour/), in particolare [Design token](/it/guide/colour/design-tokens/), [Livelli della cascata](/it/guide/colour/cascade-layers/) e [Temi](/it/guide/colour/themes/#temi). Per personalizzare l’aspetto, vedi [Modificare il design](/it/guide/colour/themes/#personalizzare-il-design). Per le dimensioni, vedi [La scala dimensionale](/it/guide/size-and-type/size-ladder/).

### Classi di utilità

Una **classe di utilità** è una breve classe CSS che imposta una proprietà, per esempio una spaziatura, un colore, un raggio di curvatura, un allineamento o la dimensione dei caratteri. Prende il valore da un token: `gap-2` equivale a `gap: var(--sf-space-2)`, quindi non impone una distanza fissa di 16 pixel.

```html
<div class="flex flex-col gap-2 p-4 bg-surface-page">
  <h1 class="text-2">Titolo</h1>
  <p class="color-on-surface-variant">Testo della pagina.</p>
</div>
```

#### Esempio

In questo pannello le sole classi di utilità determinano le spaziature e la disposizione degli elementi.

:::example {id="guide/utility-panel" label="Spaziature e allineamento"}
:::

Il prefisso `sf-` distingue le classi dei componenti da quelle di utilità. Una classe di utilità può applicarsi solo in determinate condizioni: per esempio, `md:gap-2` entra in vigore a partire da una certa larghezza della finestra. Vedi [Nomi delle classi di utilità](/it/guide/utilities/naming/), [Condizioni](/it/guide/utilities/conditions/) e [Disposizione degli elementi](/it/guide/utilities/layout/).

### Componenti

Un **componente** fornisce una struttura HTML stabile, stili e varianti per un elemento ricorrente: un pulsante, un campo, una scheda o un gruppo di schede a linguetta. I nomi delle classi iniziano con `sf-`; quelli delle varianti contengono un doppio trattino:

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
  <span class="sf-button-text-container">Salva</span>
</button>
```

Il progetto scrive il markup. Il framework fornisce lo stile e, quando serve, un comportamento semplice come l’apertura o la chiusura. I componenti usano gli stessi token delle classi di utilità, perciò seguono il tema attivo e la scala dimensionale comune. Nella pagina di riferimento di ciascun componente trovi i nomi esatti delle classi, le varianti e gli stati.

#### Esempio

:::example {id="components/buttons/basic" label="Pulsante con classi CSS"}
:::

Vedi [Anatomia: radice, parti, modificatori e stati](/it/guide/components/what-is/#anatomia-radice-parti-modificatori-e-stati) e [Impostazioni comuni dei componenti](/it/guide/components/settings/#impostazioni-comuni-ai-componenti).

### Componenti smart

Un **componente smart** è un elemento HTML personalizzato che si carica automaticamente, legge le proprie impostazioni, conserva lo stato, aggiorna la visualizzazione e comunica le azioni dell’utente all’applicazione tramite eventi.

```html
<sf-button text="Salva" scheme="primary" size="1"></sf-button>
```

Un filtro di catalogo, per esempio, mostra le opzioni selezionate ed emette un evento quando la selezione cambia. L’applicazione riceve l’evento, richiede i prodotti corrispondenti e passa i nuovi dati all’interfaccia.

:::internal_preview {size="tall" title="Pulsante smart"}
[Apri la demo](/it/demos/guide/smart-button/)
:::

:::code {src="../../../../examples/guide/smart-button/index.it.html" lang="html" title="index.html"}
:::

Un componente basato su classi definisce l’aspetto di un elemento. Il componente smart aggiunge il comportamento e genera lo stesso markup con le stesse classi. Ecco perché le due versioni del pulsante hanno lo stesso aspetto.

Le impostazioni hanno nomi coerenti a ogni livello: `appearance` definisce l’aspetto, `status` indica cosa comunica l’elemento, `kind` ne identifica il tipo, `size` seleziona una dimensione dalla scala e `scheme` seleziona un colore semantico. Per ogni componente smart un **manifesto** descrive impostazioni, eventi, stati e livello di maturità in un formato leggibile dalle applicazioni. Vedi [Componenti smart](/it/guide/smart-components/), [Modello di un componente](/it/guide/smart-components/model/) e [Cartella e manifesto del componente](/it/guide/smart-components/folder/).

### Componenti smart composti

Un **componente smart composto** coordina più componenti smart per un’unica attività. Una tabella dati che comprende ricerca, filtri, ordinamento e paginazione offre queste funzioni come un solo componente: il progetto può usarle insieme senza collegarle a mano. Anche un selettore di data (`<sf-input-date>`) coordina un campo, dei pulsanti e un calendario.

Un selettore di prodotti può riunire varianti, prezzo, disponibilità e pulsante di acquisto. Quando cambia la variante selezionata, il componente aggiorna le altre parti mantenendo coerenti l’aspetto e l’interazione.

:::internal_preview {size="tall" title="Componente smart composto"}
[Apri la demo](/it/demos/guide/smart-composition/)
:::

:::code {src="../../../../examples/guide/smart-composition/index.it.html" lang="html" title="index.html"}
:::

:::code {src="../../../../examples/guide/smart-composition/index.it.js" lang="javascript" title="index.js"}
:::

Il componente mantiene sincronizzate le sue parti. Il progetto gestisce dati, permessi e decisioni: per esempio, il componente segnala che l’utente vuole eliminare alcuni record, poi l’applicazione decide se eliminarli e restituisce il risultato. Vedi [Assemblaggio dei componenti](/it/guide/smart-components/assemblies/) e [Dati dal server](/it/guide/smart-components/data/).

Il framework include componenti composti di uso generale. Se un componente serve a un solo prodotto, come una vista dei record nel suo pannello di amministrazione, è il prodotto stesso a mantenerlo e distribuirlo in un [pacchetto di componenti del prodotto](/it/guide/introduction/structure/#pacchetti-di-componenti-dei-prodotti). Il componente accede ai dati dell’applicazione tramite una [porta pubblica del framework](/it/guide/smart-components/data/#porta).

### Layout e blocchi

Un **layout** descrive una pagina in un documento JSON verificabile rispetto allo schema `simai.composition.document`. Il documento elenca sezioni, colonne e componenti nell’ordine in cui devono apparire. Core trasforma questo albero in HTML attraverso l’API del browser `SF.Composition`. Il layout conserva riferimenti ai dati; dati veri e propri, permessi e operazioni restano di competenza del progetto.

Per una pagina ordinaria è sufficiente scrivere il markup HTML. Un layout serve quando vuoi salvare la struttura, scambiarla tra sistemi, modificarla con un editor o comporre la pagina in base alle impostazioni del sito. Vedi [Layout e composizione](/it/guide/layouts/).

In un layout di catalogo, per esempio, il nodo radice rappresenta la pagina, una sezione contiene il titolo e le colonne separano i filtri dalle schede prodotto. Un riferimento ai dati indica al progetto quali prodotti recuperare. I record dei prodotti, i permessi e le operazioni restano fuori dal documento.

:::internal_preview {size="tall" title="Catalogo generato da un layout JSON"}
[Apri la demo](/it/demos/guide/layout-inspector/)
:::

:::code {src="../../../../examples/guide/layout-inspector/assets/catalog.it.json" lang="json" title="Layout del catalogo in JSON"}
:::

Un **blocco** è un esempio di disposizione degli elementi per uno scopo specifico: una sezione di apertura, un elenco di vantaggi o una lista di prodotti. Il progetto può salvarlo e riutilizzarlo come modello Recipe. Vedi [Modelli, inserti e varianti](/it/guide/layouts/building/recipe-templates-and-variants/). Un blocco usa le stesse sezioni, colonne e componenti, anche smart, di qualunque layout. Non richiede un tipo, un livello o uno schema a sé nel framework.

Il blocco prodotto qui sotto usa HTML per combinare titolo, descrizione, prezzo e pulsante senza introdurre un nuovo tipo nel framework.

:::internal_preview {size="tall" title="Blocco prodotto"}
[Apri la demo](/it/demos/guide/product-block/)
:::

:::code {src="../../../../examples/guide/product-block/index.it.html" lang="html" title="index.html"}
:::

### Come interagiscono i livelli

Segui il percorso di un pulsante attraverso i livelli:

1. Il token `--sf-primary` contiene il colore principale e assume un valore diverso nel tema scuro.
2. Le classi di utilità e gli stili dei componenti leggono i colori e le spaziature dai token.
3. La classe `sf-button` usa questi stili per dare forma al pulsante.
4. L’elemento `<sf-button>` genera lo stesso markup con la classe `sf-button` e aggiunge gli stati di caricamento e disabilitazione e gli eventi.
5. Un componente composto colloca questi pulsanti in una barra delle azioni e li associa alla selezione delle righe di una tabella.
6. Il layout determina dove compare la tabella nella pagina.

**Una modifica a un livello inferiore si propaga ai livelli superiori.** Cambiando il valore di un ruolo si aggiornano le utilità, i componenti e i componenti smart che lo usano, senza modifiche al progetto.

## Come scegliere il livello

**Scegli il livello più semplice che soddisfa per intero l’esigenza senza duplicazioni.**

- Per impostare una singola proprietà, come spaziatura, colore o allineamento, usa una classe di utilità.
- Per dare un aspetto coerente a un elemento ricorrente, usa un componente.
- Per gestire input, stato, eventi o dati, usa un componente smart.
- Per riutilizzare un’intera interazione tra più elementi, usa un componente smart composto.
- Per salvare e comporre la struttura di una pagina a partire dai dati, usa un layout.

Un’etichetta statica può restare semplice markup. Per cambiare una singola spaziatura, anche dentro un componente, basta una classe di utilità.
