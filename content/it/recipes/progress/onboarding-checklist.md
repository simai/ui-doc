---
title: "Primi passi"
description: "Offrire attività di setup in qualsiasi ordine, mostrare un conteggio come «3 di 5» e nascondere la lista di controllo una volta che ogni attività è completata."
---

# Primi passi

Dopo l’installazione di un sito o l’attivazione di SIMAI Pro, l’utente può scegliere il tema, aggiungere il logo, creare una pagina, collegare il dominio e invitare colleghi. L’ordine è libero e alcune attività possono attendere. Ogni voce porta all’azione e il contatore riassume i progressi. Al termine mostra «Tutto pronto» e non riproporre la lista.

## Esempio

Fare clic su un’attività incompleta per contrassegnarla come completata nell’esempio. In un prodotto, la riga apre l’attività e il server la contrassegna come completa dopo che il lavoro è stato completato. La barra di avanzamento e l’aggiornamento del conteggio «N di M» vengono automaticamente aggiornati. Il segno di spunta finale viene visualizzato «Tutto impostato».

:::example {id="recipes/onboarding-checklist/overview" label="Iniziare" preview=sandbox log="sf-list-open sf-button-group-change" log_console=true log_open=false}
:::

## Quando usarla

| Scenario | Uso |
|:---|:---|
| Diverse attività di configurazione in qualsiasi ordine | Utilizzare una scheda con [elenco](/it/smart/content/list/), un conteggio "N di M" e uno [barra di avanzamento](/it/smart/feedback/progress-bar/). |
| Un’attività apre una sezione senza contenuto | Mostra uno stato vuoto del primo utilizzo con un pulsante primario. [Stato vuoto](/it/recipes/progress/empty-state/). |
| Tutte le attività completate | Mostra «Tutto insieme» e Nascondi lista di controllo subito dopo il segno di spunta finale. Omette la lista di controllo alla visita successiva. |

Utilizzare un altro modello nei seguenti casi:

- Per una sequenza rigorosa, come l'installazione o il checkout, utilizzare [Passi](/it/smart/navigation/steps/).
- Per il lavoro eseguito dal server, vedere [Operazione di lunga durata](/it/recipes/progress/long-job/).
- Per una guida su una parte di uno schermo, utilizzare un [avviso](/it/smart/feedback/alert/).

## Stati

:::example {id="recipes/onboarding-checklist/states" label="Stati" preview=sandbox}
:::

Mostra l’elenco di configurazione agli amministratori del sito. Ometterlo interamente per gli editor e gli ospiti. Uno stato negato dall’accesso aggiungerebbe un disordine non necessario. Se un’attività porta a una sezione limitata, lascia che la sezione spieghi la restrizione.

## Sul telefono

La scheda riempie la larghezza, «3 di 5» rimane a destra dell’intestazione e la barra si trova sotto la descrizione. Avvolgere nomi di attività lunghi senza rompere le parole. Allineare Nascondi lista di controllo sotto l’elenco a destra. Apri lo schermo intero dell’esempio e seleziona una finestra del telefono.

:::example {id="recipes/onboarding-checklist/phone" label="Telefono" preview=sandbox}
:::

## Densità

Utilizzare densità compatta nelle interfacce di amministrazione e SIMAI Pro. Impostare `data-sf-density="compact"` sulla radice dello schermo per ridurre righe, testo e la barra di un passaggio. L'esempio confronta densità regolare a sinistra con densità compatta a destra.

:::example {id="recipes/onboarding-checklist/density" label="Densità" preview=sandbox}
:::

## Messaggi

