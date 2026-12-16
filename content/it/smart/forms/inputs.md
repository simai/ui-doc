---
title: "Campo di testo"
description: "Accetta una riga di testo, come nome, e-mail, password, telefono o indirizzo, con etichetta, suggerimento, errore e maschera di inserimento."
---

# Campo di testo

:badge[sf-input]{variant=outline scheme=on-surface size=1/2} :badge[1.17.1]{variant=outline scheme=on-surface size=1/2}

Il campo di testo accetta una riga per nome, email, password, telefono, indirizzo web o ricerca. Comprende etichetta, suggerimento e messaggio di errore. Il valore viene inviato insieme al modulo come per un controllo nativo.

Per markup statico senza JavaScript, vedere [Campi di testo basati su classi ](/it/components/forms/inputs/) .

## Esempio

Compila la richiesta e premi «Iscriviti». Un campo obbligatorio vuoto o un indirizzo email incompleto mostra un errore. Correggi il valore ed esci dal campo per eliminarlo. Il registro sotto l’esempio mostra gli eventi e i valori inviati.

:::example {id="smart-components/inputs/overview" label="Richiesta" preview=sandbox log_console=true log_open=false}
:::

Assegna al campo un'etichetta e un nome di modulo.

```html
<sf-input label="E-mail di lavoro" name="email" input-type="email" required></sf-input>
```

## Quando usarlo

