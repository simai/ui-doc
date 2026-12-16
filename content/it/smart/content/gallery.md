---
title: "Galleria"
description: "Presenta immagini in una griglia o con miniature e apre un visualizzatore a schermo intero sulla stessa immagine."
---

# Galleria

:badge[sf-gallery]{value=1.6.0 variant=outline scheme=on-surface size=1/2}

Una galleria raccoglie immagini, schede o tavole in ordine. Sulla pagina puoi mostrarle in una griglia, disporle su colonne ad altezza variabile o presentare un’immagine principale con miniature. Se apri un elemento a schermo intero, il visualizzatore e la pagina condividono la posizione corrente. Per una sequenza scorrevole usa il [carosello](/it/smart/content/slider/). Per un dialogo con contenuti arbitrari vedi [Finestra modale](/it/smart/overlays/modal/).

## Esempio

:::example {id="components/gallery/overview" label="Galleria del progetto" preview=sandbox log="change sf-gallery-opened sf-gallery-closed" log_console=true log_open=false}
:::

## Markup

Ogni figlio diretto con `slot="slide"` rappresenta un elemento. Assegna il nome della galleria con `heading`:

```html
<sf-gallery heading="Progetto">
  <img slot="slide" src="/photos/1.jpg" alt="Facciata">
  <img slot="slide" src="/photos/2.jpg" alt="Atrio">
</sf-gallery>
```

Spazi e commenti tra gli elementi vengono ignorati. Racchiudi immagine, didascalia e link della stessa scheda in un solo elemento, per esempio `figure`.

Scrivi la didascalia e un testo alternativo appropriato per ogni immagine. Il componente non li ricava dal nome del file.

## Varianti

### Galleria senza visualizzatore

