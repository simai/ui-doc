---
title: "Tipi di valore delle rotte"
description: "I tipi di valore ammessi dalle rotte di layout.scope, con formati, limiti e condizioni di rifiuto."
---

# Tipi di valore delle rotte

Un valore inviato tramite una rotta di `layout.scope` dall’uscita di un componente all’ingresso di un altro ha sempre uno dei tipi previsti. Ogni tipo definisce uno schema e un controllo. Il controllo restituisce una copia immutabile del valore oppure genera un `TypeError`. Non effettua conversioni. Una rotta è valida solo se il tipo di uscita coincide con quello di ingresso. In caso contrario si ottiene `route_type_mismatch`.

## Nome del tipo

Il nome del tipo non include la versione, per esempio `record-ids`, `record-removed` e `collection-changed`. Il vecchio identificatore con versione (`record-ids.v1`) designa lo stesso tipo ed è accettato fino al 1º dicembre 2026 nei manifest delle porte, nei descrittori dei frammenti, nelle rotte, in `static sfPorts` e negli effetti restituiti dalle porte. La scadenza è indicata nel [registro delle modifiche](/it/guide/connection/change-lifecycle/#registro-delle-modifiche), alla voce `value-types-without-version`. Le rotte confrontano i nomi senza versione. Un’uscita `record-ids` può quindi alimentare un ingresso `record-ids.v1` e viceversa. Le regole sono definite nel pacchetto Composition Routing 1.1.0.

Il manifest di `sf-table` e le uscite di `<sf-page-host>` integrati nel Framework dichiarano i vecchi identificatori. Le rotte da e verso questi elementi accettano entrambe le forme. Anche le chiavi di `SF.Composition.VALUE_TYPES` usano la forma precedente.

## Regole comuni

- Il codice, lo schema del manifest delle porte (`distr/core/contracts/composition-port-manifest.v1.schema.json`) e lo schema 1.2.0 del descrittore di frammento (`distr/core/contracts/interface-fragment.v1.schema.json`) condividono lo stesso elenco. Entrambi gli schemi accettano le due forme del nome. Nel browser trovi l’elenco in `SF.Composition.VALUE_TYPES`. Ogni tipo espone `summary`, `schema` e `check(value)`.
- Il valore serializzato in JSON può occupare al massimo 64 KiB. Se supera il limite viene rifiutato per intero.
- Gli oggetti ammettono soltanto le chiavi dichiarate dal tipo. Una chiave sconosciuta o l’assenza di una chiave obbligatoria provoca il rifiuto del valore.
- L’identificatore di un record è una stringa non vuota di massimo 256 caratteri senza caratteri di controllo, oppure un intero nell’intervallo sicuro di JavaScript. Per la revisione valgono le stesse regole, con un massimo di 128 caratteri per la stringa.
- Il nome di una raccolta è una stringa non vuota di massimo 128 caratteri senza caratteri di controllo.
- Le etichette brevi, come `reason` e la `key` di un contatore, iniziano con una lettera latina minuscola. Possono seguire al massimo 127 lettere minuscole, cifre, punti, trattini bassi, due punti o trattini. Esempi: `created` e `requests.new`.

## Valori interni a un componente composto

Questi tipi collegano le parti di uno stesso flusso. Per esempio, le righe selezionate in una tabella possono determinare il contesto di un’altra.

| Tipo | Valore | Casi rifiutati |
|:---|:---|:---|
| `record-ids` | Elenco ordinato di massimo 1.000 identificatori di record univoci. L’elenco vuoto indica che non è selezionato alcun record | Valore diverso da un array, più di 1.000 elementi, identificatore non valido o duplicato |
| `record-id` | Un identificatore di record, oppure `null` per indicare che non ce n’è alcuno | Identificatore non valido |
| `text` | Testo semplice di massimo 2.000 caratteri. Non viene interpretato come markup o linguaggio di interrogazione | Valore diverso da una stringa o stringa più lunga di 2.000 caratteri |
| `boolean` | Esattamente `true` o `false` | Qualsiasi altro valore, compresi `0`, `1` e `"true"` |

## Valori della pagina

Questi tipi circolano tra i [frammenti di interfaccia](/it/guide/layouts/building/interface-fragments/) della stessa pagina. Indicano **che cosa è cambiato e dove**, senza trasmettere i dati del record. Per esempio, un frammento che riceve `record-changed` rilegge il record attraverso la propria porta host con i propri permessi.

| Tipo | Forma del valore | Significato |
|:---|:---|:---|
| `record-changed` | `{collection, id, revision, fields?}` | Il record della raccolta è stato modificato e ha assunto la revisione `revision`. L’elenco facoltativo `fields` contiene fino a 256 chiavi univoche dei campi modificati |
| `record-removed` | `{collection, id}` | Il record è stato eliminato dalla raccolta |
| `collection-changed` | `{collection, reason}` | La raccolta è cambiata e occorre rileggerne l’elenco. L’etichetta `reason` indica il motivo, per esempio `created`, `imported`, `reordered` o `settings` |
| `files-moved` | `{ids, from, to}` | Sono stati spostati dei file. L’array `ids` contiene da 1 a 1.000 identificatori univoci. I campi `from` e `to` identificano le cartelle. Il valore `null` indica la radice |
| `counter` | `{key, value}` | È cambiato un contatore. L’etichetta `key` identifica il contatore (per esempio `notifications` o `requests.new`), mentre `value` è un intero non negativo |
| `navigation` | `{url, region}` | Richiesta di aprire un indirizzo dello stesso sito in una regione specifica. Il campo `url` contiene il percorso, `region` il nome della regione |
| `preference-changed` | `{key}` | L’utente ha modificato una preferenza di visualizzazione. Il campo `key` contiene la chiave di `SF.Preferences` (`sf-table/<chiave>`, `sf-table/*` o `sf-admin-menu/main`). Il valore della preferenza non viene trasmesso |

Condizioni di rifiuto:

- `record-changed`: manca `revision`, è presente una chiave sconosciuta (per esempio `values`), la raccolta è vuota oppure `fields` contiene duplicati.
- `record-removed`: manca `id` oppure `id` vale `null`.
- `collection-changed`: manca `reason` oppure il suo valore non è un’etichetta valida (per esempio `Created!`).
- `files-moved`: `ids` è vuoto o contiene duplicati, oppure una cartella è indicata con un valore diverso da un identificatore o da `null`.
- `counter`: il valore di `value` è negativo o frazionario, oppure `key` contiene lettere maiuscole.
- `navigation` accetta soltanto un percorso che inizia con una sola barra e non supera 2.048 caratteri. Gli indirizzi esterni (`https://…`), gli indirizzi con doppia barra (`//…`) e `javascript:` vengono rifiutati. Il nome della regione inizia con una lettera latina minuscola, seguita da un massimo di 31 lettere minuscole, cifre o trattini.
- `preference-changed`: la chiave è vuota, contiene uno spazio oppure è presente una chiave aggiuntiva `value`. La chiave può contenere al massimo 256 caratteri.

## Verificare un valore

`SF.Composition.checkPortValue(type, value)` esegue lo stesso controllo di `sf-composition-scope` prima della consegna. Restituisce una copia immutabile oppure genera un `TypeError`. La stessa funzione è disponibile sul server nel modulo `distr/core/js/composition/index.mjs`.

```js
const moved = SF.Composition.checkPortValue('files-moved', {
  ids: [41, 42],
  from: null,
  to: 'f-2'
});
Object.isFrozen(moved); // true

try {
  SF.Composition.checkPortValue('navigation', {url: '//other.example/', region: 'content'});
} catch (error) {
error instanceof TypeError; // true: indirizzo di un altro sito
}
```

Il componente invia il valore con l’evento `sf-port-output` e `detail: {port, value}`. Lo riceve tramite `sfPortInput(port, value, meta)`. L’elemento dichiara porte e tipi in `static sfPorts = {outputs, inputs}`. Prima della consegna, `sf-composition-scope` verifica il tipo dell’uscita. Se il valore non è valido, la consegna viene annullata e la rotta passa allo stato di errore.

## Vedi anche

- [Ruoli e collegamenti](/it/guide/smart-components/assemblies/#ruoli-e-collegamenti) descrive le rotte di `layout.scope`.
- [Frammenti di interfaccia](/it/guide/layouts/building/interface-fragments/) descrive il frammento, i suoi ingressi e le sue uscite.
- [Frammento di interfaccia (`simai.interface-fragment`)](/it/guide/standards/map/#frammento-di-interfaccia-simai-interface-fragment) elenca i requisiti dello standard.
- [Diagnostica](/it/guide/layouts/reference/diagnostics/) presenta i codici di errore della validazione dei documenti.
