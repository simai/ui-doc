---
title: "Elementi da verificare"
description: "Elenca i problemi per gravità e presenta per ciascuno lo stato, una descrizione e un’azione."
---

# Elementi da verificare

:badge[sf-list-attention]{variant=outline scheme=on-surface size=1/2} :badge[1.4.5]{variant=outline scheme=on-surface size=1/2}

Usa questo elenco in una panoramica per segnalare problemi che richiedono un intervento: stato del server, controlli del sito, errori di importazione o migrazione, preparazione di un aggiornamento, integrità degli archivi o errori di un modulo. L’intestazione riepiloga il numero di problemi. Ogni riga presenta stato, titolo, descrizione e un’azione; i problemi più gravi compaiono per primi. Puoi nascondere l’intero elenco quando è vuoto con `empty="none"`.

Per un problema urgente visibile su tutte le pagine usa la [barra degli avvisi](/it/smart/feedback/alert-bar/). Per un singolo messaggio nel flusso della pagina usa un [avviso](/it/smart/feedback/alert/).

## Esempio

:::example {id="smart-components/list-attention/overview" label="Stato del server" preview=sandbox log_console=true log_open=false}
:::

## Markup

Passa i problemi nella proprietà `items` o in un blocco JSON generato dal server. Inserisci il componente direttamente nella pagina: ha già una cornice e, con `empty="none"`, scompare quando non ci sono problemi.

```html
<sf-list-attention label="Stato del server">
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "down", "status": "error", "title": "shop.example non risponde",
       "text": "Da 12 minuti, codice 502", "action": {"label": "Riavvia", "event": "restart"}},
      {"id": "cert", "status": "warning", "title": "Il certificato scade tra 6 giorni",
       "action": {"label": "Rinnova", "href": "/sites/stoviglie/ssl/"}}
    ]}
  </script>
</sf-list-attention>
```

Ogni voce accetta questi campi:

| Campo | | Significato |
|:---|:---|:---|
| `id` | Obbligatorio | Identificatore assegnato dall’applicazione, incluso negli eventi. |
| `title` | Obbligatorio | Breve descrizione del problema. |
| `status` | | `error`, `warning`, `info` o `success`. Il componente interpreta `danger` come `error` e i valori sconosciuti come `info`. |
| `text` | | Riga di dettagli sotto il titolo. |
| `action` | | `{label, href}` crea un link; `{label, event}` crea un pulsante che emette un evento. |

Il componente ignora le voci prive di `id` o `title`. Ordina, conta e visualizza i problemi. Spetta all’applicazione eseguire i controlli e le azioni e riassegnare l’elenco quando un problema compare o si risolve.

## Varianti

### Intestazione

