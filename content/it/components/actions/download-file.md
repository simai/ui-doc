---
title: "Download di un file"
description: "Mostra icona, nome e dimensioni del file su una riga su cui fare clic per avviare il download."
profile: reference
---

# Download di un file

:badge[sf-download-file]{variant=outline scheme=on-surface size=1/2} :badge[1.7.3]{variant=outline scheme=on-surface size=1/2}

Il componente presenta il link al file come un’azione a sé, con icona di download, nome e dimensioni sulla stessa riga. Usalo per allegati, report e documenti che l’utente può salvare.

## Esempio

:::example {id="components/download-file/overview" label="Link al file"}
:::

## Markup

Nel markup dell’esempio, `a.sf-download-file` contiene `sf-download-file__body`, che a sua volta contiene `sf-download-file__main` con l’icona `sf-download-file__icon` e il testo `sf-download-file__text`. Il testo comprende il nome `sf-download-file__name` e una riga `sf-download-file__meta` con il tipo `sf-download-file__type` e la dimensione `sf-download-file__size`.

- Tipo e dimensione in `sf-download-file__meta` sono visibili ma nascosti ai lettori di schermo tramite `aria-hidden="true"`. I lettori di schermo ricevono le stesse informazioni dal testo di `sf-download-file__said` all’interno del nome, ad esempio «, PDF, 2,4 megabyte».
- Se il file è pronto, usa un link `<a>` con un `href` valido. L’attributo `download` indica il nome con cui salvare il file.
- Se manca ancora l’URL e il file deve essere preparato dall’applicazione, usa `<button type="button">`. Lo script emette un evento e l’applicazione avvia la preparazione (vedi «JavaScript»). Se conosci già l’URL, usa il link.
- Indica subito la dimensione del file. Se `sf-download-file__size` è vuoto, lo script richiede `content-length` con una richiesta `HEAD` all’URL in `href`. Se il file si trova su un altro dominio, il risultato dipende dalle impostazioni CORS del dominio.
- Icona decorativa: `aria-hidden="true"`.
- La classe `DownloadFile` costruisce l’intera riga con tutte le parti e il testo per i lettori di schermo. Vedi «JavaScript».

## Varianti

### Dimensione

Le dimensioni `1/3`, `1/2`, `1`, `2` e `3` regolano insieme spaziatura interna, testo, distanze e icona. Sugli schermi larghi corrispondono alle altezze dei pulsanti: 28, 32, 40, 48 e 56 px. In assenza di una classe si applica `1`. Scegli in base al testo circostante. Per un elenco compatto di allegati usa `1/2`; per la scheda di un documento, `1` o `2`.

:::example {id="components/download-file/sizes" label="Dimensioni della riga di download"}
:::

### Larghezza

La riga occupa la larghezza del testo fino al limite del contenitore. Con `sf-download-file--full-width` si estende a tutta la larghezza disponibile. Il nome va a capo in corrispondenza degli spazi. Quando manca spazio sulla riga, tipo e dimensione passano sotto il nome. Sul telefono stanno sempre sotto.

:::example {id="components/download-file/width" label="Larghezza della riga"}
:::

Il [componente smart](/it/smart/actions/download-file/) gestisce anche la preparazione con un anello di avanzamento, gli errori con il pulsante «Riprova» e il file pronto accanto al pulsante.

## Stati

Al passaggio del puntatore e alla pressione il componente cambia automaticamente il colore dello sfondo e del bordo.

### Non disponibile

Per il pulsante usa l’attributo nativo `disabled`. Per il link rimuovi `href` e aggiungi la classe `disabled` e `aria-disabled="true"`. La riga diventa grigia e non avvia azioni al clic. Il markup deve riflettere lo stato anche prima che lo script sia caricato, quindi rimuovi sempre `href` da un link disabilitato.

:::example {id="components/download-file/disabled" label="Non disponibile"}
:::

### Focus

