---
title: "Quale messaggio scegliere"
description: "Scegli il posto giusto per un messaggio in base a ciò che è successo: una barra di avviso, un avviso in linea, un brindisi, un centro di notifica o un prompt di conferma."
---

# Quale messaggio scegliere

Un messaggio deve chiarire cosa è successo e cosa può fare l’utente. Scegli dove mostrarlo in base al suo ambito: l’intero prodotto, la pagina, l’azione appena eseguita, la cronologia o una decisione da prendere. Una barra globale per un errore di salvataggio allarma inutilmente; una notifica che scompare può far passare inosservato un disco pieno.

## Esempio

Scegli un evento per vedere a che punto appartiene il suo messaggio. «Registra salvato» e «Nessuna connessione» mostrano un brindisi in un angolo della finestra.

:::example {id="recipes/which-message/overview" label="Cosa è successo" preview=sandbox log="sf-alert-bar-navigate sf-alert-action sf-confirm-answer sf-list-open sf-notification" log_console=true log_open=false}
:::

## Quando usarla

| Cosa è successo | Posizionamento | Componente | Quando scompare |
|:---|:---|:---|:---|
| Una condizione a livello di prodotto ha bisogno di azione: spazio su disco, una licenza in scadenza o un sito non rispondente | Barra sopra l’intestazione | [Barra di avviso](/it/smart/feedback/alert-bar/) | Quando la condizione viene cancellata. Gli errori possono essere minimizzati solo. |
| Condizione di una pagina o di una sezione: modalità di sola lettura, record nascosti da un filtro o accesso parziale | Inizio della pagina o sezione | [Avviso](/it/smart/feedback/alert/) | Quando la condizione si risolve |
| Risultato dell’azione: salvato, inviato o non riuscito a causa di un problema di connessione | Impilato in un angolo della finestra | [`SF.notify`](/it/guide/functions/actions/notify/) visualizza una [toast](/it/smart/feedback/toast/) | Il successo scompare automaticamente. Elimina un errore con il suo pulsante di chiusura. |
| Errori del campo modulo dopo Salva | Riepilogo sopra la forma e il testo accanto a ciascun campo | [Avviso](/it/smart/feedback/alert/) e [campo](/it/smart/forms/inputs/) | Quando gli errori vengono corretti |
| Storia degli eventi e chi ha eseguito ogni azione | Menu amministratore | Centro notifiche Larena | Conservato nella storia |
| È necessaria una decisione: eliminare, sovrascrivere o lasciare senza salvare | Accanto al pulsante o in una finestra di dialogo | [Conferma](/it/smart/actions/confirm/) | Dopo che l’utente risponde |

Distinzioni comuni:

- Utilizzare il feedback locale per un’azione pulsante. Mostrando «Salvato» sopra l’intero prodotto gli dà un’indebita prominenza.
- Mostra gli errori di campo accanto ai campi pertinenti e in un riepilogo sopra il modulo. Riserva un brindisi per un salvataggio non riuscito perché il server era irraggiungibile o l’accesso è stato negato.
- Per la cancellazione reversibile del proprio articolo, offri Annulla senza chiedere conferma. Vedi [Cancellazione](/it/recipes/remove/delete/).
- Per una callout all'interno di un articolo, utilizzare un avviso `info` delineato senza pulsanti.

## Componenti

I componenti del messaggio condividono queste convenzioni:

| Parte | Convenzione condivisa | Configurazione |
|:---|:---|:---|
| Stato trasmesso in parole e colore | Stesso vocabolario in tutto | `status`: `neutral`, `info`, `success`, `warning`, `error` |
| Pulsante primario tonale grigio e pulsante secondario sottomesso | Una coppia coerente di stili di pulsante | `action-text`, `secondary-action-text` |
| Azioni accanto al testo, spostandosi sotto di esso a larghezze strette | Una regola di layout | `actions-layout="auto"` oppure `"under"` |
| Prenota il link inline per «Impara di più» | Un luogo | In `supporting-text` |
| Altezza del pulsante coerente | Altezza bassa nella barra di avviso | Automatico |

## Stati

Ogni stato in questa ricetta è rappresentato dal messaggio nella sua posizione appropriata.

:::example {id="recipes/which-message/states" label="Stati" preview=sandbox}
:::

## Sul telefono

Su schermi stretti, i pulsanti si muovono sotto il testo e si allineano con l’inizio. Apri l’esempio a schermo intero e seleziona una finestra del telefono.

:::example {id="recipes/which-message/phone" label="Telefono" preview=sandbox}
:::

## Densità

Nell'interfaccia di amministrazione, impostare `data-sf-density="compact"` sulla radice per ridurre il testo del messaggio, l'imbottitura e i pulsanti di un passaggio.

