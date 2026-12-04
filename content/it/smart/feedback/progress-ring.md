---
title: "Anello di avanzamento"
description: "Mostra una quantità o una percentuale di completamento in un anello delle dimensioni di un controllo."
---

# Anello di avanzamento

:badge[sf-progress-ring]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

L’anello mostra un valore da 0 a 100 e occupa lo spazio di un controllo, per esempio in una barra degli strumenti, in un pannello laterale o intorno a un avatar. Per un’operazione lunga nel corpo della pagina usa una [barra di avanzamento](/it/smart/feedback/progress-bar/); per una semplice attesa di durata sconosciuta usa un [indicatore di attesa](/it/smart/feedback/spinner/).

L’elemento genera le classi di [Anello di avanzamento](/it/components/feedback/progress-ring/), utilizzabili anche nel markup statico senza JavaScript.

## Esempio

:::example {id="smart-components/progress-ring/overview" label="Caricamento dei file"}
:::

## Markup

Usa il tag `<sf-progress-ring>` e imposta il valore con `value` e il nome accessibile con `label`.

```html
<sf-progress-ring label="Caricamento dei file" value="62"></sf-progress-ring>
```

- `value` è una percentuale da 0 a 100. I valori esterni vengono limitati all’estremo più vicino.
- `label` identifica l’operazione per il lettore di schermo. In sua assenza viene usato `aria-label` sull’elemento.
- `value-text` esprime il valore a parole, per esempio «3 file su 5», al posto della percentuale letta.
- Con `show-text` la percentuale compare al centro a partire dalla dimensione `2`. Con `1` o meno, appare in un suggerimento scuro al passaggio del puntatore. I lettori di schermo continuano ad accedere a `aria-valuenow` e `aria-valuetext`. Un valore di quattro caratteri («100%») usa un livello tipografico più piccolo. Nelle aree compatte su schermi larghi, a dimensione `2` anche questo valore passa nel suggerimento.
- Lo slot `content` sostituisce la percentuale al centro. Lo spazio disponibile esclude lo spessore del tratto e il margine interno, entrambi di 2 px per lato. Così l’immagine non tocca il bordo. Un avatar di un livello inferiore riempie il centro: per esempio `size="1/2"` nell’anello `1` o `size="1"` nell’anello `2`.

## Varianti

### Dimensione

