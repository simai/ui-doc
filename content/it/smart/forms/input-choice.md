---
title: "Selezione tramite schede"
description: "Permette di scegliere una o più schede, ognuna con titolo, spiegazione e icona."
---

# Selezione tramite schede

:badge[sf-input-choice]{variant=outline scheme=on-surface size=1/2} :badge[1.12.1]{variant=outline scheme=on-surface size=1/2}

Campo che consente di scegliere una o più opzioni presentate come schede. Ogni scheda contiene un titolo e una descrizione, con eventuali prezzo, tempi, immagine o etichetta. È adatto a pochi elementi che richiedono una spiegazione, come metodi di spedizione e pagamento, tariffe, moduli e modelli di sito. Tutte le opzioni sono subito visibili e sul telefono si dispongono in colonna.

Per elenchi lunghi o per opzioni che non richiedono spiegazioni, consulta [Pulsanti di opzione](/it/smart/forms/radio/), [Casella di controllo](/it/smart/forms/checkbox/) o [Elenco a discesa](/it/smart/navigation/dropdown/).

## Esempio

:::example {id="smart-components/input-choice/overview" label="Consegna" preview=sandbox}
:::

## Markup

Fornire opzioni tramite  `items`  come proprietà, un blocco JSON  `<script type="application/json" data-sf-settings>`  all'interno del tag o un attributo JSON.

```html
<sf-input-choice layout="list" label="Consegna" name="delivery" value="pickup">
  <script type="application/json" data-sf-settings>{"items": [
    {"value": "courier", "label": "Tramite corriere", "caption": "Lo faremo in un intervallo di tempo conveniente.", "price": "350 ₽", "term": "2–3 giorni"},
    {"value": "pickup", "label": "Luogo di estradizione", "caption": "Più 2 000 Posti per paese", "price": "150 ₽", "term": "1–2 giorni", "badge": "Guadagni"}
  ]}</script>
</sf-input-choice>
```

Campi di opzione:

| Campo | | Valore |
| :--- | :--- | :--- |
| `value` | Obligatorio | Valore inviato con il modulo. Le opzioni senza valore o con un valore duplicato vengono ignorate. |
| `label` | | Nome sulla carta; puoi `title`. Senza di essa, il valore è . |
| `caption` | | Una spiegazione chiamata. |
| `price` | | Prezzo. Nelle righe appare in una colonna alla fine del titolo; nei riquadri appare in fondo alla scheda, sotto il separatore. |
| `term` | | Periodo o periodo a prezzo: 4.200 a 4,3 giorni, __ mese. |
| `image` | | Indirizzo dell' immagine per la configurazione `picture`. |
| `icon` | | L'icona davanti al nome. |
| `badge` | | Il marchio corto che è vicino al nome: "Bello, Nuovo." |
| `disabled` | | Non è possibile scegliere questa carta. |

 `label`  fornisce l'etichetta sopra le carte e nomina il gruppo.  `hint`  fornisce il suggerimento qui sotto.

## Varianti

### Disposizione

