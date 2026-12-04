---
title: "Riquadro di una metrica"
description: "Mostra un valore importante con etichetta, variazione nel periodo, soglie, scala e breve indicazione di stato."
---

# Riquadro di una metrica

:badge[sf-tile-metric]{variant=outline scheme=on-surface size=1/2} :badge[1.6.4]{variant=outline scheme=on-surface size=1/2}

Un riquadro mette in evidenza un numero in un pannello di amministrazione o in una panoramica: carico del server, spazio su disco, visitatori rispetto alla settimana precedente, lunghezza di una coda o posti utilizzati in una licenza. Può contenere etichetta, valore e unità, variazione nel periodo, limite con scala e stato con un breve testo.

Per presentare più dati dello stesso record usa un [elenco](/it/smart/content/list/) o una tabella.

## Esempio

:::example {id="smart-components/tile-metric/overview" label="Riquadri delle metriche" preview=sandbox}
:::

## Markup

Il riquadro riceve i dati dagli attributi. Indica il numero in `value` e il formato in `format`:

```html
<sf-tile-metric label="Disco" value="45.3" max="100" format="unit-gigabyte"
  warning-at="80" error-at="95"></sf-tile-metric>
```

Per allineare i riquadri, inseriscili in un contenitore con classe `sf-tile-metric-grid`. Le colonne hanno una larghezza minima di `--sf-tile-metric-min-width` (14rem). Sul telefono si dispongono in un’unica colonna.

```html
<div class="sf-tile-metric-grid">
  <sf-tile-metric label="Visitatori" value="12480" previous="11020"
    format="integer" period-text="rispetto alla settimana scorsa"></sf-tile-metric>
  <sf-tile-metric label="Disco" value="45.3" max="100"
    format="unit-gigabyte"></sf-tile-metric>
</div>
```

Il componente formatta il valore nella lingua della pagina. Sono disponibili `number`, `integer`, `decimal-2`, `percent` (frazione da 0 a 1), `compact`, `currency-EUR` e `unit-gigabyte`, fra gli altri. Per un’unità personalizzata usa `unit`, per esempio «richieste/s» o «siti». Se il valore è già formattato, assegnalo a `value-text` e conserva il numero in `value` per il calcolo della variazione e della scala.

## Varianti

### Variazione nel periodo

