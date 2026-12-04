---
title: "Campi dei moduli"
description: "I campi dei moduli costituiscono la famiglia di componenti più ampia e condividono struttura e regole."
---

# Campi dei moduli

I campi dei moduli costituiscono la famiglia di componenti più ampia e condividono struttura e regole. Questa pagina descrive le parti di un campo, i collegamenti fra etichetta, controllo e messaggio, gli errori, l’aspetto, le dimensioni e i gruppi.

## Parti di un campo

Oltre a `<input>`, un campo comprende più parti con funzioni distinte:

| Parte | Classe | Funzione |
|:---|:---|:---|
| Contenitore | `label.sf-input` | Associa l’etichetta al controllo e mostra lo stato dell’intero campo |
| Etichetta | `sf-input-label` > `sf-input-text` | Nome visibile del campo |
| Indicatore di obbligatorietà | `sf-input-required` | Asterisco escluso dal nome accessibile, ricavato da `sf-input-text`. L’obbligatorietà è comunicata da `required` |
| Area di immissione | `sf-input-field` | Bordo, riempimento e anello di focus. Contiene icona, controllo e testo sulla destra |
| Controllo | `<input>` nativo | Nome, valore, tipo, focus, convalida, invio e ripristino |
| Messaggio | `sf-input-hint-text-wrap` | Suggerimento o messaggio di errore |

Il campo multilinea, l’elenco a discesa, il campo telefono e il contatore hanno le stesse parti con le stesse funzioni. Caselle di controllo, interruttori e pulsanti di opzione comprendono indicatore, etichetta e descrizione facoltativa. La casella di controllo usa `sf-checkbox-box`, `sf-checkbox-label` e `sf-checkbox-description`. Per gli altri controlli i nomi derivano dalla rispettiva radice, come `sf-radio-button-box`, `sf-radio-button-description` e `sf-switch-description`.

**Il controllo nativo gestisce il valore.** Il browser si occupa del valore, della convalida, dell’invio e del ripristino del modulo. Il componente ne cura la presentazione.

## Nome, etichetta e suggerimento

Ciascuno ha uno scopo distinto:

- `name` è il nome usato per inviare i dati.
- L’etichetta identifica il campo per l’utente e per le tecnologie assistive.
- Il suggerimento indica il formato o le conseguenze dell’immissione.

Il segnaposto può mostrare un breve esempio del formato ma **non sostituisce l’etichetta**: scompare durante la digitazione. In un pannello compatto puoi nascondere visivamente l’etichetta, mantenendola nell’albero di accessibilità.

Lo script del campo assegna un ID al controllo e collega l’etichetta con `aria-labelledby`, salvo che l’autore abbia già definito un nome accessibile. Collega il messaggio con `aria-describedby` e in caso di errore imposta `aria-invalid` e `aria-errormessage`. All’autore basta fornire la struttura corretta.

## Errore

Assegna la classe `error` al contenitore e al controllo. Inserisci il messaggio nella parte che ospita il suggerimento e contrassegnalo come errore. Lo script del campo imposta `aria-invalid`, `aria-describedby` e `aria-errormessage`:

```html
<label class="sf-input sf-input--size-1 sf-input--bordered error flex flex-col">
  <span class="sf-input-label flex"><span class="sf-input-text">Codice del progetto</span></span>
  <span class="sf-input-field items-cross-center transition flex">
    <input class="error" type="text" value="demo space">
  </span>
  <span class="sf-input-hint-text-wrap" data-field-message="error">Usa lettere latine senza spazi</span>
</label>
```

Da codice usa `SF.Input.setState(elemento, {invalid: true, errorMessage: '…'})` (puoi usare `error` come sinonimo di `invalid`). La funzione aggiorna classi e collegamenti. Per cancellare l’errore passa `{invalid: false, errorMessage: 'testo del suggerimento'}`, con una stringa vuota se non c’è un suggerimento. Passare soltanto `invalid: false` rimuove le classi e `aria-invalid` ma lascia il testo del messaggio.

## Aspetto e dimensioni dei campi

I campi hanno due aspetti: `bordered` (con bordo) e `filled` (con riempimento tonale). Quando riceve il focus, un campo pieno assume l’aspetto con bordo per indicare che si può scrivere al suo interno. I campi in errore, disabilitati o di sola lettura conservano il loro aspetto.