| Posizione | Uso | Evitare |
|:---|:---|:---|
| Denominazione | «Iniziare» o «Da dove iniziare» | «Onboarding» o «Configurazione guidata» |
| Compito | Usa un verbo e un oggetto: «Aggiungi un logo» o «Collega un dominio». | «Logo» o «Dominio» senza un’azione chiara |
| Linea di supporto | Tempo stimato come «2 minuti» o «Fatto» | «Incompleto» o «Richiesto!» |
| Avanzamento | «3 di 5» | «60%» per un elenco di cinque attività |
| Completamento | «Tutto pronto. Il tuo sito è in diretta». | «Congratulazioni! L’onboarding è completo al 100%». |
| Nascondi | «Nascondere la checklist». Per ripristinarla, utilizzare la Guida → Iniziare. | «Non mostrare mai più» senza alcun modo per ripristinare l’elenco |

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Titolo e «3 di 5» | Marcatura pagina | Usa un titolo a livello della carta. Dai al conteggio un colore muto e nascondilo ai lettori di schermo perché la barra di avanzamento lo annuncia. |
| Una riga che spiega lo scopo | Testo | «Completa queste cinque attività per lanciare il tuo sito. Fallo in qualsiasi ordine». |
| Progresso complessivo | [Barra di avanzamento](/it/smart/feedback/progress-bar/) | Imposta `value` sul numero di attività completate ÷ totale × 100, aggiungere `value-text="3 di 5 attività"` e `label`, e set `status="success"` Quando tutti i compiti sono completi. |
| Compiti | [Elenco](/it/smart/content/list/) | Creare righe in uno script con `text`, `supporting` e `icon`. Per un'attività completata utilizzare `check_circle` e "Fatto". Per un'attività imminente utilizzare `radio_button_unchecked` e una stima del tempo. Utilizzare `sf-list-open` per aprire l'attività. |
| Nascondi | [Pulsante](/it/smart/actions/buttons/) | `appearance="ghost"` e `scheme="on-surface"` per Hide checklist, disponibili in qualsiasi momento |
| Sezione vuota di destinazione | [Stato vuoto](/it/smart/feedback/empty-state/) | `kind="first-use"`, la sezione `icon` e un'azione come Connetti un dominio |

Contrassegnare un’attività completata con un’icona e una parola nella riga. Non è richiesto uno stato completato separato. Gli utenti possono distinguere la forma dell’icona e leggere la parola senza fare affidamento sul colore.

## Accessibilità

- Utilizzare un vero e proprio Come iniziare a intestazione e nome la regione della carta con `aria-labelledby`.
- Dare alla barra di avanzamento il nome «Iniziare» e un valore come «3 di 5 attività». Nascondi il conteggio accanto all’intestazione dai lettori di schermo per evitare annunci duplicati.
- Annuncia ogni nome di attività e la sua linea di supporto, come «Fatto» o «2 minuti», quindi il completamento viene trasmesso a parole.
- Usa una regione dal vivo educata (`role="status"`) per aggiornamenti come «Fatto: aggiungi un logo. 4 di 5». Annuncia anche educatamente «Tutto pronto».
- Ordine della tastiera: `Tab` entra nell'elenco, le frecce si spostano tra le righe e `Enter` apre un'attività. Nascondere la lista di controllo viene dopo. Dopo essersi nascosti, spostare lo stato attivo sul messaggio che spiega come ripristinare l'elenco.
- Usa una barra verde solo per «Tutto insieme».

## Linee guida

:::example {id="recipes/onboarding-checklist/do-dont" label="Linee guida"}
:::

- **Rendi indipendenti le attività.** Una checklist consente qualsiasi ordine. I passaggi numerati implicherebbero che l’utente debba aggiungere un logo prima di collegare un dominio.
- **Conta le attività.** «3 di 5» rende tangibili i progressi per un elenco di cinque attività.
- **Mostra il completamento una volta.** Visualizza «Tutto insieme» immediatamente dopo il segno di spunta finale, quindi omette la lista di controllo alla visita successiva.
- **Consenti di nasconderti in qualsiasi momento.** Offrire una lista di controllo Nascondi e fornire un modo per ripristinarlo dalla Guida.

