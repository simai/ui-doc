---
title: "Procedura guidata"
description: "Accompagna l’utente in una sequenza di operazioni con un indicatore di avanzamento, un modulo o un’azione per passaggio e una sola riga di pulsanti."
---

# Procedura guidata

:badge[sf-wizard]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2} :badge[sf-wizard-step]{variant=outline scheme=on-surface size=1/2} :badge[1.0.8]{variant=outline scheme=on-surface size=1/2}

Una procedura guidata serve per un’attività occasionale in cui l’applicazione può lavorare fra un passaggio e il successivo: prima configurazione del server, installazione, importazione CSV o creazione di un sito. `sf-wizard` mostra avanzamento, titolo e descrizione del passaggio, contenuto e pulsanti. Ogni `sf-wizard-step` contiene solo ciò che serve in quel passaggio, ad esempio campi, un’immagine, uno stato o l’elenco delle modifiche proposte.

L’applicazione gestisce il processo. Lo stato di ogni passaggio è nei suoi attributi; `value` contiene le risposte. La procedura emette eventi per la navigazione e le azioni. Per operazioni che proseguono senza intervento dell’utente vedi [Avanzamento di un’attività](/it/smart/feedback/progress-run/). Per un semplice indicatore vedi [Passaggi](/it/smart/navigation/steps/).

## Esempio

:::example {id="smart-components/wizard/overview" label="Creare un sito: modulo, modello, riepilogo e risultato" preview=sandbox log="sf-wizard-change sf-wizard-submit sf-wizard-completed" log_console=true log_open=false}
:::

## Markup

```html
<sf-wizard heading="Nuovo sito">
  <sf-wizard-step name="name" label="Nome" type="form"
    description="Il nome compare nel pannello e nei titoli delle pagine.">
    <form>
      <sf-input name="title" label="Nome del sito" required></sf-input>
    </form>
  </sf-wizard-step>
  <sf-wizard-step name="template" label="Template" type="info">
    <p>Il modello Negozio include catalogo, carrello e completamento dell’ordine.</p>
  </sf-wizard-step>
  <sf-wizard-step name="done" label="Fine" type="result">
    <p>Sito creato.</p>
  </sf-wizard-step>
</sf-wizard>
```

Attributi di ogni passaggio:

| Attributo di `sf-wizard-step` | Funzione |
|:---|:---|
| `name` | Chiave del passaggio usata in `current`, negli eventi e in `value`. Se omessa vale `step-1`, `step-2` e così via. |
| `label` | Nome breve nell’indicatore di avanzamento. |
| `heading` | Titolo sopra il contenuto. Se omesso usa `label`. |
| `description` | Una o due frasi sotto il titolo spiegano lo scopo del passaggio. |
| `type` | Tipo del passaggio: informazione, modulo, azione, riepilogo o risultato. |
| `optional` | Consente di saltare il passaggio. |
| `href` | URL del passaggio in modalità `pages`. |
| `action-text` | Etichetta personalizzata per l’azione principale. |
| `message` | Breve messaggio con l’esito dell’azione. |
| `state` | `done`, `skipped`, `running` o `error`; vuoto significa da iniziare. |

Titolo, descrizione, avanzamento, risultato e pulsanti sono generati dagli attributi. Nel corpo inserisci soltanto il contenuto specifico del passaggio. Se occorre consultare un’altra sezione, apri una finestra sopra la procedura oppure fornisci un collegamento con un percorso di ritorno.

Tipi di passaggio e pulsante principale:

| `type` | Comportamento | Pulsante principale |
|:---|:---|:---|
| `info` | Mostra testo o immagini. | Avanti |
| `form` | Convalida i campi, mostra gli errori e salva il passaggio. | Avanti |
| `action` | Esegue un’operazione asincrona. | Esegui, attesa, poi Avanti o Riprova |
| `review` | Riepiloga le risposte e permette di modificarle. | Applica |
| `result` | Mostra l’esito e la destinazione successiva, senza Indietro. | Fine |

Nell’ultimo passaggio il pulsante principale conclude la procedura, indipendentemente dal tipo. Con `action-text` scegli un verbo specifico, ad esempio «Emetti certificato» o «Importa». Dopo l’azione, «Riprova» e «Avanti» conservano le proprie etichette.

