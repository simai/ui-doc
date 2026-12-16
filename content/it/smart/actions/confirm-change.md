---
title: "Conferma di una modifica"
description: "Chiede di confermare una modifica mostrando il valore precedente e quello proposto, l’azione «Conferma», la scadenza e l’esito."
---

# Conferma di una modifica

:badge[sf-confirm-change]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

La scheda mostra ogni valore prima e dopo la modifica proposta e chiede all’utente di scegliere. «Conferma» è il pulsante principale, mentre «Rifiuta» ha un’enfasi minore. Sotto i pulsanti compare la scadenza. Dopo la risposta rimane visibile soltanto l’esito. Usa la scheda per una proposta dell’assistente, una correzione di un collega o un’importazione da approvare prima del salvataggio. Il clic genera un evento. Spetta all’applicazione eseguire la modifica.

Se non serve confrontare il valore precedente con quello proposto, ad esempio per chiedere conferma prima di eliminare una riga, usa [Conferma](/it/smart/actions/confirm/).

## Esempio

:::example {id="smart-components/change-confirm/overview" label="Rinomina di una sezione: prima e dopo"}
:::

## Markup

- `heading` dà un nome alla modifica. Se manca, la scheda mostra «Cosa cambierà». `heading-level` imposta il livello del titolo nel punto in cui compare la scheda.
- `changes` contiene un elenco di `{label, before, after}`. L’attributo accetta JSON, mentre la proprietà accetta un array e ha la precedenza. I valori sono testuali. Il lettore di schermo annuncia «vuoto» per un valore assente.
- `change-id` identifica la modifica nell’applicazione e viene restituito in ogni evento.
- Lo slot `description` mostra una riga sotto il titolo, ad esempio per il codice della modifica o il nome di chi la propone.

## Varianti

### Senza valori

Per una modifica senza valori da confrontare, ad esempio un’eliminazione, bastano il titolo e le due risposte. `accept-text` e `decline-text` personalizzano le etichette delle risposte.

:::example {id="smart-components/change-confirm/no-values" label="Eliminazione: titolo e due risposte"}
:::

### Modifica pericolosa

