---
title: "Navigazione tra le aree della pagina"
description: "SF.RegionNavigation sostituisce l’area dei contenuti quando si segue un collegamento, mantiene la struttura esterna della pagina e registra l’URL nella cronologia del browser. Se la risposta è incompatibile con la pagina, ricarica l’intera pagina."
---

# Navigazione tra le aree della pagina

Spesso una pagina applicativa presenta una **struttura persistente** che circonda il contenuto, per esempio menu, controlli del profilo e intestazione. Quando l’utente segue un collegamento al suo interno, `SF.RegionNavigation` può conservarla e sostituire solo l’area dei contenuti. L’oggetto è disponibile appena termina l’esecuzione di `core.js`. La pagina deve abilitarlo in modo esplicito. Il framework definisce il contratto e il server del prodotto fornisce la risposta per l’area richiesta.

## Abilita la navigazione

Abilita la navigazione una volta sulla pagina. Specifica la regione, il suo elemento sulla pagina, l'intestazione della richiesta e i metadati che identificano la revisione della shell:

```html
<meta name="shop-shell-revision" content="2026-10-16.3">

<header>…menu e profilo…</header>
<main id="shop-content">
  <h1>Ordini</h1>
  …
</main>

<script>
  SF.RegionNavigation.enable({
    region: 'content',
    root: '#shop-content',
    header: 'X-Shop-Region',
    revisionMeta: 'shop-shell-revision',
    scope: '/admin'
  });
</script>
```

| Opzione | Scopo | Predefinito |
|:---|:---|:---|
| `region` | Nome della regione richiesta. Il server lo fa eco nella risposta. | `content` |
| `root` | Selettore per la regione o l'elemento stesso | Obbligatorio |
| `header` | Nome dell’intestazione della richiesta. Il valore dell’intestazione è il nome dell’area. | Obbligatorio |
| `revisionMeta` | Nome dell'elemento `<meta>` il cui `content` contiene la revisione dello shell | Obbligatorio |
| `scope` | Prefisso percorso. Solo gli URL i cui percorsi iniziano con questo prefisso si qualificano. | `/` |
| `onFullLoad` | Funzione chiamata con `(url, reason)` al posto di un carico pagina intera | — |

Omettendo `root`, `header`, o `revisionMeta` lancia un `TypeError`. Chiamare `enable()` sostituisce nuovamente le impostazioni precedenti. Il prodotto sceglie i propri nomi di intestazione e metadati.

## Quali collegamenti aggiornano il blocco?

Navigazione gestisce i clic sinistri non modificati sui collegamenti `a[href]` quando tutte le seguenti tenute:

- L'URL ha la stessa origine della pagina.
- Il suo percorso è all'interno di `scope`.
- Il link non punta ad un ancoraggio sulla pagina corrente.

Il browser mantiene il comportamento predefinito per i clic accompagnati da Ctrl, Cmd, Maiusc o Alt, per i collegamenti con `download`, per quelli con `target` diverso da `_self` e per quelli contenuti in un elemento contrassegnato con `data-full-load`. La navigazione ignora anche i clic già annullati da un altro gestore con `preventDefault()`.

```html
<a href="/admin/orders">Ordini</a>            <!-- viene sostituita l’area della pagina -->
<a href="/admin/reports" data-full-load>Report</a> <!-- viene caricata tutta la pagina -->
```

## Richiesta e risposta del server

La navigazione invia una richiesta `GET` all’URL del collegamento con i cookie della stessa origine e due intestazioni, `header` configurata con il valore `region` e `Accept: application/json`. Il server restituisce HTTP 200 con una risposta `application/json`.

```json
{
  "region": "content",
  "html": "<h1>Ordini</h1><shop-order-list></shop-order-list>",
  "title": "Ordini — Negozio",
  "assets": [
    {"key": "shop.orders", "href": "/assets/orders.css", "kind": "css"},
    {"key": "shop.orders", "href": "/assets/orders.js", "kind": "javascript"}
  ],
  "shell_revision": "2026-10-16.3",
  "url": "/admin/orders?status=new"
}
```

| Campo | Significato |
|:---|:---|
| `region` | Nome dell’area. Deve corrispondere al valore configurato di `region`. |
| `html` | Markup dell’area sotto forma di stringa |
| `title` | Titolo del documento facoltativo dopo la navigazione |
| `assets` | Lista facoltativa di risorse regionali. Ognuno ha un `href`, un `kind` (`css` o `javascript`) e un `key` facoltativo usato per l'attributo `data-sf-asset`. |
| `shell_revision` | Stringa di revisione di shell. Deve corrispondere alla revisione nell'elemento `<meta>` della pagina. |
| `url` | URL da registrare nella cronologia. Se omesso o su un'altra origine, la navigazione utilizza l'URL del link. |

