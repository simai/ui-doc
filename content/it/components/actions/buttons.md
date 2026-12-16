---
title: "Pulsanti"
description: "Avvia un'azione sulla pagina: salva, invia il modulo, conferma la scelta."
profile: reference
---

# Pulsanti

:badge[sf-button]{value=1.25.0 variant=outline scheme=on-surface size=1/2}

Il pulsante avvia un’azione nella pagina corrente, ad esempio salvare le modifiche, inviare un modulo o confermare una scelta. Per passare a un’altra pagina usa un link. Per un’azione senza etichetta visibile usa un [pulsante con icona](/it/components/actions/icon-buttons/).

## Esempio

:::example {id="components/buttons/basic" label="Pulsante base"}
:::

## Markup

L’esempio precedente mostra le due parti necessarie:

1. Un `<button>` nativo con le classi del blocco `sf-button`, della variante (`sf-button--default`), dello schema cromatico (`sf-button--primary`) e della dimensione (`sf-button--size-1`).
2. `<span class="sf-button-text-container">` con etichetta visibile.

- `type="button"` evita di inviare il modulo per errore. Per il pulsante di invio del modulo usa `type="submit"`; per ripristinare i valori usa `type="reset"`.
- L'icona `<i class="sf-icon" aria-hidden="true">` viene posizionata prima o dopo il contenitore dell’etichetta.
- La classe `sf-button` segnala al Loader che deve caricare CSS e JavaScript del componente.

### Quando usare un pulsante

| Compito | Elemento |
| :--- | :--- |
| Avvia l'azione sulla pagina attuale | `<button>` con `sf-button` |
| Vai a una pagina diversa o a un'introduzione | un link `<a href>`. Per dargli l’aspetto di un pulsante, aggiungi le classi e le parti di `sf-button` ([esempio](/it/guide/components/surfaces-and-accessibility/#accessibilità-del-componente-e-responsabilità-dell-autore)). |
| Mostra l'azione solo attraverso l'icona | [Pulsante con icona](/it/components/actions/icon-buttons/) con nome accessibile |
| Abilitare e disabilitare un parametro | pulsante interruttore con `aria-pressed` |

Il link conserva il comportamento di navigazione atteso da tastiera, browser e tecnologie assistive, anche quando ha l’aspetto di un pulsante.

## Varianti

Puoi combinare variante, schema cromatico, dimensione, icone, densità, raggio e segmenti. Scegli un solo valore per ciascuna proprietà.

### Aspetto

La classe `sf-button--{vista}` stabilisce il rilievo dell’azione. `default` indica l’azione principale, di norma unica nella schermata. `tonal` indica un’azione importante ma secondaria, con un riempimento tenue. Usa `outline` nello schema neutro `on-surface` per una seconda azione di rilievo come «Esporta», «Filtri» o «Indietro». `ghost` è la variante più discreta, adatta a una riga di tabella, una scheda o un comando nel testo. Per «Annulla» usa sempre `ghost on-surface`; riserva `outline` a un’azione più evidente. `outline primary` serve solo per il secondo invito all’azione nella prima schermata di un sito. Usa `surface` su uno sfondo colorato o su un’immagine: riempimento e bordo sono gradazioni semitrasparenti della [scala neutra](/it/guide/colour/palettes/), utilizzabili su qualsiasi sfondo nei due temi.

:::example {id="components/buttons/variants" label="Varianti del pulsante"}
:::

### Schema

La classe `sf-button--{schema}` assegna il colore. Usa `primary` per un’azione in evidenza, `on-surface` per un’azione neutra e `danger` per un’azione pericolosa o irreversibile come «Elimina», rappresentata in rosso. Solo `outline danger` ha un bordo colorato; gli altri schemi condividono il bordo grigio. Tutte le varianti supportano lo schema `secondary`.

:::example {id="components/buttons/schemes" label="Combinazioni di tipo e schema"}
:::

Per un pulsante discreto accanto a un campo o nell’intestazione di un pannello abbina le due classi `sf-button--on-surface sf-button--on-surface-variant`. Riempimento, bordo e stati provengono da `on-surface`. Testo e icona usano `--sf-on-surface-variant`. Nella variante `default` il colore rimane invertito.

La palette secondaria è quasi neutra. Accanto a `tonal on-surface`, il pulsante `tonal secondary` appare altrettanto grigio. Per un pulsante colorato con riempimento tenue usa `tonal primary`.

### Pulsante con menu

