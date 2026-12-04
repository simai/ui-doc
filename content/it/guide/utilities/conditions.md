---
title: "Condizioni di applicazione"
description: "Le condizioni stabiliscono quando applicare un'utilità in base alla larghezza della finestra o del contenitore e allo stato dell'elemento."
---

# Condizioni di applicazione

Una condizione indica **quando** si applica l'utilità: a una determinata larghezza della finestra o del contenitore, oppure quando l'elemento si trova in un certo stato. Precede il nome della classe ed è separata da due punti. Senza condizioni, la classe si applica a qualsiasi larghezza e in qualsiasi stato, finché una regola con precedenza superiore non la sostituisce.

## Larghezza della finestra e breakpoint

Una condizione responsiva rende attiva un'utilità **a partire dalla** larghezza di finestra indicata. È l'approccio mobile first: descrivi l'aspetto su schermo stretto senza condizioni, poi aggiungi le modifiche per gli schermi più larghi.

| Condizione | Si applica | Livello della scala | Schermo tipico |
|:---|---:|:---|:---|
| Nessuna | Da 0 | — | Telefono, aspetto di base |
| `sm:` | Da 32rem | `--sf-g6` | Telefono grande o finestra stretta |
| `md:` | Da 44rem | `--sf-h1` | Tablet |
| `lg:` | Da 60rem | `--sf-h5` | Portatile o desktop |
| `xl:` | Da 72rem | `--sf-h8` | Desktop ampio |
| `xxl:` | Da 80rem | `--sf-i0` | Schermo molto ampio |

I breakpoint corrispondono ai livelli della [scala dimensionale](/it/guide/size-and-type/scales/). Sono espressi in `rem`, quindi seguono la dimensione del carattere scelta nel browser. Le variabili da `--sf-breakpoint-sm` a `--sf-breakpoint-xxl` espongono gli stessi livelli e permettono di allineare una larghezza a un breakpoint. Una media query non legge queste variabili: nel tuo CSS usa il valore della tabella.

```html
<div class="flex flex-col md:flex-row gap-2 lg:gap-4">
  <aside class="w-full md:w-1/3">…</aside>
  <main class="w-full md:w-2/3">…</main>
</div>
```

Sotto `md` i blocchi formano una colonna. Da `md` si dispongono in riga e da `lg` aumenta lo spazio tra loro.

Per usare i breakpoint tieni presenti queste regole:

