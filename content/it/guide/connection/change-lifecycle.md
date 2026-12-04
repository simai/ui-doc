---
title: "Ciclo di vita delle modifiche"
description: "Prima di rimuovere un nome pubblico, il Framework ne annuncia la dismissione. La regola vale per attributi, valori, eventi, classi, token, utilità, impostazioni, proprietà e componenti."
---

# Ciclo di vita delle modifiche

Prima di rimuovere un nome pubblico (attributo, valore, evento, classe, token, utilità, impostazione, proprietà o componente), il Framework ne annuncia la dismissione. Il registro indica fino a quando il vecchio nome continuerà a funzionare e la data in cui sarà rimosso. Per applicare le modifiche al tuo progetto, leggi [Aggiornare il progetto](/it/guide/connection/updating/#aggiornare-il-progetto).

Le regole del ciclo di vita sono descritte in `contracts/lifecycle-policy.json` e nello standard `simai.change-lifecycle` del repository `ui-source`.

## Calendario delle rimozioni

Ogni nome deprecato ha una **data di rimozione** indipendente dal numero di versione. La data viene comunicata al momento della deprecazione, così puoi programmare il passaggio al nome canonico.

## Le due fasi

1. **Compatibilità** (`compat`). Il vecchio nome continua a funzionare tramite un alias. Il registro indica il nome da usare e la data di rimozione. Gli esempi della documentazione usano il nome canonico. La tabella «Nomi precedenti» nella scheda del componente elenca i vecchi nomi. Se il componente legge un alias nella pagina in esecuzione, lo registra in `SF.deprecations`. Per impostazione predefinita la console non mostra avvisi (vedi [Nomi deprecati nella pagina in esecuzione](#nomi-deprecati-nella-pagina-in-esecuzione)).
2. **Rimosso** (`removed`). La distribuzione non contiene più il codice che gestiva il vecchio nome. Il componente smette di leggerlo e di registrarlo in `SF.deprecations`. La voce rimane nel registro: permette di aggiornare anche un progetto fermo a una release precedente.

## Scadenze

La **rimozione periodica** avviene il primo giorno di ogni mese.
- Un nome viene rimosso alla **prima scadenza mensile che cade almeno 30 giorni dopo la deprecazione**.
- La scadenza si può **prorogare una sola volta, per un massimo di 30 giorni**. La richiesta deve indicare quale prodotto dipende ancora dal nome e quando passerà al nuovo. Va presentata prima della scadenza.
- **Sette giorni prima** della rimozione, i controlli del Framework segnalano le voci in scadenza con un avviso. Il controllo continua.

Un nome deprecato il 9 ottobre raggiunge i 30 giorni l’8 novembre. Il primo giorno del mese successivo a questa data è il **1° dicembre**: è allora che il nome viene rimosso. Un nome deprecato il 30 settembre viene rimosso il 1° novembre.

Una voce ancora in fase di compatibilità dopo la data di rimozione impedisce la pubblicazione della release. Il nome deprecato resta disponibile solo fino alla scadenza annunciata.

## Registro delle modifiche

Il **registro delle modifiche** è il file `contracts/changes/journal.json` del repository pubblico [`simai/ui-source`](https://github.com/simai/ui-source), in formato `simai.change-journal`. La distribuzione `ui` non include il registro. Nel repository `ui-source` trovi anche lo strumento `sf-upgrade` (vedi [Usare `sf-upgrade`](/it/guide/connection/updating/#strumento-sf-upgrade)). Il registro raccoglie tutte le modifiche che richiedono un intervento sul progetto. Le nuove voci si aggiungono a quelle esistenti, che rimangono consultabili.

Il file contiene un oggetto JSON con tre campi: il nome del formato, il riferimento alle regole del ciclo di vita e l’elenco delle voci.

```json
{
  "schema": "simai.change-journal",
  "schema_version": 1,
  "policy": "contracts/lifecycle-policy.json",
  "records": [
    {"id": "attribute-type-to-appearance", "stage": "compat", "…": "…"}
  ]
}
```

Gli script che leggono il registro trovano le voci nel campo `records`. Ogni voce fornisce le seguenti informazioni.

| Campo | Informazioni |
| :--- | :--- |
| `id`, `summary`, `recorded_on` | Che cosa è cambiato, per quale motivo e quando è stata aggiunta la voce |
| `kind` | Oggetto della modifica: `attribute` attributo, `value` valore, `event` evento, `class` classe, `token` token, `utility` utilità, `option` impostazione, `property` proprietà, `component` componente, `behaviour` comportamento, `format` nome di un formato dati, `global` nome in `window.SF` |
| `items` | Nome deprecato (`from`), nome sostitutivo (`to`) e componente interessato (`component`). Senza `component`, la voce vale per tutti i componenti |
| `deprecated_on`, `remove_after` | Data di deprecazione e data di rimozione. La voce non indica un numero di release: si applica a tutte le release il cui registro sorgente la contiene già (campo `build_inputs.source.commit` della scheda di release) |
| `stage` | `compat` oppure `removed` |
| `rewrite` | Indica se la sostituzione è automatizzabile (`rename-attribute`, `rename-value`, `rename-event`, `rename-class`…, `replace-component`), richiede un intervento manuale (`manual`) o non è necessaria (`none`) |
| `examples`, `manual` | Esempio prima e dopo la sostituzione e istruzioni per l’intervento manuale |
| `extended_to`, `extension_reason` | Eventuale proroga |
| `removed_on`, `removed_in_pair` | Data e release della rimozione |

Esempio abbreviato: `items` contiene un solo componente.

```json
{
  "id": "attribute-type-to-appearance",
  "stage": "compat",
  "kind": "attribute",
  "items": [{"component": "sf-button", "from": "type", "to": "appearance"}],
  "deprecated_on": "2026-10-09",
  "remove_after": "2026-12-01",
  "rewrite": "rename-attribute",
  "examples": {
    "before": "<sf-button type=\"outline\">",
    "after": "<sf-button appearance=\"outline\">"
  }
}
```

La voce indica se è possibile sostituire il nome automaticamente (`rewrite`), fino a quando funziona (`remove_after`) e come deve apparire il codice aggiornato (`examples`). Per vedere come lo strumento utilizza queste informazioni, leggi [Esempio di applicazione di una voce del registro](/it/guide/connection/updating/#esempio-di-applicazione-di-una-voce-del-registro).

Il registro viene aggiornato ogni mese. Per l’elenco corrente delle modifiche, consulta direttamente il file.

## Nomi deprecati nella pagina in esecuzione

I componenti Smart registrano gli attributi e i valori deprecati che leggono tramite un alias. Puoi consultare l’elenco direttamente nel browser:

```js
SF.deprecations.list();
```

Ogni riga indica il componente, il tipo (attributo o valore), il nome deprecato, quello canonico e il numero di occorrenze. Per impostazione predefinita la console non mostra avvisi. Per visualizzarli subito, aggiungi l’attributo all’elemento radice:

```html
<html data-sf-deprecations="warn">
```

In alternativa, esegui `SF.deprecations.warn = true`.

Quando consulti l’elenco, tieni conto di questi limiti:

- L’oggetto `SF.deprecations` è disponibile appena caricato `core.js`, anche nelle pagine prive di componenti Smart. Si popola quando un componente legge un vecchio nome.
- Contiene gli attributi e i valori letti dai componenti Smart.
- Registra solo i nomi letti tramite alias. Alcuni nomi precedenti sono gestiti direttamente dal codice del componente e non vengono registrati nemmeno con `data-sf-deprecations="warn"`: un esempio è `scheme` con una parola di stato in `sf-badge`. La colonna «Stato» nella tabella «Nomi precedenti» della scheda del componente indica quali nomi vengono rilevati. Anche se l’elenco è vuoto, la pagina potrebbe contenere altri nomi deprecati. Per una verifica completa usa `sf-upgrade`.
- Per individuare classi, utilità, token e nomi di eventi deprecati, usa `sf-upgrade` sui sorgenti del progetto (vedi [Usare `sf-upgrade`](/it/guide/connection/updating/#strumento-sf-upgrade)). Ad esempio, la voce `token-heading-font-unused` prevede la rimozione dal core delle variabili `--sf-heading--font-family`, `--sf-heading--font-weight` e `--sf-heading--font-style` dopo il 1° dicembre 2026: nessuna regola le legge più. Per impostare famiglia e peso dei titoli (`h1`–`h6`, `sf-h-1`…`sf-h-6`) usa `--sf-heading--family` e `--sf-heading--weight`; per i titoli grandi `sf-display-*` usa `--sf-display--family` e `--sf-display--weight`. Puoi anche applicare una classe al titolo. La migrazione manuale consiste nel trasferire i valori nelle nuove variabili e rimuovere le precedenti dal tema del progetto (vedi [Tutte le variabili](/it/guide/colour/all-tokens/)).
