---
title: "Indicatore di attesa"
description: "Segnala un’operazione in corso quando la durata e la percentuale completata sono sconosciute."
profile: reference
---

# Indicatore di attesa

:badge[sf-loader]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

L’indicatore di attesa segnala che è in corso un’operazione di durata sconosciuta. Se conosci la percentuale di completamento, usa una [barra di avanzamento](/it/components/feedback/progress-bar/). Per un modulo o una scheda di cui conosci già la forma, usa un [segnaposto di caricamento](/it/components/feedback/skeleton/).

SIMAI Framework usa un solo indicatore di attesa. Per ogni livello di dimensione ha la stessa altezza dell’icona di un pulsante, che può quindi sostituire senza ulteriori regolazioni. Vedi il [pulsante in caricamento](/it/components/actions/buttons/#caricamento).

## Esempio

:::example {id="components/spinner/basic" label="Spinner con etichetta"}
:::

## Markup

Basta un blocco `sf-loader-container` vuoto con gli attributi. Lo script aggiunge `sf-loader--loading-indicator` con l’arco SVG e l’etichetta `sf-loader--text`.

- `data-infinite="true"` ripete l’animazione finché lo spinner è presente. Senza l’attributo viene eseguito un solo ciclo. Impostalo quando la durata dell’attesa è sconosciuta.
- `data-label` mostra un’etichetta sotto il simbolo. Se `data-label` è vuoto o assente, lo spinner viene nascosto al lettore di schermo.
- `data-label-hidden="true"` nasconde visivamente l’etichetta mantenendola disponibile al lettore di schermo. Vedi [Etichetta per i lettori di schermo](#etichetta-per-i-lettori-di-schermo).
- `data-delay` imposta il ritardo in millisecondi prima che compaia lo spinner. Vedi [Ritardo di visualizzazione](#ritardo-di-visualizzazione).
- Il blocco centra il contenuto orizzontalmente nello spazio disponibile.
- Usa la classe `sf-loader--size-…` per la dimensione. In sua assenza lo spinner usa il livello `1`.

Lo spinner ha un’unica forma. Un arco lungo circa un terzo della circonferenza ruota a velocità costante, un giro al secondo. Le vecchie varianti `breathing`, `comet` e `dots` in `data-variant`, l’elemento `sf-loader--circles` e l’attributo `data-sf-spinner` restano supportati fino al 1° gennaio 2027, ma producono lo stesso arco. Omettili nel nuovo markup. La schermata con il logo SIMAI mostrata durante il caricamento iniziale è un elemento distinto.

## Varianti

### Dimensione

`sf-loader--size-1/3`, `sf-loader--size-1/2`, `sf-loader--size-1` • [riferimento](#classi)

I cinque livelli `sf-loader--size-1/3`, `sf-loader--size-1/2`, `sf-loader--size-1`, `sf-loader--size-2` e `sf-loader--size-3` seguono la scala comune. Il diametro e lo spessore del tratto corrispondono all’icona `sf-button` di pari livello. La classe regola anche la dimensione del testo dell’etichetta.

| Livello | Diametro sull' schermo ridotto | Il diametro sull' schermo è maggiore di 60rem |
| :--- | :--- | :--- |
| `1/3` | 16 | 16 |
| `1/2` | 16 | 20 |
| `1` | 20 | 24 |
| `2` | 24 | 28 |
| `3` | 24 | 36 |

Usa lo stesso livello dell’elemento adiacente, come un pulsante, un campo o una riga di elenco. Per un’intera area sono adatti `2` e `3`.

:::example {id="components/spinner/sizes" label="Dimensioni dell’indicatore di attesa"}
:::

### Colore

Uno spinner autonomo e la sua etichetta usano `on-surface-variant`, più tenue del testo circostante. Il colore del testo di un antenato non li modifica. Dentro un pulsante, un pulsante icona, un badge o una finestra modale, lo spinner usa il colore del controllo. Per cambiarlo, applica un’utilità di colore sullo spinner (`color-primary`) o imposta `--sf-spinner-color`. Su uno sfondo colorato usa il colore del testo corrispondente, per esempio `color-on-primary`, per mantenere l’arco visibile.

:::example {id="components/spinner/color" label="Colore dell’indicatore di attesa"}
:::

## Stati

### Ritardo di visualizzazione

`data-delay` accetta un ritardo da 0 a 60000 millisecondi. Durante l’attesa lo spazio resta riservato. Se l’operazione termina rapidamente, lo spinner non lampeggia sullo schermo. `data-delay` senza numero attende un secondo. `data-delay="0"` o l’assenza dell’attributo lo mostrano subito. Nell’esempio il pulsante inserisce entrambi gli spinner nello stesso momento.

:::example {id="components/spinner/delay" label="Ritardo di visualizzazione"}
:::

### Etichetta per i lettori di schermo

Usa `data-label-hidden="true"` insieme a `data-label` per nascondere visivamente l’etichetta mantenendo un nome leggibile dalle tecnologie assistive.

:::example {id="components/spinner/label-hidden" label="Etichetta visibile o riservata al lettore di schermo"}
:::

## Accessibilità

- Applica `aria-busy="true"` all’area in attesa dei dati fino al termine del caricamento.
- L’etichetta dello spinner viene letta come testo normale. Per annunciarla quando compare, imposta `data-announce="true"`. Lo script aggiunge `role="status"` e `aria-live="polite"`.
- Uno spinner senza etichetta è nascosto al lettore di schermo. Comunica il caricamento con un testo adiacente o con `aria-busy`.
- Con la riduzione del movimento attiva, l’arco non ruota e viene sostituito da un anello uniforme al 32% del colore dello spinner. In questo modo la forma ferma non suggerisce una percentuale di completamento.

## JavaScript

Lo script individua `.sf-loader-container` sia al caricamento della pagina sia nel markup inserito successivamente. Dopo una modifica agli attributi aggiorna lo spinner tramite `SF.Spinner.render(element)`.

Il componente registra la classe `Spinner`. `SF.Loader` è disponibile quando `window` riceve l’evento `sf-loader-init`. Dopo la registrazione, `SF.Loader.ready('Spinner', callback)` passa la classe al callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Spinner', (Spinner) => {
  const spinner = new Spinner({param: {label: 'Caricamento', infinite: true}});
  document.querySelector('#results').append(spinner.render());
}));
```

I parametri `label`, `infinite`, `announce`, `labelHidden` e `delay` corrispondono agli attributi. Con questa classe lo spinner appare dopo un secondo per impostazione predefinita (`delay: 1000`). Usa `delay: 0` per mostrarlo subito. L’etichetta predefinita segue la lingua della pagina e può essere personalizzata. La classe di dimensione `sf-loader--size-…` imposta diametro e spessore dell’anello. In sua assenza vale `1`. Il componente non emette eventi.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Parti | `sf-loader-comet`, `sf-loader-comet-segment`, `sf-loader-container`, `sf-loader-dot`, `sf-loader-dot--active`, `sf-loader-dots`, `sf-loader-ring-accent`, `sf-loader-ring-filled`, `sf-loader-svg` |
| Modificatori | `sf-loader--circles`, `sf-loader--infinite`, `sf-loader--label-hidden`, `sf-loader--loading-indicator`, `sf-loader--pixel-geometry`, `sf-loader--text` |
| Dimensioni | `sf-loader--size-1`, `sf-loader--size-1/2`, `sf-loader--size-1/3`, `sf-loader--size-2`, `sf-loader--size-3` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-loader-container`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-spinner-color` | Colore dell’arco. In assenza di un valore esplicito, usa un colore tenue nello spinner autonomo e quello del controllo quando è annidato. | `var(--sf-on-surface-variant)` |
| `--sf-spinner-track-color` | Colore e opacità dell’anello sotto l’arco. Non è prevista un’opacità separata. | `color-mix(in srgb, currentColor 16%, transparent)` |
| `--sf-spinner-size` | Dimensione del simbolo, per impostazione predefinita pari all’icona di un pulsante dello stesso livello. | `var(--sf-text-height-1)`; dipende dalla dimensione |
| `--sf-spinner-stroke-width` | Spessore dell’anello in unità della griglia dell’icona, composta da 24 unità. | `2` |
| `--sf-spinner-gap` | Distanza tra l'immagine e il suo testo. | `var(--sf-space-1/2)`; dipende dalla dimensione |
| `--sf-spinner-text-color` | Colore dell’etichetta sotto lo spinner. Segue currentColor, cioè on-surface-variant quando è autonomo o il colore del controllo quando si trova al suo interno. | `currentColor` |

```css
.sf-loader-container {
  --sf-spinner-color: var(--sf-on-surface-variant);
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-loader`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-loader--look-accent` | nessun valore di base; viene impostata dai modificatori, ad esempio `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `inline` | `display` |
| `--sf-loader--look-comet` | nessun valore di base; viene impostata dai modificatori, ad esempio `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `none` | `display` |
| `--sf-loader--look-dash` | nessun valore di base; viene impostata dai modificatori, ad esempio `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `30 70` | `stroke-dasharray` |
| `--sf-loader--look-dots` | nessun valore di base; viene impostata dai modificatori, ad esempio `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `none` | `display` |
| `--sf-loader--look-motion` | nessun valore di base; viene impostata dai modificatori, ad esempio `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `none` | `animation-name`, `animation-duration`, `animation-timing-function` |
| `--sf-loader--look-motion-duration` | nessun valore di base; viene impostata dai modificatori, ad esempio `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `var(--sf-loader-cycle-duration)` | `animation-duration` |
| `--sf-loader--look-motion-easing` | nessun valore di base; viene impostata dai modificatori, ad esempio `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `linear` | `animation-timing-function` |
| `--sf-loader--look-spin` | nessun valore di base; viene impostata dai modificatori, ad esempio `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `sf-loader-svg-rotate` | `animation-name`, `animation-duration` |
| `--sf-loader--look-spin-duration` | nessun valore di base; viene impostata dai modificatori, ad esempio `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `var(--sf-loader-arc-duration)` | `animation-duration` |
| `--sf-loader--look-track` | nessun valore di base; viene impostata dai modificatori, ad esempio `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `inline` | `display` |
| `--sf-loader-arc-duration` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-loader-container`: `calc(var(--sf-duration-slow) * 2)` | `--sf-loader--look-spin-duration`, `animation-duration` |
| `--sf-loader-breath-duration` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-loader-container`: `calc(var(--sf-duration-slow) * 3)` | — |
| `--sf-loader-comet-duration` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-loader-container`: `calc(var(--sf-duration-slow) * 2)` | — |
| `--sf-loader-cycle-duration` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-loader-container`: `calc(var(--sf-duration-slow) * 6)` | `--sf-loader--look-motion-duration`, `animation-duration` |
| `--sf-loader-dot-duration` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-loader-container`: `calc(var(--sf-duration-slow) * 3)` | `animation`, `animation-delay` |
| `--sf-loader-spin-duration` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-loader-container`: `calc(var(--sf-duration-slow) * 4)` | — |
| `--sf-loader-stroke-width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-loader-container`: `var(--sf-spinner-stroke-width, 2)` | `stroke-width` |
| `--sf-loader-svg-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-loader-container`: `var(--sf-spinner-size, var(--sf-text-height-1))` | `height` |
| `--sf-loader-svg-width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-loader-container`: `var(--sf-spinner-size, var(--sf-text-height-1))` | `width` |
| `--sf-loader-text-gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-loader-container`: `var(--sf-spinner-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-loader-text-line` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-loader-container`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-loader-text-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-loader-container`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-loader-track-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-loader-container`: `var(--sf-spinner-track-color, color-mix(in srgb, currentColor 16%, transparent))` | `stroke` |

## Vedi anche

- [Barra di avanzamento](/it/components/feedback/progress-bar/) 
- [Skeleton](/it/components/feedback/skeleton/) 
- [Componente intelligente dello spinner](/it/smart/feedback/spinner/) 
