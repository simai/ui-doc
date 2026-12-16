---
title: "Lingua"
description: "Organizzare nei file di lingua le etichette, le stringhe del runtime, i messaggi delle regole e le opzioni fisse. Scelta della lingua, traduzioni mancanti e plurali."
---

# Lingua

Un componente distribuisce il testo destinato all’utente nei file `lang/<language>.json`. Il manifesto contiene i nomi tecnici. Questa pagina descrive file di lingua, messaggi selezionati per codice, etichette di elenchi fissi, ordine di precedenza delle lingue, ripieghi e forme plurali.

## File di lingua

```json
{
  "title": "Elenco dei record",
  "settings": {"collection": "Sezione"},
  "values": {"selected": "Selezionato", "total": "Record"},
  "events": {"open": {"label": "Record aperto", "carries": {"id": "ID del record"}}},
  "actions": {"refresh": {"label": "Aggiorna"}, "delete": {"label": "Elimina record", "with": {"ids": "ID dei record"}}},
  "keys": {"chosen": "Record selezionato"},
  "roles": {
    "search": {"title": "Ricerca", "settings": {"label": "Trova un record"}},
    "confirm": {"title": "Conferma", "words": {
      "delete": {"one": "Eliminare {n} record?", "other": "Eliminare {n} record?"}}},
    "toast": {"words": {"delete-failed": "Eliminazione non riuscita"}}
  },
  "rules": {"r-open": "Apri record"},
  "runtime": {
    "decrement": "Riduci il valore",
    "inherited": "ereditato",
    "close": "Chiudi",
    "total": {"one": "{n} record", "other": "{n} record"}
  }
}
```

| Sezione | Cosa etichetta |
|:---|:---|
| `title` | La componente stessa |
| `settings`, `values`, `events`, `actions` | Membri dell’interfaccia visualizzati in Studio, nella documentazione e nel registro |
| `keys` | Chiavi della composizione di proprietà di `logic` |
| `roles` | Titoli dei ruoli, etichette delle impostazioni fisse in `roles.<role>.settings.<setting>`, messaggi delle regole in `roles.<role>.words.<code>` ed etichette degli elenchi fissi in `roles.<role>.items.<value>` e `roles.<role>.columns.<key>` |
| `rules` | Ogni regola, per il suo `id` |
| `runtime` | Testo visualizzato nella pagina |

- Etichetta i campi payload degli eventi e i parametri di azione con i termini del glossario condiviso. Studio abbina un parametro a un campo payload con lo stesso termine e lo contrassegna come corrispondente.
- La validazione segnala ogni etichetta mancante.
- I nomi inseriti in Studio vengono salvati nel file di lingua della composizione. I titoli dei ruoli e le etichette delle impostazioni fisse vanno in `roles`, i nomi delle regole in `rules`.
- Per un verbo specifico per un componente (`"own-verb": true`), memorizzare l'etichetta in `events.<name>.label` nel file di lingua.

## Stringhe usate a runtime dal componente

Salva in `runtime` le stringhe come «Riduci il valore», «Ereditato» e «Chiudi».

- La build registra le stringhe con `SF.language`.
- Un'impostazione può utilizzare una stringa di runtime come predefinita, ad esempio `"default-from": "runtime.decrement"`.
- Un'impostazione può seguire la lingua della pagina con `"from-page": "lang"`. Usare la formattazione locale specifica per visualizzare i numeri. I valori dei moduli inviati utilizzano sempre un formato locale-indipendente.

## Messaggi selezionati tramite i codici delle regole

