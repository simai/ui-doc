---
title: "Regole per gli autori"
description: "Rigenera i file dopo una modifica al contratto, aggiorna l’istantanea della vista iniziale dopo una modifica visiva e incrementa la versione quando cambiano i file del componente."
---

# Regole per gli autori

Per rilasciare una coppia di versioni di SIMAI Framework devono essere soddisfatti tre requisiti. I controlli di rilascio li verificano automaticamente.

| Che cosa è cambiato | Che cosa fare | Che cosa verifica il controllo |
|:---|:---|:---|
| `component.json`, `examples.json` o `lang/` | Rigenera i file del componente. | La build rifiuta la directory se un file generato differisce da quello prodotto dai sorgenti. |
| L’aspetto del componente, inclusi template, stili, stringhe o icone | Acquisisci una nuova istantanea della vista iniziale. | Un’istantanea obsoleta impedisce al candidato al rilascio di superare la verifica. |
| Un qualsiasi file del componente | Incrementa la versione in `component.json`. | La verifica di rilascio segnala un errore se l’hash cambia e la versione resta invariata. |

## Rigenerare i file dopo una modifica al contratto

Nello standard 1.4 l’autore scrive cinque file. La build genera `rule.js`, `aliases.json`, `smart.manifest.json`, `meta.mjs`, i file per Studio e `probe.json`. Vedi [Directory del componente](/it/guide/smart-components/folder/#directory-del-componente). Dopo aver modificato i sorgenti, rigenera i file da `simai/ui-source`:

```sh
node scripts/generate-component-files.mjs --write --component tree
```

- Usa `--check` per confrontare i file senza scriverli. Se trova differenze, il comando segnala un errore. Il test del contratto usa questa opzione.
- Usa `--package <directory-pacchetto>` per eseguire la stessa operazione sui componenti di un pacchetto.
- Le modifiche manuali ai file generati fanno fallire la verifica della directory e vengono sovrascritte alla generazione successiva.

## Acquisire una nuova istantanea dopo una modifica visiva

La build acquisisce in un browser la vista iniziale del componente. Registra l’istantanea in Git insieme ai sorgenti. Vedi [Istantanee generate durante la build](/it/guide/smart-components/first-paint/#istantanee-generate-durante-la-build). Dopo una modifica visiva, esegui in `simai/ui-source` questo comando indicando la directory prodotta dalla build:

```sh
node scripts/snapshot-first-paint.mjs <directory-di-build> tree
```

- Il nome della directory finale (`tree` per `sf-tree`) limita l’acquisizione a un componente. Omettilo per acquisirli tutti.
- Il candidato al rilascio usa `--check`: la verifica lascia intatti i file e segnala le istantanee mancanti o obsolete.
- Includi nella modifica i file nuovi o aggiornati di `static/`.
- Se il segnaposto generato non è corretto, per esempio perché un’impostazione determina quante righe ripetere, scrivi `skeleton.html` e dichiaralo in `presentation.skeleton.file`. È il meccanismo previsto per correggere l’istantanea.

## Incrementare la versione quando cambiano i file

Ogni unità di SIMAI Framework ha una scheda `simai.linkage` 1.0.0 con ID, versione, hash del contenuto di tutti i file e dipendenze. Per un componente smart la scheda deriva da `component.json`.

- **Incrementa la versione quando cambiano i file.** Per una correzione che mantiene l’interfaccia, incrementa il terzo numero. Per un’aggiunta retrocompatibile, incrementa il secondo. Per una modifica che richiede un intervento di chi usa il componente, incrementa il primo.
- **Aggiorna la versione nel manifesto.** Il comando ricalcola hash e dipendenze. Dopo aver modificato i file e incrementato la versione, esegui in `simai/ui-source`:

  ```sh
  npm run linkage:write
  ```

  Per verificare le schede senza modificarle, esegui `npm run linkage:check`.
- Le versioni possono solo aumentare. Gli ID sono stabili e non si riutilizzano. Per cambiare nome, crea un nuovo ID e indica il vecchio nome con la data nel registro delle modifiche.
- Se l’hash di un’unità è cambiato ma la versione resta invariata, la verifica blocca il rilascio.

## Perché servono queste verifiche

Ogni coppia di versioni include un inventario con ID, versione e hash di ogni unità. La documentazione, la libreria Figma e i progetti registrano la versione e l’hash delle unità che usano. Un comando di ui-builder confronta i dati con l’inventario del nuovo rilascio. Per ogni utilizzo indica se l’unità è aggiornata, se c’è un aggiornamento, se occorre intervenire, se un vecchio nome resta valido fino a una certa data o se l’unità è stata rimossa. Il confronto è attendibile solo se la versione segue le modifiche ai file e l’istantanea rispecchia l’aspetto.

## Vedi anche

- [Primo disegno e caricamento differito](/it/guide/smart-components/first-paint/): istantanee, segnaposto e verifica 24.
- [Verifiche](/it/guide/smart-components/quality/): controllo 27a sulla corrispondenza tra modifiche ai file e versione.
- [Directory e manifesto del componente](/it/guide/smart-components/folder/): `component.json` e versione del componente.