:::example {id="recipes/which-message/density" label="Densità" preview=sandbox}
:::

## Scrivere il messaggio

- **Intestazione:** dire cosa è successo, ad esempio «Record salvato» o «Disco pieno al 98%».
- **Supporto del testo:**spiegare l’impatto e cosa fare, ad esempio «I siti smetteranno di salvare i file».
- **Tasto: ** utilizzare un verbo d’azione come «Riprova», «Annulla» o «Libera spazio».
- Tenere i segni di esclamazione e i codici di errore fuori dall’intestazione. Se il supporto ha bisogno di un codice, includerlo nel testo di supporto.

## Accessibilità

- La regione di notifica della pagina condivisa annuncia immediatamente i brindisi di errore e altri brindisi educatamente. Il timer si ferma mentre il puntatore o la tastiera si concentrano sul brindisi.
- La barra di avviso è una regione denominata «Notifiche importanti». Rimane in silenzio sul carico iniziale e annuncia nuovi messaggi.
- Un avviso in linea lascia la messa a fuoco sul posto. I suoi pulsanti sono controlli nativi raggiungibili con Tab.
- Dopo un salvataggio non riuscito, spostare lo stato attivo sul riepilogo degli errori sopra il modulo. «Vai al primo errore» concentra il primo campo non valido.
- In un prompt di conferma, mettere a fuoco la risposta sicura. Esc annulla e Enter non elimina.

## Indicazioni pratiche

- **Dare a ciascun risultato una posizione.** Mostra «Salvato» una volta, sia in un brindisi o in un avviso in linea.
- ** Tenere gli errori di modulo accanto ai campi.** Un brindisi generico «Form non valido» può scomparire prima che l’utente trovi il campo.
- **Prenota la barra di avviso per lo stato a livello di prodotto.** Utilizza il feedback locale per i risultati delle azioni.

## Blocco per l’IA

```html
<!-- Ricetta «Quale messaggio scegliere» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Per una condizione che interessa l’intero prodotto e richiede un intervento, mostra sf-alert-bar sopra l’intestazione finché persiste la causa.
2. Per una condizione limitata alla pagina o alla sezione, metti sf-alert all’inizio e rimuovilo quando il problema si risolve.
3. Per l’esito di un’azione usa SF.notify({status, title, text, action}). Lascia che i messaggi di successo si chiudano automaticamente; per gli errori usa duration: 0.
4. Per errori nei campi usa sf-alert status="error" sopra il modulo con un riepilogo («Salvataggio non riuscito: N errori») e «Vai al primo errore». Imposta invalid e error-message sui campi. Usa SF.notify soltanto se il salvataggio fallisce per connessione o permessi.
5. Conserva la cronologia nel centro notifiche del prodotto ed evita di sovrapporre notifiche temporanee.
6. Per una decisione usa sf-confirm. Per un’azione distruttiva imposta status="danger" e destructive e lascia il focus su «Annulla». Per un’azione personale reversibile procedi subito e offri «Annulla».
7. Descrivi nel titolo cosa è successo, con un verbo sul pulsante. Ometti punti esclamativi e codici dal titolo. -->
<sf-alert status="warning" heading="La sezione Catalogo è di sola lettura"
  supporting-text="I prodotti vengono spostati in un nuovo magazzino. L’editing dovrebbe riprendere intorno alle 15:00."></sf-alert>
<sf-confirm status="danger" destructive appearance="card" question="Eliminare la sezione Promozioni?"
  consequence="Questo eliminerà definitivamente tutti i 24 record nella sezione." accept-text="Elimina sezione" decline-text="Annulla"></sf-confirm>
<script type="module">
  async function save(record) {
    try {
      const answer = await fetch('/api/news/1', {method: 'PUT', body: JSON.stringify(record)});
      if (answer.ok) SF.notify({status: 'success', title: 'Record salvato'});
      else showSummary(await answer.json()); // Riepilogo sopra il modulo ed errori accanto ai campi.
    } catch {
      SF.notify({status: 'error', title: 'Salvataggio non riuscito: connessione persa', text: 'Le modifiche sono ancora nel modulo.', duration: 0,
        action: {label: 'Riprova', onSelect: () => save(record)}});
    }
  }
</script>
```

## Dove si usa

In tutta l’interfaccia di amministrazione di Larena, pannello server SIMAI Pro, posta, portale e siti dei clienti.

## Vedi anche

- [Barra di avviso del sistema](/it/recipes/notify/system-bar/)
- [Salvataggio e errori di forma](/it/recipes/edit/save-and-errors/)
- [Cancellazione](/it/recipes/remove/delete/)
- [Notifiche con `SF.notify`](/it/guide/functions/actions/notify/)