La regola passa a una parte un codice e un conteggio. Il file di lingua della composizione fornisce il messaggio corrispondente. Vedi [Le regole trasmettono codici](/it/guide/smart-components/rules/#le-regole-trasmettono-codici).

- La voce `words.<code>` di un ruolo può contenere una singola stringa o forme plurali con `{n}` come segnaposto numero. Le categorie provengono da `Intl.PluralRules`: `zero`, `one`, `two`, `few`, `many` e `other`. Includere `other`. Ogni forma tranne `zero` deve contenere `{n}`.
- Quando riceve `code` e `count`, la parte cerca `roles.<role>.words.<code>` nel file di lingua della composizione e seleziona la forma plurale appropriata nella lingua dell’elemento.
- Usa un identificatore tecnico in kebab-case. Se il codice è sconosciuto, la parte usa `message` dell’host o, in sua assenza, il proprio testo, e registra un avviso.
- La verifica 12 richiede una traduzione in ogni lingua distribuita per ciascun codice costante delle regole, per esempio `{"value": "delete-failed"}`. I codici letti dalla risposta dell’host sono di sua competenza, per esempio `{"from": "reason"}` in un evento `failed` o `{"outcome": "reason"}` nel ramo alternativo. Fornisci i messaggi per i motivi che la composizione prevede.

Nell’ambiente di prova dell’amministrazione le regole hanno trasmesso tre codici con forme plurali alla finestra di conferma, cinque a una notifica nella pagina e uno a una notifica toast.

## Etichette per elenchi fissi

Un ruolo può fornire un elenco fisso di opzioni, schede, pulsanti di un gruppo o colonne di tabella. Salva nel manifesto i valori confrontati dalle regole e memorizzati dall’host, e nel file di lingua le etichette corrispondenti.

```json
"roles": {
  "status": {"part": "sf-dropdown", "settings": {"options": [{"value": "open"}, {"value": "won"}, {"value": "lost"}]}, "bind": {"values.value": "status"}},
  "table":  {"part": "sf-view-table", "settings": {"columns": [{"key": "title"}, {"key": "amount"}]}, "bind": {"settings.items": "deals"}}
}
```

```json
"roles": {
  "status": {"title": "Stato", "items": {"open": "Aperto", "won": "Acquisito", "lost": "Perso"}},
  "table":  {"title": "Trattative", "columns": {"title": "Trattativa", "amount": "Importo"}}
}
```

- Nel manifesto, una voce di elenco contiene il suo valore identificativo e i campi tecnici. Le voci in `items` e `options` usano `value`, o `id` se le voci della parte non hanno `value`, come con `sf-tabs`. Le colonne usano `key`. Controlla 12 rifiuta le voci fisse contenenti testo visualizzato in `label`, `text`, `title`, `hint`, `placeholder` o `description`. Inoltre rifiuta le stringhe di testo semplici utilizzate.
- Conservare le etichette in `roles.<role>.items.<value>` e `roles.<role>.columns.<key>`. Ogni etichetta deve fare riferimento a una voce fissa in quel ruolo, e ogni voce deve avere un'etichetta in ogni file di lingua spedito.
- La parte riceve l'elenco con le etichette nella lingua dell'elemento. Il suo formato di immissione determina se l'etichetta viene visualizzata in `label` o `text`.
- Un elenco associato a una chiave dati proviene dall'host, insieme alle sue etichette. Tali etichette sono al di fuori del file di lingua del componente.

## Ordine di precedenza delle lingue

Secondo la decisione di progetto del 26 ottobre 2026, **la lingua di un’area della pagina ha la precedenza sulla lingua dell’intera pagina**. L’ordine di ricerca è:

1. Testo fornito direttamente all'elemento attraverso un attributo o un'impostazione.
2. Il più vicino `[lang]` sotto `<html>`.
3. La lingua selezionata con `SF.language.use(<language>)`, che imposta anche `<html lang>`.
4. `<html lang>`.
5. `en`.

Le varianti regionali vengono risolte nella lingua di base, ad esempio da `ru-RU` a `ru`.

```html
<html lang="it">
  <body>
    <sf-input-quantity name="count"></sf-input-quantity>       <!-- usa l’italiano -->
    <section lang="en">
      <sf-input-quantity name="count-en"></sf-input-quantity>  <!-- usa l’inglese,
                                                      anche dopo SF.language.use('it') -->
    </section>
  </body>
</html>
```

## Cambiare lingua a runtime

SIMAI Framework usa un solo osservatore per gli attributi `lang` del documento. Se un attributo cambia, il framework ripete il rendering degli elementi al di sotto di quel punto. I componenti seguono le modifiche a `[lang]` senza ricaricare la pagina né chiamare `SF.language.use`.

## Traduzioni mancanti

Quando una traduzione manca in fase di esecuzione, il componente prova l'inglese, quindi la sua lingua di origine e infine visualizza la chiave. Gli ultimi due fallback registrano un avviso. Una chiave non conta come testo rivolto all'utente.

## Forme plurali

Una voce `runtime` che accetta un conteggio contiene un oggetto di forme plurali. `Intl.PluralRules` seleziona la categoria per la lingua dell’elemento. Con il file italiano mostrato sopra si ottengono queste stringhe:

| Conteggio | Categoria | Testo visualizzato |
|:---|:---|:---|
| 1 | `one` | 1 record |
| 3 | `other` | 3 record |
| 25 | `other` | 25 record |
| 1,5 | `other` | 1,5 record |

## Distribuire le stringhe con il componente

- La build distribuisce i file `lang/<language>.json` di ogni componente e li usa per registrare le stringhe del set. Ogni stringa appartiene a un componente preciso.
- La build genera un markup statico per ogni lingua spedita in `static/<template>/<example>.<language>.html`.
- Al momento della compilazione, ogni file di lingua viene controllato per le etichette per l'intera interfaccia e ogni chiave di proprietà di `logic`, tutte le stringhe `runtime` dalla lingua di origine, un messaggio per ogni codice costante in una regola e un'etichetta per ogni voce di elenco fisso.

## Vedi anche

- [Accessibilità](/it/guide/smart-components/accessibility/) copre le stringhe annunciate dai lettori di schermo.
- [Finestre e pannelli](/it/guide/smart-components/layers/) spiega la gestione del linguaggio per un livello reso attraverso un portale.
- [Nomi e vocabolario condiviso](/it/guide/smart-components/names/) contiene il glossario dei termini dei dati.
