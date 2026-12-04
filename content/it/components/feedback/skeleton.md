---
title: "Segnaposto di caricamento"
description: "Riserva al contenuto in caricamento lo spazio che occuperà al suo arrivo."
profile: reference
---

# Segnaposto di caricamento

:badge[sf-skeleton]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Durante il caricamento il segnaposto riserva lo spazio del contenuto e ne riproduce la forma: righe di testo, un avatar o un’immagine. Quando arrivano i dati, l’interfaccia mantiene la posizione. Per un’operazione breve di cui non conosci la forma del contenuto, usa un [indicatore di attesa](/it/components/feedback/spinner/). Per l’assenza di dati usa un [segnaposto](/it/components/feedback/placeholder/).

## Esempio

:::example {id="components/skeleton/basic" label="Caricamento del profilo"}
:::

## Markup

Il markup minimo comprende il contenitore `sf-skeleton` con le forme `sf-skeleton-text` al suo interno.

- `sf-skeleton` dispone le forme in colonna senza spazi intermedi. Applica qui la classe di animazione. Senza tale classe le forme rimangono ferme.
- Ogni `sf-skeleton-text` rappresenta una forma. `sf-skeleton-text--size-*` ne determina l’altezza. Usa utilità come `w-full` e `w-1/2` o le dimensioni del Framework per la larghezza.
- Applica alla singola forma la classe `sf-skeleton-circle`, `sf-skeleton-square`, `sf-skeleton-rounded` o `sf-skeleton-icon` per cambiarne la geometria.
- Nascondi il contenitore al lettore di schermo con `aria-hidden="true"`. L’area destinata al contenuto riceve `aria-busy="true"`.

## Varianti

### Forma

Una forma senza modificatori rappresenta una riga di testo con lo stesso raggio degli angoli dei pulsanti e dei campi (`--sf-radius--ui`). `sf-skeleton-circle` disegna un cerchio per un avatar o un’icona, `sf-skeleton-square` un quadrato con angoli arrotondati per un pulsante o una miniatura, `sf-skeleton-rounded` un blocco per una scheda o un’immagine con il raggio delle schede (`--sf-radius--surface`). Senza dimensioni esplicite, la forma è un quadrato del proprio livello. Alla dimensione `1` è alta quanto un pulsante. `sf-skeleton-icon` rende la larghezza uguale all’altezza. Usala con `sf-skeleton-circle` per un avatar circolare.

:::example {id="components/skeleton/overview" label="Forme del segnaposto"}
:::

### Dimensione

