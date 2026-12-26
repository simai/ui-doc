---
title: "Blocco"
description: "Un blocco è un layout riutilizzabile per uno scopo preciso. Il progetto lo conserva come model Recipe."
---

# Blocco

Un **blocco** è un layout destinato a uno scopo preciso, per esempio una sezione introduttiva, un elenco di vantaggi, una serie di risultati o un catalogo con filtri. Il progetto lo conserva e lo riutilizza come **model Recipe**. I parametri descrivono ciò che cambia tra una pagina e l’altra. I punti di inserimento accolgono i contenuti specifici della pagina. Vedi [Terminologia del Recipe](/it/guide/layouts/building/recipe-templates-and-variants/#terminologia-del-recipe).

Un blocco ha queste proprietà:

- Un blocco è un insieme di nodi disposto in modo riutilizzabile. Non ha un tipo, un livello, uno schema o un manifest dedicato nel framework.
- Può contenere nodi ordinari come `layout.section` e `layout.columns`, nodi di testo, componenti e componenti smart.
- Memorizza un [riferimento alla sua fonte di dati](/it/guide/layouts/content-and-data/data-sources/#collegamenti-alle-fonti-dei-dati). La fonte contiene i dati.
- Dopo la compilazione, il Document contiene solo i nodi che compongono il blocco.

Per esempio, un progetto può costruire un catalogo con una sezione, due colonne per filtri e schede prodotto e un riferimento a una raccolta di prodotti. Salva la struttura come model Recipe e riutilizzala nelle pagine che la richiedono. Se un elemento riutilizzabile richiede un contratto proprio per i dati e il rendering, definisci un [tipo di nodo personalizzato](/it/guide/layouts/reference/custom-type/).

Crea un blocco quando una sezione svolge un compito autonomo, usa dati propri o ricorre su più pagine. Se ti occorrono soltanto un contenitore e la relativa spaziatura, basta una sezione.

Puoi anche costruire la stessa struttura direttamente nell’HTML del progetto usando componenti e utilità. L’esempio [Catalogo prodotti](/it/guide/layouts/examples/catalog/) mostra un catalogo funzionante realizzato con una sezione e più colonne.