- **Un valore che si digita su una sola riga**: nome, email, password, telefono, indirizzo del sito o ricerca.
- ** Numero stampato integralmente**: somma, peso, dimensione del campo `input-type="number"`, vedere [Tipo di valori](#tipo-di-valore).

## Quando scegliere un altro componente

- ** Testo in più righe** cutane [Caldo multiplo ](/it/smart/forms/textarea/).
- **Per i conteggi degli oggetti o degli ospiti, utilizzare [Quantity ](/it/smart/forms/quantity/) .
- **Scelta tra opzioni note**: usa i [pulsanti di opzione](/it/smart/forms/radio/) per poche voci visibili o la [ricerca con selezione](/it/smart/forms/lookup/) per un elenco lungo di persone o oggetti.
- **Date o orari.** Utilizzare un [data secker ](/it/smart/forms/datepicker/) .
- **Numeri di telefono con selezione del paese.** Usa [codice di chiamata paese ](/it/smart/forms/country-code/) .

## Operazioni frequenti

### Etichetta e suggerimento

`label`, `hint`, `help`, `placeholder`, `required`, `aria-label` • [riferimento](#attributi)

L’etichetta dà un nome al campo anche per il lettore di schermo. Il suggerimento rimane visibile sotto il campo. `placeholder` mostra un formato di esempio solo finché il campo è vuoto, quindi non sostituisce l’etichetta. `required` aggiunge un asterisco e impedisce l’invio del campo vuoto. `help` aggiunge un «?» dopo l’etichetta per aprire una spiegazione facoltativa senza aumentare l’altezza della riga.

:::example {id="smart-components/inputs/label" label="Firma e ricerca" preview=inline}
:::

Se l’etichetta è già nella pagina o il campo è in una barra senza etichetta visibile, come la ricerca dell’esempio, imposta `aria-label`: il nome raggiunge il controllo letto dalle tecnologie assistive. In presenza di un’etichetta visibile, `aria-label` non ha effetto. Gli slot `hint` e `error` accettano markup al posto del testo di suggerimento ed errore.

Nella riga dell’etichetta non è previsto uno slot per il [pulsante «?»](/it/smart/feedback/help-mark/). Per costruire il campo con le classi consulta [Campi di testo → Spiegazione accanto all’etichetta](/it/components/forms/inputs/#suggerimento-accanto-all-etichetta).

### Tipo di valore

`input-type`, `autocomplete`, `inputmode` • valore predefinito `input-type="text"` • [riferimento](#attributi)

Il tipo informa il browser sul valore previsto. Il browser verifica email e URL, nasconde le password e propone completamento e tastiera virtuale adeguati. Verifica inoltre `minlength`, `maxlength` e `pattern` prima dell’invio.

:::example {id="smart-components/inputs/types" label="Tipi di valore" preview=inline}
:::

| Valore | Quando usarlo |
| :--- | :--- |
| `text` | nome, nome, qualsiasi testo online |
| `email` | E-mail: browser controlla l'indirizzo, il telefono visualizza la tastiera con Å@ whatsthis |
| `password` | password: caratteri nascosti |
| `tel` | Telefono: tastiera numerica e formato definito dalla [maschera](#maschera-di-inserimento) |
| `url` | Indirizzo della pagina: il browser vedrà che è pieno. |
| `search` | ricerca per pagina o elenco |
| `number` | Il numero che viene stampato integralmente: somma, peso; `min`, `max` e `step` indicano i limiti e il passaggio |

Per i piccoli numeri interi che sono più facili da regolare con i pulsanti meno e più, utilizzare [Quantity ](/it/smart/forms/quantity/) .

### Icone e testo all'interno del campo

`icon-start`, `text-start`, `text-end`, `hint-icon` • [riferimento](#attributi)

Un’icona iniziale indica cosa inserire. Il prefisso può mostrare una parte costante, ad esempio «https://» o «+39», esclusa dal valore. Un suffisso può indicare l’unità o la valuta. Un’icona finale richiama il suggerimento. Inizio e fine seguono la direzione del testo, anche da destra a sinistra. Usa gli slot `start` e `end` per contenuti personalizzati.

:::example {id="smart-components/inputs/composition" label="Icona e testo" preview=inline}
:::

Le icone sono decorative. Ripetere il loro significato nell'etichetta o nel suggerimento.

### Lunghezza e contatore

`maxlength`, `counter`, `minlength` • [riferimento](#attributi)

Con `maxlength` il contatore compare alla fine della riga del suggerimento dall’80% del limite. Superandolo, bordo e contatore assumono il colore di errore. `counter` rende il conteggio sempre visibile. Un valore più breve di `minlength` blocca l’invio.

:::example {id="smart-components/inputs/counter" label="Contatore dei caratteri" preview=inline}
:::

### Icone di azione all'interno del campo

`clearable`, `input-type`, `shortcut` • [riferimento](#attributi)

Le azioni sono icone senza sfondo alla fine del campo. Usano il colore del testo secondario a riposo e quello del testo al passaggio del puntatore e alla pressione. L’area attiva copre tutta l’altezza del campo, mentre il contorno di focus circonda l’icona.

- `clearable` mostra «Cancella» quando è presente del testo. La pressione svuota il campo, emette `input` e `change` e riporta il focus al campo. La ricerca (`input-type="search"`) offre già il pulsante al posto di quello del browser.
- Il campo password (`input-type="password"`) mostra l’occhio «Mostra password». Dopo la pressione l’icona è barrata e il pulsante consente di nascondere la password.
- `shortcut` mostra alla fine del campo una scorciatoia, ad esempio ⌘K. Il componente la visualizza; la gestione dei tasti spetta alla pagina.

Dal testo verso il bordo, l’ordine è cancellazione, azione del campo (occhio), quindi freccia o calendario nei selettori. I pulsanti esterni, in barre, tabelle o intestazioni di finestre, mantengono lo sfondo.

:::example {id="smart-components/inputs/actions" label="Cancella, mostra password e scorciatoia"}
:::

### Maschera di inserimento

`mask`, `mask-pattern`, `mask-options` • [riferimento](#attributi)

Una maschera guida la digitazione di un telefono, numero di documento o codice. Inserisci dieci cifre nell’esempio: parentesi, spazio e trattini vengono aggiunti automaticamente.

:::example {id="smart-components/inputs/mask" label="Numero di telefono con una maschera" preview=sandbox log_console=true log_open=false}
:::

Nel modello `0` indica una cifra, `a` una lettera, `*` un carattere qualsiasi, `{…}` una parte costante (nell’esempio `+{7}`). `\` rende letterale il carattere seguente. Gli altri caratteri compaiono soltanto a schermo. Il valore memorizza il numero formattato, ad esempio `+7 (900) 123-45-67`. `mask-lazy="false"` mostra subito tutta la maschera, `mask-placeholder-char` definisce il segnaposto e `mask-options` accetta la configurazione completa come stringa JSON (ad esempio la maschera numerica `{"mask": "Number"}`). Per la sintassi completa vedi [Campi di testo](/it/components/forms/inputs/#maschera).

Una maschera aiuta l'ingresso. Convalida il valore sul server.

### Valore ereditato

`inherited-value`, `inherited-text`, `reset-label` • [riferimento](#attributi)

Il valore ereditato, ad esempio un nome dalle impostazioni del sito o della sezione superiore, vale finché manca un valore esplicito. Compare nel campo vuoto nel colore del suggerimento e con la dicitura «ereditato». Il modulo non lo invia. Digita un nome e premi il pulsante finale di ripristino per tornare al valore ereditato.

:::example {id="smart-components/inputs/inherited" label="Nome inviato" preview=sandbox log_console=true log_open=false}
:::

Prima del download, l'evento cancellato è `sf-field-reset`; il codice di download è `resetToInherited()`.

## Aspetto

### Aspetto

`appearance` • valore predefinito `bordered` • [riferimento](#attributi)

Il bordo è la variante predefinita per tutti i moduli. Riserva lo sfondo pieno a ricerche e filtri sopra tabelle o elenchi su fondo bianco. Su superfici grigie o colorate il campo si confonde con lo sfondo. Mantieni una sola variante nel modulo ([Moduli: sfondi e raggruppamento](/it/guide/colour/forms/#quale-campo-usare)).

:::example {id="smart-components/inputs/appearance" label="Tipi" preview=inline}
:::

### Dimensione

`size` • valore predefinito `1` • [riferimento](#attributi)

Un campo e un pulsante della stessa dimensione hanno la stessa altezza, come nell’esempio. Usa `1/3` per una ricerca compatta in una barra e `3` per una ricerca grande in pagina iniziale.

:::example {id="smart-components/inputs/sizes" label="Dimensioni" preview=inline}
:::

### Arrotondamento

`radius` • valore predefinito `default` • [riferimento](#attributi)

Abbina gli angoli a quelli dei pulsanti vicini: `rounded` affianca la ricerca a pulsanti rotondi, `square` unisce il campo ad altri elementi.

:::example {id="smart-components/inputs/radius" label="Arrotondamento" preview=inline}
:::

## Stati

### Non disponibile

`disabled` • [riferimento](#attributi)

Un campo disabilitato non può essere modificato e viene omesso dalle presentazioni dei moduli.

:::example {id="smart-components/inputs/state-disabled" label="Campo disabilitato"}
:::

### Sola lettura

`readonly` • [riferimento](#attributi)

Gli utenti possono selezionare e copiare un valore di sola lettura e viene inviato con il modulo.

:::example {id="smart-components/inputs/state-readonly" label="Sola lettura"}
:::

### Errore

`invalid`, `error-message` • [riferimento](#attributi)

L’errore sostituisce il suggerimento con un messaggio associato al campo. Lo imposta e lo rimuove la pagina. Completa l’indirizzo nell’esempio ed esci dal campo per far sparire l’errore.

:::example {id="smart-components/inputs/state-error" label="Posta con errore" preview=sandbox log_console=true log_open=false}
:::

```js
email.addEventListener('change', () => {
  const valid = email.getInputElement().checkValidity();
  email.toggleAttribute('invalid', !valid);
});
```

Il campo torna alla specie normale , il quadro dell'errore, il messaggio e `aria-invalid`.

## Utilizzo dal codice

### Valore ed eventi

`value`, `default-value` • [riferimento](#eventi)

`<sf-input>` include un controllo `<input>` nativo con `name`. Il valore fa quindi parte di `FormData` e dell’invio del modulo. `value` è il valore controllato dalla pagina: il campo lo mostra a ogni rendering. `default-value` stabilisce solo il valore iniziale; poi il campo conserva le modifiche digitate. La proprietà `value` legge e imposta il valore corrente.

| Evento | Quando viene emesso |
| :--- | :--- |
| `input` | per ogni variazione durante l'ingresso |
| `change` | Valore accettato: L'uomo ha abbandonato il campo |
| `sf-field-reset` | L’utente ha richiesto il ripristino del valore ereditato. |

`input` e `change` sono eventi del controllo nativo e risalgono attraverso `<sf-input>`. Non hanno `detail`. Leggi il valore da `event.target.value`. Il registro sotto l’[esempio](#esempio) mostra gli eventi.

```js
const email = document.querySelector('sf-input[name="email"]');
email.addEventListener('change', (event) => {
  console.log(event.target.value);
});
email.focus();
```

`focus()` traduce il fuoco nel campo; `getInputElement()` restituisce lo stesso `<input>` se sono necessari i suoi metodi, ad esempio `checkValidity()`.

## Accessibilità

- Imposta l’etichetta visibile con `label`: è associata al controllo e gli dà un nome. `placeholder` da solo non basta. Se l’etichetta è già nella pagina, passa `aria-label`.
- Il suggerimento e il messaggio di errore sono associati al campo tramite `aria-describedby`. Con `invalid` il controllo riceve `aria-invalid` e `aria-errormessage`. Senza questa opzione viene rimosso `aria-invalid`.
- Le icone ai bordi del campo sono decorative. Ripetere il loro significato nell'etichetta o nel suggerimento.
- Il campo è uno stop standard  `Tab`  con modifica del testo nativo e messa a fuoco visibile della tastiera.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Livello dimensionale del campo, alto quanto sf-button e sf-button-icon dello stesso livello. sf-input e tutti i campi della famiglia (ricerca con selezione, quantità, data, codice, colore, telefono, testo multilinea o formattato, elenco a discesa, file e immagini) offrono cinque livelli. |
| `width` | stringa | vuoto | vuoto, `short`, `medium`, `long` | Limita la larghezza in base al contenuto previsto. `short` corrisponde a 20 unità della scala (`--sf-field--width-short`, per date, numeri e codici), `medium` a 28 per nomi e telefoni, `long` a 44 per percorsi, e-mail e indirizzi. Il campo non supera il limite scelto né il contenitore. Con un corpo di 16 px i tre limiti sono 160, 224 e 352 px. Con densità compatta e su telefono sono 140, 196 e 308 px. Senza valore il campo occupa tutto il contenitore. |
| `radius` | stringa | vuoto | vuoto, `default`, `square`, `rounded` | Arrotondamento come per `radius` dei pulsanti. Il valore vuoto e `default` usano gli angoli arrotondati dei controlli, `square` gli angoli retti e `rounded` la forma a capsula, ad esempio per ricerche vicino a pulsanti rotondi. `--sf-input-radius` ha precedenza. |
| `appearance` | stringa | `bordered` | `bordered`, `filled`, `hidden`, `plain` | Aspetto del campo: con bordo, con sfondo pieno o nascosto. `plain` elimina bordo, sfondo e arrotondamento e allinea il testo al margine. Il focus appare come linea inferiore nel colore `primary`. Si usa ad esempio al posto della ricerca nella riga del valore del pannello di filtro. |
| `label` | stringa | vuoto | — | Etichetta visibile sopra il campo: usa il colore del testo e un livello tipografico in meno rispetto al valore (14 accanto a un valore di 16, anche sul telefono; C153 (1)). Assegna il nome al controllo interno. Se manca, imposta `aria-label`. |
| `required` | sì/no | no | — | Richiede un valore. L’etichetta mostra un asterisco nel proprio colore (C153 (2); il modulo spiega una volta «* indica i campi obbligatori»). Il controllo interno riceve il vincolo `required`. |
| `placeholder` | stringa | vuoto | — | Un esempio di testo in un campo vuoto in un colore silenzioso; scompare con il primo simbolo e non serve da firma. |
| `input-type` | stringa | `text` | `text`, `email`, `password`, `search`, `tel`, `url`, `number` | Tipo del controllo interno `input`: `text`, `email`, `password`, `search`, `tel`, `url` o `number` (con `min`, `max` e `step`). Il campo numerico nasconde le frecce del browser e usa cifre di larghezza uniforme (C153 (7)). Per quantità precise con unità o passi usa sf-input-quantity (`steppers="none"`). |
| `autocomplete` | stringa | vuoto | — | L'aiuto della macchina da scrivere per il browser è `autocomplete` (email, tel, current-password, off). Non è scritto il vuoto ______________. |
| `inputmode` | stringa | vuoto | In bianco, `none`, `text`, `tel`, `url`, `email`, `numeric`, `decimal`, `search` | Tastiera da aprire sul telefono, come `inputmode` del browser (numeric, decimal, tel, email, url, search). Se vuoto dipende dal tipo di campo. |
| `minlength` | stringa | vuoto | — | Lunghezza minima, come `minlength` nel browser. Un valore più breve non è valido. Se omesso non c’è limite. |
| `maxlength` | stringa | vuoto | — | Lunghezza massima (C153 (10), C141 (1)). Il contatore compare alla fine della riga del messaggio dall’80% del limite. Oltre il limite, contatore e bordo assumono il colore di errore e il campo diventa non valido (`too-long`), bloccando l’invio. Il testo resta integrale, anche oltre il limite che applicherebbe `maxlength` nativo; i campi con maschera mantengono il limite nativo. Se omesso non ci sono né limite né contatore. |
| `counter` | sì/no | no | — | C `maxlength`: Il contatore è sempre visibile, non solo con l'80% del limite (C153 (10), C141 (1)). |
| `pattern` | stringa | vuoto | — | Espressione regolare che l’intero valore deve soddisfare, come `pattern` del browser. Una mancata corrispondenza rende il valore non valido. |
| `min` | stringa | vuoto | — | Il numero di campo numerico più basso (`input-type="number"`); il numero è inferiore all'errore . Non si applica ad altri tipi. |
| `max` | stringa | vuoto | — | Il maggior numero di campi numerici (`input-type="number"`); il maggior numero di errori è . Altri tipi non funzionano. |
| `step` | stringa | vuoto | — | Passo del campo numerico. Il valore predefinito è `1`; `any` consente qualsiasi numero. Un numero incompatibile con il passo genera un errore. Non ha effetto sugli altri tipi. |
| `hint` | stringa | vuoto | — | Linea traccia sotto il campo; in caso di errore invece, il messaggio di errore. |
| `help` | stringa | vuoto | — | Spiegazione dietro il «?» (sf-help-mark, vista C133) dopo il testo dell’etichetta (C153 (8)). Usa il livello dell’etichetta, inferiore a quello del valore, e un distacco `--sf-space-1/4` dall’ultima parola. L’altezza della riga rimane costante. Il nome accessibile riprende l’argomento («Altre informazioni: etichetta»). Se vuoto il simbolo non compare. |
| `default-value` | stringa | vuoto | — | Valore iniziale a cui torna il reset del modulo. Le modifiche successive restano libere. Se vuoto usa `value`. |
| `name` | stringa | vuoto | — | Nome usato con forma come `name` browser. |
| `icon-start` | stringa | vuoto | — | L'icona all'inizio del campo prima del valore (lente d'ingrandimento, busta). Non c'è icona vuota. |
| `text-start` | stringa | vuoto | — | Breve prefisso prima del valore, complementare a `text-end` (C153 (9)), ad esempio «https://», «@» o «+39». Usa il colore del suggerimento e il rientro del campo. Descrive il controllo interno ed è escluso dal valore. Se vuoto non compare. |
| `text-end` | stringa | vuoto | — | Testo corto alla fine del campo dopo: un'unità o moneta (kg, ° %). Nessun testo vuoto __. |
| `shortcut` | stringa | vuoto | — | Scorciatoia alla fine del campo, mostrata come tasti in un colore tenue e con testo di un livello inferiore al valore. Separa le parti con `+`, ad esempio `mod+k` (⌘K su Mac, Ctrl K altrove), `shift+mod+p`, `/` o `escape`. `mod` indica Cmd sui dispositivi Apple e Ctrl altrove. La combinazione viene riportata in `aria-keyshortcuts`. La gestione della scorciatoia spetta alla pagina. Se vuoto non viene mostrata. |
| `hint-icon` | stringa | vuoto | — | Icona traccia alla fine del campo (info, help). Nessun’icona vuota. |
| `disabled` | sì/no | no | — | Il campo non accetta l'ingresso, il trucco o la forma; sembra inaccessibile. |
| `readonly` | sì/no | no | — | Il valore si può leggere, selezionare e copiare e viene inviato con il modulo. La modifica è bloccata. Il bordo assume l’aspetto del contorno dell’area. |
| `clearable` | sì/no | no | — | Icona finale «Cancella» (×), visibile quando il campo contiene un valore (C123). Svuota il campo, emette `input` e `change` e riporta il focus al campo. Non aggiunge una tappa Tab: Esc cancella il testo e, se il campo è già vuoto, si propaga. I campi di ricerca (`input-type` `search`) offrono entrambi i comportamenti in sostituzione dell’icona del browser. |
| `invalid` | sì/no | no | — | Segnala un errore applicativo con bordo di errore, `aria-invalid` sul controllo interno e `error-message` sotto il campo. In sua assenza il campo gestisce gli errori propri (C153 (3)): dopo un tentativo di invio mostra tutti i campi non validi e porta il focus al primo. In seguito verifica all’uscita dai campi modificati. Il messaggio scompare appena il valore è valido. L’errore usa il testo del componente senza aprire il fumetto del browser. |
| `error-message` | stringa | vuoto | — | Testo nel colore di errore che sostituisce il suggerimento finché il valore non è valido. Le tecnologie assistive lo ricevono come messaggio di errore del campo. |
| `mask` | sì/no | no | — | Include la maschera di ingresso: la maschera viene mantenuta `mask-pattern` (o `mask-options`), i simboli permanenti disegnano la maschera. |
| `mask-pattern` | stringa | vuoto | — | Maschera con `mask` attivo: `0` indica una cifra, `a` una lettera, `*` qualsiasi carattere, `{...}` una parte costante mantenuta nel valore e `[ ]` una parte finale facoltativa. `\` rende letterale il carattere seguente. Gli altri caratteri compaiono solo nella visualizzazione. Esempio: `+{7} (000) 000-00-00`. |
| `mask-lazy` | stringa | vuoto | — | Con una maschera, `true` o il valore vuoto mostrano i caratteri fissi progressivamente. `false` mostra subito l’intera maschera con i segnaposto. |
| `mask-placeholder-char` | stringa | vuoto | — | Con la maschera e `mask-lazy` impostato a false, indica il segnaposto delle posizioni ancora vuote. Se omesso si usa il segnaposto della maschera, `_`. |
| `mask-options` | stringa | vuoto | — | Configurazione JSON completa per le maschere che `mask-pattern` non può esprimere. Ha precedenza su `mask-pattern`. Un JSON non valido viene ignorato. |
| `value` | stringa | vuoto | — | Valore corrente. Se scrivi una pagina, controlla il campo; la proprietà `value` legge la pagina. |
| `aria-label` | stringa | vuoto | — | Nome del campo per il vettore dello schermo se non è visibile la firma. |
| `inherited-value` | stringa | vuoto | — | Valore ereditato dall’impostazione superiore, dal marchio o dal tema finché manca un valore proprio. Compare nel colore del suggerimento con la dicitura «ereditato» e il valore del modulo resta vuoto. Con un valore esplicito il pulsante di ripristino torna allo stato ereditato. Anche il campo numerico, un sf-input con inputmode numeric o decimal, accetta l’attributo. |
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
| `getInputElement()` | oggetto o vuoto | Restituisce l’input interno o `null` se non è ancora stato creato. |
| `onInput(handler: function, options?: object\|boolean)` | oggetto | Firma su `input` per l'elemento. Restituisce l'elemento. |
| `onChange(handler: function, options?: object\|boolean)` | oggetto | Firma su `change` per l'elemento. Restituisce l'elemento. |
| `onKeyUp(handler: function, options?: object\|boolean)` | oggetto | Firma su `keyup` per l'elemento. Restituisce l'elemento. |
| `onKeyDown(handler: function, options?: object\|boolean)` | oggetto | Firma su `keydown` per l'elemento. Restituisce l'elemento. |
| `onFocus(handler: function, options?: object\|boolean)` | oggetto | Firma su `focusin` per l'elemento. Restituisce l'elemento. |
| `onBlur(handler: function, options?: object\|boolean)` | oggetto | Firma su `focusout` per l'elemento. Restituisce l'elemento. |
| `resetToInherited()` | sì/no | Ripristina il valore ereditato come il pulsante di reset. Genera l’evento annullabile `sf-field-reset`, cancella il valore locale e porta il focus sul campo. Restituisce `false` se non c’è nulla da ripristinare, se il campo è disabilitato o di sola lettura, o se l’evento viene annullato. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `change` | `null` | Il valore è accettato da ï la persona ha lasciato il campo; `detail` no. |
| `input` | `null` | Il valore cambia man mano che viene inserito; `detail` no. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | L’utente ha richiesto il ripristino del valore ereditato. Questo evento è comune a tutti i campi che supportano l’ereditarietà. Il modulo li distingue tramite `detail.tag`. L’evento precede la cancellazione. `preventDefault()` mantiene il valore locale. Altrimenti il campo si svuota, emette il normale `change`, mostra di nuovo il valore ereditato e riceve il focus. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-input>`, contratto `smart.input` versione `1.17.1` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Durante il caricamento compare un segnaposto a blocco. Il server imposta `data-sf-skeleton="block"`. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Si legge come campo di testo; è necessaria una firma o `aria-label`; dalla tastiera: `Tab`; il testo viene rivisto normalmente. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input` |

## Vedi anche

- [Area testo ](/it/smart/forms/textarea/)  per il testo multilinea.
- [Date secker ](/it/smart/forms/datepicker/)  per la scelta delle date.
- [Campi di testo basati su classi ](/it/components/forms/inputs/)  per lo stesso campo in markup statico.
- Ricette: [Copia](/it/recipes/notify/copy/), [Finestra con modulo](/it/recipes/edit/dialog-form/), [Barra sopra un elenco](/it/recipes/find/list-toolbar/), [Salvataggio ed errori nei moduli](/it/recipes/edit/save-and-errors/), [Elenco dei record](/it/recipes/find/resource-list/), [Eliminazione](/it/recipes/remove/delete/), [Filtri nel pannello laterale](/it/recipes/find/filter-drawer/), [Modulo delle impostazioni](/it/recipes/edit/settings-form/)
