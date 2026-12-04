---
title: "Una scala dimensionale comune"
description: "Tutti i componenti condividono la stessa scala dimensionale, da `1/3` a `3`."
---

# Una scala dimensionale comune

Tutti i componenti condividono la stessa scala, da `1/3` a `3`. Pulsanti, campi, tag e voci di elenco dello stesso livello hanno la stessa altezza e parti interne delle stesse dimensioni. Possono quindi stare su una riga senza aggiustamenti.

**I campi dei moduli usano solo tre livelli: `1/2`, `1` e `2`.** Un campo con dimensione `1/3` viene reso come `1/2` e uno con dimensione `3` come `2`. In entrambi i casi il componente scrive un avviso nella console. Per affiancare un pulsante al campo, scegli lo stesso livello fra i tre disponibili ([Tre dimensioni per i campi](#tre-dimensioni-per-i-campi-dei-moduli)).

## Regola

La dimensione del componente è **un livello di una scala comune**: `1/3`, `1/2`, `1`, `2`, `3`. L’impostazione `size` ha lo stesso significato per pulsanti, campi, elenchi a discesa, tag e voci di elenco: allo stesso livello corrisponde la stessa altezza di riga (nei campi sono disponibili i livelli `1/2`, `1` e `2`). Un campo e un pulsante di dimensione `1` si allineano senza aggiustamenti. Una voce di elenco di dimensione `1` ha la stessa altezza di un controllo di dimensione `1`.

- Ogni componente usa la scala condivisa.

## Calcolo dell’altezza

L’altezza del controllo deriva dall’altezza di riga e dalla spaziatura verticale sopra e sotto:

```text
altezza del controllo = altezza di riga + 2 × spaziatura verticale
```

Il bordo è **compreso** nell’altezza. Un controllo di livello `S` usa l’altezza di riga del testo dello stesso livello: la riga di un pulsante di dimensione `1` ha la stessa altezza del testo di livello `1`.

| Livello | Altezza di riga (mobile / desktop) | Altezza del controllo (mobile / desktop) | Token |
|:---|---:|---:|:---|
| `1/3` | 16 / 16 | 24 / 28 | `--sf-ui-1/3--control-height` |
| `1/2` | 16 / 20 | 28 / 32 | `--sf-ui-1/2--control-height` |
| `1` | 20 / 24 | 36 / 40 | `--sf-ui-1--control-height` |
| `2` | 24 / 28 | 44 / 48 | `--sf-ui-2--control-height` |
| `3` | 24 / 36 | 52 / 56 | `--sf-ui-3--control-height` |

I valori si riferiscono alla densità normale ([Altezza: `height`](#altezza-height)). Il contratto ammette al massimo 0,5 pixel CSS di differenza tra controlli dello stesso livello e della stessa densità. Le misurazioni nel browser verificano la corrispondenza con tolleranza zero ([Geometria: standard e verifica](/it/guide/size-and-type/geometry/#geometria-regole-e-verifiche)).

## Altezza: `height`

La dimensione stabilisce quanto è grande il contenuto. L’altezza stabilisce quanto spazio verticale lo circonda. Questa impostazione separata accetta quattro valori:

| `height` | Altezza del controllo di dimensione `1` su desktop |
|:---|---:|
| `low` | 32 px |
| `default` (predefinito) | 40 px |
| `high` | 48 px |
| `highest` | 56 px |

L’altezza modifica la spaziatura verticale e quindi l’altezza complessiva. Testo e icone mantengono le dimensioni stabilite da `size`.

- **A parità di dimensione e di impostazione dell’altezza, i controlli hanno la stessa altezza** e restano allineati.
- Per ingrandire l’intero elemento scegli una dimensione maggiore. `highest` aumenta soltanto lo spazio verticale.

`height` modifica un solo controllo. Per rendere compatta un’intera area o un’applicazione, usa `data-sf-density="compact"`: riduce di un livello tutti i componenti all’interno dell’area ([Densità](/it/guide/size-and-type/density/)).

Il pulsante smart accetta l’attributo `height` ([Altezza del pulsante](/it/smart/actions/buttons/#altezza)). Per un pulsante realizzato con classi CSS, usa `sf-button--height-low`, `sf-button--height-high` o `sf-button--height-highest` ([Pulsanti](/it/components/actions/buttons/#altezza)).

## Dimensioni delle parti del componente

La scala determina anche le dimensioni delle singole parti. Al livello `S` valgono le seguenti corrispondenze:

| Parte | Dimensione |
|:---|:---|
| Altezza di riga del testo `L` | `--sf-text--height-S` |
| Altezza del controllo `H` | `--sf-ui-S--control-height` |
| Icona, avatar, punto colorato, casella di controllo, freccia, segno di spunta | `L` |
| Bandiera (immagine rettangolare) | `3/4 · L`, dimensione ottica del glifo di un’icona |
| Distanza tra immagine ed etichetta | `--sf-ui-S--text-space-x` |
| Spaziatura interna orizzontale | `--sf-ui-S--space-x` |

Al livello `1` su desktop l’altezza di riga e le immagini misurano 24 px in un controllo alto 40 px.

- **Non ridurre una parte per farla entrare.** Se l’immagine prevista dalla scala non entra nel controllo, correggi la spaziatura. Altrimenti la stessa icona potrebbe risultare di 2 px più piccola rispetto a quella del componente vicino.

## Tre dimensioni per i campi dei moduli

I campi dei moduli (testo, testo multilinea, elenco a discesa, quantità, codice di verifica, telefono con prefisso internazionale, caricamento di file e data) supportano tre livelli: `1/2` (32 px), `1` (40 px) e `2` (48 px) su desktop. Alla dimensione `1/3` non ci sarebbe spazio per tag, avatar e pulsante di cancellazione e le aree di tocco scenderebbero sotto i 24 px.

Se riceve la dimensione `1/3`, il campo usa `1/2`; se riceve `3`, usa `2`. Il componente scrive un solo avviso nella console. Pulsanti, pulsanti icona, tag, badge e voci di elenco supportano tutta la scala perché si usano anche fuori dai campi.

## Vedi anche

- [Spaziatura interna del controllo e assi comuni](/it/guide/size-and-type/spacing/#spaziatura-interna-e-assi-comuni-dei-controlli) — spaziatura e allineamento interni.
- [Geometria: standard e verifica](/it/guide/size-and-type/geometry/#geometria-regole-e-verifiche) — specifiche e misurazioni.
- [Cosa non è un’impostazione](/it/guide/components/settings/#cosa-non-è-un-impostazione-comune) — classi di densità.
- [Una scala dimensionale comune a tutti i componenti](/it/guide/components/settings/#una-scala-dimensionale-comune-a-tutti-i-componenti) — uso della scala nei componenti.
- [Valori delle dimensioni verticali](/it/guide/size-and-type/vertical-sizing/) — altezze di controlli e righe per tutti i livelli e tutte le densità.
- [Densità](/it/guide/size-and-type/density/) — area compatta con `data-sf-density`.