Per il riepilogo, costruisci un elenco `ul.sf-wizard-plan` con una riga per modifica. A sinistra mostra il valore corrente e quello proposto; a destra inserisci un pulsante «Modifica» (`sf-button` con `data-wizard-step`). Separa le righe con una linea sottile, come nella demo.

## Varianti

### Indicatore di avanzamento

Con `progress="auto"` fino a sette passaggi compaiono in una riga sopra il contenuto, se lo spazio lo consente. Se sono più numerosi o la riga non entra, compaiono il conteggio (ad esempio «Passaggio 4 di 12»), una barra e il pulsante per aprire l’elenco completo. Il componente misura la propria larghezza e ripristina la riga quando lo spazio torna sufficiente. Con `progress="row"` la riga è fissa e scorre orizzontalmente se necessario. `count` forza il conteggio. Con `column` i passaggi occupano una colonna da 40rem di larghezza della procedura; al di sotto compare un’intestazione compatta con passaggio corrente e barra.

:::example {id="smart-components/wizard/count" label="Dodici passaggi con conteggio, barra ed elenco" preview=sandbox}
:::

`navigation` controlla quali passaggi si possono scegliere nell’indicatore. Il valore predefinito `linear` consente di arrivare fino al primo passaggio ancora da completare o saltare. `free` consente qualsiasi passaggio; `visited` solo quello corrente e quelli già visitati. Avanti e Indietro seguono sempre la sequenza. Anche un elemento con `data-wizard-step="nome"` rispetta queste regole.

### Posizionamento

