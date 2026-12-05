---
title: "Pulsante di copia"
description: "Copia un valore o il testo di un elemento, mostra una spunta di conferma e comunica il risultato al lettore di schermo."
---

# Pulsante di copia

:badge[sf-button-copy]{variant=outline scheme=on-surface size=1/2} :badge[1.7.9]{variant=outline scheme=on-surface size=1/2}

Il pulsante copia negli appunti un valore, ad esempio una chiave, un comando o un collegamento. Per confermare la copia, l’icona diventa brevemente un segno di spunta e il lettore di schermo annuncia «Copiato». Se gli appunti non sono disponibili, il pulsante seleziona il testo per consentire la copia manuale.

Per il markup statico senza JavaScript usa le classi descritte in [Copia](/it/components/actions/clipboard/).

## Esempio

Premi il pulsante accanto a un valore per copiarlo negli appunti. L’icona diventa brevemente un segno di spunta. Il registro sotto l’esempio mostra il valore copiato. Per verificarlo, incollalo in un campo.

:::example {id="smart-components/copy-button/overview" label="Integrazione" preview=sandbox log_console=true log_open=false}
:::

Il pulsante richiede un’origine del testo e un nome accessibile. Ecco una riga con un comando:

```html
<code id="copy-button-command">npm install @simai-studio/ui</code>
<sf-button-copy target="#copy-button-command" label="Copia il comando"></sf-button-copy>
```

## Quando usarlo

- **Valore da riutilizzare altrove.** Ad esempio una chiave, un identificatore, un comando o il collegamento a un record.
- **Valore lungo o difficile da selezionare.** Il pulsante evita di dover selezionare il testo con il mouse.
- **Nome che identifica il contenuto.** Se la pagina contiene più pulsanti di copia, usa nomi specifici come «Copia il comando».

## Quando scegliere un altro componente

- **Destinazione da aprire.** Offri un [collegamento](/it/smart/content/reference-link/) o un [pulsante](/it/smart/actions/buttons/) con un indirizzo.
- **Valore breve nel testo.** Un numero, un nome o una parola si possono selezionare facilmente. Un pulsante aggiuntivo appesantirebbe la lettura.
- **Codice nel testo.** Attiva la copia al clic sul contenitore (`data-sf-code-copy`, vedi [Copia del codice nel testo](/it/guide/functions/actions/code-copy/)). Non occorre un pulsante separato.

## Operazioni frequenti

### Scegliere il contenuto da copiare

