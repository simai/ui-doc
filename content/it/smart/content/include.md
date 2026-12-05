---
title: "Frammento di pagina da URL"
description: "Carica un frammento HTML subito o quando si avvicina all’area visibile, con segnaposto e possibilità di riprovare."
---

# Frammento di pagina da URL

:badge[sf-include]{variant=outline scheme=on-surface size=1/2} :badge[1.2.4]{variant=outline scheme=on-surface size=1/2}

Usa `sf-include` per inserire una parte della pagina fornita separatamente dal server: un blocco di notizie, un elenco generato sul server o un piè di pagina da caricare quando il lettore si avvicina scorrendo.

## Esempio

:::example {id="smart-components/include/overview" label="Notizie"}
:::

Il primo blocco carica le notizie da un indirizzo. Il secondo include componenti che si avviano automaticamente dopo l’inserimento del frammento.

## Markup

È sufficiente indicare l’indirizzo:

```html
<sf-include src="/parts/news/"></sf-include>
```

L’indirizzo in `src` viene risolto rispetto alla pagina, come l’indirizzo di un link. Cambiandolo si carica un nuovo frammento al posto del precedente. Con un indirizzo vuoto rimane il segnaposto e non parte alcuna richiesta. Per un segnaposto personalizzato usa lo slot `placeholder`:

```html
<sf-include src="/parts/news/">
  <div slot="placeholder"><p>Caricamento delle notizie…</p></div>
</sf-include>
```

## Stati

### Caricamento