`size` • predefinito: `1` • [attributi](#attributi)

`size` segue la scala comune. Gli esempi mostrano `1/2`, `1` (predefinito) e `2`. A ogni livello l’anello occupa lo stesso spazio di un pulsante con icona o di un avatar della stessa dimensione, così può essere allineato sulla stessa riga.

:::example {id="smart-components/progress-ring/sizes" label="Tre livelli di dimensione"}
:::

### Stato

`status` • predefinito: vuoto • [attributi](#attributi)

`status` esprime il significato del valore con `neutral`, `info`, `success`, `warning` o `error`. Senza impostazioni aggiuntive l’anello usa il colore principale del tema. L’applicazione può impostare direttamente `status` o specificare soglie percentuali tramite `warning-at` ed `error-at`.

:::example {id="smart-components/progress-ring/statuses" label="Cinque stati"}
:::

### Contatore e misura

`meter` • [attributi](#attributi)

Usa `meter` per mostrare una quantità entro limiti noti, per esempio la frazione di quota utilizzata. Il ruolo diventa `meter` al posto di `progressbar`.

:::example {id="smart-components/progress-ring/meter" label="Quota e avatar al centro"}
:::

## Stati

### Valore sconosciuto

`indeterminate` • [attributi](#attributi)

Con `indeterminate` un arco ruota lungo l’anello mentre l’operazione è in corso e la percentuale è sconosciuta. Il lettore di schermo non annuncia alcun valore.

:::example {id="smart-components/progress-ring/indeterminate" label="Preparazione con percentuale sconosciuta"}
:::

## Comportamento

### Aggiornamento da JavaScript

Modifica `value` durante l’operazione per aggiornare la porzione colorata e `aria-valuenow`. Con `chunk({done, total})` il valore diventa la percentuale di `done` rispetto a `total` (valore predefinito:
100) e il metodo restituisce l’esito `applied` o `refused`.

```js
const ring = document.querySelector('sf-progress-ring');
for (const [index, file] of files.entries()) {
  await upload(file);
  ring.chunk({done: index + 1, total: files.length});
}
ring.setAttribute('status', 'success');
ring.setAttribute('value-text', 'File caricati');
```

:::example {id="smart-components/progress-ring/upload" label="Caricamento file per file" preview=sandbox}
:::

### Anello intorno a un’immagine

L’anello intorno a un avatar mostra una percentuale mantenendo visibile l’immagine. Il ruolo e il valore appartengono all’indicatore; il contenuto dello slot è un elemento adiacente e l’immagine conserva il proprio nome. Se l’anello è all’interno di un pulsante, assegna al pulsante un nome che includa il valore.

```html
<button type="button" class="account" aria-label="Anna Conti, 62% della quota utilizzato">
  <sf-progress-ring value="62" meter label="Quota utilizzata">
    <sf-avatar slot="content" size="1/2" text="AC"></sf-avatar>
  </sf-progress-ring>
</button>
```

### Senza JavaScript

Per un valore statico puoi usare le classi CSS. È lo stesso markup generato dal componente prima dell’avvio dello script. Sul blocco `sf-progress-ring` imposta la dimensione con `sf-progress-ring--size-*`, lo stato con `sf-progress-ring--success`, `--warning`, `--error` o `--info` e la quota da 0 a 100 con `--sf-progress-ring--value`. All’interno, `sf-progress-ring-indicator` espone il ruolo `progressbar` e il valore accessibile. Il testo facoltativo `sf-progress-ring-content` è nascosto ai lettori di schermo. `sf-progress-ring--indeterminate` mostra l’attesa senza percentuale.

```html
<div class="sf-progress-ring sf-progress-ring--size-1" style="--sf-progress-ring--value: 62">
  <span class="sf-progress-ring-indicator" role="progressbar" aria-valuemin="0"
        aria-valuemax="100" aria-valuenow="62" aria-label="Caricamento dei file"></span>
  <span class="sf-progress-ring-content" aria-hidden="true">62%</span>
</div>
```

Se usi le classi, devi aggiornare sia la variabile CSS sia `aria-valuenow`. Per un valore che cambia durante l’uso preferisci `<sf-progress-ring>`.

:::example {id="smart-components/progress-ring/static" label="Anello con classi CSS"}
:::

### Aspetto

Puoi personalizzare `--sf-progress-ring-size`, `--sf-progress-ring-line-width` (2 px), `--sf-progress-ring-gap` (2 px), `--sf-progress-ring-fill-color`, `--sf-progress-ring-track-color` e `--sf-progress-ring-color` (colore della percentuale). Spessore del tratto e margine interno possono essere zero. Il riempimento passa gradualmente da un valore all’altro. Se è attiva la riduzione del movimento, sia il riempimento sia l’arco di attesa rimangono fermi.

## Accessibilità

- Il ruolo è `progressbar`, o `meter` con l’attributo omonimo. `aria-valuemin="0"` e `aria-valuemax="100"` definiscono i limiti; `aria-valuenow` espone il valore, tranne nello stato `indeterminate`.
- `label` identifica l’operazione e `value-text` viene letto al posto della percentuale.
- L’anello non riceve il focus e non gestisce input da tastiera. Se lo inserisci in un pulsante, assegna il nome al pulsante.
- Il lettore di schermo non annuncia ogni aggiornamento. Per comunicare il completamento o un errore, usa un testo separato con `role="status"` o un [avviso](/it/smart/feedback/alert/).

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `size` | stringa | `1` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3` | Segue la scala di sf-avatar. Da `1/4` a `3`, i diametri sono 16/24/32/40/48/56 px su schermo largo, 16/20/28/36/44/52 px su telefono e 16/20/24/32/40/48 px in area compatta. `1/4` misura sempre 16 px. L’anello può circondare un avatar di un livello inferiore a partire da `1/3` su schermo largo o da `1/2` su telefono e in area compatta, dove `1/3` misura 20 px e il centro 12 px. Per `1/4` non esiste un avatar di livello inferiore. `3` è usato anche nello stato vuoto di una pagina. La visibilità del valore al centro dipende da `show-text` e dalla dimensione. |
| `value` | numero | `0` | da 0 a 100; espressione `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | Percentuale da 0 a 100. I valori esterni vengono limitati all’estremo più vicino. |
| `status` | stringa | vuoto | vuoto, `neutral`, `info`, `success`, `warning`, `error` | Senza stato usa il colore principale del tema. `neutral` è grigio come sf-dot e sf-badge; gli altri valori hanno colori semantici dedicati. Il precedente `primary` equivale al predefinito. Con le soglie attive prevale lo stato più grave tra quello impostato e quello raggiunto. |
| `warning-at` | numero | — | da 0 a 100 | Percentuale a partire dalla quale viene mostrato un avviso. Per esempio, l’83% supera la soglia 80. Se manca, non si applica. |
| `error-at` | numero | — | da 0 a 100 | Percentuale a partire dalla quale viene mostrato un errore. Se imposti entrambe le soglie, deve essere maggiore di `warning-at`. Se manca, non si applica. |
| `indeterminate` | booleano | falso | — | Fa ruotare un arco per indicare un valore sconosciuto; il numero non viene mostrato. |
| `meter` | booleano | falso | — | Per una quantità entro limiti noti, come la quota utilizzata, usa il ruolo `meter` al posto di `progressbar`. |
| `show-text` | booleano | falso | — | Mostra la percentuale al centro a partire da `2`; fino a `1` la indica in un suggerimento. A dimensione `2` o `3` un valore di quattro caratteri («100%») usa un livello tipografico più piccolo. A `2` in un’area compatta su schermo largo lo stesso valore passa nel suggerimento. Se fornito, lo slot `content` occupa il centro. |
| `label` | stringa | vuoto | — | Nome accessibile. In sua assenza il componente usa `aria-label` sul tag. |
| `value-text` | stringa | vuoto | — | Descrizione del valore, per esempio «3 file su 5», letta al posto della percentuale. |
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
| `chunk(args: object)` | oggetto | Aggiorna `value` con la percentuale di `done` rispetto a `total` (predefinito: 100). Accetta sia `chunk({done, total})` sia `chunk(done, total)`. |

### Eventi

Il componente non emette eventi propri. Per gli eventi comuni vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-progress-ring>`, contratto `smart.progress-ring`, versione `1.8.0` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Viene annunciata come indicatore di avanzamento. È necessaria un’etichetta o un nome tramite `aria-label`. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/progress-ring` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-progress-ring` |

## Vedi anche

- [Barra di avanzamento](/it/smart/feedback/progress-bar/) — per operazioni lunghe nel corpo della pagina.
- [Scala di avanzamento](/it/smart/feedback/progress-scale/) — indicatore a segmenti.
- [Indicatore di attesa](/it/smart/feedback/spinner/) — per un totale sconosciuto quando manca spazio per l’anello.
- Ricetta: [Caricamento dei file con avanzamento](/it/recipes/progress/file-upload-progress/).