`lightbox`, `inline` • [attributi](#attributi)

Con `lightbox="false"` le immagini restano nella pagina senza aprirsi a schermo intero. È utile quando sono già abbastanza grandi. Viceversa, con `inline="false"` e il visualizzatore attivo puoi aprire da codice una galleria nascosta nella pagina.

:::example {id="components/gallery/inline" label="Galleria senza visualizzatore"}
:::

## Comportamento

### Dati da una sorgente

`data-sf-source` • `data-sf-fields`

Con l’attributo `data-sf-source` la galleria legge da sola le foto da una sorgente sul server: l’immagine è il campo con il ruolo `image` (senza ruoli, il primo campo di tipo `file`). Mentre il primo blocco è in arrivo, si vede una riga con spinner «Caricamento foto». Se la lettura non riesce: «Impossibile caricare le foto» con «Riprova», «Accesso negato» oppure la frase del server. Con `inline="false"` la galleria non disegna nulla nella pagina, quindi non si vedono né il caricamento né l’errore. Senza sorgente lo stesso si attiva con l’impostazione `loading` e il metodo `loadFailed()`. Per i dettagli vedi [Dati di pagina](/it/guide/smart-components/data/#dati-di-pagina-data-sf-source).

```html
<sf-gallery data-sf-source="product-photos" data-sf-endpoint="/data"></sf-gallery>
```

### Galleria da un gruppo di link

Per usare una griglia di miniature già esistente, assegna ai link lo stesso valore di `data-sf-gallery`. Attivando un link si apre tutto il gruppo a partire da quell’immagine. Il file proviene da `data-sf-src`, `data-src`, `href` o dall’immagine incorporata. La didascalia proviene da `data-caption`, `title` o da un `figcaption`; il testo alternativo appartiene all’immagine.

:::example {id="components/gallery/delegated" label="Griglia di link"}
:::

Per i link del gruppo usa `data-sf-gallery-loop` per lo scorrimento circolare e `data-sf-gallery-title` per il nome del visualizzatore.

### Presentazione nella pagina e a schermo intero

Scegli la presentazione con `layout` e regola i riquadri con `tile-size`, `ratio` e `caption`. L’attributo `lightbox` attiva il visualizzatore condiviso. In questa versione la galleria non crea un carosello o un componente modale annidato: le vecchie opzioni come `arrows`, `dots`, `space-between`, `speed`, `width` e `height` non modificano il visualizzatore.

### Posizione corrente ed eventi

Le posizioni partono da 1. Imposta quella iniziale con `current`. Per cambiare elemento usa `goTo(n)`, `next()` o `prev()`. Apri il visualizzatore con `open(n)`, chiudilo con `close()` o alterna i due stati con `toggle()`. Attivando un’immagine della pagina il visualizzatore si apre su di essa.

Al cambio di elemento viene emesso `change`; all’apertura e alla chiusura vengono emessi `sf-gallery-opened` e `sf-gallery-closed`. Tutti e tre risalgono nel DOM. Il campo `event.detail` contiene `current` e `total`. Per `change` contiene anche `previous` e l’origine del cambio, `from`: `inline`, `lightbox` o `api`.

:::example {id="components/gallery/counter" label="Posizione nella galleria" preview=sandbox log="change sf-gallery-opened sf-gallery-closed" log_open=false}
:::

Per leggere la posizione usa `current` sulla galleria. Per cambiarla usa i metodi della galleria. I vecchi metodi `getInlineSlider()`, `getLightboxSlider()` e `getModal()` restituiscono `null`.

### Visualizzatore senza componente galleria

Puoi aprire un insieme di immagini, video e PDF tramite `SF.Gallery` anche se la pagina non contiene un elemento `<sf-gallery>`. Prima carica il componente:

```js
await SF.Loader.ensure(['sf-gallery']);
const viewer = SF.Gallery.view([
  {src: '/upload/plan.jpg', alt: 'Pianta del piano', caption: 'Secondo piano'},
  {src: '/upload/tour.mp4', name: 'tour.mp4'},
  {src: '/upload/contract.pdf', name: 'Contratto.pdf', download: true, open: true},
], {start: 1, opener: document.activeElement});
viewer.next();
```

Nell’esempio ogni link apre il visualizzatore sul file corrispondente. Alla chiusura, il focus torna al link.

:::example {id="components/gallery/viewer" label="Visualizzare un elenco di file" preview=sandbox}
:::

`SF.Gallery.view(items, options)` apre il visualizzatore o sostituisce i file di quello già aperto. Restituisce `{close(), goTo(n), next(), prev(), current, total, open}`. Usa `SF.Gallery.close()` per chiudere. Puoi leggere `SF.Gallery.current` e `SF.Gallery.open` sulla pagina. Un elemento può essere un URL o un oggetto `{src, type, alt, caption, name, meta, download, open}`. Il tipo può essere `image`, `video` o `pdf`; per impostazione predefinita viene dedotto dall’URL. Video e PDF usano il lettore del browser. Le opzioni comprendono `start` (indice a partire da 1), `opener` (elemento a cui restituire il focus), `label`, `counter` (`slash` per «3 / 12» o `words` per «3 di 12»), `loop`, `zoom`, `onChange` e `onClose`. Anche l’[anteprima dei file](/it/smart/content/file-preview/) usa questo visualizzatore.

## Accessibilità

- Assegna un nome al gruppo con `heading`. In italiano il nome predefinito è «Galleria».
- Le immagini che aprono il visualizzatore dispongono di un pulsante raggiungibile con Tab. Con Invio o la barra spaziatrice apri l’immagine. Descrivi ogni immagine con un testo alternativo significativo.
- Il focus resta all’interno del visualizzatore. Escape lo chiude. I pulsanti per scorrere hanno un nome accessibile.
- In una galleria costruita da link applica `data-sf-gallery` ai link, così da mantenere l’accesso da tastiera.
- Rispetta la preferenza di sistema per il movimento ridotto quando aggiungi transizioni al contenuto.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `layout` | stringa | `grid` | `grid`, `thumbnails`, `masonry` | `grid` dispone le immagini in una griglia. `thumbnails` mostra l’immagine principale per intero con una striscia di miniature. `masonry` dispone le immagini senza ritagliarle in almeno due colonne. Ignora `ratio` e assegna ogni elemento alla colonna più corta rispettando l’ordine di lettura. Usa `display: grid-lanes` nei browser compatibili e calcola la posizione negli altri. Indica larghezza e altezza delle immagini per evitare il segnaposto quadrato durante il caricamento. Per una fila scorrevole usa sf-slider (C150 (1), (11); C143). |
| `loading` | sì/no | no | — | Prima lettura in corso: al posto della galleria vuota, sf-empty-state processing inline, uno spinner e «Caricamento foto» (`loading-text`), con `aria-busy`. Termina con le immagini nello slot `slide` e con `load-failed`; la sorgente sf.data (`data-sf-source`) lo imposta da sola. Con `inline false` la galleria non disegna nulla nella pagina, quindi non si vedono né il caricamento né l’errore. |
| `tile-size` | stringa | `m` | `s`, `m`, `l` | Larghezza minima di un riquadro: s 6rem (96 px), m 10rem (160 px), l 15rem (240 px). Il numero di colonne dipende dallo spazio, con un minimo di tre per s, due per m e una per l (due con masonry). La distanza segue `--sf-space-1/3`: 8 px o 4 px a densità compatta (C150 (2), (3)). |
| `ratio` | stringa | `1/1` | `1/1`, `4/3`, `16/9`, `auto` | Rapporto comune ai riquadri: 1/1, 4/3 o 16/9. L’immagine riempie il riquadro intorno al punto focale dato da `object-position` (C94 (3)). `auto` conserva le proporzioni senza ritagliare. Nel layout thumbnails il rapporto si applica alla cornice principale (4/3 se non specificato); l’immagine vi entra per intero (C150 (4)). |
| `caption` | stringa | `viewer` | `viewer`, `under` | Con viewer la didascalia compare solo nel visualizzatore, sotto l’immagine. Con under compare anche sotto ogni riquadro, in testo piccolo e secondario su righe intere. Fornisci un figcaption, data-caption o title (C150 (5)). |
| `selection` | stringa | `none` | `none`, `many` | Con many compare una casella nell’angolo iniziale del riquadro al passaggio del puntatore o al focus. Dopo la prima selezione tutte le caselle sono visibili. Un clic sul riquadro lo seleziona; Maiusc seleziona un intervallo e su telefono si usa la pressione prolungata. La barra sopra la griglia mostra il conteggio, le azioni della pagina dallo slot actions e «Cancella selezione». Escape annulla la selezione. Leggi lo stato da selected o ascolta sf-gallery-select (C150 (9)). |
| `heading` | stringa | — | — | Nome accessibile per griglia, miniature e visualizzatore. In italiano il valore predefinito è «Galleria». |
| `inline` | booleano | vero | — | Visualizza le immagini nella pagina. Con false il visualizzatore si apre solo da codice con open(). |
| `lightbox` | booleano | vero | — | Consente di aprire l’immagine a schermo intero. Con false rimane un’immagine nella pagina (C150 (7)). |
| `loop` | booleano | falso | — | Consente di passare dall’ultima immagine alla prima, sia nel visualizzatore sia con next() e prev(). |
| `open` | booleano | falso | — | Stato del visualizzatore. Impostalo per aprire l’immagine corrente e rimuovilo per chiudere. |
| `current` | intero | `1` | da 1 | Immagine corrente nel layout thumbnails e posizione iniziale del visualizzatore, da 1 al totale. Il componente aggiorna il valore durante la navigazione. |
| `selected` | elenco | `[]` | — | Con selezione multipla, posizioni delle immagini selezionate in ordine, a partire da 1. Puoi assegnare un elenco o specificare nell’attributo numeri separati da virgole o spazi. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del template; default indica quello integrato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Restituisce | Funzione |
|:---|:---|:---|
| `open(args?: object\|number)` | oggetto | Apre il visualizzatore e imposta open. Se riceve un indice (da 1), apre l’immagine indicata. Restituisce l’esito. |
| `close()` | oggetto | Chiude il visualizzatore, rimuove open e riporta il focus sul riquadro dell’ultima immagine mostrata. Restituisce l’esito. |
| `toggle(args?: object\|number)` | oggetto | Chiude il visualizzatore se è aperto, altrimenti chiama open(index). Restituisce l’esito. |
| `goTo(args: object\|number)` | oggetto | Passa all’immagine indicata entro i limiti della galleria, aggiorna current e l’eventuale visualizzatore aperto. Se la posizione cambia emette change. Restituisce l’esito. |
| `next()` | oggetto | Equivale a goTo(current + 1); senza loop si ferma all’ultima immagine. Restituisce l’esito. |
| `prev()` | oggetto | Equivale a goTo(current - 1); senza loop si ferma alla prima immagine. Restituisce l’esito. |
| `clearSelection()` | oggetto | Cancella la selezione multipla ed emette sf-gallery-select se la selezione cambia. Restituisce l’esito. |
| `loadFailed(args: object)` | oggetto | La prima lettura non è riuscita e non c’è nulla da mostrare: al posto della galleria vuota compare un errore, come in sf-list (sf-empty-state). `error`: sorgente non disponibile, «Impossibile caricare le foto» e «Riprova», che invia `retry`; `no-access`: accesso negato; `refused`: frase dell’host (`text`), nulla da premere. Le immagini nello slot `slide` lo rimuovono. La sorgente sf.data (`data-sf-source`) lo chiama da sola. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `change` | `{ previous: number, current: number, total: number, from: "api" \| "inline" \| "lightbox" }` | Quando cambia la posizione corrente. |
| `sf-gallery-opened` | `{ current: number, total: number }` | All’apertura del visualizzatore. |
| `sf-gallery-closed` | `{ current: number, total: number }` | Alla chiusura del visualizzatore. |
| `sf-gallery-select` | `{ selected: array, count: number, total: number }` | Al cambio della selezione. |
| `sf-gallery-retry` | oggetto vuoto | «Riprova» nell’errore (`load-failed error`; vocabolario §5, `retry`): il componente mostra l’indicatore di caricamento e l’host ripete la stessa richiesta (la sorgente sf.data lo fa da sola). Annullare l’evento lascia l’errore. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-gallery>`, contratto `smart.gallery`, versione `1.6.0` |
| Distribuzione | Versione del Framework `ui-87018fb0417e` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Il server riserva un blocco con `data-sf-skeleton="block"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | La raccolta è un elenco. Assegna un’etichetta o `aria-label`. Si usa da tastiera con Tab, Invio, barra spaziatrice, frecce, Home, Fine ed Escape. |
| Sorgente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/gallery` |
| Regola delle classi | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-gallery` |

## Vedi anche

- [Carosello di contenuti](/it/smart/content/slider/) — sequenza scorrevole sulla pagina.
- [Finestra modale](/it/smart/overlays/modal/) — finestra di dialogo per contenuti diversi dai file multimediali.
