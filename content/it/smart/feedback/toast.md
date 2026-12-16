---
title: "Messaggi temporanei"
description: "Comunicano brevemente l’esito di un’azione sopra l’interfaccia senza interrompere il lavoro."
---

# Messaggi temporanei

:badge[sf-toast]{variant=outline scheme=on-surface size=1/2} :badge[1.4.10]{variant=outline scheme=on-surface size=1/2}

Un messaggio temporaneo (toast) comunica l’esito di un’azione, per esempio «Modifiche salvate» o «File spostato nel cestino — Ripristina». Appare in un angolo dello schermo e può scomparire automaticamente.

Per uno stato della pagina o della sezione che persiste finché il problema non è risolto, usa un [avviso](/it/smart/feedback/alert/). Per lo stato generale del prodotto sopra l’intestazione, usa la [barra degli avvisi](/it/smart/feedback/alert-bar/). Se il lavoro richiede una decisione prima di proseguire, usa una finestra di conferma.

In [Messaggi temporanei](/it/components/feedback/toast/) trovi il markup con classi CSS senza elemento Smart e l’area notifiche della pagina, disponibile tramite `SF.notify`.

## Esempio

:::example {id="smart-components/toast/overview" label="Esito"}
:::

## Markup

Specifica un titolo; puoi aggiungere una spiegazione, un’icona e un’azione:

```html
<sf-toast status="success" icon="check_circle" heading="Modifiche salvate"
  supporting-text="La nuova versione è disponibile per i membri del progetto."></sf-toast>
```

`heading` riassume l’esito, `supporting-text` aggiunge una spiegazione con testo di dimensioni normali e `icon` imposta l’icona decorativa.

## Varianti

### Stato

