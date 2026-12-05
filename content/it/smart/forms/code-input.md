---
title: "Codice di verifica"
description: "Accetta un codice monouso ricevuto tramite messaggio, app o e-mail. Offre caselle separate, incolla dell’intero codice e completamento automatico."
---

# Codice di verifica

:badge[sf-input-code]{variant=outline scheme=on-surface size=1/2} :badge[1.9.5]{variant=outline scheme=on-surface size=1/2}

Usa questo campo per un codice monouso ricevuto tramite SMS, app di autenticazione o e-mail. Ogni carattere appare in una casella, mentre il modulo invia un solo valore. Per un PIN o una password scelti dall’utente usa un [campo di testo](/it/smart/forms/inputs/) con `input-type="password"`.

Per il markup con classi CSS vedi [Codice di verifica](/it/components/forms/verification/). `<sf-input-code>` genera la stessa struttura a partire dagli attributi.

## Esempio

:::example {id="smart-components/code-input/overview" label="Sei cifre da un messaggio" preview=sandbox log="change sf-input-code-completed" log_console=true log_open=false}
:::

## Markup

Per un markup minimo, fornire il tag con  `label`  e  `name` .

```html
<sf-input-code label="Codice ricevuto nel messaggio" name="code"></sf-input-code>
```

- Il valore appartiene a un solo input nativo con nome `name` e `autocomplete="one-time-code"`. La compilazione automatica del browser e WebOTP possono quindi inserire il codice completo.
- Senza un'etichetta visibile,  `aria-label`  indica il gruppo e il campo.
- Usa  `hint`  per spiegare quanti caratteri inserire e dove trovare il codice.

## Varianti

### Aspetto

