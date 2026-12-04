---
title: "Pulsanti radio"
description: "Selezionare un'opzione da un gruppo visibile e inviarne il valore con il modulo."
---

# Pulsanti radio

:badge[sf-radio]{variant=outline scheme=on-surface size=1/2} :badge[1.4.6]{variant=outline scheme=on-surface size=1/2}

I pulsanti di opzione mostrano tutte le alternative e consentono una sola scelta. Per opzioni indipendenti usa le [caselle di controllo](/it/smart/forms/checkbox/). Per un elenco lungo usa un [elenco a discesa](/it/smart/navigation/dropdown/).

Per il markup basato sulle classi CSS vedi [Pulsanti di opzione](/it/components/forms/radio/). `<sf-radio>` genera il markup dai propri attributi.

## Esempio

:::example {id="smart-components/radio/overview" label="Risultato" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

Assegna a ciascun pulsante radio il nome del gruppo condiviso, il suo valore e un'etichetta.

```html
<sf-radio name="publish" value="now" label="Ora."></sf-radio>
```

`label` indica il nome visibile dell’opzione. Anche un clic sul testo la seleziona. Puoi sostituire le stringhe `label` e `description` con markup negli slot omonimi.

## Varianti

### Dimensione

`size` • predefinito: `1` • [riferimento](#attributi)

Impostare  `size`  su una dimensione della scala:  `1/2` ,  `1`  o  `2` .

:::example {id="smart-components/radio/sizes" label="Dimensioni dei pulsanti radio"}
:::

### Parti della scheda

`description`, `help` • [riferimento](#attributi)

`description` mostra una descrizione sotto il nome. `help` aggiunge dopo l’etichetta un pulsante «?» che apre una spiegazione su richiesta. Il nome del pulsante include l’etichetta, ad esempio «Altre informazioni: …».

:::example {id="smart-components/radio/composition" label="Etichetta, descrizione e pulsante di aiuto"}
:::

## Stati

### Selezionata

`checked`, `name` • [riferimento](#attributi)

`checked` seleziona l’opzione e deseleziona le altre con lo stesso `name`. L’attributo `checked` segue lo stato di selezione di ogni pulsante del gruppo.

:::example {id="smart-components/radio/state-checked" label="Non selezionato e selezionato"}
:::

### Stato disabilitato

`disabled` • [riferimento](#attributi)

 `disabled`  disabilita l'opzione.

:::example {id="smart-components/radio/state-disabled" label="Tasti radio disabilitati"}
:::

### Errore

`invalid` • [riferimento](#attributi)

`invalid` segnala lo stato non valido con il colore e applica `aria-invalid` al pulsante nativo. Aggiungi al gruppo un messaggio che descriva l’errore.

:::example {id="smart-components/radio/state-error" label="Gruppo con un errore"}
:::

## Comportamento

### Gruppo e valore

I pulsanti con lo stesso `name` in un modulo formano un gruppo. Selezionarne uno deseleziona gli altri. `value` è il valore inviato per l’opzione selezionata. In assenza di `value` si invia `on`, come per un pulsante nativo. Usa lo stesso nome per le opzioni di una domanda e nomi diversi per domande diverse.

Inserisci il gruppo in `<fieldset>` e scrivi la domanda comune in `<legend>`, senza ripeterla in ogni opzione. Se esiste una risposta predefinita appropriata, selezionala con `checked`.

### Valore modulo

Dentro `<sf-radio>` si trova un normale `<input type="radio">`. L’opzione selezionata viene inclusa in `FormData` e nell’invio del modulo. Il ripristino riporta la selezione al valore indicato nel markup.

### Selezione programmatica ed eventi

La selezione da parte dell’utente genera l’evento nativo `change` del pulsante interno. L’evento si propaga attraverso `<sf-radio>` e non include `detail`. Ascoltalo su `<fieldset>` o sul modulo e leggi `event.target.value`.

`setChecked(true)` seleziona l’opzione da codice e `setDisabled()` la disabilita. Queste azioni non generano l’evento `change`.

```js
const publish = document.querySelector('fieldset');
publish.addEventListener('change', (event) => {
  showSchedule(event.target.value === 'later');
});
document.querySelector('sf-radio[value="draft"]').setChecked(true);
```

Nell’esempio «Pianificata» mostra un campo data. Il pulsante sotto il gruppo seleziona la bozza da codice. Poiché `change` non viene generato, la pagina nasconde il campo esplicitamente.

:::example {id="smart-components/radio/schedule" label="Campo condizionale" preview=sandbox log="change" log_open=false}
:::

## Accessibilità

- Assegna ad ogni pulsante radio un visibile  `label` . Il componente non ha un separato  `aria-label` .
- Assegna al gruppo un nome condiviso con  `<legend>`  all'interno di  `<fieldset>` .
- Il gruppo costituisce una sola tappa nella sequenza di `Tab`. Il focus va all’opzione selezionata o, in assenza di selezione, alla prima. Le frecce spostano il focus selezionando subito l’opzione. `Space` seleziona quella con il focus.
- Il controllo segnala l’errore con il colore. Collega un testo esplicativo al gruppo tramite `aria-describedby`.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `size` | stringa | `1` | `1/2`, `1`, `2` | Dimensione del pulsante. Valori maggiori lo ingrandiscono. |
| `label` | stringa | vuoto | — | — |
| `description` | stringa | vuoto | — | — |
| `help` | stringa | vuoto | — | Spiegazione disponibile tramite il pulsante «?» (sf-help-mark) a distanza --sf-space-1/4 dall’ultima parola dell’etichetta. Se il testo va a capo, il pulsante resta sull’ultima riga. Un clic apre la spiegazione senza modificare la selezione. Nello slot help puoi inserire un sf-help-mark personalizzato. |
| `position` | stringa | `start` | `start`, `end` | Posizione logica dell’indicatore come in sf-checkbox (C251). `end` lo dispone dopo la colonna di testo, alla fine della riga. Nelle interfacce da destra a sinistra segue la direzione del documento. |
| `disabled` | sì/no | no | — | — |
| `name` | stringa | vuoto | — | — |
| `value` | stringa | `on` | — | Valore inviato per l’opzione selezionata. In assenza di valore viene inviato «on», come per un pulsante nativo. |
| `invalid` | sì/no | no | — | Stato non valido visualizzato, con stile di errore e `aria-invalid` sul campo nativo. |
| `checked` | sì/no | no | — | — |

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
| `getInputElement()` | oggetto o vuoto | Restituisce il pulsante nativo interno o `null` se non è stato ancora creato. |
| `setChecked(nextValue?: boolean)` | oggetto | Imposta la proprietà checked e lo stato dell’input interno senza generare change. |
| `setDisabled(nextValue?: boolean)` | oggetto | Imposta o rimuove disabled sul tag e sull’input interno. |
| `setState(nextState: object)` | oggetto | Imposta `checked` e `disabled`. La selezione deseleziona gli altri pulsanti del gruppo. |
| `onChange(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `change` del pulsante. |
| `onFocus(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `focusin` sul tag. |
| `onBlur(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `focusout` sul tag. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `change` | `null` | La selezione è cambiata. Ascolta questo evento. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-radio>`, contratto `smart.radio` versione `1.4.6` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Non è previsto un segnaposto. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Annunciato come pulsante di opzione. Richiede un’etichetta o `aria-label`. Da tastiera usa `Tab`, le frecce e `Spazio`. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/radio` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-radio` |

## Vedi anche

- [Checkbox ](/it/smart/forms/checkbox/)  per opzioni indipendenti.
- [Rimuovi ](/it/smart/navigation/dropdown/)  per un'opzione da un elenco lungo.
- [Bottone radio basato su classe ](/it/components/forms/radio/)  per lo stesso controllo in markup statico.
- Ricette: [Filter drawer ](/it/recipes/find/filter-drawer/) , [Impostazioni forma ](/it/recipes/edit/settings-form/) 
