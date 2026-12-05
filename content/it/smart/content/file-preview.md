---
title: "Anteprima di un file"
description: "Presenta un file selezionato o allegato con nome, dimensione, anteprima e pulsanti per scaricarlo o rimuoverlo."
---

# Anteprima di un file

:badge[sf-file-preview]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

L’anteprima mostra un file già selezionato o allegato. La riga contiene un’icona o una miniatura, il nome, la dimensione e le azioni per scaricare o rimuovere il file. Per scegliere e caricare file usa il [controllo di caricamento](/it/smart/forms/file-upload/).

Per il markup statico senza JavaScript puoi usare le [classi per l’anteprima dei file](/it/components/content/file-preview/) su cui si basa il componente.

## Esempio

:::example {id="smart-components/file-preview/overview" label="File in un elenco" preview=sandbox log="sf-file-preview-download sf-file-preview-detach" log_console=true log_open=false}
:::

## Markup

Assegna alla riga il nome e la dimensione del file:

```html
<sf-file-preview file-name="Relazione trimestrale.pdf" file-size="1,2 MB"></sf-file-preview>
```

`file-name` è il nome visibile. In `file-size` puoi fornire il numero di byte da formattare oppure un testo già pronto come «1,2 MB». Indica con `href` l’URL del file. All’inizio della riga compare una miniatura o un’icona scelta in base al tipo di file; puoi impostarla esplicitamente con `icon`.

## Varianti

### Miniatura

