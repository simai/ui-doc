---
title: "Aggiornamento di un blocco"
description: "SF.FragmentRefresh aggiorna un grafico, una tabella o un contatore tramite i collegamenti e i moduli del blocco. Il resto della pagina rimane al suo posto e i collegamenti funzionano anche senza JavaScript."
---

# Aggiornamento di un blocco

Un blocco di una pagina applicativa ha spesso controlli propri, per esempio un selettore di settimana o mese per un grafico o un filtro per una tabella. Quando si segue uno di questi collegamenti, `SF.FragmentRefresh` può aggiornare soltanto il blocco interessato. L’API è inclusa in Core e implementa [standard frammento interfaccia](/it/guide/layouts/building/interface-fragments/) (`simai.interface-fragment` 1.1.1, contratto 1).

Dichiara il blocco nel markup. Non occorre codice applicativo dedicato per ciascun blocco. Usa normali collegamenti `<a href>` e moduli `<form method="get">`. In assenza di JavaScript, caricano l’intera pagina con i parametri URL richiesti.

## Abilitare l’aggiornamento dei blocchi

Abilita il rinnovo del blocco una volta nella shell della pagina:

```html
<script>
  SF.FragmentRefresh.enable({scope: '/admin'});
</script>
```

| Opzione | Scopo | Predefinito |
|:---|:---|:---|
| `scope` | Prefisso percorso in cui si applica l'aggiornamento del blocco | `/` |
| `onFullLoad` | Funzione chiamata con `(url, reason)` al posto di un carico pagina intera | — |
| `timeoutMs` | Timeout della risposta in millisecondi | `10000` |

| Membro | Comportamento |
|:---|:---|
| `enable(options)` | Abilita il rinnovo del blocco sulla pagina. Una chiamata successiva sostituisce le impostazioni. |
| `disable()` | Disattiva il blocco di aggiornamento e annulla le richieste in attesa. |
| `refresh(element, url, {history})` | Aggiorna il blocco all'URL specificato da uno script. Usa `push` (default), `replace` o `none` per `history`. |
| `contract` | `1`, la versione contrattuale supportata da Core. |
| `enabled` | `true` è abilitato mentre il aggiornamento del blocco. |

L'oggetto è disponibile non appena `core.js` viene eseguito, a partire da `core.runtime` 1.69.0. Chiama `enable()` per attivarlo.

## Markup del blocco

```html
<section data-sf-fragment="env.load-history"
         data-sf-fragment-keys="period scale"
         data-sf-fragment-mode="data"
         data-sf-fragment-contract="1">
  <nav aria-label="Periodo">
    <a href="?period=7d">Settimana</a>
    <a href="?period=30d">Mese</a>
  </nav>
  <nav data-sf-fragment-history="replace" aria-label="Scala">
    <a href="?scale=linear">Lineare</a>
    <a href="?scale=log">Logaritmica</a>
  </nav>
  <sf-chart-line data-sf-fragment-part="network"></sf-chart-line>
  <script type="application/json" data-sf-fragment-data>{"parts": {"network": {"data": []}}}</script>
</section>
```

| Attributo o elemento | Scopo |
|:---|:---|
| `data-sf-fragment` | Nome del blocco, unico sulla pagina e contenente un periodo, come `env.load-history`. |
| `data-sf-fragment-keys` | Fino a 16 nomi di parametri URL separati dallo spazio di proprietà di questo blocco. |
| `data-sf-fragment-mode` | In modalità `data` il server restituisce i dati per le singole parti. In modalità `html` restituisce il markup per l'intero blocco. |
| `data-sf-fragment-contract` | Versione contrattuale, `1`. |
| `data-sf-fragment-reads` | Parametri opzionali di proprietà di un altro blocco su cui dipende questo blocco. |
| `data-sf-fragment-port` | Porta dati blocco opzionale nella forma `<standard>@<major version>`. |
| `data-sf-fragment-part` | Identifica una parte i cui campi il server può aggiornare in modalità `data`. |
| `<script type="application/json" data-sf-fragment-data>` | Dati di blocco iniziali in modalità `data`, nello stesso formato della risposta del server. |
| `data-sf-fragment-history="replace"` | I link nel gruppo sostituiscono la voce di cronologia corrente. |
| `data-sf-fragment-sets` | Parametri impostati da un link o un gruppo quando non possono essere inferiti dai link del gruppo. |
| `data-full-load` | Forza un link o forma all'interno del blocco per caricare l'intera pagina. |

Ogni parametro URL appartiene a un solo blocco. Se due blocchi dichiarano lo stesso parametro o nome di blocco, entrambi tornano a usare collegamenti che caricano l’intera pagina. Core registra un solo errore nella console ed emette `sf-fragment-conflict` sul documento.

## Quali collegamenti aggiornano il blocco?

