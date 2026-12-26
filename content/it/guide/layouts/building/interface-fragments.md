---
title: "Frammenti di interfaccia"
description: "Un frammento di interfaccia è un componente smart composito collocato in un’area della pagina identificata da un nome. Il suo descrittore dichiara aree, porte, requisiti di accesso, chiavi dell’URL e limiti di risorse."
---

# Frammenti di interfaccia

Assembla una pagina applicativa usando **frammenti**, per esempio un elenco di file, un albero di cartelle, un contatore di notifiche o la scheda di un record. Ogni frammento è un componente smart composito collocato in un’area identificata da un nome, come `content`. Comunica con l’applicazione tramite una sola porta host e con i componenti vicini tramite le porte di composizione pubblicate. Il suo ruolo è distinto da quello di una pagina, di un modello, di un file incluso sul server con comportamento proprio o di un [Frammento Recipe](/it/guide/layouts/building/recipe-templates-and-variants/#terminologia-del-recipe), che è una parte riutilizzabile di un piano di generazione. Lo standard per i frammenti di interfaccia è [`simai.interface-fragment`](/it/guide/standards/map/#frammento-di-interfaccia-simai-interface-fragment) 1.0.2.

## Come comunicano i frammenti

I frammenti operano in modo indipendente:

- Un frammento non chiama mai i metodi di un altro frammento, accende la sua porta ospite, o lo cerca nel DOM.
- Un frammento invia valori attraverso le uscite pubblicate e riceve valori attraverso i suoi ingressi dichiarati.
- La pagina definisce uno `layout.scope`. I suoi frammenti servono come endpoint, e la pagina dichiara le rotte tra le loro porte.
- Ogni percorso collega due endpoint esistenti con [tipi di valore](/it/guide/layouts/reference/value-types/).

Il valore instradato identifica cosa è cambiato e dove. Il frammento destinatario carica i propri dati. Per esempio, un elenco di file emette `files-moved` con gli ID dei file e le informazioni sulle cartelle. L’albero riceve il valore e ricarica le cartelle interessate tramite la propria porta host, con i propri permessi. Gli effetti segnalati dall’applicazione raggiungono i frammenti tramite lo stesso instradamento, attraverso [host della pagina](#host-della-pagina).

```json
{
  "id": "files-page",
  "type": "layout.scope",
  "props": {"routes": [
    {"id": "moved-to-tree",
     "from": {"endpoint": "files", "port": "moved"},
     "to": {"endpoint": "folders", "port": "moved"}}
  ]}
}
```

## Host della pagina

Nella risposta della porta, l’applicazione può segnalare gli **effetti** (`effects`), ossia le altre modifiche prodotte da un intento. Per esempio, spostare dei file può influire sull’elenco dei file, sull’albero delle cartelle e sul contatore. L’elemento `<sf-page-host>` pubblica gli effetti. È un endpoint di `layout.scope` con sole uscite, una per ogni tipo di valore della pagina. Ciascuna uscita usa il nome del tipo senza versione (`record-changed`, `record-removed`, `collection-changed`, `files-moved`, `counter`, `navigation` o `preference-changed`). Le route della pagina trasmettono gli effetti ai frammenti.

```html
<sf-composition-scope data-sf-routes='[{"id": "files-refresh",
    "from": {"endpoint": "host", "port": "collection-changed", "value": "collection-changed.v1"},
    "to": {"endpoint": "files", "port": "changed", "value": "collection-changed"}}]'>
  <sf-page-host data-sf-endpoint="host"></sf-page-host>
  <sf-fragment data-sf-fragment="shop.file-list">
    <shop-file-list data-sf-endpoint="files"></shop-file-list>
  </sf-fragment>
</sf-composition-scope>
```

L’esempio mostra il markup che normalmente il server genera da un Document di composizione. L’elemento `<sf-page-host>` è nascosto e non ha ingressi. Ogni estremo della route usa il nome del tipo dichiarato dalla porta. Le uscite dell’host usano etichette precedenti come `collection-changed.v1`, mentre l’elenco dei file dichiara il nome senza versione. I due nomi identificano lo stesso [stesso tipo](/it/guide/layouts/reference/value-types/#nome-del-tipo), quindi la route è valida.

Gli effetti sono un elenco di voci `{type, value}`. Usa il nome del tipo senza versione, per esempio `record-changed`. Fino al 1º dicembre 2026 è accettata anche l’etichetta precedente `record-changed.v1`, associata alla stessa uscita. Chiama `SF.Composition.publishEffects(effects, {origin})` per pubblicare l’elenco. La funzione trova l’host nello `sf-composition-scope` che contiene `origin`, di norma il frammento che ha ricevuto la risposta. Se ometti `origin` o si trova al di fuori di un ambito, la funzione usa l’unico host della pagina.

```js
const answer = await host.raise('files.move', payload, {signal});
const {published, refused} = SF.Composition.publishEffects(answer.effects ?? [], {origin: fileList});
```

L’host valida ciascun effetto in base al suo tipo. Rifiuta i valori non validi e i tipi non pubblicati, continuando a pubblicare gli altri effetti. La funzione restituisce `{published, refused}`. L’elenco `published` contiene i tipi pubblicati. Ogni voce di `refused` contiene `{type, reason}`. I motivi del rifiuto comprendono `type_not_published`, `value_invalid` (con `message`) e `no_page_host` se non è possibile individuare un solo host. L’host segnala i rifiuti tramite l’evento `sf-page-host-refused` con `detail: {refused}`. L’elemento stesso espone anche `publish(effects)`.

## Descrittore del frammento

Ogni frammento pubblica un JSON **descriptor** con `"schema": "simai.interface-fragment.v1"`. Dichiara tutto ciò che il frammento scambia o richiede.

```json
{
  "schema": "simai.interface-fragment.v1",
  "id": "shop.order-list",
  "element": "shop-order-list",
  "regions": ["content"],
  "port": {"standard": "simai.composite-host-port", "version": "1.0.4"},
  "outputs": {
    "changed": {"value": "record-changed", "summary": "L’ordine è stato modificato nell’elenco."}
  },
  "inputs": {
    "removed": {"value": "record-removed", "summary": "Rimuovi l’ordine dall’elenco."}
  },
  "operation": "orders.read",
  "url_state": ["status", "page"],
  "budget": {"kb": 40, "first_answer_ms": 300}
}
```

| Campo | Significato | Regola |
|:---|:---|:---|
| `schema` | Identificatore del formato | `simai.interface-fragment.v1` o `simai.interface-fragment` con `"schema_version": 1` |
| `id` | Nome del frammento | Almeno due segmenti separati da punti usando lettere latine minuscole, cifre e trattini, come `shop.order-list` |
| `element` | Tag dell’elemento | Nome dell'elemento personalizzato contenente un trattino, come `shop-order-list` |
| `regions` | Aree della pagina che accettano il frammento | Uno a otto nomi unici. Ognuno inizia con una lettera minuscola seguita da fino a 31 lettere minuscole, cifre o trattini. |
| `port` | Standard e versione della porta host | `{standard, version}` con una versione completa come `1.0.4` |
| `outputs` | Porte di uscita | Al massimo 16 porte. Ognuna dichiara un tipo supportato di `value` con il nome privo di versione (per esempio `record-changed`) oppure, fino al 1º dicembre 2026, con l’etichetta precedente (`record-changed.v1`). Il campo `summary` accetta fino a 1.000 caratteri. |
| `inputs` | Porte di ingresso | Le stesse regole di `outputs` |
| `operation` | Operazione di accesso necessaria per visualizzare il frammento | Una lettera minuscola seguita da fino a 127 lettere minuscole, cifre, periodi, sottolineamenti, coloni, o frasi |
| `url_state` | Chiavi URL di proprietà del frammento | Fino a 16 chiavi uniche. Ognuno inizia con una lettera in minuscolo seguita da fino a 63 lettere in minuscolo, cifre, sottolineamenti, o trattini. |
| `budget` | Limiti di tempo per le risorse e le risposte | `kb` è la dimensione in kilobyte oltre la base condivisa, da 0 a 2.048. `first_answer_ms` è il tempo per la prima risposta in millisecondi, da 0 a 10.000. |

Ogni campo nella tabella è richiesto. I campi aggiuntivi non sono validi. Ogni porta di ingresso o di uscita accetta solo `value` e `summary`.

## Convalida un descrittore

`SF.Composition.checkFragmentDescriptor(descriptor)` restituisce un elenco di problemi. Un elenco vuoto indica un descrittore valido. La funzione preserva l’input senza correggere o convertire i valori. La stessa funzione è disponibile in `distr/core/js/composition/index.mjs`, così i controlli dei pacchetti, le pagine e i test applicano regole identiche. L’identificatore del formato è disponibile come `SF.Composition.FRAGMENT_DESCRIPTOR_SCHEMA`. Lo schema versione 1.2.0 è distribuito in `ui` al percorso `distr/core/contracts/interface-fragment.v1.schema.json`.

```js
SF.Composition.checkFragmentDescriptor(descriptor); // []

SF.Composition.checkFragmentDescriptor({
  ...descriptor,
  regions: [],
  inputs: {removed: {value: 'files.v9', summary: 'Rimuovi l’ordine.'}},
  script: 'init.js'
});
// [
//   'script: undeclared',
//   'regions: one to eight region names',
//   'inputs.removed: unknown value type files.v9'
// ]
```

I controlli dei pacchetti convalidano ogni descrittore prima del rilascio. Solo frammenti con un descrittore valido possono essere inseriti su una pagina.

## Confini del frammento

Avvolgere ogni frammento in `<sf-fragment>`. Questo **frontiero** isola un guasto del frammento in modo che il resto della pagina possa continuare a funzionare:

```html
<sf-fragment data-sf-fragment="shop.order-list" load-timeout="10000">
  <shop-order-list data-sf-endpoint="orders"></shop-order-list>
</sf-fragment>
```

Il confine sostituisce il frammento in posizione con uno stato di errore (`<sf-empty-state kind="error">` con un pulsante Retry) se si verifica una delle due condizioni:

- Un componente smart all'interno del contorno fallisce durante il rendering. Il componente emette `sf-component-error` con `detail: {phase, message, element}`, imposta `data-sf-error`, e registra l'errore alla console.
- Il primo elemento personalizzato all'interno del contorno, che rappresenta il frammento, è ancora indefinito dopo i millisecondi `load-timeout` (10.000 di default).

Rimuovendo il frammento che ha generato l’errore, le sue route e i suoi listener vengono scollegati. Gli altri frammenti e le rispettive route continuano a funzionare. L’elemento che delimita il frammento imposta `data-sf-fragment-state="error"` ed emette `sf-fragment-error` con `detail: {fragment, phase, message}`. Qui `fragment` corrisponde al valore `data-sf-fragment` e `phase` vale `render` o `load`. Un nuovo tentativo ripristina il markup originario e riavvia il frammento, quindi emette `sf-fragment-retry` con `detail: {fragment}`. Il titolo dell’errore è nella lingua della pagina.

## Stato, accesso e URL

- **Cinque stati.** Come altri componenti smart, un frammento supporta il caricamento, popolato, vuoto, nessun accesso, e gli stati di errore. Durante il caricamento mostra un [segnaposto di caricamento](/it/guide/smart-components/first-paint/#segnaposto-di-caricamento) nella sua regione.
- **Isolamento fallito.** Se un frammento non riesce a caricare o rendere, il suo [elemento che delimita il frammento](#confini-del-frammento) visualizza un errore e un'azione di riprova in atto.
- **Accesso prima del posizionamento.** Se l'utente non ha il permesso indicato in `operation`, omette il frammento o mostra il suo stato di non accesso. Nascondi i controlli per le azioni che l'host rifiuterebbe.
- **State nell'URL.**Store di stato condiviso o restaurabile, come la cartella corrente, il filtro o il record selezionato, sotto i tasti in `url_state`. Ogni tasto appartiene a un singolo frammento sulla pagina.
- **Lasciando una regione.** Quando [Navigazione nella regione](/it/guide/layouts/building/region-navigation/) sostituisce una regione, i suoi frammenti uscenti disconnettersi e rilasciare le loro rotte, ascoltatori e timer.

## Limiti di risorse e versioni

I controlli del pacchetto misurano ciascun frammento rispetto ai limiti dichiarati nel descrittore. Se vengono superati, il controllo fallisce. Ogni area carica le risorse richieste dai suoi frammenti e riutilizza quelle già presenti nella pagina.

Il descrittore segue le regole di versione della porta. Una versione minore può aggiungere uscite opzionali, ingressi o chiavi dell’URL. La rimozione o il rinominamento di uno, o la modifica di un tipo di valore, richiede una nuova versione maggiore.

## Vedi anche

- [Componenti compositi in un layout](/it/guide/layouts/building/composite-smart-component/) descrive come un componente composito agisce come un tipo di layout.
- [Tipi dei valori delle route](/it/guide/layouts/reference/value-types/) elenca i tipi supportati e le regole di rifiuto.
- [Navigazione tra le aree della pagina](/it/guide/layouts/building/region-navigation/) spiega come sostituire la regione di contenuto senza un carico completo della pagina.
- [Dati del server](/it/guide/smart-components/data/) copre la porta host del frammento.
- [Standard frammento di interfaccia](/it/guide/standards/map/#frammento-di-interfaccia-simai-interface-fragment) elenca i requisiti per `simai.interface-fragment`.
