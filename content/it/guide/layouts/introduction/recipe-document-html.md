---
title: "Recipe, Document e HTML"
description: "Una pagina ha tre rappresentazioni. La prima contiene le istruzioni di generazione, la seconda l’albero risolto e la terza il markup finale."
---

# Recipe, Document e HTML

Una pagina ha tre rappresentazioni. La prima contiene le istruzioni di generazione, la seconda l’albero risolto e la terza il markup finale. La rappresentazione da conservare dipende da come viene creata la pagina.

## Perché tre rappresentazioni?

Ogni rappresentazione ha uno scopo diverso.

| Rappresentazione | Contenuto | Utilizzato da |
|:---|:---|:---|
| **Recipe** | Costruisci istruzioni, inclusi modelli, punti di inserimento, varianti e riferimenti alle impostazioni e ai contenuti | Autore, editor, prodotto |
| **Document** | albero convalidato con varianti risolte, dati popolati e identificatori di nodi stabili | Framework, cache, sistema di pubblicazione |
| **HTML** | Markup generato | Browser |

Il **Recipe specifica come costruire la pagina, il Document contiene il risultato, e HTML lo visualizza**.

Scegliere la rappresentazione del sorgente in base alle esigenze della pagina:

- Utilizzare un Recipe quando la pagina ha varianti.
- Se la pagina non ha varianti, è possibile memorizzare un Document direttamente.
- Mantenere HTML come uscita. Non può servire come descrizione sorgente.

Il prodotto può generare un Recipe dai propri file. Un generatore di siti statici, per esempio, può conservare Markdown e impostazioni e trasformarli in un Recipe durante la generazione. Gli autori modificano i file sorgente. A ogni compilazione il Document e l’HTML vengono rigenerati senza creare copie da mantenere a mano.

## Esempio di articolo con due intestazioni

Il Recipe dell’articolo usa un modello condiviso, seleziona un’intestazione in base a un’impostazione e inserisce il corpo dell’articolo. L’impostazione `headerMode` accetta `compact` o `expanded`. Entrambe le varianti ricavano il testo da un’unica fonte.

```json
"select": {
  "value": {"input": "headerMode"},
  "cases": {
    "compact": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                "ref": "header.compact", "policy": "pinned", "revision": "r1"}},
    "expanded": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                 "ref": "header.expanded", "policy": "pinned", "revision": "r1"}}
  }
}
```

Il Document risolto contiene l’intestazione scelta e il testo dell’articolo. Con `expanded` si ottiene una sezione con intestazione estesa e una riga esplicativa aggiuntiva, seguita dal paragrafo comune. Con `compact` la riga esplicativa è assente. Il Document contiene il risultato della scelta. Entrambe le varianti vengono visualizzate nel browser come normali articoli.

Cambia l’impostazione dell’intestazione nell’esempio interattivo. Apri quindi il Document risolto o l’HTML generato per confrontare le tre rappresentazioni a parità di dati.

:::internal_preview {size="tall" title="Impostazione dell’intestazione dell’articolo"}
[Apri l'esempio dal vivo](/it/demos/guide/composition-recipe/)
:::

:::code {src="../../../../../examples/guide/composition-recipe/index.it.js" lang="javascript" title="index.js"}
:::

Il file [file JSON di prova](/it/demos/guide/composition-recipe/header-switch.json) contiene il Recipe completo, le fonti, entrambi i gruppi di impostazioni e i Document previsti. Uno sviluppatore o uno strumento di IA può ripetere la generazione e confrontare i risultati. Il progetto fornisce i dati e i riferimenti alle fonti. Il framework costruisce l’albero e genera l’HTML.

## Il Document del layout

Un Document utilizza il formato `simai.composition.document`. Ogni albero ha la stessa struttura esterna:

| Campo | Significato |
|:---|:---|
| `schema` | Nome del formato, `simai.composition.document`, come nell'esempio sottostante. La versione va in `schema_version`. Un nome di formato versionato è accettato. Vedi [Nome e versione](/it/guide/standards/map/#nomi-e-versioni). |
| `schema_version` | Versione del formato, `1` |
| `id` | Identificatore Document |
| `profile` | `ui-layout` per un'interfaccia o `structured-content` per contenuti strutturati autonomi |
| `locale` | Lingua del documento facoltativa |
| `root` | Unico nodo radice |
| `extensions` | Estensioni facoltative con spazio dei nomi |

Ogni nodo contiene i campi `id`, `type`, `data`, `props`, `slots`, `presentation`, `bindings` e `extensions`. La validazione rifiuta i campi sconosciuti.

- `type` identifica un [tipo nodo](/it/guide/layouts/introduction/levels/#tipo-di-nodo) registrato.
- `data` detiene il contenuto, come il testo del titolo.
- `props` contiene impostazioni strutturali, come il numero di colonne.
- `slots` fornisce le posizioni denominate per i nodi minori. Vedi [Slot e ordine degli elementi](/it/guide/layouts/building/slots/).
- `presentation` seleziona tra le opzioni consentite `view`, `preset`, e `modifiers`.
- `bindings` collega un campo a una fonte di dati esterna. Vedi [Collegamenti alle fonti dei dati](/it/guide/layouts/content-and-data/data-sources/#collegamenti-alle-fonti-dei-dati).

L'esempio seguente descrive una pagina minima di informazione:

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "locale": "ru",
  "root": {
    "id": "page",
    "type": "layout.page",
    "slots": {"default": [
      {"id": "intro", "type": "layout.section", "slots": {"default": [
        {"id": "title", "type": "content.heading",
         "data": {"level": 1, "content": [{"type": "text", "value": "Chi siamo"}]}}
      ]}}
    ]}
  }
}
```

Ogni `id` in un Document deve essere univoco. Un Document ammette al massimo 1 MiB di testo UTF-8, 32 livelli di annidamento, 2.000 nodi e 500 figli per slot. Verifica questi campi e limiti quando realizzi un generatore, salvi un layout o analizzi un errore al livello principale.

L'ispettore di layout include questa minima pagina informativa:

:::code {src="../../../../../examples/guide/layout-inspector/assets/information.it.json" lang="json" title="Pagina minima di informazione"}
:::

**Estensioni.** La chiave di un’estensione ha la forma `namespace:name`. Il processore conserva un’estensione facoltativa sconosciuta senza eseguirla. Se l’estensione indica `required: true` e il processore non dichiara di supportarla, l’elaborazione si interrompe.

I dati di prova del catalogo riuniscono in un soil Document testo strutturato con un collegamento, un’associazione a dati esterni, le impostazioni di presentazione della sezione e un’estensione con spazio dei nomi. La documentazione confronta la propria copia byte per byte con i dati di prova del framework in `tests/fixtures/composition/catalog-page.json`.

## Vedi anche

- [Come funziona la generazione](/it/guide/layouts/introduction/document-flow/) segue uno Recipe attraverso la Document e HTML.
- [Livelli di un layout](/it/guide/layouts/introduction/levels/) descrive i tipi di nodi.
- [Versioni e impronte](/it/guide/layouts/reference/versions/) descrive le versioni e il calcolo delle impronte.