Con Tab la riga mostra l’anello di focus tramite `:focus-visible`. Nell’esempio la classe `focus-visible` applica lo stesso stile di `:focus-visible`.

:::example {id="components/download-file/state-focus" label="Riga di download in focus"}
:::

## Accessibilità

- Il nome visibile del file costituisce il nome accessibile. Per aggiungere informazioni usa `aria-label`, ad esempio «Scarica il report, PDF, 2,4 MB».
- I link si attivano con Invio. I pulsanti si attivano con Invio o Spazio, come previsto dai rispettivi elementi HTML.
- Un link disabilitato senza `href` esce dall’ordine di tabulazione. Spiega accanto alla riga perché il file non è disponibile.
- Quando il pulsante richiede all’applicazione di preparare il file, comunica avanzamento ed esito in una regione di stato (`role="status"`).
- L'allineamento del testo deve seguire la direzione della scrittura.

## JavaScript

Lo script inizializza gli elementi `.sf-download-file` presenti al caricamento della pagina. Per il markup aggiunto in seguito usa `SF.DownloadFile.bind(element)`. `SF.DownloadFile.unbind(element)` disattiva una riga; `SF.DownloadFile.initAll(root)` inizializza tutte le righe all’interno di `root`, per impostazione predefinita l’intero documento. Al clic la riga emette l’evento `sf-download-file:click`, che risale il DOM e contiene `detail`:

| Campo | Valore |
| :--- | :--- |
| `href` | indirizzo del file o stringa vuota |
| `fileName` | attributo `download`, poi `data-file-name`, poi il testo del nome |
| `download` | c'è l'attributo `download` o `data-download="true"`? |

Su un link l’evento lascia proseguire la navigazione. Su un pulsante con l’URL in `href`, lo script avvia il download. Senza URL l’unica azione del pulsante è emettere l’evento: l’applicazione prepara il file. Una riga disabilitata non emette l’evento.

:::example {id="components/download-file/action" label="Pulsante per preparare un file nell’applicazione"}
:::

```js
document.addEventListener('sf-download-file:click', (event) => {
  console.log('File richiesto', event.detail.fileName);
});
```

Il componente registra la classe `DownloadFile`. Per costruire la riga, la classe accetta `fileName`, `fileSize`, `fileType` (tipo visibile e testo per il lettore di schermo: `PDF`), `href`, `download`, `disabled`, `size`, `icon`, `target` e `fullWidth` (larghezza completa). Se è presente un URL crea un link; senza URL o nello stato disabilitato crea un pulsante. `SF.Loader` è disponibile all’evento `sf-loader-init` su `window`. `SF.Loader.ready('DownloadFile', callback)` passa la classe al callback dopo la registrazione.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('DownloadFile', (DownloadFile) => {
  const file = new DownloadFile({
    param: {fileName: 'Report_del_III_trimestre.pdf', fileType: 'PDF', fileSize: '2,4 MB', href: '/files/report-q3.pdf', download: true},
  });
  document.querySelector('#attachments').append(file.render());
}));
```

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-download-file` |
| Parti | `sf-download-file__body`, `sf-download-file__end`, `sf-download-file__icon`, `sf-download-file__line`, `sf-download-file__live`, `sf-download-file__main`, `sf-download-file__meta`, `sf-download-file__name`, `sf-download-file__reason`, `sf-download-file__ring`, `sf-download-file__said`, `sf-download-file__size`, `sf-download-file__spinner`, `sf-download-file__stack`, `sf-download-file__stack--full-width`, `sf-download-file__status`, `sf-download-file__tab`, `sf-download-file__tab-words`, `sf-download-file__text`, `sf-download-file__tip`, `sf-download-file__type` |
| Modificatori | `sf-download-file--error`, `sf-download-file--full-width`, `sf-download-file--narrow`, `sf-download-file--offer`, `sf-download-file--preparing`, `sf-download-file--ready`, `sf-download-file--retry-icon` |
| Dimensioni | `sf-download-file--size-1/2`, `sf-download-file--size-1/3`, `sf-download-file--size-2`, `sf-download-file--size-3` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

