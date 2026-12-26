---
title: "Elenco delle notifiche"
description: "Mettere le notifiche sotto una campana nell’intestazione, con un conteggio non letto, gruppi giornalieri, una nuova etichetta, contrassegnare tutti come letti e un filtro non letto."
---

# Elenco delle notifiche

Le notifiche raccolgono eventi avvenuti mentre l’utente era assente, come un nuovo ordine, una recensione o un backup fallito. La campanella nell’intestazione indica quanti sono ancora da leggere. Nel pannello raggruppa gli eventi per giorno e consenti di aprirne uno o di segnarli tutti come letti.

## Esempio

Aprire una riga per cancellare la nuova etichetta e ridurre il conteggio sulla campana. Selezionare Non letto per visualizzare solo le voci non lette. Fare clic all’esterno per chiudere il pannello e attivare la campana per riaprirlo.

:::example {id="recipes/notifications/overview" label="Avvisi" preview=sandbox log="sf-list-open change" log_console=true log_open=false}
:::

## Quando usarla

- Gli eventi si verificano indipendentemente dall’utente, che ha bisogno di conoscerli anche dopo aver lasciato lo schermo.
- Gli utenti devono essere in grado di leggerli in seguito.

Mostra il risultato dell'azione di un utente, ad esempio "Salvato" o "Eliminato", in uno [toast](/it/smart/feedback/toast/) nell'angolo. Metti un problema che deve essere risolto nello [bisogno di attenzione elenco](/it/recipes/notify/dashboard/) del cruscotto.

## Stati

Senza notifiche, utilizzare uno stato vuoto per spiegare cosa apparirà qui. Senza notifiche non lette, fornire un pulsante per visualizzare nuovamente tutte le voci. La campana mostra il conteggio non letto. Utilizzare righe di scheletro mentre l’elenco carica.

:::example {id="recipes/notifications/states" label="Stati" preview=sandbox}
:::

## Sul telefono

Sui telefoni, le notifiche si aprono in un foglio a schermo intero. Lo switcher All / Unread copre l’intera larghezza. Apri l’esempio a schermo intero e seleziona una finestra di visualizzazione del telefono.

:::example {id="recipes/notifications/phone" label="Telefono" preview=sandbox}
:::

## Densità

Per le notifiche di amministratore, impostare `data-sf-density="compact"` per ridurre righe, switcher e pulsanti con un unico passaggio di dimensione.

:::example {id="recipes/notifications/density" label="Densità" preview=sandbox}
:::

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Bell | [Pulsante icona](/it/smart/actions/icon-buttons/) | `icon="notifications"`, `appearance="ghost"` e `scheme="on-surface"`. Utilizzare `badge-count` per il conteggio non letto e `badge-label` per esprimerlo a parole. |
| Pannello | [Popover](/it/smart/overlays/popover/) | Mettere la campana in `slot="trigger"` e il pannello in `slot="content"`. Utilizzare `width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))"` e `placement="bottom-end"`. Mettere la campana ultimo nella sua fila. Il popover non si sposta automaticamente nella finestra, quindi questa disposizione mantiene il pannello sullo schermo quando aperto dal bordo di un telefono. |
| Pannello di intestazione | Una voce `h2` e una [pulsante](/it/smart/actions/buttons/) | Usa Contrassegna tutto come letto con `appearance="ghost"`, `scheme="on-surface"` e `size="1/2"`. Disabilitalo quando nulla rimane non letto. |
| Filtra | [Controllo segmentato](/it/smart/actions/segmented/) | Impostare `size="1/2"` e `full-width`. Dare al segmento Unread una `count`. |
| Linee | [Elenco](/it/smart/content/list/) | `group-by="day"` e `size="1/2"`. Usa `text` per l'evento, `supporting` per l'elemento correlato e `date` per il suo timestamp. Contrassegnare le righe non lette con `badge: {text: 'Nuovo', tone: 'info'}`. |
| Scorrimento | Avvolgitore | `max-h-g4 overflow-auto` mantiene l'intestazione del pannello in posizione mentre le righe scorrono. |

## Accessibilità

- Nominare la campana «Notifiche» e includere il conteggio non letto, ad esempio «3 non letto».
- Il pannello è un dialogo con un titolo. `Escape` lo chiude e restituisce la messa a fuoco alla campana.
- Contrassegnare gli elementi non letti con una parola che un lettore di schermo può annunciare e un punto.
- Ogni riga è uno stop `Tab`. `Enter` apre l'elemento a cui si riferisce la notifica.

