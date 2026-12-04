---
title: "Barra di avanzamento"
description: "Una barra continua mostra la percentuale completata di un’operazione da 0 a 100."
---

# Barra di avanzamento

:badge[sf-progress-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.7]{variant=outline scheme=on-surface size=1/2}

La barra indica la percentuale completata di un’operazione come il caricamento di un file, un’importazione o una verifica. Se la percentuale è sconosciuta, usa un [indicatore di attesa](/it/smart/feedback/spinner/). Per un’indicazione a segmenti usa la [scala di avanzamento](/it/smart/feedback/progress-scale/).

L’elemento genera le classi di [Barra di avanzamento](/it/components/feedback/progress-bar/), utilizzabili anche nel markup statico senza JavaScript.

## Esempio

:::example {id="smart-components/progress-bar/overview" label="Caricamento e completamento"}
:::

## Markup

Imposta il valore e un nome accessibile:

```html
<sf-progress-bar label="Caricamento dei file" value="40"></sf-progress-bar>
```

`value` esprime la percentuale completata da `0` a `100`; i valori esterni vengono limitati all’estremo più vicino. `label` identifica l’operazione e `value-text` sostituisce il numero con una descrizione.

## Varianti

### Stato

`status` • predefinito: vuoto • [attributi](#attributi)

Senza `status`, la barra usa il colore principale del tema. `neutral` usa il grigio di punti e badge; gli altri stati sono `info`, `success`, `warning` ed `error`. L’applicazione segnala il completamento o un errore: la sola percentuale non determina lo stato. Per una quantità misurata entro limiti noti puoi impostare le soglie `warning-at` ed `error-at`, come descritto in [Misurazione di una quantità](#misurazione-di-una-quantità).

:::example {id="smart-components/progress-bar/status" label="Stati della barra"}
:::

### Dimensione

`size` • predefinito: `1` • [attributi](#attributi)

`size` regola lo spessore: 4 px per `1/3` e `1/2`, 8 px per `1` (predefinito) e `2`, 12 px per `3`. Le estremità sono arrotondate. Lo spessore rimane lo stesso sui telefoni.

:::example {id="smart-components/progress-bar/sizes" label="Spessore della barra"}
:::

### Posizione del valore

`text-position` • predefinito: `none` • [attributi](#attributi)

`text-position="top"` aggiunge una riga sopra la barra, con l’etichetta all’inizio e il valore alla fine. `inline-end` mostra il numero alla fine della riga della barra; `none` (predefinito) lo nasconde.

:::example {id="smart-components/progress-bar/text-position" label="Numero accanto alla barra"}
:::

### Misurazione di una quantità

`meter`, `warning-at`, `error-at` • [attributi](#attributi)

Usa `meter` per rappresentare una quantità entro limiti noti, per esempio lo spazio occupato su disco o una quota utilizzata. L’aspetto è lo stesso, ma il lettore di schermo annuncia una misura. Con `warning-at="80"` ed `error-at="95"`, la barra segnala un avviso a partire dall’80% e un errore dal 95%. Se imposti anche `status`, prevale lo stato più grave.

:::example {id="smart-components/progress-bar/meter" label="Spazio occupato"}
:::

## Stati

### Quantità di lavoro sconosciuta

`indeterminate` • [attributi](#attributi)

Con `indeterminate` l’operazione è in corso, ma il totale è ancora sconosciuto: un segmento scorre lungo la traccia e non viene annunciato un numero. Quando conosci il totale, rimuovi l’attributo e usa la stessa barra per mostrare il valore.

:::example {id="smart-components/progress-bar/indeterminate" label="Quantità di lavoro sconosciuta"}
:::

### Pausa

`paused` • [attributi](#attributi)

Imposta `paused` quando il lavoro è sospeso. La barra assume il colore di avviso e il lettore di schermo legge anche lo stato, per esempio «35%, in pausa».

:::example {id="smart-components/progress-bar/states" label="Pausa"}
:::

## Comportamento

### Aggiornamento da JavaScript

Aggiorna `value` durante l’operazione: il componente aggiorna barra e `aria-valuenow` senza ricreare l’elemento. In alternativa, passa a `chunk({done, total})` il lavoro completato e il totale. La barra calcola la percentuale di `done` rispetto a `total` (100 per impostazione predefinita). Leggi il valore corrente da `value`.

```js
const progress = document.querySelector('sf-progress-bar');
upload.addEventListener('progress', (event) => {
  progress.chunk({done: event.loaded, total: event.total});
});
upload.addEventListener('load', () => {
  progress.setAttribute('status', 'success');
  progress.setAttribute('value-text', 'File caricati');
});
```

Nell’esempio il caricamento simulato emette `progress` e `load` come un caricamento reale. La barra riceve gli aggiornamenti tramite `chunk()`.

:::example {id="smart-components/progress-bar/upload" label="Avanzamento del caricamento" preview=sandbox}
:::

## Accessibilità

- Con `meter`, il ruolo è `meter`: il lettore di schermo annuncia una misura.
- Per un’operazione viene usato `role="progressbar"`, con `aria-valuemin="0"`, `aria-valuemax="100"` e il valore corrente in `aria-valuenow`. Usa `label` per specificare l’operazione: senza nome, si sente solo il numero.
- `value-text` può descrivere il valore, per esempio «Caricati 3 file su 5» o «Verifica completata».
- La barra non riceve il focus e il lettore di schermo non annuncia ogni variazione. Comunica il completamento o l’errore con un testo separato che abbia `role="status"` oppure con un [avviso](/it/smart/feedback/alert/).
- Assegna `aria-busy="true"` all’area che attende il risultato, fino al termine dell’operazione.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | — |
| `value` | numero | `0` | da 0 a 100; espressione `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | — |
| `text-position` | stringa | `none` | `none`, `top`, `inline-end` | `top` mostra la percentuale sopra la barra, dopo l’etichetta; `inline-end` la colloca alla fine della riga, `none` la nasconde. |
| `status` | stringa | vuoto | vuoto, `neutral`, `info`, `success`, `warning`, `error` | Senza stato usa il colore principale del tema. `neutral` è grigio come sf-dot e sf-badge; gli altri valori hanno colori semantici dedicati. È accettato anche il precedente `primary`, equivalente al predefinito. Se imposti una soglia, prevale lo stato più grave tra quello specificato e quello raggiunto. |
| `warning-at` | numero | — | da 0 a 100 | Percentuale a partire dalla quale viene mostrato un avviso. Un disco pieno all’83% supera `warning-at="80"`. Se omessa, la soglia non si applica. |
| `error-at` | numero | — | da 0 a 100 | Percentuale a partire dalla quale viene segnalato un errore. Se imposti entrambe le soglie deve essere maggiore di `warning-at`. Se omessa, la soglia non si applica. |
| `indeterminate` | booleano | falso | — | Quando il totale è sconosciuto, un segmento scorre lungo la traccia e `aria-valuenow` è assente. Rimuovi l’attributo appena conosci il totale e aggiorna la stessa barra con il valore. Se è attiva la riduzione del movimento, il segmento resta fermo. |
| `paused` | booleano | falso | — | Segnala la pausa con il colore di avviso, salvo che stato o soglia indichino un errore. Se manca `value-text`, il nome del valore include lo stato di pausa (C34). Impostalo quando il lavoro viene effettivamente sospeso. |
| `meter` | booleano | falso | — | Misura una quantità entro limiti noti (quota usata, spazio su disco). Usa il ruolo `meter`, ha sempre un valore determinato e conserva lo stesso aspetto. |
| `inline` | booleano | falso | — | Contatore a fine riga (C203, 2026-11-15) per impostazioni, celle o elenchi. La traccia è larga 64 px, modificabili con `--sf-progress-bar-track-size`, e spessa 4 px a tutte le dimensioni, densità e larghezze. Il numero precede la traccia, è sempre visibile (per esempio «72%») e assume il colore dello stato al raggiungimento di una soglia. `text-position` non ha effetto. Usalo con `meter`; per le barre a tutta larghezza vale C131. |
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
| `chunk(args: object)` | oggetto | Aggiorna la barra sulla base del lavoro completato e del totale. |
| `getProgress()` | numero | Restituisce il valore numerico dell’attributo `value`, o 0 se manca. Questo metodo non limita il valore all’intervallo 0–100. |
| `setProgress(nextValue: number\|string)` | oggetto | Imposta `value`; con `null` o `undefined` rimuove l’attributo. |
| `setTextPosition(nextValue: string)` | oggetto | Imposta `text-position`; con `null` o `undefined` rimuove l’attributo. |

### Eventi

Il componente non emette eventi propri. Per gli eventi comuni vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-progress-bar>`, contratto `smart.progress-bar`, versione `1.5.7` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Viene annunciata come indicatore di avanzamento. È necessaria un’etichetta o un nome tramite `aria-label`. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/progress-bar` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-progress-bar` |

## Vedi anche

- [Barra di avanzamento](/it/components/feedback/progress-bar/) — versione con classi CSS.
- [Scala di avanzamento](/it/smart/feedback/progress-scale/) — avanzamento in dieci segmenti.
- [Indicatore di attesa](/it/smart/feedback/spinner/) — per operazioni con durata sconosciuta.
- Ricetta: [Primi passi](/it/recipes/progress/onboarding-checklist/).
