---
title: "Creare blocchi personalizzati"
description: "Come registrare i blocchi forniti dall’applicazione nel catalogo dell’editor di pagine."
---

# Creare blocchi personalizzati

Un blocco è un elemento che un autore inserisce nell’editor di pagina, ad esempio un’intestazione, una scheda, un layout di colonna o una tabella. Gli sviluppatori possono estendere SIMAI Framework con blocchi personalizzati. Compaiono insieme ai blocchi incorporati nel catalogo dell’editor e possono avere le proprie varianti, parametri e dati.

Qui un **blocco** è un tipo di nodo Composition creato con gli strumenti per gli autori di blocchi. Puoi inserirlo nella pagina (profilo `structured-content`) o nel layout (profilo `ui-layout`) insieme ai tipi di SIMAI Framework. Lo visualizza lo stesso `SF.Composition.render` e lo modificano gli stessi editor. Il blocco inteso come modello Recipe ([Blocco](/it/guide/layouts/building/block/)), invece, combina nodi esistenti e non ha un proprio manifesto.

I blocchi personalizzati utilizzano i formati SIMAI Framework esistenti:

- **Manifesto del tipo** (`simai.composition.type-manifest`, versione 1 dello schema): nome, dati, parametri, slot, renderer e risorse ([Manifest del tipo](/it/guide/layouts/reference/type-manifest/));
- Manifesto dell’editor (`simai.composition.editor-manifest`, versione dello schema 1): campi della forma dei parametri;
- rendere, la funzione che trasforma un nodo in HTML.
- Esempi pratici (`simai.composition.structured-content-conformance-case`, versione dello schema 1): documenti contenenti un blocco e ciò che rappresentano.

Il set è disponibile nel repository di SIMAI Framework, nella cartella [`kits/block/`](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/kits/block): un modello di partenza, un generatore e un controllo che lo sviluppatore esegue sul proprio blocco. Il link conduce alla fonte del rilascio `ui-1ed6b6c9a040`, dove è contenuta questa documentazione. Questi strumenti si trovano al di fuori dei sorgenti del SIMAI Framework (`src/`) e non vengono inclusi nelle distribuzioni, né modificano le versioni dei moduli.

Esempi di blocchi creati esclusivamente tramite l’interfaccia – `sample.quote` (citazione dell’autore) e `sample.cards` (blocco con dati: posizione nel catalogo, opzioni, parametri di layout, posizione denominata e collegamento all’host). Si trovano in `src/core/kits/block/` e sono inclusi nella fornitura completa: `distr/core/kits/block/sample-quote/` e `distr/core/kits/block/sample-cards/` all’interno del pacchetto `@simai-studio/ui`. L’host può scaricarli dal CDN, ad esempio `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/kits/block/sample-quote/type.json`.

## Avvio rapido

```bash
node kits/block/new.mjs acme.price-card ../acme-blocks/price-card
node kits/block/check.mjs ../acme-blocks/price-card --update
node kits/block/check.mjs ../acme-blocks/price-card
```

Il primo comando genera un blocco dal modello. Modificare  `type.json`,  `editor.json`,  `words.json`,  `renderer.mjs`,  `style.css`  e  `cases/`. Il secondo comando registra l’output corrente del blocco nei casi di conformità. Rivedere il diff. Il terzo comando controlla il blocco.

Per impostazione predefinita, il checker usa  `src/`  nella stessa verifica del repository. Usa  `--framework <cartella>`  per verificare una build di SIMAI Framework diversa, ad esempio una distribuzione rilasciata ( `--framework ../ui/distr` ). Usa  `--json`  per stampare il report come JSON.

## File del blocco

| File | Formato | Contenuto |
|:---|:---|:---|
| `type.json` | `simai.composition.type-manifest` v1 | Nome, versione, categoria, modalità, profili,  `data_schema`,  `props_schema`, slot, render e risorse |
| `editor.json` | `simai.composition.editor-manifest` v1 | Un campo per parametro |
| `words.json` | `simai.composition.editor-words` v1 | Etichette di campo per lingua |
| `renderer.mjs` | Modulo ES | `export default ({node, slots, locale}) => html` |
| `style.css` | CSS | Il foglio di stile del blocco, dichiarato come una delle sue attività |
| `cases/*.json` | `simai.composition.structured-content-conformance-case` v1 | Un documento e il suo output atteso |

## Spazi dei nomi

Un nome di tipo ha due o più segmenti minuscoli, come in  `<proprietario>.<nome>`. Il primo segmento identifica il proprietario:

- `content.*`  identifica i tipi di contenuto di SIMAI Framework (vedere  [Tipi di contenuto](/it/guide/layouts/content-and-data/content-types/) ).
- `layout.*`  identifica i tipi di layout di SIMAI Framework.
- `smart.*`  identifica i componenti intelligenti di SIMAI Framework in Composizione.
- `<prodotto>.*`  identifica tutti gli altri tipi utilizzando il nome del prodotto proprietario, come in  `acme.price-card`  e  `sample.quote`.

Il correttore rifiuta gli spazi dei nomi di Framework e i nomi che già appartengono a un tipo di Framework ( `type_namespace_reserved`,  `type_taken` ). Lo spazio dei nomi identifica il proprietario. Il  `category`  ( `content`  o  `layout` ) e  `profiles`  determinano dove appartiene il blocco. Un blocco di contenuto dichiara  `category: "content"`. Qualsiasi slot di contenuto può accettarlo. Il suo  `profiles`  include  `structured-content`  e, se funziona anche nei layout,  `ui-layout`

## Dati, parametri e modulo

Un nodo è un’invocazione. Il suo  `data`  contiene il contenuto e il suo  `props`  contiene i parametri.

```json
{"id": "q", "type": "sample.quote", "data": {"author": "Ada Lovelace"}, "props": {"align": "center"},
 "slots": {"default": [{"id": "q1", "type": "content.paragraph", "data": {"content": [{"type": "text", "value": "..."}]}}]}}
```

`data_schema` e `props_schema` sono oggetti privati (`type: "object"`, `additionalProperties: false`). Il validatore ”Composition” legge solo queste parole chiave: `type`, `const`, `enum`, `oneOf`, `minLength`, `maxLength`, `pattern`, `minimum`, `maximum`, `minItems`, `maxItems`, `uniqueItems`, `items`, `required`, `properties`, `additionalProperties: false` (e `title`, `description`, `default` come spiegazioni). Qualsiasi altra parola (`format`, `$ref`, `anyOf`) verrebbe semplicemente ignorata, e un documento che l’autore voleva eliminare verrebbe comunque sottoposto al controllo. Per questo, il controllo di queste parole chiave blocca (`schema_keyword_unsupported`). La chiave, che il formato del documento vieta ovunque (`html`, `script`, `class`, `token`, `password` e altre), non può essere nemmeno la chiave del blocco (`schema_key_forbidden`).

Omettere un parametro quando è uguale al suo predefinito. Dichiarare il valore predefinito nel campo manifesto dell’editor e far usare al render tale valore quando la chiave è assente.

### Manifesto dell’editor

Fornire un campo per ogni parametro e ogni chiave dati scalare che il nodo richiede. Una maschera creata dal manifesto editor da solo deve essere in grado di creare un blocco completo. Altrimenti il checker riporta  `form_required_field_missing`.

```json
{"key": "align", "plane": "props", "target": "align", "property": {"type": "string", "version": 2},
 "constraints": {"min_length": 1, "max_length": 16}, "group": "basic", "visibility": "visible",
 "choices": ["start", "center"], "default": "start",
 "label_key": "sample.quote.align", "help_key": "sample.quote.align_help",
 "capability_hints": ["composition.props.align"], "permission_hints": ["composition.node.update"], "owner": "sample/quote"}
```

`type_version`  lega l’elenco dei campi a una versione di tipo esatto. L’identità della proprietà ( `property` ) e la presenza di  `choices`  seleziona una visualizzazione dei campi pubblicata:

| Aspetto | `property` | `choices` | Risultato |
|:---|:---|:---|:---|
| Scelta | `string`  1 o 2 | Obbligatorio | Elenco di selezione |
| intero | `integer` 1 | Nessuno. Richiede  `min`  e  `max`. | Campo numero |
| Testo | `string` 2 | Nessuno. Richiede  `max_length`  (fino al 2000). | Campo testo |
| Interruttore | `boolean` 1 | no | Interruttore. Omettere  `false`  quando si scrive il valore. |

Due chiavi facoltative del campo:

- `property.format: "media"`: il campo contiene un indirizzo che l’host può
  compilare dal proprio storage; il caricamento produce un riferimento
  `media:<id>`. Anche un indirizzo normale in questo campo è valido. Così sono
  dichiarati `src` di `content.figure` e `content.media` e `href` di
  `content.file`.
- `each: "column"`: valore per colonna della tabella, cioè un array con una
  voce per ogni colonna del campo tabella del blocco, e ogni voce ha il tipo
  del campo. Lo supportano solo la scelta e il numero intero (altrimenti
  `editor_each_kind`), e il campo tabella deve trovarsi accanto, non essere il
  campo stesso (`editor_each_no_table`). Un campo così si modifica insieme alla
  tabella: non ha un campo di riserva nel modulo. Un singolo valore al posto
  dell’array è accettato e vale per ogni colonna.

