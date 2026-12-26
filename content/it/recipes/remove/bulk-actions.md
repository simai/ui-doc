---
title: "Selezione delle righe e azioni collettive"
description: "Sostituisci la barra degli strumenti con una barra «N selezionata», tieni fino a tre icone di azione per riga e chiedi conferma prima di un cambiamento irreversibile."
---

# Selezione delle righe e azioni collettive

In un elenco, una tabella o una casella di posta si possono selezionare più righe per pubblicarle, ritirarle o eliminarle insieme. Alla prima selezione sostituisci la barra con «N selezionati» e i relativi comandi. Per ogni riga mostra fino a tre azioni frequenti e raccogli le altre in «⋯». Prima di un’azione difficile da annullare chiedi conferma con un pulsante rosso pieno. Dopo, mostra per esempio «3 notizie eliminate» con «Annulla».

## Esempio

Selezionare due o tre notizie. La barra «N selezionati» appare sopra la tabella. Annulla è reversibile e ha effetto immediato. Elimina chiede conferma, quindi offre Annulla.

:::example {id="recipes/bulk-actions/overview" label="Novità" preview=sandbox log="sf-view-table-select sf-confirm-answer sf-modal-closed" log_console=true log_open=false}
:::

La tabella utilizza [Visualizzazione dati](/it/sets/view/table/) dal set Pro. La pagina costruisce la barra "N selected" quando riceve un evento di selezione.

## Quando usarla

| Contesto | Uso |
|:---|:---|
| Un’azione si applica a più record, come la pubblicazione, lo spostamento o l’eliminazione. | Caselle di controllo riga e una barra «N selezionati» |
| Molti record, con ricerca o filtri per restringere la selezione | Usa lo stesso modello più Seleziona tutto nell’intestazione della tabella. |
| Una riga ha da una a tre azioni comuni. | Mostra questi come icone di riga. Metti altre azioni in «⋯». |
| Un’azione si applica sempre a tutti gli elementi, ad esempio i rifiuti vuoti. | Posizionare un pulsante sopra l’elenco. Non è necessaria alcuna selezione. |
| La selezione fornisce un valore di modulo, ad esempio un destinatario. | Utilizzare un campo di selezione. |
| Oggetti personali e reversibili come una visualizzazione o un filtro salvati | Offerta Annulla senza domande. Vedi [Cancellazione](/it/recipes/remove/delete/). |

## Stati

:::example {id="recipes/bulk-actions/states" label="Stati" preview=sandbox}
:::

## Sul telefono

Sui telefoni, mostra solo la vista elenco. Seleziona con una casella di controllo o una pressione lunga. La barra «N selezionati» si trova sopra l’elenco con le azioni sotto di esso. Utilizzare una finestra di dialogo per la conferma. Aprire l’esempio a schermo intero e selezionare una finestra di visualizzazione del telefono.

:::example {id="recipes/bulk-actions/phone" label="Telefono" preview=sandbox}
:::

## Densità

Per una tabella di amministrazione, impostare `data-sf-density="compact"` sulla radice dello schermo per ridurre caselle di controllo, icone e la barra di selezione di un passaggio di dimensioni.

:::example {id="recipes/bulk-actions/density" label="Densità" preview=sandbox}
:::

## Scrivere il messaggio

| Posizionamento | Uso | Evitare |
|:---|:---|:---|
| Barra di selezione | «3 selezionati» · «Cancella selezione» | «3 elementi contrassegnati» |
| Domanda | «Elimina 3 notizie?» | «Sei sicuro?» |
| Conseguenza | «Spariranno dal sito e dai risultati della ricerca. Puoi ripristinarli dalla spazzatura per 30 giorni». | «Questa azione è irreversibile!» |
| Pulsante | «Elimina 3 notizie» / «Annulla» | «Sì» / «No» |
| In seguito | «3 notizie cancellate» · «Annulla» | «Operazione completata con successo» |

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Caselle di controllo riga e selezionare tutto nell’intestazione | [Visualizzazione dati](/it/sets/view/table/) | La selezione è integrata. Ascolta `sf-view-table-select` con `ids`. |
| La barra «N selezionati» sostituisce la barra degli strumenti | Pagina | Su `sf-view-table-select`, mostra il conteggio, la selezione Clear e le azioni distanziate di 8 px a parte. |
| Pulsanti di azione sfusi delineati, con l’azione distruttiva ultima | [Pulsante](/it/smart/actions/buttons/) | `appearance="outline"` e `scheme="on-surface"`. Utilizzare `status="danger"` per eliminare. |
| Fino a tre icone di riga, con altre azioni in «⋯» | [Visualizzazione dati](/it/sets/view/table/) | `quick-actions`, `row-actions-visible="always"` |
| Conferma con Elimina e sottomesso Annulla, con focus iniziale su Annulla | [Dialogo modale](/it/smart/overlays/modal/) e [Conferma](/it/smart/actions/confirm/) | Utilizzare `sf-modal size="question" initial-focus="safe"` contenente `sf-confirm status="danger" destructive appearance="window"`. |
| Successivamente, mostra «N cancellato» con Annulla. | [`SF.notify`](/it/guide/functions/actions/notify/) | `action: {label: 'Undo'}` |

