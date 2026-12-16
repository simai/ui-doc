---
title: "Quantità"
description: "Permette di digitare un numero o di modificarlo con i pulsanti «−» e «+», rispettando limiti e incremento."
---

# Quantità

:badge[sf-input-quantity]{value=1.13.2 variant=outline scheme=on-surface size=1/2}

Usa il campo quantità per piccoli numeri da regolare a incrementi, come gli articoli nel carrello, il numero di ospiti o le righe per pagina. Puoi digitare il numero o modificarlo con «−» e «+» entro i limiti impostati.

Per il markup statico senza JavaScript, vedere [campo quantità basato su classe ](/it/components/forms/quantity/) .

## Esempio

Cambia una quantità nel carrello per ricalcolare il subtotale e il totale. Per la penna il limite massimo coincide con la disponibilità a magazzino. Raggiunto il limite, «+» si disabilita. Al limite minimo «−» diventa un cestino (`removable`): premilo e la riga esce dal carrello, mentre un messaggio propone «Ripristina». Il registro sotto l’esempio mostra gli eventi.

:::example {id="smart-components/quantity/overview" label="Carrello" preview=sandbox log_console=true log_open=false}
:::

Assegna al campo un'etichetta, un nome di modulo e dei limiti.

```html
<sf-input-quantity label="Ospiti" name="guests" value="2" min="1" max="8"></sf-input-quantity>
```

## Quando usarlo

- **Piccoli interi da regolare a incrementi**, come quantità di articoli, ospiti, posti o risultati per pagina.
- **Numeri con limiti noti**, come 1 fino a magazzino disponibile o 5 a 100.

## Quando non prenderlo