Impostare  `owner`  sul proprietario del blocco ( `<prodotto>/<nome>` ). I campi incorporati appartengono a  `simai/framework`. Un proprietario errato produce  `editor_owner_foreign`. Memorizza le etichette in  `words.json`. Per ogni lingua, fornire  `label_key`,  `help_key`  e  `<label_key>.<choice>`  per ogni scelta. L’host le registra come stringhe localizzate di qualsiasi componente:

```js
SF.language.register('sample.quote', 'ru', words.words.ru);
```

Per ogni nodo di blocco nei casi di conformità, il correttore costruisce la sua forma usando  `projectEditorFields`  e poi  `renderFieldFallback`  per ogni campo. Prova ogni valore offerto dal modulo nel documento: ogni scelta, entrambe le posizioni di commutazione e gli interi minimi e massimi. Il documento deve rimanere valido dopo ogni sostituzione ( `form_value_breaks_document` ). Questo cattura le scelte che lo schema di tipo non consente.

## Registrazione del renderer

`renderer: {"kind": "registered", "name": "sample.quote"}`  specifica un render fornito da host. L’host aggiunge il tipo accanto al built-in e registra una funzione sotto quel nome:

```js
import type from './sample-quote/type.json' with {type: 'json'};
import drawQuote from './sample-quote/renderer.mjs';

const registry = SF.Composition.extendRegistry([type], {[type.renderer.name]: drawQuote});
const {html, assets, diagnostics} = await SF.Composition.render(document, {registry});
```

`extendRegistry`  mantiene i tipi di SIMAI Framework incorporati.  `createRegistry(list)`  tratta l’elenco fornito come l’intero registro (vedi  [Tipi personalizzati](/it/guide/layouts/reference/custom-type/) ). La stessa chiamata funziona sul server. Il rendering è un modulo ordinario e il runtime Composizione viene eseguito in Nodo ( `core/js/composition/index.mjs`  nella distribuzione rilasciata).

Il render riceve  `{node, slots, locale, context, manifest, resolvedBindings}`  e restituisce una stringa o una promessa che risolve una stringa:

- `node`  è il nodo convalidato come memorizzato nel documento. Trattalo come in sola lettura. Il correttore rileva le modifiche dopo ogni chiamata ( `renderer_mutates_node` ).
- `slots.<nome>`  contiene l’HTML prodotto dal rendering di ogni bambino per l’intero slot.  `slots.<nome>List`  contiene una stringa separata per bambino. Includere ogni slot dichiarato nel tipo nell’HTML ( `renderer_slot_dropped` ).
- `locale`  è la lingua del documento (default  `en` ).
- L’elemento esterno indica `data-sf-composition-id="<id del nodo>"`, esattamente una volta (`renderer_node_id_missing`): attraverso di esso, i redattori del layout, il redattore del testo e il trascinamento individuano il punto sulla pagina disegnata.

Il tipo che non è registrato da nessuna parte, non disegna nulla dove si trova, e `render` informa `renderer_unavailable` in `node:<id>`. Il controllo inizia da questo punto, quindi il nome per cui il renderer del framework SIMAI è già attivo, viene individuato immediatamente (`renderer_name_taken`). Il componente web viene dichiarato come `"kind": "custom-element"`, e in `name` si scrive il tag dell’elemento: questo elemento lo disegna con i parametri specificati negli attributi e lo aggiunge alla lista `hydration` del risultato `render`; lo script dell’elemento host lo connette come risorsa.

## Slot e formattazione del testo

Dichiarare ciò che una slot accetta e i suoi limiti (vedi  [Slot e ordine degli elementi](/it/guide/layouts/building/slots/) ):

```json
"slots": {"default": {"min": 1, "max": 20, "types": ["content.paragraph"]}}
```

`types`  elenca i tipi accettati.  `categories`  ( `content`,  `layout`,  `smart` ) accetta intere categorie. Il validatore rifiuta i bambini al di fuori di tali tipi o categorie ( `slot_child_type_forbidden`,  `slot_child_category_forbidden` ) e i conteggi dei bambini al di fuori di  `min`  e  `max`  ( `slot_cardinality` ). I blocchi fogliari non dichiarano slot.

