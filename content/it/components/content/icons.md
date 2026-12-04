---
title: "Icone"
description: "Mostra le icone Material Symbols con dimensioni, stile e colore coerenti con le scale del Framework."
profile: reference
---

# Icone

:badge[sf-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.2]{variant=outline scheme=on-surface size=1/2}

Una piccol’icona aiuta a riconoscere un’azione o una sezione, ad esempio il cestino per «Elimina» o l’ingranaggio per «Impostazioni». Posizionala accanto all’etichetta o in un pulsante con un simbolo riconoscibile. Per metterla in evidenza su uno sfondo colorato, usa l’[icona in evidenza](/it/components/content/featured-icon/).

## Esempio

:::example {id="components/icons/overview" label="Icone per azioni e oggetti"}
:::

## Markup

L’esempio mostra il markup minimo: `<i class="sf-icon" aria-hidden="true">favorite</i>` — elemento con classe `sf-icon` e nome simbolo all'interno.

- Scegli il nome nel catalogo Material Symbols e scrivilo in caratteri latini, usando `_` come separatore, ad esempio `arrow_upward` o `check_circle`.
- Senza una classe di dimensione, l'icona occupa il livello `3`; all'interno dei pulsanti, dei campi e di altri componenti, il dimensionamento è definito dal componente stesso.
- L’icona eredita il colore del testo (`currentColor`). Per cambiarlo applica un’utilità di colore all’icona o a un suo antenato.
- Il componente `sf-icon-loaded` carica il caricatore delle icone del Framework quando il font è pronto; prima dell'elaborazione l'icona non è visibile e al posto del simbolo non appare il nome. Questo componente non deve essere scritto manualmente nella struttura.

## Varianti

### Famiglia

