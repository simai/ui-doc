---
title: "Selezione con ricerca"
description: "Consente di cercare persone o elementi per nome e di scegliere uno o più risultati. La ricerca può essere fornita dal sito."
---

# Selezione con ricerca

:badge[sf-input-lookup]{variant=outline scheme=on-surface size=1/2} :badge[1.19.0]{variant=outline scheme=on-surface size=1/2}

Questo controllo permette di cercare una persona o un oggetto per nome. I risultati possono mostrare avatar, nome e descrizione. Puoi selezionare un solo elemento o più elementi, ciascuno rappresentato da un’etichetta rimovibile. Con la ricerca fornita dal sito, il controllo può interrogare cataloghi di qualsiasi lunghezza.

## Esempio

Aggiungi partecipanti al gruppo: digita una lettera, scegli una persona e prova a rimuovere l’etichetta. Il limite è di tre partecipanti. Gli eventi compaiono nel registro sotto l’esempio.

:::example {id="smart-components/lookup/overview" label="Partecipanti" preview=sandbox log_console=true log_open=false}
:::

Assegna un’etichetta e un nome per il modulo. L’applicazione fornisce le opzioni:

```html
<sf-input-lookup label="Partecipanti" name="members" multiple></sf-input-lookup>
```

## Quando usarlo

- **Elenco lungo di persone o oggetti.** Usalo per partecipanti, responsabili, clienti o prodotti che conviene cercare per nome.
- **Ricerca sul server.** Il sito interroga un catalogo che la pagina non deve caricare per intero.

## Quando scegliere un altro controllo

- **Fino a sette opzioni note.** Usa [pulsanti di opzione](/it/smart/forms/radio/) o un [elenco a discesa](/it/smart/navigation/dropdown/).
- **Testo libero.** Usa un [campo di testo](/it/smart/forms/inputs/).
- **Opzioni indipendenti.** Usa una [casella di controllo](/it/smart/forms/checkbox/).

## Operazioni frequenti

### Aiuto accanto all’etichetta

