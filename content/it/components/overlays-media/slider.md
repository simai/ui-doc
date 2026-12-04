---
title: "Galleria di diapositive"
description: "Mostra una diapositiva alla volta con frecce, punti di navigazione e miniature."
profile: reference
---

# Galleria di diapositive

:badge[sf-slider]{variant=outline scheme=on-surface size=1/2} :badge[2.2.0]{variant=outline scheme=on-surface size=1/2}

La galleria mostra una diapositiva alla volta, ad esempio un’immagine o una scheda. Frecce e punti permettono di scorrere i contenuti, che hanno tutti la stessa importanza. Usala quando non è necessario vederli contemporaneamente. Per confrontarli o consultarli insieme, mantieni un elenco o una griglia.

Per markup statico e template lato server usa lo slider basato su classi. Lo [slider smart](/it/smart/content/slider/) `<sf-slider>` genera lo stesso markup e aggiunge una galleria con miniature. Il carosello `sf-carousel` è il [nome precedente](/it/components/overlays-media/carousel/) di questo slider. Usa direttamente il [motore di scorrimento](/it/components/tools/swiper/) per una sequenza personalizzata che richiede controlli diversi dalle frecce e dai punti dello slider.

## Esempio

:::example {id="components/slider/overview" label="Slider con frecce"}
:::

## Markup

L’esempio mostra la struttura minima. Gli elementi sono annidati nell’ordine `sf-slider` → `sf-slider-main swiper` → `swiper-wrapper` → `swiper-slide` → `sf-slider-slide`. Accanto alla sequenza trovi `sf-slider-controls` con le frecce `sf-slider-arrows` e i punti `sf-slider-dots`.

- Lo script individua gli slider tramite `.sf-slider` e li inizializza con il [motore di scorrimento](/it/components/tools/swiper/) del componente `swiper`. Le classi `swiper`, `swiper-wrapper` e `swiper-slide` sono richieste dal motore.
- Le frecce sono pulsanti con icona (`sf-icon-button`) con le classi `sf-slider-button-prev` e `sf-slider-button-next`. Assegna a ciascuno il proprio `aria-label`.
- Per i punti, inserisci un `sf-slider-dots ... sf-slider-pagination` vuoto. Lo script aggiunge un pulsante `sf-slider-dots-dot` per diapositiva.
- Trascina con il mouse, il dito o la penna. Se superi il 15% della larghezza della diapositiva o fai un gesto rapido, compare la diapositiva adiacente. Altrimenti la sequenza torna al punto di partenza. Un gesto verticale fa scorrere la pagina. Il trascinamento non attiva il collegamento sottostante e i campi della diapositiva mantengono i propri comandi da tastiera. `data-swiper-allow-touch-move="false"` disattiva tutti i trascinamenti, `data-swiper-simulate-touch="false"` soltanto quelli con il mouse.
- Lo script rende inaccessibili le diapositive nascoste (`inert`) per impedire che i collegamenti e i pulsanti al loro interno ricevano il focus.
- Le miniature `sf-slider-thumbnail` nella sequenza `sf-slider-thumbnails` sono pulsanti. Ognuna usa il testo `alt` dell’immagine come nome. Quella visibile è contrassegnata con `aria-current`. Tab porta alla sequenza una sola volta. Usa le frecce, Home e Fine per spostarti. Lo [slider smart](/it/smart/content/slider/) genera una galleria con miniature pronta all’uso.
- `data-ratio` (`16/9`, `4/3`, `3/2`, `1/1`, `21/9`) mantiene le proporzioni indicate per la sequenza di immagini.
- `data-autoplay` abilita l’avanzamento automatico soltanto se è visibile il pulsante di pausa `sf-slider-rotation`. L’avanzamento si ferma quando il focus entra nello slider e rimane disattivato se l’utente preferisce ridurre il movimento. Imposta le etichette del pulsante con `data-pause-label` e `data-play-label`.

