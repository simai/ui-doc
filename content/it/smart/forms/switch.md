---
title: "Interruttore"
description: "Attiva o disattiva subito un’impostazione senza richiedere una conferma separata."
---

# Interruttore

:badge[sf-switch]{variant=outline scheme=on-surface size=1/2} :badge[1.10.3]{variant=outline scheme=on-surface size=1/2}

L’interruttore applica la modifica appena viene azionato. L’etichetta deve indicare l’impostazione, come «Notifiche» o «Modalità compatta», dato che la posizione comunica già se è attiva. Se il valore deve essere confermato all’invio del modulo, usa una [casella di controllo](/it/smart/forms/checkbox/).

Per il markup basato sulle classi CSS vedi [Interruttore](/it/components/forms/switch/). `<sf-switch>` genera la stessa struttura a partire dagli attributi.

## Esempio

:::example {id="smart-components/switch/overview" label="Risultato" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## Markup

Assegnare all'interruttore un'etichetta. In una maschera, fornire anche un nome e un valore.

```html
<sf-switch name="compact" value="on" label="Modalità di connessione"></sf-switch>
```

- Assegna un nome al controllo con un `label` visibile oppure, se l’etichetta è fornita dalla pagina, con `aria-label`. Usa `description` per la descrizione. Gli slot `label` e `description` accettano markup al posto delle stringhe.
- Se l’etichetta è già accanto all’interruttore, come in un pannello di modifica, ometti `label` e passa `aria-label`. L’input interno riceve il nome senza duplicare il testo sulla pagina. Quando l’etichetta è visibile, `aria-label` non ha effetto.
- Per inviare il valore con il modulo imposta `name` e `value`. Senza `value`, un interruttore attivo invia `on`.
- Il componente crea un normale `<input type="checkbox" role="switch">` con `name` e `value`. Pista e cursore ne costituiscono la rappresentazione visiva.

## Varianti

### Dimensione

`size` • predefinito: `1` • [riferimento](#attributi)

`size` sceglie il livello `1/2`, `1` o `2`. Usa lo stesso livello degli altri controlli del modulo.

:::example {id="smart-components/switch/sizes" label="Dimensioni 1/2, 1 e 2"}
:::

### Lunghezza del binario

`short` • predefinito: no • [riferimento](#attributi)

Negli elenchi compatti la pista corta occupa meno spazio. È larga una volta e mezza la sua altezza anziché il doppio.

:::example {id="smart-components/switch/track" label="Tracce standard e brevi"}
:::

### Parti della scheda

`label`, `description`, `help` • [riferimento](#attributi)

`label` dà il nome all’impostazione e `description` ne spiega l’effetto. `help` inserisce dopo l’etichetta il pulsante «?» con una spiegazione su richiesta. Il nome del pulsante deriva dall’etichetta, ad esempio «Altre informazioni: …».

:::example {id="smart-components/switch/labels" label="Parti della scheda"}
:::

## Stati

### Attivo

`checked` • [riferimento](#attributi)

`checked` attiva l’interruttore. L’attributo segue lo stato e viene aggiunto o rimosso dopo l’attivazione.

:::example {id="smart-components/switch/state-checked" label="Fuori e fuori"}
:::

### Stato disabilitato

`disabled` • [riferimento](#attributi)

 `disabled`  impedisce le modifiche di posizione. Un interruttore disabilitato viene omesso dalle presentazioni dei moduli.

:::example {id="smart-components/switch/state-disabled" label="Stato disabilitato"}
:::

## Comportamento

### Valore modulo

Un interruttore attivo è incluso in `FormData` e nell’invio del modulo. Uno spento è escluso. Il reset del modulo ripristina la posizione impostata nel markup da `checked`.

### Applicare un'impostazione e gestire le modifiche

Azionando l’interruttore, l’input interno genera `change`. L’evento si propaga tramite `<sf-switch>` e non include `detail`. Leggi la nuova posizione da `event.target.checked` per applicare subito l’impostazione.

`setChecked()` e `setDisabled()` aggiornano da codice lo stato e la disponibilità senza generare `change`. Se il salvataggio non riesce, riporta l’interruttore alla posizione precedente.

```js
const compact = document.querySelector('sf-switch[name="compact"]');
compact.addEventListener('change', async (event) => {
  const enabled = event.target.checked;
  try {
    await saveSetting('compact', enabled);
  } catch {
    compact.setChecked(!enabled);
  }
});
```

Nell’esempio la modalità compatta riduce subito la spaziatura dell’elenco. Attiva «Il server non risponde» per simulare un errore. L’interruttore e l’elenco torneranno allo stato precedente.

:::example {id="smart-components/switch/apply" label="Impostazione con rollback" preview=sandbox}
:::

## Accessibilità

- L’interruttore deve avere un nome. Usa `label` per l’etichetta visibile o `aria-label` se l’etichetta è già mostrata dalla pagina. Il nome viene assegnato all’input interno.
- L’input interno con `role="switch"` comunica al lettore di schermo il ruolo di interruttore e lo stato attivo o disattivo.
- Ogni interruttore è un arresto separato  `Tab` . Premere  `Space`  per attivarlo.
- Il pollice è nascosto dalla tecnologia assistiva. L'ingresso trasmette la posizione.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `size` | stringa | `1` | `1/2`, `1`, `2` | Dimensione dell’interruttore. Valori maggiori lo ingrandiscono. |
| `short` | sì/no | no | — | Pista compatta, larga una volta e mezza la propria altezza anziché il doppio. Corrisponde a `sf-switch--short` nel markup basato sulle classi. |
| `label` | stringa | vuoto | — | — |
| `description` | stringa | vuoto | — | — |
| `help` | stringa | vuoto | — | Spiegazione disponibile tramite il pulsante «?» (sf-help-mark) a distanza --sf-space-1/4 dall’ultima parola dell’etichetta. Se il testo va a capo, il pulsante resta sull’ultima riga. Un clic apre la spiegazione senza modificare la selezione. Nello slot help puoi inserire un sf-help-mark personalizzato. |
| `position` | stringa | `start` | `start`, `end` | Posizione logica dell’indicatore come in sf-checkbox (C251). `end` lo dispone dopo la colonna di testo, alla fine della riga. Nelle interfacce da destra a sinistra segue la direzione del documento. |
| `icon` | stringa | vuoto | — | Icona decorativa al passaggio del puntatore, corrispondente a `.sf-switch-inner .sf-icon` nel markup con classi (C251). Una sol’icona rimane visibile in entrambi gli stati. Con `icon-on` diventa l’icona dello stato spento. Le icone si alternano quando il cursore arriva all’estremità. L’etichetta continua a fornire il nome dell’impostazione. |
| `icon-on` | stringa | vuoto | — | Icona del cursore nello stato attivo, corrispondente a `.sf-switch-icon--on` nel markup con classi (C251). In questo caso `icon` è l’icona dello stato spento (`.sf-switch-icon--off`). |
| `disabled` | sì/no | no | — | — |
| `name` | stringa | vuoto | — | — |
| `value` | stringa | `on` | — | Valore inviato quando l’interruttore è attivo. Se omesso si invia «on», come per una casella nativa (simai/ui-source#38). |
| `invalid` | sì/no | no | — | Stato non valido con bordo della pista nel colore di errore e `aria-invalid` sull’interruttore nativo. |
| `error-message` | stringa | vuoto | — | Messaggio mostrato sotto il controllo nello stato di errore, con il colore di errore. Spiega il problema come negli altri campi della famiglia (`sf-input`, `sf-input-choice`) e descrive il controllo nativo. Se manca `invalid`, non viene visualizzato. |
| `checked` | sì/no | no | — | — |
| `aria-label` | stringa | vuoto | — | Nome accessibile per un interruttore senza etichetta visibile, ad esempio in un pannello che visualizza già il nome. |
| `inherited-value` | stringa | vuoto | — | Posizione ereditata se l’interruttore non ha un valore proprio, true/on o false/off. Il cursore mostra questa posizione attenuata con l’etichetta «ereditato» e la casella non invia alcun valore. Quando l’attributo è presente, lo stato spento scelto dall’utente è salvato come checked="false". L’assenza di `checked` indica lo stato ereditato, ripristinabile con il pulsante di reset. |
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
| `getInputElement()` | oggetto o vuoto | Restituisce l’interruttore interno o `null` se non è ancora stato creato. |
| `setChecked(nextValue?: boolean)` | oggetto | Imposta la proprietà checked e lo stato dell’input interno senza generare change. |
| `setDisabled(nextValue?: boolean)` | oggetto | Imposta o rimuove disabled sul tag e sull’input interno. |
| `setState(nextState: object)` | oggetto | Prepara `checked` e `disabled`. |
| `onChange(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `change` del pulsante. |
| `onFocus(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `focusin` sul tag. |
| `onBlur(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `focusout` sul tag. |
| `resetToInherited()` | sì/no | Ripristina il valore ereditato come il pulsante di reset. Genera l’evento annullabile `sf-field-reset`, cancella il valore locale e porta il focus sul campo. Restituisce `false` se non c’è nulla da ripristinare, se il campo è disabilitato o di sola lettura, o se l’evento viene annullato. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `change` | `null` | L’interruttore è stato attivato o disattivato. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | L’utente ha richiesto il ripristino del valore ereditato. Questo evento è comune a tutti i campi che supportano l’ereditarietà. Il modulo li distingue tramite `detail.tag`. L’evento precede la cancellazione. `preventDefault()` mantiene il valore locale. Altrimenti il campo si svuota, emette il normale `change`, mostra di nuovo il valore ereditato e riceve il focus. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-switch>`, contratto `smart.switch` versione `1.10.3` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Non è previsto un segnaposto. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Annunciato come interruttore. Richiede un’etichetta o `aria-label`. Da tastiera usa `Tab` e `Spazio`. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/switch` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-switch` |

## Vedi anche

- [Checkbox ](/it/smart/forms/checkbox/)  per un valore inviato solo dopo la conferma.
- [Interruttore basato su classe ](/it/components/forms/switch/)  per lo stesso controllo in markup statico.
- Ricetta: [Impostazioni form ](/it/recipes/edit/settings-form/) 
