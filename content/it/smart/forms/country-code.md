---
title: "Prefisso internazionale"
description: "Acquisisce il numero di telefono con bandiera, prefisso e maschera del paese selezionato. Il numero viene inviato con il modulo."
---

# Prefisso internazionale

:badge[sf-input-country]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

Il campo telefonico mostra la bandiera e il prefisso prima del numero. Il pulsante consente di cambiare paese e la maschera si adatta alla selezione. Se il paese è fisso, può bastare un [campo di testo](/it/smart/forms/inputs/) con maschera.

Per il markup basato sulle classi CSS vedi [Prefisso internazionale](/it/components/forms/country-code/). `<sf-input-country>` genera lo stesso markup a partire dagli attributi.

## Esempio

:::example {id="smart-components/country-code/overview" label="Risultato" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

Per inizializzare il campo, specifica un’etichetta, un nome per l’invio del modulo e il paese iniziale.

```html
<sf-input-country label="Telefono" name="phone" iso2="RU"></sf-input-country>
```

`label` è l’etichetta visibile del campo. Senza `label` la riga dell’etichetta viene omessa senza lasciare uno spazio vuoto. Se la pagina mostra già l’etichetta accanto al controllo, passa `aria-label` per assegnare un nome al campo nativo senza duplicare il testo. Con un’etichetta visibile, `aria-label` non ha effetto. `hint` è la descrizione sotto il campo e `placeholder` il numero d’esempio nel campo vuoto. `required` rende il numero obbligatorio.

### Aiuto accanto all’etichetta

`help` • [riferimento](#attributi)

`help` aggiunge dopo l’etichetta un pulsante «?» con una spiegazione su richiesta. Non aumenta l’altezza della riga. Il nome riprende l’etichetta, ad esempio «Altre informazioni: telefono per il corriere». `hint` mostra un testo di aiuto sempre visibile sotto il campo.

:::example {id="smart-components/country-code/help" label="Pulsante di aiuto accanto all’etichetta"}
:::

## Varianti

### Scegli il paese

`iso2`, `dial-code`, `fixed-country` • [riferimento](#attributi)

`iso2` imposta il paese iniziale con il codice a due lettere e `dial-code` con il prefisso telefonico. Per impostazione predefinita il pulsante con la bandiera permette di cambiare paese. La freccia accanto alla bandiera indica che è disponibile un elenco. Con `fixed-country` il paese rimane fisso, freccia ed elenco sono assenti e il prefisso resta prima del numero.

:::example {id="components/country-code/smart-modes" label="Scegli il paese"}
:::

### Dimensione

`size` • predefinito: `1` • [riferimento](#attributi)

`size` imposta il livello `1/2`, `1` o `2`. Etichetta, campo e suggerimento mantengono la stessa struttura a ogni livello.

:::example {id="components/country-code/smart-sizes" label="Dimensioni 1/2, 1 e 2"}
:::

### Maschera di inserimento

`use-mask`, `fixed-mask`, `mask-pattern` • [riferimento](#attributi)

`use-mask="true"` abilita la maschera del paese. Al cambio di paese il componente applica la maschera corrispondente. `fixed-mask` disabilita le maschere nazionali e usa quella comune di `mask-pattern`. La maschera facilita l’inserimento. L’esistenza del numero va verificata dall’applicazione e dal server.

:::example {id="smart-components/country-code/masks" label="Maschera di inserimento"}
:::

### Paesi scelti di frequente

`preferred` • [riferimento](#attributi)

`preferred` mostra il gruppo «Scelti di frequente» all’inizio dell’elenco. Specifica codici ISO separati da virgole, ad esempio `RU,KZ,BY`. Il gruppo contiene al massimo sei righe e comincia dagli ultimi due paesi scelti dall’utente. Senza `preferred` l’elenco segue l’ordine alfabetico. La lingua della pagina non aggiunge il gruppo. Con `preferred=""` vuoto il gruppo mostra solo le scelte recenti.

:::example {id="smart-components/country-code/preferred" label="Gruppo «Scelto spesso»" preview=sandbox}
:::

### Elenco personalizzato dei paesi

`iso2`, `label`, `max-items` • [riferimento](#attributi)

La proprietà `countries` accetta un array di oggetti con i campi `iso2`, `code` o `dialCode`, `label` e il campo facoltativo `maskPattern`. Per i codici ISO conosciuti, il repertorio integrato completa i campi omessi. `max-items` limita il numero di paesi nell’elenco. Imposta la proprietà dopo la registrazione dell’elemento con `await customElements.whenDefined('sf-input-country')`.

:::example {id="components/country-code/smart-countries" label="Elenco di due paesi"}
:::

### Aspetto

`root-class` applica le utilità di SIMAI Framework all’elemento radice. Puoi così cambiare superficie, spaziatura e raggio del contenitore senza CSS personalizzato. Il campo conserva il proprio raggio di sistema.

:::example {id="components/country-code/smart-customization" label="Aspetto"}
:::

## Stati

### Elenco aperto

`open` • [riferimento](#attributi)

`open` mostra l'elenco dei paesi aperti; da parte del codice lo apre `setState({open: true})`.

:::example {id="smart-components/country-code/state-open" label="Elenco aperto di paesi" preview=sandbox}
:::

### Non disponibile

`disabled` • [riferimento](#attributi)

`disabled` disattiva il campo; un campo non disponibile non apre la lista.

:::example {id="smart-components/country-code/state-disabled" label="Campo disabilitato"}
:::

## Comportamento

### Valore nel modulo

Un normale `<input type="tel">` conserva il numero con `name`, `form` e `required`. Viene incluso in `FormData` e partecipa alla convalida nativa dei campi obbligatori. Il ripristino del modulo riporta numero e paese ai valori iniziali.

:::example {id="components/country-code/smart-form" label="Valore nel modulo"}
:::

### Bandiere e lingua

La bandiera predefinita è l’emoji del paese. `flag-base` specifica una cartella di immagini da cui il componente carica `<iso2>.svg`.

I nomi dei paesi e le etichette del campo seguono la lingua della pagina. Per scegliere esplicitamente l’italiano, usa `locale="it"`. Per il nome di un paese il componente cerca prima la stringa `country-<ISO2>` registrata per `sf-input-country`, poi consulta `Intl.DisplayNames` del browser. Se manca una traduzione, usa il nome nei dati del paese o il suo codice.

### Stato da JavaScript ed evento

Quando si conferma il numero o il paese, l’evento nativo `change` del campo interno si propaga attraverso `<sf-input-country>`. Non comprende `detail`. Leggi il numero da `event.target.value` e i dati del paese dalla proprietà `state`, che contiene `value`, `iso2`, `dialCode`, `open` e `disabled`.

`setState()` accetta gli stessi campi. `iso2` cambia il paese conservando la parte locale del numero, `value` sostituisce il numero e `open` apre l’elenco. Cambiare il numero o il paese da `setState()` genera anche `change`.

```js
const phone = document.querySelector('sf-input-country[name="phone"]');
phone.addEventListener('change', () => {
  const {value, iso2, dialCode} = phone.state;
  savePhone({value, iso2, dialCode});
});
phone.setState({iso2: 'KZ'});
```

:::example {id="components/country-code/smart-state" label="Numero e paese dal codice" preview=sandbox log="change" log_open=false}
:::

## Accessibilità

- Usa `label` per un’etichetta visibile. Il componente la collega al campo telefonico. Se la pagina mostra già l’etichetta, passa `aria-label`.
- Il pulsante con la bandiera apre un elenco a selezione singola. Le frecce, `Home`, `End` e le prime lettere di un nome spostano il focus senza modificare il numero. `Enter` o `Space` seleziona il paese e `Escape` chiude l’elenco senza scegliere. In entrambi i casi il focus torna al pulsante.
- `Tab` sposta il focus fuori dal componente senza intrappolarlo nell’elenco. Un campo disabilitato non apre l’elenco.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Livello di dimensione come in sf-input (1/3, 1/2, 1, 2, 3). Si applica insieme al riquadro, alla bandiera e al numero. |
| `width` | stringa | vuoto | vuoto, `short`, `medium`, `long` | Limita la larghezza in base al contenuto previsto. `short` corrisponde a 20 unità della scala (`--sf-field--width-short`, per date, numeri e codici), `medium` a 28 per nomi e telefoni, `long` a 44 per percorsi, e-mail e indirizzi. Il campo non supera il limite scelto né il contenitore. Con un corpo di 16 px i tre limiti sono 160, 224 e 352 px. Con densità compatta e su telefono sono 140, 196 e 308 px. Senza valore il campo occupa tutto il contenitore. |
| `label` | stringa | vuoto | — | — |
| `required` | sì/no | no | — | Campo obbligatorio: Il codice del paese è molto piccolo. |
| `name` | stringa | vuoto | — | Nome del campo in forma; è rimosso con il numero. |
| `hint` | stringa | vuoto | — | — |
| `help` | stringa | vuoto | — | Spiegazione disponibile tramite il pulsante «?» (sf-help-mark, variante C133) dopo l’etichetta (C153 (8)). Come l’etichetta, il pulsante usa un livello inferiore al valore e mantiene l’altezza della riga. Il suo nome indica l’argomento, ad esempio «Altre informazioni: quantità». Se il valore è vuoto il pulsante non compare. |
| `invalid` | sì/no | no | — | Stato di errore con bordo e riga sotto il campo nel colore di errore. L’input telefonico riceve aria-invalid. |
| `error-message` | stringa | vuoto | — | Errore di campo invece di consiglio mentre il campo si sbaglia. |
| `placeholder` | stringa | — | — | — |
| `disabled` | sì/no | no | — | — |
| `locale` | stringa | vuoto | — | Lingua dei nomi dei paesi e delle etichette del campo. Se omessa usa la lingua della pagina. |
| `use-mask` | sì/no | no | — | — |
| `fixed-mask` | sì/no | no | — | Alla `use-mask` una maschera per tutte le nazioni — `mask-pattern` — al posto della propria per ogni nazione. |
| `hide-code` | sì/no | no | — | Il codice del paese non viene scritto prima della stanza. |
| `mask-style` | stringa | `native` | — | — |
| `fixed-country` | sì/no | no | — | Solo il paese di `iso2` o `dial-code`: bandiera e codice immagine, non elenco. |
| `iso2` | stringa | vuoto | — | — |
| `dial-code` | stringa | vuoto | — | — |
| `mask-pattern` | stringa | vuoto | — | — |
| `flag-base` | stringa | vuoto | — | — |
| `eager-flags` | sì/no | no | — | Carica tutte le bandiere alla creazione dell’elenco, senza attendere che le singole righe entrino nell’area visibile. |
| `show-mask-placeholder` | sì/no | no | — | — |
| `mask-placeholder-char` | stringa | `_` | — | — |
| `max-items` | numero | `0` | — | — |
| `preferred` | stringa | vuoto | — | Elenco facoltativo di codici ISO per il gruppo «Scelti di frequente», ad esempio IT,FR,DE. Le due scelte più recenti precedono i paesi indicati. Il gruppo ha al massimo sei righe. Senza attributo il gruppo non compare e la lingua della pagina non lo genera. Un valore vuoto mostra solo le scelte recenti. |
| `value` | stringa | vuoto | — | — |
| `open` | sì/no | no | — | — |
| `aria-label` | stringa | vuoto | — | Nome del campo telefonico disponibile senza firma visibile. |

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
| `setState(nextState?: object)` | sì/no | Imposta `disabled`, `open` (o `active`), `value`, `iso2` e `dialCode`. Un nuovo `value` genera `input` e `change`. Restituisce `true` o `false` se il campo non è ancora stato creato. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `change` | `null` | Un numero o un paese è stato confermato. L’evento non include `detail`. Ascolta questo evento per la selezione definitiva. |
| `input` | `null` | — |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-input-country>`, contratto `smart.input-country` versione `1.11.1` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Durante il caricamento compare un segnaposto a blocco. Il server imposta `data-sf-skeleton="block"`. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Annunciato come campo di testo. Fornisci un’etichetta o `aria-label`. Da tastiera usa `Tab`, `Enter`, `Spazio`, `Esc`, `↓`, `↑`, `Home` e `End`. Le prime lettere cercano il paese. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-country` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-country` |

## Vedi anche

- [campo testo ](/it/smart/forms/inputs/)  per un numero di telefono mascherato senza selezione del paese.
- [Codice di chiamata paese basato su classi ](/it/components/forms/country-code/)  per lo stesso campo in markup statico.
- [Completare un ordine](/it/recipes/edit/checkout/) — ricetta in inglese.
