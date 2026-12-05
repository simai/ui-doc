---
title: "Libreria dei blocchi email"
description: "Come proporre e inserire nell’email i blocchi disponibili nella libreria."
---

# Libreria dei blocchi email

:badge[sf-mail-library]{variant=outline scheme=on-surface size=1/2} :badge[1.0.8]{variant=outline scheme=on-surface size=1/2}

La libreria raggruppa per funzione i blocchi disponibili. Offre filtri per categoria, ricerca per titolo e descrizione e varianti per intestazione e piè di pagina. Ogni riga comunica la scelta dell’utente. L’applicazione decide dove inserire il blocco e aggiorna l’e-mail. Posiziona la libreria nella colonna sinistra dell’editor.

**Componente del set `mail`.** Il componente è distribuito con [SIMAI Mail](/it/sets/mail/) (`simai/ui-mail`, pacchetto npm `@simai-studio/mail`) e usa la licenza [Pro](/it/sets/licence/). Le versioni dei componenti inclusi nella release si trovano in [Posta](/it/sets/mail/#release-del-set).

## Esempio

:::example {id="smart-components/mail-library/overview" label="Blocchi raggruppati e variante corrente dell’intestazione"}
:::

## Markup

Il markup necessita solo del tag. Passa i dati di blocco attraverso le proprietà in uno script, utilizzando la lingua dell’utente.

- `groups`  contiene voci  `{id, title}`  nell’ordine visualizzato. Una riga il cui gruppo manca rimane nascosta.
- `items`  contiene una voce  `{type, title, purpose, icon, group, sample}`  per blocco. Il campo  `sample`  è facoltativo.
- `places`  descrive le posizioni presenti in ogni email:  `{family, title, current, items}`.

## Varianti

### Categoria

Impostare  `category`  su  `all`  o il  `id`  di un gruppo. I chip sopra l’elenco aggiornano questo valore e scorrono in una singola riga quando necessario. Selezionando una categoria specifica si nasconde la sezione intestazione e piè di pagina perché le categorie filtrano i blocchi di contenuto. Un  `id`  sconosciuto mostra tutti i gruppi, quindi un filtro non aggiornato non lascia mai vuoto l’elenco.

:::example {id="smart-components/mail-library/category" label="Categoria «Prodotti»"}
:::

### Un solo gruppo

Il componente visualizza i chip solo quando c’è più di un gruppo.

:::example {id="smart-components/mail-library/one-group" label="Un solo gruppo, senza etichette"}
:::

## Stati

### Nessun risultato

Il campo di ricerca aggiorna  `query`  come tipi di utente. I blocchi corrispondono per titolo, scopo o tipo. I gruppi senza righe corrispondenti sono nascosti. Se non ci sono blocchi corrispondenti, il componente mostra un messaggio senza risultati.

:::example {id="smart-components/mail-library/nothing-found" label="Ricerca senza risultati"}
:::

## Comportamento

### Dati ed eventi

- `sf-mail-library-add` — `{type}`  identifica il blocco richiesto da una riga.
- `sf-mail-library-replace` — `{family, type}`  richiede un’altra variante di intestazione o piè di pagina. L’applicazione rende la sostituzione come una modifica annullabile e passa l’aggiornamento  `current`  in  `places`.

```js
const library = document.querySelector('sf-mail-library');
library.groups = [{id: 'basics', title: 'Base'}, {id: 'commerce', title: 'Prodotti'}];
library.items = [
  {type: 'heading', title: 'Titolo', purpose: 'Messaggio principale dell’email', icon: 'title', group: 'basics'},
  {type: 'price', title: 'Prezzo', purpose: 'Prezzo attuale e precedente', icon: 'sell', group: 'commerce'},
];
library.addEventListener('sf-mail-library-add', (event) => addBlock(event.detail.type));
library.addEventListener('sf-mail-library-replace', (event) => {
  replaceVariant(event.detail.family, event.detail.type);
  library.places = currentPlaces();
});
```

### Intestazione e piè di pagina

Un segno di spunta contrassegna la variante  `current`. Cliccando di nuovo non emette alcun evento. La sezione è visibile solo nella categoria Tutti.

### Azioni

L’applicazione può eseguire le stesse azioni dell’utente:  `search {query}`,  `filter {category}`,  `add {type}`  e  `replace {family, type}`. Un blocco o variante sconosciuto restituisce  `refused unknown`. Selezionando la variante corrente restituisce  `refused current`.

## Accessibilità

- `Tab`  si muove attraverso il campo di ricerca, i chip e quindi ogni riga. Le righe sono pulsanti standard. Premere  `Enter`  o  `Space`  per aggiungere un blocco o scegliere una variante.
- Il chip selezionato e la variante corrente hanno  `aria-pressed="true"`.
- Ogni gruppo ha  `role="group"`  e un nome. Il nome accessibile di ogni pulsante include le sue parole visibili in ordine: titolo del blocco, scopo e azione. I comandi vocali possono quindi indirizzare il pulsante dal suo titolo del blocco.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `query` | stringa | vuoto | — | Termini di ricerca aggiornati dal campo come tipi di utente. Corrisponde al titolo, allo scopo e al tipo del blocco. |
| `category` | stringa | `all` | — | `all`  o il  `id`  di un gruppo, come selezionato dal chip di categoria. Un gruppo obsoleto  `id`  mostra tutti i gruppi. |
| `items` | elenco di oggetti | `[]` | — | Blocchi disponibili, una voce  `{type, title, purpose, icon, group, sample?}`  per riga, con testo rivolto all’utente. Le righe esterne  `groups`  rimangono nascoste. |
| `groups` | elenco di oggetti | `[]` | — | Gruppi in ordine di visualizzazione:  `{id, title}`. Con più di un gruppo, il selettore di categoria mostra Tutti e un segmento per ciascun gruppo. |
| `places` | elenco di oggetti | `[]` | — | Posizioni presenti in ogni email (intestazione e piè di pagina) e nelle loro varianti:  `{family, title, current, items: [{type, title, purpose, icon}]}`. La scelta corrente è contrassegnata e non può essere selezionata nuovamente. Visibile solo in Tutti. |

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
| `search(args: object)` | oggetto | Impostare  `query`  e filtrare immediatamente, come farebbe il campo di ricerca. |
| `filter(args: object)` | oggetto | Mostra un gruppo o tutti i gruppi come farebbe il segmento di categoria corrispondente. |
| `add(args: object)` | oggetto | Emetti  `add {type}`  come da una riga di blocco. Restituisce  `refused unknown`  per un blocco sconosciuto. |
| `replace(args: object)` | oggetto | Emit  `replace {family, type}`  come da una riga di variante. Restituisce  `refused current`  per la variante già nell’e-mail. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [dizionario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Il modello dei componenti](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-mail-library-add` | `{ type: any }` | Richiesta di aggiungere il blocco selezionato:  `{type}`. L’applicazione decide dove inserirlo. |
| `sf-mail-library-replace` | `{ family: any, type: any }` | Richiedere una variante diversa per una posizione:  `{family, type}`. L’applicazione sostituisce il blocco. Selezionando la variante corrente non emette alcun evento. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-mail-library>`, contratto `smart.mail-library`, versione `1.0.8` |
| Distribuzione | `mail`  pacchetto ( `SF_BOOT_CONFIG.packages.mail` ) |
| [Stato di preparazione](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Accessibilità | Annunciato come gruppo. Il componente fornisce il proprio nome. Controlli della tastiera:  `Tab`,  `Enter`,  `Spazio`. |
| Origine | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-library` |
| Regola delle classi | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-library/rule.js#name=cl-mail-library` |
