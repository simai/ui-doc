---
title: "Eliminazione"
description: "Scegliere come confermare l’eliminazione in base a chi è interessato e se il recupero è possibile: offrire Annulla, chiedere nella riga o aprire una finestra di dialogo che richiede il nome dell’elemento."
---

# Eliminazione

Prima di scegliere la conferma, chiediti chi perderà l’elemento e se potrà recuperarlo. Se è personale e ripristinabile, eliminalo subito e proponi «Annulla» in una notifica. Per un elemento condiviso chiedi conferma nella riga. Per una cancellazione irreversibile con conseguenze su più utenti, apri una finestra che spiega l’effetto e richiede di digitare il nome.

## Esempio

### Articolo personale: offerta Annulla

Eliminare il filtro dalla «⋯« menu. Scompare immediatamente, e un brindisi in un angolo offre Annulla.

:::example {id="recipes/delete/own" label="Filtro personale" preview=sandbox log="sf-list-apply sf-toast-action" log_console=true log_open=false}
:::

### Oggetto condiviso: chiedere nella riga

Attivare l’icona del cestino. La riga diventa una domanda. Annulla ripristina la riga e restituisce lo stato attivo al pulsante del cestino.

:::example {id="recipes/delete/shared" label="File di progetto" preview=sandbox log="sf-confirm-answer" log_console=true log_open=false}
:::

### Cancellazione irreversibile: aprire una finestra di dialogo

Attivare Elimina sito, quindi il pulsante rosso senza inserire il nome del sito. Focus si sposta sul campo e una spiegazione appare sotto di esso.

:::example {id="recipes/delete/final" label="Eliminare un sito" preview=sandbox log="sf-modal-open sf-modal-closed" log_console=true log_open=false}
:::

## Quando usarla

| Articolo da eliminare | Modello di conferma |
|:---|:---|
| Personale e recuperabile: la visualizzazione della tabella salvata, del progetto o del filtro dell’utente | Eliminare immediatamente e offrire Annulla in un brindisi. |
| Condiviso: file del progetto, commento o membro | Chiedi nella riga in cui l’utente ha attivato Elimina. |
| Irreversibile o colpisce molte persone: sito, database o tutti i dati | Aprire una finestra di dialogo. Descrivi le conseguenze, dire «Non è possibile annullare» e richiedere il nome dell’elemento. |

Applicare le stesse due domande ad altre azioni distruttive, come l’arresto di un sito o il ripristino delle impostazioni.

## Stati

Eliminare immediatamente un elemento personale recuperabile e offrire Annulla in un brindisi. Mentre l’eliminazione è in corso, mostrare il pulsante come occupato. Se l’eliminazione non riesce, spiegare perché in un avviso e offrire Riprova. Lo stato vuoto dopo l’eliminazione spiega dove trovare l’elemento rimosso.

:::example {id="recipes/delete/states" label="Stati" preview=sandbox}
:::

## Sul telefono

Sui telefoni, apri la finestra di dialogo di conferma a schermo intero. Stack pulsanti a larghezza intera con l’azione distruttiva prima. Aprire l’esempio a schermo intero e selezionare una finestra del telefono.

:::example {id="recipes/delete/phone" label="Telefono" preview=sandbox}
:::

## Densità

Per la conferma dell'amministratore, impostare `data-sf-density="compact"` per ridurre il testo, il campo e i pulsanti di un passaggio di dimensioni.

:::example {id="recipes/delete/density" label="Densità" preview=sandbox}
:::

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Elimina nel menu di riga | [Elenco](/it/smart/content/list/) | Un'azione `{id: 'delete', destructive: true}` in `actions` |
| Annulla | [Notifica temporanea](/it/smart/feedback/toast/) | `title` indica l'elemento eliminato. Impostare `action-text="Annulla"` e `duration="8000"`. |
| Pulsante Cestino nella riga | [Pulsante icona](/it/smart/actions/icon-buttons/) | `icon="delete"`, `appearance="ghost"`, `scheme="on-surface-variant"`, e un nome di `aria-label` l'elemento |
| Conferma in linea | [Conferma](/it/smart/actions/confirm/) | Utilizzare `question` per identificare l'elemento e le persone che lo perderanno. Impostare `status="danger"` e `accept-text="Elimina"`. |
| Trigger di dialogo | [Pulsante](/it/smart/actions/buttons/) | `status="danger"` `appearance="outline"`, `data-sf-modal-open` |
| Finestra di dialogo | [Dialogo modale](/it/smart/overlays/modal/) | Utilizzare una domanda che denomina l'elemento per `heading`. Inserire il modulo in `slot="content"` e impostare `show-footer="false"`. |
| Conseguenze | Chiamata | Utilizzare `bg-surface-container radius-surface p-1`. Mettere l'avviso finale sulla propria linea con `weight-5`. |
| Campo nome | [Campo testo](/it/smart/forms/inputs/) | Etichettare il campo «Per confermare, immettere..». e utilizzare `error-message` per spiegare cosa fare se l'utente attiva Elimina troppo presto. |
| Azioni di dialogo | [Pulsante](/it/smart/actions/buttons/) | Metti prima un pulsante `status="danger"` riempito di rosso, quindi Annulla con `appearance="ghost"` e `scheme="on-surface"`. |

