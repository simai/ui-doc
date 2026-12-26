---
title: "Elenco a discesa"
description: "Permette di scegliere uno o più valori in un elenco con ricerca, gruppi e disposizione delle voci a griglia."
---

# Elenco a discesa

:badge[sf-dropdown]{value=1.25.3 variant=outline scheme=on-surface size=1/2}

L’elenco a discesa permette di cercare e scegliere uno o più valori. Usalo quando le opzioni sono troppe per un gruppo di [pulsanti di opzione](/it/smart/forms/radio/) o di [caselle di controllo](/it/smart/forms/checkbox/), oppure quando vuoi presentare i valori scelti come tag.

Per una versione in HTML statico senza JavaScript, vedi [Elenco a discesa con classi CSS](/it/components/navigation/dropdown/).

## Esempio

:::example {id="smart-components/dropdown/overview" label="Selezione" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## Markup

Assegna un nome e un’etichetta al campo e inserisci le opzioni come [voci di elenco](/it/smart/content/list-item/) al suo interno.

```html
<sf-dropdown name="status" label="Stato" placeholder="Scegli uno stato">
  <sf-list-item value="open" text="Aperto"></sf-list-item>
  <sf-list-item value="done" text="Completato"></sf-list-item>
</sf-dropdown>
```

Il modulo invia il valore sotto la chiave specificata in `name`. L’utente vede `label`. Con `placeholder` puoi suggerire una scelta mentre il campo è vuoto, mantenendo visibile l’etichetta. `search-placeholder` riguarda invece la ricerca dentro l’elenco aperto e per impostazione predefinita mostra «Cerca» nella lingua della pagina.

Impostando `aria-label` su `<sf-dropdown>` si sovrascrive l'etichetta visibile come nome accessibile. Utilizzala solo quando un adattatore richiede un nome separato e preserva il significato localizzato di `label`. Per nascondere visivamente un'etichetta della barra degli strumenti, gestiscila nel layout della barra degli strumenti compatta.

In alternativa alle voci figlie `sf-list-item`, assegna un array alla proprietà `options`.

Con `help` puoi aggiungere un punto interrogativo accanto all’etichetta senza modificarne l’altezza. Il suo nome accessibile indica l’argomento, ad esempio «Maggiori informazioni: Zona di consegna». Con `hint` aggiungi invece un suggerimento sotto il campo.

## Varianti

### Aspetto del campo

`appearance` • valore predefinito `bordered` • [riferimento](#attributi)

Scegli l’aspetto con `appearance`: `bordered` è il campo con bordo predefinito, `filled` ha uno sfondo pieno e `band` è una fascia grigia senza bordo a tutta larghezza.

:::example {id="smart-components/dropdown/appearance" label="Campi delineati e riempiti"}
:::

### Presentazione della scelta

`multiple`, `mode` • [riferimento](#attributi)

`multiple` permette di scegliere più valori. `mode="tag"` mostra i valori selezionati come tag, mentre `select` (predefinito) ne presenta le etichette su una riga.

Con `multiple`, una casella di controllo accanto a ogni voce indica la selezione anche senza distinguere il colore della riga. Se la voce ha un’icona, un campione di colore o un avatar, questo occupa il posto della casella.

:::example {id="smart-components/dropdown/mode" label="Presentazione della scelta"}
:::

### Dimensione

`size` • valore predefinito `1` • [riferimento](#attributi)

Scegli una taglia coerente con gli altri campi del modulo. L’esempio confronta `1/2`, `1` (predefinita) e `2`.

:::example {id="smart-components/dropdown/sizes" label="Dimensioni 1/2, 1 e 2"}
:::

### Densità

`data-sf-density` • [densità](/it/guide/size-and-type/density/)

Nella densità compatta, con `data-sf-density="compact"` sulla radice della
schermata o del pannello, il campo e le voci dell’elenco scendono di un livello insieme a pulsanti e campi. Non
esiste un attributo di densità separato; un `size` esplicito prevale sulla
densità. Sul telefono i due esempi sono uguali: lì la densità non ha effetto.

:::example {id="smart-components/dropdown/density" label="Normale e compatta" preview=inline}
:::

### Griglia delle voci

`layout`, `columns` • [riferimento](#attributi)

Con `layout="grid"` disponi più opzioni per riga. `columns` imposta il numero di colonne. Quando le voci superano l’altezza stabilita da `--sf-dropdown--grid-height`, la griglia scorre al suo interno. Ogni cella ha la dimensione di un campo della stessa taglia. Con un pulsante di apertura personalizzato, la larghezza della griglia dipende dalle colonne. Nella cella si vede l’immagine della voce; l’etichetta resta ricercabile e appare al passaggio del puntatore. Questa disposizione è utile nei selettori di icone.

:::example {id="smart-components/dropdown/grid" label="Griglia delle voci"}
:::

### Gruppi

`options` • [riferimento](#attributi)

Puoi raggruppare le voci per origine con il campo `group` nei dati `options` oppure con l’attributo `group` su `sf-list-item`. Le voci consecutive con lo stesso `group` condividono un’intestazione. Nei lunghi elenchi l’utente riconosce così ogni gruppo senza ritrovarne il nome su tutte le righe.

:::example {id="components/dropdown/groups" label="Elementi raggruppati"}
:::

### Pulsante di apertura personalizzato

Il pulsante di apertura predefinito assomiglia a un campo con bordo, testo selezionato e freccia. Per usarne un altro, ad esempio un pulsante «+» nell’intestazione di un gruppo, inseriscilo in `slot="trigger"`. Il componente gestisce l’apertura, mentre la pagina definisce l’aspetto del pulsante. L’elenco mantiene una larghezza indipendente.

:::example {id="components/dropdown/trigger" label="Apertura con un pulsante a icona"}
:::

## Stati

### Stato selezionato

`value` • [riferimento](#attributi)

Assegna a `value` il valore interno della voce. Il campo mostra l’etichetta corrispondente.

:::example {id="smart-components/dropdown/state-selected" label="Campo con un valore selezionato"}
:::

### Stato disabilitato

`disabled` • [riferimento](#attributi)

Con `disabled` l’elenco non si apre.

:::example {id="smart-components/dropdown/state-disabled" label="Campo disabilitato"}
:::

### Campo obbligatorio

`required` • [riferimento](#attributi)

Aggiungi `required` per rendere obbligatoria la selezione nel modulo.

:::example {id="smart-components/dropdown/state-required" label="Campo richiesto in un modulo"}
:::

### Aiuto accanto all'etichetta

`help` • [riferimento](#attributi)

Usa `help` per rendere disponibile una spiegazione. Il punto interrogativo accanto all’etichetta permette di leggerla.

:::example {id="smart-components/dropdown/help" label="Punto interrogativo accanto all'etichetta"}
:::

### Errore

`invalid`, `error-message` • [riferimento](#attributi)

L’errore usa lo stesso aspetto del [campo di testo](/it/smart/forms/inputs/#errore): un bordo nel colore di errore, o uno sfondo per il campo con riempimento, e un messaggio sotto il campo. Non compare un’icona di errore. La pagina gestisce lo stato con `invalid` e `error-message` o tramite `setError({message})`. Un messaggio vuoto annulla l’errore. Nell’esempio premi «Salva» senza selezionare uno stato, poi scegline uno per rimuovere il messaggio.

:::example {id="smart-components/dropdown/state-error" label="Stato errore" preview=sandbox log_console=true log_open=false}
:::

## Comportamento

### Valore ed evento

La proprietà `value` restituisce come stringa il valore usato dal programma. Con `multiple` separa i valori con virgole. Senza selezioni restituisce una stringa vuota. Assegna a `value` una stringa o un array di stringhe per selezionare le voci corrispondenti. Il componente non ha un pulsante di cancellazione. Da JavaScript assegna `value = ''`: questa operazione non emette `change`. L’assegnazione di un nuovo array `options` aggiorna l’elenco e conserva le selezioni ancora disponibili.

Quando l’utente seleziona una voce o rimuove un tag, il componente emette `change`. L’evento risale nel DOM e contiene in `event.detail` i campi seguenti.

| Campo | Contenuto |
| :--- | :--- |
| `value` | Valore della voce. Stringa vuota quando viene rimosso un tag. |
| `label` | Etichetta della voce. Stringa vuota quando viene rimosso un tag. |
| `values` | Array di tutti i valori selezionati dopo la modifica. |
| `item` | Dati della voce, oppure `null` quando viene rimosso un tag. |
| `root` | elemento `<sf-dropdown>` |
| `multiple` | `true` se è consentito selezionare più valori |

`root` è un elemento DOM con riferimenti circolari, quindi `detail` non è un oggetto JSON serializzabile con `JSON.stringify(event.detail)`. Per salvare o inviare i dati, estrai i campi necessari, ad esempio `value`, `label` e `values`:

```js
field.addEventListener('change', (event) => {
  const {value, label, values, multiple} = event.detail;
  save(multiple ? values : value);
});
```

Dopo la modifica, `event.detail.values` contiene l’intera selezione come array e `event.target.value` la restituisce come stringa. In selezione singola, scegliere di nuovo la stessa voce non emette `change`. Con `multiple`, selezionare di nuovo una voce la deseleziona ed emette `change`.

Solo il componente emette `change` sull’elemento. Lo stesso componente interrompe la propagazione del `change` nativo del campo di ricerca. Un gestore sul modulo o su un altro antenato riceve anche `change` dagli altri campi: verifica `event.target` prima di procedere.

La proprietà `selectedOptions` restituisce i dati delle voci selezionate, nello stesso formato di `event.detail.item`. `triggerText` restituisce le etichette separate da virgole, come appaiono nel campo. In modalità `tag` è vuota perché la selezione è già rappresentata dai tag.

```js
const view = document.querySelector('sf-dropdown[name="view"]');
view.addEventListener('change', (event) => {
  applyView(event.detail.values);
});
view.value = 'archived';
```

### Elenco in un pannello o in una finestra

L’elenco aperto intercetta `Escape`. Mentre è visibile, la radice della pagina ha l’indicatore condiviso `data-sf-popover-open`: il pannello laterale, la finestra modale o la scheda del record ignorano quel `Escape`. La prima pressione chiude l’elenco, la seconda il pannello o la finestra che lo contiene.

## Utilizzo

### Lingua nelle impostazioni del profilo

Nelle impostazioni del profilo puoi usare un campo ricercabile per scegliere fra molte lingue. Scrivi il nome di ciascuna lingua nella lingua stessa, così chi legge può riconoscerla anche se non capisce l’interfaccia corrente. All’evento `change`, chiama `SF.language.use(value)`. La pagina deve anche salvare la preferenza per la visita successiva.

Per ottenere lo stesso campo senza scrivere un gestore, usa il [selettore della lingua](/it/smart/navigation/language/) con `mode="field"`. Il componente chiama `SF.language.use()` e può memorizzare la scelta con `remember="site"`.

:::example {id="smart-components/dropdown/language" label="Lingua del profilo"}
:::

## Accessibilità

- Assegna al campo un nome accessibile con `label` o `aria-label`. Il segnaposto da solo non dà un nome al campo.
- Tab raggiunge il pulsante di apertura. Le frecce aprono l’elenco e spostano il focus tra le voci. Home ed End raggiungono la prima e l’ultima. Invio o Spazio selezionano, Esc chiude l’elenco e riporta il focus sul pulsante. Il pannello o la finestra che contiene il campo rimane aperto.
- Durante la modifica del testo di ricerca, Home ed End mantengono la loro funzione abituale.
- In `slot="trigger"` usa un pulsante con un nome accessibile. Se contiene solo un’icona, assegnagli `aria-label`.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `appearance` | stringa | `bordered` | `filled`, `bordered`, `band` | Aspetto del campo: `bordered` (predefinito) oppure `filled`. `band` crea una fascia grigia a tutta larghezza, senza bordo né angoli arrotondati, alta quanto l’intestazione di ricerca del pannello (48 px o 44 px su telefono), con una linea sottile in basso. Il testo e la freccia si allineano alle righe dell’elenco. La fascia si scurisce al passaggio del puntatore, con l’elenco aperto e dopo la scelta. `--sf-dropdown-background-color` ne personalizza il colore e `--sf-dropdown-band-edge` la estende nella spaziatura del pannello. Il vecchio nome `outlined` equivale a `bordered` fino al 1º gennaio 2027 ed è segnalato in `SF.deprecations` e una volta per pagina nella console. |
| `columns` | numero | `6` | — | Numero di colonne della griglia. |
| `disabled` | sì/no | no | — | — |
| `error-message` | stringa | vuoto | — | Messaggio sotto il campo quando è presente un errore. Usa il colore di errore ed è associato al pulsante di apertura per le tecnologie assistive tramite aria-describedby e aria-errormessage. |
| `invalid` | sì/no | no | — | Segnala un valore non valido con un bordo nel colore di errore (o uno sfondo nella variante con riempimento), `aria-invalid` sul pulsante di apertura e il testo di `error-message` sotto il campo. Non aggiunge un’icona. |
| `label` | stringa | vuoto | — | — |
| `hint` | stringa | vuoto | — | Testo di aiuto sotto il campo, analogo a `hint` in sf-input. Usa un colore secondario e un corpo di un livello inferiore al valore. Descrive il pulsante di apertura tramite `aria-describedby`. In caso di errore lascia posto al messaggio. |
| `help` | stringa | vuoto | — | Spiegazione accessibile dal punto interrogativo `sf-help-mark` accanto all’etichetta. L’icona è più piccola del valore e non aumenta l’altezza della riga. Il suo nome indica l’argomento, ad esempio «Maggiori informazioni: Zona di consegna». Se manca il testo, il simbolo non compare. |
| `layout` | stringa | `list` | `list`, `grid` | Dispone una voce per riga o più celle per riga. Nella griglia ogni opzione mostra l’immagine, mantenendo il testo per la ricerca, il nome accessibile e il suggerimento al passaggio del puntatore. |
| `list-width` | stringa | `field` | `field`, `list`, `trigger` | Larghezza dell’elenco aperto. Con `field` è larga almeno quanto il campo e cresce fino al livello necessario per l’opzione più lunga. `list` usa il livello dell’elenco (`--sf-popup-list-max-width`) anche con un pulsante stretto, come quello di un filtro. Resta almeno della larghezza del campo e nei limiti dello schermo. `trigger` allinea esattamente i bordi al campo o al pulsante di apertura personalizzato, ad esempio a una condizione del filtro larga quanto il pannello. |
| `mode` | stringa | `select` | `tag`, `select` | — |
| `multiple` | sì/no | no | — | Permette di selezionare più valori e ne conserva l’ordine di selezione. È attiva per impostazione predefinita in modalità tag. |
| `name` | stringa | vuoto | — | Chiave con cui il modulo invia la selezione. |
| `placeholder` | stringa | — | — | Testo visibile prima della scelta. Se omesso, compare «Non selezionato» nella lingua della pagina. Il valore resta vuoto finché non si sceglie una voce. |
| `portal` | sì/no | sì | — | L’elenco si apre sopra la pagina. Se manca spazio, cambia direzione per rimanere nello schermo. Con `portal="false"` resta nel flusso della pagina. |
| `required` | sì/no | no | — | — |
| `search` | sì/no | sì | — | — |
| `search-placeholder` | stringa | — | — | Segnaposto del campo di ricerca. Se omesso usa il testo della lingua della pagina, «Cerca» in italiano. |
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Livello della scala dei campi, come in sf-input: `1/3`, `1/2`, `1`, `2` o `3`. Il campo ha la stessa altezza di sf-input, sf-button e sf-button-icon del livello corrispondente (28, 32, 40, 48 e 56 px su computer). Il valore usa il corpo del livello scelto, etichetta, aiuto e messaggio usano il livello inferiore. Le righe dell’elenco hanno l’altezza dei controlli del livello scelto. |
| `width` | stringa | vuoto | vuoto, `short`, `medium`, `long` | Larghezza adatta al valore atteso: `short` corrisponde a 20 caratteri per data, numero o codice, `medium` a 28 per nome o telefono, `long` a 44 per indirizzo o email. Il campo non supera mai il contenitore. Con testo da 16 px i tre livelli misurano 160, 224 e 352 px; in densità compatta e su telefono misurano 140, 196 e 308 px. |
| `value` | stringa | vuoto | — | Valore interno della voce selezionata. Per più selezioni usa una stringa con valori separati da virgole. |
| `aria-label` | stringa | vuoto | — | — |
| `options` | elenco | `[]` | — | Opzioni fornite come dati al posto degli elementi figli `sf-list-item`: `[{value, label, type?, size?, icon?, selected?, disabled?, colorClass?, avatarImageUrl?, avatarTitle?, ariaLabel?, group?, color?, dot?, ink?}]`. `dot` specifica un colore di stato fra `primary`, `tertiary`, `info`, `success`, `warning`, `error` o `neutral` e mostra un punto `sf-dot` di 8 px prima del nome. `ink` specifica il colore del nome: `error`, usato per le condizioni di esclusione di un filtro. Una stringa o un numero vale sia come etichetta sia come valore. `label` è il nome dell’opzione, come in `sf-input-choice` e `sf-input-lookup`. Il vecchio nome `text` è supportato fino al 1º gennaio 2027 e segnalato in `SF.deprecations`. Un componente padre che genera l’elenco da un template deve passare le opzioni come dati: se il componente acquisisce i nodi figli, li rimuove e il padre non può aggiornare l’elenco. Le opzioni consecutive con lo stesso `group` condividono un’intestazione. |
| `inherited-value` | stringa | vuoto | — | Valore ereditato di una o più opzioni (separate da virgole) da mostrare quando manca una scelta esplicita. L’etichetta usa un colore secondario e segnala che il valore è ereditato. Il valore del modulo resta vuoto. Dopo una scelta esplicita il pulsante di ripristino torna al valore ereditato. Questa presentazione è disponibile nella modalità di selezione, non per i tag. |
| `inherited-text` | stringa | vuoto | — | Testo che accompagna il valore ereditato finché resta in uso. In italiano il testo predefinito è «ereditato». |
| `reset-label` | stringa | vuoto | — | Nome accessibile del pulsante di ripristino. In italiano il testo predefinito è «Ripristina il valore ereditato». |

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
| `openDropdown()` | oggetto | Apre l’elenco se il campo è abilitato e l’elenco è chiuso. Restituisce l’elemento. |
| `closeDropdown()` | oggetto | Chiude l’elenco e cancella il testo di ricerca. Restituisce l’elemento. |
| `toggleDropdown()` | oggetto | Apre l’elenco se è chiuso o lo chiude se è aperto. Restituisce l’elemento. |
| `setError(args: object)` | oggetto | Imposta il messaggio e lo stato di errore. Un messaggio vuoto li rimuove entrambi. Aggiorna error-message e invalid e imposta un errore di validazione che impedisce l’invio del modulo. Restituisce l’elemento. |
| `resetToInherited()` | sì/no | Ripristina il valore ereditato come il pulsante di ripristino. Emette l’evento annullabile `sf-field-reset`, cancella il valore esplicito e riporta il focus sul campo. Restituisce `false` se non c’è nulla da ripristinare, il campo è disabilitato o in sola lettura, oppure l’evento è stato annullato. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `change` | `{ value: string, label: string, values: array, item: object, multiple: boolean }` | Il componente emette l’evento quando cambia la selezione. Usa questo nome nei gestori. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | L’utente ha premuto il pulsante per ripristinare il valore ereditato. È un evento comune ai campi: il modulo può ascoltarlo una sola volta e distinguere i componenti con `detail.tag`. Viene emesso prima di cancellare la selezione. `preventDefault()` conserva il valore. Altrimenti il campo cancella la scelta esplicita, emette `change`, torna a mostrare il valore ereditato e riceve il focus. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-dropdown>`, contratto `smart.dropdown` versione `1.25.3` |
| Distribuzione | Versione del Framework `ui-87018fb0417e` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Non è previsto un segnaposto. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Campo con elenco, identificato da `label` o `aria-label`. Comandi da tastiera: Tab, frecce, Home, End, PageDown, PageUp, Invio, Spazio ed Esc. |
| Sorgente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/dropdown` |
| Regola delle classi | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-dropdown` |

## Vedi anche

- [Menu contestuale](/it/smart/navigation/context-menu/) — azioni disponibili per una voce.
- [Voce di elenco](/it/smart/content/list-item/) — componente usato per ogni opzione.
- [Elenco a discesa con classi CSS](/it/components/navigation/dropdown/) — versione in HTML statico.
- [Finestra di dialogo con modulo](/it/recipes/edit/dialog-form/) — ricetta in inglese.
