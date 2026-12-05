---
title: "Scala di avanzamento"
description: "Mostra un avanzamento noto con dieci segmenti per una percentuale o con un numero di segmenti da due a dieci per un livello."
---

# Scala di avanzamento

:badge[sf-progress-scale]{variant=outline scheme=on-surface size=1/2} :badge[1.5.1]{variant=outline scheme=on-surface size=1/2}

La scala visualizza la percentuale completata con dieci segmenti. Con `steps` indica invece un livello su una scala da 2 a 10 segmenti. Usala per valori che si leggono meglio a grandi passi: il completamento di un profilo, le fasi di preparazione o lo spazio occupato. Per seguire un caricamento in modo continuo usa la [barra di avanzamento](/it/smart/feedback/progress-bar/).

Il componente genera le classi di [Scala di avanzamento](/it/components/feedback/progress-scale/), utilizzabili anche nel markup statico senza JavaScript.

## Esempio

:::example {id="smart-components/progress-scale/overview" label="Profilo e spazio su disco"}
:::

## Markup

Imposta il valore e un nome accessibile:

```html
<sf-progress-scale label="Completamento del profilo" value="40"></sf-progress-scale>
```

`value` indica la percentuale completata da `0` a `100`. I valori esterni all’intervallo vengono limitati all’estremo più vicino. La scala arrotonda per difetto alla decina: con `41` si colorano quattro segmenti su dieci e il quinto si colora soltanto a partire da `50`. L’etichetta e `aria-valuenow` riportano il valore esatto.

## Varianti

### Etichetta del valore

`show-text` • [attributi](#attributi)

`show-text` è attivo per impostazione predefinita e mostra la percentuale. Con `show-text="false"` rimane visibile solo la scala.

:::example {id="smart-components/progress-scale/show-text" label="Con e senza etichetta"}
:::

### Stato

`status` • [attributi](#attributi)

`status` indica il significato del valore secondo il vocabolario comune: `neutral` (grigio), `info`, `success`, `warning` o `error`. Senza stato, i segmenti usano il colore principale del tema. Quando il valore raggiunge le soglie percentuali `warning-at` ed `error-at`, la scala segnala rispettivamente un avviso o un errore. Per esempio, un disco pieno all’83% supera la soglia `warning-at="80"`. L’applicazione imposta le soglie e il componente le confronta con il valore.

:::example {id="smart-components/progress-scale/status" label="Stati della scala"}
:::

### Dimensione

`size` • predefinito: `1` • [attributi](#attributi)

`size` imposta il livello `1/3`, `1/2`, `1`, `2` o `3`.

:::example {id="smart-components/progress-scale/sizes" label="Dimensioni"}
:::

### Sulla riga di testo

`line` • [attributi](#attributi)

In una cella di tabella o in una fila di campi imposta `line` (`1/2`, `1`, `2`): scala e valore occupano una sola riga di testo della dimensione indicata.

:::example {id="smart-components/progress-scale/line" label="Sulla riga di testo"}
:::

### Livello

`steps` • [attributi](#attributi)

Con `steps` da 2 a 10 specifichi il numero di segmenti e mostri un livello. Per esempio, con `steps="5"` e `value="80"` sono attivi quattro segmenti, alla fine della riga compare «4 di 5» e il lettore di schermo legge lo stesso livello. Il numero di segmenti attivi viene arrotondato per difetto. Con `value-text` puoi sostituire il numero con una descrizione, per esempio «Buona» per la robustezza di una password.

:::example {id="smart-components/progress-scale/level" label="Scala a cinque livelli"}
:::

## Comportamento

### Aggiornamento da JavaScript

Modifica `value` per aggiornare la scala senza ricrearla. Leggi lo stesso attributo per conoscere il valore corrente.

:::example {id="smart-components/progress-scale/steps" label="Passaggi di completamento del profilo" preview=sandbox}
:::

## Accessibilità

- La scala usa `role="progressbar"` con valori da `0` a `100`. Imposta `label` per indicare ciò che misura.
- Usa `value-text` se la percentuale da sola è poco informativa, per esempio «90% occupato, 2 GB disponibili».
- Accompagna il colore dello stato con un avviso in `value-text` o nel testo accanto.
- La scala non riceve il focus e non annuncia gli aggiornamenti. Segnala i passaggi importanti, come il completamento, con un testo separato che abbia `role="status"`.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | — |
| `line` | stringa | vuoto | vuoto, `1/2`, `1`, `2` | Contiene la scala in una riga di testo del livello scelto, per esempio in una cella di tabella o in una fila di campi. |
| `value` | numero | `0` | da 0 a 100; espressione `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | — |
| `steps` | numero | — | da 2 a 10 | Numero di livelli, da 2 a 10 (C185 (5)). La scala arrotonda per difetto: con 80% e 5 livelli sono attivi 4 segmenti. Senza questa opzione la scala ha dieci segmenti e mostra la percentuale sotto la traccia. Con i livelli, a fine riga compare «4 di 5» o il nome impostato in `value-text`. `aria-valuemax` e `aria-valuenow` esprimono il numero di segmenti. |
| `show-text` | booleano | vero | — | — |
| `status` | stringa | vuoto | vuoto, `neutral`, `info`, `success`, `warning`, `error` | Stato secondo il vocabolario comune. Se vuoto, usa il colore primario del tema. `neutral` usa il grigio di sf-dot e sf-badge; gli altri valori hanno colori semantici dedicati. Il valore precedente `primary` equivale al predefinito. Con le soglie attive prevale lo stato più grave tra quello impostato e quello raggiunto. |
| `warning-at` | numero | — | da 0 a 100 | Percentuale a partire dalla quale la scala segnala un avviso. Per esempio, un disco occupato all’83% supera la soglia 80. L’applicazione decide la soglia; se omessa, il componente non effettua questo confronto. |
| `error-at` | numero | — | da 0 a 100 | Percentuale a partire dalla quale la scala segnala un errore. Per esempio, un disco occupato all’83% supera la soglia 80. L’applicazione sceglie la soglia. Se impostata insieme a `warning-at`, deve essere maggiore. Se omessa, non si applica. |
| `meter` | booleano | falso | — | Per misurare una quantità entro limiti noti, come lo spazio su disco o la quota usata, imposta il ruolo `meter` al posto di `progressbar`. Il valore è sempre determinato; l’aspetto resta uguale. |
| `label` | stringa | vuoto | — | — |
| `value-text` | stringa | vuoto | — | — |
| `aria-label` | stringa | vuoto | — | — |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Restituisce | Funzione |
|:---|:---|:---|
| `chunk(args: object)` | oggetto | Esegue l’azione `chunk`. |
| `getProgress()` | numero | Restituisce un numero compreso tra 0 e 100. I valori non numerici vengono interpretati come 0. |
| `setProgress(nextValue: number\|string)` | oggetto | Imposta l’attributo `value`; con `null` o `undefined` lo rimuove. |

### Eventi

Il componente non emette eventi propri. Per gli eventi comuni vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-progress-scale>`, contratto `smart.progress-scale`, versione `1.5.1` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Viene annunciata come indicatore di avanzamento. È necessaria un’etichetta o un nome tramite `aria-label`. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/progress-scale` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-progress-scale` |

## Vedi anche

- [Scala di avanzamento](/it/components/feedback/progress-scale/) — versione con classi CSS.
- [Barra di avanzamento](/it/smart/feedback/progress-bar/) — indicatore continuo.
