---
title: "Cursore di intervallo"
description: "Permette di scegliere un valore o i due estremi di un intervallo trascinando le maniglie lungo una scala con limiti definiti."
---

# Cursore di intervallo

:badge[sf-slider-range]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

Il cursore ha una o due manopole per regolare approssimativamente un valore, come prezzo, volume o distanza. Per inserire un numero preciso affianca un [campo di testo](/it/smart/forms/inputs/).

Per il markup basato sulle classi CSS vedi [Cursore di intervallo](/it/components/forms/range-slider/). `<sf-slider-range>` genera lo stesso controllo dai suoi attributi.

## Esempio

:::example {id="smart-components/range-slider/overview" label="Risultato" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

Assegna al cursore un nome accessibile e un valore.

```html
<sf-slider-range aria-label="Volume" value="30"></sf-slider-range>
```

La manopola riceve `aria-label` o `aria-labelledby` da `<sf-slider-range>`. `min` e `max` impostano gli estremi, 0 e 100 per impostazione predefinita. `value` è il valore corrente. Per due manopole indica due numeri separati da una virgola. Un valore fuori intervallo viene riportato al limite più vicino.

## Varianti

### Valore singolo o intervallo

`value`, `multiple`, `margin` • [riferimento](#attributi)

Due numeri in `value` o l’attributo `multiple` generano due manopole, una per il limite inferiore e una per quello superiore. `margin` stabilisce la distanza minima tra loro. Assegna a ciascuna un nome accessibile tramite `lower-label` e `upper-label`.

:::example {id="smart-components/range-slider/handles" label="Uno e due pollici"}
:::

### Nome e valore

`label`, `value-display`, `prefix-text`, `suffix` • [riferimento](#attributi)

`label` mostra sopra il cursore un’etichetta che dà il nome anche alle manopole. `value-display` controlla la visualizzazione del valore. `none`, predefinito, lo nasconde visivamente mantenendolo accessibile, `text` mostra il numero in fondo alla riga dell’etichetta e `tooltip` visualizza un suggerimento durante il trascinamento o il focus da tastiera. `prefix-text` e `suffix` aggiungono le unità.

:::example {id="smart-components/range-slider/labels" label="Nome e valore"}
:::

### Intervallo di ingresso

`field` • [riferimento](#attributi)

`field` inserisce un campo in fondo alla riga della pista. Mostra, per esempio, «5.000–20.000 €» con due manopole o un solo numero con una. Il campo ha la stessa altezza degli altri controlli di pari livello. Dopo `Enter` o all’uscita dal campo, il valore digitato sposta la manopola. Il trascinamento aggiorna il numero.

:::example {id="smart-components/range-slider/field" label="Intervallo di ingresso"}
:::

### Tacche ed etichette della scala

`ticks`, `scale`, `marks` • [riferimento](#attributi)

`ticks` mostra un punto a ogni passo se i passi sono al massimo venti. `scale` indica i due estremi sotto la pista. `marks` aggiunge etichette alle posizioni scelte, ad esempio `"1:insoddisfacente,3:soddisfacente,5:ottimo"`.

:::example {id="smart-components/range-slider/ticks" label="Tasche ed etichette"}
:::

### Riempimento traccia

`connect` • [riferimento](#attributi)

`connect` determina il segmento pieno. Per una manopola, `lower` (predefinito) evidenzia dal minimo al valore. `upper` evidenzia dal valore al massimo per indicare ad esempio una soglia minima. Con due manopole si evidenzia l’intervallo tra loro. `connect="false"` disattiva il riempimento.

:::example {id="smart-components/range-slider/connect" label="Riempimento traccia"}
:::

### Passo e precisione

`step`, `page-step`, `precision` • [riferimento](#attributi)

`step` imposta il passo. Se manca, il valore varia in modo continuo. `page-step` è l’incremento di `PageUp` e `PageDown`, pari a dieci passi per impostazione predefinita. `precision` indica i decimali mostrati. Se omesso, si usa la precisione di `step`. Il separatore delle migliaia segue la lingua della pagina.

:::example {id="smart-components/range-slider/step" label="Passo e precisione"}
:::

## Stati

### Stato disabilitato

`disabled` • [riferimento](#attributi)

 `disabled`  disabilita il cursore. Chiama  `setDisabled()`  per fare lo stesso programmaticamente.

:::example {id="smart-components/range-slider/state-disabled" label="Slider disabilitato"}
:::

### Sola lettura

`readonly` • [riferimento](#attributi)

Con `readonly` il valore rimane visibile in sola lettura. Il campo ha un bordo chiaro, la manopola e il riempimento usano colori neutri. Le manopole restano nella sequenza di `Tab` e annunciano il valore.

:::example {id="smart-components/range-slider/readonly" label="Sola lettura"}
:::

## Comportamento

### Valore ed evento

Quando l’utente rilascia la manopola, fa clic sulla pista o usa la tastiera, il componente emette `change`. L’evento si propaga agli antenati e contiene in `event.detail` i seguenti campi.

| Campo | Contenuto |
| :--- | :--- |
| `value` | Numero;due penne ï una matrice a due numeri |
| `values` | matrice valori di tutte le penne |
| `handleCount` | Numero di matite: 1 o 2 |
| `handle` | Il numero della penna che si è spostata da zero |

L’impostazione da codice non genera `change`. Durante il trascinamento il valore varia continuamente. `onUpdateValue(handler)` richiama il gestore a ogni passo, passando il valore corrente come primo argomento.

:::example {id="smart-components/range-slider/range" label="Fascia di prezzo"}
:::

### Valori da JavaScript e nel modulo

La proprietà `value` restituisce una stringa, con due numeri separati da virgola se le manopole sono due. L’assegnazione e `setValue()` accettano una stringa, un numero o un array. L’attributo `value` segue le manopole.

Con `name` il modulo invia un numero per una manopola e due valori con lo stesso nome per due manopole (`price=5000&price=20000`). Il cursore disabilitato non invia valori.

```js
const price = document.querySelector('sf-slider-range[name="price"]');
price.addEventListener('change', (event) => {
  console.log(event.detail.values);
});
price.setValue([10000, 30000]);
```

### Controlli tastiera

Le frecce spostano la manopola di un passo, `PageUp` e `PageDown` di `page-step`, `Home` e `End` la portano agli estremi consentiti. `keyboard="false"` disabilita la tastiera. Mantieni la tastiera attiva se il valore non si può inserire diversamente.

## Accessibilità

- Assegna un nome visibile con `label` o imposta `aria-label` su `<sf-slider-range>`. Il nome viene trasmesso alla manopola. Per due manopole usa i nomi distinti `lower-label` e `upper-label`.
- Ogni manopola è una tappa distinta di `Tab` con ruolo `slider`. Annuncia il valore corrente completo di `prefix-text` e `suffix` e i limiti consentiti in base alla posizione dell’altra manopola.
- Le frecce spostano la manopola di un passo. `Home` e `End` la portano agli estremi consentiti. `keyboard="false"` disabilita la tastiera. Mantienila attiva se non esiste un altro modo per inserire il valore.
- Nei layout da destra a sinistra, il minimo è a destra.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `min` | numero | `0` | — | — |
| `max` | numero | `100` | — | — |
| `start` | stringa | vuoto | — | — |
| `multiple` | sì/no | no | — | — |
| `step` | numero | — | — | — |
| `page-step` | numero | — | — | Incremento per PageUp, PageDown e Maiusc con una freccia. Se omesso equivale a dieci passi, come in sf-input-quantity. |
| `ticks` | sì/no | no | — | Disegna un punto sulla pista a ogni passo se i passi sono al massimo venti. Il punto assume il colore della superficie su cui è collocato il controllo. |
| `scale` | sì/no | no | — | Mostra min e max sotto la pista nel formato numerico della lingua del cursore. |
| `marks` | stringa | vuoto | — | Etichette sotto la pista per valori specifici, nel formato «valore:testo» separato da virgole, ad esempio «1:scarso,3:discreto,5:ottimo». Senza testo viene mostrato il numero. Sostituisce le etichette dei soli estremi. |
| `field` | sì/no | no | — | Campi «da» e «a» (C80, C202, C261). Se il cursore è largo almeno 26rem, un solo campo a fine pista mostra l’intervallo o il singolo valore. Con meno spazio, i due campi per gli estremi si dispongono a tutta larghezza sotto la pista, su righe separate quando occorre. Indica l’unità nell’etichetta, ad esempio «Prezzo, €». L’altezza segue il livello di dimensione del controllo. Dopo Invio o all’uscita dal campo il numero digitato, con o senza unità, sposta la manopola. Il trascinamento aggiorna il numero. Il valore non si ripete in fondo alla riga dell’etichetta. |
| `margin` | stringa | vuoto | — | — |
| `connect` | stringa | vuoto | — | — |
| `keyboard` | sì/no | sì | — | — |
| `label` | stringa | vuoto | — | Etichetta visibile sopra il cursore. Assegna il nome alle manopole salvo che sia impostato da aria-label, aria-labelledby o lower-label/upper-label. Fino al 1° gennaio 2027, i valori none, text e tooltip in questa posizione indicano ancora value-display. |
| `hint` | stringa | vuoto | — | Descrizione sotto il campo, come `hint` di sf-input (C153), nel colore del suggerimento e un livello più piccola del valore. Descrive sia le manopole sia i campi degli estremi tramite `aria-describedby`. |
| `help` | stringa | vuoto | — | Spiegazione disponibile tramite il pulsante «?» (sf-help-mark, variante C133) dopo l’etichetta, come `help` di sf-input (C153 (8)). Ha la stessa dimensione dell’etichetta, un livello sotto il valore. Mantiene l’altezza della riga ed è escluso dal nome delle manopole. |
| `value-display` | stringa | `none` | `none`, `text`, `tooltip` | Nasconde visivamente il valore (le manopole lo annunciano comunque), lo mostra in fondo alla riga dell’etichetta o in un suggerimento mentre la manopola viene trascinata o ha il focus da tastiera. Il vecchio nome label è supportato fino al 1° gennaio 2027. |
| `size` | stringa | `1` | `1/2`, `1`, `2` | Dimensione del controllo. La riga misura 32, 40 o 48 px, oppure 28, 36 o 44 su telefono. La manopola misura rispettivamente 20, 24 o 28 px. |
| `prefix-text` | stringa | vuoto | — | — |
| `suffix` | stringa | vuoto | — | — |
| `lower-label` | stringa | vuoto | — | — |
| `upper-label` | stringa | vuoto | — | — |
| `precision` | numero intero | — | 0; a 20 | Decimali mostrati e annunciati. Se omesso, deriva da `step` (uno per 0.5), come in sf-input-quantity. Il numero non scende sotto la precisione del passo per evitare arrotondamenti incompatibili. Il vecchio nome `decimals` è supportato fino al 1° gennaio 2027. |
| `grouping` | sì/no | sì | — | Raggruppa le migliaia secondo la lingua della pagina. Usa `grouping="false"` per mostrare le cifre consecutive in un anno o un codice. |
| `locale` | stringa | vuoto | — | Lingua usata per formattare il valore. Per impostazione predefinita segue la pagina (`lang`), ad esempio «2,5 kg» in italiano. |
| `tooltip-position` | stringa | vuoto | — | Posizione del suggerimento durante il trascinamento, top (predefinita) o bottom. |
| `label-position` | stringa | vuoto | — | — |
| `disabled` | sì/no | no | — | — |
| `readonly` | sì/no | no | — | Mostra il valore in sola lettura. La riga mantiene l’altezza di un campo, con bordo chiaro, manopole e riempimento neutri. Le manopole ricevono il focus, espongono aria-readonly e annunciano il valore. Tastiera e puntatore non possono cambiarlo. Il valore viene comunque inviato con il modulo. |
| `name` | stringa | vuoto | — | Nome usato per l’invio. Con due manopole il modulo include due voci con lo stesso nome (price=5000&price=20000). Un campo disabilitato non invia valori. |
| `value` | stringa | vuoto | — | — |
| `aria-label` | stringa | vuoto | — | — |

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
| `getSliderRoot()` | oggetto o vuoto | Restituisce la radice interna della diapositiva (.sf-range-slider) o null prima che sia fatto un disegno. |
| `getValue()` | numero o elenco o vuoto | Restituisce un numero per una manopola, un array di due numeri per due manopole o null prima dell’inizializzazione. |
| `setValue(nextValue: number\|string\|array)` | oggetto | Imposta il valore da codice con un numero, una stringa separata da virgole o un array. In assenza di multiple esplicito, il valore determina il numero di manopole. Il valore compatibile con range, step e margin si riflette nell’attributo value. Non emette change. |
| `setDisabled(nextValue?: boolean)` | oggetto | Definisci o elimina gli attributi di disabled e rispecifica. |
| `setState(nextState: object)` | oggetto | Applica le chiavi value tramite setValue, multiple per il numero di manopole e disabled tramite setDisabled. Le altre chiavi diventano attributi in kebab-case. false, null, undefined o un valore vuoto rimuovono l’attributo, true lo imposta come attributo vuoto. |
| `onUpdateValue(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per sf-range-slider-update, chiamato con (value, detail, event). I valori che non sono funzioni vengono ignorati. |
| `onSliderUpdate(handler: function, options?: object\|boolean)` | oggetto | Come in UpdateValue. |
| `onChange(handler: function, options?: object)` | — | Registra il gestore del valore confermato con change come handler(value, detail, event). Restituisce il tag. |
| `onSliderChange(handler: function, options?: object\|boolean)` | oggetto | Come in Change: firma per il cambio di nome canonico. |
| `onSet(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per sf-range-slider-set, chiamato con (value, detail, event). I valori che non sono funzioni vengono ignorati. |
| `onSliderSet(handler: function, options?: object\|boolean)` | oggetto | Come su Set. |
| `onStart(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per sf-range-slider-start, chiamato con (value, detail, event). I valori che non sono funzioni vengono ignorati. |
| `onSliderStart(handler: function, options?: object\|boolean)` | oggetto | Come a Start. |
| `onEnd(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per sf-range-slider-end, chiamato con (value, detail, event). I valori che non sono funzioni vengono ignorati. |
| `onSliderEnd(handler: function, options?: object\|boolean)` | oggetto | Come in End. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `change` | `{ values: array, value: object, handleCount: number, handle: number }` | L’utente ha confermato il valore rilasciando la manopola, facendo clic o premendo un tasto. `detail` include `values`, `value`, `handleCount` e `handle`. L’impostazione da codice non genera questo evento. Ascoltalo per gestire il valore confermato. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-slider-range>`, contratto `smart.slider-range` versione `1.8.0` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Durante il caricamento compare un segnaposto a blocco. Il server imposta `data-sf-skeleton="block"`. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Annunciato come cursore. Richiede un’etichetta o `aria-label`. Da tastiera usa `Tab`, `←`, `→`, `↑`, `↓`, `PageUp`, `PageDown`, `Home` e `End`. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/slider-range` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-slider-range` |

## Vedi anche

- [Quantità ](/it/smart/forms/quantity/)  per numeri precisi con pulsanti meno e più.
- [campo testo ](/it/smart/forms/inputs/)  per l'esatta voce accanto a una scala.
- [Slider di gamma basato su classi ](/it/components/forms/range-slider/)  per lo stesso controllo in markup statico.