Un pulsante diviso affianca all’azione principale una freccia che apre un menu con altre modalità per eseguire la stessa azione. Nel contenitore `<span class="sf-button-split">` inserisci `.sf-button` per l’azione e un `.sf-icon-button` quadrato della stessa dimensione con l’icona `expand_more`. Per la freccia imposta `aria-haspopup="menu"`, `aria-expanded` e l’etichetta `aria-label`. I due pulsanti sono a contatto, con angoli interni retti e una linea di 1 px tra loro. Le varianti sono principale `default primary` e standard `outline on-surface`. `sf-button-split--full-width`, insieme al pulsante a tutta larghezza, estende il controllo a tutta la riga. Nel componente smart la variante corrisponde a `<sf-button menu split>`.

:::example {id="components/buttons/split" label="Pulsante diviso"}
:::

### Dimensione

Le dimensioni `1/3`, `1/2`, `1`, `2` e `3` regolano insieme altezza, spaziatura interna, testo e icona. `1` è la dimensione standard per moduli e pannelli. Usa la stessa dimensione per il pulsante e i campi della riga.

:::example {id="components/buttons/sizes" label="Dimensioni del pulsante"}
:::

### Icone

L’ordine degli elementi nel markup determina la posizione delle icone: prima dell’etichetta, dopo o su entrambi i lati. Le icone seguono la dimensione del pulsante. Per quelle decorative imposta `aria-hidden="true"`.

:::example {id="components/buttons/icons" label="Icone nel pulsante"}
:::

### Altezza

La classe di altezza modifica solo l’altezza del pulsante e conserva la dimensione di testo e icone. Usala per allineare il pulsante a elementi di altezza diversa o per metterlo in evidenza senza ingrandire il testo. Aggiungila accanto alla classe di dimensione `sf-button--size-*`. Se la ometti, il pulsante usa l’altezza standard della sua dimensione.

:::example {id="components/buttons/height" label="Altezza del pulsante"}
:::

| Classe | Altezza a `sf-button--size-1` | Quando usarlo |
| :--- | :--- | :--- |
| `sf-button--height-low` | 32 | tabelle e pannelli compatti |
| senza classe | 40 | nella maggior parte dei casi |
| `sf-button--height-high` | 48 | Azione singola importante |
| `sf-button--height-highest` | 56 | azione singola di massima evidenza |

Ogni valore corrisponde a un livello della [scala delle altezze](/it/guide/size-and-type/size-ladder/) per quella dimensione del pulsante. La spaziatura laterale cresce con l’altezza così da conservare la distanza prevista tra icona e bordo. In un’area compatta (`data-sf-density="compact"`) i valori scendono di un livello. Le variabili `--sf-button-padding-block` e `--sf-button-padding-inline` hanno la precedenza sulla classe di altezza.

### Raggio

Il pulsante usa il raggio semantico dei controlli (`radius-ui`). `radius-square` rende gli angoli retti e `radius-rounded` arrotonda completamente le estremità. `radius-default`, mantenuto per compatibilità, equivale al raggio del controllo `--sf-radius--ui`. Le altre classi `radius-*` non agiscono sul pulsante. La variabile `--sf-button-radius` descritta nella sezione «Variabili» non riguarda i pulsanti con icona `sf-icon-button`: applica `radius-square` a ciascun pulsante con icona che deve avere angoli retti.

:::example {id="components/buttons/radius" label="Raggio del pulsante"}
:::

### Segmenti

`segment-start`, `segment-middle` e `segment-end` uniscono i pulsanti adiacenti in un solo controllo: gli angoli interni diventano retti e i bordi condivisi appaiono una sola volta. Assegna al gruppo `role="group"` e un nome accessibile comune. Un segmento può funzionare come pulsante a due stati, indipendente dagli altri: usa `outline` nello schema `on-surface` con `aria-pressed`. Per una scelta esclusiva, come vista, periodo o tema, usa [`sf-segmented`](/it/smart/actions/segmented/).

:::example {id="components/buttons/segments" label="Pulsanti segmentati"}
:::

## Stati

Il pulsante gestisce automaticamente il passaggio del puntatore e la pressione. Gli altri stati dipendono dal markup. Le classi rappresentano lo stato della richiesta: è l’applicazione che le applica prima dell’operazione, le rimuove dopo il completamento e comunica l’esito.

### Focus

Con Tab il pulsante riceve l’anello di focus tramite `:focus-visible`. Il clic del mouse non lo mostra. Nell’esempio il focus è simulato dalla classe `focus-visible`, che il CSS tratta come `:focus-visible`.