`value`, `target` • [riferimento](#attributi)

Indica l’origine con uno dei due attributi: `value` contiene il testo stesso, mentre `target="#id"` indica un campo di cui copiare il valore o un elemento di cui copiare il testo. Nell’esempio precedente i tre pulsanti usano `target`: il valore visibile corrisponde a quello copiato. Usa `value` quando il valore non è interamente visibile:

```html
<sf-button-copy value="npm install @simai-studio/ui" text="Copia" label="Copia il comando"></sf-button-copy>
```

Il componente legge gli attributi a ogni copia. Per aggiornare il valore basta assegnarlo alla proprietà: `button.value = …`. Impostare insieme `value` e `target` genera un errore.

### Copiare l’intero valore di un campo

`target` • [riferimento](#attributi)

Un pulsante in fondo al campo con `target="#id"` riferito al campo copia l’intero valore, anche quando il campo ne mostra solo una parte. Sotto l’esempio compare il testo copiato.

:::example {id="smart-components/copy-button/field" label="Valore del campo" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Copiare un blocco di codice senza i numeri di riga

`target` • [riferimento](#attributi)

Quando `target` punta a un blocco di codice, vengono copiate soltanto le istruzioni. I numeri di riga, se presenti, rimangono sullo schermo. In questo esempio l’intestazione del blocco è nascosta (`data-chrome="none"`) e il pulsante è sopra il codice. Sotto l’esempio compare il testo copiato.

:::example {id="smart-components/copy-button/code" label="Blocco di codice" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

Il blocco di codice con intestazione include già «Copia codice». Usa quel pulsante.

### Più pulsanti affiancati

`label` • [riferimento](#attributi)

Assegna a ciascun pulsante un nome distinto. Il lettore di schermo può elencare i pulsanti: il nome deve dire cosa copia ciascuno. Sotto l’esempio compaiono i nomi accessibili.

:::example {id="smart-components/copy-button/names" label="Nomi dei pulsanti" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Aggiungere la copia a un pulsante esistente

`data-sf-copy`, `data-sf-copy-target`

Anche un pulsante normale (`<button>`, `sf-button` o `sf-button-icon`) può copiare. Aggiungi l’attributo `data-sf-copy="testo"` o `data-sf-copy-target="#id"`, senza classi aggiuntive. Il comportamento è lo stesso del pulsante di copia: un segno di spunta per due secondi, l’annuncio «Copiato» e, se il browser nega l’accesso, il testo selezionato con un suggerimento sui tasti da premere. Usa l’attributo per mantenere l’aspetto degli altri pulsanti, ad esempio in una barra delle azioni o nella riga di una tabella.

:::example {id="smart-components/copy-button/attribute" label="Pulsanti con l’attributo di copia" preview=sandbox log_console=true log_open=false}
:::

```html
<code id="order">SO-2026-11-0412</code>
<sf-button-icon icon="content_copy" label="Copia il numero dell’ordine" data-sf-copy-target="#order"></sf-button-icon>
<sf-button text="Copia il comando di installazione" data-sf-copy="npm install @simai-studio/ui"></sf-button>
```

Il pulsante comunica l’esito con `sf:copy-success` (`text`, `method`) o `sf:copy-error` (`code`). Il registro sotto l’esempio mostra gli eventi. Come per il pulsante di copia, il nome accessibile deve indicare quale valore viene copiato.

Per integrare la copia in campi, tabelle e blocchi di codice o gestire il rifiuto del browser, consulta la ricetta [Copia](/it/recipes/notify/copy/).

## Aspetto

### Aspetto

`appearance` • valore predefinito `ghost` • [riferimento](#attributi)

L’aspetto determina l’enfasi del pulsante accanto al valore.

:::example {id="smart-components/copy-button/appearance" label="Tipi" preview=inline}
:::

| Valore | Quando usarlo |
| :--- | :--- |
| `ghost` | Senza sfondo né bordo a riposo. Utile accanto a un valore in una riga, tabella o intestazione. |
| `outline` | Accanto a un campo di immissione. |
| `tonal` | Per un’azione indipendente da mettere in evidenza. |

### Dimensione

`size` • valore predefinito `1` • [riferimento](#attributi)

Adatta la dimensione al campo o al testo vicino. Il pulsante `1` ha la stessa altezza del campo e del pulsante dello stesso livello. Nell’esempio il bordo rende visibili le differenze di altezza.

:::example {id="smart-components/copy-button/sizes" label="Dimensioni" preview=inline}
:::

In un’area compatta (`data-sf-density="compact"`) il pulsante scende automaticamente di un livello. Non occorre impostare manualmente una dimensione minore.

### Icona ed etichetta

`icon`, `success-icon`, `text` • valore predefinito `icon="content_copy"` • [riferimento](#attributi)

L’icona identifica il tipo di contenuto e l’etichetta rende esplicita l’azione. Dopo il clic compare temporaneamente l’icona di conferma.

:::example {id="smart-components/copy-button/icons" label="Icona ed etichetta" preview=inline}
:::

| Attributo | Cosa offre |
| :--- | :--- |
| `icon` | Icona a riposo, ad esempio `link` per un collegamento o `key` per una chiave. |
| `success-icon` | Icona successiva alla copia. Il valore predefinito è `check`. |
| `text` | Etichetta visibile accanto all’icona. |

## Stati

### Esito

`success-text`, `error-text`, `duration` • valore predefinito `duration="2000"` • [riferimento](#attributi)

Dopo la copia l’icona cambia temporaneamente e il lettore di schermo annuncia l’esito. Prova i pulsanti nell’esempio.

:::example {id="smart-components/copy-button/result" label="Esito" preview=sandbox log_console=true log_open=false}
:::

`success-text` e `error-text` personalizzano i messaggi. `duration` imposta la durata dell’esito in millisecondi. Un secondo clic durante la copia non ha effetto.

Se il browser non concede l’accesso agli appunti, ad esempio se la pagina all'interno di un frame non ha il permesso di scrivere nel buffer, il pulsante seleziona il testo e mostra sopra il messaggio «Selezionato — premi Ctrl+C» (⌘C su Mac). L'indicazione appare finché il risultato è visibile e viene anche letta con cortesia dal lettore di schermo; non sposta i vicini (vedi [ricetta](/it/recipes/notify/copy/#accesso-agli-appunti-negato)).

## Utilizzo dal codice

### Eventi

`sf-button-copy-copied`, `sf-button-copy-copy-failed` • [riferimento](#eventi)

Il pulsante comunica l’esito della copia o il motivo dell’errore. Gli eventi compaiono nel registro sotto l’[esempio](#esempio).

| Evento | `detail` |
| :--- | :--- |
| `sf-button-copy-copied` | `text` contiene il testo copiato e `method` indica il metodo usato. |
| `sf-button-copy-copy-failed` | `code`: `empty_source`, `missing_target`, `ambiguous_source` o `denied` |

Il metodo `copy()` avvia la copia dal codice, come il clic sul pulsante.

```js
document.addEventListener('sf-button-copy-copied', (event) => {
  console.log(event.detail.text);
});
```

## Accessibilità

`label` è il nome del pulsante e indica il valore copiato. Il nome predefinito è «Copia». Se ci sono più pulsanti, assegna un nome specifico a ciascuno affinché il lettore di schermo li distingua.

Quando il pulsante ha `text`, il nome accessibile inizia con l’etichetta visibile: con `text="Copia"`, ad esempio, usa `label="Copia il comando"` anziché «Copia il comando». In questo modo chi usa il controllo vocale può pronunciare il testo che vede.

Il pulsante con la sol’icona non ha un’etichetta visibile. Un suggerimento di SIMAI Framework mostra il nome di `label` al passaggio del puntatore o al focus da tastiera. L’attivazione e `Escape` lo nascondono. Il suggerimento non compare al tocco. Usa `text` se il nome deve rimanere visibile. Il lettore di schermo annuncia l’esito senza interrompere la lettura.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `value` | stringa | vuoto | — | Testo da copiare. |
| `target` | stringa | vuoto | — | Origine del testo: `#id` del campo da cui copiare il valore o dell’elemento da cui copiare il testo. Per un blocco di codice esclude i numeri di riga. Non impostare insieme a `value`. |
| `text` | stringa | vuoto | — | Etichetta visibile del pulsante. Se manca, compare soltanto l’icona. |
| `label` | stringa | vuoto | — | Nome accessibile che indica il contenuto copiato, ad esempio «Copia il comando». Il valore predefinito è «Copia». |
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Livello dimensionale del controllo. Il valore predefinito `1` corrisponde a quello del campo e del pulsante vicino (C22). In una riga di testo usa il livello corrispondente: `size="1/2"` accanto al testo `1/2` (32, icona 20) o `1` accanto al testo `1` (40, icona 24). In una barra di pulsanti o in un campo segue la loro dimensione e la densità lo ridimensiona insieme alla riga (C103). |
| `appearance` | stringa | `ghost` | `ghost`, `outline`, `tonal`, `plain` | `ghost` (predefinito) mostra uno sfondo solo al passaggio del puntatore. Sono disponibili anche `outline`, `tonal` e `plain`. Quest’ultimo è un semplice pulsante con icona (C201), senza sfondo in nessuno stato: icona `on-surface-variant` a riposo, `on-surface` al passaggio del puntatore, `primary` alla pressione. Usalo all’interno di un altro elemento, come un blocco di codice o una riga con un valore. Un pulsante di copia con testo non supporta `plain` e viene visualizzato come `ghost`. `link` è il nome precedente di `ghost` (C15) e viene interpretato come `ghost` fino al 2027-01-01. |
| `icon` | stringa | `content_copy` | — | Icona prima del clic, ad esempio `link` o `key`. |
| `success-icon` | stringa | `check` | — | Icona mostrata dopo la copia per la durata `duration`. |
| `success-text` | stringa | vuoto | — | Messaggio personalizzato di avvenuta copia. Se vuoto, usa «Copiato». |
| `error-text` | stringa | vuoto | — | Messaggio personalizzato in caso di errore. |
| `duration` | intero | `2000` | da 0 | Durata della visualizzazione dell’esito in millisecondi. |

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
| `copy()` | oggetto | Avvia la copia come il clic. Un secondo clic durante la copia non ha effetto. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `sf-button-copy-copied` | `{ text: string, method: "native" \| "legacy" }` | Il testo è stato copiato negli appunti. `text` contiene il valore copiato. `method` indica il metodo: `native` per gli appunti del browser, `legacy` per il meccanismo alternativo del browser. |
| `sf-button-copy-copy-failed` | `{ code: "empty_source" \| "missing_target" \| "ambiguous_source" \| "denied" }` | Copia non riuscita. `empty_source`: manca il testo. `missing_target`: l’elemento indicato da `target` non esiste. `ambiguous_source`: sono impostati sia `value` sia `target`. `denied`: il browser ha negato l’accesso agli appunti e il pulsante ha selezionato il testo per Ctrl+C. |

### Variabili

Variabili pubbliche con nomi stabili. Imposta il valore sull’elemento o su un suo antenato.

| Variabile | Cosa imposta |
| :--- | :--- |
| `--sf-copy-button-display` | Disposizione del pulsante nella riga: valore di `display`. |
| `--sf-copy-button-vertical-align` | Allineamento verticale del pulsante rispetto al testo: valore di `vertical-align`. |
| `--sf-copy-button-pending-opacity` | Opacità del pulsante durante la copia. |
| `--sf-copy-button-success-color` | Colore dell’icona e dell’etichetta dopo una copia riuscita. |
| `--sf-copy-button-error-color` | Colore dell’icona e dell’etichetta in caso di errore. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-button-copy>`, contratto `smart.button-copy` versione `1.7.9` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. Può cambiare nelle versioni successive. Funziona in Studio e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Non è previsto un segnaposto. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il lettore di schermo riconosce un pulsante. Assegna un’etichetta o `aria-label`. Comandi da tastiera: `Tab`, `Enter`, `Spazio`. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/button-copy` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-button-copy` |

## Vedi anche

- [Ricetta «Copia»](/it/recipes/notify/copy/): campo con una chiave, blocco di codice, riga di tabella e accesso negato dal browser.
- [Copia](/it/components/actions/clipboard/): classi CSS per la copia senza componente Smart.
- [Pulsanti](/it/smart/actions/buttons/)
- [Pulsanti con icona](/it/smart/actions/icon-buttons/)