`sf-icon--rounded`, `sf-icon--sharp` • [riferimento](#classi)

Senza classe, l'icona viene disegnata con la famiglia Outlined. `sf-icon--rounded` utilizza Rounded con angoli arrotondati, `sf-icon--sharp` con angoli acuti. Mantenete una sola famiglia nell'intero interfaccia.

:::example {id="components/icons/families" label="Famiglie di icone"}
:::

### Stile del carattere

`sf-icon--weight-thin` • [riferimento](#classi)

Lo spessore della linea è definito da `sf-icon--weight-thin`, `-extra-light`, `-light`, `-regular` (predefinito), `-medium`, `-semi-bold` e `-bold`. Utilizza un tratto simile a quello del testo adiacente.

:::example {id="components/icons/weights" label="Spessore del tratto"}
:::

### Riempimento

`sf-icon--filled` • [riferimento](#classi)

`sf-icon--filled` riempie il simbolo. Attraverso il riempimento viene visualizzato lo stato selezionato accanto al contorno non selezionato, ad esempio il valore marcato come selezionato.

:::example {id="components/icons/fill" label="Icona a contorno e icona riempita"}
:::

### Dimensione

Senza dimensione, l'icona è come quella di un pulsante, con dimensione 1: 24 px, sul telefono 20. Le classi `sf-icon--size-1/4` … `sf-icon--size-7` — scala precedente delle icone: `1`–`4` — icone dei pulsanti con dimensioni 1/3, 1/2, 1 e 2 (16, 20, 24, 28 px sul computer), gli altri gradini sul telefono sono più piccoli di un passo. Questi numeri funzionano per impostazione predefinita fino al 01/01/2027.

:::example {id="components/icons/sizes" label="Dimensioni dell'icona secondo la scala precedente"}
:::

Nuovi valori — livelli della scala dei componenti. Sono definiti dall'attributo `data-sf-icon-scale="ladder"` sull'area o su `<html>`: `sf-icon--size-1/3`, `1/2`, `1`, `2` e `3` corrispondono a 16, 20, 24, 28 e 36 px, mentre su telefono e in area compatta ogni livello è ridotto di una unità (12, 16, 20, 24, 28), senza due livelli dello stesso valore. Il valore ottico del simbolo segue il valore.

:::example {id="components/icons/ladder" label="Livelli della scala delle dimensioni"}
:::

In una riga di testo, l’icona si allinea al centro senza modificarne l’altezza. Se affianca una riga di testo, lascia 12 px (`gap-1/2`), oppure 8 px su telefono e in modalità compatta. All’interno di una frase lo spazio tra l’icona e la parola è di 4 px.

### Colore

L'icona viene personalizzata con strumenti di colore: `color-on-surface` — principale, `color-on-surface-variant` — secondario, `color-primary` — accento, `color-success`, `color-warning` e `color-error` — stati.

:::example {id="components/icons/color" label="Colori dell'icona"}
:::

### Rotazione

`sf-icon--rotate-315` • [riferimento](#classi)

`sf-icon--rotate-45` … `sf-icon--rotate-315` ruotano il simbolo di 45° intorno al centro: una freccia rappresenta qualsiasi direzione.

:::example {id="components/icons/rotation" label="Rotazioni dell'icona"}
:::

## Accessibilità

- Nascondi l'icona accanto al testo: `aria-hidden="true"`.
- Icona significativa senza etichetta riceve `role="img"` e breve `aria-label`; l'icona all'interno del pulsante rimane nascosta, mentre il nome viene assegnato al pulsante.
- Lo stato non lo si deve trasmettere solamente attraverso il colore dell'icona: serve un testo accanto o un nome accessibile.
- Nelle pagine da destra a sinistra il Framework specchia automaticamente le icone direzionali, come frecce, indicatori, «Invia» e «Annulla». Imposta `data-mirror="off"`, `"on"` o `"auto"` sull’icona per modificare questo comportamento.
- Nel tema scuro i segni vengono disegnati leggermente più sottili (asse GRAD −25) affinché le linee chiare su fondo scuro non sembrino più spesse.

## JavaScript

Il loader individua le icone nella pagina e richiede al servizio un font contenente soltanto i simboli necessari. Ogni richiesta include tutti i simboli rilevati fino a quel momento. Un’icona che arriva più tardi, ad esempio con un nodo dell’albero o una voce di menu dal server, richiede quindi un secondo caricamento. Per includerla nella prima richiesta, dichiarala in anticipo:

```html
<script>
  window.SF_BOOT_CONFIG = {
    icons: {preload: ['article', 'library_books', {icon: 'star', filled: true}]},
  };
</script>
```

Ogni voce può essere il nome di un’icona o un oggetto `{icon, weight, filled, grade, opticalSize, type}`. Un componente che individua le icone durante l’esecuzione passa queste voci a `SF.Loader.preloadIcons([...])`.

Durante il caricamento il loader imposta `data-sf-icons="subset-pending"` sull’elemento radice della pagina e nasconde temporaneamente le icone. Questo attributo e la classe `sf-icon-loaded` indicano lo stato del loader, che li gestisce automaticamente.

### Senza il servizio di icone

I servizi di icone accelerano solo il caricamento, non sono obbligatori. Quattro impostazioni li sostituiscono; il Loader li legge al lancio, quindi devono essere impostati prima di `core.js`:

```html
<script>
  window.sfPath = '/fw/';
  window.SF_BOOT_CONFIG = {icons: {enabled: false}};
</script>
```

- `icons.enabled = false` disabilita i sottoinsiemi, le richieste al servizio e l’attesa `subset-pending`. Il foglio di stile usa il font Material Symbols completo distribuito con il pacchetto (`<sfPath>/component/icons/fonts/`). La pagina può così funzionare offline. Il font completo pesa circa 409 KB. L’icona riceve `sf-icon-loaded` e appare al caricamento del font, evitando che si intraveda il testo delle legature (`error`, `upload_file`). La stessa gestione si applica alle icone aggiunte in seguito e a `<sf-icon>`.
- `icons.subsetHost = 'https://icons.example.com'` — lo stesso meccanismo contro il proprio servizio dei sottoinsiemi.
- `icons.fallbackFonts = {outlined, rounded, sharp}` (o `icons.fallbackFontUrl` per un solo font) — da dove ottenere i font completi se non sono presenti in `<sfPath>/component/icons/fonts/`.
- `icons.staticSubset = {icons: [...], weights, fill, grade, optical_size, type}` — elenco delle icone, noto alla composizione: una richiesta eseguita esclusivamente per queste icone al posto della ricerca sulla pagina. La richiesta va comunque al servizio, quindi è un'ottimizzazione, non un funzionamento offline.

La distribuzione contiene i font indicati dai percorsi locali: `component/icons/fonts/MaterialSymbols-Outlined.woff2` e due file OTF per i stilizzazioni `rounded` e `sharp`.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-icon` |
| Parti | `sf-icon-bold`, `sf-icon-extra-light`, `sf-icon-filled`, `sf-icon-light`, `sf-icon-loaded`, `sf-icon-medium`, `sf-icon-regular`, `sf-icon-rounded`, `sf-icon-semi-bold`, `sf-icon-shape`, `sf-icon-solid`, `sf-icon-thin` |
| Modificatori | `sf-icon--filled`, `sf-icon--rotate-135`, `sf-icon--rotate-180`, `sf-icon--rotate-225`, `sf-icon--rotate-270`, `sf-icon--rotate-315`, `sf-icon--rotate-90`, `sf-icon--rounded`, `sf-icon--sharp`, `sf-icon--weight-bold`, `sf-icon--weight-extra-light`, `sf-icon--weight-light`, `sf-icon--weight-medium`, `sf-icon--weight-regular`, `sf-icon--weight-semi-bold`, `sf-icon--weight-thin` |
| Dimensioni | `sf-icon--size-1`, `sf-icon--size-1/2`, `sf-icon--size-1/3`, `sf-icon--size-1/4`, `sf-icon--size-2`, `sf-icon--size-3`, `sf-icon--size-4`, `sf-icon--size-5`, `sf-icon--size-6`, `sf-icon--size-7` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-icon`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-icon-color` | Colore del simbolo lì dove il componente circostante non lo specifica (tasto, campo e menu specificano il colore dei propri simboli); altrimenti `currentColor`. | `currentColor` |
| `--sf-icon-glyph-size` | Dimensione del carattere, larghezza e altezza del simbolo insieme. | `var(--sf-icon-size-3)`; dipende da dimensione |
| `--sf-icon-weight` | Intensità del font (wght), da 100 a 700. | `var(--sf-weight--regular)`; dipende da weight |
| `--sf-icon-fill` | Asse riempimento carattere (FILL): 0 — contorno, 1 — riempimento. | `0`; dipende da filled |
| `--sf-icon-line-height` | Blocco carattere a testo. | `1` |

```css
.sf-icon {
  --sf-icon-color: currentColor;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-icon`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-icon--fill` | `0` | `font-variation-settings` |
| `--sf-icon--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `:root[data-sf-icons=subset-pending] .sf-icon`: `"Material Symbols Outlined Subset"` | `font-family` |
| `--sf-icon--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon--size-1/4`: `var(--sf-icon-size-1/4)` | `font-size`, `width`, `inline-size` |
| `--sf-icon--grade` | nessun valore di base; viene impostata dai modificatori, ad esempio `.theme-dark`: `-25` | `font-variation-settings` |
| `--sf-icon--height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon--size-1/4`: `var(--sf-icon-size-1/4)` | `height`, `vertical-align` |
| `--sf-icon--ladder-1` | nessun valore di base; viene impostata dai modificatori, ad esempio `[data-sf-icon-scale=ladder]`: `var(--sf-c0)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--ladder-2` | nessun valore di base; viene impostata dai modificatori, ad esempio `[data-sf-icon-scale=ladder]`: `var(--sf-c2)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--ladder-3` | nessun valore di base; viene impostata dai modificatori, ad esempio `[data-sf-icon-scale=ladder]`: `var(--sf-c4)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--line-height` | `1` | `line-height` |
| `--sf-icon--optical-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon--size-1/4`: `20` | `font-variation-settings` |
| `--sf-icon--text-middle` | nessun valore di base; viene impostata dai modificatori, ad esempio `:where(:has(> .sf-icon))`: `var(--sf-text--middle)` | `vertical-align` |
| `--sf-icon--weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon--weight-thin`: `var(--sf-weight--thin)` | `font-weight` |
| `--sf-icon--width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon--size-1/4`: `var(--sf-icon-size-1/4)` | `width` |

## Vedi anche

- [Icona caratteristica ](/it/components/content/featured-icon/) 
- [Pulsanti con icona](/it/components/actions/icon-buttons/)
- [componente smart Icons](/it/smart/content/icons/) 
