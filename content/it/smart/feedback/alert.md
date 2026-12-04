---
title: "Avviso"
description: "Mostra un messaggio persistente nella pagina con stato, testo, fino a due azioni e un pulsante di chiusura."
---

# Avviso

:badge[sf-alert]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2}

Un avviso rimane nella pagina finché non viene chiuso. Usalo per segnalare un rischio prima di un’azione, un errore nel modulo o il risultato di una verifica. Per mostrare brevemente il risultato sopra l’interfaccia usa un [messaggio temporaneo](/it/smart/feedback/toast/).

L’elemento genera le classi descritte in [Avvisi](/it/components/feedback/alerts/). Le stesse classi consentono di scrivere markup statico senza JavaScript.

## Esempio

:::example {id="smart-components/alert/overview" label="Avviso e conferma" preview=sandbox log="sf-alert-action sf-alert-close" log_console=true log_open=false}
:::

## Markup

Specifica lo stato e il titolo dell’avviso:

```html
<sf-alert status="info" heading="Aggiornamento disponibile"
  supporting-text="Salva le modifiche prima di aggiornare la pagina."></sf-alert>
```

`heading` riassume il messaggio e `supporting-text` aggiunge una spiegazione con testo di dimensioni normali. Lo slot `supporting-text` accetta anche markup, per esempio un collegamento alla guida alla fine del testo:

```html
<sf-alert status="warning" heading="Messaggio non recapitato">
  <span slot="supporting-text">Controlla l’indirizzo. <a href="/help/mail">Come verificare l’indirizzo</a></span>
</sf-alert>
```

## Varianti

### Stato

