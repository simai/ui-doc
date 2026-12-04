---
title: "Modulo"
description: "Come definire campi, gruppi, etichette e regole di validazione, modificare un record o raccogliere una risposta con sf-form."
---

# Modulo

:badge[sf-form]{variant=outline scheme=on-surface size=1/2} :badge[1.16.0]{variant=outline scheme=on-surface size=1/2}

Definisci i campi e i loro valori. Il modulo li dispone in gruppi e aggiunge etichette, asterischi per i campi obbligatori, aiuto, messaggi di errore, riepilogo e pulsanti. Usa lo stesso sistema di campi delle schede dei record, delle tabelle e dei filtri. È adatto alla modifica di un record, alle impostazioni di una pagina o di un blocco e alle richieste inviate dal sito. Per un menu vedi [Impostazioni](/it/smart/navigation/settings/). Per comporre il modulo a mano vedi [Campi del modulo](/it/guide/components/form-fields/).

## Esempio

Svuota «Testo» e «Collegamento», quindi premi «Salva». Ogni campo mostra il proprio errore. Il riepilogo sopra il modulo contiene un collegamento a ciascun campo da correggere. Il codice si trova nella scheda JavaScript.

:::example {id="smart-components/form/overview" label="Pulsante di un messaggio email" preview=sandbox log="sf-form-submit sf-form-invalid sf-form-cancel" log_console=true log_open=false}
:::

## Markup

Imposta campi, gruppi e valori in un blocco `<script type="application/json" data-sf-settings>` o tramite le proprietà JavaScript. Con `label` assegni al modulo un nome per i lettori di schermo.

```html
<sf-form label="Pulsante">
  <script type="application/json" data-sf-settings>
    {"fields": [{"key": "text", "label": "Testo", "propertyType": "string", "required": true}],
     "value": {"text": "Scopri di più"}}
  </script>
</sf-form>
```

La definizione di un campo accetta il tipo e i parametri del registro dei campi (`propertyType`, `template`, `templateParams`, `required`, `readonly`, `placeholder`, `options`, `min`, `max`, `step`, `unit`, `decimals` e, per gli importi, `currency`, `currencies`, `currencyDisplay`). Le chiavi seguenti sono specifiche del modulo.

