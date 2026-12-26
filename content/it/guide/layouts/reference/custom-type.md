---
title: "Tipi personalizzati"
description: "Come definire, registrare e verificare un tipo di nodo personalizzato per una struttura ricorrente che i tipi integrati non consentono di rappresentare."
---

# Tipi personalizzati

Definisci un tipo personalizzato quando devi rappresentare più volte una struttura che non puoi comporre con i tipi integrati.

1. Individua il ruolo dell’elemento nella pagina e spiega perché i tipi integrati non bastano.
2. Descrivi nel manifest i dati, le impostazioni, gli slot, le varianti grafiche, il renderer e le risorse del tipo.
3. Registra il renderer con il nome dichiarato nel manifest.
4. Prepara un esempio valido e uno con errori, per esempio con uno slot sconosciuto e un collegamento pericoloso. Verifica che il secondo venga rifiutato.
5. Includi nella documentazione lo stesso file che ha superato la verifica.

Dove definire il tipo e il renderer:

- Per un tipo di uso generale, usa il repository del Framework. Per un tipo specifico del tuo dominio, usa un’estensione controllata dal progetto.
- Tieni il renderer e il codice eseguibile fuori dal documento.

Il kit per gli autori di blocchi comprende un modello, un generatore e i controlli per questi tipi. Vedi [Creare un blocco personalizzato](/it/sets/editor/blocks/).

## Esempio di griglia di prodotti

Il tipo `project.product-grid` ammette lo slot `items`, il preset `cards` e la risorsa `project/product-grid`. Il [manifest del tipo](/it/guide/layouts/reference/type-manifest/) segue il formato `simai.composition.type-manifest`. L’esempio valido verifica l’ordine delle schede. I casi negativi verificano che il sistema rifiuti sia uno slot sconosciuto sia un collegamento pericoloso.

1. Definisci `project.product-grid` nel manifest.
2. Registra un renderer con lo stesso nome.
3. Prepara un esempio valido con due schede.
4. Aggiungi un esempio con uno slot sconosciuto e verifica che venga rifiutato.
5. Includi nella documentazione il file di esempio verificato.

## Registrare il tipo

Registra il tipo insieme al suo renderer. `SF.Composition.extendRegistry(manifests, renderers)` crea un registro che comprende i tipi integrati, tra cui `layout.page`, `layout.columns` e `content.paragraph`, e quelli che hai definito. La chiave in `renderers` deve corrispondere a `renderer.name` nel manifest.

```js
const registry = SF.Composition.extendRegistry(
  [productGridManifest],
  {
    'project.product-grid': ({node, slots}) =>
      `<div class="project-product-grid" data-sf-composition-id="${node.id}">${slots.items}</div>`,
  },
);

const {html, diagnostics} = await SF.Composition.render(compositionDocument, {registry});
```

Il renderer riceve un oggetto con i seguenti campi:

- `node` è il nodo già validato.
- `slots` contiene l’HTML già generato per gli slot. Leggilo come stringa tramite il nome dello slot o come array in `slots.<nome>List`.
- `manifest` è il manifest del tipo.
- `context` è il contesto di `render()`.
- `resolvedBindings` contiene i risultati di `resolveBinding`, indicizzati per il campo `target` di ciascun collegamento.

Il renderer restituisce una stringa HTML. L’HTML degli slot è già sicuro. Spetta invece al renderer applicare l’escape ai dati e alle impostazioni del nodo, perché il Framework inserisce l’HTML ricevuto senza modificarlo. Se il nodo dev’essere selezionabile nell’editor, aggiungi l’attributo `data-sf-composition-id`. Nell’esempio puoi inserire direttamente `id` perché lo schema ammette solo lettere latine, cifre e i caratteri `.`, `_`, `:` e `-`. Il testo libero richiede l’escape. Gli errori del documento vengono restituiti in `diagnostics` e non generano eccezioni.

`SF.Composition.createRegistry(manifests, renderers)` crea un registro contenente solo i tipi forniti. È utile per verificare un singolo tipo. Per ottenere i manifest dei tipi integrati, usa `SF.Composition.BUILTIN_TYPE_MANIFESTS`.
