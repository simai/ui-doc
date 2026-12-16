---
title: "Elenco dei messaggi e delle conversazioni"
description: "Raggruppa messaggi e conversazioni in arrivo di giorno, mostrando mittenti, soggetti, conteggi non letti e risposte in sospeso, con Mostra più segnaposto di caricamento di dimensioni di riga."
---

# Elenco dei messaggi e delle conversazioni

Raggruppa i messaggi in arrivo e le conversazioni per giorno. L’utente deve riconoscere subito mittente, argomento, elementi da leggere e richieste in attesa di risposta. In fondo aggiungi «Mostra altri». Durante il caricamento, usa segnaposto delle stesse dimensioni delle righe.

## Esempio

In SIMAI Mail, fare clic su una riga per aprire il messaggio a destra e deselezionare il conteggio non letto. Mostra più carichi la settimana precedente. Il «⋯» menu di riga offre Mark come letto, Archivio e Elimina.

:::example {id="recipes/mail-chat-list/overview" label="Posta in arrivo" preview=sandbox log="sf-list-open sf-list-load-more sf-list-apply" log_console=true log_open=false}
:::

## Quando usarla

| Se | Uso |
|:---|:---|
| Messaggi, conversazioni o notifiche con i mittenti in ordine cronologico | Questa ricetta: una [elenco](/it/smart/content/list/) raggruppata per giorno |
| Messaggi in una conversazione | Un [mangimi](/it/smart/content/list-feed/) con le voci più vecchie nella parte superiore e i messaggi dell'utente sulla destra |
| File e versioni senza mittenti | Un [elenco](/it/smart/content/list/) con icone e gruppi per chiave |
| Posta con colonne per campagne o report | Una tabella con la ricetta del piè di pagina dell’elenco |

## Stati

:::example {id="recipes/mail-chat-list/states" label="Elenco Stati" preview=sandbox}
:::

## Sul telefono

Apri il primo esempio alla larghezza del telefono. Solo l’elenco rimane visibile e l’apertura di un messaggio passa alla sua pagina. Le righe rimangono su una riga per campo di testo. I soggetti lunghi si troncano e il conteggio non letto rimane sul bordo.

## Densità

La posta e la chat Pro utilizzano densità compatte sul desktop: righe più corte, avatar più piccoli e testo più piccolo.

:::example {id="recipes/mail-chat-list/density" label="Densità regolare e compatta" preview=sandbox}
:::

## Testi dell’interfaccia

- Prima riga: nome del mittente o società.
- Seconda riga: anteprima del soggetto e del messaggio, come «Accordo di fornitura di dicembre — Lo manderò questo pomeriggio».
- Etichettare i giorni recenti «Oggi» e «Ieri», quindi mostrare la data.
- Usa un breve badge «Aspettando» per una risposta in sospeso.
- Vuoto: «La tua casella di posta è vuota». Errore: «Non è possibile caricare messaggi. Il server di posta non ha risposto. I tuoi messaggi sono ancora lì».

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Elenco | [Elenco](/it/smart/content/list/) | `group-by="day"`, `sticky-headings` e `no-wrap`. Impostare `selected` sul messaggio aperto. |
| Avatar | [Avatar](/it/smart/content/avatar/) | Riga `avatar`: `{text: "AB"}` per le iniziali colorate, `{icon: "smart_toy"}` per un bot o `shape: "square"` per una società o una mailing list |
| Mittente e soggetto | [Elenco](/it/smart/content/list/) | `text` per il mittente e `supporting` per l'oggetto e l'anteprima |
| Messaggi non letti | [Elenco](/it/smart/content/list/) | `count` per un conteggio finale, un «Aspettando» `badge` per una risposta in sospeso e `pinned` per un elemento bloccato |
| Azioni di riga | [Elenco](/it/smart/content/list/) | `actions`: Contrassegna come letto, Archivio ed Elimina (`destructive`) |
| Mostra altri | [Elenco](/it/smart/content/list/) | `has-more` e l'evento `sf-list-load-more` |
| Prima pittura | [Elenco](/it/smart/content/list/) | `loading` visualizza scheletri di fila. |
| Conversazione | [Alimentazione](/it/smart/content/list-feed/) | Messaggi nella conversazione aperta |

## Accessibilità

Navigazione tastiera:

1. L’elenco ha una fermata Tab. Su e Giù si spostano tra le righe. Invio apre un messaggio.
2. Maiusc+F10 o il tasto del menu contestuale apre le azioni di riga.⋯» pulsante serve mouse e toccare gli utenti.
3. Usa la navigazione di intestazione del lettore di schermo per saltare alle intestazioni di giorno come Oggi o Ieri.
4. Dopo Mostra di più, tieni la concentrazione in posizione e annuncia le nuove righe.

| Elemento | Annuncio del lettore di schermo | Fonte |
|:---|:---|:---|
| Riga | Anna Bell, accordo di fornitura di dicembre — Lo manderò questo pomeriggio, 3 non letti» | `text`, `supporting`, `count` |
| Apri messaggio | «Attuale» | `selected` |
| Caricamento più | «4 messaggi caricati» | elenco |

## Indicazioni pratiche

:::example {id="recipes/mail-chat-list/do-dont" label="Indicazioni pratiche" preview=sandbox}
:::

- **Mostra lo stato non letto con un nome del mittente semibold.** Aggiungi un numero finale solo per le conversazioni con più messaggi non letti. Mantieni il segnale indipendente dal colore.
- ** Raggruppa per giorno.** Le intestazioni di oggi e di ieri sostituiscono le date ripetute in ogni riga.
- ** Riserva spazio di riga sulla primo rendering.** Gli scheletri delle dimensioni di fila mantengono l’elenco stabile quando arrivano i messaggi.

## Blocco per l’IA

```html
<!-- Ricetta «Elenco dei messaggi e delle conversazioni» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Usa sf-list group-by="day" sticky-headings no-wrap per gli elenchi di email e conversazioni. Per i messaggi di una singola conversazione usa sf-list-feed.
2. In text indica il mittente, in supporting l’oggetto e l’anteprima, in date l’istante usato per i gruppi giornalieri. Per l’avatar usa {text: iniziali}, oppure {icon, shape: "square"} per aziende e bot.
3. Per gli elementi da leggere usa il semigrassetto sul mittente. Imposta count solo nelle conversazioni con più di un messaggio da leggere. Per una risposta in sospeso usa badge {text: "In attesa", tone: "warning"}. Imposta pinned sugli elementi fissati.
4. Aggiungi le azioni di riga «Segna come letto», «Archivia» ed «Elimina» (destructive: true).
5. Per caricare altre righe usa has-more e sf-list-load-more. Per il caricamento iniziale usa loading, per i risultati vuoti empty-text, per gli errori sf-empty-state kind="error".
6. Su computer usa data-sf-density="compact" per posta e chat. Sul telefono mostra solo l’elenco e apri ogni messaggio in una pagina dedicata. -->
<div data-sf-density="compact">
  <sf-list id="inbox" label="Posta in arrivo" group-by="day" sticky-headings no-wrap has-more></sf-list>
</div>
<script>
  const inbox = document.getElementById('inbox');
  inbox.items = [
    {id: 'm2', text: 'Anna Belli', supporting: 'Il contratto di fornitura di dicembre: te lo mando dopo pranzo', avatar: {text: 'AB'}, count: 3, date: '2026-11-15T11:20:00'},
    {id: 'm3', text: 'Assistente Pro', supporting: 'La richiesta 4417 attende una risposta', avatar: {icon: 'smart_toy'}, badge: {text: 'In attesa', tone: 'warning'}, date: '2026-11-15T09:05:00'}];
  inbox.actions = [{id: 'read', text: 'Letto', icon: 'drafts'}, {id: 'archive', text: 'Archivia', icon: 'archive'}, {id: 'delete', text: 'Elimina', icon: 'delete', destructive: true}];
  inbox.addEventListener('sf-list-load-more', () => { /* load earlier messages */ });
</script>
```

## Dove si usa

| Prodotto | Schermata |
|:---|:---|
| SIMAI Mail | Posta in arrivo e cartelle |
| SIMAI Pro chat | Elenco conversazioni |
| simai.io portale | Notifiche |

## Vedi anche

- [Elenco](/it/smart/content/list/) — tutte le impostazioni dell’elenco
- [Alimentazione](/it/smart/content/list-feed/) — Messaggi in una conversazione
- [Avatar](/it/smart/content/avatar/) — iniziali e tonalità
