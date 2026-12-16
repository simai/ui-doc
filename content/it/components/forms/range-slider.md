---
title: "Cursore di intervallo"
description: "Seleziona un valore o due estremi su una scala con limiti definiti."
profile: reference
---

# Cursore di intervallo

:badge[sf-range-slider]{variant=outline scheme=on-surface size=1/2} :badge[1.10.0]{variant=outline scheme=on-surface size=1/2}

Trascina una manopola per impostare un valore oppure due manopole per selezionare un intervallo. Il controllo è adatto a regolazioni approssimative come prezzo, volume o distanza. Per inserire un numero preciso affianca un [campo quantità](/it/components/forms/quantity/) o un [campo di testo](/it/components/forms/inputs/).

## Esempio

:::example {id="components/range-slider/overview" label="Regolazione del volume" preview=sandbox log="sf-range-slider-start sf-range-slider-end sf-range-slider-change change" log_console=true log_open=false}
:::

## Markup

Nell’esempio basta un `<div class="sf-range-slider">` vuoto con le impostazioni negli attributi `data-*` e un nome accessibile. Lo script individua i controlli tramite `.sf-range-slider` e crea la pista, il segmento evidenziato e le manopole.

- `data-min` e `data-max` sono gli estremi della scala (0 e 100 per impostazione predefinita). `data-start` è il valore iniziale. Per due manopole specifica due numeri separati da una virgola.
- `data-step` imposta il passo. Se lo ometti, il valore varia in modo continuo.
- Assegna al blocco un nome accessibile con `aria-label` o `aria-labelledby`. Lo script lo applica alle manopole. Per due manopole imposta `data-lower-label` e `data-upper-label`.
- Lo script scrive il valore corrente in `data-value` sul blocco.
- La direzione della scala viene rilevata all’inizializzazione. Nelle interfacce da destra a sinistra il minimo si trova a destra.

## Varianti

### Un valore o un intervallo

Senza `data-multiple` il cursore ha una sola manopola. Con `data-multiple="true"` e due numeri in `data-start` compaiono due manopole che definiscono il limite inferiore e superiore. `data-margin` imposta la distanza minima tra loro.

:::example {id="components/range-slider/multiple" label="Una o due manopole"}
:::

### Etichetta del valore

Mostra il nome del campo sopra il cursore e il valore in fondo alla stessa riga, ad esempio «da 5.000 a 20.000 €». Il [cursore smart](/it/smart/forms/range-slider/) usa il contenitore `sf-range-slider-group` con una riga `sf-range-slider-head` per il nome `sf-range-slider-name` e il valore `sf-range-slider-output`. `data-labelledby` collega le manopole al nome. `data-prefix` e `data-suffix` aggiungono al valore le unità di misura.

`data-label` determina come visualizzare il valore. `none` (predefinito) lo nasconde, mentre `tooltip` mostra un suggerimento sopra la manopola durante il trascinamento o il focus da tastiera. `text` mantiene un’etichetta sempre visibile sotto la manopola ed è disponibile per compatibilità. Le etichette restano entro la scala e si uniscono quando due manopole sono vicine.

:::example {id="components/range-slider/labels" label="Etichetta del valore"}
:::

### Posizione dell’etichetta

`data-tooltip-position` posiziona il suggerimento sopra la manopola (`top`, predefinito) o sotto (`bottom`).

:::example {id="components/range-slider/label-position" label="Posizione dell’etichetta"}
:::

### Riempimento della scala

Con una sola manopola il segmento evidenziato va dal minimo alla manopola. `data-connect="upper"` lo fa partire dalla manopola e arrivare al massimo, ad esempio per indicare una soglia minima. Con due manopole viene evidenziato il segmento tra loro.

:::example {id="components/range-slider/connect" label="Riempimento della scala"}
:::

### Passo e precisione

`data-step` imposta il passo e accetta anche la notazione esponenziale (`1e-3`). Il passo determina i decimali mostrati nell’etichetta. `data-precision` modifica solo la precisione visualizzata. Eventi e tecnologie assistive ricevono il valore completo. Il formato numerico segue la lingua della pagina. `data-locale` permette di sceglierne un’altra e `data-grouping="false"` elimina il separatore delle migliaia, ad esempio per anni e codici.