`status` • predefinito: `neutral` • [attributi](#attributi)

`status` usa il vocabolario comune: `neutral`, `info`, `success`, `warning` o `error`. Scegli il valore in base al significato del messaggio.

:::example {id="smart-components/alert/status" label="Stati dell’avviso"}
:::

### Aspetto

`appearance` • predefinito: `default` • [attributi](#attributi)

`appearance` distingue l’avviso dal contesto: `default` applica uno sfondo e un bordo, `outlined` soltanto il bordo, `flat` soltanto lo sfondo quando il contenitore ha già un bordo.

:::example {id="smart-components/alert/appearance" label="Aspetto degli avvisi"}
:::

### Elementi dell’avviso

`icon`, `action-text`, `secondary-action-text` • [attributi](#attributi)

È obbligatorio solo il titolo. `icon` sostituisce l’icona dello stato; `icon="none"` la nasconde. `action-text` mostra il pulsante principale, `secondary-action-text` quello secondario e `closable` il pulsante di chiusura.

:::example {id="smart-components/alert/composition" label="Elementi dell’avviso"}
:::

### Azioni sulla riga o sotto il testo

`actions-layout` • predefinito: `auto` • [attributi](#attributi)

Con `auto` i pulsanti rimangono accanto al testo finché c’è spazio e passano sotto di esso quando l’avviso si restringe. Usa `actions-layout="under"` per disporli sempre sotto, per esempio in presenza di una spiegazione lunga e due pulsanti. Lo spazio sotto l’ultimo pulsante corrisponde a quello sopra l’icona di stato.

Nel testo è previsto un solo link, per approfondire un argomento nella guida. Per le altre azioni usa pulsanti.

:::example {id="smart-components/alert/actions-layout" label="Pulsanti accanto o sotto al testo"}
:::

## Comportamento

### Azioni

`action` e `secondary-action` sono gli identificatori dei pulsanti, per impostazione predefinita `action` e `secondary`. Alla pressione viene emesso `sf-alert-action`, che risale il DOM e porta l’identificatore in `event.detail.action`. L’applicazione esegue l’azione e l’avviso resta visibile.

### Chiusura

Quando premi il pulsante di chiusura, il componente emette `sf-alert-close` con `event.detail.reason` uguale a `close`. Una chiamata a `close()` usa invece `api`. Chiama `preventDefault()` per mantenere l’avviso. Altrimenti il componente lo rimuove dopo l’animazione di uscita o subito se è attiva la riduzione del movimento.

```js
const alert = document.querySelector('sf-alert');
alert.onAction((action) => {
  if (action === 'edit-address') openAddressForm();
});
alert.onClose(() => saveDismissed('delivery-warning'));
```

`onAction(handler)` passa al gestore l’identificatore dell’azione, `detail` e l’evento. `onClose(handler)` passa `detail` e l’evento.

:::example {id="smart-components/alert/actions" label="Azione e chiusura" preview=sandbox log="sf-alert-action sf-alert-close" log_open=true}
:::

### Creazione da JavaScript

```js
const alert = await SF.createAsync('alert', {
  status: 'error',
  heading: 'Salvataggio non riuscito',
  supportingText: 'Controlla la connessione e riprova.',
  role: 'alert',
});
form.prepend(alert);
```

## Accessibilità

- Un messaggio presente fin dal caricamento è testo normale. Se lo inserisci in seguito a un’azione, usa `role="status"`; per un errore urgente usa `role="alert"`, in modo che il lettore di schermo lo annunci.
- L’icona è decorativa. Inizia il titolo con parole che spieghino il messaggio, così il lettore può capirlo anche senza distinguere il colore dello stato.
- I pulsanti di azione e chiusura sono pulsanti nativi nel normale ordine di `Tab`. In italiano il nome predefinito del pulsante di chiusura è «Chiudi avviso». Puoi modificarlo con `close-label`.
- Se il focus si trovava dentro l’avviso rimosso, riportalo su un elemento pertinente, per esempio il campo interessato. Il componente lascia all’applicazione la gestione del focus.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `status` | stringa | `neutral` | `neutral`, `info`, `success`, `warning`, `error` | Determina il colore semantico. Sono accettati anche gli alias `clear` per `neutral` e `danger` per `error`. |
| `appearance` | stringa | `default` | `default`, `outlined`, `flat` | `default` usa bordo e sfondo dello stato, `outlined` solo il bordo, `flat` lo sfondo senza bordo e l’ombra di una scheda. |
| `icon` | stringa | vuoto | — | Sostituisce l’icona dello stato. Con `none` la nasconde. |
| `heading` | stringa | vuoto | — | — |
| `supporting-text` | stringa | vuoto | — | Testo esplicativo di dimensioni normali. |
| `action-text` | stringa | vuoto | — | Etichetta visibile dell’azione principale facoltativa. |
| `action` | stringa | `action` | — | Identificatore stabile dell’azione trasmesso in `sf-alert-action`. |
| `secondary-action-text` | stringa | vuoto | — | Etichetta visibile dell’azione secondaria facoltativa. |
| `secondary-action` | stringa | `secondary` | — | Identificatore stabile dell’azione secondaria trasmesso in `sf-alert-action`. |
| `actions-layout` | stringa | `auto` | `auto`, `under` | `auto` dispone i pulsanti in linea quando c’è spazio e sotto il testo quando manca. `under` li colloca sempre sotto il testo. I valori non riconosciuti equivalgono ad `auto`. |
| `closable` | booleano | falso | — | Mostra il pulsante di chiusura con un nome accessibile. |
| `close-label` | stringa | — | — | Nome accessibile del pulsante di chiusura. Se vuoto, usa la dicitura della lingua corrente («Chiudi avviso» in italiano). |
| `aria-label` | stringa | vuoto | — | — |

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
| `onAction(handler: function, options?: object\|boolean)` | elemento | Registra il gestore di `sf-alert-action`. Gli argomenti sono `(action, detail, event)`. Restituisce l’elemento. |
| `onClose(handler: function, options?: object\|boolean)` | elemento | Registra il gestore di `sf-alert-close`. Gli argomenti sono `(detail, event)`. Restituisce l’elemento. |
| `close()` (alias precedente: `dismiss()`) | esito | Richiede la chiusura con motivo `api`. Se la richiesta è accettata, l’avviso viene rimosso dopo l’animazione o subito con movimento ridotto. Se è già scollegato o la richiesta è annullata, l’esito indica rispettivamente `closed` o `prevented`. |

### Eventi

Gli eventi vengono emessi dall’elemento e risalgono il DOM. I verbi dei nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi dell’elemento base vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-alert-action` | `{ action: string }` | Un pulsante con [data-action] o [data-alert-action] è stato attivato. L’evento risale il DOM, attraversa il confine dello shadow DOM (`composed: true`) e non è annullabile. L’avviso rimane visibile. |
| `sf-alert-close` | `{ reason: "close" \| "api" }` | È stata richiesta la chiusura tramite il pulsante o `close()`. L’evento risale il DOM, è `composed` ed è annullabile. Senza `preventDefault()` l’elemento viene rimosso. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-alert>`, contratto `smart.alert`, versione `1.5.5` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È stato verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Durante il caricamento del codice, il server riserva un blocco con `data-sf-skeleton="block"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Può essere annunciato come stato, con nome assegnato dal componente. `Tab` raggiunge i pulsanti. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/alert` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-alert` |

## Vedi anche

- [Avvisi](/it/components/feedback/alerts/) — versione con classi CSS.
- [Messaggi temporanei](/it/smart/feedback/toast/) — messaggi che compaiono sopra l’interfaccia.
- Ricette: [Selezione tramite schede](/it/recipes/find/choice-cards/), [Finestra con modulo](/it/recipes/edit/dialog-form/), [Colori e tema](/it/recipes/edit/brand-theme/), [Salvataggio ed errori nei moduli](/it/recipes/edit/save-and-errors/), [Stato di un ordine o di una richiesta](/it/recipes/progress/order-status/).
