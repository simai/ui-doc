---
title: "Navigazione tra pagine"
description: "Collega pagine o passaggi adiacenti, ad esempio capitoli, voci, passaggi di una procedura guidata o lezioni. Può mostrare il numero di voci."
---

# Navigazione tra pagine

:badge[sf-pager]{variant=outline scheme=on-surface size=1/2} :badge[1.4.7]{variant=outline scheme=on-surface size=1/2}

La navigazione tra pagine collega elementi adiacenti in una sequenza: due pagine della documentazione, due articoli del blog, due prodotti o due schede di record nell’amministrazione. Per un elenco numerato (1, 2, 3…) usa la [Paginazione](/it/smart/navigation/pagination/). Per le fasi di un processo usa i [Passaggi](/it/smart/navigation/steps/). Per muoverti all’interno della stessa pagina usa il [Sommario](/it/smart/navigation/contents/).

## Esempio

:::example {id="smart-components/pager/overview" label="Due carte sotto una pagina" preview=sandbox log="sf-pager-navigate sf-pager-change" log_console=true log_open=false}
:::

Le schede in questa pagina rimandano alla documentazione. Gli esempi annullano la navigazione per tenervi sulla pagina. Il registro mostra la richiesta `sf-pager-navigate`.

## Markup

Fornire uno dei due ingressi.

- ** Destinazioni precedenti e successive.** Utilizza `prev-href`, `prev-title`, `next-href` e `next-title` per `cards` e `row`. Il server rende i collegamenti ordinari che funzionano senza JavaScript.
- **Un elenco e la sua posizione attuale.** Usa `items` per un elenco di `{id, title, href?}` voci e `current` per l'indice basato su zero. Il `counter` utilizza questo modulo. Gli stili `cards` e `row` leggono anche le loro destinazioni dall'elenco quando i singoli attributi di destinazione sono assenti.

```html
<sf-pager prev-href="/docs/install/" prev-title="Integrazione"
  next-href="/docs/fields/" next-title="Campi di ingresso"></sf-pager>

<sf-pager appearance="counter" current="2" total="240" list-href="/orders/?page=1" keys>
  <script type="application/json" data-sf-settings>
    {"items": [{"id": "1040", "title": "Richiesta № 1040"}, {"id": "1041", "title": "Richiesta № 1041"},
               {"id": "1042", "title": "Richiesta № 1042"}, {"id": "1043", "title": "Richiesta № 1043"}]}
  </script>
</sf-pager>
```

Passare `items` come proprietà o in un'isola JSON all'interno dell'elemento, come nel secondo tag. Non è un attributo.

Il cercapersone visualizza collegamenti, pulsanti e testo di posizione, gestisce l'input della tastiera e richiede l'autorizzazione prima di navigare. La pagina carica il lotto successivo di record e apre il record selezionato.

## Varianti

Impostare `appearance` per scegliere il layout. Le etichette Indietro e Avanti e il testo della posizione seguono la lingua della pagina.

### Schede