Inserire il testo con evidenziazioni e link nella posizione del slot, relativo al contenuto (ad esempio, `content.paragraph` o altri tipi di contenuto), e non ai dati propri del blocco. Questa funzione è gestita da un modello di testo integrato basato sul SIMAI Framework: frammenti di testo da `strong`, `em` e `code`, link ai frammenti, componenti integrati ([Testo strutturato](/it/guide/layouts/content-and-data/structured-text/)). A ciascun link viene applicata una regola per l’indirizzo del documento, e il renderer del paragrafo lo tratta, mentre gli editori modificano il testo nella posizione specifica, per ogni paragrafo secondo il suo `data-sf-composition-id`.  Ad esempio, il `sample.quote` memorizza le parole della citazione, mentre l’autore è memorizzato nei dati semplici.

Se un blocco ha bisogno di testo in linea nei propri dati, può riutilizzare lo schema di testo in linea  `content.paragraph`  ( `BUILTIN_TYPE_MANIFESTS.find(({type}) => type === 'content.paragraph').data_schema.properties.content` ). Il validatore applica il criterio URL ai tipi di Framework per nome, quindi il render per un tipo di prodotto deve convalidare i propri dati, inclusi link e URL. Il kit controlla ogni campo di testo in linea e ogni campo stringa il cui schema lo consente inserendo un collegamento  `javascript:`. Respinge l’output che rende quel collegamento.

## Risorse e anteprima sicura

Il paragrafo `assets` specifica cosa è necessario per un blocco disegnato oltre all’HTML. Una parte del framework SIMAI viene chiamata allo stesso modo dei tipi integrati (`component/alerts`, `utility/table-frame`); la tabella di stili del blocco è all’interno del suo namespace (`sample/quote`). `render` restituisce un insieme di risorse per l’intero documento, e l’host si connette a ciascuno degli elementi della lista: una pagina senza citazioni non carica gli stili citati. La tabella di stili del blocco legge le variabili pubbliche del framework SIMAI (`--sf-primary`, `--sf-on-surface`, `--sf-space-*`), quindi si adatta al tema e al modalità scura.

Renderer HTML appare sia nell’anteprima dell’editor che nella pagina del lettore. Rendere l’output sicuro da solo:

- Sfuggi a ogni valore ( `& < > " '` ).
- Controllare ogni URL rispetto al criterio URL del documento: URL relativi, frammenti,  `http:`,  `https:`,  `mailto:`  e  `tel:`.
- Escludere gli elementi  `script`,  `style`,  `iframe`,  `object`,  `embed`,  `form`,  `base`,  `meta`,  `link`  e  `template`,  `on*`  e  `style`  che caricano o eseguono qualsiasi cosa.

Implementa un comportamento come un carosello o un contatore in un elemento personalizzato il cui codice viene caricato come risorsa. Il controllore controlla l’output di ogni caso di conformità ed esercita ogni campo di testo, URL e contenuto in linea con valori ostili ( `output_element_forbidden`,  `output_event_handler`,  `output_unsafe_url`,  `output_unsafe_style` ).

## Versioni

`version` in `type.json` indica la versione del blocco. `type_version` in `editor.json` deve indicare esattamente la stessa versione, altrimenti si ottiene `editor_type_registration_mismatch`. Il documento fa riferimento al tipo, senza specificarne la versione. Un documento salvato con quel tipo deve restare valido e mantenere lo stesso aspetto dopo ogni aggiornamento. La versione segue quindi le regole del kit di conformità ([Versioni e impronte](/it/guide/layouts/reference/versions/)):

- **patch** – correzione del motore di rendering, che conserva l’HTML di tutti gli esempi di test, un nuovo esempio di test e parole corrette.
- — Aggiunto un parametro opzionale o una chiave dati, aggiunto un’opzione di selezione, portato il slot `max`; tutti gli esempi precedenti vengono elaborati senza modifiche.
- **major** – tutto ciò che modifica o riscrive un documento salvato: la chiave è stata rimossa o rinominata, è stata aggiunta una nuova chiave obbligatoria, è stato rimosso un’opzione di selezione, è cambiato l’HTML di un esempio esistente. In questo caso, è necessario che l’host trasferisca prima i propri documenti; altrimenti, il nuovo nome viene registrato, mentre il vecchio rimane registrato finché i documenti lo contengono.

Il correttore segnala una differenza come  `case_html_mismatch`. Se il render è sbagliato, correggerlo. Se la modifica è intenzionale, aggiornare i casi con  `--update`  e urtare la versione.

## Un tipo sconosciuto resta opaco

Un host gestisce un tipo sconosciuto come segue:

- `validate`  riporta  `type_unknown`  al nodo e contrassegna il documento non valido.  `render`  non produce alcun output, quindi gli utenti non vedono mai una pagina parzialmente resa.
- Il precedente editor del contenuto (`sf-editor-content` ([Editor di contenuti](/it/pro/editor/editor-content/))) mostra un nodo sconosciuto come ”spostamento”, memorizza i suoi dati e i suoi slot di byte in byte, e semplicemente lo sposta o lo elimina completamente; lo stesso vale per l’editor di testo con elementi sconosciuti incorporati.
- La convalida avvisa l’host al tipo sconosciuto prima che i dati possano essere persi.

Un documento può quindi passare attraverso un host in cui il suo blocco non è disponibile e essere salvato senza modificare quel blocco. Il checker verifica che un host senza il blocco rifiuti l’intero documento di esempio ( `unknown_not_refused`,  `unknown_drawn` ). Un tipo sconosciuto all’interno dello slot del blocco deve essere ugualmente rifiutato e conservato come ricevuto ( `unknown_child_accepted`,  `unknown_child_drawn`,  `unknown_child_changed` ). Il render deve lasciare intatto ogni byte di nodo ( `renderer_mutates_node` ).

## Modello e generatore

`node kits/block/new.mjs <prodotto>.<nome> <cartella>`  copia  `kits/block/template/`  (il blocco  `product.block-name` ) in una nuova directory. Sostituisce il nome del blocco ovunque lo utilizzino i file: digita e render nomi, chiavi di etichetta, proprietario di campo e nome della risorsa ( `<prodotto>/<nome>` ), e nomi di classe. Il generatore rifiuta gli spazi dei nomi di SIMAI Framework ( `block_namespace_reserved` ) e rifiuta di sovrascrivere una directory non vuota ( `block_folder_not_empty` ). Modificare gli schemi, i campi, le stringhe e le caselle di controllo.

## Verifica

`node kits/block/check.mjs <cartella del blocco>`  esegue cinque gruppi di controlli rispetto al runtime di composizione di SIMAI Framework:

| Gruppo | Cosa verifica |
|:---|:---|
| `manifest` | Convalida  `type.json`  rispetto allo schema pubblicato, controlla lo spazio dei nomi e gli schemi chiusi per le parole chiave supportate, convalida  `editor.json`  con  `validateEditorManifest`  e controlla le visualizzazioni di campo. |
| `renderer` | Controlla che  `renderer.mjs`  esporti una funzione. Il tipo non produce output prima della registrazione e rende il blocco con il suo  `id`  e slot dopo la registrazione. |
| `form` | Controlla che ogni scalare richiesto abbia un campo, che la forma costruisca per ogni nodo di esempio, che tutti i valori offerti mantengano il documento valido e che siano presenti le stringhe localizzate. |
| `output` | Controlla ogni caso in base alle regole del kit di conformità per  `valid`, HTML, diagnostica e risorse. Controlla che ogni output e ogni valore ostile vengano visualizzati in modo sicuro. |
| `unknown` | Controlla le regole di opacità sopra. |

Un gruppo che non può eseguire i rapporti  `SKIP`  con una ragione e il blocco non riesce a controllare. Un  `WARN`  identifica qualcosa che vale la pena aggiungere: un campo per un parametro, un caso che rende una scelta, una stringa mancante o un caso che il blocco dovrebbe rifiutare.

```text
SIMAI Framework block check: sample.quote 1.1.0 (src/core/kits/block/sample-quote)
  PASS  manifest  the type and editor manifests are valid
  PASS  renderer  the renderer is registered and draws the block
  PASS  form      the parameter form builds from the editor manifest
  PASS  output    JSON to HTML gives the expected output, and the output is safe
  PASS  unknown   an unknown type stays safe, the block is kept byte for byte
BLOCK_CHECK_PASS sample.quote@1.1.0 groups=5 cases=7 warnings=0
```

Il codice di uscita è 0 se il blocco passa, 1 se fallisce o 2 se il controllo non può essere eseguito. I test del kit ( `tests/block-author-kit.test.mjs` ) eseguono il controllo sull’esempio, il modello e le copie deliberatamente rotte dell’esempio.

## Vedi anche

- [Tipi personalizzati](/it/guide/layouts/reference/custom-type/)  copre la registrazione di tipo e render.
- [Manifest del tipo](/it/guide/layouts/reference/type-manifest/)  descrive i campi in  `simai.composition.type-manifest`.
- [Diagnostica](/it/guide/layouts/reference/diagnostics/)  spiega i codici di errore del documento.
- [Kit per gli autori di blocchi su GitHub](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/kits/block) — modello, generatore e verifica.
- [Esempi di blocchi su GitHub](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/src/core/kits/block) — `sample.quote` e `sample.cards`.