Core gestisce i collegamenti o i moduli `GET` di un blocco solo se l’URL ha la stessa origine e lo stesso percorso della pagina e differisce unicamente per parametri di proprietà dei blocchi. Il confronto ignora il frammento dell’URL. I parametri non dichiarati da alcun blocco appartengono alla pagina. Il browser o [Navigazione nella regione](/it/guide/layouts/building/region-navigation/) gestisce le modifiche a questi parametri, i percorsi diversi, i moduli `POST`, i clic con Ctrl, Cmd, Maiusc o Alt e i collegamenti con `target`, `download` o `data-full-load`.

## Richiesta e risposta del server

Core invia una richiesta `GET` all’URL del collegamento, mantenendo i valori correnti dei parametri degli altri blocchi. Invia `X-SIMAI-Fragment: <block name>`, `X-SIMAI-Fragment-Mode: data` o `html` e `X-SIMAI-Fragment-Contract: 1`. Il server restituisce HTTP 200 senza reindirizzamenti, riporta `X-SIMAI-Fragment` e `X-SIMAI-Fragment-Contract`, include entrambe le intestazioni della richiesta in `Vary` e imposta `Cache-Control: private, no-store`.

In modalità `data`, ritornare fino a 256 KB di JSON:

```json
{
  "fragment": "env.load-history",
  "contract": 1,
  "state": "populated",
  "url": "/admin/servers/12?period=30d&scale=linear",
  "keys": {"period": "30d"},
  "parts": {"network": {"data": []}}
}
```

- `state` è `populated`, `empty`, o `no-access`. Il blocco riceve `data-sf-fragment-state`. Le parti senza il loro stato ricevere `data-state`.
- `url` e `keys` identificano l'URL del server applicato. Core lo scrive alla barra degli indirizzi.
- `parts` contiene solo parti appartenenti a questo blocco e i loro campi, che possono essere proprietà di elementi o attributi `data-*`.

In modalità `html`, restituire l'intero elemento esterno come una singola radice con lo stesso nome di blocco.

Core valida la risposta per intero prima di applicarla in un unico passaggio. Crea quindi una voce nella cronologia per l’URL oppure sostituisce la voce corrente per un gruppo contrassegnato con `data-sf-fragment-history="replace"`. La posizione di scorrimento e il focus sul collegamento attivato rimangono invariati. `aria-current` passa ai collegamenti corrispondenti ai valori applicati.

## Richieste in corso ed errori

- Ogni blocco ha una richiesta attiva. Una nuova richiesta annulla il suo predecessore, e Core scarta le risposte tardive.
- Dopo 150 ms, un scheletro appare all'interno del blocco senza cambiare la sua altezza.
- Un errore di rete, un timeout (10 secondi di default), o una risposta 5xx mostra uno stato di errore con un pulsante di riprova all'interno del blocco (`sf-fragment-error`).
- Core carica l’intera pagina in caso di risposta 4xx, reindirizzamento, intestazione di conferma assente o errata, discrepanza nel nome, nella radice, nella parte, nella porta o nel contratto, tipo di contenuto inatteso o JSON non valido. Emette `sf-fragment-fallback` con il motivo. Il server può così mostrare la pagina corretta di accesso, accesso negato o risorsa non trovata. Il blocco non viene mai aggiornato parzialmente.
- Il contratto 1 non supporta l'aggiornamento basato sul timer.

## Blocchi correlati, Indietro e Avanti

Quando un blocco cambia i suoi parametri, emette `sf-fragment-parameters`. Ogni blocco che elenca questi parametri in `data-sf-fragment-reads` aggiorna attraverso la propria richiesta. Solo il proprietario registra l'URL, una volta.

Quando due voci della cronologia differiscono solo per i parametri dei blocchi, Indietro e Avanti aggiornano i blocchi interessati senza ricaricare la pagina. Core contrassegna le proprie voci della cronologia e lascia intatte quelle create dal prodotto.

## Eventi

| Evento | Quando viene emesso | `detail` |
|:---|:---|:---|
| `sf-fragment-refresh` | Prima della richiesta. Annullabile. | `{fragment, url, mode}` |
| `sf-fragment-load` | Dopo il rendering del blocco. | `{fragment, url, mode, state}` |
| `sf-fragment-error` | Viene visualizzato uno stato di errore con un'azione di riprova. | `{fragment, url, reason}` |
| `sf-fragment-fallback` | La pagina passa al caricamento completo. | `{fragment, url, reason}` |
| `sf-fragment-parameters` | I parametri del blocco cambiano. | `{type: 'parameters-changed', value, fragment}` |
| `sf-fragment-conflict` | Due blocchi reclamano lo stesso parametro o nome. | `{kind, name, ids}` |

## Vedi anche

- [Navigazione tra le aree della pagina](/it/guide/layouts/building/region-navigation/) spiega come sostituire l'intera regione di contenuto.
- [Frammenti di interfaccia](/it/guide/layouts/building/interface-fragments/) descrive lo standard che definisce il rinfresco del blocco.