`kind`, `mime-type`, `image-url` • [attributi](#attributi)

`kind` determina l’anteprima all’inizio della riga:

- `auto` — mostra una miniatura se il tipo MIME inizia con `image/` o se `image-url`, `href` o il nome identificano un’immagine tramite l’estensione. Negli altri casi mostra l’icona del tipo di file.
- `image` — mostra sempre l’immagine indicata da `image-url` o, in sua assenza, da `href`.
- `icon` — usa sempre un’icona.

Se l’URL di un’immagine è privo di estensione, per esempio un URL `data:` o dell’archivio, puoi indicare esplicitamente `kind="image"`.

:::example {id="smart-components/file-preview/thumbnail" label="Miniatura"}
:::

### Sfondo

`surface` • [attributi](#attributi)

Usa `surface` per dare uno sfondo alla riga di un file presentato da solo.

:::example {id="smart-components/file-preview/surface" label="Sfondo"}
:::

### Azioni

`download-action`, `remove-action`, `actions` • [attributi](#attributi)

Con `download-action="false"` nascondi il pulsante di download; con `remove-action="false"` quello di rimozione. Imposta `actions="false"` per nasconderli entrambi.

:::example {id="smart-components/file-preview/actions" label="Azioni"}
:::

### Formato compatto

`compact` • [attributi](#attributi)

Con `compact` resta solo un riquadro alto quanto la riga, con l’immagine o l’estensione del file. Usalo nelle celle di una tabella.

:::example {id="smart-components/file-preview/compact" label="Formato compatto"}
:::

## Stati

### Disabilitato

`disabled` • [attributi](#attributi)

L’attributo `disabled` disattiva i pulsanti.

:::example {id="smart-components/file-preview/state-disabled" label="File disabilitato"}
:::

## Comportamento

### Scaricare e rimuovere un file

Il pulsante emette un evento che risale nel DOM e può essere annullato: `sf-file-preview-download` o `sf-file-preview-detach`. In `event.detail` trovi i dati seguenti:

| Campo | Contenuto |
|:---|:---|
| `action` | `download` per il download, `remove` per un allegato o `delete` per un file salvato. |
| `value` | Dati del file, tra cui `fileName`, `fileSize`, `icon`, `href`, `type`, `mimeType`, `imageUrl` e `target`. |

Quando il download prosegue e `href` è presente, il browser scarica il file con il nome indicato da `file-name`. Con `download="false"` lo apre nella destinazione `target`: nella stessa scheda per impostazione predefinita, in una nuova scheda con `_blank`. La rimozione è una richiesta: l’applicazione elimina la riga dopo aver confermato l’operazione.

```js
const file = document.querySelector('sf-file-preview');
file.onRemove(async (event) => {
  if (await api.deleteAttachment(event.detail.value.href)) file.remove();
});
file.onDownload((event) => {
  event.preventDefault();
  api.downloadAttachment(event.detail.value);
});
```

Nell’esempio il server simulato conferma la rimozione dopo mezzo secondo. La riga scompare solo dopo la conferma. Per il download la pagina intercetta la richiesta e mostra il nome del file.

:::example {id="smart-components/file-preview/remove" label="Rimozione dopo la conferma del server" preview=sandbox log="sf-file-preview-download sf-file-preview-detach" log_open=true}
:::

### Dati del file

`getValue()` restituisce gli stessi dati disponibili in `event.detail.value`.

## Accessibilità

- Quando contiene pulsanti, la riga è un gruppo (`role="group"`) identificato dal nome del file. Puoi sostituirlo con `aria-label`.
- I nomi accessibili contengono il nome del file: «Scarica Relazione.pdf» o «Rimuovi Relazione.pdf». Per modificarli usa `download-label` e `remove-label`. Per un file già salvato l’eliminazione richiede conferma.
- L’icona e la miniatura sono decorative. Il testo visibile identifica il file.
- Dopo aver rimosso la riga sposta il focus sul file adiacente o sul campo di selezione.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `file-name` | stringa | `File` | — | Nome visibile, nome accessibile e nome proposto per il download. |
| `file-size` | stringa | vuoto | — | Numero di byte, per esempio 2457600, che il core formatta nella lingua della pagina mostrando l’unità abbreviata e fornendo alle tecnologie assistive il nome per esteso. Il testo già formattato, per esempio «12 KB», rimane invariato. |
| `file-date` | stringa | vuoto | — | Data in formato ISO 8601 (per esempio 2026-11-12) o timestamp. Compare dopo il tipo e la dimensione, nel formato locale; l’anno viene aggiunto se diverso da quello corrente. In assenza del valore non compare alcuna data (C149 (7)). |
| `icon` | stringa | `description` | — | Nome di un’icona Material Symbols quando manca un’immagine. Il valore automatico dipende dal tipo MIME o dall’estensione (PDF, foglio di calcolo, presentazione o archivio). Per i tipi sconosciuti si usa description. |
| `href` | stringa | vuoto | — | URL del file. Il nome diventa un link che scarica il file oppure, con download disattivato, lo apre nella destinazione target. Se manca, il nome rimane testo e il pulsante di download non apre alcun file. |
| `kind` | stringa | `auto` | `auto`, `icon`, `image` | Sceglie un’icona, un’immagine o il tipo di anteprima più adatto. |
| `mime-type` | stringa | vuoto | — | Tipo MIME usato da kind="auto" per riconoscere le immagini. |
| `image-url` | stringa | vuoto | — | Miniatura fornita dal server: una foto, la prima pagina di un PDF o un fotogramma. Il componente non genera le anteprime PDF. Per un altro tipo di file mostra il relativo simbolo in un angolo; per i video mostra anche riproduzione e durata. Senza miniatura un’immagine usa il proprio href (C149 (4)). |
| `duration` | stringa | vuoto | — | Durata del video in secondi (84 diventa 1:24) o testo già formattato. Compare nell’angolo della miniatura (C149 (4)). |
| `surface` | booleano | falso | — | Rende la riga un blocco con sfondo di misura 3 (56 px su desktop, 52 px su telefono). |
| `appearance` | stringa | `row` | `row`, `chip`, `tile` | Con row il riquadro misura 48 px; il nome può occupare due righe, seguito da tipo, dimensione e data, con azioni alla fine. Con chip l’allegato è alto 48 px e largo fino a `--sf-f8` (288 px), con miniatura di 32 px, nome su una riga, tipo, dimensione e solo rimozione. Con tile l’immagine 4:3 è in alto e i dettagli sono accanto ai controlli sotto il nome. Per una cella usa compact (C149 (1)). |
| `download` | booleano | vero | — | Con true scarica il file nella stessa scheda con il nome di file-name. Con false apre il file in target e, in sua assenza, nella stessa scheda. |
| `target` | stringa | vuoto | — | Destinazione del link e dell’apertura con download disattivato. Vuoto indica la stessa scheda. Con _blank viene aperta una nuova scheda e il controllo mostra la relativa icona. |
| `actions` | booleano | vero | — | Mostra i pulsanti alla fine della riga, secondo download-action e remove-action. |
| `download-action` | booleano | vero | — | Mostra il comando di download. |
| `remove-action` | booleano | vero | — | Mostra il comando di rimozione. Per un allegato della bozza il pulsante × emette detach; la pagina rimuove l’allegato e può offrire un comando per ripristinarlo (C25). Per i file già salvati il cestino richiede conferma (C149 (8)). |
| `stored` | booleano | falso | — | Indica un file già salvato, per esempio in una raccolta. Il cestino propone «Eliminare “Relazione.pdf”?» e solo dopo la conferma emette detach con action delete. In sua assenza × richiede subito la rimozione (C149 (8), C25). |
| `disabled` | booleano | falso | — | Disattiva i controlli e conferisce alla riga l’aspetto disabilitato. |
| `state` | stringa | `ready` | `ready`, `uploading`, `error` | Con ready il file è disponibile: nome come link, dimensione e azioni. Con uploading il nome è testo, compare una barra con la percentuale indicata da value, oppure indeterminata, e aria-busy. La rimozione resta disponibile per annullare il caricamento; il download è nascosto. Con error compaiono «Non caricato», error-text, il comando «Riprova» (evento retry) e la rimozione. Sotto la misura del contenitore g2 il comando di nuovo tentativo presenta solo un’icona con nome accessibile e suggerimento (C81, C260). |
| `value` | numero | — | da 0 a 100 | Percentuale caricata tra 0 e 100. Senza valore la barra è indeterminata. |
| `error-text` | stringa | vuoto | — | Motivo dell’errore mostrato dopo «Non caricato:» quando state è error. |
| `download-label` | stringa | — | — | Nome accessibile del download. Il testo predefinito include il nome del file, per esempio «Scarica Relazione.pdf». |
| `remove-label` | stringa | — | — | Nome accessibile della rimozione. Il testo predefinito è «Rimuovi Relazione.pdf» o «Elimina Relazione.pdf» per un file salvato (C51, C149 (8)). |
| `compact` | booleano | falso | — | Mostra solo il riquadro con immagine o estensione, alto quanto una riga della tabella. |
| `aria-label` | stringa | vuoto | — | Nome accessibile personalizzato. Il nome generico italiano è «File». |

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
| `getValue()` | oggetto | Restituisce i dati e l’identificatore del file corrente. |
| `setOpen()` | oggetto | Metodo di compatibilità: le azioni restano visibili indipendentemente dal valore. |
| `toggleOpen()` | oggetto | Metodo di compatibilità: le azioni restano visibili indipendentemente dal valore. |
| `onDownload()` | oggetto | Registra un gestore per il download. |
| `onRemove()` | oggetto | Registra un gestore per la rimozione. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-file-preview-download` | `{ id: string, action: string, value: object }` | Alla richiesta di download. |
| `sf-file-preview-detach` | `{ id: string, action: string, value: object }` | Alla richiesta di rimozione o dopo la conferma dell’eliminazione di un file salvato. |
| `sf-file-preview-retry` | `{ id: string, action: string, value: object }` | Quando si attiva «Riprova» dopo un errore. L’applicazione ripete l’invio e aggiorna state. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-file-preview>`, contratto `smart.file-preview`, versione `1.6.1` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Il server riserva un blocco con `data-sf-skeleton="block"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il gruppo deve avere un’etichetta o un nome accessibile. Usa Tab per raggiungere i pulsanti e Invio o la barra spaziatrice per attivarli. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/file-preview` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-file-preview` |

## Vedi anche

- [Anteprima di un file con classi](/it/components/content/file-preview/) — la stessa riga in markup statico.
- [Caricamento di file](/it/smart/forms/file-upload/) — selezione e caricamento.
