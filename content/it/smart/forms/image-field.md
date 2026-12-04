---
title: "Campo immagine"
description: "Consente di scegliere una sola immagine e di visualizzarla, sostituirla, rimuoverla o trascinare un file nel campo."
---

# Campo immagine

:badge[sf-input-image]{variant=outline scheme=on-surface size=1/2} :badge[1.10.7]{variant=outline scheme=on-surface size=1/2}

Il campo immagine accetta una sola immagine in un modulo, per esempio un logo, una copertina o la foto di un prodotto o di un dipendente. Mostra miniatura, nome e dimensione del file, con i pulsanti «Sostituisci…» e «Rimuovi». Puoi anche trascinare o incollare un file, modificarne l’inquadratura, impostare il punto focale e scrivere una descrizione. Per più file usa il [controllo di caricamento](/it/smart/forms/file-upload/).

## Esempio

:::example {id="smart-components/image-field/overview" label="Logo con miniatura" preview=sandbox log="change sf-input-image-attach sf-input-image-detach sf-input-image-rejected" log_console=true log_open=false}
:::

## Markup

Assegna `label` e `name` al campo. Se esiste già un’immagine, indicala in `value`:

```html
<sf-input-image label="Logo" name="logo" value="/media/logo.svg"></sf-input-image>
```

- `value` rappresenta l’immagine come `{value, label, mime, size, href}`: identificatore usato dall’applicazione, nome del file, tipo MIME, dimensione in byte o testo già formattato e URL dell’immagine. Come attributo accetta lo stesso oggetto in JSON o un URL.
- Il file scelto viene inviato con il modulo sotto `name` tramite il campo file nativo.
- `accept` limita i file proposti dalla finestra di selezione e quelli accettati tramite trascinamento. Il valore predefinito è `image/*`.

## Varianti

### Riga o anteprima