`help` • [attributi](#attributi)

Con `help` compare un punto interrogativo accanto all’etichetta, che apre una spiegazione su richiesta senza modificare l’altezza della riga. Il nome accessibile richiama l’etichetta, per esempio «Maggiori informazioni: Osservatori». Per un suggerimento sempre visibile sotto il campo usa `hint`.

:::example {id="smart-components/lookup/help" label="Aiuto accanto all’etichetta"}
:::

### Selezione singola o multipla

`multiple`, `max-items` • [attributi](#attributi)

Senza `multiple`, la scelta diventa il valore del campo e chiude l’elenco. Restano visibili il nome e il pulsante per cancellarlo. Nell’esempio scegli il responsabile.

:::example {id="smart-components/lookup/single" label="Responsabile"}
:::

Con `multiple` gli elementi appaiono come etichette nell’ordine di selezione e l’elenco rimane aperto, come nell’[esempio](#esempio). Con `max-items` puoi limitare la selezione: se si supera la soglia compare un messaggio come «Non più di 3».

### Ricerca sul server

`provider`, `min-length`, `max-results`, `exclude` • predefinito: `min-length="2"` • [attributi](#attributi)

Il sito risponde tramite la funzione `provider`. Nell’esempio una pausa simula la rete. Digita «an» per ottenere più risultati di una pagina e usare «Mostra altro», «zz» per nessun risultato, «errore» per simulare un errore con il pulsante «Riprova» o «senza rete» per rendere la ricerca indisponibile. Il controllo esclude Anna Bianchi dai risultati tramite `exclude`: chi invia l’invito non può invitare sé stesso.

:::example {id="smart-components/lookup/provider" label="Ricerca sul server" preview=sandbox log_console=true log_open=false}
:::

```js
const lookup = document.querySelector('sf-input-lookup[name="invitees"]');
lookup.provider = async (query, {cursor, limit, signal}) => {
  const response = await fetch(`/api/people?q=${encodeURIComponent(query)}&cursor=${cursor ?? ''}&limit=${limit}`, {signal});
  return response.json(); // {items, nextCursor} oppure {status: 'unavailable'}
};
```

| Risposta di `provider` | Risultato |
|:---|:---|
| `{items}` | Mostra le righe o, con un elenco vuoto, «Nessun risultato». |
| `{items, nextCursor}` | Mostra le righe e «Mostra altro». La richiesta seguente riceve il cursore. |
| `{status: "unavailable"}` | Mostra «Ricerca non disponibile». |
| Errore | Mostra il messaggio di errore e «Riprova». |

- Sotto `min-length` indica quanti caratteri digitare e sospende le richieste.
- Dopo la pausa `debounce` (120 ms), il controllo chiama `provider`. Annulla tramite `signal` la chiamata precedente e scarta risposte tardive.
- `max-results` stabilisce la quantità richiesta. Un blocco pieno può essere l’ultimo: solo `nextCursor` indica altri risultati.
- Con `exclude` il componente filtra ogni risposta, per esempio per nascondere la persona che ha eseguito l’accesso o chi è già nel gruppo.

Per un elenco breve e stabile puoi passare tutti i valori in `options`. La ricerca avviene nel componente senza `provider`, come negli altri esempi. Imposta `options` e `exclude` come proprietà o tramite un figlio `<script type="application/json" data-sf-settings>`. Imposta `provider` come proprietà.

### Suggerimenti all’ingresso nel campo

`suggest` • [attributi](#attributi)

Con `suggest`, quando il campo vuoto riceve il focus, il componente invia subito una ricerca vuota: la pagina può rispondere con le scelte recenti o le opzioni più frequenti. Senza suggest appare l’indicazione sul numero minimo di caratteri.

Durante la ricerca i risultati precedenti restano visibili con minore enfasi. Se la risposta tarda più di un secondo compare «Ricerca…» con un indicatore. Le parti di nome e descrizione corrispondenti alla query usano un peso tipografico medio.

:::example {id="smart-components/lookup/suggest" label="Scelte recenti al focus" preview=sandbox log_console=true log_open=false}
:::

### Creazione di una voce

`create` • [attributi](#attributi)

Con `create` compare in fondo «Crea “…”» quando il testo non coincide esattamente con un elemento trovato o già scelto. Attivando la riga viene emesso `sf-input-lookup-create` con il testo. L’applicazione crea il record e risponde con `detail.respond()`: il controllo seleziona il nuovo elemento oppure mostra l’errore sotto l’elenco. Con `create="email"` compare «Aggiungi l’indirizzo …» solo per un indirizzo email.

Nell’esempio digita «urgente» e scegli il comando di creazione. Prova anche «u»: l’applicazione rifiuta un nome con meno di due lettere.

:::example {id="smart-components/lookup/create" label="Etichette con creazione" preview=sandbox log="input change sf-input-lookup-create" log_console=true log_open=false}
:::

```js
tags.addEventListener('sf-input-lookup-create', (event) => {
  event.detail.respond(api.createTag(event.detail.text)); // {value, label} oppure {error}
});
```

### Su telefono

Sotto la soglia `lg` l’elenco si apre in un pannello sopra la pagina con il campo di ricerca in alto e i risultati sotto. «Fatto» chiude il pannello. Riduci la larghezza dell’[esempio](#esempio) usando il controllo del riquadro per provarlo.

## Presentazione

### Aspetto

`appearance` • predefinito: `bordered` • [attributi](#attributi)

Adatta il controllo allo sfondo con gli stessi [aspetti del campo di testo](/it/smart/forms/inputs/#aspetto).

:::example {id="smart-components/lookup/appearance" label="Aspetti del campo"}
:::

### Dimensioni

`size` • predefinito: `1` • [attributi](#attributi)

Scegli la stessa misura degli altri controlli del modulo. A parità di misura il campo, il campo di testo e il pulsante hanno la stessa altezza.

:::example {id="smart-components/lookup/sizes" label="Misure"}
:::

## Stati

### Errore

`required`, `invalid`, `error-message` • [attributi](#attributi)

Con `required` il modulo non può essere inviato senza una scelta. Il messaggio sotto il campo indica che cosa selezionare.

:::example {id="smart-components/lookup/state-error" label="Campo con errore"}
:::

### Sola lettura

`readonly` • [attributi](#attributi)

Le scelte restano visibili e vengono inviate con il modulo; non compaiono la ricerca né i pulsanti di rimozione.

:::example {id="smart-components/lookup/state-readonly" label="Sola lettura"}
:::

### Disabilitato

`disabled` • [attributi](#attributi)

Un campo disabilitato non cerca, non accetta modifiche e non viene inviato con il modulo.

:::example {id="smart-components/lookup/state-disabled" label="Campo disabilitato"}
:::

## Uso da codice

### Valore ed eventi

`value` • [eventi](#eventi)

- Per una sola scelta il valore è `{value, label}` o `null`.
- Con `multiple` è un elenco di `{value, label}` nell’ordine di scelta o un elenco vuoto.
- Un elemento può avere `caption` e `avatar` (`{src}` o `{initials}`). Il valore li conserva per mostrare l’etichetta senza un’altra richiesta.
- Il modulo invia solo i valori, uno per ogni scelta; le etichette restano nella pagina.

Il formato coincide con il campo di riferimento nella [scheda delle proprietà](/it/sets/view/properties/).

| Evento | Quando viene emesso |
|:---|:---|
| `input`, poi `change` | Quando cambia la selezione tramite scelta, rimozione di un’etichetta o Backspace nel campo vuoto. |
| `sf-input-lookup-create` | Quando viene attivato il comando di creazione. Rispondi tramite detail.respond(). |

Il campo `detail` contiene `{value, item, action}`, con `action` uguale ad `added`, `removed` o `replaced`. Scrivere una query non modifica il valore. Modifiche da codice, ripristino del modulo e ripristino del browser non emettono eventi. L’[esempio](#esempio) mostra gli eventi nel registro.

```js
const members = document.querySelector('sf-input-lookup[name="members"]');
members.addEventListener('change', (event) => {
  console.log(event.detail.action, event.detail.value);
});
```

## Accessibilità

- Il campo è un combobox con aria-expanded, aria-controls e aria-activedescendant. L’elenco è una listbox e le righe hanno ruolo option con aria-selected.
- Le frecce scorrono le righe; Home e Fine raggiungono la prima e l’ultima. Invio sceglie. Il primo Escape chiude l’elenco, il secondo cancella la query. Backspace con campo vuoto rimuove l’ultima etichetta.
- Il controllo occupa una posizione nella sequenza di Tab. Le frecce orizzontali scorrono le etichette; Canc o Backspace le rimuovono. Il lettore di schermo annuncia nome e posizione, per esempio «Anna Bianchi, 1 di 3, Canc per rimuovere».
- Ricerca, assenza di risultati, errore e limite di selezione vengono annunciati in una regione con ruolo status.
- Bordo, altezza e testo seguono il [campo di testo](/it/smart/forms/inputs/) di pari misura.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Misura di sf-input: determina bordo, spaziatura e testo. Le etichette sono alte quanto la riga del campo; gli avatar nei risultati sono una misura inferiori. |
| `width` | stringa | vuoto | vuoto, `short`, `medium`, `long` | Larghezza massima adatta al contenuto: short per 20 caratteri (data, numero o codice), medium per 28 (nome o telefono), long per 44 (percorso, email o indirizzo). Segue la larghezza del contenitore, la dimensione del testo e la densità. Con testo da 16 px le misure sono 160, 224 e 352 px; a densità compatta 140, 196 e 308 px. |
| `appearance` | stringa | `bordered` | `bordered`, `filled` | Aspetto bordered o filled, come sf-input. |
| `label` | stringa | vuoto | — | Etichetta visibile che identifica campo di ricerca ed elenco. Se manca viene usato aria-label. |
| `placeholder` | stringa | vuoto | — | Testo visibile nel campo di ricerca vuoto. |
| `hint` | stringa | vuoto | — | Suggerimento sempre visibile sotto il campo, incluso nella descrizione accessibile. |
| `help` | stringa | vuoto | — | Aiuto facoltativo tramite sf-help-mark dopo l’etichetta (C133, C153 (8)). Nome accessibile secondo l’etichetta, per esempio «Maggiori informazioni: Osservatori». Non cambia l’altezza della riga. |
| `name` | stringa | vuoto | — | Nome usato nel modulo. Viene inviata una voce per ogni valore scelto, senza etichette. |
| `multiple` | booleano | falso | — | Consente più scelte, visibili come etichette in ordine di selezione. L’elenco resta aperto. Senza attributo una scelta chiude l’elenco. |
| `chips` | stringa | `wrap` | `wrap`, `row` | Per più scelte: wrap dispone tutte le etichette su più righe; row le mantiene su una riga con «+N» per le altre. Attivando «+N» o il campo vengono mostrate tutte, finché il focus rimane nel controllo (C58). |
| `max-items` | numero | `0` | — | Limite per la selezione multipla. La scelta oltre il limite viene rifiutata con un messaggio. Zero indica nessun limite. |
| `min-length` | numero | `2` | — | Numero minimo di caratteri per chiamare provider; sotto tale soglia compare un suggerimento. La ricerca locale in options funziona con qualsiasi lunghezza. |
| `suggest` | booleano | falso | — | Al focus in un campo vuoto chiama provider con una query vuota. Utile per scelte recenti o frequenti. Anche min-length pari a zero consente la ricerca vuota. |
| `max-results` | numero | `20` | — | Limite passato al provider e numero massimo di risultati per risposta. |
| `debounce` | numero | `120` | — | Attesa in millisecondi dall’ultimo carattere prima della chiamata al provider. |
| `maxlength` | numero | `0` | — | Lunghezza massima della query; zero indica nessun limite. |
| `create` | stringa | vuoto | — | Con attributo vuoto o item propone la creazione quando manca una corrispondenza esatta; con email accetta la creazione solo per un indirizzo. Il comando emette sf-input-lookup-create e la pagina risponde tramite detail.respond(). |
| `required` | booleano | falso | — | Impedisce l’invio di un modulo senza scelta (value-missing). |
| `disabled` | booleano | falso | — | Impedisce ricerca, modifica e focus; esclude il valore dal modulo. Lo stesso vale dentro un fieldset disabilitato. |
| `readonly` | booleano | falso | — | Mostra e invia i valori, senza consentire ricerca o rimozione. |
| `invalid` | booleano | falso | — | Stato di errore deciso dall’applicazione. Imposta aria-invalid e mostra error-message. |
| `error-message` | stringa | vuoto | — | Messaggio che sostituisce il suggerimento nello stato di errore. |
| `aria-label` | stringa | vuoto | — | Nome accessibile per il campo e l’elenco quando manca un’etichetta visibile. |
| `options` | elenco | `[]` | — | Dati completi per una ricerca locale: `[{value, label, caption?, avatar?, icon?}]`. Come proprietà o tramite data-sf-settings. Il controllo evidenzia le corrispondenze nel nome e nella descrizione. |
| `exclude` | elenco | `[]` | — | Valori esclusi sia da options sia dai risultati del provider, per esempio i partecipanti già aggiunti. Come proprietà o JSON nella pagina. |
| `provider` | oggetto | `null` | — | Funzione asincrona `(query, {cursor, limit, signal})`. Restituisce items con value, label, caption, avatar (src o initials), icon e intervalli match facoltativi per label e caption. nextCursor indica la continuazione e notice un messaggio della pagina. Per indisponibilità restituisci `{status: "unavailable"}`; un errore consente di riprovare. |
| `value` | oggetto | `null` | — | Per una scelta: {value, label} o null; per più scelte: elenco in ordine o [] quando vuoto. Si conservano descrizione e avatar. L’assegnazione da codice o in JSON non emette eventi. Per un valore singolo si può cercare la corrispondenza in options. |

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
| `search(query: string)` | booleano | Imposta la query, apre l’elenco e avvia subito la ricerca senza debounce. Restituisce false se il campo è disabilitato o di sola lettura. |
| `retry()` | booleano | Ripete l’ultima chiamata al provider con query e cursore precedenti. Restituisce false se non esiste una richiesta da ripetere. |
| `close()` | booleano | Chiude l’elenco e interrompe la ricerca corrente, conservando la query. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `input` | `{ value: object, item: object, action: string }` | Quando una scelta o rimozione modifica il valore. Precede change e contiene gli stessi dati. La digitazione della query non propaga il proprio input. |
| `change` | `{ value: object, item: object, action: string }` | Una volta per ciascuna scelta o rimozione. value è il nuovo valore, item l’elemento interessato e action indica added, removed o replaced. Per una voce appena creata compare anche created: true. Assegnazione da codice, reset e ripristino non emettono questo evento. |
| `sf-input-lookup-create` | `{ text: string, kind: "item" \| "email", respond: string }` | Quando viene attivato il comando per creare un elemento o aggiungere un indirizzo. L’applicazione risponde con detail.respond() passando una voce creata, un errore o una promessa del risultato. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-input-lookup>`, contratto `smart.input-lookup`, versione `1.19.0` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Il server riserva un blocco con `data-sf-skeleton="block"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Combobox con etichetta o aria-label. Digita per cercare, usa le frecce per aprire e scorrere, Invio per scegliere ed Escape per chiudere. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-lookup` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-lookup` |

## Vedi anche

- [Elenco a discesa](/it/smart/navigation/dropdown/) — per un elenco breve e stabile senza ricerca.
- [Campo di testo](/it/smart/forms/inputs/) — controllo delle stesse dimensioni per testo libero.
