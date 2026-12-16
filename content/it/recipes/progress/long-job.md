---
title: "Operazione di lunga durata"
description: "Mostrare il lavoro completato, il tempo rimanente, mettere in pausa e annullare azioni, errori e un report finale."
---

# Operazione di lunga durata

Importazioni, backup, creazione di siti, compilazioni e invii possono richiedere minuti o ore. Mostra che il processo sta avanzando e quanto resta. Permetti di uscire e tornare alla pagina e di sospendere il lavoro solo se il server lo consente. Alla fine distingui il successo dal completamento con errori: presenta subito i primi problemi e collega il report completo.

## Esempio

Scegli uno scenario. I pulsanti della scheda funzionano e la pagina risponde come farebbe un server. Pausa sospende il lavoro, Minimizza sposta l’avanzamento su un pannello angolari e Annulla interrompe il lavoro.

:::example {id="recipes/long-job/overview" label="Importazione prodotto" preview=sandbox log="sf-progress-run-pause sf-progress-run-resume sf-progress-run-cancel sf-progress-run-minimize sf-progress-run-expand sf-progress-run-retry sf-progress-run-close sf-progress-run-report" log_console=true log_open=false}
:::

## Quando usarla

| Scenario | Uso |
|:---|:---|
| Server di lavoro che dura secondi a ore, con passaggi o un conteggio «N di M» | Utilizzare [Progresso dell’operazione](/it/smart/feedback/progress-run/) nella pagina di lavoro, come in questa ricetta. |
| L’utente lascia la pagina del lavoro mentre il lavoro continua | Minimizza il progresso verso un pannello nell’angolo (`look="notice"`). Un brindisi nomina il lavoro quando finisce. |
| Più lavori in una tabella, ad esempio backup o mailing | Uso `look="row"` in una cella da tavolo per una barra sottile e «62% · 3 min. |
| Il lavoro influisce sull’intero prodotto, come la manutenzione o un aggiornamento | Visualizza anche un [barra sopra l’intestazione](/it/smart/feedback/alert-bar/) con un pulsante Dettagli. |
| La quantità di lavoro è ancora sconosciuta | Omettere `total` per una barra indeterminata. La stessa barra si riempie una volta che il totale è noto. |

Utilizzare un altro modello nei seguenti casi:

- Per i caricamenti con progresso per file noto, vedere [Carica file con avanzamento](/it/recipes/progress/file-upload-progress/).
- Per i passaggi che l'utente completa in ordine, vedere [Passi](/it/smart/navigation/steps/).
- Per le attività che l'utente può completare in qualsiasi ordine, vedere [Come iniziare checklist](/it/recipes/progress/onboarding-checklist/).
- Per un risultato che richiede un paio di minuti senza passaggi visibili, utilizzare lo stato di elaborazione da [Stato vuoto e prima azione](/it/recipes/progress/empty-state/).
- Per un'azione del pulsante della durata di uno o tre secondi, impostare lo stato `loading` del pulsante.

Evitare una finestra di dialogo di blocco, una percentuale da sola senza «N di M» o icone di stato extra accanto alla scheda. Il componente di avanzamento spiega già cosa sta succedendo.

## Stati

Utilizza lo stesso componente per ogni stato. Il server rende la scheda con i suoi passaggi e pulsanti immediatamente, riservando la sua altezza finale senza un segnaposto di caricamento separato.

:::example {id="recipes/long-job/states" label="Stati" preview=sandbox}
:::

Disattivare Pausa e Annulla in modalità offline perché i loro comandi non possono raggiungere il server. Mantenere gli ultimi progressi noti sullo schermo e spiegare cosa controllare sopra di esso.

## Sul telefono

La scheda riempie la colonna. I pulsanti si avvolgono in una riga sotto l’avanzamento. Sui telefoni, il pannello angolari si sposta verso il basso e prende quasi l’intera larghezza. Avvolgere i nomi dei file come parole intere. Apri lo schermo intero dell’esempio e seleziona una finestra del telefono.

:::example {id="recipes/long-job/phone" label="Telefono" preview=sandbox}
:::

## Densità

Utilizzare la densità compatta in un'interfaccia di amministrazione. L'impostazione `data-sf-density="compact"` sulla radice dello schermo riduce il testo, le righe dei passaggi e la spaziatura di un passaggio. L'esempio mostra la densità regolare a sinistra e la densità compatta a destra.

:::example {id="recipes/long-job/density" label="Densità" preview=sandbox}
:::

## Messaggi

