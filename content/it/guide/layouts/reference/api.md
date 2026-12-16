---
title: "API di compilazione e rendering"
description: "Le funzioni di Composition sono disponibili nel browser in SF.Composition e come modulo ESM nella distribuzione ui."
---

# API di compilazione e rendering

Nel browser trovi le funzioni in `SF.Composition`. La distribuzione `ui` le fornisce anche come modulo ESM (`distr/core/js/composition/index.mjs`), con gli stessi nomi esportati e lo stesso oggetto come esportazione predefinita. Un prodotto lato server può quindi usare il modulo senza dipendere dal repository sorgente del Framework.

| Operazione | Funzione | Risultato |
|:---|:---|:---|
| `resolveRecipe(recipe, context)` | Risolve la Recipe | Promise con `document`, `dependencyReceipt`, `trace` e `diagnostics` |
| `validate(document, registry, options)` | Valida il Document in modo sincrono | `valid` e `diagnostics` |
| `normalize(document, registry, options)` | Valida il documento e lo converte nella forma canonica | Promise con `document`, `digest`, `dependencies` (risorse e binding) e `diagnostics` |
| `render(document, context)` | Valida, normalizza e genera l’HTML | Promise con `html`, `assets`, `hydration`, `digest` e `diagnostics` |
| `extendRegistry(manifests, renderers)` | Combina i tipi integrati con quelli forniti | Registro dei tipi |
| `createRegistry(manifests, renderers)` | Costruisce il registro esclusivamente dai manifest forniti | Registro dei tipi |
| `BUILTIN_TYPE_MANIFESTS` | — | Manifest dei tipi integrati |
| `checkPortValue(type, value)` | Verifica il valore di una porta secondo il tipo dichiarato. Vedi [Tipi di valore delle rotte](/it/guide/layouts/reference/value-types/) | Copia immutabile del valore oppure `TypeError` |
| `VALUE_TYPES` | — | Elenco chiuso dei tipi. Per ciascuno fornisce `summary`, `schema` e `check` |
| `checkFragmentDescriptor(descriptor)` | Verifica il descrittore di un frammento. Vedi [Frammenti di interfaccia](/it/guide/layouts/building/interface-fragments/#convalida-un-descrittore) | Elenco dei problemi, vuoto se il descrittore è valido |
| `publishEffects(effects, {origin})` | Pubblica gli effetti della risposta di una porta sulle uscite dell’host della pagina `<sf-page-host>`. Vedi [Host della pagina](/it/guide/layouts/building/interface-fragments/#host-della-pagina) | `{published, refused}` |
| `compositionTypeFromSmartManifest(manifest)` | Ricava il manifest del tipo da quello di un componente smart. Vedi [Contratto dichiarativo](/it/guide/layouts/building/smart-component/#contratto-dichiarativo) | Manifest del tipo |

Nel browser il modulo registra automaticamente gli elementi `sf-composition-scope`, `sf-page-host` e `sf-fragment`. Esporta anche le funzioni che li registrano, rispettivamente `defineCompositionScope()`, `definePageHost()` e `defineFragmentBoundary()`. Solo la prima è disponibile in `SF.Composition`. Le funzioni accettano un registro di elementi (per impostazione predefinita `customElements`) ed evitano di registrare due volte lo stesso elemento.

L’esempio mostra l’intero percorso dalla Recipe all’HTML:

```js
const assembled = await SF.Composition.resolveRecipe(recipe, {
  trustedContext: {scope: 'example-site-17'}, // ambito del sito fornito dal prodotto
  inputs,            // snapshot di simai.composition.inputs
  ports,             // {readReference, readInput}: il prodotto implementa la lettura delle sorgenti
  registry,          // registro dei tipi, se sono presenti tipi personalizzati
  executionContract  // {contractDigest, registryDigest, rendererDigest}
});
if (!assembled.document) return showDiagnostics(assembled.diagnostics);
const result = await SF.Composition.render(assembled.document, {registry});
```

Per usare queste operazioni:

- Le `ports` sono **porte di lettura delle sorgenti**. Il prodotto le implementa e verifica i permessi di accesso. Le porte host dei componenti smart hanno un altro ruolo. Le porte che instradano i valori vengono passate separatamente in `compositionPorts`.
- Senza `registry`, la validazione riconosce solo i tipi integrati. Per validare e visualizzare un documento con un tipo personalizzato o un nodo smart, usa `extendRegistry([...])`, che comprende sia i tipi integrati sia quelli aggiunti. Con `createRegistry(elenco)` il registro contiene solo i tipi elencati. Se mancano quelli integrati, `layout.page` e gli altri producono `type_unknown`. I manifest integrati si trovano in `SF.Composition.BUILTIN_TYPE_MANIFESTS`. Chiamare `extendRegistry(elenco)` equivale a chiamare `createRegistry([...BUILTIN_TYPE_MANIFESTS, ...elenco])`.
- `render()` esegue già la validazione e la normalizzazione. Se il documento non è valido, `html` è vuoto e `diagnostics` ne indica la causa. Non serve chiamare prima `validate()` e `normalize()`.
- Per calcolare `digest`, `render()` usa `crypto.subtle`. Il browser lo espone solo in un contesto sicuro, cioè su `https` o su `localhost`. Con un altro indirizzo su semplice `http`, `render()` genera `composition_crypto_unavailable`. Se manca il renderer di un nodo, il nodo viene saltato e viene restituito `renderer_unavailable`. Pubblica il risultato solo se la diagnostica è vuota.
- Nel risultato di `render()`, `assets` elenca le dipendenze dell’HTML. I nodi smart usano `smart/<nome>`, le colonne `composition/layout`. Se è attivo, il Loader carica automaticamente i componenti smart in base ai tag. Senza Loader, `smart/<nome>` corrisponde alla cartella `distr/smart/<nome>/` della distribuzione. Non esiste un file chiamato `composition/layout`. La griglia delle colonne usa le utilità di SIMAI Framework incluse in `core.css`, come descritto in [Tipi integrati](/it/guide/layouts/introduction/levels/#tipi-integrati).
- Il prodotto implementa le `ports` di `resolveRecipe()` per leggere gli input e le versioni esatte dei modelli dopo aver controllato l’accesso. Il renderer riutilizza i dati ottenuti.

## Contesto di `render()`

Il secondo argomento di `render(document, context)` è un oggetto con queste chiavi:

| Chiave | Contenuto |
|:---|:---|
| `registry` | Registro dei tipi creato con `extendRegistry()` o `createRegistry()`. Se omesso, vengono riconosciuti solo i tipi integrati |
| `options` | Opzioni di validazione e normalizzazione. Con `limits` sostituisci i limiti predefiniti. In `supportedExtensions` elenchi le estensioni obbligatorie gestite. In `ports` passi i manifest delle porte di instradamento per `layout.scope`. Con `unknown: 'refuse'` (impostazione predefinita), `type_unknown` rende il documento non valido. Con `'placeholder'`, utile nell’area di lavoro dell’editor, lo stesso codice diventa un avviso. Al posto del nodo appare `.sf-composition-unknown` con il nome del tipo, senza dati né regioni. Usa `embedded: true` se la pagina ospitante ha già una regione principale, per esempio nell’editor. Il renderer genera `layout.page` e la `layout.region` principale come elementi ordinari con `data-sf-composition-landmark="main"`, lasciando un solo `<main>`. Il valore predefinito di `embedded` è `false`. Un valore diverso da un booleano genera un errore |
| `resolveBinding` | Funzione facoltativa `(binding, {document, node})`. Il renderer riceve il risultato in `resolvedBindings`, indicizzato per il campo `target` del binding |
| `resolveSource` | Funzione facoltativa `(src, {node})` per gli host che gestiscono le proprie immagini. In `content.figure` e `content.media` il documento conserva un identificatore, per esempio `media:<id>`, che la funzione converte in un indirizzo al momento del rendering. Si applicano le regole per gli indirizzi del documento. Sono ammessi anche URL `blob:` della stessa origine della pagina. Un indirizzo non ammesso viene omesso e produce `unsafe_url` in `diagnostics` |
| `media` | Funzione facoltativa `(ref, {node, field})` per risolvere i riferimenti multimediali della porta del documento. In `src` di `content.figure` e `content.media` o in `href` di `content.file`, un riferimento `media:<id>` è valido anche senza la funzione. Se disponibile, la funzione restituisce un indirizzo, soggetto alle stesse regole. Se manca la funzione o l’indirizzo, il blocco viene disegnato come segnaposto: l’immagine lascia uno spazio vuoto con le sue proporzioni (16:9 se sconosciute), il file mostra il nome senza collegamento, mentre un file senza nome non viene disegnato affatto sulla pagina (nell’editor appare come riga con un nome vuoto); il riferimento stesso non viene mai mostrato al posto del nome. Il renderer segnala `media_unresolved` in `diagnostics` e completa la pagina |

I componenti smart rilevano la lingua della pagina e non richiedono un’opzione nel contesto. Anche `validate(document, registry, options)` e `normalize(document, registry, options)` accettano gli stessi `registry` e `options`.

## Inserire `result.html` nella pagina

I renderer integrati e quello dei nodi smart applicano l’escape al testo e ai valori degli attributi. La validazione precedente al rendering rifiuta i collegamenti pericolosi (`unsafe_url`) e campi quali `html` e `script`. Puoi quindi inserire il `result.html` dei tipi integrati e dei nodi smart come markup, per esempio con `innerHTML`. Il risultato non contiene script. Il Loader attiva gli elementi smart.

Per un tipo personalizzato, il renderer del progetto genera l’HTML ed è responsabile dell’escape dei dati del nodo. Vedi [Tipi personalizzati](/it/guide/layouts/reference/custom-type/). La configurazione della politica di sicurezza dei contenuti (CSP) della pagina spetta al progetto.
