---
title: "Casella di controllo"
description: "Selezionare opzioni indipendenti e inviare i valori controllati con un modulo."
---

# Casella di controllo

:badge[sf-checkbox]{value=1.6.2 variant=outline scheme=on-surface size=1/2}

Ogni casella può essere selezionata o deselezionata indipendentemente dalle altre. Per scegliere un solo valore tra più alternative usa i [pulsanti di opzione](/it/smart/forms/radio/). Per applicare immediatamente un’impostazione usa un [interruttore](/it/smart/forms/switch/).

Per il markup basato sulle classi CSS vedi [Casella di controllo](/it/components/forms/checkbox/). `<sf-checkbox>` genera lo stesso markup a partire dagli attributi.

## Esempio

:::example {id="smart-components/checkbox/overview" label="Risultato" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

Assegnare all'opzione un'etichetta. In un modulo, fornire anche un nome e un valore.

```html
<sf-checkbox name="terms" value="accepted" label="Accetto le condizioni."></sf-checkbox>
```

`label` fornisce l’etichetta visibile dell’opzione. Se manca, ad esempio per una casella che seleziona una riga di tabella, assegna un nome con `aria-label`. Puoi sostituire le stringhe `label` e `description` con markup negli slot omonimi.

## Varianti

### Dimensione

`size` • predefinito: `1` • [riferimento](#attributi)

Impostare  `size`  su una dimensione della scala:  `1/2` ,  `1`  o  `2` .

:::example {id="smart-components/checkbox/sizes" label="Dimensioni casella di controllo"}
:::

### Parti della scheda

`description`, `help` • [riferimento](#attributi)

`description` aggiunge una descrizione sotto il nome. Nome, descrizione e casella si trovano nello stesso `<label>`, quindi anche un clic sul testo cambia la selezione. Con `help` compare dopo l’etichetta un pulsante «?» che apre una spiegazione su richiesta. Il nome del pulsante include l’etichetta, ad esempio «Altre informazioni: …».

:::example {id="smart-components/checkbox/composition" label="Etichetta, descrizione e pulsante di aiuto"}
:::

### Posizione indicatore

`position` • predefinito: `start` • [riferimento](#attributi)

`position="end"` sposta la casella dopo il testo, alla fine della riga. Per impostazione predefinita (`start`) compare all’inizio.

:::example {id="smart-components/checkbox/position" label="Posizione indicatore"}
:::

## Stati

### Selezionata

`checked`, `indeterminate` • [riferimento](#attributi)

 `checked`  seleziona la casella di controllo. Gli attributi  `checked`  e  `indeterminate`  dell'elemento ne tracciano lo stato.

:::example {id="smart-components/checkbox/state-checked" label="Non controllato e controllato"}
:::

### Misto

`controls`, `indeterminate` • [riferimento](#attributi)

Per controllare un gruppo, passa a `controls` gli ID delle caselle figlie separati da spazi. La casella principale è selezionata se lo sono tutte, mista se ne sono selezionate solo alcune e vuota se non ce ne sono. Un clic le seleziona tutte oppure, se sono già tutte selezionate, le deseleziona. Ogni casella modificata emette `change`. La pagina non deve implementare questa logica.

Usa `indeterminate` su una casella senza `controls` per mostrare lo stato misto. Non cambia il valore e un clic rimuove lo stato.

:::example {id="smart-components/checkbox/select-all" label="Misto"}
:::

### Stato disabilitato

`disabled` • [riferimento](#attributi)

 `disabled`  disabilita la casella di controllo in qualsiasi stato di selezione.

:::example {id="smart-components/checkbox/state-disabled" label="Caselle di controllo disabilitate"}
:::

### Errore

`invalid` • [riferimento](#attributi)

`invalid` visualizza lo stato non valido e imposta `aria-invalid` sulla casella nativa. Per descrivere l’errore, aggiungi un testo accanto al gruppo e collegalo tramite `aria-describedby`.

:::example {id="smart-components/checkbox/state-error" label="Casella di controllo con un errore"}
:::

## Comportamento

### Gruppo di opzioni

Raggruppa le caselle collegate in un `<fieldset>`: la domanda comune va in
`<legend>` e ogni casella mantiene la propria etichetta. Lo stesso `name` per
le caselle del gruppo (`notifications[]` nell’esempio) riunisce i valori
selezionati in un unico elenco all’invio del modulo. Seleziona alcune opzioni
e fai clic su «Salva»: il registro mostrerà l’elenco inviato con il modulo.

:::example {id="smart-components/checkbox/group" label="Gruppo in un modulo" preview=sandbox log_console=true log_open=false}
:::

### Valore modulo

Dentro `<sf-checkbox>` si trova un normale `<input type="checkbox">` con `name` e `value`. Una casella selezionata viene inclusa in `FormData` e nell’invio nativo del modulo. Se ometti `value`, il valore inviato è `on`, come per una casella nativa. Il ripristino del modulo riporta la casella allo stato indicato nel markup da `checked`.

### Stato programmatico ed eventi

Quando l’utente cambia la selezione, la casella interna emette l’evento nativo `change`. L’evento si propaga attraverso `<sf-checkbox>` e non include `detail`. Leggi lo stato da `event.target.checked` o con il metodo `isChecked()`.

`setChecked()`, `setIndeterminate()` e `setDisabled()` modificano lo stato da codice senza generare `change`. Se crei l’elemento tramite `SF.createAsync`, inseriscilo nella pagina e attendi `whenRendered()` prima di chiamare questi metodi.

```js
const terms = await SF.createAsync('checkbox', {
  name: 'terms',
  value: 'accepted',
  label: 'Accetto le condizioni.',
  onChange: (event) => submit.toggleAttribute('disabled', !event.target.checked),
});
form.append(terms);
await terms.whenRendered();
terms.setChecked(false);
```

Nell’esempio la casella viene creata da uno script. Selezionandola, l’evento `change` abilita il pulsante «Continua». Deselezionandola da codice non si verifica l’evento, quindi la pagina disabilita esplicitamente il pulsante.

:::example {id="smart-components/checkbox/from-code" label="Creare una casella di controllo nello script" preview=sandbox log="change" log_open=false}
:::

## Accessibilità

- Ogni casella richiede un nome accessibile. Usa un `label` visibile o, se manca l’etichetta come per la selezione di una riga di tabella, `aria-label`. Il nome viene assegnato alla casella nativa.
- Ogni casella è una tappa nella sequenza di `Tab`. `Space` ne cambia lo stato. Il focus è visibile sulla casella stessa.
- Usa `<legend>` per la domanda comune del gruppo. Il lettore di schermo la legge prima della prima opzione.
- I lettori di schermo annunciano lo stato misto come parzialmente controllato.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `size` | stringa | `1` | `1/2`, `1`, `2` | Dimensione della casella. Valori maggiori la ingrandiscono. |
| `label` | stringa | vuoto | — | — |
| `description` | stringa | vuoto | — | — |
| `help` | stringa | vuoto | — | Spiegazione disponibile tramite il pulsante «?» (sf-help-mark) dopo l’etichetta. Il pulsante segue l’ultima parola a distanza --sf-space-1/4 e rimane sull’ultima riga anche con position end. Un clic apre la spiegazione senza modificare la casella. Nello slot help puoi inserire un sf-help-mark personalizzato. |
| `position` | stringa | `start` | `start`, `end` | Posizione logica dell’indicatore rispetto al testo. |
| `controls` | stringa | vuoto | — | Casella principale (C165 (2)). Specifica gli ID delle caselle controllate separati da spazi, come in `aria-controls`. Il componente osserva le figlie e mostra se sono tutte selezionate, solo alcune o nessuna. Un clic seleziona tutte le caselle modificabili oppure le deseleziona se sono già tutte selezionate. Ogni figlia modificata emette `change` come per un clic diretto. Le caselle disabilitate concorrono al calcolo dello stato ma conservano il loro valore. L’elemento interno `input` riceve `aria-controls`. Un valore vuoto indica una casella normale. |
| `disabled` | sì/no | no | — | — |
| `name` | stringa | vuoto | — | — |
| `value` | stringa | `on` | — | Valore inviato per una casella selezionata. In assenza di valore viene inviato «on», come per una casella nativa. |
| `invalid` | sì/no | no | — | Stato non valido visualizzato, con stile di errore e `aria-invalid` sul campo nativo. |
| `error-message` | stringa | vuoto | — | Messaggio mostrato sotto il controllo nello stato di errore, con il colore di errore. Spiega il problema come negli altri campi della famiglia (`sf-input`, `sf-input-choice`) e descrive il controllo nativo. Se manca `invalid`, non viene visualizzato. |
| `checked` | sì/no | no | — | — |
| `indeterminate` | sì/no | no | — | Stato visivo misto di una casella che riepiloga più opzioni. |
| `aria-label` | stringa | vuoto | — | Nome accessibile di una casella senza etichetta visibile. |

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
| `getInputElement()` | oggetto o vuoto | Restituisce la casella dentro il tag o `null` se non è stata ancora creata. |
| `isChecked()` | sì/no | Indica se la casella è selezionata. |
| `setChecked(nextValue?: boolean\|string)` | oggetto | Seleziona o deseleziona la casella e restituisce il tag. |
| `setIndeterminate(nextValue?: boolean\|string)` | oggetto | Attiva o disattiva lo stato di selezione parziale e restituisce il tag. |
| `setDisabled(nextValue?: boolean\|string)` | oggetto | Disabilita o riabilita la casella e restituisce il tag. |
| `setBooleanStateAttribute(name: string, value: boolean)` | vuoto | Se value è vero, aggiunge al tag l’attributo indicato con valore vuoto. Altrimenti lo rimuove. |
| `setState(nextState?: object)` | oggetto | Imposta insieme `checked`, `indeterminate` e `disabled`. Le altre chiavi diventano attributi del tag. Restituisce il tag. |
| `onChange(handler: function, options?: object\|boolean)` | oggetto | Firma su `change` per l'elemento. Restituisce l'elemento. |
| `onFocus(handler: function, options?: object\|boolean)` | oggetto | Firma su `focusin` per l'elemento. Restituisce l'elemento. |
| `onBlur(handler: function, options?: object\|boolean)` | oggetto | Firma su `focusout` per l'elemento. Restituisce l'elemento. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `change` | `null` | La casella è stata selezionata o deselezionata. L’evento non include `detail`. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-checkbox>`, contratto `smart.checkbox` versione `1.6.2` |
| Distribuzione | Versione del Framework `ui-87018fb0417e` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Non è previsto un segnaposto. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Annunciata come casella di controllo. Richiede un’etichetta o `aria-label`. Da tastiera usa `Tab` e `Spazio`. |
| Sorgente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/checkbox` |
| Regola delle classi | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-checkbox` |

## Vedi anche

- [Pulsanti radio ](/it/smart/forms/radio/)  per una scelta da un gruppo.
- [Switch ](/it/smart/forms/switch/)  per un'impostazione che si applica immediatamente.
- [Cassa di controllo basata su classe ](/it/components/forms/checkbox/)  per lo stesso controllo in markup statico.
- Ricette: [Dialogo con un modulo ](/it/recipes/edit/dialog-form/) , [Checkout ](/it/recipes/edit/checkout/) , [Filter drawer ](/it/recipes/find/filter-drawer/) 
