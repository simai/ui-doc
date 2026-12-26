---
title: "Salvataggio ed errori del modulo"
description: "Mostra i progressi mentre un modulo salva, conferma il successo, collega gli errori di convalida ai campi tra le schede e gestisci un record modificato da un altro utente."
---

# Salvataggio ed errori del modulo

Quando una modifica richiede tempo e coinvolge più schede, l’utente deve sapere se il salvataggio è riuscito, dove si trova il primo errore e se qualcun altro ha già modificato il record. Alla pressione di «Salva», il pulsante indica l’attesa. In caso di successo compare «Salvato» in un angolo. In caso di errore mostra un riepilogo sopra il modulo, un messaggio accanto al campo e un contatore sulla scheda. Per una modifica concorrente offri due risposte nell’avviso.

## Esempio

Scegliere una risposta server e selezionare Salva. Con tre errori, lo stato attivo passa al riepilogo. Vai al primo errore apre la scheda pertinente e concentra il campo.

:::example {id="recipes/save-and-errors/overview" label="Articolo di notizie" preview=sandbox log="sf-alert-action sf-tabs-change sf-notification" log_console=true log_open=false}
:::

## Quando usarla

| Situazione | Cosa usare |
|:---|:---|
| L’utente invia il record con Salva | Questa ricetta |
| Molti campi sono distribuiti su schede | Questa ricetta con errore conta sulle schede |
| Due utenti possono modificare il record contemporaneamente | Questa ricetta con una notifica di conflitto |

Utilizzare un altro modello quando:

- Un’impostazione si applica immediatamente, ad esempio un interruttore o un aspetto della tabella. Non è necessario alcun messaggio salvato.
- Il modulo ha un campo, ad esempio ricerca o abbonamento. Mostra l’errore accanto al campo e omette il riepilogo.
- Molti passaggi devono essere completati in ordine. Utilizzare una procedura guidata con [passi](/it/smart/navigation/steps/).

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Riepilogo sopra il modulo con il conteggio degli errori e un collegamento al primo errore, mostrato per due o più errori | [Avviso](/it/smart/feedback/alert/) | `status="error"`, `action-text="Vai al primo errore"`. Spostare la messa a fuoco al riepilogo. |
| Contare gli errori su ogni scheda | [Tabelle](/it/smart/navigation/tabs/) | `items[].errors` e `goToError()` |
| Bordo rosso e testo di errore sotto il campo | [Campo testo](/it/smart/forms/inputs/) | `invalid`, `error-message` |
| Save rimane disponibile e mostra i progressi durante la presentazione | [Pulsante](/it/smart/actions/buttons/) | `loading` |
| Cancella, separato da un intervallo di 8 | [Pulsante](/it/smart/actions/buttons/) | `appearance="ghost"`, `scheme="on-surface"` |
| Modifiche non salvate sotto i pulsanti | Linea di stato della pagina | `text-1/2 color-on-surface-variant` |
| La risposta del server corretta viene disattivata automaticamente. Un errore di salvataggio rimane fino a quando non viene respinto. | [`SF.notify`](/it/guide/functions/actions/notify/) | `status`, `title`, `action`. Per errori, utilizzare `duration: 0`. |
| Avviso di conflitto sopra il modulo con due risposte | [Avviso](/it/smart/feedback/alert/) | `status="warning"`, Visualizza la loro versione in `action-text` e Salva miniera in `secondary-action-text` |

## Stati

:::example {id="recipes/save-and-errors/states" label="Salvare gli stati" preview=sandbox}
:::

Aprire un nuovo record con campi vuoti. Mostra gli errori solo dopo il primo salvataggio, consentendo all’utente di digitare prima della convalida.

## Sul telefono

Usa una colonna, schede ugualmente larghe e pulsanti in una singola riga sotto il modulo. Apri l’esempio a schermo intero e seleziona la larghezza del telefono.

:::example {id="recipes/save-and-errors/phone" label="Telefono" preview=sandbox}
:::

## Densità

Impostare `data-sf-density="compact"` sulla radice di un modulo di registrazione amministratore. Campi, schede e pulsanti si spostano tutti verso il basso passo di una dimensione.

:::example {id="recipes/save-and-errors/density" label="Densità" preview=sandbox}
:::

## Testi dell’interfaccia

| Situazione | Uso | Evitare |
|:---|:---|:---|
| Successo | «Salvato» | «I dati sono stati salvati con successo!» |
| Sintesi | «Non salvato: 3 errori» · «Vai al primo errore» | «Forma completata in modo errato» |
| Campo | «Usa solo lettere, numeri e trattini latini». | «Formato non valido» |
| Modifica contemporanea | Anna ha modificato questo record alle 14:32. · «Vedi la loro versione» · «Salva il mio» | «Conflitto di versione (409)» |
| Nessuna connessione | «Non salvato: nessuna connessione. Le tue modifiche sono ancora nella forma». · «Riprova» | «Errore di rete» |

## Accessibilità