:::example {id="components/buttons/state-focus" label="Focus sui pulsanti"}
:::

### Stato premuto

Un pulsante a due stati comunica lo stato con `aria-pressed="true"` o `"false"` e conserva la stessa etichetta. Se l’etichetta cambia, ad esempio da «Aggiungi ai preferiti» a «Nei preferiti», ometti `aria-pressed` e usa `sf-button--pressed` per mostrare l’aspetto premuto. L’attributo e la classe sono riservati ai pulsanti a due stati: varianti `outline` o `ghost` nello schema neutro `on-surface` (decisione C211). Le varianti piena, tonale o principale attivano un’azione. La classe `active` segnala la pressione momentanea o la voce corrente.

:::example {id="components/buttons/state-active" label="Interruttori a pulsante"}
:::

### Stato disabilitato

L’attributo nativo `disabled` rende grigia ogni variante, esclude il pulsante dal focus e ne blocca l’azione. La classe `disabled` disattiva solo gli effetti di passaggio, pressione e focus. Solo la variante `sf-button--surface` assume anche l’aspetto disabilitato. L’attributo `aria-disabled="true"` da solo non cambia lo stile e non blocca l’azione.

:::example {id="components/buttons/state-disabled" label="Pulsanti non disponibili"}
:::

### Caricamento

Le classi `loading sf-button-state-loading` insieme all’attributo nativo `disabled` e a `aria-busy="true"` impediscono un secondo avvio. Durante il caricamento ogni variante assume l’aspetto disabilitato e mostra un [indicatore di attesa](/it/components/feedback/spinner/) grande quanto l’icona del pulsante:

- se il pulsante ha un’icona, l’indicatore sostituisce quella iniziale o, in sua assenza, quella finale;
- se il pulsante è solo testuale, l’indicatore si sovrappone all’etichetta. Il testo diventa trasparente e continua a occupare il suo spazio, mantenendo la larghezza del pulsante;
- in un [pulsante con la sola icona](/it/components/actions/icon-buttons/), l’indicatore di caricamento prende il posto dell’icona.

L’etichetta resta nel markup come nome accessibile del pulsante e `aria-busy="true"` segnala l’operazione in corso. L’indicatore assume il colore dell’etichetta disabilitata. Per cambiarlo imposta `--sf-loader--color` sul pulsante o su un antenato. L’[indicatore di attesa](/it/components/feedback/spinner/) è un arco. Quando il sistema richiede di ridurre il movimento, appare invece un anello intero colorato al 32%.

:::example {id="components/buttons/state-loading" label="Pulsanti durante il caricamento"}
:::

L’esempio confronta ogni dimensione: pulsante con icona, pulsante testuale in caricamento accanto allo stesso pulsante a riposo per confrontarne la larghezza e pulsante con la sola icona.

:::example {id="components/buttons/loading-sizes" label="Caricamento su tutti i livelli"}
:::

Il costruttore `Buttons` genera l’indicatore di attesa. Se scrivi il markup a mano, inseriscilo al posto dell’icona. Per un pulsante testuale inseriscilo prima dell’etichetta con la classe `sf-button-spinner--overlay`:

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1 loading sf-button-state-loading" disabled aria-busy="true">
  <span class="sf-loader-container sf-loader--infinite sf-button-spinner sf-button-spinner--overlay" data-infinite="true" aria-hidden="true"></span>
  <span class="sf-button-text-container">Salva</span>
