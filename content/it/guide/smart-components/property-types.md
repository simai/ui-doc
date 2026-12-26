---
title: "Galleria dei tipi di proprietà"
description: "Tutti i tipi di proprietà di SF.fieldRenderers e le relative varianti, affiancati in modalità di visualizzazione e modifica."
---

# Galleria dei tipi di proprietà

Le schede dei record, le tabelle, le impostazioni del sito in Larena e i moduli di altri prodotti usano lo stesso set di [campi per tipo di proprietà](/it/guide/smart-components/field-renderers/). La galleria mostra ogni tipo e variante in due modalità affiancate, così puoi confrontare come si legge e come si modifica un valore. L’elenco proviene da `SF.fieldRenderers.registry`: i nuovi tipi inclusi in un rilascio compaiono automaticamente.

## Tutti i tipi

Attiva «Sola lettura» per vedere un campo con la modifica disabilitata. Quando modifichi un valore, la pagina host lo riceve tramite `setFieldValue`. La riga sotto la tabella mostra ciò che ha ricevuto.

:::example {id="guide/property-types/gallery" label="Tutti i tipi"}
:::

## Come leggere la galleria

- **Tipo** indica il nome e il codice `propertyType`, seguiti dalla variante (`variant`) quando presente.
- **Visualizzazione** usa `renderViewField` per mostrare il valore nella scheda del record. La pagina rappresenta un valore vuoto con un trattino.
- **Modifica** usa `renderEditField` al livello dimensionale `1/2` per mostrare il controllo del campo. I selettori di record (`user`, `record`, `relation`) ricevono un breve elenco dall’host. Il campo `lookup` ricava le opzioni da `options`.
- I file della galleria sono disponibili in visualizzazione. L’host può abilitare il caricamento tramite `startFieldUpload` e `getFieldUploads`.

Per i valori accettati e restituiti da ciascun tipo, consulta le tabelle [Valori per tipo](/it/guide/smart-components/field-renderers/#valori-per-tipo) e [Host e modifiche](/it/guide/smart-components/field-renderers/#host-e-modifiche).
