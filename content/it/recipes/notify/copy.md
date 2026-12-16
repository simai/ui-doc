---
title: "Copia negli appunti"
description: "Consenti agli utenti di copiare una chiave, un comando, un numero o un collegamento completi. Assegna un nome al valore nell’etichetta del pulsante e seleziona il testo se il browser nega l’accesso agli appunti."
---

# Copia negli appunti

Affianca il pulsante di copia alla chiave, al comando, al numero o al collegamento da riutilizzare altrove. Copia il valore completo anche quando il testo visibile è abbreviato. Il nome accessibile identifica il valore e il controllo conferma l’avvenuta copia.

## Esempio

### Campo con una chiave

La chiave è più lunga del campo. Attivare il pulsante alla fine del campo per copiare l’intera chiave. L’esempio mostra il valore completo sotto il campo.

:::example {id="recipes/copy/key" label="Chiave API" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Blocco di codice

Il pulsante Copia sopra il blocco copia tutto il suo testo. I numeri di riga, quando abilitati, sono esclusi.

:::example {id="recipes/copy/code" label="Comandi" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Riga della tabella

I pulsanti separati accanto al numero e al link copiano i rispettivi valori. Il nome accessibile di ciascun pulsante include il numero dell’ordine.

:::example {id="recipes/copy/rows" label="Ordini" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Diversi pulsanti adiacenti

L’esempio elenca i nomi dei pulsanti distinti annunciati da un lettore di schermo.

:::example {id="recipes/copy/group" label="Webhook" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Aggiungere un attributo a un pulsante esistente

Per un pulsante in una riga di azione o in una riga di tabella, mantieni il suo aspetto esistente. Aggiungi `data-sf-copy` con testo o `data-sf-copy-target` con un elemento di destinazione per ottenere lo stesso feedback di copia senza una classe aggiuntiva.

:::example {id="smart-components/copy-button/attribute" label="Pulsanti con attributi di copia" preview=sandbox log_console=true log_open=false}
:::

### Accesso agli Appunti negato

Un frame incorporato o un criterio del sito possono impedire l’accesso agli appunti. Questo esempio simula il diniego. Attivare il pulsante per selezionare il tasto e visualizzare la scorciatoia sopra il pulsante.

:::example {id="recipes/copy/denied" label="Accesso negato" preview=sandbox log="sf-button-copy-copy-failed" log_console=true log_open=false}
:::

## Quando usarla

| Contenuto da copiare | Attuazione |
|:---|:---|
| Un identificatore chiave, token o lungo in un campo | Posiziona `sf-button-copy` nello slot `end` di `sf-input readonly`. Imposta `value` sulla chiave completa. |
| Un comando o uno snippet di codice | Un blocco di codice con la propria intestazione fornisce un pulsante Copia codice. Per un blocco senza intestazione (`data-chrome="none"`), posiziona un pulsante sopra di esso e imposta `target`. |
| Un numero o un collegamento in una riga di tabella | Posizionare un piccolo pulsante accanto al valore. Impostare `value` sul numero completo o sul collegamento. |
| Diversi valori in una carta | Assegna ad ogni valore il proprio pulsante con un nome distinto. |
| Un’azione in un gruppo di pulsanti o un’icona in una riga | Utilizzare un pulsante esistente (`sf-button`, `sf-button-icon` o `<button>`) con `data-sf-copy="text"` o `data-sf-copy-target="#id"`. |
| Codice in linea in un paragrafo | Utilizzare click-to-copy come descritto in [Copia codice in linea](/it/guide/functions/actions/code-copy/). |

I valori brevi in linea, come numeri, nomi o singole parole, sono facili da selezionare e non necessitano di alcun pulsante.

## Stati

Il pulsante mostra «Copiato» in posizione. Se il browser nega l’accesso agli appunti, il pulsante seleziona il testo e visualizza la scorciatoia sopra di sé, come nell’esempio negato di Access. Non è necessario un brindisi separato. Per i valori copiati frequentemente, utilizzare un campo di sola lettura con un’azione di copia alla fine.

:::example {id="recipes/copy/states" label="Stati" preview=sandbox}
:::

## Sul telefono

Su un telefono il campo si estende sulla larghezza disponibile e il pulsante copia rimane al suo interno. Un valore lungo si tronca con un’ellissi, ma il pulsante lo copia ancora per intero. Apri l’esempio a schermo intero e seleziona una finestra del telefono.

:::example {id="recipes/copy/phone" label="Telefono" preview=sandbox}
:::

## Densità

In un'interfaccia di amministrazione, impostare `data-sf-density="compact"` per ridurre il campo e il pulsante di un passaggio di dimensioni.

:::example {id="recipes/copy/density" label="Densità" preview=sandbox}
:::

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Pulsante accanto al valore | [Copia pulsante](/it/smart/actions/copy-button/) | `target="#id"` copia un valore di campo o il testo di un elemento. `value` fornisce direttamente il testo. |
| Nome pulsante | [Copia pulsante](/it/smart/actions/copy-button/) | `label` identifica il valore, ad esempio "Copia chiave API" o "Copia numero ordine ORD-2026-0042". |
| Icona | [Copia pulsante](/it/smart/actions/copy-button/) | Utilizzare `icon="link"` per un collegamento o `icon="key"` per una chiave. Il valore predefinito è `content_copy`. |
| Campo con una chiave | [Campo testo](/it/smart/forms/inputs/) | Impostare `readonly` e `default-value`. Posizionare un pulsante di copia con `value` nello slot `end` per mostrare un'azione senza sfondo sul bordo finale del campo. |
| Blocco di codice | [Evidenziazione sintassi](/it/components/content/highlight/) | Utilizzare `<pre><code data-lang="bash" data-lines>`. Un'intestazione di blocco include il codice Copia. Con `data-chrome="none"`, posiziona `sf-button-copy target` sopra il blocco. |
| Tabella | [Tabelle](/it/utilities/tables/tables-default-parameters/) | Utilizzare `table` con `text-1/2`. Un pulsante `size="1/2"` accanto al valore della cella corrisponde al passaggio di testo della riga. |
| Pulsante esistente | [Bottoni](/it/smart/actions/buttons/), [Pulsanti icona](/it/smart/actions/icon-buttons/) | `data-sf-copy="text"` o `data-sf-copy-target="#id"`. Ascoltare per `sf:copy-success` o `sf:copy-error` per il risultato. |
| Suggerimento quando l’accesso viene negato | [Copia pulsante](/it/smart/actions/copy-button/) | Mentre il risultato è visibile, il pulsante visualizza «Selezionato — premere Ctrl+C» sopra se stesso (⌘C su Mac). |

## Accessibilità

- Il pulsante indica il valore che copia, ad esempio «Copia chiave API».
- Il risultato è annunciato come «Copiato». Un messaggio di errore spiega un errore.
- Gli utenti di tastiera possono selezionare e copiare il valore del campo di sola lettura utilizzando scorciatoie standard.
- Per rivelare un valore nascosto come una chiave, fornire un pulsante denominato «Mostra chiave».

## Indicazioni pratiche

:::example {id="recipes/copy/do-dont" label="Indicazioni pratiche"}
:::

- **Identifica il valore nel nome del pulsante.** Tre pulsanti consecutivi denominati «Copia» suono identico a un utente di lettore di schermo. In una tabella, includere il valore della riga, ad esempio «Copia numero d’ordine ORD-2026-0042».
- **Copia l’intero valore.** Utilizzare il campo o il testo completo come sorgente. Una chiave troncata come «sk_test_51Hq...TqA2» non riuscirà nel sistema di destinazione.
- **Escludi i numeri di riga dal codice copiato.** Il pulsante di copia del blocco di codice e un pulsante di copia con `target` che punta al blocco copiano entrambi solo il testo sorgente.
- ** Fornire un fallback quando l’accesso è negato.** Il pulsante seleziona il testo e visualizza la scorciatoia da tastiera. Un lettore di schermo annuncia lo stesso suggerimento educatamente.

## Blocco per l’IA

```html
<!-- Ricetta «Copia negli appunti» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Affianca sf-button-copy al valore. Imposta target="#id" per il valore di un campo o il testo di un elemento, oppure value per il testo da copiare.
2. Copia sempre il valore completo dal campo o dal testo di origine, anche se l’interfaccia lo tronca.
3. Identifica il valore in label, ad esempio «Copia chiave API». In tabella includi il valore della riga, come «Copia numero ordine ORD-2026-0042». Distingui le etichette di pulsanti adiacenti.
4. Per una chiave usa sf-input readonly con default-value. Inserisci sf-button-copy in slot="end" con value uguale alla chiave completa. Il pulsante appare come azione del campo senza sfondo separato.
5. Per comandi e codice usa <pre><code data-lang="…" data-lines>. L’intestazione fornisce il pulsante «Copia codice». Con data-chrome="none" inserisci sf-button-copy sopra il blocco con target impostato sul suo ID. I numeri di riga rimangono esclusi.
6. In tabella affianca sf-button-copy al valore nella stessa cella. Abbina la dimensione di etichetta, valore e pulsante: size="1/2" con text-1/2 e size="1" con text-1. Per un collegamento usa icon="link".
7. Per un controllo personalizzato imposta data-sf-copy="testo" o data-sf-copy-target="#id" su <button>, sf-button o sf-button-icon. Il controllo fornisce lo stesso riscontro ed emette sf:copy-success {text, method} o sf:copy-error {code}.
8. Se il browser nega l’accesso (code "denied"), il pulsante seleziona il testo e mostra «Testo selezionato: premi Ctrl+C» (⌘C su Mac). Ometti ulteriori suggerimenti. -->
<div data-sf-density="compact">
  <section class="sf-card max-w-g8" aria-labelledby="key-heading">
    <h2 id="key-heading" class="m-0 text-1 weight-medium">Chiave di accesso API</h2>
    <sf-input label="Chiave API" name="api-key" readonly root-class="max-w-sm" default-value="demo-test-key-51Hq7Lr9Xc4Vb1Nm8Pz3TqA2xY6wE0rT8uI3oP5aS7dF">
      <sf-button-copy slot="end" value="demo-test-key-51Hq7Lr9Xc4Vb1Nm8Pz3TqA2xY6wE0rT8uI3oP5aS7dF" label="Copia chiave API"></sf-button-copy>
    </sf-input>
    <div class="flex flex-wrap items-cross-center gap-1/2">
      <code id="webhook-secret">whsec_Zq41Lk0P</code>
      <sf-button-copy target="#webhook-secret" icon="key" label="Copia il segreto del webhook"></sf-button-copy>
    </div>
    <div class="flex flex-wrap items-cross-center gap-1/2">
      <code id="order-id">ORD-2026-0042</code>
      <sf-button-icon icon="content_copy" appearance="ghost" scheme="on-surface-variant" label="Codice d’ordine ORD-2026-0042" data-sf-copy-target="#order-id"></sf-button-icon>
    </div>
  </section>
</div>
```

## Vedi anche

- [Copia pulsante](/it/smart/actions/copy-button/) per tutte le impostazioni dei pulsanti
- [Copia testo](/it/guide/functions/actions/copy-text/) dal codice dell'applicazione
- [Scheda di registrazione](/it/recipes/edit/record-card/) con un pulsante di copia per un percorso o una chiave
