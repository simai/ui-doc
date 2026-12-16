---
title: "Caricamento dei file con avanzamento"
description: "Aggiungi file, traccia ogni caricamento, riprova errori e sposta grandi lotti in un pannello angolari in modo che gli utenti possano continuare a lavorare."
---

# Caricamento dei file con avanzamento

Quando si allegano documenti o foto a una notizia, a un messaggio o a un’email, mostra l’avanzamento di ciascun file. Spiega subito perché un file viene rifiutato e permetti di riprovare un trasferimento fallito. Con più di dieci file o un’attesa prevista oltre 30 secondi, riunisci le righe in un pannello nell’angolo dello schermo, così l’utente può continuare a lavorare.

## Esempio

Scegli uno scenario o aggiungi i tuoi file per simulare un caricamento. Batch con più di dieci file o una durata stimata di oltre 30 secondi si spostano in un pannello angolari.

:::example {id="recipes/file-upload-progress/overview" label="Documenti per una notizia" preview=sandbox log="sf-file-upload-rejected sf-file-upload-retry sf-file-upload-detach sf-progress-run-cancel sf-progress-run-minimize sf-progress-run-retry" log_console=true log_open=false}
:::

## Quando usarla

| Scenario | Uso |
|:---|:---|
| Allegare file a un record, e-mail o messaggio | Questa ricetta |
| Fino a dieci file e un tempo di caricamento inferiore a 30 secondi | Righe sul campo, ognuna con i propri progressi |
| Più di dieci file o un tempo di caricamento in 30 secondi | Riduci le righe in un unico pannello ad angolo |
| Un’immagine per un record | Campo immagine singola |
| Importazione con elaborazione lato server, ad esempio un foglio di calcolo o un archivio sito | [Operazione di lunga durata](/it/recipes/progress/long-job/) |
| Caricamento non assistito, ad esempio la sincronizzazione | Barra di stato o centro notifiche |

## Stati

:::example {id="recipes/file-upload-progress/states" label="Stati" preview=sandbox}
:::

## Sul telefono

Sui telefoni, tenere premuto Scegli file disponibili senza trascinamento. Il pannello angolari diventa un pannello quasi a larghezza intera in basso. Apri lo schermo intero di esempio e seleziona una finestra del telefono.

:::example {id="recipes/file-upload-progress/phone" label="Telefono" preview=sandbox}
:::

## Densità

In un'interfaccia di amministrazione, utilizzare `data-sf-density="compact"` sulla radice dello schermo per ridurre la zona di caricamento, le righe e le barre di avanzamento di un passaggio di dimensioni.

:::example {id="recipes/file-upload-progress/density" label="Densità" preview=sandbox}
:::

## Messaggi

| Situazione | Uso | Evitare |
|:---|:---|:---|
| Tipo non supportato | «estimate.zip: Questo tipo di file non è supportato. Scegliere PDF, DOCX, XLSX, JPG o PNG. | «Tipo di file non valido» |
| File troppo grande | «video.mov: 340 MB superano il limite di 20 MB. | «File troppo grande» |
| Caricamento interrotto | «Connessione persa al 62%» · Riprova | «Errore di upload (ERR_NETWORK)» |
| Risultato Lotto | «46 di 48 file caricati. Due file non sono riusciti a caricare». · Riprova | «Completato da errori» |

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Zona di caduta e formati accettati | [Carica file](/it/smart/forms/file-upload/) | `formats`, `accept`, `max-size`, `multiple` |
| File di riga con l’icona del tipo, nome, dimensione e progresso | [Carica file](/it/smart/forms/file-upload/) | `items[]`: `state: 'process'`, `progress` |
| Mostra un rifiuto sotto il campo. Per un caricamento non riuscito, mostra il motivo e riprova nella sua riga. | [Carica file](/it/smart/forms/file-upload/) | Evento `sf-file-upload-rejected`, `state: 'error'`, `errorMessage`, `retryText` |
| Pannello angolare con «N di M», tempo rimanente, Annulla e Minimizza | [Progresso dell’operazione](/it/smart/feedback/progress-run/) | `look="notice"`, `total`, `value`, `remaining`, `cancelable`, `minimizable`. La pagina sceglie il posizionamento dell'angolo. |
| Quando spostarsi all’angolo | Pagina | Più di 10 file o una stima in 30 secondi |
| Allegamento in un messaggio con un anello di avanzamento accanto al suo nome | [Anello di avanzamento](/it/smart/feedback/progress-ring/) | `size="1/3"`, `value`, `label` |
| Breve messaggio «File caricati» dopo il completamento del batch | [`SF.notify`](/it/guide/functions/actions/notify/) | `status: 'success'`. Se alcuni caricamenti falliscono, mantenere il risultato nel pannello fino a quando non viene respinto. |

