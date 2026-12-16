---
title: "Livelli della cascata CSS"
description: "L’ordine dei livelli CSS determina quando gli stili del progetto prevalgono su quelli di SIMAI Framework."
---

# Livelli della cascata CSS

I livelli della cascata stabiliscono la precedenza tra gli stili del framework e quelli del progetto. Quando due regole appartengono a livelli diversi, puoi prevedere quale prevarrà senza confrontare la specificità dei selettori.

## Come funzionano i livelli

Il framework dichiara gli stili e i token in **livelli di cascata con nome** (`@layer`). Restano fuori dai livelli le dichiarazioni `@font-face` e le unità di base della scala dimensionale (vedi [Dove sono dichiarati i token](/it/guide/colour/design-tokens/#dove-sono-dichiarati-i-token)). La prima regola di `core.css` definisce una volta per tutte l’ordine dei livelli:

```css
@layer sf.reset, sf.tokens, sf.base, sf.paint, sf.utilities, sf.components, sf.overrides, sf.states;
```

Per le dichiarazioni normali, **un livello dichiarato dopo prevale su uno dichiarato prima, indipendentemente dalla specificità dei selettori**. La specificità decide fra regole dello stesso livello.

Senza livelli, un conflitto fra una classe di utilità e un componente dipenderebbe dai selettori e dall’ordine dei file. Qui la precedenza è definita esplicitamente per tutti i componenti.

## Contenuto dei livelli

| Livello | Contenuto |
|:---|:---|
| `sf.reset` | Riservato alla normalizzazione degli stili del browser, attualmente vuoto |
| `sf.tokens` | Variabili interne per l’area di visualizzazione |
| `sf.base` | Primitive e ruoli (colori, dimensioni, opacità, ombre), stili di base degli elementi (`body`, `input`, `mark`) e icone |
| `sf.paint` | Riempimento, bordi e colori dei componenti |
| `sf.utilities` | Tutte le classi di utilità |
| `sf.components` | Geometria e struttura dei componenti: dimensioni, spaziature, disposizione delle parti |
| `sf.overrides` | Stili con cui un componente personalizza un altro componente al suo interno |
| `sf.states` | Valori specifici degli stati, che prevalgono sulle personalizzazioni del livello precedente |

I token di colore sono dichiarati in `sf.base`. Il livello `sf.tokens` contiene le variabili interne dell’area di visualizzazione.

Lo stile di base di `body`, in `sf.base`, usa `--sf-surface-page` per lo sfondo e `--sf-on-surface` per il testo. La pagina riceve quindi già i suoi colori. Imposta uno sfondo e un colore di testo specifici quando applichi un tema diverso a una sezione (vedi [Applicare un tema a una sezione](/it/guide/colour/themes/#una-sezione-con-un-tema-diverso)).

## Tre conseguenze dell’ordine dei livelli

**Una classe di utilità può cambiare il colore di un componente, mentre la geometria segue le regole del componente.** Riempimenti, bordi e colori sono in `sf.paint`, prima di `sf.utilities`: `sf-card bg-success-container` cambia il colore di una scheda e `sf-button border-primary` cambia il bordo di un pulsante. La geometria è in `sf.components`, dopo `sf.utilities`: per questo `p-4` non cambia la spaziatura interna del pulsante. Per modificare colori o geometria in tutti i componenti, intervieni sui token comuni: ruoli di colore, primitive della tavolozza e raggi (vedi [Personalizzare il design](/it/guide/colour/themes/#personalizzare-il-design)).

Ci sono due eccezioni. La prima riguarda i modificatori definiti dal componente stesso con il nome di una classe di utilità. Per esempio, `.sf-button.radius-square`, `.sf-button.radius-rounded` e `.sf-button.radius-default` appartengono agli stili del pulsante in `sf.components` e cambiano effettivamente gli angoli. La documentazione del componente elenca i modificatori supportati (vedi [Pulsanti](/it/components/actions/buttons/)). Le altre classi di utilità non prevalgono sulla sua geometria.

La seconda eccezione riguarda `!important`: tra le dichiarazioni importanti l’ordine dei livelli si inverte. Nel framework lo usa solo un piccolo gruppo di utilità che deve poter cambiare il colore di un’ombra in uno stato specifico. Nelle utilità del progetto puoi farne a meno.

**Le dichiarazioni normali fuori dai livelli prevalgono su quelle in qualsiasi livello.** Una regola del progetto senza `@layer` può prevalere persino su `sf.states`. Per lo stesso motivo, se uno stile del framework restasse fuori dai livelli non si potrebbe sovrascrivere con una normale regola interna a un livello. Un controllo verifica quindi che il colore delle icone sia dichiarato in `sf.base`.

**L’ordine è fissato alla prima dichiarazione.** Una successiva dichiarazione `@layer sf.components { … }` aggiunge regole a quel livello senza cambiarne la posizione.

## Come sovrascrivere i valori

Dichiara i valori dei token condivisi in **un livello di cascata del progetto**, in un foglio CSS caricato dopo `core.css`. Il nuovo livello segue tutti i livelli del framework e prevale sulle dichiarazioni di `sf.base` a prescindere dalla specificità. Questo esempio cambia l’arrotondamento degli angoli di tutti i controlli e delle superfici:

```css
@layer project {
  :root {
    --sf-radius--ui: var(--sf-radius-1\/3);
    --sf-radius--surface: var(--sf-radius-1\/2);
  }
}
```

Segui queste regole:

- Personalizza i token condivisi (ruoli, primitive e valori delle scale). Lascia al componente le sue regole e variabili interne. Vedi [Personalizzare il design](/it/guide/colour/themes/#personalizzare-il-design).
- Carica il CSS che dichiara il livello del progetto dopo `core.css`. Se il suo nome compare per la prima volta prima dei livelli del framework, avrà una precedenza inferiore.
- Anche una dichiarazione del progetto fuori dai livelli prevale su un ruolo o una primitiva in `sf.base`. Per applicare un tema basta dichiarare il valore, senza aumentare la specificità. Vedi [Creare un tema di progetto](/it/guide/colour/themes/#tema-personalizzato-del-progetto).
- Riserva i livelli `sf.*` alle regole del framework.

I componenti dei pacchetti, come `pro`, usano `sf.components` e, quando necessario, `sf.overrides` e `sf.states`. Non creano livelli separati. Il livello del progetto prevale quindi sia sui componenti del framework sia su quelli dei pacchetti.

## Verificare quale regola prevale

Nel CSS distribuito si combinano `@supports`, `@layer` e `:where()`; una semplice lettura statica non basta a individuare la regola applicata a un elemento. Ispeziona gli stili calcolati negli strumenti per sviluppatori del browser. Per controllare la disposizione degli elementi, vedi [Disporre le parti di un componente nel markup](/it/guide/utilities/layout/#il-layout-delle-parti-di-un-componente).

## Vedi anche

- [Dove sono dichiarati i token](/it/guide/colour/design-tokens/#dove-sono-dichiarati-i-token) indica il livello di ogni famiglia di token.
- [Creare un tema di progetto](/it/guide/colour/themes/#tema-personalizzato-del-progetto) illustra come dichiarare ruoli e primitive nel CSS del progetto.
- [Personalizzare il design](/it/guide/colour/themes/#personalizzare-il-design) descrive quali valori cambiare per modificare l’aspetto dei componenti.
- [Colori](/it/guide/utilities/values/#colori) presenta le classi di utilità per il colore.
- [Verifiche](/it/guide/colour/themes/#verifiche) descrive il contratto `core-layer-order`.