| Posizione | Uso | Evitare |
|:---|:---|:---|
| Denominazione | Nomina il lavoro e il suo soggetto: «Importare prodotti da November_prices.xlsx« o «Backup di shop.test» | «Operazione», «Attività 4812» o «Aspetta» |
| Avanzamento | «4.812 di 12.000 prodotti · 40%» e «Circa 6 minuti rimanenti» | «40%» da solo o «5 min 47 sec rimanenti» |
| Fallimento parziale | «18 righe non potevano essere importate. Correggile e riprova le righe fallite». | «Completato con successo» quando alcuni elementi non sono riusciti |
| Fallimento | Dare il motivo e un passo successivo: «Spazio su disco insufficiente. Liberare fino a 2 GB e riprovare.» | Error 500 o qualcosa è andato storto |
| Messaggio di completamento | Nomina il lavoro: «Importazione del prodotto completata con errori». | «Fatto» |

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Titolo e didascalia | [Progresso dell’operazione](/it/smart/feedback/progress-run/) | `label` chiama il lavoro in termini familiari, `caption` dà la posizione e l'ora e `heading-level` imposta il suo livello nella struttura della pagina. |
| Bar, «N di M · %» e tempo approssimativo rimanente | [Progresso dell’operazione](/it/smart/feedback/progress-run/) | `value`, `total`, `unit` (forme separate da `\|`) e `remaining` in millisecondi o stimate dalla velocità di elaborazione |
| Contatori in una sola riga | [Progresso dell’operazione](/it/smart/feedback/progress-run/) | `counters` proprietà: `{id, label, value, status, zero}` |
| Passo e passo log | [Progresso dell’operazione](/it/smart/feedback/progress-run/) | Proprietà `steps` e metodo `step({id, state, value})`. Aggiungi voci di registro con `chunk({text, step})`. |
| Sospendere, annullare e ridurre al minimo | [Progresso dell’operazione](/it/smart/feedback/progress-run/) | Utilizzare `pausable` solo quando il server può mettere in pausa. Impostare `cancelable` e `minimizable` come appropriato. |
| Risultato con risultati, primi errori e report | [Progresso dell’operazione](/it/smart/feedback/progress-run/) | `run-state`, `result-text`, `errors`, `errors-total`, `retryable`, `hideable` e l'evento `sf-progress-run-report` |
| Pannello angolare | Comportamento della pagina | Posizionare `look="notice"` in un contenitore vicino al bordo della finestra. Ridurre al minimo ed espandere la presentazione. |
| Messaggio di completamento | [`SF.notify`](/it/guide/functions/actions/notify/) | Imposta `status` in base al risultato. Il successo viene eliminato automaticamente. I guasti parziali e gli errori rimangono visibili fino a quando non vengono eliminati. |

La pagina assembla il pannello nell’angolo. Il prodotto sceglie la sua posizione, l’ombra e come impilare diversi lavori.

## Accessibilità

- La scheda è una regione denominata da `label`. La sua intestazione utilizza `heading-level` e appare nel contorno della pagina.
- Denomina la barra di avanzamento dopo il lavoro. Annuncia «pausa» durante una pausa. Omette il valore di avanzamento fino a quando il totale è noto.
- Annuncia modifiche di stato come in pausa, complete, complete di errori e fallite attraverso una regione live di proprietà della pagina educata (`role="status"`), come nell'esempio. Evitare di annunciare ogni aggiornamento percentuale.
- Rendi disponibile il log step su richiesta senza annunciarne automaticamente le voci.
- Ordine della tastiera: voce → Pausa → Annulla → Minimizza → Dopo Minimizzare, la pagina si sposta per espandere il pannello degli angoli.
- Identifica gli stati con parole e colore. Usa il colore di avvertimento per guasti parziali e verde solo per il pieno successo.

## Linee guida

:::example {id="recipes/long-job/do-dont" label="Linee guida"}
:::

- **Segnala il risultato effettivo.** Per errori parziali, mostra un avviso, il numero di errori, i primi errori e Riprova gli elementi non riusciti.
- **Pausa offerta solo quando supportata.** Il pulsante deve mettere in pausa il lavoro sul server.
- **Lasciare che l’utente se ne vada.** Mantenere il lavoro in esecuzione mentre il pannello è ridotto al minimo o l’utente visita un’altra pagina. Evitare di bloccare l’interfaccia con una finestra di dialogo.

## Blocco per l’IA

Copia l’intero blocco per il markup di avanzamento e le regole per il suo assemblaggio.