`place` • predefinito `inline` • [attributi](#attributi)

- `inline` inserisce la procedura nella pagina. Avanti convalida i campi ed emette `sf-wizard-submit`. Se l’evento non viene annullato, il passaggio è completato e si apre il successivo.
- `modal` apre una finestra da 36rem, oppure 48rem con la colonna dei passaggi. Su telefono occupa tutto lo schermo. Si apre con uno dei controlli indicati in `for` o con `open()`. Alla fine si chiude ed emette `sf-wizard-completed`.
- `drawer` apre nello stesso modo un pannello da 30rem sul lato finale. È adatto a un percorso breve di due-quattro passaggi dentro un record.
- `pages` usa [una pagina per passaggio](#una-pagina-per-passaggio) e non conserva dati nel browser.

:::example {id="smart-components/wizard/modal" label="Importazione CSV in una finestra" preview=sandbox log="sf-wizard-open sf-wizard-close sf-wizard-completed" log_console=true log_open=false}
:::

## Stati

### Azione di un passaggio

Un passaggio può essere da iniziare, corrente, completato (`done`), saltato (`skipped`), in corso (`running`) o non riuscito (`error`). `current` identifica il passaggio visualizzato indipendentemente dallo stato. Nelle modalità in linea e modale la procedura assegna `done` o `skipped` all’avanzamento. Per le operazioni asincrone l’applicazione imposta `running`, poi `done` o `error`, ed eventualmente `message`.

Durante l’operazione compaiono un indicatore e il testo di `message` o `running-text`. Il corpo espone `aria-busy` e il pulsante principale segnala l’attesa e impedisce un secondo invio. Alla fine compare un messaggio di successo o errore. Nella demo il primo tentativo fallisce e il secondo riesce.

:::example {id="smart-components/wizard/action" label="Errore di importazione, nuovo tentativo e risultato" preview=sandbox log_console=true log_open=false}
:::

```js
wizard.addEventListener('sf-wizard-submit', async (event) => {
  if (event.detail.action !== 'run' && event.detail.action !== 'retry') return;
  event.preventDefault();               // l’applicazione esegue l’azione
  const step = wizard.querySelector('sf-wizard-step[name="run"]');
  step.setAttribute('state', 'running');
  try {
    await importContacts(event.detail.value);
    step.setAttribute('message', 'Aggiunti 124 contatti.');
    step.setAttribute('state', 'done');  // risultato e pulsante Avanti
  } catch (error) {
    step.setAttribute('message', error.message);
    step.setAttribute('state', 'error'); // errore e pulsante Riprova
  }
});
```

## Comportamento

### Convalida dei campi

Avanti usa la convalida nativa per `required`, `type`, `pattern`, `min`, `max` e i vincoli personalizzati. Ogni campo Framework non valido riceve `invalid` e un messaggio localizzato che chiede di compilarlo o di controllarne il valore. La procedura emette `sf-wizard-invalid`, resta nel passaggio e sposta il focus sul primo errore. Durante la correzione rimuove gli errori che ha impostato, conservando quelli del server. Invio in un campo equivale al pulsante principale.

### Pulsanti

Nel piè di pagina c’è una sola riga. Indietro sta all’inizio ed è assente nel primo passaggio e nel risultato. Segue Salta nei passaggi facoltativi; all’estremità opposta compare un unico pulsante principale. Sono tutti `sf-button`. Con puntatori poco precisi, come il tocco, pulsanti e voci dei passaggi offrono almeno 44 px di altezza.

In una finestra o un pannello più stretto di 30rem il piè di pagina resta in basso mentre il corpo scorre. Indietro e il pulsante principale si allineano ai due estremi. Conta la larghezza della procedura: anche una finestra stretta su un computer usa questa disposizione, mentre una da almeno 30rem mantiene quella abituale.

### Continuare più tardi e chiudere

Con `later` o `later-href` compare l’opzione per continuare più tardi. La sua attivazione emette `sf-wizard-close` con `reason: later`, passaggio corrente, stati e risposte. La finestra si chiude o il browser apre `later-href`. Anche ×, Esc e il clic sullo sfondo salvano la bozza prima di uscire, senza una richiesta di conferma.

Nelle modalità `inline`, `modal` e `drawer` il componente salva la bozza a ogni transizione e poco dopo una modifica. Contiene passaggio corrente, stati e risposte nelle [preferenze personali](/it/guide/smart-components/view-preferences/) sotto `sf-wizard/<key>`. La chiave viene da `remember`, altrimenti da `id`. Senza ID la bozza dura finché la pagina resta aperta. Alla riapertura il percorso riprende dallo stesso punto. Sotto i pulsanti è visibile l’ora di salvataggio. Completare la procedura elimina la bozza.

### Tutte le risposte in un valore

`value` contiene le risposte indicizzate per nome del passaggio e del campo.

```json
{"address": {"host": "panel.example.ru"}, "backups": {"keep": "7", "daily": "1"}}
```

La procedura raccoglie i campi con nome. Se più campi hanno lo stesso nome, restituisce un elenco. La proprietà `value` è di sola lettura e accompagna `change`, `submit`, `close` e `completed`. In modalità modale i passaggi si spostano nella finestra aperta: per trovarli usa un ID anziché `wizard.querySelector`.

## Utilizzo

### Una pagina per passaggio

Con `place="pages"` il server genera una pagina per ogni passaggio. Stampa `name`, `label`, `href` e `state` di tutti i passaggi, ma includi il contenuto soltanto per quello indicato in `current`.

```html
<sf-wizard place="pages" heading="Configurazione del server" current="protection" later-href="/" focus-title>
  <sf-wizard-step name="address" label="Indirizzo del pannello" href="/setup/address" state="done"></sf-wizard-step>
  <sf-wizard-step name="notify" label="Notifiche" href="/setup/notify" optional state="skipped"></sf-wizard-step>
  <sf-wizard-step name="protection" label="Sicurezza" type="action" href="/setup/protection"
    action-text="Emetti certificato" state="error"
    message="Let’s Encrypt non ha risposto: il dominio non punta ancora a questo server.">
    <form method="post" action="/setup/protection">…</form>
  </sf-wizard-step>
  <sf-wizard-step name="backups" label="Backup" href="/setup/backups"></sf-wizard-step>
</sf-wizard>
```

- Il pulsante principale è uno `sf-button` con `native-type="submit"`, `form` collegato al modulo, `name="wizard-action"` e un `value` fra `next`, `run`, `retry`, `apply` e `done`. Il browser invia il valore del pulsante attivato. Non vengono aggiunti campi nascosti. Usa `action-name` per cambiare il nome del parametro. Se il modulo non ha ID, il componente gliene assegna uno.
- Salta invia `skip` senza convalidare i campi.
- Indietro e l’indicatore usano gli `href` dei passaggi.
- Senza modulo si apre l’URL successivo o, nell’ultimo passaggio, `done-href`.
- Il server restituisce la procedura con errori nei campi (`invalid`, `error-message`), esito dell’azione (`state`, `message`) o passaggio successivo. Usa `focus-title` per portare il focus sul titolo.

Per evitare sfarfallii, il server genera struttura, avanzamento e pulsanti come markup statico con `data-sf-static`. Inserisci i passaggi una sola volta in un contenitore `data-sf-live`. Il componente li adotta nello stesso fotogramma in cui viene disegnato. Resta un solo modulo, con valori e messaggi del server. Vedi [Spazio riservato prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice).

## Accessibilità

- La procedura ha `role="region"`. Il nome deriva da `heading`, poi da `label`, altrimenti dal nome generico localizzato.
- Il passaggio corrente espone `aria-current="step"` nella riga e nell’elenco. I nomi accessibili includono lo stato.
- Dopo la navigazione il focus raggiunge il titolo del passaggio e una regione di stato annuncia, ad esempio, «Passaggio 3 di 6: Notifiche».
- Durante le operazioni il corpo espone `aria-busy`.
- I controlli `sf-button` usano pulsanti e collegamenti nativi.

## Riferimento

### `<sf-wizard>`

#### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `place` | stringa | `inline` | `inline`, `modal`, `drawer`, `pages` | `inline` incorpora nella pagina, `modal` apre una finestra, `drawer` un pannello laterale, `pages` usa una pagina del server per passaggio. La finestra misura 36rem o 48rem con la colonna e riempie lo schermo su telefono; il pannello misura 30rem. |
| `navigation` | stringa | `linear` | `linear`, `free`, `visited` | Con `linear` si può scegliere fino al primo passaggio da completare, con `free` qualsiasi passaggio, con `visited` quello corrente e quelli visitati. Avanti e Indietro seguono sempre la sequenza. |
| `progress` | stringa | `auto` | `auto`, `row`, `count`, `column` | `row` mostra una riga, `count` conteggio e barra, `column` una colonna laterale da 40rem. `auto` sceglie in base al numero di passaggi e allo spazio. |
| `size` | stringa | `1` | `1/2`, `1` | Taglia per avanzamento, pulsanti, testo e spaziature. |
| `heading` | stringa | vuoto | — | Titolo sopra l’indicatore. Se omesso, la riga del titolo è nascosta. |
| `label` | stringa | — | — | Nome accessibile della regione se manca il titolo. |
| `level` | intero | `2` | da 1; a 6 | Livello semantico del titolo esposto tramite ruolo heading e `aria-level`. |
| `for` | stringa | vuoto | — | ID dei controlli che aprono finestra o pannello, separati da spazi. |
| `later` | booleano | falso | — | Mostra l’azione per continuare più tardi. Salva la bozza ed emette `close` con motivo `later`, posizione corrente e risposte. |
| `later-href` | stringa | vuoto | — | URL da aprire per continuare più tardi. Impostarlo rende visibile l’azione. |
| `remember` | stringa | vuoto | — | Chiave della bozza in `SF.Preferences` nelle modalità in linea, modale e pannello. Senza chiave esplicita usa `id`; senza ID la bozza dura quanto la pagina. |
| `done-href` | stringa | vuoto | — | URL di destinazione dell’ultimo passaggio senza modulo. |
| `action-name` | stringa | `wizard-action` | — | Nome con cui il pulsante invia l’azione in modalità `pages`, ad esempio `next`, `retry` o `done`. |
| `running-text` | stringa | — | — | Testo di attesa quando il passaggio non ha un proprio `message`. Il valore predefinito è localizzato. |
| `focus-title` | booleano | falso | — | Nella risposta del server in modalità `pages`, dà il focus al titolo dopo il rendering. |
| `current` | stringa | vuoto | — | Nome del passaggio visibile. In assenza di valore usa il primo incompleto e non saltato, altrimenti il primo. |
| `open` | booleano | falso | — | Apertura della finestra modale. |
| `value` | oggetto | `{}` | — | Risposte di sola lettura indicizzate per nome del passaggio e del campo. |

##### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

#### Metodi

| Metodo | Restituisce | Funzione |
|:---|:---|:---|
| `open()` | oggetto | Apre il passaggio corrente in modalità modale. Può essere rifiutato se il posizionamento non è compatibile o se il gestore annulla `sf-wizard-open`. |
| `close()` | oggetto | Chiude la finestra con motivo `api`. Può essere rifiutato se già chiusa o se viene annullato `sf-wizard-close`. |
| `goToStep(args: object\|string)` | oggetto | Mostra il passaggio indicato indipendentemente dalle regole di navigazione. Restituisce `missing` per un nome sconosciuto e `current` per quello già visibile. Non emette l’evento di cambio utente. |
| `next()` | oggetto | Attiva l’azione principale, convalida, invia e avanza. I motivi del rifiuto includono `busy`, `invalid` e `prevented`. |

#### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-wizard-change` | `{ previous: string, current: string, value: object }` | Navigazione dell’utente tramite Avanti, Indietro, Salta, indicatore o Modifica nel riepilogo. `current` indica il passaggio ora visibile. Una navigazione da codice non lo emette. |
| `sf-wizard-submit` | `{ step: string, action: "next" \| "run" \| "retry" \| "apply" \| "done" \| "skip", values: object, value: object }` | L’azione principale o Salta ha richiesto l’invio. Contiene i valori del passaggio e l’intero insieme delle risposte. Annulla l’evento per gestire la richiesta da codice. |
| `sf-wizard-invalid` | `{ step: string, fields: array }` | La convalida ha rilevato campi non validi. Gli errori sono visibili accanto ai campi. |
| `sf-wizard-navigate` | `{ id: string, href: string }` | Navigazione a un URL in modalità `pages` tramite i controlli del percorso. |
| `sf-wizard-open` | oggetto vuoto | Il controllo associato o `open()` richiede l’apertura. Annullabile. |
| `sf-wizard-close` | `{ reason: "later" \| "close" \| "escape" \| "outside" \| "api", current: string, steps: array, value: object }` | Richiesta di chiusura con motivo, passaggio, stati e risposte. Annullabile. |
| `sf-wizard-completed` | `{ steps: array, value: object }` | Invio dell’ultimo passaggio in modalità in linea o modale. Nella finestra modale la procedura si chiude. |

#### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-wizard>`, contratto `smart.wizard`, versione `1.5.5` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Il server riserva lo spazio con `data-sf-skeleton="block"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Regione con nome accessibile. Tab raggiunge le azioni, i passaggi disponibili e i campi. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/wizard` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-wizard` |

### `<sf-wizard-step>`

#### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `name` | stringa | vuoto | — | Chiave del passaggio usata in `current`, negli eventi e in `value`. Se omessa vale `step-1`, `step-2` e così via. |
| `label` | stringa | vuoto | — | Nome breve nell’indicatore di avanzamento. |
| `heading` | stringa | vuoto | — | Titolo sopra il contenuto. Se omesso usa `label`. |
| `description` | stringa | vuoto | — | Una o due frasi sotto il titolo spiegano lo scopo del passaggio. |
| `type` | stringa | `info` | `info`, `form`, `action`, `review`, `result` | Tipo del passaggio: informazione, modulo, azione, riepilogo o risultato. |
| `optional` | booleano | falso | — | Consente di saltare il passaggio. |
| `href` | stringa | vuoto | — | URL del passaggio in modalità `pages`. |
| `action-text` | stringa | vuoto | — | Etichetta personalizzata per l’azione principale. |
| `message` | stringa | vuoto | — | Breve messaggio con l’esito dell’azione. |
| `state` | stringa | vuoto | vuoto, `done`, `skipped`, `running`, `error` | `done`, `skipped`, `running` o `error`; vuoto significa da iniziare. |

##### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

#### Metodi

Il passaggio non espone metodi pubblici.

#### Eventi

Il passaggio non emette eventi specifici. Per gli eventi di base vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

#### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-wizard-step>`, contratto `smart.wizard-step`, versione `1.0.8` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Il server riserva lo spazio con `data-sf-skeleton="block"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il passaggio fornisce il proprio nome. Non ha un ruolo specifico per il lettore di schermo. I campi e i controlli sono raggiungibili con Tab. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/wizard-step` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-wizard-step` |

## Vedi anche

- [Passaggi](/it/smart/navigation/steps/)
- [Avanzamento di un’attività](/it/smart/feedback/progress-run/)
- [Finestra di dialogo modale](/it/smart/overlays/modal/)
