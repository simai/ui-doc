---
title: "Avvisi"
description: "Evidenzia nella pagina un suggerimento, un avviso, un errore o la conferma di un risultato."
profile: reference
---

# Avvisi

:badge[sf-alert]{variant=outline scheme=on-surface size=1/2} :badge[1.3.5]{variant=outline scheme=on-surface size=1/2}

Il messaggio informa sull' stato di questa pagina o del suo modulo: suggerimento, avvertenza, errore o conferma del risultato. Viene inserito nel flusso della pagina. Lo stato dell'intero prodotto viene visualizzato tramite [barra di notifica](/it/smart/feedback/alert-bar/), risposta breve ad un'azione — [messaggio popup](/it/components/feedback/toast/), mentre una domanda con scelta — [finestra di conferma](/it/smart/actions/confirm/).

## Esempio

:::example {id="components/alerts/basic" label="Notifica informativa"}
:::

## Markup

Nell’esempio `sf-alert` contiene l’icona `sf-icon` e `sf-alert-wrap`. Al suo interno si trova `sf-alert-content` con `sf-alert-text` e `sf-alert-supporting-text`.

- Sul blocco `sf-alert` imposta una classe di stato e una classe di variante.
- `sf-alert-text` è il titolo e `sf-alert-supporting-text` la descrizione. Hanno la stessa dimensione del testo. Il titolo usa un peso medio.
- L’icona è facoltativa e decorativa. Nascondila alle tecnologie assistive con `aria-hidden="true"`.
- Colloca i pulsanti di azione in `sf-alert-buttons` dentro `sf-alert-wrap`. Il pulsante di chiusura è l’ultimo figlio del blocco.

## Varianti

### Stato

