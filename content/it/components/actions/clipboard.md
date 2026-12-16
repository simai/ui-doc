---
title: "Copia negli appunti"
description: "Copia negli appunti un valore o il testo di un elemento e comunica l’esito."
profile: reference
---

# Copia negli appunti

:badge[sf-clipboard]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

Un pulsante può copiare negli appunti un valore già definito o il testo di un altro elemento, ad esempio un comando, una chiave o il codice di un ordine. Posizionalo accanto al testo da copiare e lascia il testo visibile e selezionabile anche a mano. Per un controllo completo di etichetta e suggerimento usa il [pulsante di copia](/it/smart/actions/copy-button/). Qui trovi gli attributi da applicare al tuo pulsante.

## Esempio

:::example {id="components/clipboard/overview" label="Copia comando"}
:::

## Markup

L’esempio usa un `<button type="button">` nativo con l’icona `sf-icon` e un attributo che indica cosa copiare. L’attributo abilita la copia su qualsiasi pulsante. Le classi dei pulsanti ne determinano l’aspetto: senza di esse appare il pulsante predefinito del browser. Accanto al testo usa il pulsante con icona senza sfondo `sf-icon-button sf-icon-button--icon sf-icon-button--plain`.

- `data-sf-copy` — valore autonomo: `data-sf-copy="ORD-2048"`.
- `data-sf-copy-target` indica l’`#id` dell’elemento da copiare per intero. Per `<input>` e `<textarea>` viene copiato `value`; per i blocchi di codice si copia il testo senza i numeri di riga. Se specifichi entrambe le origini, la copia restituisce un errore.
- Gli stessi attributi funzionano su `sf-button` e `sf-button-icon`.
- Se il pulsante non ha testo visibile, assegna `aria-label` e specifica cosa viene copiato, ad esempio «Copia il codice dell’ordine».
- Configura i messaggi con `data-success` e `data-error`. Il messaggio predefinito di conferma è «Copiato». Per i lettori di schermo il messaggio viene inserito nell’elemento indicato da `data-status="#id"`. Se manca, lo script crea una regione di stato nascosta subito dopo il pulsante.
- `data-duration` stabilisce dopo quanti millisecondi viene ripristinata l’icona iniziale. I valori ammessi vanno da 1000 a 10000, con 2000 come valore predefinito.

## Varianti

### Aspetto