`status` • [riferimento](#attributi)

Il pulsante di conferma è sempre pieno e ha maggiore evidenza. Il rifiuto è più discreto. Imposta `status="danger"` per un’eliminazione o un’altra azione irreversibile: il pulsante di conferma diventa rosso. Sotto le risposte compare la scadenza, sostituita dall’esito dopo la scelta.

:::example {id="smart-components/change-confirm/danger" label="Modifica normale e modifica pericolosa"}
:::

## Stati

### Invio in corso e azioni disabilitate

Il clic porta la scheda nello stato `pending`. Le risposte scompaiono per impedire un secondo clic e la riga di stato segnala l’operazione in corso. Con `disabled` i pulsanti rimangono visibili ma non attivabili, ad esempio durante un altro invio.

:::example {id="smart-components/change-confirm/state-pending" label="Risposta in corso di invio e risposte disabilitate"}
:::

### Esito

Dopo la risposta l’applicazione imposta `state` su `accepted` per una conferma o su `declined` per un rifiuto. Se l’invio fallisce, ripristina `open`. Superata la scadenza `expires-at`, la scheda aperta passa a `expired` ed emette `sf-confirm-change-expired` una sola volta.

:::example {id="smart-components/change-confirm/state-outcome" label="Modifica confermata, rifiutata o scaduta"}
:::

## Utilizzo

### Risposta ed eventi

L’evento `sf-confirm-change-answer` comunica la risposta con `{id, accepted}`. `id` corrisponde al valore di `change-id`. `accepted` vale `true` per «sì» e `false` per «no». L’applicazione applica o rifiuta la modifica e imposta l’esito. Annullando l’evento con `preventDefault()`, la domanda resta aperta. I metodi `answer({accepted: true})` e `answer({accepted: false})` consentono di rispondere dal codice come dai pulsanti.

```js
const card = document.querySelector('sf-confirm-change');
card.addEventListener('sf-confirm-change-answer', async (event) => {
  const {id, accepted} = event.detail;
  try {
    await (accepted ? api.apply(id) : api.reject(id));
    card.state = accepted ? 'accepted' : 'declined';
  } catch {
    card.state = 'open';
  }
});
```

## Accessibilità

- Il titolo assegna un nome accessibile alla sezione della scheda. Il lettore di schermo presenta i valori come elenco di descrizioni, ad esempio «Nome: prima Notizie, dopo Eventi».
- Le due risposte usano pulsanti nativi (`Tab`, `Enter`, `Space`).
- La riga di stato è una regione live con priorità cortese. Quando il clic nasconde i pulsanti, il focus passa alla riga di stato. Se l’applicazione annulla l’evento, il focus torna al primo pulsante.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `heading` | stringa | vuoto | — | Descrive la modifica. In assenza di un valore, il titolo è «Cosa cambierà». |
| `heading-level` | stringa | `3` | `2`, `3`, `4`, `5`, `6` | Livello del titolo nel punto del documento in cui compare la scheda. |
| `state` | stringa | `open` | `open`, `pending`, `waiting`, `accepted`, `declined`, `expired` | Con `open` si può rispondere. L’attivazione di un pulsante imposta `pending` durante l’invio. `waiting` indica che la risposta è stata inviata e attende la conferma di un’altra persona. I pulsanti di risposta vengono nascosti e sotto l’icona dell’orologio compare `waiting-text`. L’applicazione imposta `waiting` e decide quando passare a `accepted`, `declined` o `expired`. Questi ultimi tre stati mostrano solo l’esito. Se l’utente rifiuta qui, il componente si nasconde (`hidden`). Il focus, con un indicatore visibile, torna al controllo che ha aperto la domanda, a un elemento vicino che può ricevere il focus o all’elemento successivo della pagina. Uno stato `declined` impostato dall’applicazione senza una risposta locale resta visibile. |
| `expires-at` | stringa | vuoto | — | Scadenza in formato ISO 8601. Prima della scadenza, sotto i pulsanti compare un orario formattato da sf-time, ad esempio «Puoi confermare fino alle 23:30» o «… fino a domani alle 10:00». Il suggerimento riporta l’istante esatto e il fuso orario. Alla scadenza la scheda ancora aperta scade ed emette `sf-confirm-change-expired` una sola volta. |
| `change-id` | stringa | vuoto | — | Identificatore della modifica nell’applicazione. Viene restituito in ogni evento. |
| `disabled` | sì/no | no | — | Il pulsante di conferma rimane visibile ma inattivo, ad esempio durante un altro invio. È comunque possibile rifiutare, premere Escape o chiudere la finestra. |
| `status` | stringa | vuoto | vuoto, `danger` | Indica l’effetto della conferma (C25, come per sf-confirm). Per un’eliminazione o un’altra azione irreversibile, `danger` mostra la conferma come pulsante pieno di pericolo. Senza questa impostazione il pulsante principale usa il colore pieno `primary` (C183 (6)). Il rifiuto mantiene un’enfasi minore in entrambi i casi. |
| `accept-text` | stringa | — | — | Etichetta del pulsante di conferma. Se vuota, usa «Conferma» nella lingua della pagina. |
| `decline-text` | stringa | — | — | Etichetta della risposta negativa. Se vuota, usa «Rifiuta» nella lingua della pagina. |
| `waiting-text` | stringa | — | — | Testo di stato mentre la modifica è in attesa di conferma da parte di un’altra persona (stato `waiting`). Se vuoto, mostra «In attesa di conferma» nella lingua della pagina. |
| `changes` | elenco di oggetti | `[]` | — | Valori in formato JSON per il markup. La proprietà impostata dallo script ha la precedenza. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `template` | stringa | `default` | `default` | Nome del template di rendering. `default` è quello integrato. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento generato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento generato, ad esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento con lo stesso nome in camelCase. Ad esempio `icon-start` diventa `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Valore restituito | Effetto |
| :--- | :--- | :--- |
| `open()` | oggetto | Riapre la domanda e riattiva le risposte. Se la domanda proviene da una composizione, questa riceve `{accepted, reason, value}` appena l’utente risponde o scade il termine. |
| `answer(args: object)` | oggetto | Risponde come un clic dell’utente. Con `accepted` impostato a true conferma, con false rifiuta. L’operazione viene rifiutata se la scheda è chiusa o disabilitata oppure se la risposta è stata annullata. |
| `confirm()` | oggetto | Risponde «sì» come il pulsante di conferma. Nel markup usa `data-sf-action="<id>.confirm"`. |
| `cancel()` | oggetto | Equivale al pulsante di rifiuto. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `sf-confirm-change-answer` | `{ id: any, accepted: boolean }` | L’utente ha risposto. Annulla l’evento per lasciare aperta la domanda. |
| `sf-confirm-change-expired` | `{ id: any }` | La scheda ancora aperta ha superato `expires-at`. L’evento viene emesso una volta per ciascuna scadenza. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-confirm-change>`, contratto `smart.confirm-change` versione `1.11.0` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. Può cambiare nelle prossime versioni e richiede un’applicazione collegata tramite una porta. |
| Prima del caricamento del codice | Non è previsto un segnaposto. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il lettore di schermo lo annuncia come regione della pagina. Il componente assegna da sé il nome accessibile. Tasti supportati: `Tab`, `Enter`, `Spazio`. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/confirm-change` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-confirm-change` |
