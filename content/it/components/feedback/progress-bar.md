---
title: "Barra di avanzamento"
description: "Mostra l’avanzamento di un’operazione quando è possibile misurare la percentuale completata."
profile: reference
---

# Barra di avanzamento

:badge[sf-progress-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

La barra mostra l’avanzamento di un’operazione quando puoi esprimere la parte completata con una percentuale da 0 a 100. Se la percentuale è sconosciuta, usa un [indicatore di attesa](/it/components/feedback/spinner/). Per mostrare segmenti distinti, usa la [scala di avanzamento](/it/components/feedback/progress-scale/).

## Esempio

:::example {id="components/progress-bar/basic" label="Progresso con valore a destra"}
:::

## Markup

Nell’esempio il contenitore `sf-progress-bar` racchiude la pista `sf-progress-bar-main`, al cui interno si trova il segmento di riempimento `sf-progress-bar-progress`.

- Imposta in `data-value` un valore da 0 a 100. Lo script regola la larghezza del riempimento e aggiorna gli attributi di accessibilità. Senza lo script la barra resta vuota.
- Il contenitore e la pista occupano tutta la larghezza disponibile. Se il valore compare a destra, la pista si restringe dello spazio necessario per il numero.
- Quando imposti la posizione del valore, lo script scrive automaticamente la percentuale in `sf-progress-bar-text`. Lascia vuoto questo elemento nel markup.
- Tutte le barre usano la stessa pista con sfondo neutro ed estremità arrotondate a qualsiasi spessore.
- Usa `data-meter="true"` per rappresentare una quantità entro limiti noti (`role="meter"`), ad esempio lo spazio occupato o una quota consumata. Il valore massimo è sempre noto in questa modalità. Con `data-meter="true"`, l’attributo `data-indeterminate` non ha effetto.
- `data-label` assegna il nome alla barra. `data-value-text` sostituisce il valore numerico annunciato dal lettore di schermo con un testo come «3 file su 5».

## Varianti

### Stato

Lo stato determina il colore del riempimento. Senza attributo viene usato il colore principale del tema. `data-tone` accetta `neutral` (grigio, come per punti e badge), `info`, `success`, `warning` e `error`. Imposta l’attributo. Lo script applica la classe `sf-progress-bar--<stato>` corrispondente e rimuove le altre.

:::example {id="components/progress-bar/status" label="Stati di progresso"}
:::

### Dimensione

`sf-progress-bar--size-1/3`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1` • [riferimento](#classi)

I cinque livelli `sf-progress-bar--size-1/3`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1`, `sf-progress-bar--size-2` e `sf-progress-bar--size-3` cambiano lo spessore della pista e la dimensione del testo. Se ometti la classe, lo script applica `1`.

:::example {id="components/progress-bar/sizes" label="Dimensioni della barra"}
:::

### Posizione del valore

`data-position` decide dove visualizzare il testo. Con `top`, il nome e il valore stanno agli estremi di una riga sopra la barra. Con `inline-end`, il numero sta in fondo alla stessa riga della barra. `none` mostra solo la barra. Il testo rimane sempre fuori dalla pista. Mostra il numero quando il valore preciso è utile.

:::example {id="components/progress-bar/position" label="Posizione del valore"}
:::

## Stati

### Avanzamento indeterminato

`sf-progress-bar--indeterminate` • [riferimento](#classi)

Se la quantità totale di lavoro è sconosciuta, imposta `data-indeterminate="true"`. Lo script applica `sf-progress-bar--indeterminate` e mostra un segmento in movimento senza indicare una percentuale. Quando conosci il totale, rimuovi l’attributo e imposta `data-value`. La stessa barra mostrerà la frazione completata. Se è attiva la riduzione del movimento, il segmento rimane fermo.

:::example {id="components/progress-bar/indeterminate" label="Avanzamento indeterminato"}
:::

### Pausa

`sf-progress-bar--paused` • [riferimento](#classi)

`data-paused="true"` segnala una pausa. Lo script applica `sf-progress-bar--paused` e ferma il segmento della barra indeterminata. Il colore passa a quello di avviso salvo che la barra abbia uno stato più grave (`error` mantiene il colore di errore). Il lettore di schermo annuncia ad esempio «35%, in pausa» senza richiedere `data-value-text`. Spiega accanto alla barra perché il lavoro è fermo e come riprenderlo.

:::example {id="components/progress-bar/paused" label="Lavoro in pausa"}
:::

## Accessibilità

- Lo script assegna al blocco `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax="100"` e `aria-valuenow`, aggiornandoli insieme al valore.
- Assegna un nome con `data-label`, ad esempio «Caricamento del report», oppure collega la barra a un’etichetta visibile con `aria-labelledby`. Senza nome il lettore di schermo annuncia solo il valore e non distingue due barre sulla stessa pagina.
- Quando la percentuale da sola non è significativa, imposta `data-value-text`. Lo script ne usa il testo per `aria-valuetext`.
- Applica `aria-busy="true"` all’area che attende il risultato e mantienilo fino al termine dell’operazione.

## JavaScript

Al caricamento della pagina lo script individua i blocchi `.sf-progress-bar` e genera le barre dagli attributi. Per aggiornare una barra esistente chiama `SF.ProgressBar.setState(element, state)`. I campi `value`, `status`, `textPosition`, `size`, `label`, `valueText`, `indeterminate`, `paused` e `meter` corrispondono agli attributi. `SF.ProgressBar.getState(element)` restituisce i valori correnti. Entrambe le funzioni accettano il blocco o un suo discendente.

:::example {id="components/progress-bar/update" label="Modifica del valore da parte dello script"}
:::

```js
const bar = document.querySelector('#upload-progress');
SF.ProgressBar.setState(bar, {value: 100, status: 'success'});
```

Il componente registra la classe `ProgressBar` per creare la barra dai parametri. `SF.Loader` è disponibile quando `window` riceve l’evento `sf-loader-init`. Dopo la registrazione, `SF.Loader.ready('ProgressBar', callback)` passa la classe al callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ProgressBar', (ProgressBar) => {
  const bar = new ProgressBar({
    param: {value: 40, size: '1', textPosition: 'inline-end', label: 'Caricamento del report'},
  });
  document.querySelector('#report').append(bar.render());
}));
```

I parametri sono `value`, `size` (`1/3`, `1/2`, `1`, `2`, `3`), `textPosition`, `status`, `label`, `valueText`, `indeterminate`, `paused` e `meter`. Il componente non emette eventi.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-progress-bar` |
| Parti | `sf-progress-bar-head`, `sf-progress-bar-label`, `sf-progress-bar-main`, `sf-progress-bar-progress`, `sf-progress-bar-text` |
| Modificatori | `sf-progress-bar--error`, `sf-progress-bar--indeterminate`, `sf-progress-bar--info`, `sf-progress-bar--inline`, `sf-progress-bar--neutral`, `sf-progress-bar--paused`, `sf-progress-bar--success`, `sf-progress-bar--warning` |
| Dimensioni | `sf-progress-bar--size-1`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1/3`, `sf-progress-bar--size-2`, `sf-progress-bar--size-3` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-progress-bar`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-progress-bar-fill-color` | Colore del segmento riempito. Se omesso, segue lo stato oppure, in assenza di stato, il colore principale del tema. | `var(--sf-primary)`; dipende dallo stato |
| `--sf-progress-bar-track-color` | Colore della pista sotto il segmento riempito. | `var(--sf-surface-container)` |
| `--sf-progress-bar-height` | Spessore della pista. | `var(--sf-a8)`; dipende dalla dimensione |
| `--sf-progress-bar-radius` | Raggio degli angoli della pista e del segmento riempito. | `var(--sf-radius-circle)` |
| `--sf-progress-bar-color` | Colore della percentuale visualizzata. | `var(--sf-on-surface-variant)` |
| `--sf-progress-bar-gap` | Distanza tra la pista e la percentuale. | `var(--sf-space-1/3)`; dipende dalla dimensione |
| `--sf-progress-bar-track-size` | Larghezza della pista nella variante in linea. Se omessa, vale 64. Il numero è visualizzato accanto alla pista. | `var(--sf-d6)`; dipende da inline |

```css
.sf-progress-bar {
  --sf-progress-bar-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-progress-bar`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-progress-bar--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-progress-bar.sf-progress-bar--size-1`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-progress-bar--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-progress-bar--size-1`: `var(--sf-progress-bar-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-progress-bar--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-progress-bar.sf-progress-bar--size-1`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-progress-bar--track-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-progress-bar.sf-progress-bar--inline`: `var(--sf-d6)` | `width` |
| `--sf-progress-bar-main--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-progress-bar .sf-progress-bar-main`: `var(--sf-progress-bar-track-color, var(--sf-surface-container))` | `background-color` |
| `--sf-progress-bar-main--border-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-progress-bar .sf-progress-bar-main`: `var(--sf-progress-bar-radius, var(--sf-radius-circle))` | `border-radius` |
| `--sf-progress-bar-main--height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-progress-bar--size-1 .sf-progress-bar-main`: `var(--sf-a8)` | `height` |
| `--sf-progress-bar-progress--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-progress-bar .sf-progress-bar-progress`: `var(--sf-progress-bar-fill-color, var(--sf-primary))` | `background-color` |
| `--sf-progress-bar-progress--border-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-progress-bar .sf-progress-bar-progress`: `var(--sf-progress-bar-radius, var(--sf-radius-circle))` | `border-radius` |

## Vedi anche

- [Scala di avanzamento](/it/components/feedback/progress-scale/) 
- [Spinner](/it/components/feedback/spinner/) 
- [Progressista componente smart barra](/it/smart/feedback/progress-bar/) 