```html
<!-- Ricetta «Operazione di lunga durata» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Usa sf-progress-run nella pagina del processo sul server. In label nomina il lavoro con le parole dell’utente e in caption indica luogo e ora.
2. Esprimi value e total nelle unità del lavoro. Separa con «|» le forme di unit. Imposta remaining in millisecondi o ricavalo dalla velocità. Senza un totale noto ometti total: la stessa barra passa da indeterminata a determinata.
3. Imposta steps con voci {id, title, state: waiting|running|done|failed|skipped}. Aggiorna una fase con step({id, state, value}).
4. Usa pausable solo se il server può sospendere il lavoro. Attiva cancelable e minimizable dove appropriato. Gli eventi sf-progress-run-pause, sf-progress-run-resume e sf-progress-run-cancel sono richieste: la pagina imposta run-state.
5. Per il run-state finale usa done, partial, failed o cancelled. Per un esito parziale usa partial con errors (i primi cinque errori), errors-total e retryable.
6. Su sf-progress-run-minimize la pagina mostra look="notice" in un proprio pannello nell’angolo. Su sf-progress-run-expand ripristina la vista completa. Il pannello è gestito dalla pagina.
7. Se l’utente ha lasciato la pagina del lavoro, al termine chiama SF.notify con il nome dell’operazione. La notifica di successo scompare automaticamente; gli esiti parziali e gli errori rimangono fino alla chiusura.
8. Annuncia i cambiamenti di stato in un’area role="status" della pagina. Nel pannello amministrativo usa data-sf-density="compact". -->
<div data-sf-density="compact">
  <sf-progress-run id="import-run" label="Importazione di prodotti da November_prices.xlsx" caption="Catalogo elettronico · Iniziato alle 14:02"
    value="4812" total="12000" unit="prodotto|prodotti|prodotti" cancelable pausable minimizable retryable hideable>
    <script type="application/json" data-sf-settings>
      {"steps": [
        {"id": "read", "title": "File di lettura", "state": "done", "duration": 8200},
        {"id": "write", "title": "Salvataggio prodotti", "state": "running"},
        {"id": "images", "title": "Immagini", "state": "waiting"}
      ],
      "counters": [
        {"id": "added", "label": "Aggiunto", "value": 3610},
        {"id": "updated", "label": "Aggiornato", "value": 1202},
        {"id": "errors", "label": "{n} errore|{n} errori|{n} errori", "value": 0, "status": "error", "zero": "nessun errore"}
      ]}
    </script>
  </sf-progress-run>
  <p class="sr-only" role="status" id="import-live"></p>
</div>
<script type="module">
  const run = document.querySelector('#import-run');
  const live = document.querySelector('#import-live');
  run.addEventListener('sf-progress-run-pause', async () => { await api.pause(); run.setAttribute('run-state', 'paused'); live.textContent = 'Importazione sospesa'; });
  run.addEventListener('sf-progress-run-resume', async () => { await api.resume(); run.setAttribute('run-state', 'running'); });
  run.addEventListener('sf-progress-run-cancel', async () => { await api.cancel(); run.setAttribute('run-state', 'cancelled'); });
  run.addEventListener('sf-progress-run-minimize', () => run.setAttribute('look', 'notice')); // La pagina lo sposta in un pannello nell’angolo.
  run.addEventListener('sf-progress-run-expand', () => run.setAttribute('look', 'full'));
  api.onProgress((p) => { run.setAttribute('value', String(p.done)); run.step({id: 'write', state: 'running', value: p.done, total: p.total}); });
</script>
```

## Dove si usa

| Prodotto | Schermata |
|:---|:---|
| Larena admin | Importazione, backup, aggiornamenti di prodotto |
| Docara | Creazione documentazione |
| SIMAI Pro Mail | Mailing |
| Pannello di controllo del server | Creazione del sito |

## Note di implementazione

La pagina assembla il pannello nell’angolo dai componenti esistenti.

## Vedi anche

- [Progresso dell’operazione](/it/smart/feedback/progress-run/) per tutte le impostazioni dei componenti.
- [Carica file con avanzamento](/it/recipes/progress/file-upload-progress/) per i trasferimenti di file.
- [Come iniziare checklist](/it/recipes/progress/onboarding-checklist/) per le attività che gli utenti possono completare in qualsiasi ordine.
- [Barra sopra l’intestazione](/it/smart/feedback/alert-bar/) per il lavoro che interessa l'intero prodotto.