## Varianti

### Posizione dei controlli di navigazione

`sf-slider--content` • [riferimento](#classi)

Per immagini e contenuti multimediali, lascia frecce e punti sopra le diapositive senza aggiungere modificatori. Per schede con testo e azioni, `sf-slider--content` allinea i controlli in una riga sotto le diapositive, che mantengono l’altezza naturale. Il bordo della scheda successiva rimane visibile: per impostazione predefinita vengono mostrate 1,15 schede e, a partire dalla larghezza `sm`, 2,2. Puoi cambiare il numero con `data-slides-per-view`.

:::example {id="components/slider/content" label="Posizione dei controlli di navigazione"}
:::

### Frecce

`sf-slider-arrows`, `sf-slider-arrows--plate`, `sf-slider-arrows--light`, `sf-slider-arrows--dark` • [riferimento](#classi)

`sf-slider-arrows` senza modificatori mostra frecce discrete prive di sfondo, adatte alle schede sulla pagina. Con `sf-slider-arrows--plate` ogni freccia riceve uno sfondo in rilievo con ombra che la rende visibile sulle immagini. `sf-slider-arrows--light` usa cerchi chiari con frecce scure in entrambi i temi. Gli stati al passaggio del puntatore e alla pressione si sovrappongono alla superficie chiara. `sf-slider-arrows--dark` usa cerchi scuri.

:::example {id="components/slider/arrows" label="Frecce"}
:::

### Punti di navigazione e contatore

`sf-slider-dots--plate`, `sf-slider-dots--bare` • [riferimento](#classi)

I punti misurano sempre 8 px. Il punto corrente diventa una barra di 24 × 8 px nel colore principale. `sf-slider-dots--plate` mostra i punti su uno sfondo sopra l’immagine. `sf-slider-dots--bare` li allinea all’inizio della riga sotto le schede. Tab raggiunge i punti una sola volta. Le frecce, Home e Fine permettono di cambiare diapositiva. Da otto diapositive in su il contatore, ad esempio «2 / 12» (`sf-slider-dots--count`), sostituisce i punti.

:::example {id="components/slider/dots" label="Punti su sfondo e punti sotto le schede"}
:::

### Posizione sull’immagine

`data-indicator="inside"` • [Slider di contenuti](/it/smart/content/slider/)

Negli slider di immagini e nelle sezioni di apertura, l’attributo `data-indicator="inside"` sul blocco posiziona i punti (`sf-slider-dots--bare`) e il pulsante di pausa nella parte inferiore dell’immagine. La distanza dal bordo è `--sf-slider-dots-offset-block`, con valore predefinito `--sf-space-2`. I controlli stanno su una riga senza sfondo o oscuramento. Il contatore «2 / 12» compare nell’angolo finale. In assenza dell’attributo, la posizione è sotto l’immagine. Negli slider di schede (`sf-slider--content`) e in quelli con miniature i controlli rimangono sempre sotto l’immagine.

A ogni cambio di diapositiva, caricamento dell’immagine o ridimensionamento, lo slider analizza la zona sotto i punti e sceglie il colore più leggibile tra `--sf-on-surface-media` (chiaro) e `--sf-surface-media-active` (scuro). Se la zona presenta troppi colori o non può essere analizzata, ad esempio per un’immagine esterna senza CORS, un video o un’immagine di sfondo, i punti rimangono chiari con un contorno scuro di 1 px. `data-indicator-ink="light"`, `"dark"` e `"outline"` impostano il colore senza analizzare l’immagine. La variabile `--sf-slider-indicator-ink` ha la precedenza su tutte queste opzioni.

Nello [slider di contenuti](/it/smart/content/slider/) puoi ottenere lo stesso risultato con gli attributi `indicator="inside"` e `indicator-ink`, come nell’esempio.

:::example {id="components/slider/inside" label="Punti sopra l’immagine"}
:::

### Ripetizione

Per impostazione predefinita lo slider si ferma alla prima e all’ultima diapositiva. Usa `data-loop="true"` per ripartire dalla prima soltanto quando l’inizio e la fine della sequenza non hanno un significato particolare.

:::example {id="components/slider/loop" label="Slider con estremità e slider circolare"}
:::

### Avanzamento automatico, proporzioni e contatore

Uno slider con `data-autoplay` avanza automaticamente solo in presenza del pulsante di pausa `sf-slider-rotation` in `sf-slider-rotation-place`. Il pulsante ha uno sfondo e si trova sopra l’immagine, nell’angolo superiore finale. `data-ratio="16/9"` fissa le proporzioni della sequenza. Ogni diapositiva riempie il riquadro. Da otto diapositive in su compare un contatore come «2 / 12» al posto dei punti.

:::example {id="components/slider/autoplay" label="Otto diapositive con pausa e proporzioni 16/9"}
:::

## Stati

Lo script aggiorna lo stato delle frecce e dei punti in base alla posizione della sequenza. Il componente gestisce lo stato al passaggio del puntatore.

### All’inizio e alla fine

La freccia indietro sulla prima diapositiva e quella avanti sull’ultima ricevono la classe `swiper-button-disabled` e appaiono attenuate. Con `data-loop="true"` la sequenza è circolare. Il punto della diapositiva corrente riceve la classe `active`.

:::example {id="components/slider/state-boundary" label="Slider sulla prima diapositiva"}
:::

### Focus

Quando raggiungi una freccia o un punto con Tab, `:focus-visible` mostra l’indicatore di focus. L’esempio lo rende visibile con la classe `focus-visible`.

:::example {id="components/slider/state-focus" label="Focus su una freccia e su un punto"}
:::

## Accessibilità

- Assegna alle frecce `aria-label` espliciti, come «Diapositiva precedente» e «Diapositiva successiva». I punti ricevono nomi come «Vai alla diapositiva 1» nella lingua della pagina. Il punto attivo riceve `aria-current="true"`.
- Lo slider è un’area (`role="region"`) con la descrizione «carosello». Il suo nome proviene da `aria-label` o `aria-labelledby` nella pagina, quindi da `data-label` oppure, in assenza di questi valori, da «Diapositive».
- Ogni diapositiva è un gruppo con la descrizione «diapositiva» e un nome che indica la posizione, ad esempio «2 di 5». Usa `data-slide-label` (`{n}`, `{count}`) e `data-slide-roledescription` per cambiare le etichette.
- I lettori di schermo seguono l’ordine delle diapositive nel markup. Rendi le informazioni importanti disponibili anche fuori dallo slider.
- Soltanto le diapositive visibili rimangono nell’ordine di tabulazione.
- Con `prefers-reduced-motion` le diapositive cambiano senza animazione e l’avanzamento automatico è disattivato.
- Abbina sempre l’avanzamento automatico (`data-autoplay="true"`) a un pulsante di pausa visibile. Lo script si ferma quando il focus è dentro lo slider o la scheda del browser è nascosta. Il pulsante cambia icona e nome tra «Interrompi lo scorrimento» e «Avvia lo scorrimento».

## JavaScript

Le impostazioni provengono dagli attributi `data-*` su `sf-slider` o `sf-slider-main`.

| Attributo | Cosa imposta |
| :--- | :--- |
| `data-loop` | Ripetizione circolare |
| `data-slides-per-view` | Numero di diapositive visibili insieme. Il valore predefinito è 1 |
| `data-speed` | Durata della transizione in millisecondi. Il valore predefinito è `--sf-slider--duration` |
| `data-autoplay`, `data-autoplay-delay` | Avanzamento automatico e intervallo tra le diapositive (3000 per impostazione predefinita) |
| `data-swiper-keyboard="true"` | Le frecce della tastiera cambiano diapositiva quando il focus è nella sequenza |
| `data-swiper-initial-slide` | Indice iniziale della diapositiva, a partire da zero |
| `data-swiper-options` | Parametri del motore come oggetto JSON, ad esempio `breakpoints` |

Usa `SF.Slider` per controllare lo slider da codice. `root` è l’elemento `sf-slider`.

| Funzione | Effetto |
| :--- | :--- |
| `SF.Slider.bind(root)` | Inizializza lo slider e restituisce l’istanza di Swiper |
| `SF.Slider.refresh(root)` | Ricalcola lo slider dopo una modifica alle diapositive |
| `SF.Slider.unbind(root)` | Disattiva lo slider |

`bind` restituisce `null` finché il motore Swiper non è stato caricato. Lo script inizializza lo slider appena il motore è pronto. L’istanza emette `slideChange`, `transitionEnd`, `autoplayStart` e `autoplayStop` e offre i metodi `slideTo(index)`, `slideNext()` e `slidePrev()`. Nell’esempio la pagina attende l’istanza e aggiorna l’etichetta della diapositiva corrente all’evento `slideChange`.

:::example {id="components/slider/slide-change" label="Numero della diapositiva" preview=sandbox}
:::

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-slider` |
| Parti | `sf-slider-arrows`, `sf-slider-arrows--dark`, `sf-slider-arrows--light`, `sf-slider-arrows--plate`, `sf-slider-button-next`, `sf-slider-button-prev`, `sf-slider-controls`, `sf-slider-dots`, `sf-slider-dots--bare`, `sf-slider-dots--clear`, `sf-slider-dots--count`, `sf-slider-dots--dark`, `sf-slider-dots--framed`, `sf-slider-dots--light`, `sf-slider-dots--plate`, `sf-slider-dots--primary`, `sf-slider-dots--size-1`, `sf-slider-dots--size-2`, `sf-slider-dots--timed`, `sf-slider-dots-current`, `sf-slider-dots-dot`, `sf-slider-dots-total`, `sf-slider-main`, `sf-slider-pagination`, `sf-slider-rotation-place`, `sf-slider-slide`, `sf-slider-thumbnail`, `sf-slider-thumbnails` |
| Modificatori | `sf-slider--content` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-slider`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-slider-gap` | Spazio tra diapositive, pulsanti di controllo e miniature. | `var(--sf-space-1)` |
| `--sf-slider-arrow-offset-inline` | Distanza delle frecce dai bordi dell’immagine (--sf-space-2 a partire da component.slider 2.0.0). | `var(--sf-space-2)` |
| `--sf-slider-dots-offset-block` | Distanza dal bordo inferiore dell’immagine per l’indicatore di posizione e il pulsante di pausa quando sono sovrapposti all’immagine (data-indicator="inside", component.slider 2.2.0). Quando si trovano sotto l’immagine, la distanza corrisponde alla spaziatura del blocco, --sf-slider-gap. | `var(--sf-space-2)` |
| `--sf-slider-thumbnail-size` | Lunghezza del lato della miniatura. | `var(--sf-d2)` |
| `--sf-slider-thumbnail-radius` | Arrotondamento degli angoli della miniatura. | `var(--sf-radius--ui)` |
| `--sf-slider-indicator-ink` | Colore esplicito dell’indicatore di posizione quando si trova sull’immagine (data-indicator="inside"). Se manca, il componente valuta l’immagine e sceglie --sf-on-surface-media o --sf-surface-media-active (component.slider 2.1.0). | `var(--sf-on-surface-media)`; dipende da indicator-ink, the measured picture |

```css
.sf-slider {
  --sf-slider-thumbnail-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-slider`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-slider--duration` | `var(--sf-duration-normal)` | — |
| `--sf-slider--ratio` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider[data-ratio="16/9"]`: `16 / 9` | `aspect-ratio` |
| `--sf-slider--space-between` | `var(--sf-space-1/2)` | — |
| `--sf-slider-arrows--backdrop-filter` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-arrows--light`: `var(--sf-ui-blur-medium)` | `backdrop-filter` |
| `--sf-slider-arrows--box-shadow` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-arrows--light`: `var(--sf-shadow-raised)` | `box-shadow` |
| `--sf-slider-dots--backdrop-filter` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--clear.sf-slider-dots--framed.sf-slider-dots--dark`: `var(--sf-ui-blur-medium)` | `backdrop-filter` |
| `--sf-slider-dots--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-primary)` | `background-color` |
| `--sf-slider-dots--border-end-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-end-end-radius` |
| `--sf-slider-dots--border-end-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-end-start-radius` |
| `--sf-slider-dots--border-start-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-start-end-radius` |
| `--sf-slider-dots--border-start-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-start-start-radius` |
| `--sf-slider-dots--box-shadow` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--clear.sf-slider-dots--framed.sf-slider-dots--dark`: `var(--sf-shadow-raised)` | `box-shadow` |
| `--sf-slider-dots--fill-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails)) .sf-slider-dots--timed.sf-slider-dots--bare`: `var(--sf-slider-indicator-ink, var(--sf-slider-indicator--ink))` | `background-color` |
| `--sf-slider-dots--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots`: `var(--sf-space-1/3)` | `gap`, `width`, `outline` |
| `--sf-slider-dots--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-bottom` |
| `--sf-slider-dots--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-inline-end` |
| `--sf-slider-dots--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-inline-start` |
| `--sf-slider-dots--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-top` |
| `--sf-slider-dots-dot--active-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots:is(.sf-slider-dots--plate, .sf-slider-dots--bare)`: `var(--sf-primary)` | `--sf-slider-dots-dot--background-color`, `--sf-slider-dots--fill-color`, `color` |
| `--sf-slider-dots-dot--active-width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots`: `var(--sf-c2)` | `width` |
| `--sf-slider-dots-dot--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots .sf-slider-dots-dot`: `transparent` | `background-color` |
| `--sf-slider-dots-dot--border-end-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-slider-dots-dot--border-end-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-slider-dots-dot--border-start-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-slider-dots-dot--border-start-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-slider-dots-dot--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots`: `var(--sf-on-surface)` | `--sf-slider-dots-dot--background-color`, `--sf-slider-dots--fill-color`, `--sf-slider-dots-dot--active-color`, `color` |
| `--sf-slider-dots-dot--height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots`: `var(--sf-a8)` | `padding-top`, `padding-bottom`, `height`, `inline-size` |
| `--sf-slider-dots-dot--target-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots`: `var(--sf-ui-1/3--control-height)` | `padding-inline-start`, `padding-top`, `padding-inline-end`, `padding-bottom`, `height`, `margin-bottom`, `margin-block-end`, `min-height`, `min-block-size` |
| `--sf-slider-dots-dot--width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider-dots`: `var(--sf-a8)` | `padding-inline-start`, `padding-inline-end`, `width` |
| `--sf-slider-indicator--dot-opacity` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-opacity-80)` | `opacity` |
| `--sf-slider-indicator--ink` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-slider-indicator--ink-light)` | `--sf-slider-dots-dot--color`, `--sf-slider-dots-dot--active-color`, `--sf-slider-dots--fill-color`, `--sf-slider-indicator--ring`, `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ink-dark` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-surface-media-active)` | `--sf-slider-indicator--ring`, `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ink-light` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-on-surface-media)` | `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ring` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-slider-indicator--ink-dark)` | `box-shadow`, `text-shadow` |
| `--sf-slider-thumbnails--space-between` | `var(--sf-space-1/2)` | — |

## Vedi anche

- [Motore di scorrimento delle diapositive](/it/components/tools/swiper/)
- [Slider smart](/it/smart/content/slider/)
