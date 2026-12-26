---
title: "Strumenti per l’IA"
description: "Usare il riepilogo leggibile dalle macchine, i manifesti di esempio e il catalogo delle parti per comporre schermate e applicare modifiche puntuali ai manifesti."
---

# Strumenti per l’IA

Il file `simai.smart-component.ai.json` riunisce in un riepilogo leggibile dalle macchine quanto serve a uno strumento per l’IA per lavorare con i componenti smart. In caso di divergenze fa fede lo standard completo.

## Come viene generato il riepilogo

Ogni release esegue `build-ai-summary.mjs` per generare il riepilogo da quattro fonti:

- Lo standard e il suo modello di regola.
- Verbi, mutazioni ed eventi del vocabolario.
- Manifesti validi di esempio per una parte, una vista di record, l’eliminazione con conferma, sezioni con caricamento differito, una composizione annidata, un modulo condizionale e un elenco il cui ramo alternativo legge l’esito. Gli esempi includono un layout con schede sopra `<x-role>` e due file di lingua con titoli dei ruoli, messaggi per codice e plurali, etichette delle opzioni fisse e delle colonne.
- Il catalogo di parti, `parts-catalogue.json`, generato da `build-parts-catalogue.mjs`. Questa è l'unica fonte per le interfacce di parti nel riepilogo.

Il **catalogo delle parti** elenca le interfacce dei componenti distribuiti con SIMAI Framework e i suoi set, usando i nomi dello standard. Ogni parte distribuita ha `real: true` e un riferimento al sorgente. Le parti di prova coprono i casi privi di un componente distribuito e riportano `real: false`. Il catalogo elenca separatamente in `words` le impostazioni testuali visibili all’utente, come `label`, `text`, `title`, `placeholder`, `hint` e i nomi che terminano con questi termini.

La verifica 37 controlla ogni esempio incorporato insieme al layout e ai file di lingua: devono superare i controlli del manifesto, della composizione e delle lingue. Controlla inoltre che il catalogo incorporato coincida con `parts-catalogue.json`.

## Contenuto del riepilogo

| Sezione | Contenuto |
|:---|:---|
| `model` | Quattro gruppi di membri dell'interfaccia, i tipi `leaf` e `assembly`, e l'elenco dei campi di primo livello consentiti |
| `assembly` | Le chiavi e i loro proprietari, le chiavi derivate, la struttura dei ruoli, i trigger delle regole, i passaggi, le letture, le condizioni, la concorrenza, l'ordine di esecuzione, il frame di assemblaggio, gli ID di istanza e l'ambito |
| `host_answers`, `data_states` | Risposte host, incluso il risultato `cancelled` e i sette stati dei dati |
| `events`, `verbs` | Verbi di eventi, schemi di denominazione DOM, eventi di streaming, forme proibite e ogni verbo di vocabolario con il suo payload e l'etichetta russa |
| `page` | Il pulsante `data-sf-action` e tre tipi di slot |
| `look`, `language`, `naming` | Aspetto, precedenza lingua, regole di denominazione, prefissi pacchetto e nomi riservati |
| `first_paint`, `saving` | Segnaposto e primo disegno di una composizione, formato del manifesto salvato, patch e gestione delle versioni |
| `quality_profile` | Limiti per la finestratura (300 record), nodi DOM per record (30), tempo di rendering e profondità della catena di causa (32) |
| `recipes` | Schemi per compiti comuni |
| `do_not` | Pratiche vietate |
| `manifest_examples` | Manifesti completi e validi con layout e file di lingua. Usane la struttura e scegli i nomi adatti alla tua composizione. |
| `parts_catalogue` | Parti disponibili, le loro interfacce, il flag `real` e le impostazioni delle stringhe elencate in `words` |
| `source_files` | Percorsi dello standard, del vocabolario, degli esempi, del registro e dello script di build |

## Estratto

```json
{
  "schema": "simai.smart-component.ai.v2",
  "standard": "simai.smart-component 1.3.14",
  "vocabulary": "simai.smart-vocabulary 1.1.5",
  "events": {
    "declared_as": "il verbo (open, saved, change)",
    "request": "<tag>-<verb> (sf-table-open)",
    "fact": "<tag>-<verb>ed (sf-property-view-saved)",
    "no": ["colons", "-intent suffix", "nomi dei ruoli nei nomi degli eventi DOM", "sf- nel nome di un evento del manifesto"]
  },
  "recipes": [
    {"task": "aprire una finestra modale da un pulsante della pagina",
     "do": "<button data-sf-action=\"<modal-id>.open\">"}
  ],
  "parts_catalogue": {
    "parts": {
      "sf-search-field": {"real": false, "family": "field",
        "words": ["label", "placeholder"],
        "values": {"query": {"type": "string", "default": ""}},
        "events": {"change": {"carries": {"query": "string"}}},
        "actions": {"reset": {}}}
    }
  },
  "quality_profile": {"window_from_entries": 300, "nodes_per_entry": 30, "cause_chain_depth": 32}
}
```

