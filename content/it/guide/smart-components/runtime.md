---
title: "Caricamento e runtime condiviso"
description: "Come i componenti smart condividono i moduli del runtime, verificano la compatibilità dell’ABI e caricano codice e stili. Ordine di avvio degli elementi che dichiarano una porta."
---

# Caricamento e runtime condiviso

I componenti smart condividono una parte del codice. Questa pagina descrive quel codice, l’ordine in cui il loader definisce gli elementi e il supporto dei browser. Per l’aspetto di un componente prima che arrivi il codice, vedi [Primo disegno e caricamento differito](/it/guide/smart-components/first-paint/).

## Un runtime condiviso per pagina

Una pagina con elementi smart esegue **una sola copia** del codice comune. Il bundle di un componente smart (`distr/smart/<folder>/js/<folder>.min.js`) contiene il relativo elemento, mentre un pacchetto di prodotto contiene i propri elementi. Lit, la base degli elementi smart e il livello degli elementi provengono dal **runtime condiviso** `distr/core/js/smart-base.min.js`, distribuito insieme a `core.min.js`.

:::diagram {engine=mermaid title="I bundle dei componenti e i pacchetti dei prodotti richiedono moduli al runtime condiviso della pagina"}
flowchart TB
    core["core.min.js — core e loader"]
    runtime["smart-base.min.js — runtime condiviso: Lit, base e livello degli elementi"]
    button["bundle sf-button — elemento pulsante"]
    tree["bundle sf-tree — elemento albero"]
    pro["pacchetto pro di ui-pro — elementi del pacchetto"]
    core -->|carica| runtime
    button -->|richiede moduli| runtime
    tree -->|richiede moduli| runtime
    pro -->|richiede moduli| runtime
:::

La pagina carica una sola volta il livello degli elementi. Includerlo separatamente in ogni componente aggiungerebbe circa 26 KB di codice minimizzato per bundle, più della metà delle dimensioni di un bundle medio.

**Moduli di runtime.** Ogni versione elenca i suoi moduli in `core/contracts/shared-runtime.v1.json`:

| Moduli | Funzione |
|:---|:---|
| `lit` e le sue direttive, tra cui `ref`, `keyed`, `repeat` e `unsafe-html` | Template |
| `smart-base` | Implementazione di base degli elementi smart |
| `element-manifest`, `aliases`, `alias-table`, `deprecations`, `instance-path` | Elementi basati sul manifesto, alias dei nomi precedenti e percorsi delle istanze |
| `host-port`, `page-actions`, `layer-stack`, `open-surface-mark` | Porta dell’host, pulsanti `data-sf-action` e pila condivisa dei livelli |
| `page-language`, `position`, `control-spacing` | Lingua della pagina, posizionamento e spaziatura dei controlli |

Il bundle richiede un modulo alla pagina tramite `SF.runtimeModule(id, abi)` e attende che sia disponibile. Il core esegue direttamente alcuni moduli, tra cui alias, deprecazioni, lingua della pagina, pila dei livelli e posizionamento. Ai bundle fornisce **le proprie istanze**: core ed elementi smart condividono così lo stato. Un test, una prova di conformità o una pagina autonoma può caricare `smart-base.js` anche senza il core. In questo caso il runtime usa le proprie copie dei moduli. In entrambi i casi lo stato risiede in `SF`.

**Campi del manifesto inclusi nel bundle.** L’elemento importa `component.json` per costruire la propria implementazione. Nel formato 1.4 lo stesso manifesto contiene anche dati per la build, il registro e la documentazione. Nel bundle entrano solo le chiavi di primo livello lette a runtime: `id`, `tag`, `version`, `kind`, `settings`, `values`, `events`, `actions`, `form`, `presentation`, `host-states`, `port`, `layer`, `implements`, `traits`, `words` e `css-variables`. Dal secondo livello di annidamento la build elimina i campi descrittivi come `description`, `summary` ed `examples`. Se il codice inizia a leggere un’altra chiave del manifesto, aggiungila all’elenco. La verifica del contratto segnala le letture di chiavi assenti.