</button>
```

Il modificatore `sf-button--loading` rimuove il riempimento dalle combinazioni di `sf-button--default` con `sf-button--primary` e con `sf-button--danger`. Non mostra l’indicatore di attesa. Usa le classi `loading sf-button-state-loading` per lo stato di caricamento.

## Accessibilità

- L’etichetta descrive il risultato dell’azione, ad esempio «Salva».
- Per un pulsante senza testo visibile imposta il nome accessibile con `aria-label`. Vedi il [pulsante con icona](/it/components/actions/icon-buttons/).
- Per un pulsante a due stati usa `aria-pressed`. Per navigare usa un collegamento `<a>`.
- Usa l’attributo nativo `disabled` per disabilitare il pulsante. Il solo colore o una classe CSS non bastano.
- Durante il caricamento imposta `aria-busy="true"` e conserva l’etichetta. Il testo sotto l’indicatore rimane il nome accessibile del pulsante e permette di riconoscere l’azione.
- Dopo un'azione asincrona, notifica il risultato accanto al pulsante o attraverso una zona di stato.
- In modalità contrasto elevato di Windows, il sistema applica lo stesso riempimento a tutti i pulsanti. Le varianti piena e tonale disegnano un bordo di 1 px, compreso nell’altezza del pulsante, che le distingue dalla variante con contorno.
- Nelle scritture da destra a sinistra (`dir="rtl"`) si rispecchiano le spaziature logiche e i bordi dei segmenti. Per andare a capo o estendere i pulsanti su uno schermo stretto, applica le utilità al contenitore. Il componente non dispone di modificatori per la larghezza dello schermo.

## JavaScript

Il componente registra la classe `Buttons`, che costruisce il pulsante a partire dai parametri. `SF.Loader` è disponibile all’evento `sf-loader-init` su `window`. `SF.Loader.ready('Buttons', callback)` passa subito la classe al callback se è già registrata, altrimenti attende la registrazione.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Buttons', (Buttons) => {
  const button = new Buttons({
    param: {text: 'Salva', type: 'default', scheme: 'primary', size: '1', icon: 'save'},
    attrs: {type: 'submit'},
  });
  document.querySelector('#actions').append(button.render());
}));
```

| Parametro `param` | Valore predefinito | Funzione |
| :--- | :--- | :--- |
| `text` | vuoto | Etichetta |
| `type` | `default` | Vista: `default`, `tonal`, `outline`, `surface`, `ghost` |
| `scheme` | `primary` | schema |
| `size` | `1` | dimensione |
| `icon`, `iconPosition` | —, `start` | Icona e il suo posto: `start` o `end` |
| `iconLeft`, `iconRight` | — | Icone prima e dopo l’etichetta visibile |
| `height` | `default` | altezza: `low`, `default`, `high`, `highest`; assegna la classe `sf-button--height-{valore}` |
| `radius` | — | aggiunge la classe `radius-{valore}` |
| `loading` | `false` | Imposta `loading`, `aria-busy="true"` e `disabled` e mostra l’indicatore di attesa |
| `disabled` | `false` | collega nativo `disabled` |

