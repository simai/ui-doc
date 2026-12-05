---
title: "Stato vuoto"
description: "Spiega perché un elenco, un pannello o una pagina non mostrano contenuti e propone un’azione quando serve."
---

# Stato vuoto

:badge[sf-empty-state]{variant=outline scheme=on-surface size=1/2} :badge[1.6.10]{variant=outline scheme=on-surface size=1/2}

Uno stato vuoto spiega perché un elenco, un pannello o una pagina non mostrano contenuti. A ogni causa corrisponde una presentazione composta da icona, titolo, spiegazione e, se serve, un’azione.

## Esempio

:::example {id="smart-components/empty-state/overview" label="Quattro motivi"}
:::

## Markup

È sufficiente indicare il motivo. Senza `kind` viene usato `no-data`:

```html
<sf-empty-state kind="nothing-found" heading-level="4"></sf-empty-state>
```

`heading-level` imposta il livello del titolo nella struttura della pagina, da 2 a 6, con 3 come valore predefinito. Per una pagina intera si usa di solito 2; in un pannello, 3 o 4. Il livello non modifica l’aspetto del titolo. Lo slot `actions` accetta pulsanti `sf-button`.

## Varianti

### Motivo

`kind`, `icon`, `heading` • [attributi](#attributi)

| `kind` | Icona | Titolo e testo predefiniti |
|:---|:---|:---|
| `no-data` (predefinito) | `inbox` | «Ancora nessun elemento» / «Compariranno qui una volta aggiunti» |
| `nothing-found` | `search_off` | «Nessun risultato» / «Prova un’altra ricerca o altri filtri» |
| `no-access` | `lock` | «Nessun accesso» / «Chiedi l’accesso a un amministratore» |
| `error` | `error` | «Impossibile caricare» / «Riprova» e pulsante per ripetere l’operazione |
| `first-use` | `inbox` | Primo accesso alla sezione: spiegazione e pulsante principale «Crea» |
| `offline` | `cloud_off` | «Nessuna connessione» e pulsante «Riprova». Il componente richiede un nuovo tentativo anche quando torna la connessione. |
| `processing` | Indicatore di attesa | Operazione in corso senza intervento dell’utente: cosa succede e quanto occorre attendere. Con `value` mostra un anello con la percentuale. |

Le stringhe predefinite vengono dal dizionario della lingua della pagina. Imposta `icon`, `heading` e `text` se serve una spiegazione più precisa, per esempio «Ancora nessuna macchina» e «Crea la prima». Per il titolo usa `heading`: il browser presenta l’attributo HTML `title` come suggerimento al passaggio del puntatore.

:::example {id="smart-components/empty-state/kinds" label="Motivi e testi personalizzati"}
:::

Primo accesso, assenza di connessione e preparazione dei dati:

:::example {id="smart-components/empty-state/more-kinds" label="Primo accesso, offline ed elaborazione"}
:::

### Dimensione

`size` • predefinito: `1` • [attributi](#attributi)

- `size="1/2"` in una tabella o in un pannello;
- `size="1"` per la dimensione predefinita;
- `size="2"` per l’intera pagina.

La dimensione regola icona, stile tipografico del titolo, testo e spaziatura. La larghezza massima è 28rem; puoi modificarla con `--sf-empty-state-max-inline-size`.

:::example {id="smart-components/empty-state/sizes" label="Dimensioni dello stato vuoto"}
:::

### Versione compatta

`layout`, `size`, `text` • [attributi](#attributi)

`layout="inline"` dispone tutto su una riga alta quanto un controllo di dimensione 1/2, con la spaziatura di una voce di elenco. Lo stesso avviene sempre con `size="1/3"`. La riga mostra una piccola icona, il testo (`text`, altrimenti il titolo associato al motivo) e al massimo un link di azione, senza un titolo separato. In menu, elenchi a discesa o risultati di ricerca posizionala fuori dalle voci selezionabili del menu o del `listbox`, così non verrà conteggiata come opzione.

:::example {id="smart-components/empty-state/inline" label="Versione compatta"}
:::

## Comportamento

### Azioni

Inserisci pulsanti `sf-button` nello slot `actions` oppure assegna alla proprietà `actions` un elenco `[{id, text, appearance}]`. I pulsanti generati dalla proprietà seguono la dimensione del componente ed emettono `sf-empty-state-action` con `{id}`. Senza azioni personalizzate, `kind="error"` offre «Riprova» (`id: retry`). Anche un elenco vuoto (`actions = []`) o un pulsante nello slot sostituisce l’azione predefinita. Per ripristinarla, assegna `actions = null`.

```html
<sf-empty-state kind="error" id="failed"></sf-empty-state>
<script>
  failed.addEventListener('sf-empty-state-action', (event) => {
    if (event.detail.id === 'retry') reload();
  });
</script>
```

## Accessibilità

- Con `live="auto"` (predefinito), «Nessun risultato» e gli errori vengono annunciati senza interrompere la lettura (`role="status"`). Gli altri motivi non vengono annunciati. Usa `live="alert"` per un errore conseguente a un’azione dell’utente e `live="off"` quando è l’applicazione a gestire gli annunci.
- Il titolo è un’intestazione HTML del livello specificato da `heading-level`, quindi compare nella struttura della pagina.
- L’icona è decorativa.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `kind` | stringa | `no-data` | `no-data`, `first-use`, `nothing-found`, `no-access`, `error`, `offline`, `processing` | Sceglie icona, tono, titolo e descrizione predefiniti. `first-use` offre «Crea» (id `create`); `error` e `offline` offrono «Riprova» (id `retry`). `offline` richiede un nuovo tentativo al ritorno della connessione. Per un’operazione automatica, `processing` mostra un indicatore al posto dell’icona, o un anello con la percentuale se è impostato `value`. |
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2` | `1/3` usa sempre la versione in linea; `1/2` si usa in una tabella o in un pannello; `2` per una pagina intera. Icona, stile del titolo e testo seguono il livello scelto. La spaziatura segue sf-placeholder a tutte le dimensioni. |
| `icon` | stringa | vuoto | — | Per `no-data` e `first-use` usa l’icona della voce di menu della sezione; il valore di riserva è `inbox`. Per filtri senza risultati puoi impostare `filter_alt_off`. Se omessa, gli altri motivi mantengono la propria icona. |
| `heading` | stringa | vuoto | — | — |
| `value` | numero | — | da 0 a 100 | Solo per `processing`: percentuale intera tra 0 e 100, limitata a questo intervallo. Se presente, il componente mostra sf-progress-ring con la percentuale; altrimenti mostra un indicatore di attesa. La versione in linea mantiene l’indicatore di attesa. Il nome dell’attributo è provvisorio. |
| `text` | stringa | vuoto | — | — |
| `heading-level` | intero | `3` | da 2 a 6 | Livello semantico del titolo nella pagina. Lo stile visivo dipende dalla dimensione. |
| `layout` | stringa | `block` | `block`, `inline` | `inline` crea una riga compatta per menu, elenchi a discesa e ricerca: icona piccola, testo e al massimo un link di azione, senza titolo separato. |
| `live` | stringa | `auto` | `auto`, `alert`, `off` | `auto` annuncia `nothing-found` ed `error` senza interrompere la lettura. `alert` segnala un errore conseguente a un’azione dell’utente; con `off` gli annunci sono gestiti dall’applicazione. |
| `expressive` | booleano | falso | — | Con `size="2"`, per dati mancanti o ricerche senza risultati, aggiunge un cerchio tenue del colore principale dietro l’icona. Elenchi, tabelle e schede mantengono lo stile semplice. Per impostazione predefinita è disattivato. Usa `data-sf-style="expressive"` sulla radice o sul contenitore per attivarlo all’interno; `data-sf-style="strict"` lo disattiva. |
| `actions` | elenco | — | — | — |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

Nessun metodo pubblico.

### Eventi

Gli eventi vengono emessi dall’elemento e risalgono il DOM. I verbi dei nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi dell’elemento base vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-empty-state-action` | `{ id: string, auto: boolean }` | Alla pressione di un’azione: `retry` per `error` e `offline` senza azioni personalizzate, `create` per `first-use`. Con `offline`, l’evento viene emesso anche con `auto: true` quando `online` sulla finestra segnala il ritorno della connessione. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-empty-state>`, contratto `smart.empty-state`, versione `1.6.10` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. Funziona in Studio. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Durante il caricamento del codice, il server riserva un blocco con `data-sf-skeleton="block"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Viene annunciato come stato e il componente assegna il nome. Per i controlli usa `Tab`, `Invio` e la barra spaziatrice. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/empty-state` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-empty-state` |

## Vedi anche

- [Stati vuoti nei componenti compositi](/it/guide/smart-components/data/#stato-vuoto)

- [Scheletro di caricamento](/it/smart/feedback/skeleton/)
- [Visualizzazione dei dati (inglese)](/it/sets/view/table/)
- Ricette: [Struttura del pannello di amministrazione](/it/recipes/navigate/admin-frame/), [Fine dell’elenco](/it/recipes/find/list-bottom/), [Primi passi](/it/recipes/progress/onboarding-checklist/), [Primo rendering della pagina](/it/recipes/progress/first-paint/), [Sezione vuota e prima azione](/it/recipes/progress/empty-state/), [Elenco di record](/it/recipes/find/resource-list/), [Filtri in un pannello laterale](/it/recipes/find/filter-drawer/).