Il comando di copia può avere l’aspetto di qualsiasi pulsante. Accanto al testo, in un blocco di codice o in un campo usa il [pulsante con icona senza sfondo](/it/components/actions/icon-buttons/#senza-sfondo) `sf-icon-button--plain`: l’icona è attenuata a riposo, passa al colore normale al passaggio del puntatore e al colore primario alla pressione. In una barra di azioni puoi darle uno sfondo o usare un [pulsante con etichetta](/it/components/actions/buttons/). Il comportamento di copia rimane lo stesso.

:::example {id="components/clipboard/appearance" label="Aspetto"}
:::

### Dimensione

La dimensione segue le classi del tipo di pulsante scelto. Per il pulsante con icona usa `sf-icon-button--size-1/3`, `--size-1/2`, `--size-1`, `--size-2` o `--size-3`, secondo la scala delle altezze. In una riga di testo di dimensione `1/2` usa un pulsante di dimensione `1/2`.

:::example {id="components/clipboard/sizes" label="Dimensioni del pulsante di copia"}
:::

### Posizione

`sf-clipboard--overlay` • [riferimento](#classi)

`sf-clipboard--overlay` posiziona il pulsante nell’angolo superiore finale di un blocco di testo su più righe. Il blocco deve avere `position: relative` (utilità `relative`). Per una sola riga, come un comando, un codice o un link, lascia il pulsante nel flusso dopo il testo: assegna `flex items-cross-center gap-1/2` alla riga e inserisci il pulsante per ultimo.

:::example {id="components/clipboard/position" label="Pulsante sopra al blocco e nella riga"}
:::

## Stati

### Copia

Durante la scrittura negli appunti lo script applica `aria-disabled="true"` al pulsante per ignorare altre pressioni. Al termine rimuove l’attributo.

In attesa del risultato l’icona è attenuata, il puntatore rimane quello normale e il pulsante non reagisce al passaggio del puntatore o alla pressione. Il focus rimane sul pulsante.

:::example {id="components/clipboard/state-pending" label="Copia"}
:::

### Risultato

Dopo una copia riuscita l’icona diventa `check` per due secondi e il lettore di schermo annuncia il testo di `data-success` («Copiato» per impostazione predefinita) senza interrompere la lettura. In caso di errore l’icona diventa `error` e sopra il pulsante appare il testo di `data-error`. Se il browser blocca la scrittura negli appunti, lo script seleziona l’origine e suggerisce «Testo selezionato: premi Ctrl+C» (⌘C sul Mac). Gli elementi vicini restano fermi. Prova entrambi i pulsanti: il secondo non ha un’origine e mostra l’errore.

:::example {id="components/clipboard/state-result" label="Copia riuscita e copia fallita"}
:::

## Accessibilità

- Usa un `<button>` nativo, raggiungibile con Tab e attivabile con Invio o Spazio.
- Il nome accessibile identifica cosa viene copiato, ad esempio «Copia il comando».
- La regione di stato riceve `role="status"`, `aria-live="polite"` e `aria-atomic="true"`, così il lettore di schermo annuncia l’esito.
- Il suggerimento del Framework mostra il nome del pulsante senza etichetta al focus o al passaggio del puntatore. Puoi omettere `title`.
- Il testo copiato rimane visibile e evidenziato sulla pagina.
- In modalità di alta contraste, l'icona e il cerchio di focus assumono i colori del sistema.
- Sopra un blocco il pulsante sta nell’angolo alla fine della riga. La posizione si inverte nelle scritture da destra a sinistra.

## JavaScript

Lo script inizializza al caricamento i pulsanti con `data-sf-copy` e `data-sf-copy-target`, e gestisce anche quelli aggiunti in seguito. L’oggetto `SF.Clipboard` offre tre funzioni:

- `SF.Clipboard.bind(button)` — collega manualmente il pulsante;
- `SF.Clipboard.copy(button)` — copia il valore del pulsante, come durante il clic;
- `SF.Clipboard.unbind(button)` — disattiva il pulsante e rimuove l'area di stato creata.

La copia avviene attraverso `navigator.clipboard` sulla pagina protetta, mentre se non è disponibile avviene attraverso un campo nascosto temporaneo. Lo stesso comportamento senza pulsante viene eseguito dalla funzione `SF.copyText`.

Il pulsante emette i seguenti eventi, che risalgono il DOM:

| Evento | Quando | `detail` |
| :--- | :--- | :--- |
| `sf:copy-success` | Il valore è stato copiato negli appunti | `method` può valere `native` o `legacy`. `text` contiene il testo copiato. |
| `sf:copy-error` | Il valore non è stato copiato | `code` può valere `missing_source`, `missing_target`, `ambiguous_source`, `empty_source` o `denied` (il browser ha impedito la scrittura). |

Nell’esempio la pagina ascolta entrambi gli eventi e indica sotto il pulsante quale valore è stato copiato o la causa dell’errore.

:::example {id="components/clipboard/events" label="Eventi di copia" preview=sandbox log="sf:copy-success sf:copy-error" log_open=true}
:::

Il componente registra la classe `Copy`, che riunisce il pulsante dai parametri (`text`, `copy`, `done`, `error`, `label`, `size`, `type`, `scheme`). `SF.Loader` appare all'evento `sf-loader-init` su `window`; `SF.Loader.ready('Copy', callback)` trasmette la classe quando è registrata.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Copy', (Copy) => {
  const copy = new Copy({param: {copy: 'ORD-2048', label: 'Copia il codice dell'ordine', done: 'Codice ordine copiato'}});
  document.querySelector('#order').append(copy.render());
}));
```

## Classi

| Elemento | Classi |
| :--- | :--- |
| Parti | `sf-clipboard-fallback`, `sf-clipboard-holder`, `sf-clipboard-name`, `sf-clipboard-result`, `sf-clipboard-status` |
| Modificatori | `sf-clipboard--overlay` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

La tabella mostra le variabili usate dal componente e i valori assegnati dai modificatori. Queste variabili sono interne e possono cambiare nome o struttura. Per personalizzare il progetto usa i token condivisi. Per modificare più a fondo un componente smart, intervieni sul suo template. Vedi [Variabili del componente](/it/guide/components/what-is/#variabili-del-componente). Il valore predefinito proviene dalla regola di base del blocco (`.sf-clipboard`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-clipboard--box` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-clipboard--size-1/3:not(.sf-button):not(.sf-icon-button)`: `var(--sf-ui-1/3--control-height)` | `--sf-clipboard--overlay-box`, `height`, `block-size`, `min-height`, `min-block-size`, `min-width`, `min-inline-size` |
| `--sf-clipboard--icon` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-clipboard--size-1/3:not(.sf-button):not(.sf-icon-button)`: `var(--sf-text-height-1/3)` | `--sf-clipboard--overlay-glyph`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-clipboard--overlay-box` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-clipboard--overlay`: `var(--sf-clipboard--box, var(--sf-ui-1--control-height))` | `top`, `inset-block-start`, `inset-inline-end` |
| `--sf-clipboard--overlay-glyph` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-clipboard--overlay`: `var(--sf-clipboard--icon, var(--sf-text-height-1))` | `inset-inline-end` |
| `--sf-clipboard--overlay-inset` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-clipboard--overlay`: `var(--sf-clipboard-overlay-inset, var(--sf-space-2))` | `top`, `inset-block-start`, `inset-inline-end` |

## Vedi anche

- [Pulsante di copia](/it/smart/actions/copy-button/), componente smart che copia il contenuto di un altro elemento e comunica l’esito
- [Pulsanti con icona](/it/components/actions/icon-buttons/)
- [Evidenziazione del codice](/it/components/content/highlight/)
