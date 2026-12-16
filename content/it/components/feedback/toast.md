---
title: "Notifiche temporanee"
description: "Mostra brevemente il risultato di un’azione sopra l’interfaccia, senza interrompere il lavoro."
profile: reference
---

# Notifiche temporanee

:badge[sf-toast]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

La notifica temporanea comunica brevemente l’esito di un’azione sopra l’interfaccia, senza interrompere il lavoro. Per un messaggio persistente nel flusso della pagina usa un [avviso](/it/components/feedback/alerts/). Per una conferma che richiede una scelta usa una [finestra modale](/it/components/overlays-media/modal/).

## Esempio

:::example {id="components/toast/basic" label="Messaggio di successo"}
:::

## Markup

Nell’esempio il blocco `sf-toast` contiene l’icona `sf-icon` e `sf-toast-container`. Al suo interno `sf-toast-wrap` racchiude `sf-toast-text` e `sf-toast-supporting-text`. Le azioni vanno in `sf-toast-bottom` dopo `sf-toast-wrap`. Il pulsante di chiusura è l’ultimo figlio del blocco.

- Applica una sola classe di stato al blocco `sf-toast`.
- `sf-toast-text` è il titolo e `sf-toast-supporting-text` la descrizione. Solo il titolo è obbligatorio.
- L’icona è facoltativa, decorativa e assume il colore dello stato.
- Per l’azione usa un pulsante grigio tonale `sf-button--tonal sf-button--on-surface` di dimensione `1` e altezza ridotta `sf-button--height-low` dentro `sf-toast-bottom`. Una sola azione si affianca al testo se il messaggio supera 24rem di larghezza. Con meno spazio o con due azioni, i pulsanti passano sotto il testo. `sf-toast--actions-under` li mantiene sotto a qualsiasi larghezza.
- Il pulsante di chiusura usa `sf-icon-button--close` di dimensione `1`, altezza ridotta `sf-icon-button--height-low` e croce `sf-close--size-1`, come nella versione generata dallo script.
- Il componente gestisce un solo messaggio. Il contenitore dell’applicazione ne determina la posizione sullo schermo, l’ordine e il numero massimo visibile.

## Varianti

### Stato

