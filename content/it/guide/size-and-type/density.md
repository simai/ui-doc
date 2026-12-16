---
title: "Densità"
description: "La densità compatta riduce di un livello altezza, spaziature, icone e testo di ogni componente in un’area."
---

# Densità

La densità determina quanto contenuto trova posto sullo schermo. Chi lavora a lungo con tabelle, elenchi e moduli in un pannello di amministrazione ha bisogno di vedere più righe contemporaneamente. Nei siti e nella documentazione conta di più la facilità di lettura. Una sola impostazione rende compatta un’intera area, riducendo tutti i suoi componenti di un livello sulla [scala dimensionale](/it/guide/size-and-type/size-ladder/).

| Contesto | Densità | Testo principale su desktop |
|:---|:---|---:|
| Pannelli di amministrazione e strumenti di lavoro (Larena, Pro) | `compact` | 14 px |
| Documentazione e siti | Normale | 16 px |

La densità è una scelta di prodotto e si applica alle pagine che ne fanno parte. Al momento l’utente non dispone di un selettore di densità.

## Area compatta

`data-sf-density` • valori `compact` e `normal` • per impostazione predefinita è assente (densità normale)

Imposta l’attributo su `<html>` per rendere compatta l’intera applicazione oppure su un contenitore per limitarne l’effetto a un’area. Ogni componente al suo interno scende di un livello: un pulsante o un campo di dimensione `1` assume le dimensioni di `1/2`, comprese icona e testo. Anche il testo principale si riduce di un livello. Per applicare la densità all’intera applicazione, usa `<html lang="it" data-sf-density="compact">`.

:::example {id="guide/density/compact" label="Area compatta" preview=inline}
:::

I componenti leggono i propri livelli come di consueto. Nell’area compatta ogni livello contiene il valore di quello inferiore. Il meccanismo funziona quindi sia per i componenti del framework sia per quelli del progetto che usano la stessa scala.

Valori su desktop, in pixel:

| Misura | Livello | Normale | `compact` |
|:---|:---|---:|---:|
| Altezza del controllo | `3` / `2` / `1` / `1/2` / `1/3` | 56 / 48 / 40 / 32 / 28 | 48 / 40 / 32 / 28 / 24 |
| Testo: corpo / altezza di riga | `1` | 16 / 24 | 14 / 20 |
| Testo: corpo / altezza di riga | `1/2` | 14 / 20 | 12 / 16 |
| Icona | `--sf-icon-size-3` | 24 | 20 |
| Spaziatura laterale nel controllo | `--sf-ui-1--space-x` | 16 | 14 |
| Intervallo | `--sf-space-1/2` / `--sf-space-1` / `--sf-space-2` | 12 / 16 / 20 | 8 / 12 / 16 |

Nell’area compatta il livello `1/3` passa da 28 a 24 px, l’altezza minima della scala. La tabella completa è nel riferimento dei [valori delle dimensioni verticali](/it/guide/size-and-type/vertical-sizing/).

La densità modifica tutte le misure insieme. Ridurre solo il carattere o il `rem`, impostare `size="1/2"` su ogni componente o scegliere il corpo a occhio farebbe perdere la corrispondenza tra le parti di uno stesso componente.

## Solo su desktop

La densità compatta ha effetto a partire da una larghezza di 60rem (960 px). Sul telefono la scala è già ridotta: un controllo di dimensione `1` è alto 36 px e il testo principale misura 14 px. Ridurli ancora renderebbe difficile toccare il pulsante, quindi sugli schermi stretti `compact` mantiene le misure normali. Restringi la finestra del browser alla larghezza di un telefono: le due colonne dell’esempio diventano uguali.

## Precedenza della dimensione esplicita

`size` • sul componente • prevale sulla densità dell’area

Se un componente richiede una dimensione precisa, imposta `size`. Il componente e il suo contenuto continueranno a usare la scala normale anche in un’area compatta. Un pulsante con `size="1"` è quindi alto 40 px come nell’area normale.

Le dimensioni assegnate dal componente alle proprie parti, come la croce per cancellare un campo, i pulsanti di paginazione o i sottomenu, seguono la densità del componente.

Dentro un’area compatta, `data-sf-density="normal"` ripristina la scala normale per un’intera sottoarea, per esempio il testo di un articolo in un pannello di amministrazione.

:::example {id="guide/density/explicit-size" label="Precedenza della dimensione esplicita" preview=inline}
:::

## Larghezza e livello dimensionale

In alcuni componenti `size` indica la larghezza anziché un livello della scala. In `sf-drawer`, per esempio, regola la larghezza del pannello a scomparsa. Il pannello mantiene la densità compatta dell’area anche se ha un valore di `size`. Un componente al suo interno può comunque impostare esplicitamente la propria dimensione. La finestra `sf-modal` non prevede un’impostazione di dimensione, quindi l’attributo `size` non ne modifica la densità.

## Elementi sovrapposti

Menu, elenchi a discesa, finestre e pannelli a scomparsa vengono spesso inseriti alla fine della pagina, fuori dall’area del componente che li ha aperti. Ereditano comunque la densità del punto di apertura: il menu di un pulsante compatto è compatto, così come un pannello aperto da un’area compatta.

:::example {id="guide/density/popups" label="Elementi sovrapposti"}
:::

## Vedi anche

- [Una scala dimensionale comune](/it/guide/size-and-type/size-ladder/) — livelli e parti di un componente a ciascun livello.
- [Valori delle dimensioni verticali](/it/guide/size-and-type/vertical-sizing/) — altezze dei controlli e delle righe per ogni livello.
- [Dimensioni adattive](/it/guide/size-and-type/adaptive-sizing/) — come cambiano le dimensioni tra telefono e desktop.