## Usare il riepilogo

1. **Leggi il modello.** L’interfaccia pubblica è composta da quattro elenchi: impostazioni, valori, eventi e azioni. Usali per determinare cosa espone il componente.
2. **Scegli le parti dal catalogo.** Associa le impostazioni e i valori dichiarati, ascolta gli eventi dichiarati per verbo e invoca le azioni dichiarate. Una parte di un partner entra in una composizione tramite un’interfaccia `accepts`.
3. **Parti da un esempio.** Scegli in `manifest_examples` la composizione più simile, conservane la struttura e adattane i nomi.
4. **Segui le ricette.** In `recipes` trovi come visualizzare i record del server, mostrare o nascondere una parte, ricavare un totale da più chiavi, aggiungere o rimuovere righe, impedire invii duplicati, mostrare e interrompere una risposta in streaming, aggiungere un componente di un partner, scorrere pagine di record, etichettare le colonne di una tabella, mostrare un errore dell’host e passare una porta a una parte interna.
5. **Confronta il risultato con `do_not`.** Evita espressioni, cicli e concatenazioni di stringhe nei manifesti. Non usare `latest` per le mutazioni. Dichiara gli eventi per verbo. Metti nei file di lingua i testi delle impostazioni, delle opzioni fisse e delle colonne. Collega le parti tramite dati e regole della composizione. Sviluppa i componenti condivisi nel repository del framework o del set che li gestisce.
6. **Controlla il vocabolario.** Scegli un verbo evento da `verbs`. Introduci un verbo specifico per un componente solo quando il vocabolario non ha corrispondenza adatta.

## Applicare una patch al manifesto

Aggiorna il manifesto tramite JSON Patch (RFC 6902). Lo strumento conserva i byte delle sezioni intatte: il diff mostra solo le modifiche. Prima di modificare una voce per indice, verifica l’ID atteso con `test`:

```json
[
  {"op": "test", "path": "/rules/2/id", "value": "r-open"},
  {"op": "replace", "path": "/rules/2/steps/0/to", "value": {"from": "id"}}
]
```

Se la posizione contiene ormai un’altra regola, la patch fallisce. Dopo averla applicata, esegui i consueti controlli sul manifesto.

## Dove si trova il riepilogo

Il riassunto, lo standard completo, il vocabolario e l'edizione russa abbreviata si stanno spostando su `src/core/contracts/standards/simai.smart-component/<version>/` in `simai/ui-source`.

## Regole operative

[Lavorare con l’IA](/it/guide/standards/ai/) descrive precedenza delle fonti, pratiche vietate e rendicontazione per SIMAI Framework. La [mappa degli standard](/it/guide/standards/map/) raccoglie i requisiti di `simai.ai-development`. Per i componenti smart valgono anche queste regole:

- **Inizia con il contratto.** Leggere `component.json` e il riassunto leggibile dalla macchina prima di trarre conclusioni dal codice di implementazione o da uno screenshot.
- **Usa l’interfaccia dichiarata.** Il codice della pagina e del progetto può usare impostazioni, valori, eventi e azioni dichiarati nel manifesto, variabili CSS pubbliche e nomi pubblici di `window.SF` elencati nell’[API JavaScript](/it/guide/connection/js-api/). Nel nuovo markup usa attributi documentati e nomi correnti.
- **Modifica i sorgenti.** Intervieni sui cinque file gestiti dall’autore nella directory del componente e rigenera gli altri. Vedi [Regole per gli autori](/it/guide/smart-components/authors/).
- **Dichiara le chiavi della porta lette dal componente.** Includi tutte le chiavi effettivamente usate.
- **Preserva i tipi del payload degli eventi.** Se il payload può contenere file o date, evita di copiare `detail` tramite JSON.
- **Verifica nel browser.** Prova il risultato con la versione del framework fissata dal progetto e indica cosa hai verificato e cosa resta da provare.

## Vedi anche

- [Nomi e vocabolario condiviso](/it/guide/smart-components/names/) spiega i verbi e i termini dei dati.
- [Regole](/it/guide/smart-components/rules/) spiega la struttura delle regole descritta in `assembly`.
- [Studio](/it/guide/smart-components/studio/): salvataggio dei manifesti e propagazione dei nuovi nomi.
- [Lavorare con l'AI](/it/guide/standards/ai/) copre le regole generali di sviluppo AI per SIMAI Framework.