`lines` • predefinito: `3` • [attributi](#attributi)

Durante il caricamento il componente mostra uno [scheletro](/it/smart/feedback/skeleton/) con il numero di righe specificato da `lines`: da 1 a 20, con un valore predefinito di 3. L’ultima riga è più corta. Senza indirizzo lo scheletro rimane visibile. Un contenuto nello slot `placeholder` lo sostituisce.

Il segnaposto ricompare anche al ricaricamento. Se conosci l’altezza prevista del frammento, imposta `--sf-include-min-block-size` per riservare spazio ed evitare spostamenti della pagina.

:::example {id="smart-components/include/state-loading" label="Segnaposto a quattro righe"}
:::

### Errore

Un errore di rete, un rifiuto CORS o uno stato HTTP fuori dall’intervallo 200–299 fanno comparire un’icona, il messaggio «Impossibile caricare questa parte della pagina.» e il pulsante «Riprova», che chiama `refresh()`.

:::example {id="smart-components/include/state-error" label="Errore nella richiesta"}
:::

## Comportamento

### Quando caricare il frammento

Con `load` scegli il momento della richiesta:

- `now` (predefinito) invia subito la richiesta quando l’elemento entra nella pagina.
- `view` la invia una sola volta quando il blocco si avvicina a meno di 200 px dall’area visibile. Se il browser non supporta il rilevamento della visibilità, il caricamento è immediato.

```html
<sf-include src="/parts/news/"></sf-include>
<sf-include src="/parts/reviews/" load="view"></sf-include>
```

### Contenuto inserito

La risposta viene letta come testo e inserita come HTML. Per un documento completo viene usato il contenuto di `<body>`.

- **Gli script non vengono eseguiti.** Il componente rimuove `<script>`, gli attributi che gestiscono eventi come `onclick` e gli indirizzi `javascript:`. Conserva i dati JSON in `<script type="application/json" data-sf-settings>` per configurare i componenti del frammento. Definisci il comportamento nei componenti.
- **I componenti si avviano normalmente.** I componenti Smart, quelli basati su classi CSS e le utilità vengono caricati e visualizzati come nel resto della pagina.
- **Usa HTML proveniente da una fonte affidabile.** Questo meccanismo presuppone che il frammento sia markup del sito. Per HTML di origine non attendibile usa [`SF.sanitizeHtml`](/it/guide/functions/text/sanitize-html/).

### Richiesta HTTP

Il componente usa `fetch(src)` con `credentials: 'same-origin'` e l’intestazione `Accept: text/html`. Le richieste alla stessa origine includono i cookie della pagina. Per un’altra origine occorre che il server consenta l’accesso tramite CORS; i cookie non vengono inviati. È attiva una sola richiesta: un nuovo `src`, una chiamata a `refresh()` o la rimozione dell’elemento annullano la precedente. Il server decide se restituire il frammento o negare l’accesso con il relativo stato HTTP.

### Ripetere il caricamento

Il metodo `refresh()` restituisce una Promise con l’esito: `{outcome: 'applied'}` se il caricamento riesce, `{outcome: 'refused', reason}` con motivo `no-src`, `network` o `http` se fallisce, oppure `{outcome: 'cancelled'}` se subentra un’altra richiesta o l’elemento viene rimosso. Un pulsante può avviarlo senza JavaScript con `data-sf-action="<id>.refresh"`.

### Eventi

- `sf-include-loaded` emette `{src, status}` dopo l’inserimento. Il gestore può già cercare il nuovo contenuto all’interno dell’elemento.
- `sf-include-load-failed` emette `{src, status, reason}`. Con `network`, `status` è `null`; con `http` contiene il codice restituito dal server.

```js
document.querySelector('#news').addEventListener('sf-include-load-failed', (event) => {
  console.warn('Impossibile caricare le notizie', event.detail.status);
});
```

## Accessibilità

- La regione espone `aria-busy="true"` mentre carica il frammento.
- L’errore compare in una regione di stato con priorità moderata e viene annunciato dal lettore di schermo.
- Se il focus era sul pulsante «Riprova», durante il nuovo tentativo rimane nella regione del componente.
- Titoli e punti di riferimento del frammento devono proseguire la struttura della pagina: il markup diventa parte del documento.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `src` | stringa | vuoto | — | Indirizzo di una risorsa HTML, normalmente della stessa origine. Per una risorsa di un’altra origine il server deve consentire CORS. Cambiando l’indirizzo viene caricato il nuovo frammento; lasciandolo vuoto rimane il segnaposto. |
| `load` | stringa | `now` | `now`, `view` | Con `now` carica subito il frammento. Con `view` lo carica una volta quando arriva a meno di 200 px dall’area visibile, tramite `IntersectionObserver`. In assenza di supporto lo carica subito. |
| `lines` | intero | `3` | da 1 a 20 | Numero di righe dello scheletro durante il caricamento quando manca un segnaposto personalizzato. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Restituisce | Funzione |
|:---|:---|:---|
| `refresh()` | Promise | Ricarica immediatamente `src`, indipendentemente da `load`. L’esito è `applied` se il frammento arriva, `refused` con motivo `no-src`, `network` o `http` se manca l’indirizzo o il caricamento fallisce, oppure `cancelled` se parte una nuova richiesta o l’elemento viene rimosso. Il pulsante «Riprova» chiama questo metodo. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-include-loaded` | `{ src: string, status: number }` | Il frammento è arrivato ed è stato inserito nel componente. Il campo `src` contiene l’indirizzo così come specificato e `status` lo stato HTTP. |
| `sf-include-load-failed` | `{ src: string, status: number\|null, reason: "network" \| "http" }` | La richiesta è fallita. Il motivo `network` include errori di rete e rifiuti CORS, con `status` uguale a `null`. Il motivo `http` indica una risposta fuori dall’intervallo 200–299, con il codice ricevuto in `status`. Il componente mostra un errore con «Riprova». |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-include>`, contratto `smart.include`, versione `1.2.4` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Prima del caricamento il server riserva un blocco con `data-sf-skeleton="block"`. Durante la richiesta il componente mostra il proprio segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il componente gestisce il proprio nome e non richiede un ruolo dedicato. Con un errore visibile, Tab raggiunge «Riprova», attivabile con Invio o la barra spaziatrice. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/include` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-include` |

## Vedi anche

- [Scheletro di caricamento](/it/smart/feedback/skeleton/) — il segnaposto predefinito.
- [Tipo di animazione](/it/utilities/animation/animation-type/) — comparsa graduale di un blocco quando entra nell’area visibile.