Tutti i campi usano gli stessi tre livelli (`1/2`, `1`, `2`) e la stessa geometria. Campi di testo, campi multilinea, elenchi a discesa e campi telefono della stessa dimensione hanno i margini allineati nella colonna. L’elenco aperto si allinea al proprio campo ([Una scala dimensionale comune a tutti i componenti](/it/guide/components/settings/#una-scala-dimensionale-comune-a-tutti-i-componenti) e [Spaziatura interna del controllo e assi comuni](/it/guide/size-and-type/spacing/#spaziatura-interna-e-assi-comuni-dei-controlli)). L’indicatore di caselle di controllo, pulsanti di opzione e interruttori è centrato sulla prima riga dell’etichetta.

## Gruppi ed evento di modifica

Raggruppa le caselle di controllo e i pulsanti di opzione correlati in un `<fieldset>` con una `<legend>`, perché il gruppo abbia un nome accessibile. Un controllo di base segnala la modifica del valore tramite l’evento nativo `change`, che risale dall’`<input>`. I componenti smart usano lo stesso evento: per caselle, pulsanti di opzione, interruttori e campi di testo risale dal controllo nativo interno; per elenchi a discesa, selettori di data e gruppi di pulsanti viene emesso sul tag stesso. Impostare un valore da codice non genera `change`.

## Un modulo completo

Nel modulo di registrazione dell’esempio ci sono tre campi, una casella di controllo e un pulsante di invio, tutti di livello `1`. Campi e pulsante hanno la stessa altezza e i margini allineati. Anche l’indicatore della casella parte dallo stesso margine. Come negli altri moduli, fra i campi si usa `gap-1` (`--sf-space-1`) e prima del pulsante `gap-3` (`--sf-space-3`). La classe `measure` limita la colonna a circa 65 caratteri affinché i campi non si allarghino quanto l’intero schermo ([Lunghezza della riga](/it/utilities/typography/text-max-width/)).

L’attributo `novalidate` disattiva i messaggi a comparsa del browser. I vincoli `required`, `type`, `minlength` e `pattern` continuano a determinare la validità del valore, che lo script verifica con `checkValidity()`. Il campo mostra i messaggi in `sf-input-hint-text-wrap`, accanto al suggerimento. Prova a inviare il modulo vuoto o a lasciare un campo senza compilarlo. Le schede della demo contengono markup e script. Il modulo mostra l’esito in pagina e non invia i dati.

:::example {id="guide/form-fields/signup" label="Modulo di registrazione" preview=sandbox}
:::

Sequenza delle operazioni:

1. Finché l’utente non lascia il campo, non compaiono errori. La convalida avviene all’uscita dal campo (`blur`) e all’invio.
2. All’invio vengono verificati tutti i campi. Se ci sono errori, il modulo annulla l’invio e sposta il focus sul **primo campo non valido**: lo screen reader ne legge etichetta e messaggio e chi usa la tastiera può correggerlo subito.
3. Il campo corretto recupera il suggerimento originario, salvato prima del primo errore e poi passato in `errorMessage`.
4. L’applicazione gestisce anche la convalida sul server e mostra la risposta sul campo interessato con `SF.Input.setState`. Quando il server restituisce una pagina già in errore, `sf-input-hint-text-wrap` contiene il messaggio di errore. In questo caso l’applicazione salva il suggerimento in `data-hint` sul contenitore `sf-input`, da cui lo script lo ripristina dopo la correzione. Lo script imposta `aria-invalid` e `aria-errormessage` al caricamento. Aggiungi `aria-invalid` al markup del server se la pagina deve funzionare anche senza JavaScript.
5. L’asterisco dell’etichetta è nascosto allo screen reader con `aria-hidden`. L’attributo `required` comunica l’obbligatorietà. Prima del primo campo spiega il simbolo a chi lo vede: `<p class="text-1/2 color-on-surface-variant">I campi contrassegnati con * sono obbligatori</p>`.
6. La casella del consenso richiede `required` sul suo `input`. Né `SF.Input` né `SF.Checkbox.setState` impostano il testo di errore della casella. Lo script del modulo aggiunge la classe `error` a `sf-checkbox`, `aria-invalid="true"` all’`input` e il testo a `sf-checkbox-description`, collegato da `aria-describedby`. Rimuove queste indicazioni quando l’utente seleziona la casella. Vedi [Casella di controllo in errore](/it/components/forms/checkbox/#errore).
7. In un modulo dentro `sf-modal` i campi sono copie che un nuovo rendering può sostituire ([Gli slot sono visualizzati come copie](/it/smart/overlays/modal/#come-vengono-riprodotti-gli-slot)). Conserva quindi i suggerimenti in base al `name` del campo e cerca nuovamente gli elementi a ogni verifica.

**Vedi anche:** [Una scala dimensionale comune a tutti i componenti](/it/guide/components/settings/#una-scala-dimensionale-comune-a-tutti-i-componenti), [Stati](/it/guide/components/states/), [Accessibilità del componente e responsabilità dell’autore](/it/guide/components/surfaces-and-accessibility/#accessibilità-del-componente-e-responsabilità-dell-autore) e [Spaziatura interna del controllo e assi comuni](/it/guide/size-and-type/spacing/#spaziatura-interna-e-assi-comuni-dei-controlli).