- Ogni condizione vale solo per la propria classe: `md:` in un nome non influisce sulle classi adiacenti.
- Nel rispettivo intervallo, il breakpoint più largo prevale sul più stretto. I fogli di stile vengono caricati nell'ordine base → `sm` → `md` → `lg` → `xl` → `xxl`. L'ordine dei nomi nell'attributo `class` è irrilevante.
- Hanno varianti responsive le utilità per le quali servono, come visualizzazione, layout, dimensioni, spaziatura, allineamento e posizione. Il colore del testo e quello di sfondo non ne hanno. La pagina di riferimento di ogni utilità elenca le varianti disponibili (vedi [La voce Condizioni nel riferimento](#la-voce-condizioni-nel-riferimento)).

## Modalità mobile e desktop

Oltre ai cinque breakpoint, il Framework distingue la modalità **mobile**, sotto 60rem, e la modalità **desktop**, da 60rem in poi (la soglia coincide con `lg`). Le classi non hanno condizioni `mobile:` o `desktop:`. Il cambio di modalità modifica **i valori dei token**: sul desktop aumentano spaziature, dimensioni del testo e altezza dei controlli.

Perciò lo stesso markup `p-2 gap-1 text-3` risulta più compatto sul telefono e più arioso sul desktop anche senza condizioni. Usa i breakpoint per cambiare la **struttura**, ad esempio per passare da colonna a riga o mostrare un elemento nascosto. Per il dimensionamento consulta [Dimensioni adattive](/it/guide/size-and-type/adaptive-sizing/).

## Stati dell'elemento

Le condizioni di stato applicano l'utilità quando l'elemento entra nello stato corrispondente:

| Condizione | Quando si applica |
|:---|:---|
| `hover:` | Il puntatore si trova sull'elemento |
| `focus-visible:` | L'elemento ha il focus visibile, ad esempio da tastiera |
| `focus:` | L'elemento ha il focus, anche dopo un clic |
| `active:` | L'elemento è premuto |

```html
<button class="bg-primary color-on-primary hover:bg-primary active:bg-primary
               focus-visible:ring-2 focus-visible:ring-primary">
  Salva
</button>
```

Le classi `bg-primary hover:bg-primary` hanno effetti distinti. Per lo sfondo, la variante di stato usa il **token di stato** del ruolo: `hover:bg-primary` assegna `var(--sf-primary-hover)`, `active:bg-primary` assegna `var(--sf-primary-active)`. È il tema a scegliere il colore per il passaggio del puntatore e la pressione. Le varianti del testo e del bordo si comportano diversamente: `hover:color-primary` continua a usare `var(--sf-primary)`, mentre `hover:border-primary` usa `var(--sf-primary-outline)`.

Le varianti di stato esistono, tra l'altro, per colori del testo, dello sfondo e dei bordi, riempimento e contorno SVG, ombre, opacità, filtri, trasformazioni, peso del carattere, contorno e anello di focus. Alcune famiglie prevedono solo `hover:`, altre anche `focus:`, `focus-visible:` e `active:`. Spaziatura, dimensioni e layout non hanno stati: il passaggio del puntatore non deve ridimensionare un elemento e spostarne altri.

**Usa `focus-visible:` per l'indicatore di focus.** I componenti del Framework mostrano l'anello di focus per la navigazione da tastiera. `focus:` si attiva anche dopo un clic. Per contorno e anello usa `focus-visible:`, ad esempio `focus-visible:ring-2` o `focus-visible:outline-primary`. Consulta [Focus](/it/guide/size-and-type/focus/).

Rendi le informazioni importanti accessibili anche senza passare il puntatore: sui touchscreen questa interazione può mancare. Quando uno stato è importante, affianca al colore un testo, una forma o un'icona.

## Larghezza del contenitore

I breakpoint misurano la **finestra**. Lo stesso blocco può però essere inserito sia nell'area principale, ampia, sia in una barra laterale stretta. In questo caso usa le condizioni sulla **larghezza del contenitore**.

Dichiara il contenitore con la classe `query-container`. Sui discendenti usa `cq-sm:`, `cq-md:`, `cq-lg:` o `cq-xl:`: le soglie sono quelle di `sm`, `md`, `lg` e `xl`, misurate sul contenitore.

```html
<section class="query-container">
  <div class="flex flex-col cq-md:flex-row gap-2">…</div>
</section>
```

Quando i contenitori sono annidati puoi identificare quello di riferimento con un nome: la condizione `cq-md/sidebar:flex-row` misura il contenitore dichiarato con `query-container/sidebar`. Il contratto del Framework prevede un insieme chiuso di nomi, che comprende soltanto `sidebar`.

Le condizioni del contenitore esistono solo per le utilità di layout: visualizzazione, direzione e ritorno a capo in Flex, spaziatura, colonne della griglia, `justify-*` e `items-cross-*`. Nel markup usa `cq-sm:justify-between`. Il Loader la traduce nel nome del foglio di stile, `cq-sm:content-main-between`. Queste condizioni permettono al blocco di adattarsi allo spazio che occupa.

Le condizioni del contenitore servono anche quando l'utente può ridimensionare un pannello adiacente, ad esempio un menu con [maniglia di ridimensionamento](/it/smart/overlays/resizer/). La larghezza della finestra rimane invariata e `md:` non rileva la riduzione dello spazio per il contenuto. Dichiara la regione come contenitore (`<main class="query-container">`) e assegna ai discendenti le condizioni `cq-*`.

## La voce Condizioni nel riferimento

Sotto la tabella delle classi di ogni utilità, la voce «Condizioni» elenca le varianti disponibili per la famiglia:

```text
Condizioni: larghezza della finestra — sm:, md:, lg:, xl:, xxl:. Stati — nessuno. Esempio: sm:svg-1/4.
Condizioni: larghezza della finestra — nessuna. Stati — active:, hover:. Esempio: active:bg-surface-container.
```

- **Larghezza della finestra.** Sono i [breakpoint](#larghezza-della-finestra-e-breakpoint). Se l'elenco va da `sm:` a `xxl:`, puoi usare ciascun breakpoint con le classi della famiglia, ad esempio `md:p-2` o `xl:hidden`. «Nessuna» indica che la classe si applica a tutte le larghezze e che una variante come `md:bg-primary` non esiste.
- **Stati.** Tra gli [stati dell'elemento](#stati-dell-elemento) puoi usare solo quelli elencati. Se compare soltanto `hover:`, la famiglia non ha varianti `focus:` o `active:`.
- **Esempio.** Una classe effettiva della famiglia con una delle condizioni ammesse.

Nella pagina [Layout in base al contenitore](/it/utilities/layout/query-layout/) la stessa voce elenca le soglie da `cq-sm:` a `cq-xl:` e le varianti con il nome `/sidebar` (vedi [Larghezza del contenitore](#larghezza-del-contenitore)).

Le combinazioni assenti dalla voce «Condizioni» mancano anche nei fogli di stile. Il Loader non carica alcun modulo e la classe non produce effetti. Vedi [Regole esatte](/it/guide/utilities/loading/#regole-esatte).

## Una condizione per classe

Il Loader riconosce una sola condizione per classe. Combinazioni come `md:hover:bg-primary` e `cq-sm:hover:flex-row` non sono disponibili. Se vuoi applicare uno stato hover solo su grandi schermi, usa un componente o CSS del progetto (vedi [Ruoli di utilità e componenti](/it/guide/utilities/utilities-and-components/#ruoli-di-utilità-e-componenti)).

## Tema e direzione di scrittura

Il tema e la direzione di scrittura si applicano senza condizioni sulle classi.

**Tema.** Aggiungi `theme-light` o `theme-dark` alla radice della pagina o a un contenitore. I ruoli cromatici interni cambiano automaticamente, così `bg-surface-container` assume il colore adatto in entrambi i temi. Non occorrono classi come `dark:bg-…`. Vedi [Temi](/it/guide/colour/themes/#temi).

**Direzione di scrittura.** Le utilità per lati e allineamento usano nomi logici (`inline-start`, `inline-end`, `start`, `end`). Imposta `dir` sul documento o sul contenitore e le stesse classi seguono la nuova direzione. Per i browser meno recenti la build aggiunge regole fisiche di riserva in base a `dir`. Non esistono classi `rtl:…`.

Raramente un lato fisico dello schermo ha un significato indipendente dalla direzione, ad esempio nelle coordinate o in un gesto di trascinamento. In questi casi usa CSS del progetto.

**Vedi anche:** [Temi](/it/guide/colour/themes/#temi), [Dimensioni adattive](/it/guide/size-and-type/adaptive-sizing/), [Focus](/it/guide/size-and-type/focus/) e [Ruoli di utilità e componenti](/it/guide/utilities/utilities-and-components/#ruoli-di-utilità-e-componenti).