`previous`, `delta`, `delta-format`, `period-text`, `better` • predefiniti: `percent` e `up` • [attributi](#attributi)

Con `previous` fornisci il valore del periodo precedente. Il riquadro calcola la variazione e la mostra con una freccia e una dicitura: «in aumento», «in calo» o «invariato». Se conosci già la differenza usa `delta`. Con `delta-format` scegli la variazione percentuale (`percent`), assoluta (`absolute`) o entrambe (`both`). In `period-text` indica il confronto.

Il colore riflette il significato della variazione. Con `better="up"` l’aumento è positivo, per esempio per i visitatori. Con `better="down"` l’aumento è negativo, come per carico, errori o coda. Con `better="none"` la variazione rimane neutra.

:::example {id="smart-components/tile-metric/change" label="Variazione nel periodo" preview=sandbox}
:::

### Limite

`max`, `limit-text`, `warning-at`, `error-at` • [attributi](#attributi)

Imposta `max` per mostrare, per esempio, «45 GB di 100 GB» con una scala sottostante per dischi, quote o posti disponibili. Con `limit-text` sostituisci il testo sotto la scala. Le soglie `warning-at` ed `error-at` sono espresse in percentuale di `max`: quando vengono raggiunte, sia il riquadro sia la scala assumono lo stato di avviso o di errore. Le soglie sono stabilite dalla pagina.

:::example {id="smart-components/tile-metric/limit" label="Limite" preview=sandbox}
:::

### Stato e spiegazione

`status`, `hint` • predefinito: `neutral` • [attributi](#attributi)

Con `status` la pagina qualifica il numero come `success`, `info`, `warning`, `error` o `neutral`. L’icona dello stato precede il breve testo di `hint`. Se imposti le soglie, prevale lo stato più grave fra quello esplicito e quello raggiunto.

:::example {id="smart-components/tile-metric/status" label="Stato e spiegazione" preview=sandbox}
:::

### Dimensioni

`size` • predefinito: `1` • [attributi](#attributi)

Usa `size="1/2"` per una riga compatta, `1` per il formato normale o `2` per il dato principale della pagina. L’etichetta e le righe di supporto sono un livello più piccole e il valore due livelli più grande.

:::example {id="smart-components/tile-metric/sizes" label="Dimensioni 1/2, 1 e 2" preview=sandbox}
:::

### Link o pulsante

`href`, `openable` • [attributi](#attributi)

Con `href` l’intero riquadro diventa un link. Con `openable` diventa un pulsante che emette `sf-tile-metric-open`. Il riquadro interattivo non contiene altri link o pulsanti.

:::example {id="smart-components/tile-metric/target" label="Riquadro con link" preview=sandbox log_console=true log_open=false}
:::

### Grafico

Slot `chart`

Usa lo slot `chart` per inserire un piccolo grafico sotto i numeri, per esempio `sf-chart-sparkline` del pacchetto grafici. Il componente sposta il nodo originale e la pagina può continuare ad aggiornarne i dati.

```html
<sf-tile-metric label="Richieste" value="320" format="integer">
  <sf-chart-sparkline slot="chart"></sf-chart-sparkline>
</sf-tile-metric>
```

Nell’esempio il grafico è una semplice linea SVG.

:::example {id="smart-components/tile-metric/chart" label="Riquadro con grafico" preview=sandbox}
:::

## Stati

Con `loading` l’etichetta resta visibile mentre valore, variazione e scala sono sostituiti da segnaposto. Quando i dati arrivano il riquadro mantiene le dimensioni. Senza `value` viene mostrato «—».

:::example {id="smart-components/tile-metric/states" label="Caricamento e valore assente" preview=sandbox}
:::

## Accessibilità

- Il riquadro normale è un gruppo identificato da `label`. In italiano il nome predefinito è «Metrica».
- Un riquadro che funge da link o pulsante ha una sola posizione nella sequenza di Tab. Invio apre il link; Invio o la barra spaziatrice attivano il pulsante. Il contorno di focus circonda l’intero riquadro.
- La variazione è espressa anche a parole. La scala comunica il valore e il limite, per esempio «45 GB di 100 GB».
- Durante il caricamento il riquadro segnala di essere occupato.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `label` | stringa | vuoto | — | Nome breve, per esempio «Disco», «Memoria di swap» o «Visitatori». È anche il nome accessibile del riquadro. Se assente, in italiano si usa «Metrica». |
| `value` | numero | — | — | Valore numerico. Se manca viene mostrato «—». |
| `value-text` | stringa | vuoto | — | Valore già formattato dalla pagina, per esempio «83%» o «1,2 milioni». Sostituisce il numero visibile, mentre variazione e scala continuano a usare `value`. |
| `format` | stringa | `number` | — | Formato locale per valore, variazione e limite, secondo `SF.format.number`: `number`, `integer`, `decimal-<n>`, `percent` (frazione da 0 a 1), `compact`, `currency-<CODE>` e `unit-<unità Intl>`, per esempio `unit-gigabyte` o `unit-percent`. Separa con uno spazio tipo e precisione. Gli importi non mostrano centesimi per impostazione predefinita. Usa `currency-EUR decimal-2` per due decimali e `currency-EUR compact` per una notazione breve in un riquadro stretto (C168 (2)). |
| `unit` | stringa | vuoto | — | Nome di un’unità personalizzata, per esempio «richieste/s». Compare in caratteri più piccoli sulla stessa riga del valore. |
| `previous` | numero | — | — | Valore del periodo precedente usato per calcolare la variazione in assenza di `delta`. |
| `delta` | numero | — | — | Variazione già calcolata. Ha la precedenza su `previous`. |
| `delta-format` | stringa | `percent` | `percent`, `absolute`, `both` | Variazione percentuale rispetto al valore precedente (`percent`), differenza assoluta (`absolute`) o entrambe (`both`). Senza il valore precedente viene mostrata la differenza. |
| `period-text` | stringa | vuoto | — | Descrizione del confronto dopo la variazione, per esempio «rispetto alla settimana scorsa». |
| `better` | stringa | `up` | `up`, `down`, `none` | Indica se un aumento è positivo (`up`), negativo (`down`) o neutro (`none`). Il colore riflette questo significato. |
| `max` | numero | — | — | Valore massimo. La scala mostra quanto è stato utilizzato rispetto a tale limite, per esempio per spazio disco o posti disponibili. |
| `limit-text` | stringa | vuoto | — | Testo sotto la scala in sostituzione di «45 GB di 100 GB». |
| `warning-at` | numero | — | da 0 a 100 | Percentuale di `max` a partire dalla quale il riquadro e la scala assumono lo stato di avviso. |
| `error-at` | numero | — | da 0 a 100 | Percentuale di `max` a partire dalla quale il riquadro e la scala assumono lo stato di errore. |
| `status` | stringa | `neutral` | `neutral`, `success`, `warning`, `error`, `info` | Stato del valore. Accetta `success`, `info`, `warning`, `error` o `neutral`. L’icona precede il testo di spiegazione. Quando sono configurate soglie prevale lo stato più grave. |
| `hint` | stringa | vuoto | — | Spiegazione breve, per esempio «Memoria del server insufficiente». In sua assenza uno stato diverso da `neutral` mostra la parola corrispondente, per esempio «Avviso» o «Errore». |
| `href` | stringa | vuoto | — | Rende l’intero riquadro un link a questo indirizzo. |
| `openable` | booleano | falso | — | In assenza di `href`, rende il riquadro un pulsante che emette `sf-tile-metric-open`. |
| `loading` | booleano | falso | — | Indica che il valore sta arrivando. Mantiene l’etichetta e riserva spazio con uno scheletro per il valore, il badge di variazione (con `previous`, `delta`, `period-text` o senza `max`), la scala e il relativo testo (con `max`) e lo stato (con `status` o `hint`). Imposta `aria-busy="true"`. |
| `size` | stringa | `1` | `1/2`, `1`, `2` | Dimensione del riquadro, da cui dipendono etichetta, valore e spaziatura: `1/2` per una riga compatta, `1` per il formato normale, `2` per la metrica principale. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

Il componente non espone metodi pubblici.

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-tile-metric-open` | `{ id: string }` | Attivazione del riquadro con `openable` tramite clic, Invio o barra spaziatrice. Il campo `id` contiene l’identificatore del componente. La pagina gestisce l’apertura dei dettagli. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-tile-metric>`, contratto `smart.tile-metric`, versione `1.6.4` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Il server riserva un blocco con `data-sf-skeleton="block"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Gruppo con nome da etichetta o `aria-label`. Un riquadro interattivo riceve il focus una volta. Invio segue il link; Invio o la barra spaziatrice attivano il pulsante. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/tile-metric` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-tile-metric` |

## Vedi anche

- [Barra di avanzamento](/it/smart/feedback/progress-bar/) — scala con soglie utilizzabile da sola.
- [Badge](/it/smart/feedback/badges/) — etichetta della variazione nel riquadro.
- Ricette: [Panoramica con riquadri](/it/recipes/notify/dashboard/) e [Periodo di un rapporto](/it/recipes/find/report-period/).