`layout` • predefinito: `tile` • [riferimento](#attributi)

Scegli la disposizione in base alle informazioni da confrontare. Puoi premere un punto qualsiasi della scheda. Sulla riga del titolo compare una casella di controllo o un pulsante di opzione nativo.

**Righe** (`list`). Per spedizioni e pagamenti, le opzioni condividono una cornice con un separatore tra le righe. Il controllo precede il titolo, mentre prezzo e tempi formano una colonna alla fine della riga. `columns` non ha effetto.

:::example {id="smart-components/input-choice/layout-list" label="Righe: pagamento" preview=sandbox}
:::

**Riquadri** (`tile`). Per tariffe e moduli, il controllo appare in alto a destra. Titolo, descrizione e prezzo sono allineati a sinistra. Il prezzo compare in fondo, sotto il separatore.

:::example {id="smart-components/input-choice/layout-tile" label="Piastrelle: piano" preview=sandbox}
:::

**Riquadri con immagine** (`picture`). Per modelli e temi, l’immagine arriva ai bordi della scheda. Il controllo si trova alla fine della didascalia sottostante. Quando il campo è più stretto di 30rem, ad esempio sul telefono, ogni riquadro diventa una riga con l’immagine all’inizio.

:::example {id="smart-components/input-choice/layout-picture" label="Piastrelle immagine: modello di sito" preview=sandbox}
:::

### Selezione singola o multipla

`multiple` • predefinito: disattivato • [riferimento](#attributi)

Senza `multiple` le schede funzionano come pulsanti di opzione e consentono una sola scelta. Con `multiple` ogni scheda ha una casella di controllo e si possono scegliere più opzioni. Una scheda selezionata ha un indicatore pieno, un bordo nel colore primario e uno sfondo tenue, così la selezione si riconosce anche senza distinguere i colori.

:::example {id="smart-components/input-choice/multiple" label="Diverse scelte: moduli" preview=sandbox}
:::

### Icona titolo

`icon` dell’opzione • [riferimento](#attributi)

Un’icona aiuta a distinguere a colpo d’occhio opzioni senza prezzo o immagine, come tipi di sito, sezioni o metodi di accesso. Usala per tutte le opzioni dello stesso campo oppure per nessuna.

:::example {id="smart-components/input-choice/icons" label="Icone: tipo di sito" preview=sandbox}
:::

### Griglia

`columns` • predefinito: `auto` • [riferimento](#attributi)

`auto` riempie lo spazio con schede larghe almeno `--sf-choice-min-inline-size` (15rem). Un numero da `1` a `4` indica il massimo di colonne. Se lo spazio è insufficiente il numero diminuisce. Sul telefono le schede si dispongono automaticamente in colonna.

:::example {id="smart-components/input-choice/columns" label="Griglia: auto, 2 e 1" preview=sandbox}
:::

## Stati

### Errore e stati disabilitati

`invalid`, `error-message`, `disabled` • [riferimento](#attributi)

La pagina imposta `invalid` quando il campo non è valido. Le schede non selezionate assumono un bordo di errore e sotto compare `error-message` al posto di `hint`. `disabled` disabilita tutte le schede ed esclude il valore dall’invio. Per disabilitare una sola scheda, imposta `disabled` sull’opzione, come nell’esempio precedente.

:::example {id="smart-components/input-choice/states" label="Errore e campo disabilitato" preview=sandbox}
:::

## Comportamento

### Valore nel modulo

`name`, `value`, `required` • [riferimento](#attributi)

`value` contiene il valore selezionato. Con `multiple` contiene i valori separati da virgole nell’ordine delle opzioni, ad esempio `local,s3`. L’attributo `value` determina il valore ripristinato dal reset. Il modulo invia il campo `name` con il valore selezionato, oppure un campo per ciascun valore con `multiple`. Senza selezione il campo viene omesso. Con `required` l’invio viene bloccato.

Da codice puoi assegnare a `value` una stringa o un elenco, ad esempio `field.value = ['local', 's3']`. La proprietà `selected` restituisce l’elenco dei valori selezionati.

Prova a inviare il modulo senza selezionare un tipo, quindi scegline uno e ripeti l’invio. Il registro mostra i dati inviati.

:::example {id="smart-components/input-choice/form" label="Due campi" preview=sandbox log_console=true log_open=false}
:::

### Eventi

Quando si seleziona un’opzione o si deseleziona una casella, il componente emette prima `input` e poi `change`, una volta ciascuno per pressione. In `detail`, `value` contiene il nuovo valore, `values` l’elenco dei valori, `item` l’opzione premuta e `checked` il suo stato di selezione. L’assegnazione di `value` da codice, il reset e il ripristino del modulo non emettono eventi.

:::example {id="smart-components/input-choice/events" label="Eventi" preview=sandbox log_console=true log_open=false}
:::

```js
const field = document.querySelector('sf-input-choice');
field.addEventListener('change', (event) => {
  console.log(event.detail.values);
});
```

## Accessibilità

- Il componente utilizza pulsanti radio nativi e caselle di controllo con il comportamento familiare della tastiera.
- Scelta singola. `Tab` porta alla scheda selezionata o, in mancanza di selezione, alla prima. Le frecce spostano il focus e selezionano la scheda adiacente, tornando alla prima dopo l’ultima.
- Scelta multipla. `Tab` visita ogni scheda. `Spazio` seleziona o deseleziona quella attiva.
- Il gruppo prende il nome da `label` o da `aria-label` dell’elemento e la descrizione dal suggerimento o dall’errore. Ogni scheda usa il proprio titolo come nome e il testo esplicativo come descrizione.
- La messa a fuoco della tastiera disegna un anello intorno alla scheda. Facendo clic non viene visualizzato l'anello.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `searchable` | sì/no | no | — | `appearance="list"` mostra un campo di ricerca sopra le opzioni. Senza provider cerca nei nomi e nelle descrizioni ignorando maiuscole, minuscole e segni diacritici. Con un provider gli trasmette la ricerca. Gli eventi `input` e `change` del campo restano interni. Con la ricerca o un provider, le opzioni già selezionate all’apertura compaiono per prime. Selezionare altre voci mentre l’elenco è aperto non cambia l’ordine. |
| `option-look` | stringa | vuoto | `badge`, `dot` | Aspetto del colore dell’opzione. `badge` presenta il nome in un badge tonale del colore indicato, come in una cella della tabella. `dot` mostra un pallino colorato prima del nome. In assenza di valore si usa la vecchia chiave dell’opzione (`scheme` per il badge, `swatch` per il pallino), altrimenti si usa il badge. La regola vale per tutte le viste. |
| `control-position` | stringa | `start` | `start`, `end` | Posizione della casella di controllo o del pulsante di opzione quando si usa `appearance="list"`. `start` lo colloca prima del nome, come previsto; `end` lo colloca alla fine della riga, che occupa tutta la larghezza dell’elenco (pannello del filtro per un campo). Nell’ordine del documento il controllo rimane sempre il primo elemento. |
| `panel` | sì/no | no | — | `appearance="list"` presenta la scelta in un pannello a discesa, ad esempio per filtrare un campo. La ricerca forma l’intestazione, come nell’elenco aperto di `sf-dropdown`. Occupa tutta la larghezza e ha un bordo sottile e spaziatura verticale del pannello (48, sul telefono 44). L’icona si allinea con le immagini delle righe o, in loro assenza, con l’estremità delle righe. Il testo si allinea ai nomi. Le righe rispettano il rientro del pannello e la normale spaziatura tra immagine e nome. Durante una ricerca a scelta multipla, la prima riga «Seleziona i risultati (N)» seleziona gli N risultati ancora da scegliere. |
| `multiple` | sì/no | no | — | Consente di scegliere più opzioni. Ogni scheda funziona come casella di controllo. Senza l’attributo le schede funzionano come pulsanti di opzione e consentono una sola scelta. |
| `appearance` | stringa | `cards` | `cards`, `list` | `cards` presenta schede nelle disposizioni `tile`, `list` o `picture` (C28). `list` (C165 (1)) presenta un gruppo di caselle o pulsanti di opzione. L’etichetta funge da titolo (testo `1`, peso medio) con i suoi indicatori «*» e «?». Seguono il suggerimento e una riga per opzione, con le classi usate da sf-checkbox e sf-radio: 40 alla dimensione `1`, 60 con la descrizione. Sono selezionabili il controllo e il suo testo. L’errore compare con un’icona sotto l’ultima riga. Le righe omettono icone, badge, prezzi, tempi e immagini delle opzioni. Entrambe le viste condividono valore, invio del modulo, tasti ed eventi. |
| `layout` | stringa | `tile` | `tile`, `list`, `picture` | Disposizione delle schede (C28). tile crea una griglia con il controllo alla fine della riga del titolo. Titolo, descrizione e prezzo sono allineati a sinistra e il prezzo compare in fondo sotto un separatore (tariffe, moduli). list presenta righe separate in una cornice comune, con il controllo all’inizio e prezzo e tempi in una colonna alla fine del titolo (spedizione, pagamento). columns non ha effetto. picture presenta immagini a tutta larghezza, con didascalia sotto e controllo alla fine della riga del titolo. Nei campi più stretti di 30rem le schede diventano righe con l’immagine all’inizio. |
| `flow` | stringa | `auto` | `auto`, `row`, `column` | Disposizione delle righe nella vista `list` (C165 (3)). Vale solo per `list`; `layout` resta riservato alle schede. `auto` dispone in orizzontale fino a tre opzioni brevi (nome di massimo 20 caratteri, senza spiegazione), altrimenti le impila. `row` le affianca con spaziatura `--sf-space-1` e va a capo quando necessario. Sotto 24rem (soglia g2 del contenitore) passa a una colonna, tipicamente sul telefono, mentre a metà colonna del modulo le opzioni possono restare affiancate. `column` le dispone una sotto l’altra. |
| `columns` | stringa | `auto` | `auto`, `1`, `2`, `3`, `4` | Griglia per tile e picture. auto riempie la larghezza con schede larghe almeno --sf-choice-min-inline-size (15rem). Un numero indica il massimo di colonne: diminuiscono quando una scheda diventerebbe troppo stretta, fino a una sola sul telefono. list usa sempre una colonna. |
| `label` | stringa | vuoto | — | Etichetta sopra le schede e nome accessibile del gruppo. Se manca, il gruppo prende il nome da `aria-label` dell’elemento. |
| `hint` | stringa | vuoto | — | Riga sotto carta; descrive il gruppo. |
| `help` | stringa | vuoto | — | Testo di approfondimento dietro «?» (sf-help-mark, vista C133), dopo l’etichetta (C153 (8), C165 (1)). Dimensione `1/3`, distanza `--sf-space-1/4` dall’etichetta e allineamento alla sua linea per preservare l’altezza della riga. Il nome accessibile richiama l’argomento («Altre informazioni: [etichetta]», `lang` del runtime `help`). Se il testo è vuoto il simbolo non compare. |
| `name` | stringa | vuoto | — | Nome del campo inviato con il valore selezionato. Con `multiple` il modulo invia un campo per ciascun valore. |
| `required` | sì/no | no | — | Il modulo non viene inviato fino a quando non viene selezionato nulla (value-missing). |
| `disabled` | sì/no | no | — | Le schede non ricevono il focus e non possono essere selezionate. Il valore viene escluso dall’invio. Lo stesso vale con `fieldset` disabilitato. `disabled` su un’opzione disabilita solo quella scheda. |
| `invalid` | sì/no | no | — | La pagina segnala che il campo non è valido. Le schede non selezionate mostrano un bordo di errore e sotto compare `error-message`. |
| `error-message` | stringa | vuoto | — | Si mostra invece di una traccia mentre il campo si sbaglia. |
| `value` | stringa | vuoto | — | Valore selezionato. Con `multiple` contiene i valori separati da virgole nell’ordine delle opzioni. Senza selezione è vuoto. Il reset ripristina il valore dell’attributo `value`. Assegnare una stringa o un elenco da codice non emette eventi. La proprietà `selected` restituisce i valori in un elenco. |
| `aria-label` | stringa | vuoto | — | — |
| `items` | elenco | `[]` | ad esempio `[{"value":"courier","label":"Tramite corriere","caption":"Lo faremo in un intervallo di tempo conveniente.","price":"350 ₽","term":"2–3 giorni"},{"value":"pickup","label":"Luogo di estradizione","caption":"Più 2 000 Posti per paese","price":"150 ₽","term":"1–2 giorni","badge":"Guadagni"}]` | Opzioni, [{value, label, caption?, icon?, badge?, price?, term?, image?, disabled?}]. Ogni scheda ha titolo (label o title; la vecchia chiave text di sf-dropdown è accettata fino al 2027-01-01 e segnalata in SF.deprecations), descrizione (caption), icona e breve badge (sf-badge) accanto al titolo, prezzo, tempi e immagine. In list, prezzo e tempi appaiono in una colonna alla fine del titolo; in tile e picture in fondo dopo il separatore. In picture l’immagine arriva ai bordi sopra la didascalia. Imposta una proprietà, un’isola JSON o un attributo JSON. Le opzioni senza value o con value duplicato vengono ignorate. In tutte le viste avatar accetta un indirizzo o {image, text} e precede il titolo (sf-avatar nella riga); icon precede il titolo; color può essere uno schema di badge, una tinta della tavolozza o un valore esadecimale e segue option-look. Le vecchie chiavi swatch (pallino) e scheme (badge) restano valide fino al 2027-01-01. |
| `provider` | oggetto | `null` | — | `appearance="list"` carica le opzioni dall’applicazione a gruppi. La funzione asincrona `(query, {cursor, limit, signal})` restituisce `{items, nextCursor?}`, come il provider di `sf-input-lookup`. Il componente richiede il primo gruppo all’assegnazione della funzione, aggiorna i risultati 200 ms dopo l’ultimo tasto e usa `nextCursor` alla fine dello scorrimento. L’ultima riga «Mostra altro» rimane accessibile da tastiera. Un’eccezione o una promise rifiutata mostra un errore con «Riprova». La chiamata precedente viene annullata con `signal` e le risposte superate vengono ignorate. Le opzioni già disponibili (`items`) rimangono per prime: le voci selezionate restano visibili anche se il loro gruppo non è ancora arrivato. Solo proprietà. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `template` | stringa | `default` | — | Nome del template di rendering. `default` è quello integrato. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento generato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento generato, ad esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento con lo stesso nome in camelCase. Ad esempio `icon-start` diventa `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

Il componente non espone metodi pubblici.

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `input` | `{ value: string, values: array, item: object, checked: boolean }` | Una persona ha selezionato un’opzione o, con `multiple`, ha deselezionato una casella. Precede `change` e contiene gli stessi dati. Gli eventi dei controlli interni non escono dal componente. |
| `change` | `{ value: string, values: array, item: object, checked: boolean }` | Un evento per ogni pressione che modifica la scelta. `detail.value` contiene il nuovo valore, `detail.values` i valori selezionati, `detail.item` l’opzione premuta e `detail.checked` il suo stato di selezione. Assegnazioni da codice, reset e ripristino del modulo non emettono eventi. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-input-choice>`, contratto `smart.input-choice` versione `1.12.1` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Non è previsto un segnaposto. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il lettore di schermo annuncia un gruppo di controlli. Fornisci un’etichetta o `aria-label`. Con la scelta singola `Tab` porta alla scheda selezionata (o alla prima); le frecce selezionano quella adiacente, tornando alla prima dopo l’ultima. Con la scelta multipla `Tab` visita le schede e `Spazio` attiva o disattiva quella corrente. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-choice` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-choice` |

## Vedi anche

- [Pulsanti radio ](/it/smart/forms/radio/)  per una scelta da una breve lista senza descrizioni.
- [Checkbox ](/it/smart/forms/checkbox/)  per una singola impostazione sì/no.
- Ricette: [Scelta carte ](/it/recipes/find/choice-cards/) , [Checkout ](/it/recipes/edit/checkout/) 