`sf-skeleton-text--size-1/7`, `sf-skeleton-text--size-7` • [riferimento](#classi)

Le classi da `sf-skeleton-text--size-1/7` a `sf-skeleton-text--size-7` determinano l’altezza secondo la scala tipografica. Per le righe scegli la dimensione del testo previsto. La barra misura 0,727 volte il corpo del carattere, l’altezza di una maiuscola, arrotondata a un numero pari di pixel. Per testi da 12, 14, 16, 20 e 24 px le barre misurano 8, 10, 12, 14 e 18 px. Ogni barra è centrata nella corrispondente altezza di riga. Il blocco riserva così lo spazio esatto del testo e non sposta la pagina all’arrivo dei dati. Cerchi, quadrati, icone e forme con altezza esplicita occupano la propria altezza. `--sf-skeleton-text--height` imposta il corpo per calcolare barra, icona e forme prive di una dimensione esplicita. `--sf-skeleton-text--line` imposta separatamente l’altezza di riga. I livelli `1/7`, `1/6` e `1/5` sono più sottili di una riga di testo e servono per divisori o sottolineature.

:::example {id="components/skeleton/sizes" label="Dimensioni della forma"}
:::

### Movimento

`sf-skeleton--animation-pulse`, `sf-skeleton--animation-wave`, `sf-skeleton--animation-none` • [riferimento](#classi)

La classe sul contenitore controlla tutte le forme. `sf-skeleton--animation-pulse` varia gradualmente l’opacità, `sf-skeleton--animation-wave` fa scorrere un riflesso e `sf-skeleton--animation-none` mantiene le forme ferme. Con la riduzione del movimento attiva, pulse e wave sono disabilitati.

:::example {id="components/skeleton/motion" label="Animazioni del segnaposto"}
:::

## Accessibilità

- Nascondi le forme al lettore di schermo con `aria-hidden="true"` e mantienile fuori dalla sequenza di focus.
- Durante il caricamento imposta `aria-busy="true"` sull’area destinata ai dati. Dopo aver sostituito il segnaposto imposta `aria-busy="false"`. Se l’attesa è lunga, annunciala con un testo in `sr-only` o con un’area con `role="status"`.
- Se il caricamento fallisce, sostituisci lo scheletro con una spiegazione e un’azione per riprovare.
- In modalità colori forzati le forme usano il colore di sistema del testo e il riflesso è disabilitato.

## JavaScript

Il componente registra la classe `Skeleton` per creare il contenitore e le forme dai parametri. `SF.Loader` è disponibile quando `window` riceve l’evento `sf-loader-init`. Dopo la registrazione, `SF.Loader.ready('Skeleton', callback)` passa la classe al callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Skeleton', (Skeleton) => {
  const skeleton = new Skeleton({param: {count: 3, size: '1', width: '100%, 80%, 60%', animation: 'wave'}});
  document.querySelector('#comments').append(skeleton.render());
}));
```

Usa `count` per il numero di forme (da 1 a 20), `size` per il livello di altezza e `width` e `height` per un elenco separato da virgole con un valore per forma, in percentuale o in dimensioni del Framework, ad esempio `d2`. `animation` accetta `pulse` (predefinito), `wave` o `none`. `variant` accetta `text`, `circle`, `square` o `rounded`. Usa `type: 'icon'` per una forma quadrata. Il contenitore riceve `aria-hidden="true"` automaticamente. Il componente non emette eventi.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-skeleton` |
| Parti | `sf-skeleton-circle`, `sf-skeleton-icon`, `sf-skeleton-rounded`, `sf-skeleton-square`, `sf-skeleton-text`, `sf-skeleton-text--size-1`, `sf-skeleton-text--size-1/2`, `sf-skeleton-text--size-1/3`, `sf-skeleton-text--size-1/4`, `sf-skeleton-text--size-1/5`, `sf-skeleton-text--size-1/6`, `sf-skeleton-text--size-1/7`, `sf-skeleton-text--size-2`, `sf-skeleton-text--size-3`, `sf-skeleton-text--size-4`, `sf-skeleton-text--size-5`, `sf-skeleton-text--size-6`, `sf-skeleton-text--size-7` |
| Modificatori | `sf-skeleton--animation-none`, `sf-skeleton--animation-pulse`, `sf-skeleton--animation-wave` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-skeleton`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-skeleton-background-color` | Sfondo delle barre e delle altre forme del segnaposto. | `var(--sf-skeleton-base)` |
| `--sf-skeleton-highlight-color` | Colore del riflesso che attraversa la barra nell’animazione a onda. | `var(--sf-surface-container-active)`; dipende dall’animazione |
| `--sf-skeleton-radius` | Raggio degli angoli delle barre. Le forme circolari rimangono rotonde. | `var(--sf-radius--ui)` |
| `--sf-skeleton-gap` | Distanza tra le barre ripetute. Le righe di testo si susseguono senza questo spazio. | `0` |
| `--sf-skeleton-animation-duration` | Durata di un ciclo di pulsazione o di un’onda. | `calc(var(--sf-duration-slow) * 3)`; dipende dall’animazione |

```css
.sf-skeleton {
  --sf-skeleton-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-skeleton`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-skeleton-duration` | `calc(var(--sf-duration-slow) * 3)` | `animation` |
| `--sf-skeleton-highlight` | `var(--sf-surface-container-active)` | `background-image` |
| `--sf-skeleton-text--bar` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-skeleton-text`: `calc(var(--sf-skeleton-text--height) * 0.727)` | `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-skeleton-text--box` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-skeleton-text--size-1`: `var(--sf-ui-1--control-height)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-skeleton-text--height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-skeleton-text--size-1`: `var(--sf-text-size-1)` | `--sf-skeleton-text--bar`, `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block`, `width`, `inline-size` |
| `--sf-skeleton-text--icon` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-skeleton-text--size-1`: `var(--sf-text-height-1)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-skeleton-text--line` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-skeleton-text--size-1`: `var(--sf-text-height-1)` | `margin-top`, `margin-bottom`, `margin-block` |

## Vedi anche

- [Spinner](/it/components/feedback/spinner/) 
- [Portaposto](/it/components/feedback/placeholder/) 
- [Componente intelligente di scheletro](/it/smart/feedback/skeleton/) 