`appearance` • predefinito: `bordered` • [riferimento](#attributi)

`appearance="bordered"`, la variante predefinita, separa le caselle con un bordo. `appearance="filled"` usa uno sfondo tonale e mostra il bordo quando il campo ha il focus.

:::example {id="smart-components/code-input/appearance" label="Apparizioni bordate e piene"}
:::

### Dimensione

`size` • predefinito: `1` • [riferimento](#attributi)

Impostare  `size`  su un campo di forma:  `1/2` ,  `1`  o  `2` .

:::example {id="smart-components/code-input/sizes" label="Dimensioni 1/2, 1 e 2"}
:::

### Caratteri consentiti

`mode` • predefinito: `numeric` • [riferimento](#attributi)

`mode="numeric"`, il valore predefinito, accetta cifre e apre il tastierino numerico. `mode="alphanumeric"` accetta lettere latine e cifre. Gli altri caratteri vengono scartati sia durante la digitazione sia quando si incolla un codice.

:::example {id="smart-components/code-input/mode" label="Codici numerici e alfanumerici"}
:::

### Set di caratteri e gruppi personalizzati

`charset`, `uppercase`, `groups` • [riferimento](#attributi)

`charset` definisce un alfabeto personalizzato al posto di `mode`. Puoi escludere caratteri simili come 0, O, 1 e I. `uppercase` converte in maiuscolo anche le lettere incollate, quindi `ab12cd` diventa `AB12CD`. `groups` separa visivamente le caselle in gruppi di 3 + 3 o 4 + 4. Il separatore non fa parte del valore, del testo copiato o dell’annuncio del lettore di schermo.

:::example {id="smart-components/code-input/charset" label="Gruppi e set di caratteri personalizzati"}
:::

### Lunghezza

`length` • predefinito: `6` • [riferimento](#attributi)

 `length`  imposta la lunghezza del codice da 1 a 12, con una cella per carattere.

Se lo spazio è limitato, le caselle si restringono fino a 28 px. Una fila di otto caselle rientra così in una colonna di 328 px su telefono.

:::example {id="smart-components/code-input/length" label="Codici a quattro, sei e otto caratteri"}
:::

### Codice mascherato

`mask` • [riferimento](#attributi)

`mask` sostituisce ogni carattere con un punto e trasforma l’input in un campo password. Il lettore di schermo non pronuncia il codice.

:::example {id="smart-components/code-input/mask" label="Codice mascherato con punti"}
:::

## Stati

### Errore

`invalid`, `error-message` • [riferimento](#attributi)

Se l’applicazione rifiuta un codice, imposta `invalid` e `error-message`. Le caselle e il messaggio assumono il colore di errore e il campo riceve `aria-invalid`. L’applicazione gestisce anche la rimozione dell’errore.

:::example {id="smart-components/code-input/state-error" label="Codice rifiutato"}
:::

### Non disponibile

`disabled` • [riferimento](#attributi)

 `disabled`  impedisce l'input ed esclude il valore dall'invio del modulo.

:::example {id="smart-components/code-input/state-disabled" label="Campo disabilitato"}
:::

### Sola lettura

`readonly` • [riferimento](#attributi)

 `readonly`  visualizza il codice senza consentire modifiche.

:::example {id="smart-components/code-input/state-readonly" label="Campo di sola lettura"}
:::

## Comportamento

### Digitare e incollare

Un solo campo nativo contiene il codice. Le caselle ne visualizzano lo stato e solo la casella corrente mostra il cursore e il bordo di focus. Digitando si passa alla casella successiva, mentre `Backspace` torna indietro e cancella. Incollando un codice si riempiono tutte le caselle, scartando i caratteri non ammessi o in eccesso. Il codice può essere selezionato e copiato come testo normale. La compilazione automatica e i codici ricevuti via SMS inseriscono il valore completo.

Nell'esempio seguente, incollare  `246 810` . Lo spazio viene scartato e il codice riempie le celle.

### Convalida del codice ed eventi

Al completamento viene emesso `sf-input-code-completed` con `value`, una volta per ogni codice completo. La convalida e l’invio del modulo spettano all’applicazione. Gli eventi nativi `input` e `change` si propagano dal campo interno senza `detail`.

Nell’esempio viene accettato `246810`. Per gli altri codici l’applicazione segnala un errore. L’errore scompare quando l’utente digita di nuovo. Il registro sotto l’esempio mostra gli eventi.

:::example {id="smart-components/code-input/verify" label="Verifica il codice" preview=sandbox log="input change sf-input-code-completed" log_console=true log_open=true}
:::

```js
const code = document.querySelector('sf-input-code[name="code"]');
code.addEventListener('sf-input-code-completed', async (event) => {
  const ok = await verify(event.detail.value);
  code.toggleAttribute('invalid', !ok);
  if (!ok) code.setAttribute('error-message', 'Il codice non va bene.');
});
```

## Accessibilità

- Il gruppo di celle e l'input prendono il loro nome da  `label`  o  `aria-label` .
- Quando il cursore passa a una nuova casella, una regione live discreta annuncia la posizione, ad esempio «cifra 3 di 6» oppure «carattere» per un codice alfanumerico.
- `←` e `→` spostano il cursore tra le caselle. `Home` e `End` portano alla prima e all’ultima. `Backspace` e `Delete` cancellano i caratteri.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `length` | numero | `6` | — | Lunghezza da 1 a 12 caratteri, con una casella per carattere. |
| `default-value` | stringa | vuoto | — | Codice ripristinato con il reset del modulo. È anche il valore iniziale in assenza di value. |
| `name` | stringa | vuoto | — | Nome associato al valore durante l’invio del modulo. |
| `mode` | stringa | `numeric` | `numeric`, `alphanumeric` | numeric accetta cifre e apre il tastierino numerico. alphanumeric accetta lettere latine e cifre. charset sostituisce questa opzione. I caratteri non ammessi vengono scartati anche quando si incolla un codice. L’input interno non ha pattern. Per un codice incompleto usa too-short sul componente con un messaggio nella lingua della pagina. |
| `charset` | stringa | vuoto | — | Alfabeto personalizzato. Elenca una sola volta ogni carattere ammesso, ad esempio 23456789BCDFGHJKMNPQRTVWXY per evitare 0, O, 1 e I. Ha la precedenza su mode. Un alfabeto di sole cifre apre il tastierino numerico e ogni casella viene annunciata come cifra. |
| `uppercase` | sì/no | no | — | Converte le lettere digitate o incollate in maiuscolo prima del controllo. Per esempio ab12cd diventa AB12CD e la tastiera suggerisce le maiuscole (autocapitalize characters). Usalo con un alfabeto maiuscolo per accettare anche le lettere minuscole digitate dall’utente. |
| `groups` | numero | `0` | — | Numero di caselle per gruppo, da 2 a 6 e inferiore alla lunghezza del codice. Con 3 si ottiene 3 + 3, con 4 si ottiene 4 + 4. Il valore predefinito 0 disabilita il separatore. Il separatore è solo visivo e non viene copiato, incollato, incluso nel valore o letto dalle tecnologie assistive. |
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Livello di dimensione delle caselle e del loro testo, come in sf-input (1/3, 1/2, 1, 2, 3). |
| `appearance` | stringa | `bordered` | `bordered`, `filled` | bordered separa le caselle con bordi. filled le distingue con sfondi tonali e mostra i bordi quando il campo ha il focus. |
| `label` | stringa | vuoto | — | Etichetta visibile che assegna il nome al gruppo e al campo. |
| `hint` | stringa | vuoto | — | Descrizione sotto le caselle con la lunghezza prevista e la provenienza del codice. |
| `help` | stringa | vuoto | — | Spiegazione tramite il pulsante «?» (sf-help-mark, variante C133) dopo l’etichetta (C153 (8)), come `help` in sf-input. Usa un livello inferiore al valore, pari a quello dell’etichetta, mantenendo l’altezza della riga. Il nome del pulsante include l’argomento, per esempio «Altre informazioni: codice di accesso». Senza testo o senza etichetta il pulsante non compare. |
| `required` | sì/no | no | — | La forma richiede un codice completo. |
| `disabled` | sì/no | no | — | — |
| `readonly` | sì/no | no | — | — |
| `invalid` | sì/no | no | — | Le caselle e la descrizione assumono il colore di errore e il campo riceve aria-invalid. L’applicazione attiva e disattiva lo stato. |
| `error-message` | stringa | vuoto | — | Sostituisce la descrizione nello stato di errore e fornisce aria-errormessage per il campo. |
| `mask` | sì/no | no | — | Sostituisce i caratteri con punti e trasforma il campo in un input password, evitando che il lettore di schermo pronunci il codice. |
| `value` | stringa | vuoto | — | Codice corrente. Se imposti l’attributo, il componente ne aggiorna il valore durante la digitazione, rispettando modalità e lunghezza. |
| `aria-label` | stringa | vuoto | — | Nome del gruppo e del campo quando manca un’etichetta visibile. |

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
| `focus(options?: object)` | vuoto | Sta mettendo un trucco in campo. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `input` | `null` | Il codice è cambiato per digitazione, incolla o compilazione automatica. Il valore è già filtrato e limitato alla lunghezza prevista. L’evento non include `detail`. |
| `change` | `null` | Il campo perde il focus con un codice diverso dal valore iniziale al momento del focus. L’input interno emette un solo evento senza detail. |
| `sf-input-code-completed` | `{ value: string }` | Dopo una modifica dell’utente tutte le caselle contengono un carattere. L’evento viene emesso una volta per codice completo dopo il relativo input. Il componente non invia il modulo. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-input-code>`, contratto `smart.input-code` versione `1.9.5` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. Può cambiare nelle versioni successive. Funziona in Studio e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Durante il caricamento compare un segnaposto a blocco. Il server imposta `data-sf-skeleton="block"`. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Annunciato come gruppo. Richiede un’etichetta o `aria-label`. Da tastiera usa `Tab`, `Backspace`, `Delete`, `←`, `→`, `Home` e `End`. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-code` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-code` |

## Vedi anche

- [Campo testo ](/it/smart/forms/inputs/)  per una password o un PIN creato dall'utente.
- [Codice di verifica basato su classe ](/it/components/forms/verification/)  per lo stesso campo in markup statico.
