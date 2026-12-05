---
title: "Azioni di gruppo"
description: "Una barra accanto all’elenco mostra quanti elementi sono selezionati, quali azioni puoi eseguire su di essi e il risultato."
---

# Azioni di gruppo

:badge[sf-bulk-actions]{variant=outline scheme=on-surface size=1/2} :badge[1.4.1]{variant=outline scheme=on-surface size=1/2}

La barra delle azioni di gruppo compare accanto all’elenco quando almeno un elemento è selezionato. Mostra il conteggio «N selezionati», fino a tre pulsanti, il menu «⋯» per le altre azioni e una croce per cancellare la selezione. Puoi usare la stessa barra con tabelle, schede, gallerie, alberi ed elenchi semplici. L’elenco gestisce la selezione ed esegue le azioni. La barra mostra la selezione, chiede conferma per le azioni pericolose e comunica l’esito.

## Esempio

Seleziona alcuni ordini e scegli un’azione. Dopo «Archivia» puoi annullare l’operazione dalla notifica. «Elimina», nel menu «⋯», chiede prima conferma. La scheda JavaScript mostra il codice.

:::example {id="smart-components/bulk-actions/overview" label="Ordini: selezione e azioni" preview=sandbox log="sf-bulk-actions-action sf-bulk-actions-undo sf-bulk-actions-clear" log_console=true log_open=false}
:::

## Markup

L’elenco inserisce la barra dopo di sé e le comunica il numero di elementi selezionati:

```html
<sf-bulk-actions count="2" page-count="12" total="240"></sf-bulk-actions>
```

- `count` indica quanti elementi sono selezionati. Se vale `0`, la barra scompare. L’elenco aggiorna questo valore ogni volta che cambia la selezione.
- `page-count` indica quanti record compaiono nella pagina e `total` il totale dei record corrispondenti al filtro. Se tutti i record della pagina sono selezionati e il filtro ne include altri, la barra propone «Seleziona tutti i 240».
- `count-text` sostituisce «N selezionati» con un testo personalizzato, ad esempio «3 selezionati · 48 con i discendenti».
- `actions` contiene le azioni. Imposta la proprietà da uno script o nel blocco di configurazione `<script type="application/json" data-sf-settings>`:

```js
bar.actions = [
  {id: 'publish', text: 'Pubblica', icon: 'public', 'done-text': 'Pubblicato'},
  {id: 'archive', text: 'Archivia', icon: 'archive', undo: true},
  {id: 'delete', text: 'Elimina', icon: 'delete', status: 'danger'},
];
```

| Campo dell’azione | Cosa imposta |
| :--- | :--- |
| `id`, `text`, `icon` | Identificatore dell’azione negli eventi, etichetta e icona. Sul telefono l’azione mostra un’icona. Se non ne ha una, passa nel menu «⋯». |
| `status: 'danger'` | Azione pericolosa. Compare sempre in rosso in fondo al menu «⋯». Prima di eseguirla, la barra chiede «Eliminare 2 elementi?» e avverte «L’operazione è irreversibile». |
| `confirm` | Richiesta di conferma. `true` usa il testo della barra. Per personalizzarlo, passa un oggetto con `question`, `accept-text` e `consequence`. `false` disattiva la conferma per un’azione pericolosa. |
| `undo: true` | Azione reversibile. Viene eseguita subito e la notifica offre «Annulla». |
| `done-text` | Testo dell’esito, ad esempio «Eliminati: 5». Se manca, la barra mostra «Completati: 5». |
| `long` | `true` esegue l’azione in background. `false` la mantiene nella barra indipendentemente dal numero di record. |
| `min`, `max`, `reason` | L’azione è disponibile solo per il numero di elementi selezionati indicato. Il suggerimento spiega perché è disabilitata. |
| `disabled` | L’azione non è disponibile ma può ricevere il focus. |
| `priority` | Stabilisce quali azioni diventano pulsanti. Un numero minore viene prima e `pin` occupa sempre il primo posto. Le azioni pericolose restano nel menu «⋯». |

## Varianti

### Posizione