`sf-alert--neutral`, `sf-alert--info`, `sf-alert--success` • [riferimento](#classi)

Lo stato determina i colori di sfondo, bordo, testo e icona. `sf-alert--neutral`, `sf-alert--info`, `sf-alert--success`, `sf-alert--warning` e `sf-alert--error` appartengono agli stati comuni del Framework. Per un normale suggerimento usa `neutral`. Per gli altri casi scegli lo stato in base al significato del messaggio.

:::example {id="components/alerts/overview" label="Stati dei messaggi di avviso"}
:::

### Aspetto

`sf-alert--default`, `sf-alert--outlined`, `sf-alert--flat` • [riferimento](#classi)

`sf-alert--default` usa sfondo e bordo per un messaggio autonomo e ben visibile. `sf-alert--outlined` mostra solo il bordo per una presenza più discreta sullo sfondo della pagina. `sf-alert--flat` usa solo lo sfondo quando il contenitore circostante delimita già la superficie. Mantieni una variante coerente per lo stesso scenario.

:::example {id="components/alerts/appearance" label="Tipi di notifica"}
:::

### Azioni

Per l’azione principale usa un pulsante grigio tonale `sf-button--tonal sf-button--on-surface` di dimensione `1` e altezza ridotta `sf-button--height-low`. Per l’azione secondaria usa `sf-button--ghost sf-button--on-surface` con la stessa altezza. Lo sfondo dei pulsanti è uguale per tutti gli stati. Per chiudere usa `sf-icon-button--close` con la stessa altezza e `sf-close--size-1`. La croce misura 16 px (14 su telefono) e usa il colore del testo del tema al 64%, nero nel tema chiaro e bianco in quello scuro. Al passaggio del puntatore assume il colore del testo del messaggio.

Un’azione si dispone accanto al testo quando il messaggio è largo almeno 36rem (576 px). Per due azioni occorrono 48rem (768 px). A larghezze inferiori i pulsanti passano sotto il testo. `sf-alert--actions-under` li mantiene sotto a qualsiasi larghezza, utile per spiegazioni lunghe. Lo spazio sotto l’ultimo pulsante è pari allo spazio sopra l’icona di stato.

:::example {id="components/alerts/actions-layout" label="Dove si trovano i pulsanti"}
:::

### Spiegazione prima dell'azione

Per una spiegazione prima di un’azione usa `sf-alert--info sf-alert--outlined` con il solo bordo, senza chiusura o pulsanti. Un collegamento nel testo può portare alla guida («Scopri di più») e usa il colore del testo del messaggio. Per le altre azioni usa pulsanti in `sf-alert-buttons`.

:::example {id="components/alerts/callout" label="Spiegazione prima dell'azione"}
:::

### Elementi del messaggio

Solo il titolo è obbligatorio. Aggiungi descrizione, icona, azioni o chiusura secondo necessità. L’icona eredita il colore dello stato e, con `neutral`, quello del testo secondario. Il componente usa la dimensione base del testo e non prevede varianti di dimensione.

:::example {id="components/alerts/composition" label="Parti della notifica"}
:::

## Accessibilità

- Per un messaggio inserito dinamicamente usa `role="status"` per un aggiornamento normale e `role="alert"` per un errore urgente. Un messaggio già presente al caricamento iniziale non richiede un ruolo live.
- Scrivi il significato nel testo. Colore e icona forniscono un ulteriore indizio visivo.
- Al tasto di chiusura serve un nome accessibile: `aria-label="Chiudi la notifica"`.
- Se alla chiusura il focus è nel messaggio, spostalo al successivo elemento pertinente. Il componente rimuove il blocco che contiene il focus.

## JavaScript

Lo script del componente gestisce i clic all'interno di `.sf-alert`:

| Attributo del pulsante | Cosa staora |
| :--- | :--- |
| `data-action="valore"` | Il blocco emette `sf-alert-action` e il messaggio rimane visibile. |
| `data-close` | Il blocco emette `sf-alert-close` e viene rimosso. |

Nell’esempio «Scarica» segnala la scelta lasciando visibile il messaggio. La croce lo rimuove. È possibile ripristinarlo dopo la chiusura.

Entrambi gli eventi si propagano agli antenati. `sf-alert-action` include in `detail` i campi `action` (valore dell’attributo), `alert` e `trigger`. `sf-alert-close` include `alert` e `trigger`. Un pulsante disabilitato (`disabled` o `aria-disabled="true"`) non genera eventi. Durante la rimozione il blocco riceve `closing` e scompare gradualmente secondo i token di movimento. Con la riduzione del movimento attiva viene rimosso subito.

:::example {id="components/alerts/actions" label="Notifica con il pulsante «Scarica»" preview=sandbox log="sf-alert-action sf-alert-close" log_console=true log_open=false}
:::

Abbonamento all'azione:

```js
document.addEventListener('sf-alert-action', (event) => {
  if (event.detail.action === 'download') startDownload();
});
```

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-alert` |
| Parti | `sf-alert-buttons`, `sf-alert-content`, `sf-alert-supporting-text`, `sf-alert-text`, `sf-alert-wrap` |
| Modificatori | `sf-alert--actions-under`, `sf-alert--default`, `sf-alert--error`, `sf-alert--flat`, `sf-alert--info`, `sf-alert--neutral`, `sf-alert--outlined`, `sf-alert--success`, `sf-alert--warning` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-alert`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-alert-background-color` | Colore di sfondo dell’avviso. | `var(--sf-surface-container)`; dipende dal tipo, dallo stato |
| `--sf-alert-border-color` | Colore del bordo. | `var(--sf-outline)`; dipende dal tipo, dallo stato |
| `--sf-alert-color` | Colore del testo. | `var(--sf-on-surface)`; dipende dal tipo, dallo stato |
| `--sf-alert-border-width` | Spessore dei quattro lati del bordo. | `var(--sf-px)` |
| `--sf-alert-radius` | Raggio degli angoli. | `var(--sf-radius--surface)` |
| `--sf-alert-padding-inline` | Spazio prima e dopo il contenuto lungo l’asse in linea. | `calc(var(--sf-space-1) - var(--sf-alert-border-width, var(--sf-px)))` |
| `--sf-alert-padding-block` | Spazio sopra e sotto il contenuto. La prima riga è allineata al riquadro di un controllo ad altezza ridotta. | `var(--sf-space-1/2)` |
| `--sf-alert-gap` | Spazio tra l'icona, il testo e i pulsanti. | `var(--sf-space-1/2)` |

```css
.sf-alert {
  --sf-alert-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-alert`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-alert--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-alert:is(.sf-alert--neutral, .sf-alert--clear).sf-alert--default`: `var(--sf-alert-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-alert--border-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-alert:is(.sf-alert--neutral, .sf-alert--clear).sf-alert--default`: `var(--sf-alert-border-color, var(--sf-outline))` | `border-color` |
| `--sf-alert--color` | `var(--sf-alert-color, var(--sf-on-surface))` | `color`, `--sf-alert-supporting-text--color`, `--sf-alert-text--color`, `--sf-close-icon--background-color` |
| `--sf-alert--lead` | `var(--sf-ui-1--space-y-tightness-low)` | `padding-top`, `padding-bottom`, `padding-block`, `padding-block-end`, `margin-top`, `margin-block-start`, `margin-inline-end` |
| `--sf-alert--opacity` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-alert.closing`: `0` | `opacity` |
| `--sf-alert-buttons--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-alert .sf-alert-buttons`: `transparent` | `background-color` |
| `--sf-alert-buttons--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-alert .sf-alert-buttons`: `var(--sf-gap--actions)` | `gap` |
| `--sf-alert-content--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-alert .sf-alert-content`: `transparent` | `background-color` |
| `--sf-alert-content--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-alert .sf-alert-content`: `var(--sf-0)` | `gap` |
| `--sf-alert-supporting-text--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-alert .sf-alert-supporting-text`: `var(--sf-alert--color)` | `color` |
| `--sf-alert-supporting-text--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-alert .sf-alert-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-alert-supporting-text--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-alert .sf-alert-supporting-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-alert-supporting-text--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-alert .sf-alert-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-alert-supporting-text--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-alert .sf-alert-supporting-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-alert-text--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-alert .sf-alert-text`: `var(--sf-alert--color)` | `color` |
| `--sf-alert-text--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-alert .sf-alert-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-alert-text--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-alert .sf-alert-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-alert-text--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-alert .sf-alert-text`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-alert-text--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-alert .sf-alert-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-alert-wrap--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-alert .sf-alert-wrap`: `transparent` | `background-color` |
| `--sf-alert-wrap--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-alert .sf-alert-wrap`: `var(--sf-space-1/2)` | `gap` |

## Vedi anche

- [Notifiche a comparsa](/it/components/feedback/toast/)
- [Avviso componente smart](/it/smart/feedback/alert/) 