- Dopo un salvataggio non riuscito, mettere a fuoco il riepilogo per due o più errori o il campo non valido per un singolo errore.
- Contrassegnare i campi non validi e collegare ogni messaggio di errore al suo campo in modo che i lettori di schermo li annuncino insieme.
- Includere il conteggio degli errori nel nome accessibile di una scheda, ad esempio «Ricerca, 2 errori».
- Un pulsante occupato annuncia che il lavoro è in corso. Le presse ripetute non inviano alcuna richiesta aggiuntiva.
- Ordine della tastiera: campi sulla scheda, Salva, quindi Annulla. Spostamento sinistro e destro tra le schede.

## Indicazioni pratiche

- **Mantieni abilitato Save.** L’input non valido visualizza il riepilogo e porta al primo errore in modo che l’utente possa trovare il problema.
- **Metti gli errori di convalida accanto ai loro campi.** Prenota un brindisi per una richiesta di salvataggio che non può raggiungere il server.
- ** Consenti all’utente di risolvere le modifiche simultanee.** Offrire di visualizzare l’altra versione o salvare la propria.

## Blocco per l’IA

```html
<!-- Ricetta «Salvataggio ed errori del modulo» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Per «Salva» usa sf-button. Mantienilo abilitato e imposta loading durante la richiesta. Non usare disabled.
2. Al successo chiama SF.notify({status: 'success', title: 'Salvato'}) e lascia che la notifica si chiuda automaticamente.
3. Per gli errori di validazione del server imposta invalid e error-message sui campi e tabs.items[].errors sulle schede interessate. Con almeno due errori mostra sopra il modulo sf-alert status="error" con «Salvataggio non riuscito: N errori» e action-text="Vai al primo errore". Collega l’azione a tabs.goToError() e focalizza il riepilogo. Per un errore solo focalizza direttamente il campo.
4. Se la connessione fallisce o mancano i permessi, chiama SF.notify({status: 'error', duration: 0, action: {label: 'Riprova'}}). Conserva le modifiche e mostra «Ci sono modifiche non salvate» sotto i pulsanti.
5. Se qualcun altro ha modificato il record, mostra sopra il modulo sf-alert status="warning" con «<nome> ha modificato il record alle <ora>», action-text="Vedi la sua versione" e secondary-action-text="Salva la mia".
6. Posiziona «Annulla» dopo «Salva» con una distanza di 8 px. Usa appearance="ghost" e scheme="on-surface". -->
<div id="summary"></div>
<sf-tabs id="tabs" aria-label="Registra sezioni" items='[{"id":"main","label":"Generale"},{"id":"seo","label":"Cerca"}]'>
  <div slot="panel-0"><sf-input id="slug" name="slug" label="Indirizzo pagina" required></sf-input></div>
  <div slot="panel-1"><sf-input id="seo-desc" name="seo-desc" label="Descrizione della ricerca" required></sf-input></div>
</sf-tabs>
<div class="flex flex-wrap gap-1/3 m-top-2">
  <sf-button id="save" text="Salva"></sf-button>
  <sf-button appearance="ghost" scheme="on-surface" text="Annulla"></sf-button>
</div>
<script type="module">
  const save = document.querySelector('#save');
  const tabs = document.querySelector('#tabs');
  save.addEventListener('click', async () => {
    save.setAttribute('loading', '');
    try {
      const answer = await fetch('/api/news/1', {method: 'PUT', body: new FormData()});
      if (answer.ok) return SF.notify({status: 'success', title: 'Salvato'});
      const {errors} = await answer.json(); // [{field, tab, message}]
      errors.forEach(({field, message}) => {
        const input = document.querySelector('#' + field);
        input.setAttribute('invalid', '');
        input.setAttribute('error-message', message);
      });
      tabs.items = tabs.items.map((tab) => ({...tab, errors: errors.filter((e) => e.tab === tab.id).length || undefined}));
      if (errors.length > 1) {
        const alert = document.createElement('sf-alert');
        alert.setAttribute('status', 'error');
        alert.setAttribute('heading', `Salvataggio non riuscito: ${errors.length} errori`);
        alert.setAttribute('action-text', 'Vai al primo errore');
        alert.addEventListener('sf-alert-action', () => tabs.goToError());
        document.querySelector('#summary').replaceChildren(alert);
        const focusBox = () => {
          const box = alert.querySelector('.sf-alert'); // Il componente genera la struttura in modo asincrono.
          if (!box) return requestAnimationFrame(focusBox);
          box.tabIndex = -1;
          box.focus();
        };
        focusBox();
      }
    } catch {
      SF.notify({status: 'error', title: 'Salvataggio non riuscito: connessione persa', text: 'Le modifiche sono ancora nel modulo.', duration: 0});
    } finally {
      save.removeAttribute('loading');
    }
  });
</script>
```

## Dove si usa

- Larena registra moduli per notizie, prodotti e pagine.
- Dettagli del record SIMAI Pro.
- Redazioni e-mail e invio.

## Considerazioni

Montare i campi, le schede e l’avviso come nell’esempio. La pagina fornisce il riepilogo degli errori, la gestione della messa a fuoco e le modifiche non salvate.

## Vedi anche

- [Scegliere un messaggio](/it/recipes/notify/which-message/)
- [Dettagli della registrazione](/it/recipes/edit/record-card/)
- [Tabelle](/it/smart/navigation/tabs/), [Campo testo](/it/smart/forms/inputs/), [Avviso](/it/smart/feedback/alert/)