## Accessibilità

- Utilizzare `role="alertdialog"` con una domanda come titolo. Mettere l'attenzione iniziale su Annulla.
- `Escape` chiude la finestra di dialogo e restituisce lo stato attivo al pulsante che l'ha aperta.
- Associare il campo nome con le istruzioni che specificano cosa digitare.
- Assegnare al pulsante Annulla nel toast un nome chiaramente accessibile. Tenere il toast visibile mentre contiene messa a fuoco.

## Indicazioni pratiche

:::example {id="recipes/delete/do-dont" label="Indicazioni pratiche"}
:::

- **Nomina l’articolo nella domanda.** «Elimina dicembre estimate.xlsx? dà all’utente una scelta concreta. Gli utenti sono suscettibili di accettare un generico «Sei sicuro?» senza leggerlo.
- ** Distinguere un'azione distruttiva da un errore.** Entrambi usano il rosso. I pulsanti e le voci di menu utilizzano `status="danger"` per azioni distruttive. Campi, messaggi e avvisi utilizzano `error` per errori.
- ** Consentire agli utenti di annullare le proprie modifiche recuperabili. ** Le richieste di conferma ripetute per gli elementi facilmente ripristinati addestrano gli utenti a respingere gli avvisi senza leggerli.
- **Mantenere il pulsante di dialogo distruttivo riempito e abilitato.** Se manca il nome richiesto, attivarlo focalizza il campo e spiega cosa inserire.

## Blocco per l’IA

```html
<!-- Ricetta «Eliminazione» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Scegli il livello di conferma in base alle persone interessate e alla possibilità di recuperare l’elemento.
2. Per un elemento personale recuperabile, eliminalo subito e mostra sf-toast con un titolo come «Elemento eliminato», action-text="Annulla" e duration="8000". Ripristina il record su sf-toast-action.
3. Per un elemento condiviso, sostituisci la riga con sf-confirm. In question indica l’elemento e le persone coinvolte. Usa status="danger" e accept-text="Elimina". «Annulla» ripristina la riga e riporta il focus sul pulsante con il cestino.
4. Per un’eliminazione definitiva usa sf-modal e nomina l’elemento nella domanda del titolo. Inserisci il modulo in slot="content" con show-footer="false". Indica le conseguenze in un pannello bg-surface-container radius-surface p-1. Scrivi «L’operazione è irreversibile» su una riga con weight-5. Etichetta il campo «Per confermare, inserisci <nome>».
5. Metti prima il pulsante rosso pieno sf-button native-type="submit" status="danger", poi «Annulla» con appearance="ghost" scheme="on-surface" data-sf-modal-close. Se si tenta l’invio in anticipo, imposta invalid sul campo e portavi il focus.
6. La finestra modale mostra una copia del modulo. Registra i gestori di submit e input su document.
7. Usa status="danger" per i pulsanti e le voci del menu ed error per i campi e i messaggi. Formula una domanda specifica anziché «Hai la certezza?». -->
<div data-sf-overlay-container data-sf-density="compact">
  <sf-button status="danger" appearance="outline" icon-start="delete" text="Elimina sito" data-sf-modal-open="delete-site"></sf-button>
  <sf-modal modal-id="delete-site" heading="Eliminare il sito di esempio del negozio?" show-footer="false" width="var(--sf-g4)">
    <form slot="content" data-delete-form class="flex flex-col" novalidate>
      <div class="bg-surface-container radius-surface p-1 flex flex-col gap-1/2">
        <p class="m-0">Questo eliminerà il sito, 3 database, 1,2 GB di file e 14 backup.</p>
        <p class="m-0 weight-medium">Questa azione è permanente.</p>
      </div>
      <div class="m-top-2"><sf-input name="confirm" label="Per confermare, inserisci l’esempio del negozio" autocomplete="off" error-message="Inserisci l’esempio del negozio per confermare la cancellazione"></sf-input></div>
      <div class="m-top-3 flex flex-wrap gap-2">
        <sf-button native-type="submit" status="danger" text="Elimina sito"></sf-button>
        <sf-button appearance="ghost" scheme="on-surface" text="Annulla" data-sf-modal-close="delete-site"></sf-button>
      </div>
    </form>
  </sf-modal>
</div>
<script type="module">
  document.addEventListener('submit', async (event) => {
    const form = event.target;
    if (!form.matches?.('[data-delete-form]')) return;
    event.preventDefault();
    const field = form.querySelector('sf-input[name="confirm"]');
    if (String(field.value ?? '').trim() !== 'shop-example') { field.setAttribute('invalid', ''); field.focus(); return; }
    await fetch('/sites/shop-example/', {method: 'DELETE'});
    document.querySelector('sf-modal[modal-id="delete-site"]').close();
  });
</script>
```

Impostare la larghezza di dialogo con `width`. La pagina costruisce il callout spiegandone le conseguenze.

## Vedi anche

- [Lista di registrazione](/it/recipes/find/resource-list/)
- [Scheda di registrazione](/it/recipes/edit/record-card/) con il Delete nel «⋯« menu
