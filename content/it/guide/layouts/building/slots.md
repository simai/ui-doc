---
title: "Slot e ordine degli elementi"
description: "Gli slot stabiliscono dove inserire i nodi figli e in quale ordine vengono visualizzati."
---

# Slot e ordine degli elementi

Gli slot stabiliscono dove un nodo può accogliere i figli e in quale ordine vengono visualizzati. Lo stesso meccanismo consente di organizzare la pagina in aree identificate da un nome.

## Che cos'è uno slot?

Uno **slot** è una posizione identificata da un nome in cui un nodo può accogliere figli. Il manifest del tipo dichiara gli slot disponibili. Quando scrivi un Document, cerca nel manifest i nomi degli slot, perché non sono definiti dall’HTML risultante.

L'esempio seguente crea due colonne, ciascuna contenente un paragrafo:

```json
{
  "id": "grid",
  "type": "layout.columns",
  "props": {"columns": 2},
  "slots": {"columns": [
    {"id": "left", "type": "content.paragraph",
     "data": {"content": [{"type": "text", "value": "Filtri"}]}},
    {"id": "right", "type": "content.paragraph",
     "data": {"content": [{"type": "text", "value": "Prodotti"}]}}
  ]}
}
```

Per un semplice contenitore di norma basta `default`. Il tipo `layout.columns` usa lo slot `columns`, dove ogni figlio rappresenta una colonna. Per inserire più nodi nella stessa colonna, raggruppali in `layout.section`. Vedi [Tipi integrati](/it/guide/layouts/introduction/levels/#tipi-integrati).

## Ordine

**L'ordine dello slot array è l'ordine di visualizzazione.**Non c'è campo separato di ordinazione. La stessa sequenza determina l'ordine DOM, l'ordine di lettura e l'ordine di navigazione da tastiera.

## Regole degli slot

Il manifest descrive ogni slot con queste impostazioni:

- `min` e `max` specificano quanti nodi figli accetta.
- `types` elenca i tipi consentiti. Ad esempio, `layout.regions` accetta solo `layout.region`.
- `categories` elenca le categorie di tipo consentite: `layout`, `content`, `component` e `smart`.

Un tipo `leaf` non ha slot. Le intestazioni e i paragrafi sono foglie e non possono contenere nodi figli. Un tipo `composite` dichiara slot.

La validazione riporta i seguenti codici:

| Codice | Causa |
|:---|:---|
| `slot_unknown` | Il manifest non dichiara slot con questo nome. |
| `slot_cardinality` | Il numero dei nodi figli non rientra nell’intervallo consentito. |
| `slot_required` | Manca uno slot obbligatorio. |
| `slot_child_type_forbidden` | Lo slot non accetta nodi figli di questo tipo. |
| `slot_child_category_forbidden` | Lo slot non accetta la categoria di questo nodo figlio. |
| `leaf_slots_forbidden` | Un nodo foglia contiene slot. |

## Aree della pagina

Utilizzare `layout.regions` e `layout.region` per le aree di pagina persistenti come un'intestazione, il contenuto principale, la barra laterale e il piede di pagina.

```json
{
  "id": "shell",
  "type": "layout.regions",
  "slots": {"regions": [
    {"id": "top", "type": "layout.region",
     "props": {"name": "header", "landmark": "banner", "sticky": true}, "slots": {"default": []}},
    {"id": "body", "type": "layout.region",
     "props": {"name": "main", "landmark": "main", "placement": "center"}, "slots": {"default": []}},
    {"id": "side", "type": "layout.region",
     "props": {"name": "aside", "landmark": "complementary", "placement": "end", "label": "Contenuti correlati"},
     "slots": {"default": []}},
    {"id": "bottom", "type": "layout.region",
     "props": {"name": "footer", "landmark": "contentinfo"}, "slots": {"default": []}}
  ]}
}
```

Le seguenti impostazioni determinano come funzionano le regioni:

- **L’autore sceglie il nome dell’area.** `header`, `main` e `aside` sono nomi di esempio. **Il campo `landmark` stabilisce la semantica.** Il renderer associa `banner` a `<header>`, `navigation` a `<nav>`, `main` a `<main>`, `complementary` a `<aside>`, `contentinfo` a `<footer>`, `region` a `<section>` e `none` a `<div>`.
- **Posiziona l’area con `placement`.** Quando il contenitore è abbastanza largo, `start`, `center` e `end` sono affiancati. Un’area `block` occupa l’intera riga. Le colonne seguono la direzione logica e si dispongono in ordine speculare nei layout da destra a sinistra.
- **Una regione può limitare il suo contenuto.** Usare `accepts` per le categorie consentite e `min_items` e `max_items` per il numero di articoli.
- **La validazione verifica l’accessibilità.** Un Document può avere al massimo un’area principale. Più aree di riferimento dello stesso tipo richiedono etichette distinte. Le aree `banner`, `main` e `contentinfo` sono ammesse solo fuori da `layout.page` e dalle altre aree di riferimento. Un’area con `landmark: "region"` richiede `label`.

`SF.Composition.describeRegions()` restituisce un'impronta del sottoalbero di ogni regione. Un prodotto può utilizzare questo per ricostruire solo ciò che dipende da una regione cambiata.

## Vedi anche

- [Tipi integrati](/it/guide/layouts/introduction/levels/#tipi-integrati) elenca i tipi integrati e le loro slot.
- [Regole di inserimento](/it/guide/layouts/building/recipe-templates-and-variants/#regole-di-inserimento) spiega come riempire i punti di inserimento del modello.
- [Dove trovare la specifica](/it/guide/layouts/reference/specification/) copre il pacchetto Composition Regions.
