---
title: "Area di lavoro"
description: "Crea una schermata applicativa con barra laterale, elenco, area principale e pannello che si adattano alla larghezza del contenitore."
---

# Area di lavoro

Un’**area di lavoro** divide la schermata di un’applicazione in barra laterale, elenco, area principale e pannello. Per esempio, in una chat può mostrare l’elenco delle conversazioni, la conversazione aperta e l’anteprima della fonte. Il layout si adatta alla larghezza del proprio contenitore, quindi può essere incorporato in una pagina o in una barra laterale. Gli stili sono inclusi in `core.css` e lo script in `core.js`. Non servono altre risorse.

## Esempio

:::example {id="guide/workspace/overview" label="Elenco delle conversazioni, conversazione aperta e pannello"}
:::

## Markup

Inserisci le aree direttamente in `.sf-workspace` nell’ordine indicato. Sono tutte facoltative. L’ordine nel markup determina l’ordine di lettura e di tabulazione. L’area di lavoro occupa l’intera altezza del contenitore e le singole aree scorrono indipendentemente.

- `.sf-workspace-rail` contiene la barra laterale di navigazione.
- `.sf-workspace-list` contiene l’elenco.
- `.sf-workspace-main` contiene l’area principale e il relativo pulsante `.sf-workspace-back`.
- `.sf-workspace-panel` contiene il pannello.

## Come si adatta il layout

| Larghezza del contenitore | Aree visibili |
|:---|:---|
| Largo (da 64 rem per impostazione predefinita) | Barra di navigazione, elenco, area principale e pannello aperto affiancati |
| Intermedio (da 40 rem fino al breakpoint largo escluso) | Barra di navigazione, elenco e area principale affiancati. Il pannello aperto si sovrappone ai contenuti. |
| Stretto (al di sotto del breakpoint intermedio) | È visibile l’elenco con la barra di navigazione oppure l’area principale. Il pannello aperto si sovrappone ai contenuti. |

Le classi definiscono i breakpoint perché la container query non può leggere le variabili. Per il breakpoint intermedio scegli `sf-workspace--split-g6`, `-h0`, `-h2` o `-h4` (rispettivamente 32, 40, 48 o 56 rem, con `h0` come valore predefinito). Per quello largo scegli `sf-workspace--wide-h4`, `-h6`, `-h8`, `-i0` o `-i2` (56, 64, 72, 80 o 96 rem, con `h6` come valore predefinito). Mantieni il breakpoint intermedio al di sotto di quello largo.

Usa queste variabili pubbliche per impostare le dimensioni e l’aspetto delle aree.

| Variabile | Predefinito | Scopo |
|:---|:---|:---|
| `--sf-workspace-rail` | `auto` | Larghezza della barra laterale di navigazione. Per impostazione predefinita si adatta al contenuto. |
| `--sf-workspace-list` | `var(--sf-g0)`, 20rem | Larghezza dell’elenco quando è affiancato all’area principale |
| `--sf-workspace-panel` | `var(--sf-g1)`, 22rem | Larghezza del pannello sia come colonna che come sovrapposizione |
| `--sf-workspace-gap` | `var(--sf-0)` | Spazio tra le aree |
| `--sf-workspace-divider-color` | `var(--sf-outline-variant)` | Colore del divisore tra le aree |
| `--sf-workspace-drawer-background-color` | `var(--sf-surface-popup)` | Sfondo del pannello di sovrapposizione |

La regione principale riempie lo spazio rimanente. In un documento da destra a sinistra, la rotaia è sulla destra e il pannello scivola da sinistra.

## Stato

Imposta questi attributi su `.sf-workspace`:

- `data-sf-workspace-view="list"` o `"main"` seleziona la regione mostrata in un contenitore stretto. Il predefinito è l'elenco. A larghezze medie e più ampie, l'attributo non ha alcun effetto.
- `data-sf-workspace-panel="open"` apre il pannello. Senza di esso, il pannello è nascosto ad ogni larghezza. Un pannello aperto rimane aperto quando la larghezza cambia.
- `data-sf-workspace-list="hidden"` nasconde l'elenco ad ogni larghezza, ad esempio quando una barra laterale mostra una sola conversazione. Questo nasconde anche il pulsante Indietro.

## Layout stretti e pulsante Indietro

Il pulsante `.sf-workspace-back` appare solo quando un contenitore stretto mostra l’area principale ed è presente un elenco a cui tornare. Attivandolo si torna automaticamente all’elenco. Per gestire l’azione direttamente, chiama `preventDefault()`.

Contrassegna con `aria-current` l’elemento aperto nell’elenco affinché possa ricevere nuovamente il focus quando l’utente torna all’elenco. Nel passaggio all’area principale, il focus si sposta sul pulsante Indietro. Lo spostamento avviene solo se l’area che aveva il focus viene nascosta.

## Pannello sovrapposto

Sotto il breakpoint largo, il pannello aperto scorre sopra l’area principale e uno sfondo semitrasparente copre il resto dell’area di lavoro. In questa modalità si comporta come un [pannello laterale](/it/smart/overlays/drawer/).

- Il focus si sposta all’interno del pannello.
- Le altre aree diventano `inert` e la navigazione con Tab resta all’interno del pannello.
- Un clic sullo sfondo semitrasparente chiude il pannello. Anche Esc lo chiude se è il livello in primo piano.
- Chiudere il pannello ripristina il focus all'elemento che l'ha aperto.

Con `prefers-reduced-motion: reduce`, il pannello appare senza animazione.

## Controllare l’area di lavoro da script

```js
const workspace = SF.workspace(element);
workspace.show('main');   // oppure 'list'
workspace.panel(true);    // apre il pannello; panel(false) lo chiude, panel() ne inverte lo stato
workspace.view;           // 'list' o 'main'
workspace.panelOpen;      // true o false
workspace.layout;         // 'narrow', 'split' o 'wide'
```

Core osserva questi attributi su ogni `.sf-workspace`. Modificare un attributo equivale a chiamare l’API. Un’area di lavoro inserita successivamente con il pannello già aperto viene rilevata alla prima modifica di un attributo, al primo clic o alla chiamata di `SF.workspace(element)`. Durante l’inserimento di un’area simile, chiama esplicitamente il metodo. Core non osserva le aree di lavoro all’interno di uno shadow DOM.

Gli eventi seguenti risalgono dall’elemento nel DOM indipendentemente da come è cambiato lo stato.

- `sf-workspace-view` porta `detail: {view}` quando la vista visualizzata cambia.
- `sf-workspace-panel` fornisce `detail: {open}` quando il pannello si apre o si chiude. Il solo passaggio dalla colonna alla sovrapposizione non genera l’evento.

Nell’esempio i pulsanti chiamano `show()` e `panel()`. La riga sotto l’area di lavoro legge `view`, `panelOpen` e `layout`, mentre il registro mostra gli eventi. Riduci la larghezza dell’esempio con il controllo delle dimensioni. Quando lo spazio è ridotto, è visibile una sola vista e il pannello si apre in sovrapposizione.

:::example {id="guide/workspace/script" label="Controlla uno spazio di lavoro con JavaScript" preview=sandbox log="sf-workspace-view sf-workspace-panel" log_open=true}
:::