`appearance` • valore predefinito `cards` • [riferimento](#attributi)

Utilizzare `appearance="cards"` (predefinito) per due carte sotto una pagina di documentazione: “ ⁇  Indietro / titolo” e “Next  ⁇  / titolo”. Una destinazione mancante si riserva ancora il suo spazio, quindi la carta successiva rimane nella seconda colonna della prima pagina.

:::example {id="smart-components/pager/first-page" label="Schede"}
:::

### Barra orizzontale

`appearance` • valore predefinito `cards` • [riferimento](#attributi)

Utilizzare `appearance="row"` sotto un post di blog, news o prodotto. I titoli appaiono alle estremità opposte di una riga, ciascuna prendendo fino a due righe. Sui telefoni si impilano. La direzione è annunciata per lo schermo lettori e nascosto visivamente.

:::example {id="smart-components/pager/row" label="Barra orizzontale"}
:::

### Contatore

`appearance`, `total`, `has-next`, `list-href`, `keys` • [riferimento](#attributi)

Utilizzare `appearance="counter"` per una vista record con una posizione come “ ⁇  3 di 240  ⁇ .” Qualcuno che ha aperto una richiesta da un elenco può spostarsi tra le richieste vicine senza riaprire l’elenco.

- **Conta l'intero elenco.** Impostare `total` sul conteggio record completo e `current` sulla posizione del record aperto in esso. Conservare solo i record caricati in `items`. Al bordo del lotto caricato, il pager richiede ancora la navigazione. L'evento `sf-pager-navigate` porta il record successivo `index` e un `id` vuoto. Caricare il lotto successivo e aggiungerlo a `items`.
- **Conteggio sconosciuto.** Senza `total`, la posizione dice “3 di molti”. Successivamente rimane disponibile mentre `has-next` indica un altro record.
- **Tastiera.** Abilitare `keys` per navigare con `←`, `→`, `[` o `]` quando la messa a fuoco è al di fuori di un campo di input.
- **Ritorno alla lista.** Impostare `list-href` all'URL originale della lista, preservando i filtri e il numero di pagina. Viene visualizzato un collegamento icona "Torna alla lista" a bassa enfasi prima delle frecce.

L'elenco di esempio ha 240 richieste, con le prime 20 caricate. Naviga per richiedere 1060 per caricare la seconda pagina.

:::example {id="smart-components/pager/counter" label="Contatore" log="sf-pager-navigate sf-pager-change" log_open=false}
:::

### Dimensione

`size` • valore predefinito `1` • [riferimento](#attributi)

Utilizzare `size` per scegliere `1` (predefinito) o `1/2` dalla scala di dimensioni. Pulsanti, testo, immagini e spaziatura interna della scheda scala insieme.

:::example {id="smart-components/pager/sizes" label="Due taglie"}
:::

## Comportamento

### Schede o paginazione

Per le pagine numerate di un elenco lungo con un selettore delle dimensioni della pagina, utilizzare [ Pagination ](/it/smart/navigation/pagination/) . Per un processo, utilizzare [ Steps ](/it/smart/navigation/steps/). Per i contatori e punti immagine, vedere [ Gallery ](/it/smart/content/gallery/) and [ Carousel ](/it/smart/content/slider/).

### Consenso alla navigazione

Prima di qualsiasi navigazione utente, incluso il seguente link, il cercapersone emette una richiesta annullabile di `sf-pager-navigate` con `{direction, index, id, href}`. Il `direction` è `prev`, `next` o `go-to`. Il `index` è la posizione dell'elenco della destinazione o `null` per una destinazione fornita da `prev-href` o `next-href`. Chiama `preventDefault()` per rimanere sul record corrente quando non ha salvato le modifiche o lascia che la pagina di navigazione sia gestita.

:::example {id="smart-components/pager/validation" label="Permettere la navigazione"}
:::

```js
pager.addEventListener('sf-pager-navigate', (event) => {
  if (form.dataset.dirty === 'true') event.preventDefault();
});
```

In modalità  `counter` , un elemento con  `href`  si apre quando la richiesta è consentita.

### Evento dopo la navigazione

`sf-pager-change` segnala un cambiamento di `items` fatto dall'uomo: `{previous, current, complete, item}`. Il link di uscita porta il browser, e gli eventi `sf-pager-change` non sono presenti. Le azioni e il valore che è stato fatto dall'esterno non lo inviano nemmeno.

### Azioni

Utilizzare `prev()`, `next()` e `goTo({index})` per navigare dopo la stessa richiesta annullabile come un utente premere. Questi metodi omettono `sf-pager-change`. Ogni restituisce `applied` o `refused`. La navigazione viene rifiutata ad un confine, per l'elemento corrente, o se la richiesta viene annullata.

### Etichette

Impostare `label` per assegnare il nome al punto di riferimento di navigazione. Il suo nome predefinito è “Pagine adiacenti”. Utilizzare `prev-label` e `next-label` per sostituire Back e Next.

### Aspetto

Il cercapersone utilizza i ruoli a tema: `--sf-primary` per i collegamenti, `--sf-on-surface-variant` per le note, `--sf-surface-card` per le carte e `--sf-outline-variant` per i bordi delle carte ( `--sf-primary-outline` in hover).

| Variabile | Valore predefinito | Cosa cambia |
| :--- | :--- | :--- |
| `--sf-pager-gap` | `var(--sf-ui-1--text-space-x)` | distanza tra le parti |
| `--sf-pager-card-background-color` | `var(--sf-surface-card)` | Riempimento di carte |
| `--sf-pager-card-border-color` | `var(--sf-outline-variant)` | Il suo territorio |
| `--sf-pager-card-radius` | `var(--sf-radius--ui)` | Il loro arrotondamento |
| `--sf-pager-link-color` | `var(--sf-primary)` | nomi su carte e linee |
| `--sf-pager-meta-color` | `var(--sf-on-surface-variant)` | parole di indirizzo e linea di posizione |

### Primo rendering

Carte e righe sono collegamenti definiti dalle impostazioni delle stringhe. La loro istantanea corrisponde al markup reso dal server, funziona prima del caricamento di JavaScript e riserva lo stesso spazio. Il contatore riserva spazio dalle sue impostazioni e tronca il testo della singola riga di posizione con un'ellissi.

## Accessibilità

- Il componente rende un  `<nav>`  denominato da  `label` .
- I link hanno  `rel="prev"`  e  `rel="next"` . I loro nomi includono la direzione e il titolo.
- Il testo della posizione è una regione dal vivo educata. I lettori di schermo annunciano la nuova posizione dopo la navigazione.
- I pulsanti delle icone contatore sono denominati “Registro precedente” e “Registro successivo”. Il link dell’icona è chiamato “Torna all’elenco”.
- Se un pulsante viene disattivato alla fine dell'elenco, lo stato attivo passa all'altro pulsante.
- `keys` lascia i tasti freccia nei campi di input da soli e ignora le chiavi già gestite da un altro componente. Frecce inversa su una pagina da destra a sinistra.
- Le animazioni di transizione si fermano quando  `prefers-reduced-motion`  è abilitato.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `appearance` | stringa | `cards` | `cards`, `row`, `steps`, `course`, `counter` | Come mostrare gli elementi adiacenti. cards presenta due schede con «Precedente» o «Successivo» e il titolo, ad esempio in fondo a una pagina di documentazione. row mostra i titoli degli articoli su un massimo di due righe, uno sotto l’altro su telefono. counter mostra «‹ 3 di 240 ›» nella scheda di un record, indicando la posizione nell’intero elenco (total, has-next), con navigazione da tastiera e ritorno all’elenco (list-href). Fino al 1º gennaio 2027 sono supportati anche steps («Indietro», «Passaggio 2 di 5», «Avanti» nella procedura sf-wizard) e course (punti delle lezioni e lezione successiva). Per contatori e punti delle immagini vedi sf-gallery e sf-slider. |
| `size` | stringa | `1` | `1/2`, `1` | Dimensione: I pulsanti, il testo, le immagini e le indentazioni delle schede dipendono da loro. |
| `prev-href` | stringa | vuoto | — | Indirizzo della pagina precedente (`cards`, `row`). Insieme al titolo genera un normale link sul server, utilizzabile anche senza JavaScript. |
| `prev-title` | stringa | vuoto | — | Titolo della pagina precedente (`cards`, `row`). Senza `prev-href` e `prev-title`, il componente ricava questa voce da `items`. Se non la trova, conserva lo spazio vuoto. |
| `next-href` | stringa | vuoto | — | Indirizzo della pagina successiva (`cards`, `row`). |
| `next-title` | stringa | vuoto | — | Titolo della pagina successiva (`cards`, `row`). |
| `total` | intero | `0` | da 0 | In counter indica il numero complessivo di record su tutte le pagine («3 di 240»). current è l’indice, da zero, nell’intero elenco. Oltre i record già caricati in items viene comunque emesso navigate con l’indice richiesto, così l’applicazione può caricare quella pagina. Con 0 il totale coincide con la lunghezza di items oppure resta sconosciuto con has-next. |
| `has-next` | sì/no | no | — | Counter senza totale: l' applicazione dice che c'è un input. Il posto è come 4,3 di molti e il file è stato attivato finora. |
| `list-href` | stringa | vuoto | — | Counter: l' indirizzo della lista di cui è stata aperta la voce (filtro e pagina salva l' applicazione). Se selezionata, c'è un riferimento silenzioso alla lista delle frecce. |
| `label` | stringa | — | — | Nome della guida di navigazione; se non è stato selezionato il  più vicino pagine o pagine di / Addjacent sulla pagina. |
| `prev-label` | stringa | — | — | Parola precedente e pulsante "Indietro"; se non è stato scritto "Indietro" o "Back." |
| `next-label` | stringa | — | — | Se non è stato selezionato il lato successivo o il pulsante successivo, si farà riferimento a esso. |
| `done-label` | stringa | — | — | Se non è stato selezionato ° Goto o °Done. |
| `keys` | sì/no | no | — | Freccia sinistra e Freccia destra raggiungono gli elementi precedente e successivo. L’ordine si inverte nelle pagine da destra a sinistra. Nella variante counter funzionano anche [ e ], quando il focus non si trova in un campo e il tasto non è già gestito da un altro componente. |
| `current` | intero | `0` | da 0 | Il posto attuale è `items`, a partire da 0. |
| `complete` | sì/no | no | — | La sequenza è terminata: l’ultimo passaggio è completo o il corso è stato concluso (`steps`, `course`). |
| `items` | elenco | `[]` | — | Pagine, passi, lezioni o registrazioni di ordine, ogni `{id, title, href?, meta?}`; `current` ° posto in questa lista. Proprietà o isole JSON, stampate dal server. `meta` ï nota di lezione, per esempio 4,6 minuti. |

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
| `prev()` | oggetto | Torna alla voce precedente. Prima emette `sf-pager-navigate`. Se la pagina annulla la richiesta o la prima voce è già attiva, restituisce un rifiuto. Come per un valore impostato dall’esterno, non emette un evento di modifica. |
| `next()` | oggetto | Passa alla voce successiva. All’ultimo passaggio o all’ultima lezione conclude la sequenza (`direction` `finish`, `complete` true). Prima emette `sf-pager-navigate` e non emette un evento di modifica. Rifiuta la richiesta se non ci sono altre voci o se la pagina la annulla. |
| `goTo(args: object)` | oggetto | Passa ad un punto con l'indice `index` (entro il limite di `items`) dopo la stessa richiesta, senza modifiche; rinuncia al punto corrente o se la pagina ha annullato la richiesta. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `sf-pager-navigate` | `{ direction: "prev" \| "next" \| "finish" \| "restart" \| "go-to", index: number\|null, id: string\|null, href: string\|null }` | L’utente ha richiesto un’altra pagina, un altro passaggio o record. La pagina può annullare la richiesta per restare sulla voce corrente, ad esempio in caso di dati non validi, oppure per gestire direttamente la navigazione. `index` indica la posizione della destinazione in `items` (quella corrente per `finish`), `null` il lato definito da `prev-href`/`next-href`. Per un link, dopo la richiesta il browser segue l’indirizzo. |
| `sf-pager-change` | `{ previous: number, current: number, complete: boolean, item: object\|null }` | Conferma la navigazione in `items` avviata dall’utente tramite pressione, tastiera o un lato di `items`. Indica posizione precedente, posizione corrente, eventuale conclusione della sequenza e voce corrente. Non viene emesso per le azioni programmatiche o per un valore impostato dall’esterno. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-pager>`, contratto `smart.pager` versione `1.4.7` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Durante il caricamento compare un segnaposto a blocco. Il server imposta `data-sf-skeleton="block"`. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il componente espone un’area di navigazione con un nome accessibile predefinito. `Tab` percorre i link e i pulsanti in ordine. `Enter` o `Spazio` attivano un pulsante e `Enter` apre un link. Con l’attributo `keys`, `←` e `→` raggiungono il record precedente o quello successivo. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/pager` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-pager` |

## Vedi anche

- [Paginazione ](/it/smart/navigation/pagination/) ] naviga in un elenco per numero di pagina.
- [Steps ](/it/smart/navigation/steps/)  mostra le fasi del processo senza pulsanti di navigazione.
- [Tabella dei contenuti ](/it/smart/navigation/contents/)  collegamenti a sezioni in una pagina.