## Accessibilità

- La zona di rilascio è un pulsante di selezione dei file etichettato con i formati accettati. Entra e apri Spazio il selettore dei file.
- Annuncia il nome, le dimensioni e i progressi di ogni file insieme. Esponi i progressi come barra di avanzamento con un valore.
- Assegna ad ogni riga non riuscita il proprio messaggio di errore. Includi il nome del file nel nome accessibile del pulsante Riprova.
- Tieni la messa a fuoco in posizione quando appare il pannello degli angoli. Annuncia il completamento, ad esempio «48 file caricati».
- Ordine della tastiera: drop zone → file righe (Rimuovi, Riprova) → pannello nell’angolo (minimizza, cancella).

## Linee guida

- ** Spiegare i guasti nella riga del file. ** Mostra «banner.jpg: Connessione persa al 62% «con Retry accanto ad esso.
- ** Tenere i lotti di grandi dimensioni fuori strada.** Per più di dieci file o più di 30 secondi, utilizzare un singolo pannello ad angolo invece di lasciare decine di righe nel modulo.
- **Rilascia automaticamente il successo.** Un breve messaggio «File caricati» può scomparire. Mantenere un risultato con errori visibili fino a quando non viene respinto.

## Blocco per l’IA

```html
<!-- Ricetta «Caricamento dei file con avanzamento» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Usa sf-file-upload multiple con formats, accept e max-size. In items[] usa righe {id, name, fileSize, state: process|done|error, progress, errorMessage, retryText: 'Riprova'}.
2. Il caricamento compete all’applicazione o al server. Indica la causa nella riga del file, ad esempio «Connessione persa al 62%». Riprova su sf-file-upload-retry.
3. Oltre dieci file o trenta secondi stimati, nascondi le righe e riunisci il gruppo in un pannello nell’angolo con sf-progress-run look="notice", total, value, remaining, cancelable e minimizable. Per un errore parziale usa run-state="partial", result-text, errors e retryable.
4. In caso di successo chiama SF.notify({status: 'success', title: 'File caricati'}).
5. Per un allegato a un messaggio, metti sf-progress-ring size="1/3" vicino al nome del file. -->
<sf-file-upload id="files" multiple max-size="20971520" link-text="Scegli file" text="oppure trascinali qui"
  formats="PDF, DOCX, XLSX, JPG o PNG, fino a 20 MB" accept=".pdf,.docx,.xlsx,.jpg,.jpeg,.png"></sf-file-upload>
<div class="upload-corner" hidden><sf-progress-run look="notice" label="Caricamento foto" unit="file" cancelable minimizable></sf-progress-run></div>
<script type="module">
  const files = document.querySelector('#files');
  const toCorner = (list) => list.length > 10 || list.reduce((sum, file) => sum + file.size, 0) / speed() > 30;
  files.uploader = async (file, {signal, onProgress}) => {
    const answer = await upload('/api/files', file, {signal, onProgress});
    return {value: answer.id, href: answer.url};
  };
  files.addEventListener('sf-file-upload-finished', () => SF.notify({status: 'success', title: 'File caricati'}));
</script>
```

## Dove si usa

- Larena registra e la sezione File.
- Messaggi di chat SIMAI Pro, con un anello di avanzamento accanto all’allegato.
- Attacchi email.

## Note di implementazione

La pagina decide quando far collassare le righe di file in un pannello angolari, come mostrato nell’esempio. Il campo del file stesso non gestisce tale transizione.

## Vedi anche

- [Carica file](/it/smart/forms/file-upload/) per il componente.
- [Operazione di lunga durata](/it/recipes/progress/long-job/) per le importazioni e altri lavori lato server.
- [Prima pittura](/it/recipes/progress/first-paint/)