`place` • valore predefinito `dock` • [riferimento](#attributi)

| Valore | Quando usarlo |
| :--- | :--- |
| `dock` | Sotto l’elenco, a tutta larghezza. Durante lo scorrimento resta ancorata al bordo inferiore dello schermo. |
| `top` | Al posto della barra degli strumenti sopra l’elenco, nel contenitore principale. |
| `float` | Barra centrata sul bordo inferiore della finestra, per gallerie e schede senza una riga riservata sotto l’elenco. |
| `inline` | Una normale riga nel flusso del documento. |

L’elenco posiziona l’elemento dopo di sé per `dock` e `inline`, prima di sé per `top`.

:::example {id="smart-components/bulk-actions/place" label="Sopra l’elenco, sotto l’elenco e nel flusso"}
:::

### Dimensione

`size` • valore predefinito `1` • [riferimento](#attributi)

`size` imposta il livello dimensionale dei pulsanti e del conteggio: `1/2`, `1` o `2`. Se manca, la barra usa la dimensione dell’antenato più vicino per cui è definita, di solito l’elenco. L’altezza della barra corrisponde a quella del pulsante più 4 px sopra e sotto.

:::example {id="smart-components/bulk-actions/sizes" label="Tre livelli dimensionali"}
:::

## Stati

### Tutti i risultati del filtro

`all-selected` • [riferimento](#attributi)

Quando è selezionata l’intera pagina (`count` è uguale a `page-count`) e `total` è maggiore, la barra propone «Seleziona tutti i 240». Sul telefono l’opzione passa nel menu «⋯» se manca spazio su una riga. Dopo il clic, la barra mostra «Tutti i 240 elementi selezionati» e imposta `all-selected`. L’azione successiva viene emessa con `scope: 'all'`. «Solo questa pagina (12)» limita di nuovo la selezione alla pagina corrente, come qualsiasi modifica manuale alla selezione. Per oltre 100 record l’azione viene eseguita in background: la barra lo segnala brevemente e una notifica mostra l’esito.

:::example {id="smart-components/bulk-actions/all" label="Seleziona tutti i 240" log="sf-bulk-actions-select-all sf-bulk-actions-select-page sf-bulk-actions-action" log_console=true log_open=false}
:::

### Avanzamento ed esito

`progress()`, `result()` • [riferimento](#metodi)

La barra gestisce le operazioni brevi. `progress({done, total})` mostra «In corso: 4 di 12» e disabilita le azioni in attesa dell’esito. `result({id, ok, failed})` comunica il risultato. In caso di successo il conteggio viene sostituito per quattro secondi da «Eliminati: 5». In caso di errore la barra mostra «Completati 10 di 12 · 2 non riusciti». «Dettagli» elenca i record interessati e i motivi. «Riprova per 2» richiede nuovamente l’azione. L’elenco mantiene selezionati i record da riprovare.

:::example {id="smart-components/bulk-actions/result" label="Pubblicazione: due pagine non pubblicate" log="sf-bulk-actions-action" log_console=true log_open=false}
:::

## Comportamento

### Evento dell’azione

Quando l’utente sceglie un’azione e, se necessario, la conferma, la barra emette `sf-bulk-actions-action` con `{id, scope, count, long}`. `scope` vale `selection` per gli elementi selezionati o `all` per tutti i risultati del filtro. `long` indica un’operazione in background. L’elenco esegue l’azione e risponde con `result()`:

```js
bar.addEventListener('sf-bulk-actions-action', async (event) => {
  const {id, scope, count} = event.detail;
  const answer = await orders.run(id, scope);
  bar.result({id, ok: answer.ok, failed: answer.failed});
});
```

Annullando l’evento con `preventDefault()`, l’applicazione rifiuta l’azione. In tal caso la notifica di un’azione reversibile non viene mostrata.

### Dove compare l’esito

- **Azione breve.** L’esito compare nella barra al posto di «N selezionati».
- **Azione lunga** (oltre 100 record o `long: true`). Viene eseguita in background. Una notifica comunica l’esito. In caso di errore resta visibile fino alla chiusura e offre «Dettagli». Per mostrare l’avanzamento usa [Avanzamento dell’operazione](/it/smart/feedback/progress-run/). `progress()` rifiuta le richieste per oltre 100 record.
- **Azione reversibile.** Una sola notifica comunica il successo e offre «Annulla». Premendolo viene emesso `sf-bulk-actions-undo` e l’elenco ripristina i record.
- **Errore.** Per qualsiasi azione, `SF.notify` invia l’evento `sf-notification` con `source: 'sf-bulk-actions'`. Il centro notifiche del prodotto registra l’errore.

### Cancella la selezione

La croce e `Escape` emettono `sf-bulk-actions-clear` con `reason` (`button`, `escape` o `api`). L’elenco cancella la selezione e imposta `count="0"`. `Escape` funziona quando il focus si trova nell’elenco o nella barra, fuori da menu, finestre e campi di immissione. Il metodo `clear()` permette di fare lo stesso dal codice.

### Aspetto

Variabili pubbliche: `--sf-bulk-actions-background`, `--sf-bulk-actions-border-color`, `--sf-bulk-actions-color`, `--sf-bulk-actions-gap` e `--sf-bulk-actions-radius`.

## Accessibilità

- La barra è una regione (`role="region"`) denominata «Azioni sugli elementi selezionati». Personalizza il nome con `label`.
- L’ordine di `Tab` segue quello visivo: «Seleziona tutti», le azioni, «⋯», la croce. `Enter` o Spazio attivano il pulsante.
- Quando l’utente seleziona una riga, il focus rimane nell’elenco. Alla chiusura, la finestra di conferma ripristina il focus sull’elemento di apertura e il menu lo riporta su «⋯».
- Una volta stabilizzata la selezione, il lettore di schermo annuncia senza interruzioni «3 selezionati», «Tutti i 240 elementi selezionati» o «Selezione cancellata», oltre all’avanzamento e all’esito.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `count` | intero | `0` | da 0 | Numero di record selezionati. Con 0 la barra scompare ma la regione live rimane attiva e annuncia «Selezione cancellata». L’applicazione gestisce la selezione e aggiorna il conteggio a ogni modifica. |
| `page-count` | intero | `0` | da 0 | Numero di record visualizzati nella pagina. Se `count` raggiunge questo valore e `total` è maggiore, la barra propone «Seleziona tutti gli N elementi». Con 0 il numero è sconosciuto e l’opzione non compare. |
| `total` | numero | — | da 0 | Numero di record che soddisfano il filtro. Se manca o vale 0, ad esempio per un elenco con cursore, il totale è sconosciuto e la barra non propone di selezionarli tutti. |
| `all-selected` | sì/no | no | — | Tutti i record che corrispondono al filtro sono selezionati. Il contatore mostra «Tutti i 240 elementi selezionati», l’opzione diventa «Solo questa pagina (12)» e l’azione usa `scope: all`. Nella disposizione `row`, «Annulla selezione» deseleziona tutti i record. La barra attiva lo stato con «Seleziona tutti gli N elementi» e lo disattiva con «Solo questa pagina», quando si annulla la selezione o quando `count` non coincide più con `page-count`. |
| `count-text` | stringa | vuoto | — | Testo personalizzato al posto di «N selezionati», ad esempio «3 selezionati · 48 con i discendenti» per un albero. Se vuoto, la barra usa il testo predefinito. |
| `place` | stringa | `dock` | `dock`, `top`, `float`, `inline`, `row` | `dock` occupa l’intero bordo inferiore dell’elenco e resta fissa in basso durante lo scorrimento. `top` sostituisce la barra degli strumenti nel contenitore principale. `float` centra la barra sul bordo inferiore della finestra. `inline` è una riga nel flusso normale. `row` occupa una riga separata sotto la riga delle viste, della stessa altezza e con uno sfondo proprio. Il pulsante di chiusura è all’inizio e le azioni seguono il contatore. L’opzione di selezione resta sempre visibile. Durante lo scorrimento la barra resta ancorata sotto l’intestazione fissa dell’applicazione e l’esito appare in una notifica. Colloca l’elemento dopo l’elenco per `dock` e `inline`, prima dell’elenco per `top` e sotto la riga delle viste nell’intestazione dell’elenco o subito prima dell’elenco per `row`. |
| `size` | stringa | `1` | `1/2`, `1`, `2` | Livello dimensionale dei pulsanti e del conteggio. L’altezza della barra è quella del controllo più `space-1/4` sopra e sotto: 42 px per `1/2` e 50 px per `1`. In assenza di un valore, usa la dimensione dell’antenato più vicino che ne abbia una, di solito l’elenco, oppure `1`. |
| `label` | stringa | — | — | Nome accessibile della regione. Se vuoto, usa «Azioni sugli elementi selezionati». |
| `actions` | elenco | `[]` | — | Azioni disponibili sugli elementi selezionati. La barra mostra fino a tre pulsanti con bordo ed etichetta, compatibilmente con lo spazio. Sul telefono mostra un solo pulsante con icona. Le altre azioni passano nel menu condiviso «⋯» (`SF.menu.open`). L’azione pericolosa resta sempre in fondo al menu. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `template` | stringa | `default` | — | Nome del template di rendering. `default` è quello integrato. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento generato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento generato, ad esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento con lo stesso nome in camelCase. Ad esempio `icon-start` diventa `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Valore restituito | Effetto |
| :--- | :--- | :--- |
| `progress(args: object)` | oggetto | Mostra un’operazione breve nella barra: «In corso: 4 di 12» oppure «[testo]: 4 / 12» sopra l’indicatore. Le azioni restano disabilitate finché `done` non raggiunge `total` o non arriva `result()`. Per oltre 100 record restituisce `{reason: long}`. In questo caso l’operazione procede in background, l’esito compare in una notifica e l’applicazione mostra l’avanzamento con `sf-progress-run`. In assenza di `total` restituisce `{reason: invalid}`. |
| `result(args: object)` | oggetto | Comunica l’esito e un eventuale elenco di errori `[{id, text, reason}]`. Per un’azione breve riuscita, il conteggio mostra per quattro secondi «Eliminati: 5» (`done-text` dell’azione, altrimenti «Completati: 5»), poi torna normale. Nel frattempo la selezione può diventare vuota. Con errori, mostra «Completati 10 di 12 · 2 non riusciti», «Dettagli» (un elenco nella finestra di conferma) e «Riprova per 2». L’applicazione mantiene selezionati i record non riusciti. L’esito scompare quando la selezione cambia. Per un’azione lunga (`long` nell’evento), una notifica comunica il successo o l’errore. In caso di errore rimane aperta con «Dettagli». Tutti gli errori vengono registrati in «Notifiche»: voce `sf-notification` da `SF.notify` con `source` `sf-bulk-actions`. Un errore già mostrato nella barra non genera una seconda notifica. Anche il successo di un’azione reversibile viene annunciato una sola volta, con la notifica «Annulla». |
| `clear()` | oggetto | Emette `clear` con `{reason: api}`, come il pulsante a croce. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `sf-bulk-actions-action` | `{ id: any, scope: "selection" \| "all", count: number, long: boolean }` | L’utente ha scelto un’azione e, se richiesto, l’ha confermata. L’applicazione la esegue sugli elementi selezionati o su tutti quelli che soddisfano il filtro e comunica l’esito con `result()`. Se l’evento viene annullato, l’azione è rifiutata e la notifica di un’azione reversibile non compare. |
| `sf-bulk-actions-undo` | `{ id: any, scope: "selection" \| "all", count: number }` | L’utente ha premuto «Annulla» nella notifica di un’azione reversibile. L’applicazione ripristina i record. |
| `sf-bulk-actions-select-all` | `{ total: number, count: number }` | L’utente ha scelto tutti gli N elementi. Sono selezionati tutti i risultati del filtro (`all-selected` è impostato). |
| `sf-bulk-actions-select-page` | `{ count: number }` | L’utente ha scelto «Solo questa pagina». La selezione è limitata ai record visibili (`all-selected` viene rimosso). |
| `sf-bulk-actions-clear` | `{ count: number, scope: "selection" \| "all", reason: "button" \| "escape" \| "api" }` | L’utente ha premuto la croce o Escape, oppure la pagina ha chiamato `clear()`. L’applicazione cancella la selezione e imposta `count` a 0. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-bulk-actions>`, contratto `smart.bulk-actions` versione `1.4.1` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Non è previsto un segnaposto. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il lettore di schermo lo annuncia come regione della pagina. Fornisci un’etichetta o `aria-label`. Tab raggiunge il comando di selezione, ogni azione, «⋯» e la croce. Invio e Spazio attivano il pulsante. Escape cancella la selezione quando il focus è nell’elenco o nella barra, fuori da menu, finestre e campi di immissione. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/bulk-actions` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-bulk-actions` |

## Vedi anche

- [Elenco](/it/smart/content/list/): le righe che l’utente può selezionare.
- [Paginazione](/it/smart/navigation/pagination/): le pagine dell’elenco su cui agisce la selezione.
- [Conferma](/it/smart/actions/confirm/): chiedere conferma prima di un’azione nel suo contesto.
- [Avanzamento dell’operazione](/it/smart/feedback/progress-run/): mostrare un’attività lunga in background.
