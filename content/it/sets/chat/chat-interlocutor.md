---
title: "Selezione dell’interlocutore"
description: "Come proporre un interlocutore e consentire la scelta tra persone e assistenti nella chat."
---

# Selezione dell’interlocutore

:badge[sf-chat-interlocutor]{variant=outline scheme=on-surface size=1/2} :badge[1.0.9]{variant=outline scheme=on-surface size=1/2}

Il selettore mostra con chi stai conversando e permette di scegliere un altro interlocutore. L’applicazione fornisce l’elenco e il componente comunica la scelta. Ogni conversazione appartiene a un solo interlocutore. Se ne scegli un altro, il componente chiede all’applicazione di avviare una nuova conversazione. Posiziona il selettore sopra il flusso della chat quando ci sono più interlocutori.

**Componente del set `chat`.** Il componente è distribuito con [SIMAI Chat](/it/sets/chat/) (`simai/ui-chat`, pacchetto npm `@simai-studio/chat`) e usa la licenza [Pro](/it/sets/licence/). L’esempio e il riferimento in questa pagina usano la release del set caricata dal sito. Il badge indica la versione del componente in quella release. Per le versioni di tutti i componenti vedi [Chat](/it/sets/chat/#release-del-set).

## Esempio

:::example {id="smart-components/chat-interlocutor/overview" label="Assistenti personali e basi di conoscenze"}
:::

## Markup

Nell’intestazione, c’è un tag che indica il interlocutore attuale: `<sf-chat-interlocutor value="…">`. L’elenco trasmette alla macchina host la proprietà `options` o al server – all’interno dell’elemento (vedi [Selezione e apertura di una nuova conversazione](#selezione-e-apertura-di-una-nuova-conversazione)).

- `options`  elenca i partner di chat  `[{id, title, kind?}]`.  `kind: "knowledge"`  identifica un assistente della base di conoscenza.  `title`  è un testo semplice.
- `value`  è l’ID del partner di chat corrente. L’host lo controlla e assegna un nuovo valore quando la nuova conversazione è pronta.

## Varianti

### Assistenti e basi di conoscenze

Gli assistenti personalizzati vengono visualizzati per primi. Quando sono presenti entrambi i tipi, gli assistenti della Knowledge Base vengono visualizzati sotto un’intestazione separata. La ricerca viene visualizzata quando il menu contiene otto o più partner.

:::example {id="smart-components/chat-interlocutor/knowledge" label="Menu con due gruppi"}
:::

## Stati

### Un solo interlocutore

Con un partner, il pulsante mostra semplicemente il nome. È inattivo, omette  `aria-haspopup`  e  `aria-expanded`  e nasconde la freccia. L’azione  `open`  restituisce un rifiuto con la ragione  `single`.

:::example {id="smart-components/chat-interlocutor/single" label="Interlocutore unico"}
:::

## Utilizzo

### Selezione e apertura di una nuova conversazione

Ripetere la scelta del partecipante attuale non fornisce alcuna informazione. Dopo `sf-chat-interlocutor-select`, l’host avvia la conversazione e pone autonomamente `value`.

```html
<sf-chat-interlocutor value="personal">
  <script type="application/json" data-sf-settings>
    {"options": [{"id": "personal", "title": "Il mio assistente"},
                 {"id": "shop", "title": "Assistenza del negozio", "kind": "knowledge"}]}
  </script>
</sf-chat-interlocutor>
```

```js
const picker = document.querySelector('sf-chat-interlocutor');
picker.options = bootstrap.interlocutors; // [{id, title, kind}]
picker.addEventListener('sf-chat-interlocutor-select', async (event) => {
  await startConversation(event.detail.id);
  picker.value = event.detail.id;
});
```

Se il server non elenca più il partner per una conversazione, il componente visualizza ”Assistant” al posto del nome mancante. L’azione  `setOptions(options)`  funziona come assegnare  `options`.  `open()`  funziona come fare clic sul pulsante.

### Aspetto

Variabili pubbliche: `--sf-chat-interlocutor-color`, `--sf-chat-interlocutor-icon-color`, `--sf-chat-interlocutor-hover-background-color`, `--sf-chat-interlocutor-radius` e `--sf-chat-interlocutor-height`.

## Accessibilità

- Il pulsante espone `aria-haspopup="menu"` e `aria-expanded` fin dall’inizio. Il nome è «Assistente: &lt;titolo&gt;». Una descrizione nascosta spiega che scegliere un altro assistente avvierà una nuova conversazione.
- Il menu utilizza elementi radio, con il partner corrente selezionato. Supporta i controlli della tastiera  [Menu contestuale](/it/smart/navigation/context-menu/): tasti freccia, Home, Fine e tasti lettera. Escape restituisce la messa a fuoco al pulsante.

## Riferimento API

Questo riferimento proviene dal componente del pacchetto  `chat`  manifesto nella versione  `chat-1b76c55e12c8`, costruito contro la versione di Framework  `ui-22467e65a6a9`. Si aggiorna con ogni versione. Per correggere una descrizione, modificare il manifesto.

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `search-placeholder` corrisponde `searchPlaceholder`. La proprietà di `template` si chiama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-chat-interlocutor>` |
| Scopo | Mostra i partner forniti dal server in un menu contestuale di SIMAI Framework. Segna il partner corrente e segnala una nuova selezione in modo che l’applicazione possa avviare una conversazione. Un singolo partner viene visualizzato come nome senza controllo di selezione. |
| Contratto | `smart.chat-interlocutor`, versione  `1.0.9` |
| Distribuzione | `chat`  pacchetto ( `SF_BOOT_CONFIG.packages.chat` ) |
| [Ciclo di vita](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. L’API può cambiare tra le versioni. |
| [Stato di preparazione](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | `host-required` |

### Attributi

- `template`   `string`. Default:  `default`. Valori:  `default`. Nome del modello di rendering.  `default`  è integrato.
- `root-class` — `string`. Svuotare per impostazione predefinita. Classi CSS personalizzate per l’elemento reso.
- `root-style` — `string`. Vuoto per impostazione predefinita. Stili personalizzati per l’elemento reso, ad esempio  `max-width: 20rem`.
- `value`   `string`. Vuoto per impostazione predefinita. Partner attuale. Il selettore richiede una modifica tramite  `select {id}`  e l’applicazione restituisce il nuovo valore una volta che la conversazione è pronta.
- `options` — `array`  di  `object`. Default:  `[]`. Partners ( `bootstrap.interlocutors` ) forniti tramite la proprietà o un’isola JSON. La ricerca appare in otto o più partner.

### Metodi

- `setOptions(args: object)` — Restituisce  `object`. Assegna partner come la proprietà  `options`  (azione  `set-options` ).  `kind: knowledge`  appare sotto la propria intestazione. La ricerca appare in otto o più partner.
- `open()` — Restituisce  `object`. Apre il menu come un clic. Restituisce  `single`  se ci sono meno di due partner.

### Eventi

Tutti gli eventi vengono attivati sull’elemento e sulla bolla. Vedere  [Nomi e vocabolario comune](/it/guide/smart-components/names/)  per i verbi utilizzati nei nomi degli eventi. Gli eventi degli elementi di base condivisi sono elencati in  [Modello del componente → Interfaccia di base](/it/guide/smart-components/model/#interfaccia-di-base).

- `sf-chat-interlocutor-select`   `detail`:  `{ id: any }`. L’utente ha selezionato un partner di chat diverso.

### Accessibilità

- Ruolo: pulsante ( `button` ).
- Nome accessibile: fornito internamente.
- Tasti:  `Tab`,  `Enter`,  `Space`.
- Focus: il controllo è un normale pulsante che espone `aria-haspopup=menu` e `aria-expanded=false` fin dall’inizio. Prima di aprire il menu annuncia «Assistente: &lt;titolo&gt;» e una descrizione nascosta spiega l’effetto del cambio. Il menu `sf-menu-context` di SIMAI Framework gestisce la navigazione da tastiera e usa voci a scelta singola, con quella corrente selezionata. Se è disponibile un unico interlocutore, il pulsante è inattivo e omette `aria-haspopup`, `aria-expanded` e la descrizione.

### Markup minimo

```html
<sf-chat-interlocutor value="personal"></sf-chat-interlocutor>
```

### Origine

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-interlocutor`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-interlocutor/rule.js#name=cl-chat-interlocutor`

## Vedi anche

- [Finestra di chat](/it/sets/chat/chat-window/) — Contiene il selettore del partner di chat.
- [Elenco delle conversazioni](/it/sets/chat/chat-threads/) — — Le conversazioni dell’utente.
- [Menu contestuale](/it/smart/navigation/context-menu/) — — Il menu utilizzato per la lista dei partner.
