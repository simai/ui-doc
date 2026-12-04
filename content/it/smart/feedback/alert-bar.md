---
title: "Barra degli avvisi"
description: "Una barra a tutta larghezza sopra l’intestazione segnala errori, avvisi e informazioni che richiedono attenzione immediata."
---

# Barra degli avvisi

:badge[sf-alert-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

La barra degli avvisi occupa tutta la larghezza sopra l’intestazione del sito o del pannello amministrativo. Raccoglie le situazioni che richiedono un intervento: un disco quasi pieno, un backup non riuscito, un sito che non risponde o un aggiornamento disponibile. Mostra per primo l’avviso più grave e ne assume il colore.

Per una notizia che non richiede interventi usa un [messaggio temporaneo](/it/smart/feedback/toast/). Per un messaggio nel flusso della pagina usa un [avviso](/it/smart/feedback/alert/).

## Esempio

:::example {id="smart-components/alert-bar/overview" label="Avvisi" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## Markup

Inserisci una sola barra per pagina, sopra l’intestazione. Passa l’elenco degli avvisi tramite un blocco JSON generato dal server o con la proprietà `items`:

```html
<sf-alert-bar>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "disk", "level": "error", "text": "Il disco è pieno al 98%.",
       "source": "Server", "time": "2026-11-05T09:58:00Z",
       "action": {"label": "Libera spazio", "href": "/server/disk/"}},
      {"id": "backup", "level": "warning", "text": "L’ultimo backup di shop.example non è riuscito.",
       "action": {"label": "Apri i backup", "href": "/backups/"},
       "acknowledge": {"label": "Segna come letto"}}
    ]}
  </script>
</sf-alert-bar>
```

Campi di ciascun avviso:

| Campo | Obbligatorio | Significato |
|:---|:---|:---|
| `id` | Sì | Identificatore dello stato nell’applicazione, incluso in ogni evento della voce. |
| `level` | Sì | `error`, `warning` o `info`. |
| `text` | Sì | Una frase che spiega cosa è successo. |
| `source` | | Origine dell’avviso, per esempio «Server» o «Sito shop.example». |
| `time` | | Inizio dello stato in formato ISO 8601. Entro le 24 ore viene mostrato in forma relativa («5 minuti fa»); prima di allora, con data e ora. |
| `action` | | `{label, href}`: un link di azione. |
| `acknowledge` | | `{label}`: pulsante per segnare come letto. Se manca `label` viene usata la dicitura predefinita «Segna come letto». |
| `dismissible` | | `false` impedisce di chiudere un avviso di livello `warning` o `info`. |

La barra si nasconde quando l’elenco è vuoto. Ogni volta che uno stato compare o si risolve, l’applicazione trasmette l’intero elenco aggiornato.

## Varianti

### Livello

`level` determina significato e colore di ciascuna voce: `error` per un errore, `warning` per un avviso e `info` per un’informazione. La barra usa il colore della prima voce dopo l’ordinamento.

:::example {id="smart-components/alert-bar/levels" label="Livelli di gravità" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

### Dimensione

`size` • predefinito: `1/2` • [attributi](#attributi)

Il livello predefinito `size="1/2"` è pensato per il pannello amministrativo. Usa `1` su una pagina con caratteri più grandi. Altezza di riga, icona, pulsanti e spaziatura si adattano al livello scelto.

:::example {id="smart-components/alert-bar/sizes" label="Dimensioni 1/2 e 1" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## Stati

### Barra ridotta

`minimized` • [attributi](#attributi)

Una barra che contiene un errore può essere ridotta a una striscia sottile che conserva il colore e il numero degli avvisi. Un clic la espande. Usa `minimized` per mostrarla già ridotta, per esempio per ripristinare la scelta dell’utente tra due pagine. Un nuovo errore nell’elenco la espande automaticamente.

:::example {id="smart-components/alert-bar/state-minimized" label="Barra ridotta" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## Comportamento

### Ordinamento e avvisi multipli

La barra ordina prima gli errori, poi gli avvisi, infine le informazioni. A parità di livello dà precedenza alle voci più recenti in base a `time`. Rimane visibile la prima voce. Dopo le sue azioni, il pulsante «altri N» indica quante voci sono nascoste. Premilo per aprire l’elenco sottostante, dove ogni voce ha un’azione, una conferma di lettura e un comando di chiusura quando previsti. Il pulsante diventa «Nascondi l’elenco». Premi di nuovo il pulsante o `Esc` per chiudere l’elenco: il focus ritorna al pulsante. Non ci sono frecce di scorrimento tra le voci.

Quando la barra è più stretta di 38rem (608 px), icona, testo e comando di chiusura occupano la prima riga. Le azioni e «altri N» vanno sotto il testo. Un’azione conserva la larghezza della propria etichetta: si manda a capo prima il messaggio e, se serve, si spostano le azioni sulla riga successiva.

### Chiusura

- Un **avviso** si nasconde per 24 ore: `sf-alert-bar-close` trasmette `hide: "day"`.
- Un’**informazione** si nasconde in modo permanente: `hide: "always"`.
- Un **errore** rimane visibile. Il suo pulsante riduce l’intera barra.

Una voce chiusa o segnata come letta scompare subito. L’applicazione conserva la scelta dell’utente e omette quella voce dall’elenco successivo; la barra non conserva le preferenze.

### Eventi

Tutti gli eventi risalgono il DOM e attraversano i confini dello shadow DOM.

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-alert-bar-navigate` | `{id, level, href}` | Alla pressione del link di azione. È annullabile: normalmente il browser apre `href`; un’applicazione con router può annullare l’evento e navigare direttamente. |
| `sf-alert-bar-acknowledge` | `{id, level}` | L’utente conferma di aver letto l’avviso. È annullabile. |
| `sf-alert-bar-close` | `{id, level, hide, reason}` | La voce viene chiusa. `hide` è `day` o `always`; `reason` è `close` (pulsante) o `api` (metodo `close()`). È annullabile. |
| `sf-alert-bar-minimize` | `{minimized}` | La barra con un errore viene ridotta (`true`) o espansa (`false`). |

```js
const bar = document.querySelector('sf-alert-bar');
bar.addEventListener('sf-alert-bar-close', (event) => {
  const {id, hide} = event.detail;
  fetch('/api/alerts/hide', {method: 'POST', body: JSON.stringify({id, hide})});
});
```

### Chiusura da JavaScript

`close(id)` richiede la stessa chiusura del pulsante con `reason: "api"`. Restituisce `{outcome: 'applied'}` oppure `{outcome: 'refused', reason}`. I motivi di rifiuto sono `missing` per una voce assente, `danger` per un errore o una voce con `dismissible: false`, e `prevented` se la pagina ha annullato l’evento.

## Accessibilità

- La barra è una regione il cui nome è definito da `label`. In italiano, il nome predefinito è «Avvisi importanti».
- La barra non sposta il focus quando appare. I lettori di schermo non annunciano una barra presente fin dal caricamento. Per le voci aggiunte in seguito, un errore nuovo viene annunciato subito (`role="alert"`), le altre senza interrompere la lettura (`role="status"`).
- I controlli sono pulsanti e link nativi nell’ordine normale di `Tab`. Se la voce rimossa contiene il focus, questo passa al controllo successivo della barra.
- Il testo descrive l’accaduto, così il colore non è l’unico segnale.
- Con `prefers-reduced-motion: reduce` le animazioni sono disattivate.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `size` | stringa | `1/2` | `1/2`, `1` | Regola testo, icone, pulsanti e spaziatura. Usa `1/2` sopra l’intestazione amministrativa e `1` su una pagina con testo più grande. |
| `label` | stringa | — | — | Nome accessibile della regione; in italiano, «Avvisi importanti» per impostazione predefinita. |
| `minimized` | booleano | falso | — | Riduce la barra a una striscia che mostra il numero degli avvisi. Si applica solo se la voce più grave è un errore. L’utente può espanderla premendola. L’applicazione può ripristinare questa scelta; un nuovo errore la espande. |
| `items` | elenco | `[]` | — | Elenco corrente di `{id, level, text, source?, time?, action?: {label, href}, acknowledge?: {label}, dismissible?}`. I livelli sono `error`, `warning`, `info`; l’alias `danger` equivale a `error`. Passa l’elenco tramite la proprietà o un blocco JSON del server e sostituiscilo per ogni aggiornamento. La barra ordina per gravità e per data decrescente (`time` ISO 8601). La prima voce determina il colore. Con `dismissible: false` si impedisce la chiusura di quella voce. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Restituisce | Funzione |
|:---|:---|:---|
| `close(args: object\|string)` | oggetto | Richiede la chiusura della voce con l’`id` indicato ed emette `sf-alert-bar-close` con `reason: api`. Motivi di rifiuto: `missing` (voce assente), `danger` (errore o voce con `dismissible: false`), `prevented` (evento annullato dalla pagina). |

### Eventi

Gli eventi vengono emessi dall’elemento e risalgono il DOM. I verbi dei nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi dell’elemento base vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-alert-bar-navigate` | `{ id: string, level: string, href: string }` | Alla pressione del link di azione. Un router può annullare l’evento e gestire la navigazione. Altrimenti il browser apre `href`. Il clic con modificatore o pulsante centrale apre direttamente il link in un’altra destinazione. |
| `sf-alert-bar-acknowledge` | `{ id: string, level: string }` | L’utente segna la voce come letta. L’applicazione conserva il riconoscimento per tutti gli interessati fino al ripresentarsi dello stato. Se l’evento non viene annullato, la voce scompare fino al successivo aggiornamento dell’elenco. |
| `sf-alert-bar-close` | `{ id: string, level: string, hide: "day" \| "always", reason: "close" \| "api" }` | Chiusura tramite il pulsante o il metodo `close(id)`. Gli avvisi vengono nascosti per 24 ore, le informazioni in modo permanente. La voce scompare subito e l’applicazione ne conserva la preferenza per gli elenchi successivi. Gli errori non possono essere chiusi. |
| `sf-alert-bar-minimize` | `{ minimized: boolean }` | Dopo la riduzione (`true`) o l’espansione (`false`), dovuta al pulsante o a un nuovo errore. L’applicazione può conservare lo stato e impostare `minimized` sulla pagina successiva. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-alert-bar>`, contratto `smart.alert-bar`, versione `1.8.0` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È stato verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Durante il caricamento del codice, il server riserva un blocco con `data-sf-skeleton="block"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Viene annunciata come regione con nome. `Tab` raggiunge il link di azione, il pulsante di conferma, l’orario della voce visibile con il suo suggerimento, «altri N» e il comando di chiusura o riduzione. Nell’elenco aperto raggiunge le azioni, le conferme e le chiusure di ogni riga. Gli orari delle righe sono testo. `Invio` o la barra spaziatrice attivano i pulsanti; `Invio` apre il link. `Esc` chiude l’elenco da qualsiasi punto della barra o dell’elenco e riporta il focus su «altri N». |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/alert-bar` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-alert-bar` |

## Vedi anche

- [Avviso](/it/smart/feedback/alert/) — messaggio nel flusso della pagina.
- [Messaggi temporanei](/it/smart/feedback/toast/) — brevi esiti sopra l’interfaccia.
- Ricetta: [Barra di sistema](/it/recipes/notify/system-bar/).