## Blocco per l’IA

Copia l’intero blocco per il markup della carta e le regole per il suo assemblaggio.

```html
<!-- Ricetta «Primi passi» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Per attività eseguibili in qualsiasi ordine usa una scheda con sf-list e sf-progress-bar. Riserva sf-steps alle sequenze fisse.
2. Usa un titolo del livello della scheda. Accanto mostra «N di M» in colore attenuato con aria-hidden="true". La barra annuncia già l’avanzamento.
3. Imposta value di sf-progress-bar su attività completate ÷ totale × 100, value-text su «N di M attività» e label sul nome della scheda. Alla fine imposta status="success".
4. In text di ogni riga sf-list indica azione e oggetto. Usa icon check_circle con supporting «Completata» per le attività concluse e icon radio_button_unchecked con una stima della durata per le restanti. Non occorre un nuovo stato di riga.
5. Apri l’attività su sf-list-open. Il server la contrassegna come completata quando il lavoro è effettivamente finito.
6. Annuncia i cambiamenti in un’area role="status" della pagina, ad esempio «Completata: aggiungi un logo. 4 di 5».
7. Dopo l’ultima spunta mostra «Tutto pronto». Alla visita successiva ometti l’elenco. Per «Nascondi elenco» usa sf-button appearance="ghost" scheme="on-surface"; consenti il ripristino dalla guida.
8. Se un’attività apre una sezione vuota, usa sf-empty-state kind="first-use" con una sola azione. Nel pannello amministrativo usa data-sf-density="compact". -->
<section class="sf-card flex flex-col gap-1" data-sf-density="compact" aria-labelledby="start-title">
  <div class="flex content-main-between items-cross-baseline gap-1">
    <h3 id="start-title" class="m-0 text-1 weight-medium">Iniziare</h3>
    <span class="text-1/2 color-on-surface-variant" aria-hidden="true">3 di 5</span>
  </div>
  <p class="m-0 text-1/2 color-on-surface-variant">Completa queste cinque attività in qualsiasi ordine per avviare il tuo sito.</p>
  <sf-progress-bar value="60" label="Iniziare" value-text="3 di 5 compiti"></sf-progress-bar>
  <sf-list id="start-list" label="Iniziare le attività"></sf-list>
  <div class="flex content-main-end"><sf-button appearance="ghost" scheme="on-surface" text="Nascondi elenco"></sf-button></div>
  <p class="sr-only" role="status" id="start-live"></p>
</section>
<script type="module">
  const list = document.querySelector('#start-list');
  await customElements.whenDefined('sf-list');
  list.setItems({items: [
    {id: 'theme', text: 'Scegli un tema', supporting: 'Completato', icon: 'check_circle'},
    {id: 'logo', text: 'Aggiungi un logo', supporting: 'Completato', icon: 'check_circle'},
    {id: 'page', text: 'Crea la prima pagina', supporting: 'Completato', icon: 'check_circle'},
    {id: 'domain', text: 'Collega un dominio', supporting: '5 minuti', icon: 'radio_button_unchecked'},
    {id: 'team', text: 'Invita i colleghi', supporting: '1 minuto', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => { location.href = `/admin/start/${event.detail.id}/`; });
</script>
```

## Dove si usa

| Prodotto | Schermata |
|:---|:---|
| Larena admin | Lancio del primo sito |
| SIMAI Pro | Iniziare |
| simai.io portale | Da dove iniziare |

## Vedi anche

- [Elenco](/it/smart/content/list/) per righe, icone e testo di supporto.
- [Barra di avanzamento](/it/smart/feedback/progress-bar/) per il completamento e un valore leggibile dall'uomo.
- [Stato vuoto e prima azione](/it/recipes/progress/empty-state/) per una destinazione attività.
- [Operazione di lunga durata](/it/recipes/progress/long-job/) quando il server esegue il lavoro.