`status` • predefinito: `neutral` • [attributi](#attributi)

`status` accetta `neutral`, `info`, `success`, `warning` ed `error`. Scegli il valore in base al significato del messaggio. Per aggiungere un’icona, specificala nell’attributo `icon`.

:::example {id="smart-components/toast/status" label="Stati del messaggio"}
:::

## Comportamento

### Durata

Per impostazione predefinita il messaggio resta visibile fino alla chiusura. `duration` imposta il tempo in millisecondi. Il conto alla rovescia si ferma finché il puntatore o il focus rimangono all’interno. Ometti `duration` per i messaggi che offrono un’azione, in modo da lasciare il tempo di eseguirla.

```html
<sf-toast status="success" heading="Collegamento copiato" duration="5000" role="status"></sf-toast>
```

### Azione e chiusura

`action-text`, `action`, `actions-layout`, `closable` • [attributi](#attributi)

`action-text` mostra il pulsante di azione. `action` ne definisce l’identificatore trasmesso nell’evento. Il pulsante usa la variante tonale nello stesso colore semantico del messaggio. Per un’operazione distruttiva, come l’eliminazione, chiedi conferma in una finestra di dialogo; nel messaggio temporaneo puoi offrire l’azione «Ripristina».

Un solo pulsante si dispone accanto al testo quando il messaggio è più largo di 20rem e sotto il testo quando lo spazio è insufficiente. `actions-layout="under"` lo mantiene sempre sotto. In presenza di una seconda azione (`secondary-action-text`) entrambi i pulsanti vengono disposti sotto il testo.

Nel testo è previsto un solo link, per approfondire l’argomento nella guida. Per le altre azioni usa pulsanti.

:::example {id="smart-components/toast/actions" label="Azioni accanto o sotto al testo" log="sf-toast-action sf-toast-close" log_open=false}
:::

Alla pressione dell’azione viene emesso `sf-toast-action` con `detail.action`. La chiusura emette `sf-toast-close` e rimuove l’elemento. Spetta all’applicazione eseguire l’azione richiesta.

```js
const toast = document.querySelector('sf-toast');
toast.onAction((action) => {
  if (action === 'undo') restoreFile();
});
toast.onClose(() => console.log('Messaggio chiuso'));
```

Nell’esempio «Ripristina» reinserisce il file eliminato nell’elenco mentre il messaggio è ancora visibile.

:::example {id="smart-components/toast/undo" label="Ripristino di un file eliminato" preview=sandbox log="sf-toast-action sf-toast-close" log_console=true log_open=true}
:::

`closable="false"` nasconde il pulsante di chiusura. In questo caso il messaggio può scomparire solo allo scadere del timer o tramite `close()`.

### Posizionamento

Per comunicare l’esito di un’azione usa [`SF.notify`](/it/guide/functions/actions/notify/): la pagina dispone di una sola area notifiche, che si trova anche sopra una finestra modale aperta. Usa un contenitore personalizzato con `<sf-toast>` se l’applicazione gestisce direttamente la posizione e l’insieme dei messaggi.

Ogni toast rappresenta un messaggio. Il contenitore dell’applicazione stabilisce la posizione, l’ordine e il numero di messaggi simultanei. Una soluzione comune è una colonna fissa in un angolo della finestra: `fixed block-end-b6 inline-end-b6 z-9 flex flex-col gap-2`. Aggiungi i messaggi con `append()`. Ciascuno si rimuove alla chiusura o allo scadere di `duration`.

Nell’esempio un riquadro alto 12rem rappresenta lo schermo. `contain: layout` lo rende il riferimento per il posizionamento fisso e i messaggi occupano il suo angolo. Nella pagina reale puoi posizionare il contenitore direttamente rispetto alla finestra.

:::example {id="smart-components/toast/container" label="Posizionamento dei messaggi"}
:::

Un contenitore personalizzato al livello `z-9` rimane sotto una finestra modale aperta. Se mostri in quel contenitore l’esito di un’azione eseguita nella finestra, attendi `close()`. L’area gestita da `SF.notify`, invece, rimane visibile anche mentre la finestra è aperta.

## Accessibilità

- Per i messaggi inseriti dinamicamente, usa una regione live. Il metodo più affidabile è un contenitore con `role="status"` presente fin dal caricamento. Il lettore di schermo annuncerà i messaggi aggiunti, senza che ciascuno abbia un ruolo proprio. Alcuni lettori ignorano una regione live creata quando contiene già testo. Se manca un contenitore persistente, assegna al messaggio `role="status"` per un esito ordinario o `role="alert"` per un errore urgente. Per i messaggi presenti fin dall’inizio non serve una regione live.
- `close-label` personalizza il nome accessibile del pulsante di chiusura. Il nome predefinito è nella lingua della pagina («Chiudi messaggio» in italiano).
- Evita i passaggi obbligatori o le informazioni essenziali nei messaggi che scompaiono: il timer si ferma al focus o al passaggio del puntatore, ma può scadere prima che l’utente raggiunga il messaggio.
- I pulsanti di azione e chiusura sono pulsanti nativi e seguono il normale ordine di `Tab`.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `status` | stringa | `neutral` | `neutral`, `info`, `success`, `warning`, `error` | Colore semantico, per esempio `success` o `error`. Gli alias `default` e `primary` equivalgono rispettivamente a `neutral` e `info`. |
| `icon` | stringa | vuoto | — | Nome facoltativo dell’icona decorativa. |
| `heading` | stringa | vuoto | — | — |
| `supporting-text` | stringa | vuoto | — | Breve spiegazione con le dimensioni del testo principale. |
| `action-text` | stringa | vuoto | — | Etichetta visibile della prima azione. Viene resa come pulsante, o come link se imposti `action-href` e manca la seconda azione. |
| `action` | stringa | `action` | — | Identificatore stabile trasmesso in `sf-toast-action`. |
| `action-href` | stringa | vuoto | — | Indirizzo per una singola azione di navigazione, per esempio «Apri», «Visualizza» o «Dettagli». Se manca la seconda azione, al posto del pulsante viene generato un link `<a>` con le classi del pulsante. Il link apre la destinazione ed emette `sf-toast-action`. |
| `secondary-action-text` | stringa | vuoto | — | Etichetta della seconda azione. Entrambe le azioni diventano pulsanti sotto al testo e `action-href` non ha effetto. |
| `secondary-action` | stringa | `secondary` | — | Identificatore stabile della seconda azione, trasmesso in `sf-toast-action`. |
| `actions-layout` | stringa | `auto` | `auto`, `under` | `auto` dispone l’azione accanto al testo se c’è spazio e sotto al testo in caso contrario. `under` la dispone sempre sotto, per esempio con testi lunghi. Gli altri valori equivalgono ad `auto`. |
| `closable` | booleano | vero | — | Mostra il pulsante di chiusura con nome accessibile. |
| `close-label` | stringa | — | — | Nome accessibile del pulsante di chiusura. Se vuoto, usa la dicitura della lingua corrente («Chiudi messaggio» in italiano). |
| `duration` | numero | `0` | da 0 | Durata esplicita in millisecondi. Con 0 il messaggio resta visibile fino alla chiusura. |
| `role` | stringa | vuoto | vuoto, `status`, `alert` | Ruolo della regione live per i messaggi inseriti dinamicamente. |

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
| `close()` | oggetto | Come `dismiss`, emette `sf-toast-close` e chiude il messaggio. |
| `show(args?: object\|string)` | oggetto | Mostra il messaggio. |
| `setState(nextState: object)` | oggetto | Scrive ogni chiave come attributo in kebab-case. Con false, null, undefined o una stringa vuota lo rimuove; con true lo imposta vuoto; gli altri valori vengono convertiti in stringhe. |
| `onAction(handler: function, options?: object\|boolean)` | oggetto | Registra il gestore di `sf-toast-action` con argomenti `(action, detail, event)`. Ignora i gestori che non sono funzioni. |
| `onClose(handler: function, options?: object\|boolean)` | oggetto | Registra il gestore di `sf-toast-close` con argomenti `(detail, event)`. Ignora i gestori che non sono funzioni. |

### Eventi

Gli eventi vengono emessi dall’elemento e risalgono il DOM. I verbi dei nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi dell’elemento base vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-toast-action` | `{ action: string }` | Una volta all’attivazione dell’azione facoltativa. |
| `sf-toast-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Una volta prima della chiusura richiesta da codice. |
| `sf-toast-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Dopo la chiusura. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-toast>`, contratto `smart.toast`, versione `1.4.10` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Può essere annunciato come stato; il componente assegna il nome e i pulsanti sono raggiungibili con `Tab`. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/toast` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-toast` |

## Vedi anche

- [Messaggi temporanei](/it/components/feedback/toast/) — versione con classi CSS senza elemento Smart.
- [Avviso](/it/smart/feedback/alert/) — messaggio persistente nella pagina.
- Ricette: [Completamento dell’ordine](/it/recipes/edit/checkout/), [Eliminazione](/it/recipes/remove/delete/), [Modulo delle impostazioni](/it/recipes/edit/settings-form/).