Il [componente smart](/it/smart/actions/download-file/) applica e rappresenta automaticamente gli stati di preparazione e di errore (`--preparing`, `--offer`, `--ready`, `--error`, `--retry-icon`, `--narrow` e le parti `__ring`, `__spinner`, `__stack`, `__status`, `__reason`, `__tip`, `__live`, `__end`). Non occorre assegnarli nel markup.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-download-file`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-file-download-background-color` | Riempimento di base della scheda. Il passaggio del puntatore, la pressione e lo stato disabilitato hanno i rispettivi riempimenti. | `transparent` |
| `--sf-file-download-border-color` | Bordo nello stato di base. Il passaggio del puntatore e lo stato disabilitato hanno bordi propri. | `var(--sf-outline-variant)` |
| `--sf-file-download-radius` | Raggio degli angoli della scheda. | `var(--sf-radius--ui)` |
| `--sf-file-download-padding` | Spaziatura tra il contenuto e il bordo della scheda. In verticale segue il livello di altezza, sui lati segue la spaziatura del pulsante, detratto lo spessore del bordo. La scheda ha così la stessa altezza del pulsante di pari dimensione. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)) calc(var(--sf-ui-1--space-x) - var(--sf-px))`; dipende da dimensione |
| `--sf-file-download-gap` | Distanza tra icona, nome del file e dimensione. Corrisponde alla spaziatura dell’etichetta in un pulsante della stessa dimensione. | `var(--sf-ui-1--text-space-x)`; dipende da dimensione |
| `--sf-file-download-icon-size` | Dimensione dell’icona di download, pari a quella dell’icona nel pulsante corrispondente (l’altezza del suo testo). | `var(--sf-text-height-1)`; dipende da dimensione |
| `--sf-file-download-icon-color` | Colore del segno del download; proprietà dello stato non disponibile. | `var(--sf-primary)` |

```css
.sf-download-file {
  --sf-file-download-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-download-file`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-download-file--accent` | `var(--sf-primary)` | `color` |
| `--sf-download-file--background-color` | `var(--sf-file-download-background-color, var(--sf-download-file-background-color, transparent))` | `background-color` |
| `--sf-download-file--border-color` | `var(--sf-file-download-border-color, var(--sf-download-file-border-color, var(--sf-outline-variant)))` | `border-color` |
| `--sf-download-file--border-width` | `var(--sf-px)` | `padding` |
| `--sf-download-file--end-inset` | `var(--sf-ui-1--space-y-tightness-low)` | `margin-top`, `margin-bottom`, `margin-block`, `margin-inline-start` |
| `--sf-download-file--error-gap` | `var(--sf-space-1/2)` | `grid-column-gap`, `-moz-column-gap`, `column-gap` |
| `--sf-download-file--error-padding` | `var(--sf-space-1/2)` | `padding` |
| `--sf-download-file--gap` | `var(--sf-ui-1--text-space-x)` | `gap`, `margin-inline-start` |
| `--sf-download-file--icon-size` | `var(--sf-text-height-1)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size`, `--sf-progress-ring--step-size`, `font-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `margin-inline-start` |
| `--sf-download-file--note-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-download-file--note-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-download-file--padding-block` | `var(--sf-ui-1--space-y-tightness-default)` | `padding`, `margin-inline-start` |
| `--sf-download-file--padding-inline` | `var(--sf-ui-1--space-x)` | `padding`, `margin-inline-start` |
| `--sf-download-file--text-height` | `var(--sf-text-height-1)` | `line-height`, `--sf-download-file--icon-size` |
| `--sf-download-file--text-size` | `var(--sf-text-size-1)` | `font-size` |

## Vedi anche

- [Anteprima del file](/it/components/content/file-preview/)
- [Download di un file, componente smart](/it/smart/actions/download-file/)