`label`, `heading-level` • predefiniti: «Richiede attenzione», livello `3` • [attributi](#attributi)

Imposta il titolo con `label`; accanto vengono visualizzati i conteggi. In italiano il titolo predefinito è «Richiede attenzione». Con `heading-level` scegli il livello del titolo nella pagina, da `2` a `6`.

:::example {id="smart-components/list-attention/heading" label="Titolo predefinito e titolo personalizzato" preview=sandbox}
:::

### Densità

`data-sf-density` sul contenitore • [densità](/it/guide/size-and-type/density/)

L’elenco eredita la densità del contenitore. Usa quella normale nella colonna principale della pagina. In una barra laterale o un riepilogo puoi impostare `data-sf-density="compact"` sul contenitore: testo, icona, pulsante di azione e riga si ridimensionano insieme ai componenti adiacenti.

:::example {id="smart-components/list-attention/sizes" label="Densità normale e compatta" preview=sandbox}
:::

## Stati

### Nessun problema

`empty`, `empty-text` • predefinito: `line` • [attributi](#attributi)

Con `empty="none"` l’elenco vuoto scompare. Con `empty="line"` mostra una riga discreta con un segno di spunta e il testo «Tutto a posto» o la dicitura indicata in `empty-text`.

:::example {id="smart-components/list-attention/empty" label="Nessun problema" preview=sandbox}
:::

## Comportamento

### Ordine

L’elenco mostra prima gli errori, poi gli avvisi, le informazioni e i problemi risolti. A parità di gravità vengono prima i problemi più vecchi provvisti di `since`, poi le altre voci nell’ordine fornito dall’applicazione. L’attributo `data-status` dell’elemento espone lo stato più grave visualizzato; `data-empty` indica se l’elenco è vuoto.

Nelle colonne più strette di 360 px l’azione passa sotto il testo.

### Azioni ed eventi

Un clic sul link di azione emette `sf-list-attention-navigate` con `{id, status, href}`. Un router può annullare la richiesta e gestire la navigazione. Altrimenti il browser segue `href`. Un clic con un modificatore o con il pulsante centrale mantiene il comportamento normale del browser senza emettere la richiesta.

Un clic sul pulsante di azione emette `sf-list-attention-apply` con `{action, scope, ids, id, status}`: `action` corrisponde al campo `event` dell’azione, `scope` vale `entry` e `ids` contiene `[id]`. L’applicazione esegue l’azione e riassegna l’elenco. Nell’esempio iniziale le richieste dei due link finiscono nel registro senza cambiare pagina e «Riavvia» rimuove il problema dall’elenco.

```js
const list = document.querySelector('sf-list-attention');
list.addEventListener('sf-list-attention-apply', async (event) => {
  await restartSite(event.detail.id);
  list.items = await loadProblems();
});
```

## Accessibilità

- Il componente è una regione della pagina identificata dal titolo. Le voci formano un elenco.
- Il lettore di schermo annuncia lo stato prima del titolo, per esempio «Errore: …». Lo stato è riconoscibile anche senza l’icona.
- Con `Tab` si raggiungono le azioni in ordine. `Invio` apre un link; `Invio` o la barra spaziatrice attivano un pulsante.
- L’elenco lascia il focus dov’è e non annuncia automaticamente i nuovi problemi. L’applicazione può annunciarli quando è necessario.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `label` | stringa | — | — | Titolo dell’elenco. Il predefinito italiano è «Richiede attenzione». I badge adiacenti riepilogano i problemi per gravità. |
| `heading-level` | intero | `3` | da 2 a 6 | Livello del titolo nella struttura della pagina. |
| `frame` | stringa | `card` | `card`, `none` | Con `card` il componente disegna una scheda con bordo sottile, angoli arrotondati, intestazione e piè di scheda. Con `none` le righe si allineano al testo della pagina senza cornice. |
| `triage` | booleano | falso | — | Aggiunge a ogni problema un menu «⋯» con «Posticipa di un giorno», «Posticipa di una settimana» e, se consentito, «Non ricordarmelo più». La scelta invia `snooze {id, until}` o `dismiss {id}` e nasconde la voce. La notifica offre «Annulla», che emette `undo`. Anche senza questa opzione una voce con `help` ha un menu con «Informazioni su questo controllo». |
| `dismissible` | booleano | falso | — | Autorizza il comando «Non ricordarmelo più». Solo la pagina può concedere il permesso; `dismissible: false` su una voce lo revoca per quella voce. Impostarlo a `true` sulla singola voce non conferisce il permesso. |
| `checked-at` | stringa | vuoto | — | Ora dell’ultimo controllo, come data e ora ISO o millisecondi. Nel piè di scheda compare per esempio «Controllato 5 min fa», «alle 14:05» o «il 9 novembre alle 14:05», con il pulsante «Ricontrolla» che emette `recheck`. Nell’elenco vuoto il riepilogo inizia con «Tutto a posto · controllato …». |
| `limit` | intero | `5` | da 0 | Numero massimo di righe visibili. Le altre si raggiungono con «Tutti i problemi (N)» (`more-href`) o si espandono con «Mostra tutto (N)». Il valore `0` mostra tutte le righe, come la vista raggruppata. |
| `more-href` | stringa | vuoto | — | Indirizzo della pagina di tutti i problemi. Il link «Tutti i problemi (N)» nel piè di scheda emette la richiesta annullabile `all {href}`. |
| `group` | stringa | `none` | `none`, `severity` | Con `severity` ogni livello ha un gruppo espandibile. I gruppi «Errori», «Avvisi» e «Suggerimenti» sono aperti; «Superati» è chiuso. Una colonna allineata mostra quanti oggetti sono interessati. L’ora del controllo compare nell’intestazione. |
| `empty` | stringa | `line` | `none`, `line` | Con `line` mostra intestazione, segno di spunta e testo di `empty-text`. Se presente, `checked-at` aggiunge l’indicazione «· controllato …» e il pulsante «Ricontrolla». Con `none` il componente non occupa spazio. |
| `empty-text` | stringa | — | — | Dicitura della riga con `empty="line"`. In italiano il testo predefinito è «Tutto a posto». |
| `items` | elenco | `[]` | — | Elenco di oggetti `{id, status, title, text?, object?: {label, href?}, since?, source?, affected?, help?, dismissible?, action?}`. In `status` indica `error`, `warning`, `info` o `success`. L’oggetto `action` accetta `{label, href}` o `{label, event}`. Il campo `object` indica l’oggetto interessato e può avere un link; `since` indica quando il problema è iniziato (data e ora ISO o millisecondi) e la riga ne mostra la durata. Con `source` indichi il controllo o la sezione di origine; con `affected` il numero di oggetti interessati, visibile nella vista raggruppata. Il link `help` compare nel menu «⋯». Con `dismissible: false` puoi revocare per la singola voce il permesso di nascondere il promemoria concesso dall’applicazione. Passa l’elenco nella proprietà o nel blocco JSON del server e riassegnalo alla comparsa o risoluzione di un problema. Le voci sono ordinate per gravità; a parità di stato vengono prima le più vecchie con `since`, poi le altre nell’ordine fornito. Le voci senza `id` o `title` vengono ignorate. Uno stato sconosciuto viene interpretato come `info`. |
| `passed` | elenco | `[]` | — | Controlli superati, come stringhe o oggetti `{id?, title, text?}`. In modalità raggruppata compaiono nel gruppo chiuso «Superati» dopo i problemi. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

Il componente non espone metodi pubblici.

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-list-attention-navigate` | `{ id: string, status: string, href: string, part: string }` | Clic su un link di azione (`part: "action"`), dell’oggetto (`object`) o di approfondimento nel menu (`help`). La richiesta include identificatore e indirizzo. Un router può annullarla per gestire la navigazione. Altrimenti il browser segue `href`. I clic con modificatore o pulsante centrale mantengono il comportamento del browser. |
| `sf-list-attention-apply` | `{ action: string, scope: string, ids: array, id: string, status: string }` | Clic sull’azione senza `href`. Il campo `action` corrisponde a `event` dell’azione e `ids` contiene l’identificatore della voce. L’applicazione esegue l’azione, per esempio riavvia un processo o apre una finestra, e aggiorna l’elenco. |
| `sf-list-attention-snooze` | `{ id: string, until: string }` | Scelta di un rinvio di un giorno o una settimana. Il campo `until` contiene la scadenza in formato ISO. Se la richiesta viene annullata, la voce resta presente. Altrimenti scompare e una notifica offre «Annulla». L’applicazione conserva la scadenza e nasconde la voce fino a quel momento. |
| `sf-list-attention-dismiss` | `{ id: string }` | Scelta di «Non ricordarmelo più», disponibile con il permesso `dismissible`. Annullando la richiesta la voce resta presente. Altrimenti viene nascosta e compare una notifica con «Annulla». L’applicazione conserva la preferenza. |
| `sf-list-attention-undo` | `{ id: string, action: string }` | Clic su «Annulla» nella notifica di rinvio o rimozione: `action` vale `snooze` o `dismiss`. La voce ritorna nell’elenco e l’applicazione cancella la preferenza salvata. |
| `sf-list-attention-recheck` | oggetto vuoto | Clic su «Ricontrolla», visibile con `checked-at`. L’applicazione ripete i controlli e riassegna `items` e `checked-at`. |
| `sf-list-attention-all` | `{ href: string }` | Clic su «Tutti i problemi (N)». Con `more-href` il comando è un link e invia prima la richiesta annullabile dal router. Senza link, «Mostra tutto (N)» espande tutte le righe se la richiesta non viene annullata. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-list-attention>`, contratto `smart.list-attention`, versione `1.4.5` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Regione con nome assegnato dal componente. Con Tab si raggiungono link dell’oggetto, azione e menu «⋯» di ogni voce, poi «Ricontrolla» e «Tutti i problemi». Invio segue un link; Invio o la barra spaziatrice attivano un pulsante. Nel menu le frecce spostano la selezione, Invio la conferma ed Esc chiude il menu e ripristina il focus. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/list-attention` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-list-attention` |

## Vedi anche

- [Barra degli avvisi](/it/smart/feedback/alert-bar/) — segnala sopra l’intestazione un problema che richiede un intervento immediato.
- [Avviso](/it/smart/feedback/alert/) — messaggio nel flusso della pagina.
- [Stato vuoto](/it/smart/feedback/empty-state/) — spiega perché mancano i dati.
- Ricetta: [Panoramica con riquadri](/it/recipes/notify/dashboard/).