## Accessibilità

- Utilizzare ↑ e ↓ per spostarsi tra le righe, Spazio per selezionare una riga e Maiusc+F10 o il tasto Menu per aprire il menu di riga.
- Includi il titolo della riga nel nome della casella di controllo, ad esempio «Seleziona vendita autunnale».
- Annuncia il conteggio selezionato, ad esempio «3 selezionati».
- Nella finestra di dialogo di conferma, mettere a fuoco Annulla quindi Enter e Space non eliminano. Esc annulla. Dopo la risposta, ripristinare la messa a fuoco sul pulsante azione.

## Indicazioni pratiche

- **Azioni di massa in linea.** Tenere un pulsante primario riempito sullo schermo. Posizionare Eliminare ultimo con un bordo di colore pericolo.
- **Nomina gli elementi da eliminare.** Chiedi «Elimina 3 notizie?» ed etichetta il pulsante «Elimina 3 notizie».
- ** Cancellare la selezione dopo l’azione. ** Rimuovere la barra «N selezionata» e ripristinare la barra degli strumenti.

## Blocco per l’IA

```html
<!-- Ricetta «Selezione delle righe e azioni collettive» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Usa la tabella Pro sf-view-table toolbar="false" quick-actions="edit,view" row-actions-visible="always". Ometti bulkActions perché la pagina crea la barra di selezione.
2. Su sf-view-table-select leggi detail.ids. Quando ids.length > 0 nascondi la barra sopra l’elenco e mostra «N selezionati», «Deseleziona tutto» (ghost on-surface) e i comandi distanziati di 8 px. Per le azioni ordinarie usa outline on-surface. Metti «Elimina» per ultimo con outline e status="danger".
3. Per un’azione reversibile come il ritiro dalla pubblicazione, applica subito la modifica e offri «Annulla» con SF.notify.
4. Per eliminare, usa sf-modal size="question" initial-focus="safe" con sf-confirm status="danger" destructive appearance="window". In question chiedi «Eliminare N notizie?». In consequence spiega cosa sparirà e se sarà possibile recuperarlo. Imposta accept-text su «Elimina N notizie».
5. Dopo l’eliminazione chiama SF.notify({status: 'neutral', icon: 'delete', title: 'N notizie eliminate', action: {label: 'Annulla'}}) e azzera la selezione con clearSelection. -->
<div id="selection-bar" class="flex flex-wrap items-cross-center gap-1" hidden>
  <div class="flex items-cross-center gap-1/3"><span id="selected-count" class="weight-medium" aria-live="polite"></span><sf-button appearance="ghost" scheme="on-surface" text="Cancella selezione"></sf-button></div>
  <div class="flex flex-wrap gap-1/3">
    <sf-button appearance="outline" scheme="on-surface" text="Pubblica"></sf-button>
    <sf-button appearance="outline" scheme="on-surface" status="danger" icon-start="delete" text="Elimina"></sf-button>
  </div>
</div>
<sf-view-table id="news" toolbar="false" quick-actions="edit,view" row-actions-visible="always"></sf-view-table>
<script type="module">
  const table = document.querySelector('#news');
  table.addEventListener('sf-view-table-select', (event) => {
    const ids = event.detail?.ids ?? [];
    document.querySelector('#selection-bar').hidden = !ids.length;
    document.querySelector('#selected-count').textContent = `${ids.length} selezionati`;
  });
</script>
```

## Dove si usa

- Registra le liste in Larena admin per notizie, prodotti e pagine.
- Tavoli SIMAI Pro.
- Azioni della casella di posta come archivio, contrassegnare come letto ed eliminare.

## Considerazioni di layout

Crea la barra «N selezionati» sulla pagina come nell’esempio. Evita le azioni di massa della tabella qui: le rende come tre pulsanti riempiti.

## Vedi anche

- [Lista barra degli strumenti](/it/recipes/find/list-toolbar/)
- [Cancellazione](/it/recipes/remove/delete/)
- [Scegliere un messaggio](/it/recipes/notify/which-message/)
- [Visualizzazione dati](/it/sets/view/table/) e [Conferma](/it/smart/actions/confirm/)