`sf-toast--neutral`, `sf-toast--info`, `sf-toast--success` • [riferimento](#classi)

Lo stato determina i colori di sfondo, bordo, testo e icona. `sf-toast--neutral`, `sf-toast--info`, `sf-toast--success`, `sf-toast--warning` e `sf-toast--error` sono gli stati comuni del Framework. Scegli quello corrispondente al significato del messaggio.

:::example {id="components/toast/overview" label="Stati del messaggio"}
:::

### Durata della notifica

Senza `data-duration` il messaggio rimane visibile fino alla chiusura. `data-duration` imposta il tempo in millisecondi prima della chiusura automatica. Il timer si ferma mentre il puntatore o il focus si trovano nel messaggio. Avvisi ed errori richiedono sempre una chiusura esplicita, anche con `data-duration`. Lascia visibili anche i messaggi con un’azione, per dare tempo di leggerli e agire.

:::example {id="components/toast/lifetime" label="Durata della notifica"}
:::

## Accessibilità

- Per un messaggio inserito dinamicamente usa `role="status"` per un esito normale e `role="alert"` per un errore urgente. Un messaggio già presente al caricamento iniziale non richiede un ruolo live.
- Scrivi il significato nel testo. Colore e icona forniscono un ulteriore indizio visivo.
- Al tasto di chiusura serve un nome accessibile: `aria-label="Chiudi il messaggio"`.
- Evita di affidare a un messaggio temporaneo un passaggio obbligatorio o informazioni necessarie per proseguire.
- Se alla chiusura il focus è nel messaggio, spostalo al successivo elemento pertinente. Il componente rimuove il blocco che contiene il focus.

## JavaScript

Lo script individua i blocchi `.sf-toast` sia al caricamento della pagina sia nel markup aggiunto successivamente e gestisce i clic al loro interno.

| Attributo del pulsante | Cosa staora |
| :--- | :--- |
| `data-action="valore"` | Il blocco emette `sf-toast-action` e il messaggio rimane visibile. |
| `data-close` | Il blocco emette `sf-toast-close` e viene rimosso. |

Entrambi gli eventi si propagano agli antenati. `sf-toast-action` include in `detail` i campi `action` (valore dell’attributo), `toast` e `trigger`. `sf-toast-close` include `toast` e `trigger`. Alla chiusura automatica `trigger` vale `null`. Un pulsante disabilitato (`disabled` o `aria-disabled="true"`) non genera eventi. Durante la rimozione il blocco riceve `closing` e scompare gradualmente. Con la riduzione del movimento attiva viene rimosso subito. L’applicazione implementa l’azione scelta.

:::example {id="components/toast/actions" label="Messaggio con azione «Annulla»"}
:::

Funzionalità `SF.Toast`:

| Funzione | Effetto |
| :--- | :--- |
| `SF.Toast.show(target, options)` | Crea il messaggio, lo aggiunge in fondo a `target` (elemento o selettore) e restituisce il blocco. |
| `SF.Toast.create(options)` | Crea il messaggio e restituisce il blocco senza inserirlo nella pagina. |
| `SF.Toast.dismiss(toast)` | Chiude il messaggio come il pulsante `data-close`. |

```js
SF.Toast.show('#toasts', {
  status: 'success',
  title: 'Il collegamento è stato copiato',
  duration: 5000,
  role: 'status',
  closeLabel: 'Chiudi il messaggio',
});
```

I parametri sono `status`, `icon` (nome dell’icona), `title`, `supportingText`, `actionText` e `action` (pulsante di azione e relativo valore), `actions` (fino a due pulsanti, elenco di `{text, action}`), `link` (una singola azione di navigazione `{text, href, target}`, visualizzata come pulsante-collegamento e incompatibile con `actions`), `actionsLayout` (`auto` o `under`), `closable` (predefinito `true`), `closeLabel`, `duration` (ignorato per avvisi ed errori) e `role` (`status` o `alert`). `status` accetta gli stati `neutral`, `info`, `success`, `warning` e `error`. Un valore sconosciuto genera un messaggio neutro. Il componente registra anche la classe `Toast` con gli stessi parametri. `SF.Loader.ready('Toast', callback)` la passa dopo l’evento `sf-loader-init`.

### Notifiche della pagina

Per visualizzare un messaggio temporaneo usa `SF.notify`. La pagina ha un’unica area notifiche, che riceve i messaggi di tutti i componenti.

### Esempio di avvisi della pagina

:::example {id="components/toast/notify" label="Notifiche di successo e di errore della pagina"}
:::

### Impostazioni della notifica

```js
const handle = SF.notify({
  status: 'success',         // neutral, info, success, warning, error
  title: 'Aggiornamento completato',
  text: 'I mezzi arriveranno entro un minuto.',
  action: {label: 'Apri', onSelect: (record) => {}}, // oppure actions: fino a due di questo tipo
  duration: 5000,            // 0 — fino al chiusura; senza parametro — 5 il sistema; warning e error — sempre fino al chiusura
  source: 'billing',         // Chi ha inviato il messaggio
  key: 'topup:42',           // I messaggi con una chiave vengono considerati uno
});
handle.close();
```

- L’area si trova sul bordo della finestra nello strato superiore della pagina. Per impostazione predefinita si apre in basso, alla fine logica della riga. Rimane sopra una finestra modale aperta, quindi può mostrare un errore senza chiudere la finestra. `SF.notifications.configure({placement: 'top-end', max: 4})` permette di scegliere un altro angolo (`top-start`, `top-end`, `bottom-start`, `bottom-end`) e il numero di messaggi visibili contemporaneamente.
- I messaggi formano una pila. Quello nuovo è davanti e i due precedenti sporgono dietro, ciascuno leggermente più stretto. Con il puntatore, il focus o un tocco, la pila si apre in un elenco e i timer si fermano. Esc chiude il messaggio con focus e sposta il focus sul successivo. Usa `SF.notifications.configure({layout: 'list'})` per un elenco sempre aperto. Sono presenti al massimo quattro messaggi contemporaneamente, gli altri restano in attesa. Un nuovo messaggio con la stessa chiave, o con gli stessi stato, titolo e testo, incrementa il contatore `×2` del messaggio esistente.
- Senza `duration` il messaggio rimane visibile per cinque secondi. Avvisi ed errori non si chiudono automaticamente, anche con `duration`. Il timer si ferma mentre il puntatore o il focus sono nel messaggio.
- `action` o `actions` definiscono fino a due pulsanti `{label, onSelect}`. Una sola azione con `href` (`{label: 'Apri ordine', href: '/orders/42'}`) viene mostrata come pulsante-collegamento per la navigazione.
- Gli errori vengono annunciati immediatamente (`role="alert"`). Gli altri stati attendono una pausa negli annunci del lettore di schermo (`role="status"`).
- Prima di visualizzare un messaggio, il documento emette `sf-notification` con `detail`, che contiene `id`, `status`, `title`, `text`, `source` e `time`. Il centro notifiche registra il messaggio a questo punto. Annullare l’evento (`preventDefault()`) mantiene la registrazione ma impedisce la visualizzazione. `SF.notifications.history()` restituisce gli ultimi cinquanta messaggi registrati nella pagina.

Il componente viene caricato alla prima chiamata a `SF.notify`.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-toast` |
| Parti | `sf-toast-bottom`, `sf-toast-container`, `sf-toast-supporting-text`, `sf-toast-text`, `sf-toast-wrap` |
| Modificatori | `sf-toast--actions-under`, `sf-toast--error`, `sf-toast--info`, `sf-toast--neutral`, `sf-toast--success`, `sf-toast--warning` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-toast`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-toast-background-color` | Sfondo sopra la superficie in rilievo della notifica. Lo imposta la classe di stato (`sf-toast--neutral`, `sf-toast--info` e altre). Senza stato questo livello è assente e la variabile non ha effetto. | `var(--sf-surface-container)`; dipende dallo stato |
| `--sf-toast-color` | Colore del titolo e del testo esplicativo. | `var(--sf-on-surface)`; dipende dallo stato |
| `--sf-toast-border-color` | Colore del bordo. | `var(--sf-outline-variant)` |
| `--sf-toast-border-width` | Spessore dei quattro lati del bordo. | `var(--sf-px)` |
| `--sf-toast-radius` | Raggio degli angoli. | `var(--sf-radius--surface)` |
| `--sf-toast-padding-inline` | Spazio prima e dopo il contenuto lungo l’asse in linea. | `calc(var(--sf-space-1) - var(--sf-toast-border-width, var(--sf-px)))` |
| `--sf-toast-padding-block` | Spazio sopra e sotto il contenuto. La prima riga è allineata al riquadro di un controllo ad altezza ridotta. | `var(--sf-space-1/2)` |
| `--sf-toast-gap` | Distanza tra icona, testo e pulsante di chiusura. | `var(--sf-space-1/2)` |

```css
.sf-toast {
  --sf-toast-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-toast`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-toast--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `:is(.sf-toast--neutral, .sf-toast--default)`: `var(--sf-toast-background-color, var(--sf-surface-container))` | `background-image` |
| `--sf-toast--content-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `:is(.sf-toast--neutral, .sf-toast--default)`: `var(--sf-toast-color, var(--sf-on-surface))` | `--sf-close-icon--background-color`, `color`, `--sf-button-close--ink` |
| `--sf-toast--lead` | `var(--sf-ui-1--space-y-tightness-low)` | `margin-top`, `margin-block-start`, `margin-inline-end`, `padding-top`, `padding-bottom`, `padding-block`, `padding-block-end` |
| `--sf-toast-bottom--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-toast .sf-toast-bottom`: `transparent` | `background-color` |
| `--sf-toast-container--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-toast .sf-toast-container`: `transparent` | `background-color` |
| `--sf-toast-container--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-toast .sf-toast-container`: `var(--sf-space-1/2)` | `gap` |
| `--sf-toast-supporting-text--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-supporting-text`: `var(--sf-toast-color, var(--sf-on-surface))` | `color` |
| `--sf-toast-supporting-text--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-toast .sf-toast-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-toast-supporting-text--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-toast .sf-toast-supporting-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-toast-supporting-text--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-toast .sf-toast-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-toast-supporting-text--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-toast .sf-toast-supporting-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-toast-text--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-text`: `var(--sf-toast-color, var(--sf-on-surface))` | `color` |
| `--sf-toast-text--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-toast .sf-toast-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-toast-text--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-toast .sf-toast-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-toast-text--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-toast .sf-toast-text`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-toast-text--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-toast .sf-toast-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-toast-wrap--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-toast .sf-toast-wrap`: `transparent` | `background-color` |
| `--sf-toast-wrap--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-toast .sf-toast-wrap`: `var(--sf-0)` | `gap` |

## Vedi anche

- [Avvisi](/it/components/feedback/alerts/) 
- [Componente intelligente toast](/it/smart/feedback/toast/) 