## Indicazioni pratiche

:::example {id="recipes/notifications/do-dont" label="Indicazioni pratiche"}
:::

- **Conta solo le voci non lette.** Un conteggio di tutti i tempi come «128» si dissolve in background. Lascia che il conteggio cada a zero quando tutto viene letto.
- **Descrivere l’evento in ogni riga.** Utilizzare un titolo specifico come «Nuovo ordine 1042» e identificare l’elemento correlato sulla seconda riga. Titoli generici come «Notifica» o «Messaggio di sistema» aggiungono poco.
- **Nuove voci in parole.** «Nuovo» funziona in scala di grigi e per i lettori di schermo.
- **Mantenere le notifiche in un elenco.** Un brindisi scompare automaticamente, portando con sé informazioni non lette.

## Blocco per l’IA

```html
<!-- Ricetta «Elenco delle notifiche» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Per la campanella usa sf-button-icon icon="notifications" appearance="ghost" scheme="on-surface" aria-label="Notifiche". Imposta badge-count sulle notifiche da leggere e badge-label sul testo equivalente. Con zero il badge scompare.
2. Usa sf-popover label="Notifiche" placement="bottom-end" width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))". Metti la campanella in slot="trigger" e il pannello in slot="content". Posiziona la campanella per ultima nella riga: il popover non rientra automaticamente nel viewport e questa posizione evita il taglio sul telefono.
3. Nell’intestazione del pannello usa h2 class="flex-1 m-0 text-1 weight-medium" e sf-button appearance="ghost" scheme="on-surface" size="1/2" con «Segna tutte come lette». Imposta disabled se sono tutte lette. Sotto usa sf-segmented size="1/2" full-width con «Tutte» e «Da leggere» e i relativi count.
4. In un contenitore max-h-g4 overflow-auto inserisci sf-list group-by="day" size="1/2". In text descrivi l’evento, in supporting l’elemento interessato e in date la data ISO. Per le righe da leggere usa badge {text: 'Nuova', tone: 'info'}.
5. Su sf-list-open apri l’evento, segnalo come letto e aggiorna badge-count e count.
6. Per l’esito di un’azione appena eseguita usa sf-toast e omettilo dall’elenco delle notifiche. -->
<sf-popover label="Notifiche" placement="bottom-end" width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))">
  <sf-button-icon slot="trigger" icon="notifications" appearance="ghost" scheme="on-surface" badge-count="2" badge-label="2 non letto" aria-label="Notifiche"></sf-button-icon>
  <div slot="content" class="flex flex-col">
    <div class="flex items-cross-center gap-2 p-x-2 p-top-2 p-bottom-1">
      <h2 class="flex-1 m-0 text-1 weight-medium">Notifiche</h2>
      <sf-button appearance="ghost" scheme="on-surface" size="1/2" text="Contrassegna tutto come letto"></sf-button>
    </div>
    <div class="p-x-2 p-bottom-1">
      <sf-segmented size="1/2" full-width aria-label="Notifiche da visualizzare" value="all" items='[{"value":"all","label":"Tutti"},{"value":"unread","label":"Non letto","count":2}]'></sf-segmented>
    </div>
    <div class="max-h-g4 overflow-auto p-x-1 p-bottom-1">
      <sf-list id="notifications" label="Notifiche" group-by="day" size="1/2" empty-text="No notifiche non lette"></sf-list>
    </div>
  </div>
</sf-popover>
<script type="module">
  await customElements.whenDefined('sf-list');
  document.querySelector('#notifications').setItems({items: [
    {id: 'n1', text: 'Nuovo ordine 1042', supporting: 'Anna Belli · 3.490,00 €', icon: 'shopping_bag', date: '2026-11-10T09:41:00+03:00', badge: {text: 'Nuovo', tone: 'info'}},
    {id: 'n2', text: 'Ordine 1039 pagato', supporting: 'Luca Sarti · 6.750,00 €', icon: 'payments', date: '2026-11-09T11:30:00+03:00'},
  ], options: {hasMore: false}});
</script>
```

## Vedi anche

- [Cruscotto con tessere metriche](/it/recipes/notify/dashboard/) per problemi che richiedono attenzione
- [Cancellazione](/it/recipes/remove/delete/) per una notifica con Annulla
