---
title: "Area di testo"
description: "Accetta più righe di testo, come commenti, descrizioni e recensioni, con etichetta, suggerimento e messaggio di errore."
---

# Area di testo

:badge[sf-input-textarea]{variant=outline scheme=on-surface size=1/2} :badge[1.14.0]{variant=outline scheme=on-surface size=1/2}

Il campo multilinea accetta testo libero su più righe, ad esempio commenti, descrizioni di attività, recensioni e messaggi. Etichetta, suggerimento e messaggio di errore funzionano come nel [campo di testo](/it/smart/forms/inputs/).

Per markup statico senza JavaScript, vedere [Area di testo basata su classi ](/it/components/forms/textarea/) .

## Esempio

Compila la richiesta e premi «Invia». Una descrizione troppo breve genera un errore. Aggiungi altro testo ed esci dal campo per rimuoverlo. Il registro sotto l’esempio mostra gli eventi e i valori inviati.

:::example {id="smart-components/textarea/overview" label="Richiesta" preview=sandbox log_console=true log_open=false}
:::

Assegna al campo un'etichetta e un nome di modulo.

```html
<sf-input-textarea label="Cos'e' successo?" name="details" rows="4"></sf-input-textarea>
```

## Quando usarlo

- ** Testo libero di più righe**: commento, descrizione, ritiro, lettera di spedizione.
- **Barra di composizione di un messaggio** che cresce con il testo: usa la variante `flush` nel contenitore della barra. Vedi [Composizione dei messaggi](#compositore-di-messaggi).

## Quando scegliere un altro componente

- ** Valore su una riga**: nome, posta, tema ï [Stampa di testo](/it/smart/forms/inputs/).
- **Testo con intestazioni, elenchi e collegamenti.** Usa [Ricco testo ](/it/smart/forms/rich-text/) .

## Operazioni frequenti

### Aiuto accanto all’etichetta

`help` • [riferimento](#attributi)

`help` aggiunge dopo l’etichetta un «?» per aprire una spiegazione facoltativa, senza aumentare l’altezza della riga. Il nome accessibile riprende l’etichetta, ad esempio «Altre informazioni: nota per il corriere». `hint` è il suggerimento sempre visibile sotto il campo.

:::example {id="smart-components/textarea/help" label="Pulsante di aiuto accanto all’etichetta"}
:::

### Lunghezza del testo

`maxlength`, `counter`, `minlength` • [riferimento](#attributi)

Con `maxlength` il contatore compare quando il testo raggiunge l’80% del limite. Oltre il limite, contatore e bordo assumono il colore di errore e il modulo non può essere inviato. Il testo rimane integrale e la persona sceglie cosa togliere. `counter` mantiene il contatore sempre visibile. Anche un testo più breve di `minlength` impedisce l’invio. Indica il limite nel suggerimento, come nell’[esempio](#esempio), così è noto prima di un errore.

:::example {id="smart-components/textarea/counter" label="Conteggio caratteri"}
:::

### Altezza automatica

`auto-grow`, `min-rows`, `max-rows` • valore predefinito da `3` a `10` righe • [riferimento](#attributi)

Il campo cresce insieme al testo da tre a dieci righe, poi scorre internamente. Si riduce quando elimini il testo. Usa `min-rows` e `max-rows` per cambiare i limiti. Prova a digitare più righe nel primo campo.

:::example {id="smart-components/textarea/auto-grow" label="Altezza automatica" preview=inline}
:::

Una riga ha la stessa altezza di un campo di testo o pulsante della stessa dimensione. `Enter` inserisce una nuova riga. L’invio con `Enter` è una funzione della chat.

### Codice e testo tecnico

`spell-check`, `wrap` • [riferimento](#attributi)

Per codice, indirizzi e file di configurazione disattiva il controllo ortografico con `spell-check="false"`. `wrap="hard"` include nell’invio anche le interruzioni generate a schermo dalla larghezza del campo.

:::example {id="smart-components/textarea/code" label="File di configurazione senza controllo ortografico"}
:::

### Compositore di messaggi

`appearance="flush"` • [riferimento](#attributi)

Il campo senza bordo può condividere il contenitore con un pulsante di invio. Il contenitore disegna bordo, sfondo e indicatore di focus. Il campo occupa tutta la larghezza disponibile e cresce con il testo.

:::example {id="smart-components/textarea/flush" label="Riga di inserimento del messaggio"}
:::

L’esempio usa il markup della pagina: un contenitore flessibile per il campo e il pulsante a fianco. Il contenitore evidenzia il focus quando un elemento interno è attivo. Il campo non disegna un secondo indicatore. Assegna il nome con `label` o `aria-label`, come nell’esempio.

### Valore ereditato

`inherited-value`, `inherited-text`, `reset-label` • [riferimento](#attributi)

Il testo ereditato viene usato finché manca un valore esplicito, ad esempio per una didascalia del sito o della sezione superiore. Nel campo vuoto appare nel colore del suggerimento, con l’indicazione «ereditato», e non viene inviato. Inserisci una didascalia e premi il pulsante di ripristino per tornare a quella ereditata.

:::example {id="smart-components/textarea/inherited" label="Etichetta" preview=sandbox log_console=true log_open=false}
:::

## Aspetto

### Aspetto

`appearance` • valore predefinito `bordered` • [riferimento](#attributi)

Il campo con bordo è la variante predefinita. Riserva lo sfondo pieno a ricerche e filtri sopra una tabella. Consulta [Moduli: sfondi e raggruppamento](/it/guide/colour/forms/#quale-campo-usare).

:::example {id="smart-components/textarea/appearance" label="Tipi" preview=inline}
:::

| Valore | Quando usarlo |
| :--- | :--- |
| `bordered` | Qualsiasi forma, ovunque, della vista predefinita |
| `filled` | Solo ricerca e filtri su una tabella o lista vuota; non mescolano una cornice in una forma unica |
| `flush` | campo all'interno del blocco, ad esempio [linee di input del messaggio](#compositore-di-messaggi) |

### Dimensione

`size` • valore predefinito `1` • [riferimento](#attributi)

Corrispondere alle dimensioni degli altri campi modulo. L'spaziatura interna e il testo corrispondono a un campo di testo della stessa dimensione.

:::example {id="smart-components/textarea/sizes" label="Dimensioni" preview=inline}
:::

### Altezza

`rows` • valore predefinito `3` • [riferimento](#attributi)

`rows` senza `auto-grow` imposta un’altezza fissa, ad esempio due righe per un testo breve o sei per uno esteso. Il testo più lungo scorre all’interno. `resize` aggiunge una maniglia per il ridimensionamento verticale, nascosta sui dispositivi touch.

:::example {id="smart-components/textarea/rows" label="Due e sei righe" preview=inline}
:::

## Stati

### Non disponibile

`disabled` • [riferimento](#attributi)

Un campo disabilitato non può essere modificato e viene omesso dalle presentazioni dei moduli.

:::example {id="smart-components/textarea/state-disabled" label="Campo disabilitato"}
:::

### Sola lettura

`readonly` • [riferimento](#attributi)

Gli utenti possono selezionare e copiare il testo di sola lettura, e viene inviato con il modulo.

:::example {id="smart-components/textarea/state-readonly" label="Sola lettura"}
:::

### Errore

`invalid`, `error-message` • [riferimento](#attributi)

Un errore sostituisce il suggerimento con un messaggio associato al campo. Spetta alla pagina impostarlo e rimuoverlo, come nell’[esempio](#esempio).

:::example {id="smart-components/textarea/state-error" label="Campo con un errore"}
:::

## Utilizzo dal codice

### Valore ed eventi

`value` • [riferimento](#eventi)

All’interno di `<sf-input-textarea>` si trova un normale `<textarea>` con il `name` fornito. Il testo viene incluso in `FormData` e nell’invio del modulo. Il browser controlla `required` e la lunghezza prima dell’invio. La proprietà `value` legge e imposta il testo corrente.

| Evento | Quando viene emesso |
| :--- | :--- |
| `input` | per ogni modifica di testo |
| `change` | Testo approvato: L'uomo ha abbandonato il campo modificato |
| `sf-field-reset` | Un uomo che preme il testo ereditato |

`input` e `change` sono eventi nativi del campo e risalgono attraverso `<sf-input-textarea>`. Non hanno `detail`; leggi il testo da `event.target.value`. Puoi osservarli nel registro sotto l’[esempio](#esempio).

```js
const details = document.querySelector('sf-input-textarea[name="details"]');
details.addEventListener('change', (event) => {
  saveDraft(event.target.value);
});
details.focus();
```

Chiamare  `focus()`  su  `<sf-input-textarea>`  per focalizzare il campo senza cercare il  `<textarea>`  interno.

## Accessibilità

- Fornisci un’etichetta visibile con `label`: viene associata al campo e gli assegna il nome. `placeholder` da solo non basta. Senza etichetta visibile usa `aria-label`.
- La traccia e il messaggio di errore sono collegati al campo tramite `aria-describedby`; a `invalid` campo riceve `aria-invalid` e `aria-errormessage`.
- Il campo è uno stop standard  `Tab` .  `Enter`  inserisce una interruzione di linea senza inviare il modulo.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Livello dimensionale del campo, come per sf-input (1/3, 1/2, 1, 2, 3). Corpo del testo, rientri laterali e altezza della singola riga corrispondono a sf-input della stessa dimensione. |
| `width` | stringa | vuoto | vuoto, `short`, `medium`, `long` | Limita la larghezza in base al contenuto previsto. `short` corrisponde a 20 unità della scala (`--sf-field--width-short`, per date, numeri e codici), `medium` a 28 per nomi e telefoni, `long` a 44 per percorsi, e-mail e indirizzi. Il campo non supera il limite scelto né il contenitore. Con un corpo di 16 px i tre limiti sono 160, 224 e 352 px. Con densità compatta e su telefono sono 140, 196 e 308 px. Senza valore il campo occupa tutto il contenitore. |
| `appearance` | stringa | `bordered` | `bordered`, `filled`, `flush` | Aspetto: blocco con bordo, con sfondo pieno o `flush` senza contenitore proprio, per un componente composto che disegna contorno e focus. |
| `label` | stringa | vuoto | — | Etichetta visibile sopra il campo e suo nome accessibile. Se manca, imposta `aria-label`. |
| `required` | sì/no | no | — | Il campo deve essere pieno: firma con un segno di compromesso, al campo  } limite `required`. |
| `placeholder` | stringa | vuoto | — | Un esempio di testo in un campo vuoto in un colore silenzioso; scompare con il primo simbolo e non serve da firma. |
| `autocomplete` | stringa | vuoto | — | L'aiuto della macchina da scrivere per il browser è `autocomplete` (email, tel, current-password, off). Non è scritto il vuoto ______________. |
| `inputmode` | stringa | vuoto | In bianco, `none`, `text`, `tel`, `url`, `email`, `numeric`, `decimal`, `search` | Tastiera da aprire sul telefono, come `inputmode` del browser (numeric, decimal, tel, email, url, search). Se vuoto dipende dal tipo di campo. |
| `minlength` | numero | — | — | Lunghezza minima del testo come `minlength` nel browser. Un testo più breve non è valido. Se omesso non vi sono restrizioni. |
| `maxlength` | numero | — | — | Lunghezza massima del testo. Il contatore compare dall’80% del limite. Superandolo, contatore e bordo assumono il colore di errore, il campo diventa non valido (too-long) e il modulo non può essere inviato. Il testo rimane integrale, anche oltre la lunghezza che un maxlength nativo consentirebbe. Se omesso non ci sono né limite né contatore. |
| `counter` | sì/no | no | — | Con maxlength: il contatore viene visualizzato sempre, non solo dall'80% del limite. |
| `spell-check` | sì/no | sì | — | Se il browser controlla l'ortografia come `spellcheck`. Per impostazione predefinita, sì; per i codici e gli identificatori, spegni. |
| `wrap` | stringa | `soft` | `soft`, `hard` | Modalità di invio del testo. `soft` mantiene quanto digitato. `hard` include anche gli a capo visuali dovuti alla larghezza del campo, come `wrap` nel browser. |
| `text` | stringa | `plain` | `plain`, `code` | Tipo di contenuto. plain per il testo normale. code per frammenti di codice o configurazione (script di analisi, robots.txt, JSON). Usa il carattere a larghezza fissa del sistema tipografico, disattiva controllo ortografico e correzione automatica e mantiene le righe originali con scorrimento orizzontale interno. Non offre evidenziazione della sintassi o completamento. |
| `hint` | stringa | vuoto | — | Linea traccia sotto il campo; in caso di errore invece, il messaggio di errore. |
| `help` | stringa | vuoto | — | Spiegazione disponibile tramite il pulsante «?» (sf-help-mark, variante C133) dopo l’etichetta (C153 (8)). Come l’etichetta, il pulsante usa un livello inferiore al valore e mantiene l’altezza della riga. Il suo nome indica l’argomento, ad esempio «Altre informazioni: quantità». Se il valore è vuoto il pulsante non compare. |
| `name` | stringa | vuoto | — | Nome usato con forma come `name` browser. |
| `rows` | numero | `3` | — | Numero di righe di un campo ad altezza fissa. Il testo eccedente scorre all’interno. Senza auto-grow determina l’altezza fissa; con auto-grow determina il numero minimo di righe, a meno che sia indicato min-rows. |
| `auto-grow` | sì/no | sì | — | Il campo cresce tra min-rows e max-rows e scorre internamente oltre max-rows (normalmente da 3 a 10 righe). La crescita è attiva salvo auto-grow="false", rows senza auto-grow (altezza fissa) o un campo integrato nel contenitore. Nel campo integrato il componente composto gestisce le dimensioni: cresce solo con auto-grow, a partire da una riga senza limite massimo, salvo indicazioni di min-rows e max-rows. Usa il CSS field-sizing dove disponibile e uno script altrove. |
| `min-rows` | numero | `3` | — | Numero minimo di righe del campo espandibile. Usa rows se presente, altrimenti 3 (1 per il campo integrato). Una riga ha l’altezza di un campo di input della stessa dimensione. |
| `max-rows` | numero | `10` | — | Numero massimo di righe prima dello scorrimento interno. Predefinito: 10, senza limite per il campo integrato. Un valore inferiore a min-rows viene portato a min-rows. |
| `resize` | sì/no | no | — | Mostra la maniglia nativa per regolare l’altezza di un campo fisso (rows o auto-grow="false"). Disattivata per impostazione predefinita. Non compare sui touchscreen o nei campi espandibili. |
| `disabled` | sì/no | no | — | Il campo non accetta l'ingresso, il trucco o la forma; sembra inaccessibile. |
| `readonly` | sì/no | no | — | Il valore si può leggere, selezionare e copiare e viene inviato con il modulo. La modifica è bloccata. Il bordo assume l’aspetto del contorno dell’area. |
| `invalid` | sì/no | no | — | Segnala il valore come errato: la cornice dell'errore, `aria-invalid` nel campo e `error-message` sotto. |
| `error-message` | stringa | vuoto | — | Testo nel colore di errore che sostituisce il suggerimento finché il valore non è valido. Le tecnologie assistive lo ricevono come messaggio di errore del campo. |
| `mask` | sì/no | no | — | Include la maschera di ingresso: la maschera viene mantenuta `mask-pattern` (o `mask-options`), i simboli permanenti disegnano la maschera. |
| `mask-pattern` | stringa | vuoto | — | Maschera con `mask` attivo: `0` indica una cifra, `a` una lettera, `*` qualsiasi carattere, `{...}` una parte costante mantenuta nel valore e `[ ]` una parte finale facoltativa. `\` rende letterale il carattere seguente. Gli altri caratteri compaiono solo nella visualizzazione. Esempio: `+{7} (000) 000-00-00`. |
| `mask-options` | stringa | vuoto | — | Configurazione JSON completa per le maschere che `mask-pattern` non può esprimere. Ha precedenza su `mask-pattern`. Un JSON non valido viene ignorato. |
| `value` | stringa | vuoto | — | Testo corrente. Se scrivi una pagina, controlla il campo; la proprietà `value` legge il testo selezionato. |
| `aria-label` | stringa | vuoto | — | Nome annunciato dal lettore di schermo quando manca l’etichetta visibile. Si applica al controllo interno. L’etichetta visibile ha la precedenza. |
| `aria-labelledby` | stringa | vuoto | — | `id` degli elementi che assegnano il nome al campo. Si applica al controllo interno. |
| `inherited-value` | stringa | vuoto | — | Valore ereditato in assenza di testo esplicito. Compare nel colore del suggerimento e con la dicitura «ereditato» sotto il campo. Il valore del modulo rimane vuoto. Dopo l’inserimento di testo proprio, il pulsante di ripristino torna a questo stato. |
| `inherited-text` | stringa | vuoto | — | Testo dell’etichetta visibile quando si applica il valore ereditato. Il testo predefinito segue la lingua della pagina, ad esempio «ereditato» o «inherited». |
| `reset-label` | stringa | vuoto | — | Nome accessibile del pulsante che ripristina il valore ereditato. Il nome predefinito segue la lingua della pagina, ad esempio «Ripristina il valore ereditato» o «Reset to inherited». |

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
| `setState(nextState: object)` | sì/no | Applica disabled, error o invalid, errorMessage e value alla textarea interna e aggiorna la semantica del campo. L’assegnazione di value emette input. Restituisce false se la textarea non è stata renderizzata. |
| `resetToInherited()` | sì/no | Ripristina il valore ereditato come il pulsante di reset. Genera l’evento annullabile `sf-field-reset`, cancella il valore locale e porta il focus sul campo. Restituisce `false` se non c’è nulla da ripristinare, se il campo è disabilitato o di sola lettura, o se l’evento viene annullato. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `change` | `null` | Il valore di 4,7 è stato rimosso dal campo. |
| `input` | `null` | Il valore cambia man mano che viene introdotto. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | L’utente ha richiesto il ripristino del valore ereditato. Questo evento è comune a tutti i campi che supportano l’ereditarietà. Il modulo li distingue tramite `detail.tag`. L’evento precede la cancellazione. `preventDefault()` mantiene il valore locale. Altrimenti il campo si svuota, emette il normale `change`, mostra di nuovo il valore ereditato e riceve il focus. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-input-textarea>`, contratto `smart.input-textarea` versione `1.14.0` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Durante il caricamento compare un segnaposto a blocco. Il server imposta `data-sf-skeleton="block"`. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Annunciato come campo di testo. Fornire un'etichetta o  `aria-label` . Supporto tastiera:  `Tab`  e modifica testuale multilinea standard. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-textarea` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-textarea` |

## Vedi anche

- [campo testo ](/it/smart/forms/inputs/)  per un valore di riga singola breve.
- [Ricco testo ](/it/smart/forms/rich-text/)  per intestazioni, elenchi e collegamenti.
- [Area di testo basata su classi ](/it/components/forms/textarea/)  per lo stesso controllo in markup statico.
- Ricetta: [Impostazioni form ](/it/recipes/edit/settings-form/) 