`layout` • predefinito: `row` • [attributi](#attributi)

Con `row`, miniatura, nome, dimensione e pulsanti occupano una riga per moduli, impostazioni e pannelli stretti. Con `preview` l’immagine occupa una cornice e la riga dei controlli è appena sotto, alla stessa larghezza: è adatta a copertine, avatar, loghi e foto di prodotti. I pulsanti restano fuori dall’immagine.

:::example {id="smart-components/image-field/layout" label="Riga e immagine in una cornice"}
:::

### Forma e cornice

`shape`, `aspect`, `fit` • [attributi](#attributi)

Scegli `shape="circle"` per una foto personale o una cornice quadrata per un oggetto. Imposta il rapporto con `aspect`, per esempio `16/9`, `1/1` o `1.91/1`. Con `fit="cover"` l’immagine riempie la cornice; con `fit="contain"` appare per intero, utile per loghi o prodotti su sfondo bianco. In entrambi i casi mantiene le proporzioni.

:::example {id="smart-components/image-field/shape" label="Cerchio per la persona e quadrato per il prodotto"}
:::

### Dimensioni

`size` • predefinito: `1` • [attributi](#attributi)

Scegli la misura del campo con `size`. L’esempio confronta `1/2`, `1` e `2`.

:::example {id="smart-components/image-field/sizes" label="Misure 1/2, 1 e 2"}
:::

## Stati

### Campo vuoto

`empty-text` • [attributi](#attributi)

Quando il campo è vuoto mostra il testo di `empty-text` («Nessuna immagine scelta» per impostazione predefinita) e il pulsante «Scegli…».

:::example {id="smart-components/image-field/empty" label="Campo copertina vuoto"}
:::

### Errore

`invalid`, `error-message`, `required` • [attributi](#attributi)

Con `invalid` ed `error-message` il messaggio di errore sostituisce il suggerimento. Con `required` il modulo richiede un’immagine prima dell’invio.

:::example {id="smart-components/image-field/state-error" label="Campo obbligatorio con errore"}
:::

### Disabilitato

`disabled` • [attributi](#attributi)

`disabled` mantiene visibile l’immagine, disabilita i pulsanti e impedisce il trascinamento.

:::example {id="smart-components/image-field/state-disabled" label="Campo disabilitato"}
:::

### Sola lettura

`readonly` • [attributi](#attributi)

Con `readonly` l’immagine rimane visibile senza pulsanti e il campo non accetta file trascinati.

:::example {id="smart-components/image-field/state-readonly" label="Campo di sola lettura"}
:::

## Comportamento

### Origini delle immagini

`sources`, `library-label` • predefinito: `device` • [attributi](#attributi)

Con `sources` scegli le origini: `device` per un file sul dispositivo, `library` per la libreria della pagina e `url` per un indirizzo. Con una sola origine, «Scegli…» e «Sostituisci…» la aprono direttamente. Con più origini compare un menu. La voce della libreria emette `sf-input-image-library`: l’applicazione apre la propria libreria e passa l’immagine scelta a `setValue()`. Puoi rinominare la voce con `library-label`.

Apri il menu «Sostituisci» e scegli la voce per i file del sito: il registro mostra l’evento e la pagina imposta un’immagine dalla libreria.

:::example {id="smart-components/image-field/sources" label="Dispositivo, libreria e indirizzo" preview=sandbox log="change sf-input-image-library" log_console=true log_open=false}
:::

### Inquadratura e punto focale

`edit` • [attributi](#attributi)

Con `edit="crop,focus"` compare «Modifica». Il pulsante apre una finestra sopra la pagina, a schermo intero su telefono. Puoi regolare posizione e zoom dell’inquadratura e scegliere il punto focale da mantenere visibile. «Fatto» salva `crop` e `focus` in `value`. «Annulla», Escape e la croce mantengono lo stato precedente. Il campo conserva il file originale: il componente che mostra la foto applica l’inquadratura.

:::example {id="smart-components/image-field/edit" label="Inquadratura 16:9 e punto focale" preview=sandbox log="change" log_console=true log_open=false}
:::

### Descrizione dell’immagine

`alt` • predefinito: `none` • [attributi](#attributi)

Con `alt="field"` compare «Descrizione dell’immagine» e l’opzione per indicare un’immagine decorativa. Con `alt="required"` il modulo si invia solo dopo aver inserito la descrizione o contrassegnato l’immagine come decorativa. Il valore restituisce `alt` e `decorative`.

:::example {id="smart-components/image-field/alt" label="Descrizione obbligatoria" preview=sandbox log="change" log_console=true log_open=false}
:::

### Validazione del file

`accept`, `max-size`, `min-width`, `min-height` • [attributi](#attributi)

Il campo verifica tipo, dimensione massima in byte (`max-size`) e dimensioni minime in pixel (`min-width`, `min-height`). Sotto il campo compare il motivo del rifiuto. L’evento `sf-input-image-rejected` elenca i file scartati con il motivo: `type`, `size`, `min-width`, `min-height`, `empty`, `unreadable` o `count` per i file oltre il primo.

Trascina nel campo un’immagine troppo piccola o un documento per vedere il motivo nel registro.

:::example {id="smart-components/image-field/checks" label="Tipo, dimensione e larghezza del file" preview=sandbox log="sf-input-image-rejected" log_console=true log_open=false}
:::

### Caricamento ed eventi

Senza una funzione di caricamento il campo emette `sf-input-image-attach` con `file`. L’applicazione trasferisce il file e assegna il valore salvato con `setValue()`. «Rimuovi» emette `sf-input-image-detach` con il valore precedente. Ogni modifica dell’utente emette `input` e `change` con `value`, `file`, `source` e `name`.

```js
const logo = document.querySelector('sf-input-image[name="logo"]');
logo.addEventListener('sf-input-image-attach', async (event) => {
  try {
    const stored = await upload(event.detail.file);
    logo.setValue(stored);
  } catch {
    logo.setError({message: 'Impossibile caricare il file'});
  }
});
```

### Funzione di caricamento

`uploader` • [attributi](#attributi)

La proprietà `uploader` delega il trasferimento al campo tramite lo stesso contratto del [caricamento di file](/it/smart/forms/file-upload/). La funzione riceve il file, `signal` e `onProgress` e restituisce il valore salvato. Durante il trasferimento la foto mostra l’avanzamento e «Annulla». L’invio del modulo rimane sospeso. In caso di errore compaiono il messaggio e «Riprova». Al termine viene emesso `change` con `source: "upload"`; dopo un annullamento la sorgente è `"cancel"`.

Scegli un’immagine nell’esempio. Il trasferimento simulato dura due secondi.

:::example {id="smart-components/image-field/upload" label="Trasferimento con avanzamento circolare" preview=sandbox log="change" log_console=true log_open=false}
:::

## Accessibilità

- Il campo è un gruppo identificato da label (in sua assenza, «Immagine»). La sua descrizione contiene il suggerimento o l’errore.
- «Scegli…», «Sostituisci…» e «Rimuovi» sono pulsanti nativi. Il nome accessibile può includere il file, per esempio «Sostituisci l’immagine “logo.png”».
- Il focus entra nel dialogo di modifica e alla chiusura torna a «Modifica». Le frecce spostano l’inquadratura o il punto focale; + e − regolano lo zoom. Invio conferma ed Escape annulla.
- L’area per il trascinamento non riceve il focus. Dopo la rimozione il focus va su «Scegli…». Selezione, rimozione e rifiuto vengono annunciati in una regione live discreta.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `name` | stringa | vuoto | — | Nome del file inviato con il modulo tramite il campo file nativo. |
| `label` | stringa | vuoto | — | Etichetta sopra l’immagine che identifica il gruppo. Il nome predefinito è «Immagine». |
| `hint` | stringa | vuoto | — | Suggerimento sotto il campo. Lo slot hint accetta markup personalizzato. |
| `help` | stringa | vuoto | — | Aiuto contestuale dopo il testo dell’etichetta, tramite sf-help-mark. Il segno mantiene l’altezza della riga e ha un nome quale «Maggiori informazioni: Logo». Se manca il testo o l’etichetta il segno rimane nascosto (C133, C153 (8)). |
| `accept` | stringa | `image/*` | — | Estensioni o tipi MIME consentiti per selezione e trascinamento, separati da virgola, per esempio .png, image/* o image/jpeg. |
| `max-size` | numero | `0` | — | Dimensione massima del file in byte. Con 0 non c’è limite. Un file eccedente genera il motivo size. |
| `min-width` | numero | `0` | — | Larghezza minima in pixel. Con 0 non c’è limite. Il campo esamina l’immagine e segnala min-width se risulta troppo stretta. |
| `min-height` | numero | `0` | — | Altezza minima in pixel. Con 0 non c’è limite; min-height indica che il requisito non è soddisfatto. |
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Scala dei campi sf-input: 1/3, 1/2, 1, 2 e 3. Nome e spaziatura seguono la misura del campo. Etichetta, aiuto, dimensione del file, messaggio e pulsanti sono una misura inferiori. La miniatura è una misura più alta, fino alla misura 3. |
| `layout` | stringa | `row` | `row`, `preview` | row dispone miniatura, nome, dimensione e pulsanti in una riga. preview aggiunge un’immagine in una cornice sopra i controlli, che restano della larghezza necessaria per nome e pulsanti. |
| `shape` | stringa | `square` | `square`, `circle` | Forma di cornice e miniatura: circle per una persona, square per un oggetto. |
| `aspect` | stringa | vuoto | — | Rapporto della cornice nell’anteprima e nell’editor, per esempio 16/9, 1/1 o 1.91/1. Senza valore, il cerchio usa 1/1; negli altri casi vale il rapporto originale o 16/9 prima del caricamento. |
| `fit` | stringa | `cover` | `cover`, `contain` | cover riempie la cornice conservando il punto focale. contain mostra l’intera immagine senza deformarla. |
| `sources` | stringa | `device` | — | Origini separate da virgole o spazi. device apre il selettore di file, library richiede alla pagina di aprire la libreria e usare setValue(), url accetta un indirizzo. Con più origini compare un menu. |
| `library-label` | stringa | vuoto | — | Testo del comando per la libreria. Il valore predefinito italiano è «Dalla libreria». |
| `edit` | stringa | vuoto | — | Opzioni separate da spazi o virgole. crop abilita inquadratura, posizione e zoom; focus abilita il punto focale. L’editor usa una finestra modale, a schermo intero sotto md. «Fatto» salva crop {aspect, zoom, x, y} e focus {x, y}. Annulla, Escape, sfondo o × mantengono l’originale e riportano il focus a «Modifica». |
| `alt` | stringa | `none` | `none`, `field`, `required` | Con field consente una descrizione alternativa o il contrassegno Decorativa. Con required richiede uno dei due prima dell’invio. Aggiorna alt e decorative nel valore. |
| `meta` | stringa | vuoto | — | Testo sotto il nome. Per impostazione predefinita mostra dimensioni in pixel e peso del file quando disponibili, per esempio «450×300 · 2 KB». |
| `empty-text` | stringa | vuoto | — | Testo per il campo vuoto: «Nessuna immagine scelta». |
| `required` | booleano | falso | — | Richiede un’immagine prima dell’invio e nasconde il pulsante di rimozione. All’uscita dal campo o durante la validazione compare «Scegli un’immagine.» se manca un file. |
| `disabled` | booleano | falso | — | Mantiene il campo visibile con aspetto disabilitato, senza pulsanti attivi, trascinamento o incolla. |
| `readonly` | booleano | falso | — | Mostra il campo in sola lettura, senza pulsanti, con il bordo dell’area; ignora trascinamento e incolla. |
| `invalid` | booleano | falso | — | Mostra bordo e messaggio di errore. Il gruppo riceve aria-invalid. |
| `error-message` | stringa | vuoto | — | Messaggio che sostituisce il suggerimento mentre il valore è non valido. Lo slot error consente markup personalizzato. |
| `aria-label` | stringa | vuoto | — | Nome accessibile del gruppo quando il modulo fornisce un’etichetta esterna al campo. |
| `uploader` | oggetto | `null` | — | Funzione asincrona `(file, {signal, onProgress, value})` che restituisce il valore salvato (oggetto con value e href o identificatore). onProgress(done, total) aggiorna l’indicatore; durante il trasferimento puoi annullare e il modulo non viene inviato. Dopo un errore compaiono messaggio e comando per riprovare. Senza funzione il trasferimento spetta all’applicazione. |
| `value` | oggetto | `null` | — | Immagine come `{value, label, mime, size, href, file?}` con eventuali width, height, alt, decorative, focus {x, y} e crop {aspect, zoom, x, y}. null indica il campo vuoto. Come attributo accetta un URL o un oggetto in JSON. |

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
| `clear()` | oggetto | Svuota il campo come setValue(null). Restituisce l’elemento. |
| `choose()` | booleano | Apre il selettore di file del dispositivo. Restituisce false in modalità disabilitata o di sola lettura. |
| `removeImage()` | booleano | Rimuove l’immagine, emette input, change e sf-input-image-detach e porta il focus su «Scegli…». Un campo obbligatorio segnala il valore mancante. Restituisce se era presente un’immagine. |
| `takeFile(args: object)` | booleano | Accetta un File da input, trascinamento, incolla o da una sorgente indicata dall’applicazione. Verifica tipo, peso e dimensioni, mostra un’anteprima con object URL ed emette input, change e sf-input-image-attach. Un rifiuto produce un messaggio e l’evento rejected. Con un vincolo sui pixel il file viene letto prima e il metodo restituisce una promessa. |
| `setError(args: object)` | oggetto | Imposta error-message e invalid; un messaggio vuoto li rimuove. Restituisce l’elemento. |
| `setValue(value: object\|string\|null)` | oggetto | Imposta un’immagine da dati o URL, oppure svuota il campo con null. Le modifiche da codice non emettono eventi. Restituisce l’elemento. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `change` | `{ value: object\|null, file: object\|null, source: "input" \| "drop" \| "paste" \| "url" \| "alt" \| "edit" \| "remove" \| "upload" \| "cancel", name: string }` | Una volta per ogni modifica dell’utente: selezione, trascinamento, incolla, URL, descrizione, modifica o rimozione. source indica l’origine, file il File e name il campo. Con uploader, upload indica il completamento con identificatore salvato e cancel l’annullamento. Gli eventi dei campi nativi interni non vengono inoltrati. |
| `input` | `{ value: object\|null, file: object\|null, source: "input" \| "drop" \| "paste" \| "url" \| "alt" \| "edit" \| "remove" \| "upload" \| "cancel", name: string }` | Precede change e ha gli stessi dati. Durante l’immissione della descrizione viene emesso a ogni modifica. |
| `sf-input-image-attach` | `{ files: array, file: object, source: "input" \| "drop" \| "paste", value: object, name: string }` | Dopo la selezione, il trascinamento o l’incolla. file è il File da trasferire. L’applicazione assegna il valore salvato. |
| `sf-input-image-detach` | `{ value: object, name: string }` | Alla rimozione dell’immagine. value contiene il valore precedente. |
| `sf-input-image-rejected` | `{ files: array, rejected: array, accept: string, source: string }` | Quando uno o più file vengono scartati. rejected contiene file, name, reason e message per ogni voce. I motivi sono type, empty, size, min-width, min-height, unreadable o count per i file oltre il primo. Il vecchio nome sf-image-field:reject aveva lo stesso contenuto fino al 1º dicembre 2026. |
| `sf-input-image-library` | `{ value: object\|null, name: string }` | Alla scelta di «Dalla libreria». L’applicazione apre la propria raccolta, per esempio i file Larena o le immagini del messaggio, e chiama setValue() con il risultato. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-input-image>`, contratto `smart.input-image`, versione `1.10.7` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Il server riserva un blocco con `data-sf-skeleton="block"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Gruppo con etichetta o nome accessibile. Tab raggiunge i pulsanti, Invio e la barra spaziatrice li attivano. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-image` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-image` |

## Vedi anche

- [Caricamento di file](/it/smart/forms/file-upload/) — gestisce più file, l’elenco dei trasferimenti e l’avanzamento.