Senza l’intestazione dell’area, lo stesso URL restituisce la normale pagina HTML. Poiché HTML e JSON condividono l’URL, imposta `Vary` sul nome dell’intestazione dell’area per mantenere distinte le risposte nella cache. Conserva i reindirizzamenti di accesso. La navigazione li rileva e carica l’intera pagina.

## Quando la navigazione carica la pagina intera

Navigazione evita di visualizzare una pagina parzialmente sostituita. Ritorna ad un carico completo quando:

- La revisione della shell della risposta differisce dalla revisione della pagina, indicando che la shell stessa è cambiata.
- Lo stato non è 200, la richiesta è stata reindirizzata, o il tipo di contenuto non è `application/json`.
- Il nome della regione differisce, `html` non è una stringa, `shell_revision` è mancante, o `assets` è presente ma non è un array.
- La richiesta fallisce o richiede più di 15 secondi.
- La pagina manca dell'elemento regione o della revisione dell'elemento `<meta>`.

Prima di un carico completo, `document` riceve `sf-region-fallback` con `detail: {url, reason}`. Se `onFullLoad` è configurato, la navigazione lo chiama e lascia la pagina in posizione.

## Cosa succede durante la navigazione

1. Navigazione invia l'evento annullabile `sf-region-navigate` su `document` con `detail: {url, region}`. Chiama `preventDefault()` per annullare la navigazione.
2. Annulla qualsiasi richiesta precedente in sospeso e applica solo la più recente.
3. Dopo 150 ms senza risposta, la regione riceve `aria-busy` e uno scheletro `data-sf-region-loading`. Il guscio rimane in posizione.
4. Le schede di stile della regione si caricano prima della sostituzione in modo che il nuovo contenuto appaia con i suoi stili.
5. La navigazione registra l’URL nella cronologia e sostituisce il contenuto dell’area. Usa una View Transition se il browser la supporta e l’utente non ha richiesto la riduzione del movimento. Gli elementi rimossi si scollegano e rilasciano route, listener e timer. Il titolo del documento viene da `title`.
6. Gli script regionali caricano dopo la sostituzione e inizializzano i loro elementi in posizione.
7. La pagina scorre verso l'alto, e il focus si sposta verso il primo `h1` della regione. La navigazione aggiunge `tabindex="-1"` se la voce non ha `tabindex`.
8. Navigazione spedisce `sf-region-load` su `document` con `detail: {url, region, title}`.

## Caricamento delle risorse una sola volta

La navigazione raccoglie le risorse dall’elenco `assets` della risposta e dagli elementi `<link rel="stylesheet">` e `<script src>` presenti in `html`. Estrae gli elementi dal markup e carica ogni URL una sola volta durante la permanenza sulla pagina. Riusa le risorse già presenti. Due aree che richiedono lo stesso file condividono la richiesta. Gli elementi `<script>` in linea privi di `src` vengono rimossi senza essere eseguiti. Fornisci gli script delle aree come file.

Se un file non viene caricato, la regione appare ancora. Il componente che ha bisogno del file segnala il proprio stato.

## Indietro e avanti

La navigazione contrassegna ogni voce della cronologia, compresa quella iniziale. Indietro e Avanti richiedono l’area corrispondente all’URL della voce e la sostituiscono con la stessa procedura. Indietro ripristina anche la posizione di scorrimento salvata per quella voce. La navigazione gestisce il ripristino tramite `history.scrollRestoration = 'manual'`.

## Controlla la navigazione dal codice

| Membro | Comportamento |
|:---|:---|
| `enable(options)` | Abilita la navigazione e restituisce `true`. |
| `navigate(url)` | Esegue la navigazione come se l’utente avesse seguito un collegamento. La promise si risolve con `true` se l’area è stata sostituita, oppure con `false` se la navigazione è stata annullata o se si è passati al caricamento completo. Quando la navigazione è disabilitata, apre direttamente l’URL. |
| `disable()` | Rimuove i gestori di clic e cronologia e annulla qualsiasi richiesta in sospeso. |
| `enabled` | `true` mentre la navigazione è abilitata. |

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-region-navigate` | `{url, region}` | Prima della richiesta. Annullabile. |
| `sf-region-load` | `{url, region, title}` | Dopo che la regione è sostituita, gli script sono caricati, e il titolo ha fuoco. |
| `sf-region-fallback` | `{url, reason}` | Prima del caricamento completo della pagina. |

Tutti e tre gli eventi vengono emessi su `document`.

## Vedi anche

- [Frammenti di interfaccia](/it/guide/layouts/building/interface-fragments/) spiega cosa contiene una regione e come i frammenti rilasciano le risorse.
- [Tipi dei valori delle route](/it/guide/layouts/reference/value-types/) descrive il tipo di valore `navigation` per la navigazione nella regione.
- [Come funziona Loader](/it/guide/connection/loader/) spiega quando ogni API `SF.*` diventa disponibile.
- [Standard frammento di interfaccia](/it/guide/standards/map/#frammento-di-interfaccia-simai-interface-fragment) elenca i requisiti `region-navigation` e `full-load-fallback`.
