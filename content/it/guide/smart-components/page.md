---
title: "Uso nella pagina"
description: "Usare un componente smart da HTML e JavaScript tramite attributi, proprietà, eventi di modifica, richieste annullabili e pulsanti con data-sf-action."
---

# Uso nella pagina

Puoi usare un componente smart direttamente nel markup della pagina o da JavaScript, anche al di fuori di una composizione. Fornisci le impostazioni come attributi o proprietà, leggi i valori dall’elemento, ascolta i suoi eventi e richiama le sue azioni.

## Aggiungere un componente alla pagina

La distribuzione `ui` include i componenti smart in `distr/smart/`. Il loader li individua tramite `window.sfPath`, che il template del progetto imposta prima di caricare `core.js`. Vedi [Ordine di caricamento](/it/guide/connection/project-setup/#ordine-di-caricamento) e [Impostazioni globali](/it/guide/connection/project-setup/#impostazioni-globali):

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>window.sfPath = '/assets/simai-framework/ui/distr/';</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

Una volta caricato Core, aggiungi il tag del componente alla pagina:

:::internal_preview {size="tall" title="Esempio interattivo"}
[Apri la demo](/it/demos/guide/smart-button/)
:::

:::code {src="../../../../examples/guide/smart-button/index.it.html" lang="html" title="index.html"}
:::

Quando il loader trova `<sf-button>`, carica il pulsante smart e le sue dipendenze. Individua anche gli elementi aggiunti in seguito, per esempio nel markup ricevuto dal server.

- Il primo componente smart carica il [runtime condiviso](/it/guide/smart-components/runtime/) una sola volta per pagina.
- Usa la stessa versione del core e dei componenti smart, con tutti i file di quel rilascio. Vedi [Rilascio e relativa scheda](/it/guide/connection/delivery/#release-e-relativa-scheda).
- Per usare un componente di un pacchetto, dichiara il pacchetto in `SF_BOOT_CONFIG.packages` prima di caricare il core, poi aggiungi il tag. Se il pacchetto manca dalla configurazione, il loader salta il componente e registra nella console il tag e il motivo. Questo vale per `<sf-view-table>`, `<sf-view>`, `<sf-view-properties>`, `<sf-admin-menu>` e gli altri componenti del pacchetto `pro`. Vedi [Pacchetto pro precompilato](/it/guide/introduction/structure/#pacchetto-pro-precompilato) e [Pacchetti di partner e progetti](/it/guide/smart-components/packages/).

## Attendere la definizione dell’elemento

Se il tuo script deve usare un elemento non appena appare nella pagina, attendi che il tag sia definito:

```js
await SF.whenDefined('button'); // equivale a customElements.whenDefined('sf-button')
const button = document.querySelector('sf-button');
```

- Attendi anche se lo script del componente è già caricato. La definizione del tag richiede che il runtime condiviso sia disponibile.
- Le impostazioni e i valori sono pronti per l'uso non appena il tag è definito.
- `SF.whenDefined()` non carica il componente. Se il tag è assente dalla pagina, la promessa rimane in sospeso. Per creare un nuovo elemento, utilizzare `await SF.createAsync('button')`. Vedere [Eventi di caricamento](/it/guide/connection/loader/#eventi-del-loader).
- L'elemento invia l'evento di base `sf-after-render` dopo ogni rendering. Vedere [Interfaccia di base](/it/guide/smart-components/model/#interfaccia-di-base).

## Esempio

```html
<sf-switch id="notify" label="Notifiche" name="notify"></sf-switch>

<sf-modal id="confirm" heading="Eliminare il record?">…</sf-modal>
<button type="button" data-sf-action="confirm.open">Elimina</button>

<script>
  document.querySelector('#notify')
    .addEventListener('change', (event) => console.log(event.currentTarget.checked));
</script>
```

| Membro dell'interfaccia | Come usarlo nella pagina |
|:---|:---|
| Impostazione | Imposta un attributo del tag come `label` o `size`. Passa elenchi e oggetti come proprietà, per esempio `element.items = [...]`. |
| Valore | Leggere una proprietà sull'elemento, ad esempio `element.checked` o `element.selected`. |
| Evento | Chiama `addEventListener` sull'elemento. |
| Azione | Chiama un metodo come `element.open()` o usa un pulsante con `data-sf-action="<id>.<action>"`. |

## Nomi degli eventi

I nomi e i payload degli eventi seguono il [vocabolario comune](/it/guide/smart-components/names/). Il manifesto dichiara l’evento con un **verbo** come `close`, `saved` o `change`. La build ne ricava il nome DOM:

| Tipo | Modello | Esempio |
|:---|:---|:---|
| Richiesta | `<tag>-<verb>` | `sf-view-properties-close` |
| Evento completato | `<tag>-<verb>ed` | `sf-view-properties-saved` |
| Evento tratto condiviso | `sf-<trait>-<verb>` con `tag` in `detail` | `sf-field-reset` |
| Evento nativo del browser | Nome nativo quando `"carries": "native"` | `change`, `input` |
| Evento componente pacchetto partner | `<tag>-<verb>` con il prefisso del pacchetto | `acme-map-pick` |

Le regole di una composizione ricevono l’evento nella forma `<ruolo>.<verbo>`. In `events` inserisci solo il verbo: un nome `sf-…` è un errore, perché quel nome viene generato dalla build. Contrassegna i verbi specifici del componente con `"own-verb": true` e registra l’etichetta nel file di lingua, sotto `events.<name>.label`.

- `detail` è sempre un oggetto, come in `select {ids}` e `delete {ids, revisions}`.
- Includere solo identificatori e dati in `detail`. Lasciare gli elementi DOM fuori dal payload.
- I nomi degli eventi non usano né i due punti né il suffisso `-intent`. I nomi più vecchi come `sf-accordion:toggle`, `sf-menu:navigate`, `sf-field:reset` e `sf-code-input:complete` rimangono disponibili come alias con una data di scadenza mentre i componenti adottano il modello di denominazione.
- Ogni azione produce un evento emesso dal componente che la gestisce. Il passaggio `emit` crea un evento distinto della composizione. L’evento di una parte conserva il proprio nome.

## L’evento `change`

`change` segnala un **azione dell'utente**: l'utente ha cambiato un valore direttamente o premuto un pulsante che ha richiamato un'azione come il reset.

- Impostare un valore esternamente attraverso un'impostazione, un'azione o un reset di un modulo non invia una notifica di modifica. I campi HTML nativi si comportano allo stesso modo.
- Una regola di composizione che deve osservare anche le modifiche esterne ascolta `data.<key>` sulla chiave associata al valore.
- Un campo modulo può utilizzare gli eventi nativi `input` e `change` (`"carries": "native"`). Devono raggiungere l'elemento host. Leggere il valore dall'host nell'ascoltatore perché `event.target` potrebbe essere l'input interno.

```js
const quantity = document.querySelector('#amount');
quantity.addEventListener('change', () => {
  // Leggi il valore dall’host; event.target può essere un input interno.
  console.log(quantity.value);
});
```

## Richieste annullabili

Dichiara `"cancelable": true` quando un componente emette un evento **prima** di eseguire un’azione e attende una decisione.

| Chi può declinare | Come |
|:---|:---|
| Pagina | Chiama `event.preventDefault()`. |
| Regola di composizione | Usa il passaggio `refuse`. Vedi [Regole](/it/guide/smart-components/rules/). |

Se la richiesta viene rifiutata, l'azione restituisce `refused`. Gli esempi includono il ripristino di un campo al suo valore ereditato e la chiusura di una finestra.

```js
const editor = document.querySelector('#editor');
editor.addEventListener('sf-modal-close', (event) => {
  if (event.detail.unsaved && event.detail.reason !== 'api') {
    event.preventDefault(); // mantieni aperta la finestra di dialogo
  }
});
```

## Pulsanti con `data-sf-action`

Impostare `data-sf-action="<element ID>.<action>"` sul pulsante di una pagina per richiamare un'azione senza scrivere JavaScript. Le azioni disponibili vengono generate dall'elenco `actions` del componente.

```html
<sf-drawer id="filters" label="Filtri">…</sf-drawer>
<button type="button" data-sf-action="filters.open">Filtri</button>
<button type="button" data-sf-action="orders.refresh">Aggiorna elenco</button>
```

Anche il contenuto di uno slot semplice usa questo attributo per richiedere un’azione alla composizione. Vedi [Slot](/it/guide/smart-components/slots/).

## Misurare un componente

Molti tag dei componenti smart usano `display: contents`: i figli hanno dimensioni, ma l’host occupa zero pixel. Per esempio, `<sf-button>` può avere un `offsetHeight` pari a `0` anche se il pulsante è visibile e funziona. Nei test automatici e negli strumenti per l’IA misura il contenuto visualizzato, per esempio `element.querySelector('button')`, oppure il primo elemento figlio.

Gli stili impostati sul tag raggiungono ancora il markup reso. Oltre a `display: contents`, il tag conserva stili ereditabili per colore, carattere (eccetto la dimensione del carattere), allineamento e avvolgimento del testo e `direction`, nonché tutte le proprietà personalizzate `--sf-…`. Il markup del componente eredita stili forniti tramite un attributo `style`, `element.style.color` o `element.style.setProperty('--sf-…', …)`. La dimensione del carattere è esclusa dall'host per evitare di applicare una dimensione relativa due volte.

## Confini dell’interfaccia della pagina

- Leggi lo stato attraverso i valori. L'interfaccia non ha metodi getter.
- Ascolta gli eventi propri della composizione. Le parti appartengono all’implementazione interna.
- Lo stato è visibile nel markup, senza classi di stato aggiunte da uno script. Vedi [Markup e template](/it/guide/smart-components/markup/).

## Vedi anche

- [Il modello dei componenti](/it/guide/smart-components/model/): le quattro parti dell’interfaccia.
- [Caricamento e runtime condiviso](/it/guide/smart-components/runtime/) spiega l'ordine di carico.
- [Finestre e pannelli](/it/guide/smart-components/layers/): motivi di chiusura ed evento `<tag>-close`.
- [Nomi e vocabolario comune](/it/guide/smart-components/names/): verbi degli eventi e relativi payload.
