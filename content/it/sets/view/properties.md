---
title: "Scheda del record"
description: "Come visualizzare e modificare i campi di un record nella scheda delle proprietà."
---

# Scheda del record

:badge[sf-view-properties]{variant=outline scheme=on-surface size=1/2} :badge[1.33.1]{variant=outline scheme=on-surface size=1/2}

La scheda delle proprietà rappresenta un solo oggetto, come un ordine, un prodotto, un profilo o le impostazioni del sito. I campi sono raggruppati in aree e le aree in sezioni. L’utente consulta la scheda e modifica un’intera area; l’applicazione salva le modifiche in un’unica operazione. Per più record usa [vista dei dati](/it/sets/view/table/).

**Componente del set `view`.** Il componente è distribuito con [SIMAI View](/it/sets/view/) (`simai/ui-view`, pacchetto npm `@simai-studio/view`) e usa la licenza [Pro](/it/sets/licence/). Le versioni dei componenti inclusi nella release si trovano in [Viste dei dati](/it/sets/view/#release-del-set).

## Esempio

:::example {id="smart-components/property-view/overview" label="Scheda della soluzione"}
:::

## Utilizzo

### Collegare un set

Dal set `view`, un elemento aggiunge una singola riga nello script del kernel (`data-sf-sets="view"` – vedi [Collegare un set](/it/sets/connect/)). I progetti che hanno adottato il vecchio pacchetto `pro`, lo includono nella loro copia, come descritto nella pagina [Pro](/it/pro/).

### Record e porta delle proprietà

L’applicazione possiede i dati. Markup identifica solo l’oggetto:  `record-id`  specifica l’oggetto da leggere e  `collection`  è il suo tipo nel vocabolario dell’applicazione. L’applicazione fornisce valori, revisioni, autorizzazioni ed endpoint tramite  `simai.property-view-port`. Cambiando  `record-id`  carica il nuovo oggetto e scarta lo stato dell’oggetto precedente.

La porta è un oggetto con  `version`,  `capabilities`  e un metodo  `raise(intent, payload, {signal})`  che restituisce la risposta dell’applicazione. Il componente accetta le versioni della porta  `1.0.0`  attraverso  `1.22.1`. Passa la porta a  `setHostPort`  o la fornisce in risposta a  `sf-host-port-request`, che si attiva alla connessione se non è impostata alcuna porta.

L’esempio sopra agisce come applicazione:  `record.load`  fornisce un record e  `group.save`  accetta campi modificati e restituisce la revisione successiva. Selezionare la matita accanto a un’area, modificare un valore e salvare. Il pannello rimane in modalità di modifica fino a quando non riceve la risposta.

### Funzionalità e richieste

`capabilities`  elenca i supporti dell’applicazione. Il componente mostra i controlli solo per le funzionalità supportate. Quando l’applicazione non dispone di una capacità, il campo corrispondente rimane di sola lettura.

| Intento | Funzionalità | Innesco | Risposta di `applied` |
|:---|:---|:---|:---|
| `record.load` | — | Alla connessione e quando  `record-id`  cambia | `{answer, record}` |
| `group.save` | — | Salvare un’area | Registra alla prossima revisione |
| `record.save` | — | Salvare l’intero oggetto in modalità  `edit` | Registra alla prossima revisione |
| `record.create` | — | Creazione di un oggetto in modalità  `create` | Crea record |
| `record.delete` | — | Eliminazione, se  `record.actions`  include  `record.delete` | Conferma di cancellazione |
| `field.options` | `field-options` | Un campo di riferimento apre la sua lista di candidati | Una pagina di opzioni |
| `field.upload` | `field-upload` | L’utente seleziona un file, un intento per file | File salvato |
| `record.open` | `record-open` | L’utente attiva un valore di riferimento | `{answer}` |
| `view.save`, `view.reset` | `view-settings` | L’utente modifica il layout o ripristina un livello | Layout alla nuova revisione |
| `view.profile`, `view.create`, `view.rename`, `view.delete` | `view-settings` | Gestione delle viste nominali | Registra attraverso la vista selezionata |

La risposta è un oggetto con il campo `answer`: `applied`, `conflict`, `refused` oppure `unavailable`. Durante il salvataggio `conflict` mantiene il testo inserito e mostra il messaggio dell’applicazione (o `conflict-text`). Con `refused` e la mappa `errors` gli errori compaiono accanto ai rispettivi campi. `unavailable` porta la scheda nello stato di errore. Quando la revisione del record è cambiata, l’applicazione può rifiutare il salvataggio con `refused` oppure `conflict`. La scheda accetta entrambi i formati, con il motivo `revision_moved` e la revisione corrente.

### Modalità di visualizzazione, modifica e creazione

La stessa superficie funziona per qualsiasi oggetto. I suoi controlli dipendono dalla modalità  `mode`  e dalle autorizzazioni nel record.

- `view`  visualizza l’oggetto senza modifica, un piè di pagina, eliminazione o personalizzazione del layout indipendentemente dalle autorizzazioni.
- `auto`  (predefinito) visualizza l’oggetto e offre le operazioni consentite: modifica se  `record.actions`  include  `record.edit`, azioni del ciclo di vita e livelli di visualizzazione scrivibili.
- `edit`  apre ogni area per la modifica e salva l’intero oggetto in un intento  `record.save`  contro una revisione.
- `create`:  `record.load`  in modalità  `create`  restituisce un oggetto vuoto organizzato in base al layout della raccolta. Tutti i campi sono aperti. Un intento  `record.create`  crea l’oggetto. Il componente quindi lo visualizza in modalità  `auto`. L’applicazione può passare alla pagina del nuovo oggetto.

L’annullamento nei modalità `edit` e `create` viene inviato da `sf-property-view-cancel`. La scheda sulla pagina memorizza l’input inserito. La barra (`panel`) non si chiude automaticamente: richiede di chiuderla allo stesso modo del ”X” e di `Escape`, tramite un evento `sf-property-view-close` con una causa `cancelled` e il numero di campi non salvati – e mantiene l’input finché l’applicazione non chiude la barra. Pertanto, la risposta ”no” dell’applicazione non perde nulla. Queste modalità richiedono la versione `1.12.0`.

L’esempio usa la modalità  `edit`. Tutte le aree sono aperte e Salva invia l’intero ordine in un intento  `record.save`.

:::example {id="smart-components/property-view/edit" label="Ordine in modalità modifica" preview=sandbox log="sf-property-view-state sf-property-view-cancel" log_console=true log_open=false}
:::

### Salvare un’area

Modificare e salvare un’intera area insieme. Un clic invia un intento  `group.save`  contro una revisione. Spostare la messa a fuoco o cambiare un singolo campo non lo invia. L’intento porta solo campi modificati e la revisione letta al momento del caricamento. L’applicazione confronta le revisioni.

```js
{
  record_id: 'record-00829e9f',
  collection: 'docs.demo_solutions',
  section: 'main',
  group: 'main',
  values: { title: 'Nuovo nome' },
  revision: 4
}
```

#### Salvataggio con conferma

Alcune applicazioni di salvataggio funzionano solo dopo la conferma, ad esempio un cambiamento che riguarda non solo l’oggetto specifico. In tal caso, rispondono al `group.save` o `save` con un rifiuto e la motivazione `confirm_required` e l’oggetto `confirm`: `summary` – che accadrà, in termini comprensibili, e `digest` – l’impronta specifica di questo salvataggio. Al momento non sono stati registrati ulteriori dati. Il componente mostra `summary` e conserva tutto ciò che l’utente ha inserito; dopo la conferma, ripete lo stesso salvataggio con `confirm`, pari a `digest`. L’applicazione confronta l’impronta con il salvataggio descritto e, se è obsoleto, chiede nuovamente, invece di applicarlo.

```js
// Risposta dell’applicazione al primo salvataggio
{ answer: 'refused', reason: 'confirm_required',
  confirm: { summary: 'Il tipo di contratto cambierà per 12 record', digest: 'c41f…' } }
```

Modificare il tipo di prodotto e salvare. La domanda richiede conferma prima di applicare la modifica.

:::example {id="smart-components/property-view/confirm" label="Salvataggio con conferma" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Struttura del record

```js
{
  record_id: 'record-00829e9f',
  collection: 'docs.demo_solutions',
  revision: 4,
  sections: [
    { key: 'main', label: 'Generale', groups: [
      { key: 'main', label: 'Informazioni principali', columns: 2, fields: [
        { key: 'title', label: 'Nome', propertyType: 'string', value: '…', width: 'half', required: true },
      ] },
    ] },
  ],
}
```

`sections`  è richiesto anche per una singola sezione. Viene visualizzata una singola sezione senza un elenco di sezioni. Un campo si estende per metà o per tutta l’area ( `width` ), e un’area utilizza una o due colonne ( `columns` ).  `propertyType`  determina il rendering indipendentemente dal nome del componente. Vedere  [Campi per tipo di proprietà](/it/guide/smart-components/field-renderers/)  per tipi di proprietà, valori e editor. Un campo multivalore ( `choices` ) avvolge le etichette in modalità di lettura, ogni opzione di controllo di un testo di dimensioni maggiori.

La sezione, l’area o il campo con `rare: true` sono nascosti finché non viene specificato `show-rare`; l’applicazione li visualizza sempre, quindi la visualizzazione dei campi speciali non richiede di ricaricare o modificare i valori. I campi con `hidden: true` non vengono visualizzati.

### Sezioni e layout

Utilizzare  `sections-as="list"`  per un elenco di sezioni accanto ai campi di una schermata di impostazioni con molte sezioni. Utilizzare  `sections-as="tabs"`  per le schede sopra i campi in un record con alcune sezioni. Su schermi stretti, una sezione si apre sul proprio schermo con un pulsante Indietro per tornare alla lista ( `back-label` ).

L’intestazione e il piè di pagina rimangono fissi. Scorre solo la sezione e le colonne del campo.

L’esempio mostra le sezioni come schede. Il campo appartamento sotto Consegna e l’area interna sotto Cronologia sono usati raramente. Selezionare Mostra campi usati raramente per rivelarli.

:::example {id="smart-components/property-view/sections" label="Sezioni in schede e campi poco usati" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Pannello accanto all’elenco

`panel`  visualizza la scheda in un pannello non modale accanto alla lista che l’ha aperta. L’elenco rimane visibile e interattivo.  `panel-label`  fornisce sia il titolo che il nome accessibile. Impostare la larghezza con  `panel-size`  ( `1/2`,  `1`,  `2`,  `full` ) o una lunghezza esatta in  `panel-width`.

La larghezza del pannello segue la scala prevista: 44, 52 e 64 caratteri rispettivamente per `1/2`, `1` e `2`. Tutto lo spazio è riservato ai campi. La colonna delle sezioni si aggiunge di lato: su uno schermo largo, il pannello `1` con colonna misura 416 + 240 px, lasciando 416 px ai campi. Se insieme supererebbero il 60% della finestra, le sezioni diventano schede sopra i campi e il pannello conserva la larghezza prevista. Il layout viene ricalcolato al ridimensionamento. Sul telefono il pannello occupa tutto lo schermo. La colonna delle sezioni non contiene mai una fila orizzontale di schede.

:::example {id="smart-components/property-view/record-panel" label="Pannello del record con sezioni" preview=sandbox log_console=true log_open=false}
:::

L’intestazione del pannello offre azioni consentite dall’applicazione.

- Chiudere emette  `sf-property-view-close`  con  `{reason, record_id, unsaved_fields}`. L’applicazione chiude il pannello (vedi Chiudere il pannello sottostante).
- La stella preferita emette  `sf-property-view-favourite`  con  `{record_id, collection, favourite}`. Si aggiorna quando l’applicazione imposta  `favourite`. Quando premuto, questo pulsante di commutazione ha uno sfondo primario morbido e un bordo sottile. La stella rimane delineata direttamente dopo il titolo del record a riga singola.
- Copia il link, disponibile quando il record ha  `address`, emette  `sf-property-view-address-copy`  con  `{address, url, copied, record_id}`.
- Apri su una pagina separata, disponibile con  `address`  e la capacità  `record-open`, emette  `sf-property-view-open-full`  con  `{address, record_id}`.
- Il delete è disponibile quando  `record.actions`  include  `record.delete`. Dopo la risposta, la carta emette  `sf-property-view-delete`  con  `{record_id, collection, revision, answer}`. L’applicazione decide se chiedere conferma. L’evento legacy  `sf-property-view-delete-record`  segue fino al 2026-12-01.

#### Chiudere il pannello

L’applicazione gestisce tutte le chiusure del pannello. Ogni percorso di uscita emette  `sf-property-view-close`  e  `reason`  identifica il trigger.

| `reason` | Quando |
|:---|:---|
| `close` | L’utente fa clic sul pulsante di chiusura nell’intestazione |
| `escape` | L’utente preme  `Escape`  senza calendario o elenco aperto nel pannello |
| `cancelled` | L’utente seleziona Annulla in modalità  `edit`  o  `create` |
| `deleted` | L’utente cancella il record dal menu del pannello |

`unsaved_fields` viene calcolato nello stesso modo qualunque sia il comando usato. Comprende i campi modificati e quelli iniziati ma non ancora completi, ad esempio la data scelta senza l’ora in un campo data e ora. Il campo che ha il focus trasmette prima il proprio valore, quindi viene considerata anche un’ora appena digitata. L’applicazione decide se chiedere «Chiudere? Le modifiche non verranno salvate».

```js
view.addEventListener('sf-property-view-close', async (event) => {
  const {unsaved_fields: unsaved} = event.detail;
  if (unsaved > 0 && !(await confirmClose())) return;
  view.remove();
});
```

Attivando un riferimento, si genera  `record.open`  ed emette  `sf-property-view-open`  con  `{field, value, answer}`. Le modifiche allo stato della carta (caricamento, pronto, modifica, errore) emettono  `sf-property-view-state`  con  `{state, message}`.

Chiudere il pannello con il pulsante di chiusura o  `Escape`. Il registro mostra il motivo e il numero di campi non salvati e la pagina nasconde il pannello.

:::example {id="smart-components/property-view/panel" label="Pannello dell’ordine e chiusura" preview=sandbox log="sf-property-view-close" log_console=true log_open=false}
:::

### Viste con nome

Ogni visualizzazione è un layout completo con un identificatore stabile. L’utente seleziona da un elenco piatto come Standard, Expert, Sales e Personal. I livelli condivisi e personali vengono risolti all’interno della visualizzazione selezionata. Il record include l’elenco delle visualizzazioni.

```js
view: {
  profiles: [
    {id: 'default', label: 'Standard', shared: true},
    {id: 'expert', label: 'Esperto', shared: true},
    {id: 'mine', label: 'Personale', shared: false}
  ],
  profile: 'default',
  layers: { … },
  editable: ['personal']
}
```

- La ridenominazione di una vista cambia solo la sua etichetta. Il suo ID e tutti i riferimenti rimangono validi.
- `shared`  identifica il proprietario. Tutti possono vedere le visualizzazioni condivise, mentre le visualizzazioni personali sono visibili solo ai loro proprietari.  `editable`  specifica chi può scrivere il livello condiviso.
- La visualizzazione selezionata è una preferenza per l’utente (porta 1.13.0). L’applicazione la memorizza per utente e raccolta e la utilizza per risposte  `record.load`  e  `record.open`  fino a quando l’utente non sceglie un’altra visualizzazione o la visualizzazione viene eliminata. Ricarica ripristina la selezione.
- Quando è disponibile una singola visualizzazione, il componente omette il selettore.
- L’ultima vista condivisa non può essere eliminata. Il componente nasconde Elimina e l’applicazione rifiuta una richiesta diretta.

Le seguenti decisioni sono al di fuori del componente.

- Vista predefinita: l’applicazione sceglie la vista iniziale o un fallback dopo l’eliminazione, ad esempio in base al gruppo dell’utente.
- Persistenza della selezione: l’applicazione memorizza la selezione dell’utente in modo che funzioni su tutti i browser.
- Visualizza eredità: ogni vista definisce il suo layout completo.

| Intento | Quando | Risposta all’applicazione |
|:---|:---|:---|
| `view.profile` | L’utente seleziona una visualizzazione diversa | Registrare letta attraverso quella visualizzazione. L’applicazione ricorda la selezione per utente e raccolta. |
| `view.create` | L’utente crea una vista | Registrare letta attraverso la nuova visualizzazione. L’applicazione assegna il suo ID. |
| `view.rename` | L’utente cambia l’etichetta | Registra con lo stesso ID di visualizzazione |
| `view.delete` | L’utente cancella una vista | Registra letta attraverso la nuova vista corrente |

L’esempio ha tre viste di prodotto condivise. Standard nasconde costi e fornitore, Sales mette il prezzo e le scorte al primo posto, e Expert mostra tutti i campi. Usa Personalizza vista per creare, rinominare o rimuovere visualizzazioni. Il registro mostra gli intenti risultanti.

:::example {id="smart-components/property-view/views" label="Viste della scheda prodotto" preview=sandbox log_console=true log_open=false}
:::

### Disposizione dei campi

Se l’applicazione dichiara  `view-settings`  e l’utente può scrivere almeno un livello, l’intestazione offre la visualizzazione Personalizza ( `configure-text` ).

- Trascinare i campi tra gruppi o in una sezione dell’elenco a sinistra. In un pannello ristretto in cui l’elenco di sezioni occupa la propria schermata, le mosse sono limitate ai gruppi.
- Riordinare i gruppi trascinando o usando Sposta in alto e Sposta in basso.
- Utilizzare i controlli accanto a gruppi e campi per aggiungere, rinominare o eliminare un’area o rimuovere un campo da una. Rinominare una sezione, modificare la sua icona o eliminarla per spostare le sue aree in una sezione rimanente.
- I campi assenti dalla vista appaiono sotto Non piazzati. La rimozione di un campo lo sposta e ne conserva il valore.
- Le impostazioni del campo impostano la larghezza del campo (completa o di mezza riga), il nome della visualizzazione in questa visualizzazione, modello e suggerimento.

Ogni modifica invia immediatamente  `view.save`  con il livello di destinazione (condiviso o personale) e la sua revisione. Terminato il layout, il componente viene ripristinato dall’inizio della sessione. Reset chiede conferma, quindi utilizza  `view.reset`  per rimuovere l’intero livello e rivelare il livello sottostante. Se un altro utente ha cambiato il livello, il componente ricarica il layout e segnala la modifica ( `view-conflict-text` ). I livelli di sola lettura sono disabilitati con un motivo dall’applicazione.

Nell’esempio, la visualizzazione condivisa del reparto nasconde il campo Avvocato ed è di sola lettura per l’utente corrente. Selezionare Personalizza visualizzazione per spostare un campo, rinominare un’area o spostare un campo su Non posizionato. Ogni modifica salva nel livello personale tramite  `view.save`. Ripristina rimuove quel livello.

:::example {id="smart-components/property-view/layout" label="Disposizione dei campi del contratto" preview=sandbox log_console=true log_open=false}
:::

### Campi basati su un repertorio

Un valore  `lookup`  proviene da una directory gestita dall’applicazione:  `{value, label}`, o da un elenco di valori con  `multiple`. Per una piccola directory,  `options`  fornisce opzioni con il campo per la selezione locale. Per una directory di grandi dimensioni, il campo lo identifica in  `source`. Il componente richiede opzioni tramite  `field.options`  con  `source`  e  `limit`. Le pagine dell’applicazione e cerca l’intera directory. Nella modalità di lettura viene visualizzato il campo senza etichette.

```js
{ key: 'region', label: 'Regione', propertyType: 'lookup', source: 'regions',
  value: { value: 'ru-tat', label: 'Toscana' } }
```

In questo esempio, il tipo di magazzino utilizza un breve elenco locale. Region utilizza una directory più grande con cinque opzioni per pagina dall’applicazione.

:::example {id="smart-components/property-view/lookup" label="Repertori locali e forniti dall’applicazione" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Campi condizionali

`when` stabilisce quando un campo è visibile, obbligatorio o abilitato. Le chiavi `visible`, `required` e `enabled` esprimono condizioni sui valori degli altri campi presenti nella scheda. Una condizione è `{field, op, value}` con gli operatori `eq`, `ne`, `in`, `not_in`, `empty` e `not_empty`. Puoi combinare le condizioni con `all`, `any` e `not`. Il componente le ricalcola durante la modifica. Un campo nascosto conserva il valore ma resta escluso dalla visualizzazione e dal salvataggio. `required` contrassegna il campo come obbligatorio: la validazione spetta ancora all’applicazione. `enabled: false` disabilita il campo come `readonly`.

```js
{ key: 'valid_until', label: 'Valido fino al', propertyType: 'date',
  when: {
    visible: { field: 'type', op: 'eq', value: 'framework' },
    required: { all: [
      { field: 'type', op: 'eq', value: 'framework' },
      { field: 'valid_until', op: 'empty' } ] } } }
```

Inizia a modificare e modificare il tipo di acquisto in Retail. Il numero del contratto e la data di scadenza scompaiono e il campo sconto viene disabilitato.

:::example {id="smart-components/property-view/when" label="Campi condizionali del contratto" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Suggerimenti dei campi

Il campo  `hint`  appare accanto alla sua etichetta come un  [sf-help-mark](/it/smart/feedback/help-mark/). Attiva il punto interrogativo con clic, tocco,  `Enter`  o Spazio per visualizzare il suggerimento e annunciarlo in una regione live educata. Il suggerimento è anche il nome accessibile del marchio, quindi i lettori di schermo annunciano lo stesso testo a fuoco. Il pacchetto carica automaticamente  `sf-help-mark`.

Selezionare ”?” accanto a un’etichetta di campo per leggere il suo suggerimento.

:::example {id="smart-components/property-view/hints" label="Suggerimenti nei campi delle impostazioni" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Data e ora

I campi `date`, `datetime` e `time` usano un solo controllo `sf-input-date` nella modalità corrispondente. In modalità `datetime`, inserisci insieme data e ora, ad esempio «15.11.2026 10:30». Nel calendario la riga dell’ora si trova sotto il selettore del giorno. La modalità `time` mostra solo il controllo dell’ora. Il nome accessibile viene dall’etichetta del campo.

L’applicazione fornisce il valore in ISO 8601. Se modifichi solo la data, l’ora e il fuso orario del record vengono preservati. Se modifichi l’ora, si conserva il fuso. Un nuovo valore senza fuso viene salvato senza fuso. I campi invariati o riportati al valore iniziale sono esclusi dal salvataggio. Il controllo emette solo valori completi. Un campo `datetime` con `readonly` è di sola lettura.

In lettura, SIMAI Framework usa `format-date` per visualizzare il valore nella lingua della pagina, a meno che l’applicazione non lo formatti con `formatFieldValue`. Modifica il periodo della promozione per vedere il campo unico per data e ora.

:::example {id="smart-components/property-view/datetime" label="Inizio e fine della promozione" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Etichette

Il componente utilizza il linguaggio di pagina per pulsanti, suggerimenti e stati. Sovraccaridili con attributi  `*-text`  e  `*-label`  come  `edit-text`,  `save-text`,  `empty-text`  e  `close-label`  dal riferimento sottostante, ad esempio per fornire una formulazione specifica del dominio.

## Accessibilità

- La scheda è una regione  `region`. Nominala con  `aria-label`. Per un pannello, usa  `panel-label`, che appare anche nell’intestazione in modo che gli utenti possano identificare il record attivo in una pila di pannelli.
- I campi e i pulsanti utilizzano controlli nativi e componenti intelligenti per bambini in ordine normale  `Tab`. Ogni campo ha un’etichetta visibile da  `label`. Il pannello rende l’etichetta e la passa a data, telefono e sì/no controlli tramite  `aria-label`  per evitare un’etichetta duplicata.
- Ricaricare il record preserva la messa a fuoco.
- Gli errori specifici del campo da un salvataggio rifiutato vengono visualizzati accanto ai campi. La barra delle azioni mostra il loro conteggio ( `errors-text` ).
- I controlli solo icone per chiudere, copiare il collegamento, Preferito e il menu ”...” hanno nomi accessibili nella lingua della pagina. Sovraccaridili con  `close-label`,  `copy-link-label`,  `favourite-label`  e  `menu-label`.

## Riferimento API

Questo riferimento proviene dal componente del pacchetto  `view`  manifesto nella versione  `view-576ff3348e33`, costruito contro la versione di Framework  `ui-da57c86bfa12`. Si aggiorna con ogni versione. Per correggere una descrizione, modificare il manifesto.

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `search-placeholder` corrisponde `searchPlaceholder`. La proprietà di `template` si chiama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-view-properties>` |
| Scopo | Visualizza un oggetto per sezione, gruppo e campo. Ogni campo utilizza i render del proprio tipo. I dati vengono inviati attraverso una porta apposita dell’applicazione. Un gruppo viene modificato e salvato come una revisione su richiesta. I candidati al campo di riferimento sono impaginati. Questo componente visualizza un oggetto e completa la visualizzazione dei dati, che visualizza una raccolta. |
| Contratto | `smart.view-properties`, versione  `1.33.1` |
| Distribuzione | `view`  pacchetto ( `SF_BOOT_CONFIG.packages.view` ) |
| [Ciclo di vita](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. L’API può cambiare tra le versioni. |
| [Stato di preparazione](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | `host-required` |
| Placeholder prima che lo script venga caricato | Il server scrive  `data-sf-skeleton="record"`  e rende il proprio scheletro mentre i dati vengono caricati (vedi  [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice) ). |

### Attributi

- `template`   `string`. Default:  `default`. Template per il rendering della vista.
- `root-class` — `string`. Svuotare per impostazione predefinita. Classi CSS personalizzate per l’elemento reso.
- `root-style` — `string`. Vuoto per impostazione predefinita. Stili personalizzati per l’elemento reso, ad esempio  `max-width: 20rem`.
- `add-field-text` — `string`. Elenca i campi che questo gruppo può accettare: quelli che non vengono inseriti da nessuna posizione, e quelli che si trovano in un altro gruppo.
- `add-group-text` — `string`. Descrive un pulsante che crea una nuova area alla fine del layout.
- `add-section-text` — `string`. Indica il pulsante che crea una nuova sezione.
- `back-label` — `string`. Pulsante Indietro da una sezione all’elenco delle sezioni su schermi stretti. Su ampie sezioni di schermi appaiono accanto ai gruppi.
- `cancel-configuring-text` — `string`. Etichetta per il pulsante che esce dalla modalità layout e ripristina il layout dall’inizio della sessione. Reimposta rimuove il livello.
- `cancel-name-text`   `string`. Nome del pulsante di chiusura che lascia il nome invariato.
- `cancel-text` — `string`. Descrizione dell’azione che annulla l’inserimento. Non ci sono registrazioni, quindi non c’è nulla da annullare.
- `changed-text` — `string`. Indicazione precedente al numero di campi modificati nella barra degli strumenti.
- `close-label` — `string`. Nome accessibile per il controllo di chiusura del pannello. Defaults alla lingua della pagina e può essere sovrascritto.
- `collection` — `string`. Vuoto per impostazione predefinita. Tipo di oggetto nel vocabolario dell’applicazione. Il componente lo passa indietro senza interpretarlo.
- `collection-icon` — `string`. Svuota per impostazione predefinita. Icona accanto al nome della raccolta, dal carattere dell’icona di Framework.
- `collection-label` — `string`. Vuoto per impostazione predefinita. Nome della raccolta su una riga separata sopra il titolo del record. La porta fornisce la chiave della raccolta. L’applicazione fornisce il nome leggibile qui.
- `configure-hint-narrow-text` — `string`. Viene visualizzato su una barra, mentre la presentazione viene configurata in una piccola area, dove l’elenco delle sezioni è uno schermo separato e il campo non può essere trascinato su di esso.
- `configure-hint-text` — `string`. Banner di modalità layout che spiega come funziona il trascinamento e che le modifiche si applicano immediatamente.
- `configure-text` — `string`. Pulsante che attiva la modalità di configurazione. Appare soltanto se l’applicazione supporta la configurazione della vista e l’utente può modificarne almeno un livello.
- `conflict-text` — `string`. Testo relativo a un conflitto quando l’applicazione non riesce a trasmettere il suo messaggio.
- `copy-link-label` — `string`. Nome accessibile della copia. Disponibile solo quando l’applicazione fornisce un URL.
- `delete-text`   `string`. Etichetta per il pulsante che richiede la cancellazione dei record. Disponibile solo se le azioni di registrazione includono  `record.delete`.
- `done-configuring-text` — `string`. Esce dalla modalità layout. Le modifiche sono già salvate, quindi non è richiesta alcuna conferma.
- `edit-text` — `string`. Etichetta che apre il gruppo di editing. Di default, mostra la parola presente nella lingua della pagina; l’attributo può essere sovrascritto.
- `empty-record-text`   `string`. Stato vuoto quando l’applicazione restituisce un record senza contenuto visibile. Senza di esso il frame vuoto può apparire come uno stato di caricamento.
- `empty-text` — `string`. Testo per un valore vuoto. Sovradimensiona il valore predefinito nella lingua della pagina.
- `errors-text` — `string`. Annotazione prima del numero di errori nei campi con cui l’applicazione ha rifiutato il salvataggio.
- `favourite`   `boolean`. Default:  `false`. Se questo record è un preferito dall’utente. La stella segnala il clic e gli aggiornamenti quando l’applicazione scrive indietro questo valore. L’applicazione persiste.
- `favourite-label` — `string`. Nome accessibile per la stella accanto al titolo del disco.
- `field-label-text` — `string`. Etichetta nelle impostazioni dei campi per il nome del campo in questa visualizzazione. La raccolta mantiene il nome originale, ripristinato al reset del livello.
- `field-settings-text` — `string`. Descrive la superficie con la sua larghezza, il modello e l’indicazione del bordo durante la creazione dell’interfaccia.
- `hidden-text` — `string`. Nasconde un elemento in questo livello. Disabilitato se un livello superiore lo nasconde già. L’applicazione specifica questo per elemento.
- `hide-rare-text` — `string`. Si propone di smettere nuovamente di trasmettere registrazioni rare.
- `hint-text`   `string`. Suggerimento memorizzato per il campo in questo livello.
- `in-this-group-text` — `string`. Intestazione nell’elenco Aggiungi campi per i campi già presenti in quest’area. Ogni posizione viene visualizzata una volta sopra i campi.
- `inherited-text`   `string`. Segna un valore ereditato dal pacchetto o dal tema. Poiché il record non ha override, anche le modifiche al sorgente cambiano questo valore.
- `link-copied-label` — `string`. Il nome del pulsante di copia è visualizzato, finché è presente un segno di spunta, ad esempio ”Copiato”. Successivamente, il pulsante torna alla sua forma normale.
- `menu-label` — `string`. Nome accessibile per il menu di intestazione ”...”.
- `move-down-text`   `string`. Sposta un gruppo in una posizione.
- `move-up-text` — `string`. Sposta il gruppo di una posizione in avanti all’interno del suo gruppo – per chi preferisce cliccare invece di trascinare.
- `new-group-title` — `string`. Il nome con cui viene creata una nuova area, finché l’utente non inserisce il proprio.
- `new-section-title` — `string`. Il nome con cui viene creato un nuovo sezione, fino a quando l’utente non inserisce il proprio.
- `no-match-text` — `string`. Messaggio visualizzato al posto dell’elenco quando nessun campo corrisponde alla ricerca.
- `open-full-label` — `string`. Nome accessibile per la pagina completa Apri. Disponibile solo se l’applicazione fornisce un URL.
- `panel`   `boolean`. Default:  `false`. Visualizzare il record in un pannello non modale accanto all’elenco di origine. L’elenco rimane visibile e interattivo.
- `panel-label`   `string`. Vuoto per impostazione predefinita. Registra titolo nell’intestazione del pannello e il suo nome accessibile. Un titolo visibile identifica il record, soprattutto in una pila di pannelli. L’intestazione completa con raccolta e stella preferita è configurata separatamente.
- `panel-size` — `string`, di default `2`, valori: `1/2`, `1`, `2`, `full`. Larghezza della barra: `1/2`, `1` e `2` – misure di riferimento per il testo 44, 52 e 64: barra 352, 416 e 512 px a densità standard, il suo contenuto all’interno dei bordi della barra – 320, 384 e 480; più ampio per le colonne di sezioni, dove le sezioni sono posizionate a sinistra; `full` – l’intero schermo; per la scheda di registrazione, di default 64.
- `size`   `string`. Default:  `1`. Valori:  `1`,  `1/2`. Dimensione del testo, etichette dei campi, intestazioni e pulsanti.  `1/2`  corrisponde alla dimensione della tabella  `1/2`.
- `mode`   `string`. Default:  `auto`. Valori:  `view`,  `auto`,  `edit`,  `create`. La visualizzazione visualizza l’oggetto senza modificare, piè di pagina, eliminazione o personalizzazione del layout indipendentemente dalle autorizzazioni. la modalità automatica offre tutte le azioni consentite dell’utente (registrare.edit, azioni del ciclo di vita, livelli scrivibili). la modifica apre tutti i gruppi per un record. salvare. creare carichi un record tramite autorizzazioni.
- `personal-layer-text` — `string`. Nome del livello visibile solo all’utente corrente. Appare tra le viste nominate insieme a Standard ed Expert, quindi usa un’etichetta che identifica la visualizzazione.
- `rare-text` — `string`. Indica accanto al nome un’annotazione che indica che l’elemento è contrassegnato come raro dalla collezione.
- `record-id` — `string`. Vuoto per impostazione predefinita. Oggetto da leggere. La modifica ricarica i dati tramite la porta e cancella lo stato dell’oggetto precedente.
- `remove-field-text`   `string`. Etichetta per rimuovere un campo da un’area. Il campo si sposta su Unplaced, dove può essere ripristinato.
- `remove-group-text`   `string`. Etichetta per rimuovere un’area. I suoi campi passano a Unplaced e rimangono disponibili.
- `remove-section-text` — `string`. Etichetta per rimuovere una sezione. Le sue aree si spostano su una sezione rimanente.
- `rename-text` — `string`. Identifica la matita accanto al nome dell’area o della sezione durante il layout dell’interfaccia, e al campo che essa apre.
- `reset-view-ask-text`   `string`. Conferma prima di reimpostare un livello. Reset rimuove ogni personalizzazione in quel livello e richiede conferma oltre un singolo clic accanto a Fatto.
- `reset-view-text`   `string`. Ripristina il livello selezionato nel layout sottostante.
- `save-name-text`   `string`. Nome del segno di spunta che salva il nome inserito nel livello.
- `save-text` — `string`. Etichetta per salvare il gruppo aperto. Una pressione salva una revisione.
- `section-icon-text` — `string`. Nome del selettore delle icone di sezione in modalità layout.
- `section-icons` — `string`, di default è vuoto. Le icone utilizzabili per contrassegnare la sezione sono nomi separati da spazi o virgole, ad esempio `star flag`. ”Vuoto” indica le 12 icone più utili; sostituisce quelle esistenti, non le aggiunge.
- `sections-as` — `string`, per impostazione predefinita `list`, valori: `list`, `tabs`.  Come vengono visualizzati i sezioni: in elenco accanto ai gruppi (sezioni a sinistra) – è comodo quando ci sono molte; o come una barra delle schede sopra – quando ci sono poche. La modalità predefinita dipende dalla posizione (a partire dalla versione 1.22.0): elenco nella barra laterale (`panel`); schede nella pagina; il valore registrato ha sempre la precedenza. La barra laterale con l’elenco è più ampia della colonna delle sezioni, quindi i campi mantengono la larghezza `panel-size`; la disposizione lì è verticale, la barra di dimensioni `full` mantiene la colonna, il telefono mostra l’elenco delle righe.
- `sections-label` — `string`. Nome accessibile dell’elenco delle sezioni. Sovradimensiona il valore predefinito nella lingua della pagina.
- `shared-layer-text` — `string`. Nome del livello visibile a tutti. Se un utente non può modificarlo, visualizzarlo come disabilitato con la ragione dell’applicazione.
- `show-rare`   `boolean`. Default:  `false`. Mostra sezioni, gruppi e campi contrassegnati di rado dall’applicazione. Questa opzione di visualizzazione non scrive dati e lascia invariati i valori.
- `show-rare-text` — `string`. Offerte per mostrare oggetti usati di rado. Disponibile solo per i record che ne contengono uno.
- `shown-text` — `string`. Testo del pulsante che mostra o nasconde la registrazione in questo livello.
- `unplaced-title` — `string`. Nome dell’area contenente i campi assegnati a nessun gruppo. Visibile solo in modalità layout.
- `variant-text`   `string`. Seleziona una variante di modello da quelle offerte dall’applicazione per questo campo.
- `view-conflict-text`   `string`. Messaggio mostrato quando un altro utente cambia il livello e il layout si ricarica.
- `view-denied-text` — `string`. Motivo di fallback per un livello di sola lettura quando l’applicazione non fornisce alcuna.
- `width-text`   `string`. Nome del pulsante che fa sì che il campo si protragga in una riga completa anziché in metà.
- `view-profile-label` — `string`. Nome accessibile per il selettore di visualizzazione con nome. Defaults to the page language.
- `add-view-text` — `string`. Testo del pulsante che salva la disposizione corrente come un nuovo preset. Vuoto – in lingua della pagina.
- `new-view-text`   `string`. Nome iniziale di una nuova visualizzazione. Il nome si apre immediatamente per la modifica in modo che possa essere distinto dalle visualizzazioni esistenti.
- `delete-view-text` — `string`. Nome accessibile per il pulsante Elimina vista.
- `last-shared-view-text` — `string`. Motivo mostrato sul pulsante Elimina disabilitato per l’ultima vista condivisa. Gli utenti senza visualizzazioni personali hanno bisogno di una vista condivisa.
- `full`   `boolean`. Default:  `false`. Visualizza il record come pagina, con il pannello in linea (component.json settings.full).
- `open`   `boolean`. Default:  `true`. Il pannello è visibile mentre è aperto e mostrato.  `open=false`  o  `hidden`  chiude il cassetto e lo rimuove dalla pila, o lo riporta indietro (component.json settings.open, simai/ui-pro — 4).
- `edit` — `string`, per impostazione predefinita `group+quick`, valori: `group`, `group+quick`, `none`. Per quanto riguarda la modalità di inserimento: `group` — per gruppo separatamente, con il relativo pulsante ”Salva”; `group+quick` (predefinito, dove è possibile modificare la registrazione) — più un breve campo (una selezione, data, ora, sì/no, persona, numero; il campo può dire da solo ciò tramite `quick`) nella finestra del suo valore, come una cella di tabella, viene salvato come `group.save` con quel singolo valore, la stessa revisione e conferma; `none` — solo lettura. ”Modifica tutto” nel ”⋯” apre tutte le categorie contemporaneamente.
- `history`   `string`. Default:  `auto`. Valori:  `auto`,  `off`. Cronologia dei cambiamenti di record.  `auto`  offre la cronologia quando l’host gestisce  `record.history`  (capacità  `record-history` ). Selezionare ” — — Modifica cronologia” per aprirlo un livello più profondo nello stesso pannello. Su uno schermo intero di almeno 80rem di larghezza ha una colonna dedicata.  `off`  non offre mai la cronologia.
- `modal`   `string`. Default:  `auto`. Valori:  `auto`,  `true`. Posizionamento del pannello. Da 64rem,  `auto`  lo posiziona accanto alla lista ( `sf-drawer`  nella dock, elenco contrassegnato con  `data-sf-drawer-dock-host` ). L’elenco rimane attivo e altri record aperti nello stesso pannello. Su schermi e telefoni più stretti si apre su uno sfondo.  `true`  utilizza sempre uno sfondo.
- `aria-label` — `string`. Vuoto per impostazione predefinita.

### Proprietà nel documento di layout

Un nodo  `smart.view-properties`  in un  [documento di layout](/it/guide/layouts/building/smart-component/)  ( `simai.composition.document.v1` ) accetta quanto segue:

- Proprietà: `template`, `add-field-text`, `add-group-text`, `add-section-text`, `back-label`, `cancel-configuring-text`, `cancel-name-text`, `cancel-text`, `changed-text`, `close-label`, `collection`, `collection-icon`, `collection-label`, `configure-hint-narrow-text`, `configure-hint-text`, `configure-text`, `conflict-text`, `copy-link-label`, `delete-text`, `done-configuring-text`, `edit-text`, `empty-record-text`, `empty-text`, `errors-text`, `favourite`, `favourite-label`, `field-label-text`, `field-settings-text`, `hidden-text`, `hide-rare-text`, `hint-text`, `in-this-group-text`, `inherited-text`, `link-copied-label`, `menu-label`, `move-down-text`, `move-up-text`, `new-group-title`, `new-section-title`, `no-match-text`, `open-full-label`, `panel`, `panel-label`, `panel-size`, `size`, `mode`, `panel-width`, `personal-layer-text`, `rare-text`, `record-id`, `remove-field-text`, `remove-group-text`, `remove-section-text`, `rename-text`, `reset-view-ask-text`, `reset-view-text`, `save-name-text`, `save-text`, `section-icon-text`, `section-icons`, `sections-as`, `sections-label`, `shared-layer-text`, `show-rare`, `show-rare-text`, `shown-text`, `unplaced-hint-text`, `unplaced-title`, `variant-text`, `view-conflict-text`, `view-denied-text`, `width-text`, `view-profile-label`, `add-view-text`, `new-view-text`, `delete-view-text`, `last-shared-view-text`, `full`, `open`, `edit`, `history`, `modal`, `aria-label`.

Utilizzare gli stessi valori e tipi degli attributi corrispondenti. Fornire stringhe come stringhe, ad esempio  `"size": "1"`. Un numero come  `1`  viene rifiutato con  `schema_enum`  o  `schema_type`. Usare  `true`  o  `false`  per i booleani.

### Metodi

- `refresh()` — Restituisce  `object`. L’azione di aggiornamento.
- `load(args?: object|string)` — Restituisce  `object`. Ricarica l’oggetto attraverso la porta.
- `editGroup(args: object)` — Restituisce  `object`. Apre un gruppo per la modifica.
- `cancelEdit()` — Restituisce  `object`. Chiude il gruppo aperto e scarta la sua bozza senza salvare.
- `saveGroup(args?: object)` — Restituisce  `object`. Salva i campi modificati del gruppo aperto in una revisione.
- `selectSection(args: object|string)` — Restituisce  `object`. Apre una sezione.
- `closePanel(args?: object|string)` — Restituisce  `object`. Richiede la chiusura del pannello. L’applicazione decide se chiuderlo.
- `copyAddress()` — Restituisce  `object`. Copia l’URL fornito dall’applicazione e riporta se il browser lo ha consentito.
- `openFullPage()` — Restituisce  `object`. Richieste di apertura dell’oggetto in una pagina separata.
- `confirmSave()` — Restituisce  `object`. Ripeti un salvataggio dopo la conferma con l’impronta digitale fornita dall’applicazione (porta 1.14.0).
- `cancelConfirmation()` — Restituisce  `object`. Restituisce da una conferma richiesta per la modifica, conservando ogni valore di bozza e non inviando nulla.
- `openHistory()` — Restituisce  `object`. Apre la cronologia dei record di un livello più in profondità nel pannello. Restituisce  `unavailable`  se l’host non gestisce  `record.history`.
- `editField(args: object)` — Restituisce  `object`. Modifica un campo. Un campo breve apre un popover accanto al suo valore. Qualsiasi altro campo apre il suo gruppo e riceve messa a fuoco.
- `step(args: object)` — Restituisce  `object`. Richiede il record successivo o precedente nella vista ( `sf-view-properties-step` ). Prompt prima se c’è un input non salvato.
- `setHostPort(host: object)` — Restituisce  `object`. Collega un adattatore per applicazioni che fornisce  `raise(intent, payload, {signal})`,  `version`  e  `capabilities`.
- `changeField(field: object, value: any)` — Restituisce  `object`. Registra un cambiamento di campo.  `undefined`  lo ripristina in modo che un salvataggio ometta quel campo. Chiamato dal modello di modifica e non necessario per il codice dell’applicazione.
- `getFieldOptionsPage(field: object)` — Restituisce  `object`   `null`. L’ultima pagina dei candidati restituiti dalla domanda per un campo.
- `getFieldOptionSearch(field: object)` — Restituisce  `string`. Testo inserito nel selettore di un campo.
- `setFieldOptionSearch(field: object, text: string)` — Restituisce  `object`. Memorizza il testo di input senza contattare l’applicazione.
- `loadFieldOptions(field: object, options?: object)` — Restituisce  `object`. Richiede una pagina di candidati per un campo.
- `getFieldUploads(field: object)` — Restituisce  `array`. I file attualmente caricati per un campo nel formato  sf-file-upload  si legge.
- `startFieldUpload(field: object, items: array)` — Restituisce  `object`. Passa i file selezionati all’applicazione, un intento per file.
- `retryFieldUpload(field: object, index: number)` — Restituisce  `object`. Ritira un upload per un file non riuscito.
- `openReference(field: object, value: any)` — Restituisce  `object`. Richieste di apertura del riferimento attivato dall’utente.

### Eventi

Tutti gli eventi vengono attivati sull’elemento e sulla bolla. Vedere  [Nomi e vocabolario comune](/it/guide/smart-components/names/)  per i verbi utilizzati nei nomi degli eventi. Gli eventi degli elementi di base condivisi sono elencati in  [Modello del componente → Interfaccia di base](/it/guide/smart-components/model/#interfaccia-di-base).

- `sf-view-properties-close`   `detail`:  `{ reason: "close" | "escape" | "outside" | "cancelled" | "deleted" | "api", record_id: any, unsaved_fields: array, asked: boolean }`. Il pannello richiede la chiusura tramite Close, Esc, lo sfondo o Annulla, segnalando quanti valori di campo modificati o incompleti sarebbero persi. Dal 1.18.0 la scheda richiede l’input non salvato.  `asked`  è  `true`  se l’utente ha già scelto Close senza salvare, quindi l’host può saltare una seconda richiesta.
- `sf-view-properties-open-full`   `detail`:  `{ id: any, address: string, record_id: any }`. L’utente ha richiesto l’oggetto in una pagina completa all’URL fornito dall’applicazione.
- `sf-view-properties-saved`   `detail`:  `{ id: any, revision?: string }`. Notifica dopo un salvataggio riuscito ( `group.save`  o  `record.save` ):  `{id, revision}`.
- `sf-view-properties-failed` — `detail`: `{ reason: string, message?: string }`. Segnala che non è stato possibile leggere il record. `{reason, message}` contiene il codice dell’applicazione (record-unknown per un collegamento obsoleto) e il messaggio corrispondente.
- `sf-view-properties-open` — `detail`: `{ field: string, value: object, answer: string }`. È stata richiesta l’apertura di un record correlato. Vocabolario nella sezione 5 di `open`: `{field, value, answer}`. Il nome precedente `sf-property-view-open-record` viene emesso una volta fino al 1° gennaio 2027 (aliases.json).
- `sf-view-properties-delete` — `detail`: `{ collection: string, revision: string, answer: string, record_id: any }`. La richiesta di eliminazione del record ha ricevuto risposta. Vocabolario nella sezione 5 di `delete`: `{record_id, collection, revision, answer}`. Il nome precedente `sf-property-view-delete-record` viene emesso una volta fino al 1° gennaio 2027 (aliases.json).
- `sf-view-properties-created`   `detail`:  `{ collection: string|null, record_id: any }`. La forma di creazione ha creato un oggetto. L’applicazione può navigare verso di esso. Il componente mostra il nuovo oggetto in modalità automatica.
- `sf-view-properties-cancel`   `detail`:  `{ mode: "auto" | "edit" | "create", scope?: any, section?: string, group?: string }`. L’editing è stato annullato e l’input scartato. Un modulo completo ( `edit`,  `create` ) omette  `scope`. L’applicazione decide cosa succede dopo, ad esempio chiudendo il pannello. La cancellazione di un singolo gruppo include  `scope`   `group`  con la sua sezione e il gruppo in modo che l’applicazione possa tenere traccia delle modifiche scartate.
- `sf-view-properties-state` — `detail`: `{ state: string, message: string }`.
- `sf-view-properties-address-copy` — — Nessun payload. L’URL della finestra è stato copiato o il browser ha negato l’accesso agli appunti.
- `sf-view-properties-favourite`   `detail`:  `{ collection: string|null, favourite: boolean, record_id: any }`. L’utente ha selezionato la stella. Segnala il record, la raccolta e lo stato richiesto. Il componente attende che l’applicazione scriva di nuovo il preferito.
- `sf-view-properties-step` — `detail`: `{ direction: "next" | "previous", record_id: any, next_record_id: any }`. Alt+↓ / Alt+↑ (o `step()`) richiede la successiva o la precedente voce del tipo da cui è stata aperta la barra. L’host che dichiara `record-neighbours` chiama il vicino alla sua visualizzazione corrente (`record.neighbours {record_id, collection}` con risposta `{listed, previous: {record_id}, next: {record_id}}`): l’evento lo presenta come `next_record_id`, e la scheda lo apre se la pagina ha annullato l’evento. Altrimenti, la scheda apre il vicino (`recordBeside` in `sf-view`) nella stessa barra in base al suo `record-id`. Se gli input non sono stati salvati, la scheda chiede prima.
- `sf-view-properties-history`   `detail`:  `{ record_id: any }`. Il livello di cronologia si è aperto. La scheda legge la cronologia tramite la porta ( `record.history` ). L’evento notifica la pagina.
- `sf-view-properties-structure`   `detail`:  `{ collection: string|null, section: string|null, group: string|null }`. Il nuovo campo in modalità layout richiede una modifica alla struttura dei dati. La scheda fornisce la raccolta e il posizionamento e l’host apre l’editor di campo del proprietario dei dati.
- `sf-host-port-request`   `detail`:  `{ component?: object, context?: object }`. Richiede la porta dell’applicazione una volta per connessione mentre l’elemento non ne ha. Si applica a tutti i componenti che accettano  `setHostPort`. Chiama  `setHostPort`  sul bersaglio dell’evento immediatamente o successivamente per rispondere.

### Accessibilità

- Ruolo: regione ( `region` ).
- Nome accessibile: obbligatorio.
- Chiavi: controlli di modulo standard e componenti nidificati.
- Focus: il ricaricamento preserva la messa a fuoco.

### Markup minimo

```html
<sf-view-properties collection="storage" record-id="42" aria-label="Sintassi"></sf-view-properties>
```

### Origine

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-properties`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-properties/rule.js#name=cl-view-properties`

## Vedi anche

- [Vista dei dati](/it/sets/view/table/) — — La collezione che apre una scheda di registrazione.
- [Menu di amministrazione](/it/sets/admin/admin-menu/) — — Navigazione amministrativa dal set  `admin`.
