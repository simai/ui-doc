---
title: "Carosello di contenuti"
description: "Presenta una sequenza di slide con frecce, indicatori di posizione e miniature."
---

# Carosello di contenuti

:badge[sf-slider]{variant=outline scheme=on-surface size=1/2} :badge[1.5.0]{variant=outline scheme=on-surface size=1/2}

Il carosello presenta una slide alla volta. Per scorrere la sequenza puoi usare le frecce, gli indicatori, le miniature o un gesto. È adatto ai contenuti da consultare in successione. Per confrontare più elementi, disponili uno accanto all’altro sulla pagina.

Il [carosello realizzato con le classi](/it/components/overlays-media/slider/) offre la stessa presentazione. Con `<sf-slider>` il componente genera il markup intorno alle slide fornite e gestisce le interazioni.

## Esempio

:::example {id="smart-components/slider/overview" label="Risultato" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

Ogni elemento figlio diretto con `slot="slide"` diventa una slide:

```html
<sf-slider>
  <article slot="slide">Prima slide</article>
  <article slot="slide">Seconda slide</article>
</sf-slider>
```

Raggruppa titolo, testo e azione di una scheda nello stesso elemento. Spazi e commenti tra gli elementi non generano slide. Con `slide-class` puoi aggiungere classi di utilità al contenitore di ogni slide.

## Varianti

### Immagini e schede

`root-class` • [attributi](#attributi)

La posizione dei controlli dipende dal contenuto del carosello.

- **Immagini** — senza classi aggiuntive. I pulsanti con le frecce hanno uno sfondo con ombra che li distingue dalla foto. Puoi collocare gli indicatori sotto l’immagine oppure sovrapporli con `indicator="inside"`. Il carosello riserva lo spazio definito da `ratio` fin dal primo fotogramma.
- **Schede** — usa `root-class="sf-slider--content"` per notizie, recensioni o prodotti. Nella riga sotto le schede la posizione compare all’inizio e le frecce grigie alla fine. Il bordo visibile della scheda successiva suggerisce che si può scorrere.

:::example {id="smart-components/slider/navigation-position" label="Immagini e schede"}
:::

### Frecce

`arrows`, `button-type`, `button-size` • [attributi](#attributi)

Le frecce sono attive per impostazione predefinita. Con `arrows` controlli la loro presenza. Di norma sono pulsanti grigi con icona, poco appariscenti. Puoi cambiare lo stile con `button-type` (`primary`, `dark` o `light`) e le dimensioni con `button-size`.

:::example {id="smart-components/slider/arrows" label="Stili delle frecce"}
:::

### Indicatori e contatore

`dots`, `dots-type` • [attributi](#attributi)

Gli indicatori sono attivi per impostazione predefinita tramite `dots`. Ogni punto misura 8 px, quello attivo si allunga a 24 × 8 px. Fino a sette slide compaiono i punti; da otto compare un contatore, per esempio «2 / 12». Per impostare il colore dello sfondo degli indicatori usa `dots-type`.

:::example {id="smart-components/slider/dots-type" label="Indicatori e contatore"}
:::

### Miniature

`thumbs`, `thumbs-class`, `thumb-class` • [attributi](#attributi)

Con `thumbs` compare una striscia di miniature sotto le slide. Una miniatura mostra l’immagine o il video della slide, se presente, altrimenti una copia della slide. Con `thumbs-class` aggiungi classi di utilità alla striscia, con `thumb-class` a ogni miniatura.

:::example {id="components/slider/smart-thumbnails" label="Carosello con miniature"}
:::

### Scorrimento circolare

`loop` • [attributi](#attributi)

Attiva `loop` per tornare alla prima slide dopo l’ultima.

:::example {id="smart-components/slider/loop" label="Scorrimento con limiti o circolare"}
:::

### Aspetto

`slide-class`, `thumbs-class`, `thumb-class` • [attributi](#attributi)

Gli attributi `root-class`, `slide-class`, `thumbs-class` e `thumb-class` accettano classi di utilità SIMAI Framework. Usale per colori, spaziatura e raggi degli angoli. Per arrotondare una scheda dentro una cornice, sottrai la spaziatura interna al raggio della cornice rispettando un minimo di 4 px. Se modifichi solo l’aspetto, il carosello mantiene la slide attiva e il focus.

:::example {id="components/slider/smart-customization" label="Aspetto"}
:::

## Stati

### Inizio e fine

`loop` • [attributi](#attributi)

Senza `loop` la sequenza ha due estremi: sulla prima slide la freccia indietro è disattivata, sull’ultima è disattivata quella avanti.

:::example {id="smart-components/slider/state-edge" label="Carosello sulla prima slide"}
:::

## Comportamento

### Riproduzione automatica e pausa

`data-autoplay`, `data-autoplay-delay`

Con `data-autoplay="true"` attivi lo scorrimento automatico. Imposta l’intervallo in millisecondi con `data-autoplay-delay`. Il carosello mostra il pulsante «Ferma le slide» e avvia la riproduzione solo quando il pulsante è visibile. Dopo la pausa il pulsante diventa «Avvia le slide». Quando un elemento del carosello riceve il focus, lo scorrimento si ferma fino alla successiva attivazione del pulsante. Il passaggio del puntatore e una scheda del browser nascosta sospendono temporaneamente lo scorrimento. Se l’utente preferisce il movimento ridotto, il passaggio è immediato e la riproduzione automatica resta ferma.

:::example {id="smart-components/slider/autoplay" label="Riproduzione automatica con pausa"}
:::

### Transizione

`space-between`, `speed` • [attributi](#attributi)

La distanza tra le slide e la durata della transizione derivano dai token SIMAI Framework. Puoi assegnare valori numerici a `space-between` e `speed` per sostituirli.

### Controllo da codice

Chiama `slideNext()` per avanzare o `slidePrev()` per tornare indietro. A ogni cambio viene emesso l’evento `change`, che risale nel DOM. In `event.detail`, `activeIndex` indica la slide attuale, `previousIndex` la precedente e `realIndex` la posizione senza le copie di `loop`. Dopo una modifica alle dimensioni del contenitore chiama `refresh()` per ricalcolare la disposizione.

:::example {id="smart-components/slider/from-code" label="Scorrimento da codice" preview=sandbox log="change" log_open=false}
:::

## Accessibilità

- Il carosello è una regione con la descrizione «carosello». Un lettore di schermo annuncia ogni slide con la sua posizione, per esempio «slide, 2 di 5». Assegna un nome alla regione con `aria-label`, per esempio «Notizie aziendali». Il nome predefinito è «Slide».
- Durante la riproduzione automatica il pulsante di pausa resta visibile e i cambi di slide non vengono annunciati.
- Con Tab raggiungi il gruppo dei punti una volta; usa ← e → per cambiare slide.
- Le frecce sono pulsanti raggiungibili con Tab, con i nomi «Slide precedente» e «Slide successiva». I selettori di posizione si chiamano «Vai alla slide N».
- Le slide fuori vista sono escluse dalle tecnologie assistive e i loro link e pulsanti dalla sequenza di Tab.
- Rendi disponibili le informazioni importanti anche fuori dalla riproduzione automatica.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `button-type` | stringa | `secondary` | — | Stile delle frecce: `secondary` usa pulsanti grigi con icona, su uno sfondo con ombra sull’immagine o in stile tonal on-surface sotto le schede. `primary` e `dark` usano uno sfondo pieno primary e on-surface rispettivamente; `light` usa ghost on-surface. |
| `button-size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Dimensione dei pulsanti con freccia secondo la scala di `sf-icon-button`. |
| `dots` | booleano | vero | — | Visualizza gli indicatori di posizione. |
| `dots-type` | stringa | `primary-container` | `primary-container`, `primary`, `surface-container`, `surface-inverse`, `primary-dark`, `primary-light`, `light`, `dark`, `clear` | Ruolo cromatico dello sfondo dei punti. Senza valore esplicito il carosello di schede usa indicatori senza sfondo. I punti misurano 8 px e quello attivo 24 × 8 px. Da otto slide compare un contatore. Le coppie sfondo/punti sono primary-container/on-primary-container, primary/on-primary, surface-container/on-surface e surface-inverse/on-surface-inverse. Fino al 1º gennaio 2027 sono previsti gli alias primary-dark per primary-container, primary-light per primary, light e clear per surface-container, dark per surface-inverse. |
| `dots-size` | stringa | `2` | `1`, `2` | Livello dimensionale dei punti. |
| `thumbs` | booleano | falso | — | Mostra la striscia di miniature. |
| `thumbs-class` | stringa | vuoto | — | Classi da aggiungere alla striscia di miniature. |
| `thumb-class` | stringa | vuoto | — | Classi da aggiungere a ogni miniatura. |
| `arrows` | booleano | vero | — | Mostra le frecce. |
| `loop` | booleano | falso | — | Consente lo scorrimento circolare. |
| `space-between` | numero | `12` | — | Spazio tra le slide in pixel. |
| `speed` | numero | `450` | — | Durata della transizione in millisecondi. |
| `slide-class` | stringa | vuoto | — | Classi da aggiungere al contenitore di ogni slide. |
| `ratio` | stringa | `16/9` | `16/9`, `4/3`, `3/2`, `1/1`, `21/9`, `auto` | Rapporto d’aspetto del carosello di immagini fin dal primo fotogramma. Con `auto` vale l’altezza propria delle slide. Con `root-class="sf-slider--content"` vale l’altezza delle schede. |
| `indicator` | stringa | `under` | `under`, `inside` | Posizione degli indicatori e del pulsante di pausa nel carosello di immagini: `under` li colloca sotto l’immagine, separati da uno spazio; `inside` li sovrappone a `--sf-space-2` dal bordo inferiore, senza sfondo né oscuramento, con il contatore nell’angolo finale. Con miniature o schede restano sotto il contenuto. |
| `indicator-ink` | stringa | `auto` | `auto`, `light`, `dark`, `outline` | Colore degli indicatori con `indicator="inside"`. Con `auto` il componente misura l’area dietro i punti al cambio della slide, al caricamento dell’immagine e al ridimensionamento. Sceglie il colore più leggibile fra `--sf-on-surface-media` e `--sf-surface-media-active`, con transizione `--sf-duration-normal`. Usa `outline` quando la misura è impossibile (immagini esterne senza CORS, video, sfondi o immagini ancora da caricare), quando rileva aree chiare e scure con contrasto di almeno 3:1 o quando nessuno dei colori raggiunge 3:1. Con `light` o `dark` il colore è fisso. Con `outline` i punti chiari hanno un contorno scuro di 1 px, per assicurare un contrasto di almeno 3:1. La variabile `--sf-slider-indicator-ink` ha la precedenza. |
| `aria-label` | stringa | vuoto | — | Nome accessibile del carosello. |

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
| `refresh()` | oggetto | Ricrea Swiper dopo una modifica alle slide, inoltra gli attributi data e conserva i gestori di eventi. Restituisce l’elemento. |
| `slideNext()` | oggetto | Avanza di una slide. Restituisce l’elemento. |
| `slidePrev()` | oggetto | Torna indietro di una slide. Restituisce l’elemento. |
| `getSlider()` | oggetto o null | Restituisce l’istanza di Swiper oppure `null` prima dell’inizializzazione. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `change` | `{ activeIndex: number, realIndex: number, previousIndex: number }` | Quando cambia la slide attiva. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-slider>`, contratto `smart.slider`, versione `1.5.0` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Il server riserva un blocco con `data-sf-skeleton="block"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Regione identificabile con un’etichetta o con `aria-label`. I controlli si raggiungono con Tab. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/slider` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-slider` |

## Vedi anche

- [Carosello realizzato con le classi](/it/components/overlays-media/slider/) — lo stesso carosello con markup statico.