| Chiave | Funzione |
|:---|:---|
| `key` | Chiave del valore in `value`. |
| `label` | Etichetta visualizzata e nome accessibile del controllo. |
| `hint` | Suggerimento sotto il campo, letto insieme al controllo. Un errore ne prende il posto. |
| `help` | Spiegazione accessibile dal punto interrogativo accanto all’etichetta. |
| `width` | `short` limita la larghezza a 20 caratteri, `medium` a 28, `full` occupa tutta la riga. Senza questa chiave il campo può affiancarsi al successivo. |
| `group` | Chiave del gruppo in `groups`. |
| `when` | Stabilisce quando il campo è visibile, obbligatorio o abilitato. Vedi [Condizioni dei campi](#condizioni-dei-campi). |

Elenca i gruppi in `groups` nell’ordine desiderato, ciascuno con `{key, label}`. Con almeno due gruppi, ciascuno ha un’intestazione e una linea separa i gruppi. Fino a cinque opzioni, il controllo presenta pulsanti di scelta o caselle di controllo. Per un elenco più lungo usa un menu a discesa. Con `readonly: true` il valore appare come testo. I tipi privi di un renderer non vengono visualizzati.

## Varianti

### Etichette

`labels` • predefinito `top` • [attributi](#attributi)

| Valore | Quando usarlo |
|:---|:---|
| `top` | Etichetta sopra il campo, adatta a una richiesta, alla modifica di un record o a una finestra di dialogo. |
| `start` | Etichette accanto ai campi, allineate in una colonna larga al massimo il 40% della riga. È utile nelle impostazioni e nelle schede di amministrazione. Richiede un modulo più largo di 20rem e una finestra di almeno 44rem. Negli altri casi l’etichetta torna sopra il campo. |

Anche la disposizione dei campi dipende dalla larghezza del modulo. A partire da 44rem i campi senza `width` si dispongono a coppie, al di sotto in una sola colonna.

:::example {id="smart-components/form/labels" label="Etichette sopra i campi e a lato"}
:::

## Stati

### Visualizzazione

`mode` • predefinito `edit` • [attributi](#attributi)

Con `mode="view"` il modulo presenta i valori come testo, come nella scheda di un record. «Modifica» apre i campi. «Salva» e «Annulla» riportano alla visualizzazione. Un campo vuoto mostra «Non impostato» in tono discreto.

:::example {id="smart-components/form/view" label="Visualizzare e modificare un contatto" preview=sandbox log="sf-form-submit sf-form-cancel" log_console=true log_open=false}
:::

### Risposta inviata

`apply="answer"`, `state` • [attributi](#attributi)

Per un questionario a risposta singola, ad esempio in un messaggio o nel feed, il modulo presenta «Invia» e «Annulla». Dopo la convalida dell’invio passa a `pending`, blocca i campi, mostra «Invio…» ed emette `sf-form-answer`. L’applicazione imposta `state`: `accepted` mostra i valori e «Inviato», `declined` nasconde il modulo, `expired` mostra «Il tempo per rispondere è scaduto». Se la risposta non arriva, `open` riapre i campi. Con `size="1/2"` i campi e i pulsanti occupano meno spazio nel messaggio.

:::example {id="smart-components/form/answer" label="Valutare una risposta in chat" preview=sandbox log="sf-form-answer" log_console=true log_open=false}
:::

## Comportamento

### Salvataggio ed errori

«Salva» resta disponibile. Premendolo, o premendo Invio in un campo a riga singola, si convalidano i campi. Se sono validi, `sf-form-submit` contiene in `{value}` i valori dei campi visibili. Per impostazione predefinita il modulo li considera salvati. Per attendere il server, annulla l’evento e usa `setErrors` per visualizzare eventuali errori restituiti.

```js
form.addEventListener('sf-form-submit', async (event) => {
  event.preventDefault();               // attende la risposta del server
  const answer = await save(event.detail.value);
  if (answer.errors) form.setErrors({errors: answer.errors});
  else form.value = answer.value;       // nuovo stato salvato
});
```

Dopo il tentativo di salvataggio ogni errore compare accanto al rispettivo campo. In seguito un campo modificato viene convalidato quando perde il focus e il messaggio scompare appena il valore è valido. Con due o più errori, il focus passa al riepilogo («Correggi 2 campi»), che contiene i collegamenti ai campi. Con un solo errore il focus passa direttamente al campo. Alla prima modifica compare «Hai modifiche non salvate». «Annulla» ripristina i valori salvati ed emette `sf-form-cancel`.

### Applicare subito le modifiche

Con `apply="instant"` il modulo applica ogni modifica senza pulsanti di conferma, ad esempio in un pannello delle impostazioni o nell’editor di un blocco. Emette `sf-form-change` con `{key, value}`. Per i valori sì/no il controllo predefinito è un interruttore.

:::example {id="smart-components/form/instant" label="Parametri del blocco" log="sf-form-change" log_console=true log_open=false}
:::

### Condizioni dei campi

Nella definizione del campo, `when` specifica quando è visibile (`visible`), obbligatorio (`required`) o modificabile (`enabled`). Le condizioni utilizzano i valori correnti degli altri campi.

| Condizione | Quando è vera |
|:---|:---|
| `{"field": "k", "op": "eq", "value": v}` | Il campo `k` vale `v`. Con `ne` deve essere diverso. |
| `{"field": "k", "op": "in", "value": [v1, v2]}` | Il valore è tra quelli elencati. Con `not_in` deve esserne escluso. |
| `{"field": "k", "op": "empty"}` | Il campo è vuoto. Con `not_empty` deve essere compilato. |
| `{"field": "k", "op": "gt", "value": 1000}` | Il numero o la data è maggiore del termine di confronto. `gte`, `lt` e `lte` indicano rispettivamente maggiore o uguale, minore e minore o uguale. |
| `{"all": […]}`, `{"any": […]}`, `{"not": {…}}` | Devono valere tutte le condizioni, almeno una, oppure la condizione indicata deve essere falsa. |

Un campo nascosto è escluso dalla convalida e dall’invio. Il modulo ne conserva il valore e lo ripristina se il campo torna visibile. Un campo disabilitato viene mostrato come testo, come con `readonly`.

:::example {id="smart-components/form/conditions" label="Indirizzo richiesto solo per la consegna con corriere" preview=sandbox log="sf-form-submit sf-form-invalid" log_console=true log_open=false}
:::

### Valori da JavaScript

- In lettura, `value` restituisce i valori correnti per chiave. Assegnargli un oggetto imposta lo stato salvato, cancella gli errori e azzera le modifiche in sospeso.
- Le proprietà di sola lettura `valid` e `dirty` indicano, rispettivamente, se tutti i campi sono validi e se esistono modifiche da salvare.
- `checkValidity()` controlla i campi senza inviarli. `reset()` ripristina i valori salvati senza emettere eventi.
- La scheda di un record può passare `fieldHost` al modulo durante la modifica di un gruppo, ad esempio per caricare file o sfogliare le pagine di un selettore di record.

### Aspetto

Puoi personalizzare `--sf-form-field-gap`, `--sf-form-group-gap`, `--sf-form-label-color`, `--sf-form-summary-background-color` e `--sf-form-footer-background-color`. Nei moduli più alti dell’area di scorrimento, `footer="sticky"` mantiene la barra dei pulsanti sul bordo inferiore.

## Accessibilità

- Il modulo è una regione con ruolo `form` e nome accessibile tratto da `label`. Usa il titolo che precede il modulo.
- Ogni etichetta identifica il proprio campo. Suggerimenti ed errori sono associati al controllo e vengono annunciati insieme. Ogni gruppo ha un’intestazione.
- Tab percorre i campi nell’ordine e poi «Salva» e «Annulla». In visualizzazione raggiunge «Modifica».
- Se l’invio fallisce per un errore, il focus raggiunge il campo. Con più errori raggiunge il riepilogo (`role="alert"`). Ogni collegamento del riepilogo porta al relativo controllo.
- «Modifica» porta il focus sul primo campo. Tornando in visualizzazione, il focus torna su «Modifica».

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `apply` | stringa | `submit` | `submit`, `instant`, `answer` | `submit` presenta «Salva» e «Annulla», segnala le modifiche in sospeso e usa una casella di controllo per un sì/no obbligatorio. `instant` applica ogni modifica ed emette un evento per il campo, senza pulsanti e con un interruttore per il sì/no. `answer` raccoglie una sola risposta in un messaggio o nel feed. «Invia» o «Annulla» avvia lo stato `pending`. L’applicazione decide l’esito. Dopo `accepted` compaiono i valori inviati e «Inviato», senza possibilità di riaprire la modifica. In questa modalità `mode` è ignorato. |
| `size` | stringa | `1` | `1`, `1/2` | Taglia di campi e pulsanti. Usa `1/2` per un modulo in un messaggio. Etichette, suggerimenti ed errori usano la taglia di testo `1/2` in entrambi i casi. |
| `state` | stringa | `open` | `open`, `pending`, `accepted`, `declined`, `expired` | Con `apply="answer"`, `open` presenta i campi e i pulsanti. `pending` blocca i campi e mostra «Invio…» o «Annullamento…». `accepted` mostra i valori e «Inviato», `declined` non visualizza nulla, `expired` indica che il tempo per rispondere è scaduto. Se l’invio fallisce, l’applicazione può tornare a `open` e indicare i campi da correggere con `setErrors`. |
| `labels` | stringa | `top` | `top`, `start` | `top` posiziona l’etichetta sopra il campo. Con `start` le etichette di un gruppo si allineano in una colonna larga quanto l’etichetta più lunga, al massimo il 40% della riga. Come per `layout="auto"` di `sf-list-description`, le etichette tornano sopra nei pannelli stretti (fino a 20rem) e sotto il breakpoint `md`. |
| `footer` | stringa | `static` | `static`, `sticky` | `static` posiziona i pulsanti dopo l’ultimo campo, con l’azione principale per prima. `sticky` mantiene la barra in basso quando il modulo è più alto dell’area di scorrimento. |
| `label` | stringa | vuoto | — | Nome accessibile della regione del modulo (`aria-label`). Usa il titolo che precede il modulo. |
| `guard` | booleano | falso | — | Protegge le modifiche non salvate. Chiudere o ricaricare la scheda apre l’avviso del browser. Un collegamento che porta fuori dalla pagina, anche a una rotta gestita dal client, viene sospeso ed emette l’evento annullabile `leave`. Alla domanda «Uscire senza salvare?», «Non salvare» ripristina i campi e riattiva il collegamento, «Continua a modificare» mantiene pagina e menu. La prima azione è distruttiva, la seconda riceve il focus. Sono esclusi i collegamenti interni al modulo, quelli che aprono altre schede o scaricano file e i clic con tasti modificatori. |
| `readonly` | booleano | falso | — | Visualizza i valori come testo e la motivazione al posto dei pulsanti. È ignorato con `apply="answer"`. |
| `readonly-reason` | stringa | vuoto | — | Motivo mostrato al posto dei pulsanti in sola lettura. Il testo predefinito è «Sola lettura». |
| `mode` | stringa | `edit` | `edit`, `view` | `edit` mostra i campi. `view` mostra i valori come nella scheda del record e propone «Modifica». Salvataggio e annullamento riportano alla visualizzazione. |
| `busy` | booleano | falso | — | Indica il salvataggio in corso con `aria-busy`, un indicatore su «Salva» e i campi in sola lettura. «Annulla», i successivi clic e Invio attendono. L’applicazione che annulla `submit` può impostare questa proprietà e terminarla con `saved`, `set-errors`, un nuovo valore o `busy` falso. |
| `saved-at` | stringa | vuoto | — | Data e ora ISO dell’ultimo salvataggio. Lo stato mostra «Salvato alle 14:35» nell’ora locale fino alla modifica successiva. Un invio non annullato e l’azione `saved` aggiornano la proprietà, che può essere impostata anche da codice. |
| `fields` | elenco | `[]` | — | Definizioni dei campi in ordine, come in `sf-view-properties`. Oltre alle chiavi del modulo, accettano tipo, template e parametri definiti in `SF.fieldRenderers.registry`, compresi `min`, `max`, `step`, `unit`, `decimals`, opzioni e valute. Per il codice fiscale russo, `holder` accetta `any`, `organization` (10 cifre) o `person` (12). Per il telefono, `defaultCountry` è un codice ISO 3166 alpha-2, altrimenti vale il paese della pagina. Con `width`, `short` corrisponde a 20 caratteri (160 px con testo da 16 px), `medium` a 28 (224 px), `full` alla riga intera. Da 44rem, i campi senza larghezza si affiancano. I tipi senza renderer sono omessi. |
| `groups` | elenco | `[]` | — | Gruppi `{key, label}` nell’ordine di visualizzazione, richiamati da `group`. Con almeno due gruppi ciascuno presenta un titolo e un separatore con 24 px di spazio. I campi senza un gruppo riconosciuto seguono in un gruppo separato. |
| `field-host` | oggetto | `null` | — | Proprietà JavaScript dell’host dei campi. `getFieldOptionsPage`, `getFieldOptionSearch`, `setFieldOptionSearch` e `loadFieldOptions` gestiscono ricerca e paginazione del selettore `reference_picker`. `getFieldUploads`, `startFieldUpload` e `retryFieldUpload` gestiscono i file del template `upload`, che visualizza gli errori. `getFieldText` e `formatFieldValue` forniscono testi e formati. `renderField(field, value, host, {editing, size})` disegna tipi come `items`, `complex` e `ru.requisites`. L’ultimo argomento è l’host del modulo relativo al campo, il cui `setFieldValue` aggiorna il valore, ad esempio dopo un caricamento. Il modulo mantiene la responsabilità di valori, convalida e invio. Senza host, il selettore usa le proprie `options`; l’applicazione invia i file presenti in `{name, size, mime, file}`. |
| `origin` | oggetto | `{}` | — | Testi che spiegano la provenienza del valore. `own` indica un valore proprio, `above` nomina il livello superiore, `inherited` descrive un valore ereditato (omesso per impostazione predefinita) e `locked` spiega un blocco imposto a monte. I testi specifici del singolo campo hanno la precedenza. |
| `value` | oggetto | `{}` | — | Valori per chiave, ad esempio `{text: "Scopri di più", tone: "accent"}`. Assegnarli da codice imposta lo stato salvato e cancella errori e modifiche. La lettura restituisce i valori attuali dei campi visibili. I campi nascosti da `when.visible` conservano il valore internamente. Un valore mai assegnato è assente. |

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
| `checkValidity()` | oggetto | Convalida ogni campo visibile senza inviare o spostare il focus. Restituisce `applied` se valido, altrimenti `{reason: invalid}`. |
| `reset()` | oggetto | Ripristina i valori salvati e cancella errori e riepilogo senza eventi. |
| `refreshFields()` | oggetto | Aggiorna i campi dopo un cambiamento nell’host, ad esempio una nuova pagina di opzioni, l’avanzamento di un caricamento o un file salvato. Se il metodo dell’host restituisce una promessa, il modulo si aggiorna quando si risolve. |
| `setErrors(args: object)` | oggetto | Riceve gli errori dell’applicazione per chiave. Ogni messaggio resta fino alla modifica del campo. Con più errori il riepilogo riceve il focus. Un oggetto vuoto cancella gli errori. In visualizzazione apre la modifica. Restituisce `{reason: missing}` se nessuna chiave identifica un campo visibile. |
| `saved(args?: object)` | oggetto | Conclude un salvataggio gestito dall’applicazione dopo l’annullamento di `submit`. I valori correnti diventano quelli salvati, `dirty` e `busy` diventano falsi e `saved-at` riceve la data ISO indicata o l’ora attuale. Se necessario il modulo torna alla visualizzazione. Restituisce `{reason: mode}` in visualizzazione, con `instant` o con `answer`. |
| `confirmLeave()` | oggetto | Prima di un cambio di pagina gestito dall’applicazione chiede conferma se ci sono modifiche. «Non salvare» ripristina i valori e consente di uscire, «Continua a modificare» restituisce `{reason: stayed}`. Senza modifiche il passaggio è immediato. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-form-input` | `{ key: string, value: any }` | Il valore del campo è cambiato. Contiene la chiave e il nuovo valore, anche `undefined` per un input incompleto rifiutato. Gli eventi nativi `input` continuano a propagarsi. |
| `sf-form-change` | `{ key: string, value: any }` | Con `apply="instant"`, il campo conferma un valore diverso dall’ultimo applicato. Per il testo avviene alla conferma o all’uscita dal campo, per selezioni, caselle e file immediatamente. Gli eventi nativi `change` si propagano normalmente. |
| `sf-form-submit` | `{ value: object, inherited: array }` | Con `apply="submit"` dopo un invio valido. I valori sono indicizzati per chiave e comprendono solo i campi visibili. Se l’evento non viene annullato, `dirty` diventa falso, si aggiorna `saved-at` e il modulo torna all’eventuale visualizzazione di partenza. L’applicazione può annullare l’evento, impostare `busy` e completare con `saved`, `set-errors` o un nuovo `value`. |
| `sf-form-answer` | `{ accepted: boolean, value?: object }` | Con `apply="answer"` dopo un invio valido (`accepted: true` con il valore) o un annullamento (`accepted: false`). Lo stato è `pending`; il gestore può impostare `accepted`, `declined` o `open`. Annullare l’evento riapre il modulo. |
| `sf-form-invalid` | `{ fields: array }` | L’invio o `checkValidity()` ha rilevato errori. Contiene le chiavi in ordine. Da due errori in poi compare il riepilogo con collegamenti. Un errore applicativo per un campo nascosto compare con la sua etichetta, senza collegamento, e non impedisce il prossimo invio. |
| `sf-form-cancel` | `{ value: object }` | «Annulla» ha ripristinato i valori salvati e cancellato gli errori. Se la modifica era partita dalla visualizzazione, il modulo vi ritorna. |
| `sf-form-reset-field` | `{ key: string, value: any }` | L’utente ripristina il valore comune di un campo. Contiene la chiave e il valore superiore. Se non viene annullato, cambia il valore, lo marca da salvare o lo applica subito in modalità `instant`, e sposta il focus sul campo. |
| `sf-form-leave` | `{ href: string }` | Con `guard` un collegamento sta per lasciare la pagina con modifiche non salvate. `href` indica la destinazione. Il clic viene sospeso prima degli altri gestori. Per impostazione predefinita il modulo chiede conferma e riattiva il collegamento dopo «Non salvare». Annullando l’evento, l’applicazione gestisce conferma, ripristino e navigazione. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-form>`, contratto `smart.form`, versione `1.16.0` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Regione con ruolo `form` e nome accessibile. Tab percorre campi e pulsanti, Invio invia da un campo a riga singola. Dopo un invio con più errori, il riepilogo riceve il focus; i suoi collegamenti portano ai rispettivi campi. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/form` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-form` |

## Vedi anche

- [Impostazioni](/it/smart/navigation/settings/) — righe di un menu di impostazioni.
- [Campi del modulo](/it/guide/components/form-fields/) — comporre manualmente un modulo.
- [Campo di testo](/it/smart/forms/inputs/) — controllo utilizzato per i valori testuali.
- [Conferma](/it/smart/actions/confirm/) — chiedere conferma senza visualizzare campi.