- **Importo, lunghezza o peso inseriti per intero**. In questi casi i pulsanti sono superflui. Usa un [campo di testo](/it/smart/forms/inputs/#tipo-di-valore) con `input-type="number"`.
- **Valore che si sceglie su una scala**, come un volume o un intervallo di prezzi. Usa un [cursore di intervallo](/it/smart/forms/range-slider/).
- ** Diverse scelte conosciute.** Usa [pulsanti radio ](/it/smart/forms/radio/) .

## Compiti frequenti

### Aiuto accanto all’etichetta

`help` • [riferimento](#attributi)

`help` aggiunge dopo l’etichetta il pulsante «?» per una spiegazione su richiesta. Non modifica l’altezza della riga. Il suo nome deriva dall’etichetta, ad esempio «Altre informazioni: pezzi per confezione». `hint` è la descrizione sempre visibile sotto il campo.

:::example {id="smart-components/quantity/help" label="Pulsante di aiuto accanto all’etichetta"}
:::

### Limiti e step

`min`, `max`, `step`, `page-step` • predefinito: `step="1"` • [riferimento](#attributi)

Se si digita un numero fuori intervallo, il campo lo riporta al limite più vicino. Il passo è l’incremento usato da «−», «+» e dalle frecce. `page-step` imposta l’incremento di `PageUp` e `PageDown`, pari a dieci passi per impostazione predefinita.

:::example {id="smart-components/quantity/bounds" label="Passo e anno"}
:::

`grouping="false"` mostra le cifre senza separatori delle migliaia, utile per anni o codici come nel secondo campo.

### Valori decimali

`step`, `precision` • [riferimento](#attributi)

Il passo determina il numero di decimali. Con `0.25`, ad esempio, sono due. `precision` consente di specificare la precisione. Con zero decimali il separatore decimale non è ammesso.

:::example {id="smart-components/quantity/decimals" label="Peso e scala"}
:::

Scrivi `value` con il punto (`2.5`). Il valore visibile segue la lingua della pagina, ad esempio la virgola decimale in italiano. Il modulo invia sempre il numero con il punto e senza separatori delle migliaia.

### Valore ereditato

`inherited-value`, `inherited-text`, `reset-label` • [riferimento](#attributi)

Il valore ereditato, ad esempio quello della sezione superiore, si applica finché non esiste un valore locale. Compare nel campo vuoto con il colore del suggerimento e l’etichetta «ereditato», ma non viene inviato con il modulo. Imposta un numero e usa il pulsante di ripristino per tornare al valore ereditato.

:::example {id="smart-components/quantity/inherited" label="Record per pagina"}
:::

## Aspetto

### Dimensione

`size` • predefinito: `1` • [riferimento](#attributi)

Ogni dimensione del campo ha la stessa altezza di un pulsante di pari livello, così da allinearsi agli altri controlli della riga.

:::example {id="smart-components/quantity/sizes" label="Dimensioni"}
:::

La pagina determina la larghezza. Negli esempi il campo riserva spazio per il numero previsto senza occupare tutta la colonna.

## Stati

### Raggiungimento di un limite

`min`, `max` • [riferimento](#attributi)

A un limite, il pulsante che si muoverà oltre diventa disabilitato.

:::example {id="smart-components/quantity/state-bound" label="Ai limiti"}
:::

### Sola lettura

`readonly` • [riferimento](#attributi)

Il valore rimane visibile e viene inviato con il modulo. I pulsanti e i tasti non possono modificarlo.

:::example {id="smart-components/quantity/state-readonly" label="Sola lettura"}
:::

### Non disponibile

`disabled` • [riferimento](#attributi)

Il valore rimane visibile ma non può essere modificato e viene omesso dall'invio del modulo.

:::example {id="smart-components/quantity/state-disabled" label="Campo disabilitato"}
:::

### Errore

`invalid`, `error-message` • [riferimento](#attributi)

Un numero può rientrare nell’intervallo ma non essere valido, ad esempio se la disponibilità effettiva è inferiore alla quantità richiesta. Il messaggio di errore sostituisce la descrizione e il campo riceve `aria-invalid`.

:::example {id="smart-components/quantity/state-error" label="La quantità richiesta supera le scorte"}
:::

## Lavoro dal codice

### Valore ed eventi

`value` • [riferimento](#eventi)

La proprietà  `value`  restituisce un numero o  `null` .

| Evento | Quando viene emesso |
| :--- | :--- |
| `input` | Il numero è cambiato. Durante la digitazione viene segnalato ogni nuovo valore numerico. Pulsanti e tasti lo segnalano a ogni incremento. |
| `change` | Il valore è stato confermato dopo la digitazione con `Enter` o all’uscita dal campo. Si verifica una volta per ogni pressione prolungata del pulsante o pressione di un tasto. |
| `sf-field-reset` | L’utente ha richiesto il ripristino del valore ereditato. |

`detail` degli eventi `input` e `change` contiene `value`, `text`, `name` e `source`, che indica l’origine della modifica. Consulta il registro sotto l’[esempio](#esempio).

```js
const guests = document.querySelector('sf-input-quantity[name="guests"]');
guests.addEventListener('change', (event) => {
  updateTotal(event.detail.value);
});
```

`setValue()`, `clear()`, `stepUp()` e `stepDown()` modificano il numero da codice senza generare eventi. `setError()` mostra o rimuove l’errore.

## Accessibilità

- Il campo è un `spinbutton` con `aria-valuenow`, `aria-valuemin`, `aria-valuemax` e `aria-valuetext` nel formato della lingua della pagina. `label` o `aria-label` fornisce il nome. Nel carrello dell’esempio manca un’etichetta visibile, quindi ogni campo identifica il prodotto con `aria-label`.
- `↑` e `↓` cambiano il valore di un passo, `PageUp` e `PageDown` di dieci. `Home` e `End` raggiungono i limiti. `Enter` conferma il testo inserito e `Escape` lo annulla.
- «−» e «+» sono pulsanti nativi con i nomi accessibili «Riduci il valore» e «Aumenta il valore». Personalizzali tramite `decrement-label` e `increment-label`.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `name` | stringa | vuoto | — | Nome del valore nel modulo. L’input nascosto invia il numero con il punto e senza separatori delle migliaia (`2567.50`), indipendentemente dal formato visibile. L’input visibile non ha un nome per l’invio. |
| `label` | stringa | vuoto | — | Etichetta sopra il campo che assegna il nome allo spinbutton. Lo slot `label` accetta markup al posto della stringa. |
| `hint` | stringa | vuoto | — | Descrizione sotto il campo. Lo slot `hint` accetta markup al posto della stringa. |
| `help` | stringa | vuoto | — | Spiegazione disponibile tramite il pulsante «?» (sf-help-mark, variante C133) dopo l’etichetta (C153 (8)). Come l’etichetta, il pulsante usa un livello inferiore al valore e mantiene l’altezza della riga. Il suo nome indica l’argomento, ad esempio «Altre informazioni: quantità». Se il valore è vuoto il pulsante non compare. |
| `placeholder` | stringa | vuoto | — | Si vede in un campo vuoto. |
| `min` | numero | — | — | Limite inferiore. Al minimo «−» si disabilita. Home porta il valore al minimo. |
| `max` | numero | — | — | Limite superiore. Al massimo «+» si disabilita. Fine porta il valore al massimo. |
| `step` | numero | `1` | — | Incremento usato da «−», «+», ArrowUp e ArrowDown. Deve essere un numero positivo. Gli altri valori equivalgono a 1. La precisione del passo determina quella del campo, salvo diversa impostazione di `precision`. |
| `page-step` | numero | — | — | Incremento usato da PageUp e PageDown. Il valore predefinito equivale a dieci passi. |
| `precision` | numero intero | — | 0; a 20 | Numero di decimali visualizzati e conservati. Se omesso, deriva da `step` (due per 0.25). Se non sono previsti decimali, il separatore non può essere digitato. |
| `grouping` | sì/no | sì | — | Raggruppa le migliaia secondo la lingua della pagina. `grouping="false"` mostra le cifre consecutive, utile per anni o codici. |
| `appearance` | stringa | `bordered` | `bordered`, `filled` | Variante visiva, come `appearance` di sf-input (C283). `bordered`, il valore predefinito, disegna un bordo. `filled` usa uno sfondo tonale con linea inferiore, come sf-input--filled e il componente basato sulle classi sf-quantity--filled. |
| `steppers` | stringa | `sides` | `sides`, `none` | Variante del controllo (decisione C53). `sides` affianca al numero «−» e «+» per quantità da regolare a incrementi, come articoli, ospiti o righe per pagina. `none` mostra un campo numerico semplice per valori precisi come anno, peso o prezzo. Frecce, PagSu/PagGiù e Home/Fine continuano a funzionare. |
| `unit` | stringa | vuoto | — | Unità visualizzata dopo il numero in un colore attenuato, ad esempio «kg», «%» o «€». Lo spinbutton la annuncia insieme al valore, come «2,5 kg». |
| `digits` | numero intero | — | da 1; a 20 | Spazio riservato al numero in caratteri. Se omesso, usa la lunghezza massima tra min, max, valore corrente e valore ereditato con i decimali del campo. Il minimo è 2 e, senza max, il valore è 6. Usa lo stesso numero nei campi di una colonna per allinearli. |
| `locale` | stringa | vuoto | — | Lingua usata per visualizzare e interpretare il numero. In assenza di un valore usa quella della pagina (`lang`), quindi in italiano il separatore decimale è la virgola. |
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Livello di dimensione come in sf-input (1/3, 1/2, 1, 2, 3). Si applica al riquadro, ai pulsanti «−» e «+» e al numero. |
| `width` | stringa | vuoto | vuoto, `short`, `medium`, `long` | Limita la larghezza in base al contenuto previsto. `short` corrisponde a 20 unità della scala (`--sf-field--width-short`, per date, numeri e codici), `medium` a 28 per nomi e telefoni, `long` a 44 per percorsi, e-mail e indirizzi. Il campo non supera il limite scelto né il contenitore. Con un corpo di 16 px i tre limiti sono 160, 224 e 352 px. Con densità compatta e su telefono sono 140, 196 e 308 px. Senza valore il campo occupa tutto il contenitore. |
| `required` | sì/no | no | — | Rende obbligatorio il numero. Il modulo non viene inviato finché il campo è vuoto. |
| `disabled` | sì/no | no | — | Mostra il campo disabilitato. Entrambi i pulsanti sono disabilitati e l’input nascosto non viene inviato. |
| `readonly` | sì/no | no | — | Mostra il campo in sola lettura. Entrambi i pulsanti sono disabilitati e i tasti non modificano il valore. |
| `invalid` | sì/no | no | — | Bordo e messaggio assumono il colore di errore. Il campo riceve aria-invalid. |
| `error-message` | stringa | vuoto | — | Messaggio che sostituisce la descrizione nello stato di errore. Lo slot `error` accetta markup al posto della stringa. |
| `decrement-label` | stringa | — | — | Nome accessibile di «−». Il nome predefinito segue la lingua della pagina, ad esempio «Riduci il valore» o «Decrease value». |
| `increment-label` | stringa | — | — | Nome accessibile di «+». Il nome predefinito segue la lingua della pagina, ad esempio «Aumenta il valore» o «Increase value». |
| `removable` | sì/no | no | — | Modalità rimozione per una riga del carrello. Al limite inferiore «−» diventa un cestino nello stesso pulsante grigio raggiungibile con Tab. Un clic sul cestino o l’inserimento di «0» seguito da Invio quando 0 è minore di `min` genera l’evento annullabile `sf-input-quantity-remove` (`detail` contiene `{value, name, source}`, vedi «Eventi»). Una pressione prolungata si ferma al limite. Per rimuovere occorre una nuova pressione. È la pagina a eliminare la riga e a offrire «Ripristina». Richiede un limite inferiore ed è disattivata per impostazione predefinita. |
| `remove-label` | stringa | — | — | Nome accessibile del cestino nella modalità di rimozione (C122). Il nome predefinito segue la lingua della pagina, ad esempio «Rimuovi» o «Remove». In un carrello usa «Rimuovi dal carrello». |
| `aria-label` | stringa | vuoto | — | Nome accessibile dello spinbutton quando il campo non mostra un’etichetta propria. I renderer del Framework possono così visualizzare l’etichetta accanto al campo senza duplicarla. |
| `value` | stringa | vuoto | — | Numero scritto con il punto (`2567.5`) o vuoto se manca un valore. La proprietà restituisce un numero o null e accetta un numero, la sua rappresentazione testuale o null. Arrotonda alla precisione del campo. L’impostazione da codice non genera eventi. |
| `inherited-value` | stringa | vuoto | — | Valore predefinito ereditato dalla configurazione superiore. Quando manca un numero locale, compare nel campo vuoto come suggerimento con l’etichetta «ereditato». Il valore inviato con il modulo rimane vuoto. Dopo aver inserito un numero locale, il pulsante di reset consente di tornare a quello ereditato. |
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
| `clear()` | oggetto | Svuota il campo da codice come setValue(null) e restituisce il tag. |
| `stepUp(args?: object)` | oggetto | Aumenta il valore di `count` passi (uno per impostazione predefinita) entro i limiti. Non emette eventi e restituisce il tag. |
| `stepDown(args?: object)` | oggetto | Riduce il valore di `count` passi (uno per impostazione predefinita) entro i limiti. Non emette eventi e restituisce il tag. |
| `setError(args: object)` | oggetto | Mostra il messaggio e lo stato di errore o li rimuove entrambi con un messaggio vuoto. Imposta error-message e invalid e restituisce il tag. |
| `setValue(value: number\|string\|null)` | oggetto | Imposta da codice un numero, un testo numerico con punto o null per il campo vuoto. Arrotonda alla precisione del campo senza riportare il valore entro i limiti. Non emette eventi e restituisce il tag. |
| `resetToInherited()` | sì/no | Ripristina il valore ereditato come il pulsante di reset. Emette prima sf-field-reset (annullabile), poi input e change. Restituisce se è avvenuto il ripristino. |
| `getInputElement()` | oggetto o vuoto | Restituisce il campo di testo con ruolo spinbutton, oppure null prima del rendering. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `change` | `{ value: number\|null, text: string, name: string, source: "typing" \| "commit" \| "button" \| "keyboard" \| "reset" }` | Valore confermato. Un solo evento per modifica dell’utente, dopo Invio o perdita del focus, una pressione anche prolungata del pulsante, un tasto o un reset. Il componente emette un CustomEvent e trattiene il change nativo dell’input. Una conferma che cambia solo il formato del testo non genera eventi. |
| `input` | `{ value: number\|null, text: string, name: string, source: "typing" \| "commit" \| "button" \| "keyboard" \| "reset" }` | Il valore è cambiato. Compare a ogni nuovo numero durante la digitazione, a ogni incremento tramite pulsante o tasto e prima di ogni change che non sia stato preceduto dalla notifica del nuovo valore. detail è lo stesso di change. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | L’utente ha richiesto il ripristino del valore ereditato. Questo evento è comune a tutti i campi che supportano l’ereditarietà. Il modulo li distingue tramite `detail.tag`. L’evento precede la cancellazione. `preventDefault()` mantiene il valore locale. Altrimenti il campo si svuota, emette il normale `change`, mostra di nuovo il valore ereditato e riceve il focus. |
| `sf-input-quantity-remove` | `{ value: number, name: string, source: "button" \| "typing" }` | C122. Richiesta di rimozione della riga del carrello dopo un clic sul cestino o l’inserimento di «0» seguito da Invio. La rimozione spetta alla pagina. Se la richiesta dopo «0» non è annullata, l’input torna al valore precedente. Se viene annullata, lo zero resta nel campo come valore fuori limite con errore. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-input-quantity>`, contratto `smart.input-quantity` versione `1.13.2` |
| Distribuzione | Versione del Framework `ui-87018fb0417e` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. Può cambiare nelle versioni successive. Funziona in Studio e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Durante il caricamento compare un segnaposto a blocco. Il server imposta `data-sf-skeleton="block"`. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Annunciato come campo numerico. Richiede un’etichetta o `aria-label`. Da tastiera usa `Tab`, `↑`, `↓`, `PageUp`, `PageDown`, `Home`, `End`, `Enter` e `Esc`. |
| Sorgente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/input-quantity` |
| Regola delle classi | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-input-quantity` |

## Vedi anche

- [Slider di gamma ](/it/smart/forms/range-slider/)  per un valore selezionato su una scala.
- [campo testo ](/it/smart/forms/inputs/)  per un numero immesso senza pulsanti.
- [Campo quantità basato su classe ](/it/components/forms/quantity/)  per lo stesso controllo in markup statico.
- Recette: [«Ordinazione»](/it/recipes/edit/checkout/)]
