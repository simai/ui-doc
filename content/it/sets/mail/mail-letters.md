---
title: "Elenco delle email"
description: "Come mostrare e selezionare i messaggi da aprire nell’editor."
---

# Elenco delle email

:badge[sf-mail-letters]{variant=outline scheme=on-surface size=1/2} :badge[1.1.3]{variant=outline scheme=on-surface size=1/2}

L’elenco mostra le e-mail dell’utente. Consente di cercare per titolo, cambiare l’ordinamento e aprire un’e-mail dalla sua riga. Il menu ⋯ offre le azioni per copiare, rinominare ed eliminare. Il componente comunica la scelta. L’applicazione fornisce, salva e aggiorna le e-mail. Usa l’elenco nella prima pagina dell’editor di e-mail.

**Componente del set `mail`.** Il componente è distribuito con [SIMAI Mail](/it/sets/mail/) (`simai/ui-mail`, pacchetto npm `@simai-studio/mail`) e usa la licenza [Pro](/it/sets/licence/). Le versioni dei componenti inclusi nella release si trovano in [Posta](/it/sets/mail/#release-del-set).

## Esempio

:::example {id="smart-components/mail-letters/overview" label="Quattro email con la prima aperta nell’editor"}
:::

## Markup

Il markup ha bisogno solo del tag. Passa le email attraverso la proprietà  `letters`  nel tuo script.

- La lettera – `{id, title, at, blocks}`. `at` – rappresenta un momento di cambiamento, non una frase: la stringa stessa indica ”5 minuti fa” nel linguaggio della pagina. `blocks` – il numero di blocchi, la stringa stessa seleziona la forma della parola: ”1 blocco”, ”4 blocchi”, ”7 blocchi”.
- Impostare  `current`  sull’ID dell’email aperta nell’editor.

## Varianti

### Ordinamento

`order` — `changed`, inizialmente modificate, o `title`, ordinate per lingua della pagina. L’attributo stesso registra l’ordine della lista all’interno dell’elemento.

:::example {id="smart-components/mail-letters/by-title" label="Email ordinate per titolo"}
:::

## Stati

### Nessun risultato

L’attributo  `query`  cerca i titoli. Il campo di ricerca del componente lo aggiorna come tipi di utente. Se non corrispondono titoli, l’elenco visualizza un messaggio senza risultati.

:::example {id="smart-components/mail-letters/nothing-found" label="Ricerca senza risultati"}
:::

### Nessun elemento

Quando non ci sono email, il componente visualizza un messaggio di lista vuota e mantiene disponibile il pulsante Nuova email. Gli utenti possono distinguere un elenco vuoto da una ricerca non riuscita.

:::example {id="smart-components/mail-letters/empty" label="Ancora nessuna email"}
:::

## Comportamento

### Dati ed eventi

Il componente emette un evento per ogni azione dell’utente. L’applicazione effettua la modifica e passa il nuovo elenco attraverso  `letters`.

- `sf-mail-letters-open` — `{id}`  quando l’utente seleziona Apri.
- `sf-mail-letters-copy` — `{id}`  quando l’utente seleziona Copia da  —.
- `sf-mail-letters-rename` — `{id}`  quando l’utente seleziona Rinomina da  —. L’applicazione richiede il nuovo titolo.
- `sf-mail-letters-delete` — `{ids: [id], id}`  quando l’utente seleziona Elimina da  —. L’applicazione conferma ed esegue l’eliminazione.
- `sf-mail-letters-create` — l’utente seleziona Nuova email.

```js
const list = document.querySelector('sf-mail-letters');
list.letters = await api.letters();
list.addEventListener('sf-mail-letters-open', (event) => {
  openLetter(event.detail.id);
  list.setAttribute('current', event.detail.id);
});
list.addEventListener('sf-mail-letters-delete', async (event) => {
  if (await confirmDelete(event.detail.id)) list.letters = await api.remove(event.detail.id);
});
```

### Email aperta

La riga corrispondente  `current`  è contrassegnata come aperta e lo dice sia nel testo che nel colore. Omette l’azione Apri.

### Ricerca e ordinamento

Utilizzare il campo di ricerca esistente e il controllo di ordinamento. L’applicazione può impostare  `query`  e  `order`  come attributi o chiamare  `search {query}`  e  `sort {order}`. Un ordine di ordinamento non supportato restituisce  `refused unknown`.

## Accessibilità

- `Tab`  si muove attraverso la barra degli strumenti prima: ricerca, ordine di ordinamento e nuova email. Si muove poi attraverso il pulsante Apri di ogni riga e il menu  —.
- Il menu di riga utilizza  `sf-menu-context`  con i propri controlli della tastiera.
- Il nome del pulsante ⋯ include il titolo dell’email («Azioni sull’email: &lt;titolo&gt;»), così il lettore di schermo distingue le righe.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `query` | stringa | vuoto | — | Ricerca per titolo. Il campo di ricerca del componente lo aggiorna come tipi di utente. |
| `order` | stringa | `changed` | `changed`, `title` | `changed` (inizialmente, nuovi) o `title` (per nome, con ordinamento per lingua della pagina); l’elenco dell’ordine all’interno dell’elemento lo registra da solo. |
| `current` | stringa | vuoto | — | L’email si apre nell’editor. La riga è contrassegnata come aperta, visualizza uno stato di testo e omette l’azione Apri. |
| `letters` | elenco di oggetti | `[]` | — | Una serie di email con una riga per  `{id, title, at, blocks}`. La riga formatta il timestamp di modifica  `at`  e blocca il conteggio nella lingua della pagina, ad esempio ”5 minuti fa” e ”4 blocchi”. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Valore predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | `default` | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Restituisce | Funzione |
|:---|:---|:---|
| `search(args: object)` | oggetto | Impostare  `query`  come il campo di ricerca. |
| `sort(args: object)` | oggetto | Ordinare le righe come farebbe il controllo di ordinamento. Restituisce  `refused unknown`  per qualsiasi ordine diverso da  `changed`  o  `title`. |
| `choose(args: object)` | oggetto | Esegue la stessa funzione di una stringa o una casella: invia `open`, `copy`, `rename`, `delete` o `create`; `refused current` quando un’email già aperta viene aperta. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [dizionario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Il modello dei componenti](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-mail-letters-open` | `{ id: any }` | Richiesta di aprire l’e-mail identificata da  `{id}`. L’e-mail corrente non ha azione aperta. |
| `sf-mail-letters-copy` | `{ id: any }` | Richiedere una copia dell’e-mail identificata da  `{id}`. |
| `sf-mail-letters-rename` | `{ id: any }` | Richiesta di rinominare l’e-mail identificata da  `{id}`. L’applicazione richiede il nuovo titolo. |
| `sf-mail-letters-delete` | `{ ids: array, id: any }` | Richiesta di cancellazione:  `{ids: [id], id}`. L’applicazione conferma ed esegue la cancellazione. |
| `sf-mail-letters-create` | oggetto vuoto | È stata richiesta una nuova email. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-mail-letters>`, contratto `smart.mail-letters`, versione `1.1.3` |
| Distribuzione | `mail`  pacchetto ( `SF_BOOT_CONFIG.packages.mail` ) |
| [Stato di preparazione](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Accessibilità | Annunciato come elenco. Il componente fornisce il proprio nome. Controlli della tastiera:  `Tab`,  `Enter`,  `Spazio`. |
| Origine | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-letters` |
| Regola delle classi | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-letters/rule.js#name=cl-mail-letters` |