:::example {id="components/range-slider/precision" label="Passo e precisione"}
:::

### Controllo con la tastiera

La manopola riceve il focus per impostazione predefinita. Le frecce la spostano di un passo, Home e Fine la portano agli estremi. PagSu, PagGiù e Maiusc con una freccia eseguono un incremento maggiore, pari a dieci passi o a `data-page-step`. Usa `data-keyboard="false"` per escludere la manopola dalla sequenza di focus solo se esiste un altro modo per inserire il valore da tastiera, ad esempio un campo accanto al cursore.

:::example {id="components/range-slider/keyboard" label="Manopola con o senza controllo da tastiera"}
:::

### Marcatori di passo

`data-ticks="true"` aggiunge un punto a ogni passo se la scala ha al massimo venti passi. I punti sono decorativi e nascosti alle tecnologie assistive.

:::example {id="components/range-slider/ticks" label="Marcatori di passo"}
:::

## Stati

La disabilitazione dipende da un attributo sul blocco. Il componente gestisce focus, passaggio del puntatore e trascinamento.

### Stato disabilitato

L’attributo `disabled` o la classe `disabled` attenuano la pista e le manopole. Le manopole ricevono `aria-disabled="true"` e vengono escluse dalla sequenza di focus. Lo script legge questo stato all’inizializzazione. Per cambiarlo successivamente, reinizializza il cursore con `SF.RangeSlider.unbind` e `SF.RangeSlider.bind`.

:::example {id="components/range-slider/state-disabled" label="Cursori disabilitati"}
:::

### Solo lettura

L’attributo `readonly`, la classe `readonly` o `data-readonly="true"` mantengono le manopole nella sequenza di focus e impediscono di cambiare il valore con mouse e tastiera. Le manopole ricevono `aria-readonly="true"`.

:::example {id="components/range-slider/state-readonly" label="Solo lettura"}
:::

### Focus

Quando si raggiunge la manopola con Tab, `:focus-visible` disegna il contorno di focus. Poiché la manopola è generata dinamicamente, l’esempio applica la classe `focus-visible` con un breve script.

:::example {id="components/range-slider/state-focus" label="Manopola con focus"}
:::

## Accessibilità

- Ogni manopola è un `role="slider"` con `aria-valuemin`, `aria-valuemax`, `aria-valuenow` e `aria-valuetext` completo di prefisso e suffisso. Quando le manopole sono due, gli estremi consentiti per ciascuna dipendono dalla posizione dell’altra e da `data-margin`.
- Assegna al cursore un nome accessibile con `aria-label` o `aria-labelledby` sul blocco. Se usi due manopole, imposta anche `data-lower-label` e `data-upper-label`.
- Le frecce modificano il valore di un passo. Nelle interfacce da destra a sinistra le frecce orizzontali invertono la direzione. Home e Fine portano la manopola agli estremi.
- Per consentire un inserimento preciso affianca un campo numerico al cursore.
- Con `prefers-reduced-motion` le manopole si spostano senza animazione. In modalità colori forzati pista e manopole usano i colori di sistema.

## JavaScript

Il cursore emette sul blocco eventi che si propagano agli elementi antenati. `detail` contiene `value` (un numero o un array di due numeri), `values` (sempre un array), `handle` (indice della manopola) e `component` (il blocco).

| Evento | Quando |
| :--- | :--- |
| `sf-range-slider-start` | Hai cominciato a muovere la leva |
| `sf-range-slider-update` | Il valore cambia durante il movimento |
| `sf-range-slider-end` | Il movimento è finito |
| `sf-range-slider-set`, `sf-range-slider-change` | Il valore è stato impostato |
| `change` | L’utente ha impostato il valore. `setValue` non genera questo evento. |

Nell’esempio la pagina filtra i progetti per budget quando si rilascia la manopola.

:::example {id="components/range-slider/change" label="Filtro per budget" preview=sandbox log="change sf-range-slider-end" log_open=false}
:::

