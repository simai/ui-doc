---
title: "Spaziatura orizzontale"
description: "Come scegliere i token per distanziare icone ed etichette, righe di un elenco, bordi dei campi, controlli adiacenti e gruppi."
---

# Spaziatura orizzontale

Quanto spazio lasciare tra un’icona e la sua etichetta? E tra il contenuto e il bordo del contenitore, o tra due elementi adiacenti? Il framework distingue sei casi. A ciascuno associa un token esistente, così la distanza si adatta alla densità e alla larghezza dello schermo.

Per le dimensioni verticali consulta [Dimensionamento verticale](/it/guide/size-and-type/vertical-sizing/). Per la scala `--sf-space-*` consulta [Spaziatura](/it/guide/size-and-type/spacing/).

## Sei ruoli

La tabella riporta i valori in pixel per desktop a densità normale o compatta e per telefoni. Gli esempi usano la densità normale. Restringi la finestra per vedere i valori previsti sui telefoni.

| Ruolo | Dove si applica | Token | Normale | Compatta | Telefono |
|:---|:---|:---|---:|---:|---:|
| **H1** Tra icona ed etichetta in un controllo | Pulsante, tag, scheda, segmento, pulsante con aspetto di link | `--sf-ui-S--text-space-x` | 7 · 8 · 10 | 6 · 7 · 8 | 6 · 6 · 8 |
| **H2** Tra icona e testo di una riga | Elenco, menu verticale, opzioni, campo con icona, notifica, cella di tabella, albero | `--sf-space-1/2` | 12 | 8 | 8 |
| **H3** Tra icona e testo corrente | Percorso di navigazione, link con icona, etichetta di aiuto | `--sf-space-1/4` | 4 | 4 | 4 |
| **H4** Dal bordo al valore o alla prima icona | Campo, menu a discesa e relative opzioni, elenco, menu, sommario | In base alla dimensione (vedi [H4](#h4-bordi-di-campi-elenchi-e-menu)) | 12 · 16 · 20 | 12 · 12 · 16 | 12 · 12 · 16 |
| **H5** Tra elementi adiacenti | Pulsanti di un gruppo · tag e chip · schede | `--sf-space-1/3` · `--sf-space-1/4` · 0 | 8 · 4 · 0 | 4 · 4 · 0 | 8 · 4 · 0 |
| **H6** Tra gruppi e all’interno delle superfici | Gruppi, campo e pulsante, notifica, cella · scheda, finestra di dialogo | `--sf-space-1` · `--sf-space-2` | 16 · 20 | 12 · 16 | 12 · 16 |

Per H1 e H4, i tre valori corrispondono alle dimensioni `1/2`, `1` e `2`. Per H5 e H6 seguono l’ordine dei gruppi separati dal punto mediano. Individua prima se si tratta di un **controllo** che si attiva per intero o di una **riga** di contenuto dentro un contenitore. In un pulsante l’icona è più vicina all’etichetta che in una riga di elenco.

All’interno di un componente, richiama il token del ruolo tramite la variabile del componente stesso. Per disporre i componenti sulla pagina usa utilità di layout come `gap-2` e `p-2`.

## H1. All’interno di un controllo

In un pulsante, la distanza tra icona ed etichetta è data da `--sf-ui-S--text-space-x` al livello dimensionale del pulsante. Lo stesso vale per tag, schede, segmenti e pulsanti con aspetto di link. Se c’è un’icona, lo spazio iniziale è `--sf-ui-S--space-x`. In sua assenza, aggiungi a questo valore la spaziatura dell’etichetta per lasciare spazio prima del testo.

:::example {id="guide/horizontal-spacing/controls" label="Pulsanti e tag in tre dimensioni"}
:::

## H2 e H3. Icone nelle righe e nel testo corrente

In una riga, separa l’icona dal testo con `--sf-space-1/2`: 12 px a densità normale, 8 px nelle aree compatte e sui telefoni. Il valore vale per elenchi, menu, opzioni, campi con icona, notifiche, celle di tabella e righe di un albero. Per una riga composta nel markup della pagina usa `gap-1/2`.

Nel testo corrente, tieni l’icona vicino alla parola con `--sf-space-1/4` (4 px). Questa distanza si usa nei percorsi di navigazione, nei link con icona e nelle etichette di aiuto.

:::example {id="guide/horizontal-spacing/rows" label="Righe, notifica e percorso di navigazione"}
:::

Per allineare le righe, applica queste regole:

- **Allinea il campo con l’elenco.** Posiziona l’icona di ogni opzione sotto l’icona del campo e il testo sotto il valore.
- **Riserva una colonna alle icone.** Se almeno una riga ha un’icona, lascia vuota la stessa colonna nelle altre righe per allineare tutto il testo.
- **Allinea le intestazioni dei gruppi alle icone delle righe.** Se l’elenco è privo di icone, allineale al testo.

:::example {id="guide/horizontal-spacing/row-gap" label="Spaziatura tra gli elementi di una riga"}
:::

## H4. Bordi di campi, elenchi e menu

La distanza dal bordo alla prima icona o al testo dipende dalle dimensioni del componente. Include il bordo e rimane uguale anche in assenza dell’icona.

| Dimensione | Token | Normale | Compatta | Telefono |
|:---|:---|---:|---:|---:|
| `1/2` | `--sf-space-1/2`; nelle aree compatte e sui telefoni usa `--sf-space-1` | 12 | 12 | 12 |
| `1` | `--sf-space-1` | 16 | 12 | 12 |
| `2` | `--sf-space-2` | 20 | 16 | 16 |

- **Angoli arrotondati.** Se il raggio di un campo supera i 4 px, aggiungi metà dell’eccedenza allo spazio prima del testo: `spazio = spazio di base + (raggio − 4) / 2`. Il raggio può arrivare fino a metà dell’altezza di un campo a riga singola. Un campo multilinea usa il raggio di quello a riga singola. Il raggio di un tag dentro un campo è di 4 px inferiore a quello del campo. Per le icone resta lo spazio di base.
- **Pannelli.** Nei menu a discesa, contestuali o verticali, lo sfondo della riga inizia a `--sf-space-1/4` (4 px) dal bordo del pannello. Distribuisci lo spazio rimanente all’interno della riga affinché il contenuto rispetti la distanza prevista dal bordo.
- **Elenchi con bordo.** In un elenco, menu o sommario racchiuso da un bordo, lascia gli stessi 4 px prima dello sfondo della riga e la distanza standard prima del contenuto.

I campi e gli elenchi integrati presentano alcune [differenze rispetto allo standard](#differenze-nei-componenti-attuali). Per questa regola manca un esempio interattivo.

## H5 e H6. Elementi adiacenti e gruppi

- Tra pulsanti di uno stesso gruppo usa `--sf-space-1/3`: 8 px a densità normale e 4 px a densità compatta. Nel markup usa `gap-1/3`.
- Tra tag o chip adiacenti usa `--sf-space-1/4` (4 px), oppure `gap-1/4`.
- Tra gruppi distinti, o tra un campo e un pulsante, usa `--sf-space-1`: 16 px a densità normale e 12 px a densità compatta e sui telefoni. Nel markup usa `gap-1`.
- Per lo spazio interno delle superfici usa `--sf-space-1` nelle notifiche e nelle celle di tabella, `--sf-space-2` nelle schede e nelle finestre di dialogo (20 px a densità normale, 16 px a densità compatta e sui telefoni).

:::example {id="guide/horizontal-spacing/neighbours" label="Gruppi di pulsanti e tag"}
:::

Le **schede di navigazione** si toccano, così l’intera riga risponde al tocco. Lo spazio laterale di una scheda è quello di un pulsante della stessa dimensione (14 · 16 · 20 px oppure 12 · 14 · 18 px sui telefoni). L’etichetta è priva di spaziatura propria. Un indicatore di 2 px si trova direttamente sotto il testo della scheda selezionata. Elimina lo spazio iniziale della prima scheda e quello finale dell’ultima per allineare la prima lettera con l’intestazione sopra le schede. La densità compatta riduce lo spazio di un livello, come nei pulsanti.

## Un livello dimensionale per riga

Un’etichetta, il suo valore e un controllo adiacente (per esempio un pulsante di copia, un’icona di azione o un link con icona) condividono **lo stesso livello dimensionale**:

- Abbina il testo di dimensione `1/2` a un pulsante `size="1/2"` (altezza 32 px, icona 20 px).
- Abbina il testo di dimensione `1` a un pulsante `size="1"` (altezza 40 px, icona 24 px).

Un’etichetta sulla stessa riga del valore ha la stessa dimensione del valore. Un’etichetta più piccola va sopra il valore, come nei campi. Un pulsante usa la dimensione della fila di pulsanti o del campo in cui si trova. La densità agisce su tutta la riga: in un’area `compact` il testo e il pulsante scendono entrambi di un livello.

:::example {id="guide/horizontal-spacing/one-row" label="Dimensioni degli elementi sulla stessa riga"}
:::

## Pannelli scorrevoli

Nei pannelli scorrevoli lascia `I = --sf-space-1/4` (4 px) tutt’intorno agli sfondi delle righe. Una barra di scorrimento che occupa spazio comprende uno spazio laterale, il cursore e un altro spazio laterale: `I + --sf-scroll-thumb-width + I`, ovvero 14 px (`--sf-scroll-bg-width`). Quando il contenuto entra nel pannello, lascia a destra solo i consueti 4 px.

```text
senza barra: bordo | 4 | sfondo della riga | 4 | bordo
con barra:   bordo | 4 | sfondo della riga | 4 | cursore 6 | 4 | bordo
```

La distanza prima della barra di scorrimento coincide con quella dal bordo sinistro.

## Livelli annidati

Fai rientrare ogni livello di una colonna della riga. La prima colonna del figlio (freccia, casella di controllo o icona) si allinea sotto la seconda del genitore. Il rientro è pari alla larghezza della colonna più la distanza H2. I nodi foglia riservano lo spazio della freccia. Negli elenchi di solo testo il rientro è pari alla distanza H4: 16 · 12 · 12 px nei menu e 12 px nei sommari. La regola vale anche sui telefoni. Oltre il quarto livello su telefono valuta l’apertura di un pannello. Vedi [Albero](/it/smart/navigation/tree/), [Menu](/it/smart/navigation/menu/) e [Sommario](/it/smart/navigation/contents/).

## Differenze nei componenti attuali

Alcuni componenti implementano ancora valori diversi. Per scegliere la spaziatura usa i valori della colonna «Standard».

| Componente | Comportamento attuale | Standard |
|:---|:---|:---|
| [Elenco](/it/smart/content/list/) `sf-list` | La distanza tra icona e testo è 28 px a densità normale, 23 px a densità compatta e 22 px sui telefoni, a ogni dimensione. Negli elenchi con bordo l’icona inizia a 25 px dal bordo. Le intestazioni dei gruppi sono disallineate sia rispetto alle icone sia rispetto al testo. | H2: 12 · 8 · 8 px. H4 con 4 px prima dello sfondo. Allinea le intestazioni alle icone. |
| [Menu](/it/smart/navigation/menu/) `sf-menu`, verticale | La distanza tra icona e testo è 8 px a densità normale e 4 px a densità compatta. | H2: 12 · 8 · 8 px. |
| [Menu a discesa](/it/smart/navigation/dropdown/) `sf-dropdown` | Il valore inizia a 25 px dal bordo del campo. Le opzioni iniziano a 16 px a ogni dimensione, lungo un asse diverso. | H4: 12 · 16 · 20 px per il campo e le opzioni. |
| [Campi di immissione](/it/smart/forms/inputs/) `sf-input` | Il valore inizia a 22 · 25 · 31 px dal bordo, che resta escluso dalla misura. Tra icona e valore ci sono 8 px. | H4: 12 · 16 · 20 px. H2: 12 px. |
| [Schede](/it/smart/navigation/tabs/) `sf-tabs`, con indicatore a linea | Le schede distano 20 · 24 · 32 px tra loro. La scheda è priva di spazio interno, che viene invece applicato all’etichetta. | Le schede si toccano e hanno la spaziatura interna dei pulsanti. L’indicatore si trova sotto il testo. |
| [Controllo segmentato](/it/smart/actions/segmented/), con binario | Un segmento di 32 px usa la spaziatura del livello 1 e colloca il testo a 28 px dal bordo del binario. | Per un segmento dentro un binario usa la spaziatura del livello più compatto di un gradino. |
| [Sommario](/it/smart/navigation/contents/) `sf-contents`, dimensione `1/2` | Sui telefoni il testo inizia a 8 px dal bordo. Il rientro è di 8 px sui telefoni e a densità compatta. | H4: 12 px in tutti e tre i casi. |
| [Albero](/it/smart/navigation/tree/) `sf-tree` | Il rientro usa `--sf-space-3` indipendentemente dalle colonne. Sui telefoni la freccia del figlio si sovrappone a quella del genitore. Le dimensioni `1/2` e `2` sono assenti. | Applica un rientro pari a una colonna più H2. Usa le dimensioni della scala comune. |
| Menu multilivello | Il testo si allinea con quello del genitore solo al secondo livello. | Allinea il testo a ogni livello. |
| Barre di scorrimento dei menu contestuali e dei pannelli a discesa | Cursore di 4 px, binario di 12 px. | Usa `--sf-scroll-thumb-width` (6 px) per il cursore e 14 px per il binario. |

Alcuni esempi della documentazione usano inoltre `gap-2` (20 px) tra pulsanti o tag.

## Vedi anche

- [Spaziatura](/it/guide/size-and-type/spacing/): la scala `--sf-space-*` e le distanze tra blocchi.
- [Valori della spaziatura](/it/guide/size-and-type/spacing-scale/): tutti i livelli su schermi stretti e larghi.
- [Scala dimensionale](/it/guide/size-and-type/size-ladder/): `--sf-ui-S--space-x` e `--sf-ui-S--text-space-x` a ogni livello.
- [Densità](/it/guide/size-and-type/density/): come un’area `compact` riduce di un livello le dimensioni dei componenti.
- [Geometria e verifiche](/it/guide/size-and-type/geometry/): misurare le distanze nei componenti.
