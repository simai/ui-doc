---
title: "Download di un file"
description: "Mostra il nome e le dimensioni di un file scaricabile e segnala quando viene premuto."
---

# Download di un file

:badge[sf-file-download]{variant=outline scheme=on-surface size=1/2} :badge[1.6.3]{variant=outline scheme=on-surface size=1/2}

Il componente presenta un file scaricabile con l’icona di download, il nome, il tipo e le dimensioni. Se fornisci un indirizzo, mostra un normale collegamento al file. Senza indirizzo, mostra un pulsante che chiede all’applicazione di prepararlo.

Per il markup statico senza JavaScript consulta le classi CSS di [Download di un file](/it/components/actions/download-file/).

## Esempio

Premi «Preventivo.csv» o «Copertina.svg» per scaricare il file con il browser. Quando premi «Prospetto di riconciliazione.csv», l’applicazione genera il file e lo passa al browser appena è pronto. Il registro sotto l’esempio mostra gli eventi.

:::example {id="smart-components/download-file/overview" label="Allegati" preview=sandbox log_console=true log_open=false}
:::

Per un file già disponibile usa un collegamento con indirizzo, nome e dimensioni:

```html
<sf-file-download href="/files/smeta.csv"
  file-name="Preventivo.csv" file-type="CSV" file-size="112 B"></sf-file-download>
```

## Quando usarlo