`SF.RangeSlider` gestisce il slider dal codice:

| Funzione | Cosa fa |
| :--- | :--- |
| `SF.RangeSlider.getValue(root)` | Restituisce il valore come numero o array di due numeri. |
| `SF.RangeSlider.setValue(root, value)` | Imposta il valore da un numero, un array o una stringa `"20,80"`. |
| `SF.RangeSlider.bind(root)` | Reinizializza il cursore, ad esempio dopo `unbind`, e lo restituisce. |
| `SF.RangeSlider.unbind(root)` | disattiva il slider e pulisce la sua struttura |

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-range-slider` |
| Parti | `sf-range-slider-base`, `sf-range-slider-field`, `sf-range-slider-field-box`, `sf-range-slider-field-dash`, `sf-range-slider-field-input`, `sf-range-slider-field-ruler`, `sf-range-slider-field-unit`, `sf-range-slider-field-word`, `sf-range-slider-group`, `sf-range-slider-group--field`, `sf-range-slider-group--size-1`, `sf-range-slider-group--size-1/2`, `sf-range-slider-group--size-2`, `sf-range-slider-handle`, `sf-range-slider-handle--dragging`, `sf-range-slider-handle-lower`, `sf-range-slider-handle-upper`, `sf-range-slider-head`, `sf-range-slider-hint`, `sf-range-slider-label`, `sf-range-slider-labels`, `sf-range-slider-labels--bottom`, `sf-range-slider-labels--merged`, `sf-range-slider-labels--top`, `sf-range-slider-line`, `sf-range-slider-name`, `sf-range-slider-name-unit`, `sf-range-slider-origin`, `sf-range-slider-output`, `sf-range-slider-progress`, `sf-range-slider-progress-line`, `sf-range-slider-scale`, `sf-range-slider-scale-mark`, `sf-range-slider-scale-mark--end`, `sf-range-slider-scale-mark--start`, `sf-range-slider-tick`, `sf-range-slider-ticks`, `sf-range-slider-touch-area`, `sf-range-slider-track`, `sf-range-slider-track-column`, `sf-range-slider-visual` |
| Dimensioni | `sf-range-slider--size-1`, `sf-range-slider--size-1/2`, `sf-range-slider--size-2` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-range-slider`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-range-slider-track-color` | Sfondo della pista al di fuori dell’intervallo selezionato. | `var(--sf-outline)` |
| `--sf-range-slider-fill-color` | Sfondo del segmento selezionato. | `var(--sf-primary)` |
| `--sf-range-slider-handle-color` | Colore del cerchio della manopola a riposo. Lo stato disabilitato ha un colore proprio. | `var(--sf-primary)` |
| `--sf-range-slider-handle-inner-color` | Colore della parte centrale della manopola cava. Se non imposti un colore, la manopola appare come un disco pieno. | `transparent` |
| `--sf-range-slider-value-color` | Colore del valore visualizzato come testo o nel suggerimento. | `var(--sf-on-surface)` |

```css
.sf-range-slider {
  --sf-range-slider-track-color: var(--sf-outline);
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-range-slider`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-range-slider--hit` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-range-slider .sf-range-slider-touch-area`: `max(var(--sf-range-slider--row, var(--sf-ui-1--control-height)), var(--sf-ui-2--control-height))` | `top`, `bottom`, `inset-block`, `left`, `right`, `inset-inline` |
| `--sf-range-slider--label-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-range-slider-group--size-1/2`: `var(--sf-text-height-1/3)` | `line-height`, `height`, `block-size` |
| `--sf-range-slider--label-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-range-slider-group--size-1/2`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-range-slider--row` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-range-slider-group--size-1/2`: `var(--sf-ui-1/2--control-height)` | `min-height`, `min-block-size`, `--sf-range-slider--hit`, `height`, `block-size` |
| `--sf-range-slider--space-x` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-range-slider-group--size-1/2`: `var(--sf-ui-1/2--space-x)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-range-slider--text-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-range-slider-group--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-range-slider--text-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-range-slider-group--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |

## Vedi anche

- [Cursore di intervallo smart](/it/smart/forms/range-slider/) 
