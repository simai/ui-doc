---
title: "Testo formattato"
description: "Permette di scrivere titoli, elenchi, collegamenti e citazioni. Il valore restituito è HTML limitato a un insieme di elementi consentiti."
---

# Testo formattato

:badge[sf-input-rich]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

Il campo di testo formattato supporta paragrafi, titoli di livello 2–4, grassetto, corsivo, collegamenti, elenchi e citazioni. La barra degli strumenti consente anche di annullare e ripetere le modifiche. Il valore è HTML limitato agli elementi supportati. Per il testo semplice usa un [campo di testo multilinea](/it/smart/forms/textarea/).

L'editing di testo ricco è disponibile solo come componente smart.

## Esempio

:::example {id="smart-components/rich-text/overview" label="Testo della pagina"}
:::

## Markup

Assegna al campo un'etichetta e un nome di modulo.

```html
<sf-input-rich label="Testo della pagina" name="body"></sf-input-rich>
```

`label` è l’etichetta visibile. Se manca, assegna un nome accessibile con `aria-label`. `hint` compare sotto il campo, mentre `placeholder` è visibile finché il campo è vuoto. `value` contiene HTML con i soli tag consentiti.

### Aiuto accanto all’etichetta

`help` • [riferimento](#attributi)

`help` aggiunge dopo l’etichetta un «?» che apre una spiegazione facoltativa senza aumentare l’altezza della riga. Il nome del pulsante riprende l’etichetta, ad esempio «Altre informazioni: descrizione del prodotto». `hint` è il suggerimento sempre visibile sotto il campo.

:::example {id="smart-components/rich-text/help" label="Pulsante di aiuto accanto all’etichetta"}
:::

## Varianti

### Aspetto

Impostare da  `appearance`  a  `bordered`  per un bordo o  `filled`  per un riempimento tonale, come con un [area di testo ](/it/smart/forms/textarea/) .

:::example {id="smart-components/rich-text/appearance" label="Tipi"}
:::

### Dimensione

`size` sceglie il livello dimensionale dei campi del modulo: `1/2`, `1` o `2`. La barra cresce insieme al campo. Pulsanti e icone usano il livello immediatamente inferiore al campo e risultano più grandi con `2` che con `1/2`.

:::example {id="smart-components/rich-text/sizes" label="Dimensioni"}
:::

### Altezza

`rows` indica il numero minimo di righe visibili (6 in modo predefinito). Il campo cresce con il testo fino al massimo indicato da `max-rows`, poi il contenuto scorre all’interno.

:::example {id="smart-components/rich-text/rows" label="Altezza"}
:::

### Lunghezza del testo

`maxlength`, `counter` • [riferimento](#attributi)

Come nel [campo di testo multilinea](/it/smart/forms/textarea/#lunghezza-del-testo), il conteggio dei caratteri compare dall’80% del limite. Oltre il limite, contatore e bordo assumono il colore di errore e il modulo non può essere inviato. Il testo rimane integrale e i tag sono esclusi dal conteggio. `counter` rende sempre visibile il contatore.

:::example {id="smart-components/rich-text/counter" label="Riepilogo con un numero di caratteri"}
:::

## Stati

### Errore

 `required`  richiede testo non vuoto.  `invalid`  e  `error-message`  mostrano un errore sotto il campo.

:::example {id="smart-components/rich-text/state-error" label="Errore"}
:::

### Sola lettura

 `readonly`  mantiene il testo leggibile e selezionabile e disabilita la barra degli strumenti. Il valore viene inviato con il modulo.

:::example {id="smart-components/rich-text/state-readonly" label="Sola lettura"}
:::

### Non disponibile

 `disabled`  disabilita l'intero campo ed esclude l'invio del modulo.

:::example {id="smart-components/rich-text/state-disabled" label="Campo disabilitato"}
:::

## Comportamento

### Valore

Significato della stringa HTML delle etichette `p`, `h2`, `h3`, `h4`, `strong`, `em`, `a`, `ul`, `ol`, `li`, `blockquote` e `br`.

- Un collegamento conserva solo `href`, con un indirizzo `https:`, `mailto:`, `tel:` o un percorso del sito (`/ru/guide/`). Altri indirizzi vengono rimossi lasciando il testo.
- Gli altri tag vengono rimossi conservando il testo. `script`, `style` ed elementi simili vengono eliminati insieme al contenuto. `b` e `i` vengono convertiti in `strong` e `em`.
- Il testo fuori dal blocco entra in `p`. Un campo vuoto dà una riga vuota, non `<p></p>`.
- Anche il valore iniziale ricevuto dal server viene filtrato. Il campo mostra solo il markup consentito.

Il server deve comunque verificare il valore al salvataggio. Il filtro nel browser protegge chi visualizza il campo e da solo non garantisce l’integrità dei dati salvati.

:::example {id="smart-components/rich-text/cleaning" label="Sanificazione del valore"}
:::

### Barra degli strumenti e tastiera

La barra si trova sopra il testo. Include paragrafo, titoli di livello 2–4, grassetto, corsivo, collegamento, elenco puntato, elenco numerato, citazione, annulla e ripeti. I pulsanti correlati sono ravvicinati e un separatore sottile divide i gruppi. Usano un livello dimensionale inferiore al campo.

Scorrendo un testo lungo, la barra rimane sul bordo superiore dell’area visibile del campo. Se la pagina ha un’intestazione fissa, imposta il margine superiore con `--sf-rich-text-sticky-top`. Prova a scorrere il testo dell’esempio.

:::example {id="smart-components/rich-text/toolbar" label="Barra degli strumenti in alto mentre scorri"}
:::

| Azione | Su Mac | Nei sistemi altri |
| :--- | :--- | :--- |
| Prestito | ⌘ B | Ctrl B |
| Corsivo | ⌘ I | Ctrl I |
| Collegamento | ⌘ K | Ctrl K |
| Annulla | ⌘ Z | Ctrl Z |
| Riprova | ⇧ ⌘ Z | Ctrl Shift Z o Ctrl Y |

Il collegamento si modifica in una piccola finestra con il campo dell’indirizzo. Sotto, allineati a sinistra, compaiono prima «Applica» e poi «Rimuovi collegamento». Invio applica l’indirizzo ed Esc chiude la finestra.

Il filtro si applica anche ai contenuti incollati o trascinati. Dai documenti Word e dalle pagine web mantiene solo la formattazione consentita. Nel testo semplice le righe vuote separano i paragrafi. Copia un paragrafo di questa pagina nel [campo di esempio](#esempio): il collegamento rimane, colori e caratteri vengono rimossi.

### Barra degli strumenti stretta

`overflow` • valore predefinito `more` • [riferimento](#attributi)

Se lo spazio non basta, `more` mantiene una sola riga e sposta gruppi interi con i separatori nel menu finale «Altro»: prima annulla e ripeti, poi elenchi e citazione. Livelli del testo, grassetto, corsivo e collegamento rimangono sulla barra. `overflow="wrap"` consente ai gruppi di andare a capo.

:::example {id="smart-components/rich-text/overflow" label="Restringi il campo con Altro o avvolgimento"}
:::

### Valore nel modulo ed eventi

Il modulo invia il valore con il nome indicato da `name`. `form.reset()` ripristina il valore iniziale.

- `input` viene emesso dopo il filtraggio, una volta per ogni modifica tramite tastiera, incolla, pulsante della barra, annulla o ripeti;
- `change` viene emesso se il valore è cambiato e il focus esce dall’intero componente. Gli spostamenti tra barra, campo del collegamento e testo sono interni;
- Le modifiche programmatiche, i reset dei moduli e il ripristino del browser non inviano eventi.

```js
const field = document.querySelector('sf-input-rich[name="body"]');
field.addEventListener('change', () => save(field.value));
```

## Utilizzo

### Articolo di notizie

L’esempio presenta una notizia con un normale campo per il titolo e il testo formattato per il corpo. Modifica il testo e premi «Pubblica»: il registro sotto l’esempio mostra l’HTML inviato con il modulo.

:::example {id="smart-components/rich-text/news" label="Articolo di notizie" preview=sandbox log_console=true log_open=false}
:::

## Accessibilità

- Fornire un visibile  `label` , o assegnare un nome al campo con  `aria-label` .
- La barra occupa un’unica tappa di `Tab`. Le frecce, `Home` e `End` spostano il focus tra i pulsanti; il successivo `Tab` porta al testo. Nel testo `Tab` esce dal campo senza inserire una tabulazione.
- I pulsanti di formattazione espongono lo stato tramite `aria-pressed`. Un comando non applicabile, come un titolo all’interno di un elenco, rimane raggiungibile ed è contrassegnato con `aria-disabled`.
- Testo e pulsanti incontrano almeno il contrasto AA sia in temi chiari che scuri.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Livello dimensionale del campo, come per sf-input (1/3, 1/2, 1, 2, 3). Bordo, spaziatura e testo condividono lo stesso livello. I pulsanti della barra usano quello inferiore, con minimo 1/3. |
| `appearance` | stringa | `bordered` | `bordered`, `filled` | Tipo di campo: Un blocco con cornice o riempimento , è lo stesso tipo di campo multilinea. |
| `overflow` | stringa | `more` | `more`, `wrap` | Comportamento della barra quando manca spazio (C155). `more`, predefinito, mantiene una sola riga e sposta interi gruppi con separatore nel menu finale ⋯ «Altro»: prima annulla e ripeti, poi elenchi e citazione. Livelli del testo, grassetto, corsivo e collegamento rimangono visibili. `wrap` consente il ritorno a capo. |
| `label` | stringa | vuoto | — | Il nome visibile del campo; chiama la zona di modifica. Senza di esso, il nome dà aria-label Tega. |
| `required` | sì/no | no | — | Il modulo non viene inviato fino a quando il valore è vuoto (value-missing). |
| `placeholder` | stringa | vuoto | — | Mostra fino a quando non c'è testo nel campo; si pronuncia come aria-placeholder. |
| `hint` | stringa | vuoto | — | Una linea sotto il campo; descrive l'area di revisione. |
| `help` | stringa | vuoto | — | Spiegazione disponibile tramite il pulsante «?» (sf-help-mark, variante C133) dopo l’etichetta (C153 (8)). Come l’etichetta, il pulsante usa un livello inferiore al valore e mantiene l’altezza della riga. Il suo nome indica l’argomento, ad esempio «Altre informazioni: quantità». Se il valore è vuoto il pulsante non compare. |
| `name` | stringa | vuoto | — | Un nome che significa uniforme. |
| `rows` | numero | `6` | — | Il numero di righe nell'area testo è minore; aumenta insieme al testo. |
| `max-rows` | numero | — | — | Numero massimo di righe prima dello scorrimento interno. Se omesso non c’è limite. Un valore inferiore a rows equivale a rows. |
| `maxlength` | numero | — | — | Numero massimo di caratteri del testo, esclusi i tag (regola di sf-input-textarea). Il contatore compare all’80% del limite. Oltre il limite, il bordo e il contatore assumono il colore di errore, il campo diventa non valido (too-long) e l’invio viene bloccato. Il testo non viene troncato. Se omesso non ci sono né limite né contatore. |
| `counter` | sì/no | no | — | Con maxlength: il contatore viene visualizzato sempre, non solo dall'80% del limite. |
| `disabled` | sì/no | no | — | Impedisce modifica, focus e invio del valore. Un fieldset disabilitato ha lo stesso effetto. |
| `readonly` | sì/no | no | — | Il testo viene letto e selezionato, ma non cambia; il pannello è disattivato, il valore viene inviato con il modulo. |
| `invalid` | sì/no | no | — | Decisione della pagina: tipo di errore e aria-invalid sotto il campo __ error-message. |
| `error-message` | stringa | vuoto | — | Si mostra invece di una traccia mentre il campo si sbaglia. |
| `value` | stringa | vuoto | — | HTML ammesso: p, h2, h3, h4, strong, em, a[href], ul, ol, li, blockquote, br. href accetta solo https:, mailto:, tel: o un percorso del sito. Il markup viene filtrato all’assegnazione e alla modifica. Senza testo il valore è una stringa vuota. |
| `aria-label` | stringa | vuoto | — | Il nome di campo disponibile senza firma visibile; si riferisce all'area di ingresso. La firma visibile è più importante. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `template` | stringa | `default` | — | Nome del template di rendering. `default` è quello integrato. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento generato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento generato, ad esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento con lo stesso nome in camelCase. Ad esempio `icon-start` diventa `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Valore restituito | Effetto |
| :--- | :--- | :--- |
| `runCommand(command: string)` | sì/no | Esegue il comando sulla selezione corrente: paragraph, heading-2, heading-3, heading-4, bold, italic, link (apre il campo dell’indirizzo), bulleted-list, numbered-list, quote, undo, redo. Il risultato viene filtrato, registrato nella cronologia e notificato tramite input. Restituisce un booleano che indica se il comando è stato eseguito (false se il campo è disabilitato o di sola lettura). |
| `undo()` | sì/no | Restituisce uno stato libero e segnala input; false se non c'è nulla da cancellare. |
| `redo()` | sì/no | Passa in uno stato di pulizia davanti e segnala input; falso se non c'è nulla da ripetere. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `input` | `null` | Il testo è cambiato tramite digitazione, incolla, trascinamento, comando della barra, annulla o ripeti. Un evento per modifica. |
| `change` | `null` | Il valore è accettato: l'uomo ha lasciato il campo, cambiando il testo. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-input-rich>`, contratto `smart.input-rich` versione `1.11.1` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Durante il caricamento compare un segnaposto a blocco. Il server imposta `data-sf-skeleton="block"`. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il lettore di schermo annuncia un campo di testo. Assegna un’etichetta o `aria-label`. `Tab` porta alla barra (un’unica tappa), poi al testo e infine fuori dal campo. `←`, `→`, `Home` e `End` spostano il focus tra i pulsanti. `Ctrl/Cmd+B` e `Ctrl/Cmd+I` attivano e disattivano grassetto e corsivo; `Ctrl/Cmd+K` apre il campo dell’indirizzo. `Ctrl/Cmd+Z` annulla, `Ctrl/Cmd+Shift+Z` e `Ctrl/Cmd+Y` ripetono. Nel campo del collegamento `Enter` applica l’indirizzo e `Esc` chiude. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-rich` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-rich` |

## Vedi anche

- [Area testo ](/it/smart/forms/textarea/)  per testo normale.