`attrs` vengono copiati come attributi di `<button>`. In assenza di `type` in `attrs`, al pulsante viene assegnato `type="button"`.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-button` |
| Parti | `sf-button-shortcut`, `sf-button-spinner`, `sf-button-spinner--overlay`, `sf-button-split`, `sf-button-split--full-width`, `sf-button-state-loading`, `sf-button-text-container` |
| Modificatori | `sf-button--danger`, `sf-button--default`, `sf-button--full-width`, `sf-button--ghost`, `sf-button--height-high`, `sf-button--height-highest`, `sf-button--height-low`, `sf-button--hyphens`, `sf-button--loading`, `sf-button--on-surface`, `sf-button--outline`, `sf-button--plain`, `sf-button--pressed`, `sf-button--primary`, `sf-button--tonal`, `sf-button--truncate` |
| Dimensioni | `sf-button--size-1`, `sf-button--size-1/2`, `sf-button--size-1/3`, `sf-button--size-2`, `sf-button--size-3` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-button`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-button-background-color` | Riempimento di base. Gli stati di passaggio del puntatore, pressione e disabilitazione hanno riempimenti propri. | `var(--sf-primary)`; dipende dalla variante e dallo schema cromatico |
| `--sf-button-color` | Colore dell’etichetta nello stato di base. | `var(--sf-on-primary)`; dipende dalla variante e dallo schema cromatico |
| `--sf-button-border-color` | Colore del bordo nello stato di base. È visibile quando lo spessore è maggiore di zero. | `transparent`; dipende dalla variante e dallo schema cromatico |
| `--sf-button-border-width` | Spessore del bordo su tutti i lati. Nella variante outline vale var(--sf-px). | `0`; dipende dalla variante |
| `--sf-button-radius` | Raggio degli angoli. | `var(--sf-radius--ui)` |
| `--sf-button-padding-inline` | Spaziatura prima e dopo il contenuto lungo l’asse orizzontale. | `var(--sf-ui-1--space-x)`; dipende dalle dimensioni |
| `--sf-button-padding-block` | Spaziatura interna sopra e sotto il contenuto. | `var(--sf-ui-1--space-y-tightness-default)`; dipende dalle dimensioni e dalla spaziatura |
| `--sf-button-max-width` | Con `overflow="truncate"`, larghezza massima oltre la quale l’etichetta viene troncata con i puntini di sospensione. L’attributo `max-width` ha la precedenza su questa variabile. La larghezza del contenitore resta il limite superiore. | `100%` |
| `--sf-button-pressed-background-color` | Riempimento del pulsante a due stati quando è attivo (`pressed`, `aria-pressed="true"`). Al passaggio del puntatore, alla pressione o nello stato disabilitato si applicano i colori dei rispettivi stati. | `var(--sf-primary-container)` |
| `--sf-button-pressed-color` | Colore dell’etichetta e dell’icona quando il pulsante a due stati è attivo. | `var(--sf-on-primary-container)` |

```css
.sf-button {
  --sf-button-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-button`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-button--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button.sf-button--default.sf-button--primary`: `var(--sf-button-background-color, var(--sf-primary))` | `background-color` |
| `--sf-button--border-bottom-left-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button.segment-middle`: `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-button--border-bottom-right-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button.segment-start`: `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-button--border-bottom-width` | `var(--sf-button-border-width, 0)` | `padding-bottom`, `border-bottom-width` |
| `--sf-button--border-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button.sf-button--outline.sf-button--primary`: `var(--sf-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-button--border-inline-end-width` | `var(--sf-button-border-width, 0)` | `padding-inline-end`, `border-inline-end-width`, `--sf-button--padding-inline-end` |
| `--sf-button--border-inline-start-width` | `var(--sf-button-border-width, 0)` | `padding-inline-start`, `border-inline-start-width`, `--sf-button--padding-inline-start` |
| `--sf-button--border-style` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button--outline`: `solid` | `border-style` |
| `--sf-button--border-top-left-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button.segment-middle`: `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-button--border-top-right-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button.segment-start`: `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-button--border-top-width` | `var(--sf-button-border-width, 0)` | `padding-top`, `border-top-width` |
| `--sf-button--border-width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button--outline`: `var(--sf-px)` | `border-width` |
| `--sf-button--focus-ink` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button.sf-button--default.sf-button--primary`: `var(--sf-on-primary)` | `--sf-button--focus-inset` |
| `--sf-button--focus-inset` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button:not(:disabled):not(.disabled).focus-visible`: `inset 0 0 0 var(--sf-focus--offset) var(--sf-button--focus-ink, transparent)` | `box-shadow` |
| `--sf-button--join-ink` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button.sf-button--default.sf-button--primary`: `var(--sf-button-color, var(--sf-on-primary))` | `border-inline-end-color` |
| `--sf-button--on-place-ink` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button.sf-button--default:is(.sf-button--on-surface, .sf-button--secondary, .sf-button--surface:where(:not(.sf-button--danger):not(.sf-button--error)))`: `color-mix(in srgb, var(--sf-on-primary), var(--sf-place--ink) 0%)` | `--sf-button-text-container--color`, `--sf-icon--color`, `--sf-button--join-ink`, `--sf-button--focus-ink` |
| `--sf-button--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button--size-1`: `var(--sf-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-bottom`, `--sf-button--padding-inline-end` |
| `--sf-button--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button--size-1`: `var(--sf-button-padding-inline, var(--sf-ui-1--space-x))` | `padding-inline-end`, `min-width`, `min-inline-size` |
| `--sf-button--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button--size-1`: `var(--sf-button-padding-inline, var(--sf-ui-1--space-x))` | `padding-inline-start`, `min-width`, `min-inline-size` |
| `--sf-button--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button--size-1`: `var(--sf-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-top`, `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end` |
| `--sf-button--radius` | `var(--sf-button-radius, var(--sf-radius--ui))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-button-spinner--size` | `var(--sf-icon-size-3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-button-text-container--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button .sf-button-text-container`: `transparent` | `background-color` |
| `--sf-button-text-container--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut, .sf-button-spinner)`: `var(--sf-button-color, var(--sf-on-primary))` | `color` |
| `--sf-button-text-container--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary .sf-button-text-container`: `var(--sf-text--family)` | `font-family` |
| `--sf-button-text-container--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut)`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-button-text-container--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary .sf-button-text-container`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-button-text-container--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut)`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-button-text-container--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button.sf-button--size-1 .sf-button-text-container`: `var(--sf-ui-1--text-space-x)` | `padding-inline-end` |
| `--sf-button-text-container--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-button.sf-button--size-1 .sf-button-text-container`: `var(--sf-ui-1--text-space-x)` | `padding-inline-start` |

## Vedi anche

- [Pulsanti con icona](/it/components/actions/icon-buttons/)
- [Gruppo di pulsanti](/it/components/actions/button-group/)
- [Pulsanti, componente smart](/it/smart/actions/buttons/)
