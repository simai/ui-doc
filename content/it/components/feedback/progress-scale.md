---
title: "Scala di avanzamento"
description: "Divide l’avanzamento in dieci segmenti, uno per ogni dieci punti percentuali."
profile: reference
---

# Scala di avanzamento

:badge[sf-progress-scale]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

La scala divide l’avanzamento in dieci segmenti, ciascuno pari al dieci per cento. Usala quando una barra continua è poco espressiva, ad esempio per il completamento di un profilo o dei passaggi di configurazione. Per un valore che varia in modo continuo, usa una [barra di avanzamento](/it/components/feedback/progress-bar/). Con `data-steps` la scala può rappresentare un livello su un totale da 2 a 10 segmenti, come «4 su 5».

## Esempio

:::example {id="components/progress-scale/basic" label="Scala al 60 per cento"}
:::

## Markup

Il markup minimo è un blocco `sf-progress-scale` vuoto con gli attributi. Lo script crea il contenitore `sf-progress-scale-container` con dieci segmenti `sf-progress-scale-block` e l’etichetta `sf-progress-scale-text` con la percentuale.

- Imposta `data-value` tra 0 e 100. Si riempiono solo i segmenti completati, arrotondando per difetto alla decina. Al 31% sono pieni tre segmenti. Il quarto si riempie al 40%.
- `data-meter="true"` assegna alla scala il ruolo di indicatore di quantità (`role="meter"`).
- `data-size` controlla la dimensione e `data-tone` lo stato. Lo script applica le classi corrispondenti `sf-progress-scale--size-*`, `sf-progress-scale--<stato>` e `sf-progress-scale--<decina>` e rimuove le altre. Imposta gli attributi nel markup.
- `data-steps` accetta valori da 2 a 10 e imposta altrettanti segmenti per rappresentare un livello. Vedi [Livello](#livello).
- `data-warning-at` e `data-error-at` sono soglie percentuali. A partire dalla prima si usa il colore di avviso e dalla seconda quello di errore, salvo che `data-tone` imposti uno stato più grave.
- `data-show-text="false"` nasconde l’etichetta numerica.
- `data-label` assegna il nome alla scala. `data-value-text` sostituisce il numero annunciato dal lettore di schermo con un testo.

## Varianti

### Stato

Lo stato determina il colore dei segmenti pieni. Senza attributo viene usato il colore principale del tema. `data-tone` accetta `neutral` (grigio), `info`, `success`, `warning` e `error`.

:::example {id="components/progress-scale/status" label="Stati della scala"}
:::

### Livello

`sf-progress-scale--level` • [riferimento](#classi)

Con `data-steps` tra 2 e 10 la scala indica un livello. Ad esempio, `data-steps="5"` e `data-value="80"` riempiono quattro segmenti, mostrano «4 su 5» in fondo alla riga e comunicano lo stesso valore al lettore di schermo. Il conteggio viene arrotondato per difetto. Usa `data-value-text` per mostrare un testo al posto del numero, come «Buona» per la robustezza di una password. Lo script aggiunge `sf-progress-scale--level` automaticamente.

:::example {id="components/progress-scale/level" label="Livello su cinque sezioni"}
:::

### Dimensione

I cinque livelli di `data-size` (`1/3`, `1/2`, `1`, `2`, `3`) cambiano l’altezza dei segmenti e la dimensione del testo, mantenendo lo stesso numero di segmenti. Il valore predefinito è `1`.

:::example {id="components/progress-scale/sizes" label="Dimensioni della scala"}
:::

### Nella riga di testo

`sf-progress-scale--line-1/2`, `sf-progress-scale--line-1`, `sf-progress-scale--line-2` • [riferimento](#classi)

Le classi `sf-progress-scale--line-1/2`, `sf-progress-scale--line-1` e `sf-progress-scale--line-2` allineano la scala a una riga di testo dello stesso livello. Il blocco prende l’altezza della riga e l’etichetta si sposta a destra dei segmenti. La scala entra così in una riga di tabella o di elenco senza aumentarne l’altezza.

:::example {id="components/progress-scale/line" label="Scala in riga di testo"}
:::

## Accessibilità

- Lo script applica al blocco `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax="100"` e `aria-valuenow`, e nasconde il contenitore dei segmenti alle tecnologie assistive con `aria-hidden="true"`.
- Assegna un nome con `data-label` o collega un’etichetta visibile tramite `aria-labelledby`. Altrimenti il lettore di schermo annuncia solo il numero.
- Se il numero da solo non basta, imposta `data-value-text` con un testo come «3 passaggi su 10». Lo script lo usa come `aria-valuetext`.

## JavaScript

Lo script individua `.sf-progress-scale` al caricamento della pagina e nel markup aggiunto successivamente. Per aggiornare una scala esistente chiama `SF.ProgressScale.setState(element, state)`. I campi `value`, `size`, `status`, `showText`, `label`, `valueText`, `meter`, `steps`, `warningAt` e `errorAt` corrispondono agli attributi. `SF.ProgressScale.getState(element)` restituisce i valori correnti.

:::example {id="components/progress-scale/update" label="Modifica del valore da parte dello script"}
:::

```js
const scale = document.querySelector('#profile-progress');
SF.ProgressScale.setState(scale, {value: 80});
```

Il componente registra la classe `ProgressScale`. `SF.Loader` è disponibile quando `window` riceve l’evento `sf-loader-init`. Dopo la registrazione, `SF.Loader.ready('ProgressScale', callback)` passa la classe al callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ProgressScale', (ProgressScale) => {
  const scale = new ProgressScale({param: {value: 30, size: '1', label: 'Completamento del profilo'}});
  document.querySelector('#profile').append(scale.render());
}));
```

I parametri sono `value`, `size`, `status`, `showText`, `label`, `valueText`, `meter`, `steps`, `warningAt` e `errorAt`. Il componente non emette eventi.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-progress-scale` |
| Parti | `sf-progress-scale-block`, `sf-progress-scale-container`, `sf-progress-scale-text` |
| Modificatori | `sf-progress-scale--10`, `sf-progress-scale--100`, `sf-progress-scale--20`, `sf-progress-scale--30`, `sf-progress-scale--40`, `sf-progress-scale--50`, `sf-progress-scale--60`, `sf-progress-scale--70`, `sf-progress-scale--80`, `sf-progress-scale--90`, `sf-progress-scale--error`, `sf-progress-scale--info`, `sf-progress-scale--level`, `sf-progress-scale--line-1`, `sf-progress-scale--line-1/2`, `sf-progress-scale--line-2`, `sf-progress-scale--neutral`, `sf-progress-scale--success`, `sf-progress-scale--warning` |
| Dimensioni | `sf-progress-scale--size-1`, `sf-progress-scale--size-1/2`, `sf-progress-scale--size-1/3`, `sf-progress-scale--size-2`, `sf-progress-scale--size-3` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-progress-scale`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-progress-scale-fill-color` | Colore dei segmenti pieni. Se omesso, segue lo stato oppure, in assenza di stato, il colore principale del tema. | `var(--sf-primary)`; dipende dallo stato |
| `--sf-progress-scale-track-color` | Colore dei segmenti vuoti. | `var(--sf-surface-container)` |
| `--sf-progress-scale-segment-gap` | Distanza tra dieci segmenti. | `var(--sf-a2)` |
| `--sf-progress-scale-radius` | Raggio degli angoli di ogni segmento. | `var(--sf-radius-1/3)` |
| `--sf-progress-scale-color` | Colore della percentuale visualizzata. | `var(--sf-on-surface-variant)` |
| `--sf-progress-scale-gap` | Distanza tra i segmenti e la percentuale. | `var(--sf-space-1/4)`; dipende dalla dimensione |

```css
.sf-progress-scale {
  --sf-progress-scale-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-progress-scale`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-progress-scale--fill-color` | `var(--sf-progress-scale-fill-color, var(--sf-primary))` | `background-color` |
| `--sf-progress-scale--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-progress-scale--size-1/3`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-progress-scale--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-progress-scale--size-1/3`: `var(--sf-progress-scale-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-progress-scale--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-progress-scale--size-1/3`: `var(--sf-text-height-1/4)` | `line-height` |
| `--sf-progress-scale-container--height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-progress-scale--size-1/3 .sf-progress-scale-container`: `var(--sf-a4)` | `height` |

## Vedi anche

- [Barra di avanzamento](/it/components/feedback/progress-bar/) 
- [Componente intelligente scala di avanzamento](/it/smart/feedback/progress-scale/) 