- **Il file è già disponibile a un indirizzo.** Imposta `href`. Il browser scarica il file tramite il collegamento.
- **Il file viene generato dall’applicazione.** Ometti `href`. Il clic emette un evento che richiede il file. Consulta [Preparazione del file da parte dell’applicazione](#preparazione-del-file-da-parte-dell-applicazione).

## Quando scegliere un altro componente

- **Azione senza file.** Usa un normale [pulsante](/it/smart/actions/buttons/).
- **Anteprima, rimozione o sostituzione del file.** Usa [Anteprima del file](/it/smart/content/file-preview/).
- **L’utente seleziona e carica i propri file.** Usa [Caricamento di file](/it/smart/forms/file-upload/).

## Operazioni frequenti

### Collegamento al file

`href`, `target` • [riferimento](#attributi)

Il collegamento scarica il file nella scheda corrente con il nome indicato da `file-name`. Con `target="_blank"` apre il file in una nuova scheda: sul collegamento compare l’icona corrispondente e il lettore di schermo annuncia «si apre in una nuova scheda».

:::example {id="smart-components/download-file/link" label="Link" preview=sandbox}
:::

Imposta sempre `file-name`, il nome visibile del file. `file-type` indica il tipo, ad esempio «PDF» o «XLSX», davanti alle dimensioni: «PDF · 2,4 MB». `file-size` contiene soltanto le dimensioni in forma leggibile, ad esempio «2,4 MB». Se mancano, il componente le richiede una volta all’indirizzo del file. Forniscile quando le conosci per evitare la richiesta.

### Preparazione del file da parte dell’applicazione

`sf-file-download-request`, `state` • [riferimento](#eventi)

Senza `href` il clic emette un evento e l’applicazione prepara il file, ad esempio un rapporto, un’esportazione o un archivio. Durante la preparazione imposta `state="preparing"`. Un indicatore sostituisce l’icona e compare «Preparazione del file…». Un secondo clic non ha effetto. Quando il file è pronto, l’applicazione inserisce le dimensioni in `file-size`, l’indirizzo in `href` e ripristina `state="ready"`. Il file richiesto viene scaricato una sola volta.

:::example {id="smart-components/download-file/prepare" label="Esportazione" preview=sandbox log_console=true log_open=false}
:::

```js
file.addEventListener('sf-file-download-request', async (event) => {
  if (file.getAttribute('href')) return;
  event.preventDefault();
  file.setAttribute('state', 'preparing');
  try {
    const {url, size} = await buildReport();
    file.setAttribute('file-size', size);
    file.setAttribute('href', url);
    file.setAttribute('state', 'ready');
  } catch {
    file.setAttribute('state', 'error');
  }
});
```

| Campo `detail` | Contenuto |
| :--- | :--- |
| `href` | Indirizzo del file. Il pulsante senza indirizzo restituisce una stringa vuota. |
| `fileName` | Nome del file |

#### Preparazione prolungata

`value`, `cancelable`, `sf-file-download-cancel` • [riferimento](#attributi)

Se la preparazione richiede tempo, indica l’avanzamento con `value`, una percentuale da 0 a 100. L’icona diventa un anello e accanto compare «Preparazione… 45 %». Senza `value` compare un indicatore di attività con «Preparazione del file…».

Durante la preparazione `cancelable` mostra «Annulla» accanto alla riga. Il clic emette `sf-file-download-cancel`: l’applicazione interrompe il lavoro e la riga torna subito disponibile. Se l’applicazione annulla l’evento, deve ripristinare da sé `state="ready"`.

:::example {id="smart-components/download-file/progress" label="Preparazione prolungata" preview=sandbox log_console=true log_open=false}
:::

## Aspetto

### Dimensione

`size` • valore predefinito `1` • [riferimento](#attributi)

La dimensione allinea il componente al testo e ai pulsanti vicini. Ogni livello ha la stessa altezza del pulsante corrispondente: su uno schermo ampio, 28, 32, 40, 48 e 56 px. Nell’esempio ogni file è affiancato da un pulsante con icona dello stesso livello.

:::example {id="smart-components/download-file/sizes" label="Dimensioni" preview=inline}
:::

### A tutta larghezza

`full-width` • [riferimento](#attributi)

Senza l’attributo, la riga si adatta al testo entro la larghezza del contenitore. `full-width` la estende all’intera larghezza del contenitore, allineando i file di un elenco di allegati in una sola colonna.

:::example {id="smart-components/download-file/full-width" label="A tutta larghezza" preview=sandbox}
:::

### Tipo di file

`file-type` • [riferimento](#attributi)

Il tipo indicato prima delle dimensioni permette di riconoscere il formato. L’icona di download rimane al suo posto.

:::example {id="smart-components/download-file/icons" label="Tipo di file" preview=inline}
:::

## Stati

### Preparazione ed errore

`state`, `error-text` • valore predefinito `state="ready"` • [riferimento](#attributi)

Mentre l'applicazione prepara il file, l'elemento mostra lo stato di preparazione. Se la creazione del file non riesce, appare il messaggio «Impossibile preparare il file» e il pulsante «Riprova»: il suo clic genera l'evento `sf-file-download-retry` e l'applicazione riprova a preparare il file. `error-text` aggiunge al messaggio informazioni su cosa è successo e su cosa fare.

:::example {id="smart-components/download-file/states" label="Stati" preview=sandbox log_console=true log_open=false}
:::

### Disabilitato

`disabled` • [riferimento](#attributi)

File non disponibile — pulsante senza indirizzo, anche se `href` è specificato; non invia eventi.

:::example {id="smart-components/download-file/state-disabled" label="Disabilitato"}
:::

## Accessibilità

Il nome accessibile del collegamento o del pulsante comprende il nome e le dimensioni del file. `aria-label` lo sostituisce per intero. Includi il nome del file, ad esempio «Scarica il rapporto trimestrale, PDF, 2,4 MB».

Il collegamento o il pulsante occupa una sola posizione nell’ordine di tabulazione. Invio attiva il collegamento. Invio e Spazio attivano il pulsante. Le icone sono nascoste al lettore di schermo.

Con `target="_blank"` il collegamento annuncia l’apertura di una nuova scheda. Durante la preparazione il componente imposta `aria-busy`. In caso di errore compare un messaggio sotto il file. Il semplice clic non produce annunci.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Livello dimensionale. Un numero maggiore corrisponde a una dimensione maggiore. |
| `full-width` | sì/no | no | — | Estende la riga alla larghezza del contenitore. Senza l’attributo, la riga si adatta al testo entro lo spazio disponibile, come full-width per sf-button. |
| `file-name` | stringa | vuoto | — | Nome visibile del file e nome con cui viene salvato. Se manca, il componente usa l’ultima parte dell’indirizzo oppure «File» nella lingua della pagina. |
| `file-size` | stringa | vuoto | — | Dimensioni in forma testuale, ad esempio «2,4 MB». Il lettore di schermo pronuncia l’unità per esteso («2,4 megabyte»). Se il valore manca e href punta alla stessa origine della pagina, il componente effettua una richiesta HEAD e mostra le dimensioni nella lingua della pagina. Per URL di un’altra origine, data: o blob:, indica le dimensioni esplicitamente. |
| `file-type` | stringa | vuoto | — | Tipo di file in forma testuale (PDF, XLSX). Precede le dimensioni, ad esempio «PDF · 2,4 MB». Ometti il tipo da file-size. |
| `href` | stringa | vuoto | — | Indirizzo del file. |
| `download` | sì/no | no | — | Mantenuto per compatibilità. Il collegamento scarica il file nella scheda corrente anche senza l’attributo. Per aprire una nuova scheda occorre target="_blank". |
| `disabled` | sì/no | no | — | Disabilita il pulsante e il collegamento. |
| `state` | stringa | `ready` | `ready`, `preparing`, `error` | ready: il file è disponibile. preparing: l’applicazione prepara il file. Un indicatore sostituisce l’icona (un anello se è presente value), compare «Preparazione del file…» o «Preparazione… 45 %», viene impostato aria-busy e il clic non avvia il download. Accanto compare «Annulla» finché è possibile annullare. Il lettore di schermo annuncia l’inizio. Quando l’applicazione ripristina ready con un href, il download richiesto si avvia automaticamente se il file è pronto entro 10 s e la pagina è visibile. Negli altri casi la riga mostra «Pronto» e propone «Scarica». Il lettore di schermo annuncia la fine. error: la creazione del file è fallita. Icona di errore, testo e «Riprova» condividono una griglia. L’icona è sulla prima riga del nome, che occupa al massimo due righe. Il nome completo resta disponibile nel suggerimento e per il lettore di schermo. Sotto il nome, dentro il riquadro, compaiono «Creazione non riuscita» e error-text in una dimensione inferiore. «Riprova» è alla fine della prima riga. Passa sotto il testo se la colonna è più stretta di 360 px o se accanto al pulsante rimarrebbe spazio per meno di 16 caratteri del nome. Se la parola non entra neppure lì, resta soltanto l’icona con il nome in aria-label e nel suggerimento. Il lettore di schermo annuncia subito l’errore. |
| `error-text` | stringa | vuoto | — | Spiega perché la creazione del file è fallita e cosa succederà. Il messaggio compare nell’ultima riga del riquadro di errore, con un carattere di un livello inferiore rispetto al nome, ad esempio «Il server non ha risposto. Il file verrà generato di nuovo.». |
| `target` | stringa | vuoto | — | Destinazione del collegamento. Se vuota, il file viene scaricato nella scheda corrente. _blank apre il file in una nuova scheda: il collegamento mostra un’icona e il lettore di schermo annuncia «si apre in una nuova scheda». |
| `value` | numero | — | da 0 a 100 | Percentuale di preparazione, limitata all’intervallo 0–100. Al posto dell’icona compare un anello con il testo «Preparazione… 45 %». Senza un valore, compaiono un indicatore di attività e «Preparazione del file…». |
| `cancelable` | sì/no | no | — | Durante la preparazione mostra «Annulla» accanto alla riga. Il clic emette l’evento annullabile cancel. Se il gestore non lo annulla, la riga torna disponibile, come per l’annullamento in sf-progress-run. |
| `aria-label` | stringa | vuoto | — | Nome del collegamento o del pulsante per il lettore di schermo. Sostituisce nome e dimensioni: includi il nome del file. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `template` | stringa | `default` | — | Nome del template di rendering. `default` è quello integrato. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento generato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento generato, ad esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento con lo stesso nome in camelCase. Ad esempio `icon-start` diventa `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

Il componente non espone metodi pubblici.

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `sf-file-download-request` | `{ href: string, fileName: string, download: boolean }` | L’utente ha richiesto il file (sf-file-download-request). L’evento è annullabile. Se la pagina lo annulla, gestisce il download impostando state="preparing" e aggiornando value durante la preparazione. Alla fine imposta ready con href, oppure error. Il nome precedente sf-file-download-download resta valido fino al 2027-01-01. |
| `sf-file-download-retry` | `{ href: string, fileName: string }` | L’utente ha premuto «Riprova» dopo un errore di preparazione. L’applicazione riprova e aggiorna lo stato. Appena il file è pronto, viene scaricato come al primo clic. |
| `sf-file-download-cancel` | `{ href: string, fileName: string }` | L’utente ha premuto «Annulla» durante la preparazione. L’applicazione interrompe il lavoro. Se il gestore non annulla l’evento, la riga torna subito pronta. Se lo annulla, l’applicazione deve impostare ready. In entrambi i casi il lettore di schermo annuncia l’annullamento. |

### Variabili

Variabili pubbliche: nome stabile, valore impostato sull'elemento stesso o su qualsiasi suo antenato.

| Variabile | Cosa imposta |
| :--- | :--- |
| `--sf-file-download-background-color` | Riempimento a riposo. Il passaggio del puntatore, la pressione e lo stato disabilitato usano colori propri. |
| `--sf-file-download-border-color` | Colore del bordo a riposo. |
| `--sf-file-download-radius` | Raggio degli angoli. |
| `--sf-file-download-padding` | Spaziatura interna. |
| `--sf-file-download-gap` | Distanza fra icona, nome e dimensioni. |
| `--sf-file-download-icon-size` | Dimensione dell’icona. |
| `--sf-file-download-icon-color` | Colore dell’icona. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-file-download>`, contratto `smart.file-download` versione `1.6.3` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Non è previsto un segnaposto. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il lettore di schermo lo annuncia come collegamento. È consigliata un’etichetta o `aria-label`. Tasti supportati: `Tab`, `Enter`, `Spazio`. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/file-download` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-file-download` |

## Vedi anche

- [Buttons ](/it/smart/actions/buttons/)  per un'azione senza file.
- [Download file basato su classe ](/it/components/actions/download-file/)  per lo stesso controllo in markup statico.
