---
title: "Modelli, inserti e varianti"
description: "Un Recipe assembla una pagina a partire da modelli e frammenti riutilizzabili e seleziona le varianti in base alle impostazioni."
---

# Modelli, inserti e varianti

Un Recipe assembla una pagina da modelli e frammenti riutilizzabili. Le impostazioni determinano quali varianti includere. Le seguenti regole regolano i punti di inserimento, la selezione del ramo e i riferimenti.

## Terminologia del Recipe

Un Recipe (`simai.composition.recipe`) utilizza cinque concetti.

| Termine | Significato |
|:---|:---|
| **Modello** (`template`) | Struttura condivisa per una pagina o sezione, con parametri e punti di inserimento denominati |
| **Frammento** (`fragment`) | Parte riutilizzabile **senza parametri** o punti di inserimento |
| **Punto di inserimento** (`insertSlot`) | Ubicazione in un modello in cui il chiamante può fornire contenuto |
| **Selezione** (`select`) | Scelta di un singolo ramo basato su un'impostazione |
| **Input** (`input`) | Valore esterno dichiarato, come un parametro, impostazione del sito o contenuto |

Se un elemento riutilizzabile accetta parametri o nodi figli, definiscilo come modello, indipendentemente dal nome adottato dalla libreria. Passare parametri al riferimento di un frammento è un errore. In questo modo ogni tipo di fonte ha una sola forma da validare.

## Voci del Recipe

Ogni voce di un albero Recipe ha un `id` e esattamente una delle seguenti:

- `node` descrive un nodo ordinario nel risultato Document.
- `ref` fa riferimento a un modello o frammento.
- `select` sceglie un ramo.

All'interno di uno slot di un nodo, è anche possibile utilizzare `insertSlot` per un modello [punto di inserimento](#terminologia-del-recipe). Non può essere la radice di un Recipe.

Ogni valore di un nodo ha un unico involucro. Usa `literal` per il JSON da usare alla lettera, `input` per un input dichiarato nel Recipe e `parameter` per un parametro della chiamata al modello che racchiude direttamente il nodo. Il generatore non converte i tipi e non valuta espressioni.

## Esempio di articolo con due intestazioni

Il modello dell'articolo dichiara i punti di inserimento `header` e `main`. Lo Recipe passa una scelta tra un'intestazione compatta ed espansa a `header`, e il testo dell'articolo a `main`:

```json
"slots": {
  "header": [{
    "id": "header-choice",
    "select": {
      "value": {"input": "headerMode"},
      "cases": {
        "compact": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                    "ref": "header.compact", "policy": "pinned", "revision": "r1"}},
        "expanded": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                    "ref": "header.expanded", "policy": "pinned", "revision": "r1"}}
      }
    }
  }],
  "main": [{
    "id": "body",
    "node": {
      "type": "content.paragraph",
      "data": {"content": {"input": "body"}},
      "bindings": [{"input": "body", "target": "content"}]
    }
  }]
}
```

Con `headerMode = expanded` il Document contiene la pagina, una sezione con l’intestazione estesa e una riga di testo aggiuntiva, e un paragrafo con il corpo dell’articolo. Con `compact` la riga aggiuntiva è assente. Il Document contiene **esclusivamente il ramo selezionato**.

Il [file JSON di prova](/it/demos/guide/composition-recipe/header-switch.json) include il completo Recipe, i record di sorgente e l'uscita prevista per entrambe le modalità. Prova con il [articolo con due intestazioni](/it/guide/layouts/introduction/recipe-document-html/#esempio-di-articolo-con-due-intestazioni) per vederlo funzionare.

## Regole di inserimento

- Fornire uno slot **sostituisce** il contenuto predefinito del modello.
- L’omissione di uno slot **mantiene** il contenuto predefinito.
- Passare un array vuoto (`[]`) **cancella** il punto di inserimento.
- Fornire uno slot che il modello non utilizza mai è un errore. Questo impedisce che la compilazione scarti silenziosamente il contenuto dell'autore.
- Il generatore controlla i vincoli di slot dopo l'espansione e li controlla di nuovo rispetto al manifesto di tipo finale.

## Regole di selezione

- Un valore di selezione deve essere una stringa da un set predefinito. Un Recipe non può contenere condizioni JavaScript.
- Se manca l'input, il costruttore utilizza il suo valore predefinito se disponibile, quindi ritorna al ramo esplicito `missingCase`.
- Un valore sconosciuto, la negazione di accesso o l'errore sorgente non riesce alla compilazione.
- **Il generatore controlla la sintassi di ogni ramo e legge le sorgenti solo per il ramo selezionato.** La modifica di un'intestazione non utilizzata quindi non innesca una ricostruzione di pagina.

## Riferimenti a revisioni fisse e riferimenti che seguono la pubblicazione

Ogni riferimento di modello o frammento specifica un proprietario, un nome e una politica:

- `pinned` (consigliato) seleziona l'esatta revisione in `revision`. Un disaccordo produce `revision_mismatch`.
- `follow-published` segue la revisione pubblicata attraverso `pointer`. Scegliendo questa politica aggiunge esplicitamente una voce separata all'elenco delle dipendenze.

Il campo `policy` è richiesto. La validazione respinge un riferimento che lo omette.

Un riferimento che porta a se stesso, direttamente o indirettamente, produce `reference_cycle` con la catena completa di chiamate.

## Identificatori stabili

Ogni nodo del Document riceve un ID derivato dal percorso di generazione. L’ID è composto da `n-` e da un hash SHA-256 calcolato sull’ID del Recipe e sulla sequenza di passaggi relativa a nodi, riferimenti, selezioni, slot e inserimenti.

- Riordinare i nodi allo stesso livello **conserva** i loro ID.
- Spostamento di un nodo in una posizione diversa **cambia** il suo ID.
- La revisione del sorgente è esclusa dall'ID, quindi l'aggiornamento di un template conserva i riferimenti ai suoi nodi.

## Usare un Recipe come contenuto della pagina

Un Recipe può fornire il contenuto di una pagina di documentazione ordinaria. In Docara, il file Markdown della pagina ha solo bisogno del titolo e del percorso alla descrizione JSON:

```markdown
---
title: Catalogo prodotti
composition_recipe: composition/catalog/descriptor.json
---
```

In fase di generazione Docara produce l’HTML con il modulo di composizione della distribuzione del framework fissata dal progetto. Aggiunge quindi la struttura della documentazione con menu, tema, ricerca e navigazione. La generazione può partire direttamente dalla distribuzione.

## Vedi anche

- [Come funziona la generazione](/it/guide/layouts/introduction/document-flow/) segue la compilazione da Recipe a HTML.
- [Input e fonti dei dati](/it/guide/layouts/content-and-data/data-sources/) descrive gli input del Recipe.
- [Snapshot e cache](/it/guide/layouts/content-and-data/snapshots-and-cache/) copre l'elenco delle dipendenze.
- [Diagnostica](/it/guide/layouts/reference/diagnostics/) spiega come interpretare la diagnostica di generazione.