## ABI del runtime

L’ABI del runtime è il contratto con versione per i suoi moduli. La versione attuale è 1. Ogni bundle richiede i moduli con l’ABI usata per la propria build. Se le ABI differiscono, viene registrato un errore nella console e la definizione dell’elemento viene rifiutata. Un pacchetto costruito per un altro rilascio evita così di ricevere `undefined`.

| Modifica | Impatto ABI |
|:---|:---|
| Aggiungere un modulo o un'esportazione | Mantenere l'attuale ABI. |
| Rimuovere o rinominare un modulo o esportare o modificare il significato di un'esportazione | Incrementare l'ABI, aggiornare il contratto e ricostruire ogni pacchetto per la nuova versione. |

Un modulo del runtime esporta solo `const`, `function` e `class`. I bundle ricevono una copia immutabile del namespace del modulo: se il valore di un `export let` venisse riassegnato, il bundle conserverebbe il valore iniziale. La verifica del contratto rifiuta `export let`, `export var` ed `export *` in questi moduli.

I pacchetti dei prodotti usano il runtime della pagina. Vedi [I pacchetti usano il runtime condiviso](/it/guide/smart-components/packages/#i-pacchetti-usano-il-runtime-condiviso).

## Ordine di caricamento

- **Precaricare il runtime.** Il core avvia il recupero di `smart-base.min.js` quando incontra un elemento `sf-` ancora da definire. Esegue il runtime quando il loader mette in coda il primo elemento smart. La pagina può anticipare il recupero con `<link rel="modulepreload">`. Se include già lo script del runtime, il loader attende quella copia.
- **Dare la precedenza all’elemento che dichiara una porta.** Il loader richiede prima la regola di quell’elemento, le sue parti annidate e le relative dipendenze. La base definisce questi elementi in un gruppo separato, prima delle altre definizioni dello stesso fotogramma. Il core invia la prima richiesta alla porta ancora prima, quando il codice dei componenti deve ancora partire. Vedi [Dichiarare una porta sull’elemento](/it/guide/smart-components/data/#dichiarare-una-porta-sull-elemento).
- **Attendere gli stili prima del rendering.** Il loader attende il foglio di stile del componente, quelli delle dipendenze e quelli delle utilità usate nei template. Riconosce immediatamente i fogli già collegati in `<head>`. Le dipendenze a caricamento differito non ritardano il rendering. Nel frattempo la vista iniziale resta sullo schermo, evitando un lampo di testo senza stili. Le operazioni successive al rendering partono quando gli stili sono applicati (`data-sf-style-ready`).
- **Limitare il lavoro sul thread principale.** Dopo il caricamento della pagina, il loader mantiene le attività sotto i 50 ms. Cerca le regole delle utilità per classe, esamina il nuovo markup a intervalli di massimo 16 ms con `scheduler.yield` e definisce i componenti pronti in un gruppo per fotogramma, inserendone insieme i fogli di stile.

## Browser

SIMAI Framework si rivolge a **browser moderni**. Non specifica le versioni minime del browser.

- I componenti si basano sulle funzionalità della piattaforma web disponibili su Chromium, Gecko e WebKit.
- Una funzionalità disponibile in un solo motore può fornire un miglioramento mentre i componenti continuano a funzionare senza di essa. I registri degli elementi personalizzati per due versioni principali di un pacchetto sono un esempio.

## Vedi anche

- [Primo disegno e caricamento differito](/it/guide/smart-components/first-paint/): spazio riservato, istantanee e segnaposto prima del caricamento del codice.
- [Dati del server](/it/guide/smart-components/data/): porte dichiarate sugli elementi e riconvalida in background.
- [Pacchetti di partner e progetti](/it/guide/smart-components/packages/): utilizzo del runtime condiviso.
- [Verifiche](/it/guide/smart-components/quality/): verifica 38 nell’ambiente di prova dell’amministrazione.
