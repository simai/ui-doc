---
title: "Elenco di proprietà"
description: "Mostra coppie etichetta-valore per riepiloghi, dati del server, intestazioni di record e parametri di attività."
---

# Elenco di proprietà

:badge[sf-list-description]{variant=outline scheme=on-surface size=1/2} :badge[1.4.1]{variant=outline scheme=on-surface size=1/2}

Usa coppie di etichette e valori per un riepilogo del sito, le informazioni sul server, l’intestazione di un record, i parametri di un’attività o i dati di una licenza. Un valore può essere un link o un percorso monospaziato con pulsante di copia, icona di stato e spiegazione. Il componente presenta dati già disponibili nella pagina. Il caricamento e il salvataggio spettano all’applicazione.

Per modificare i valori sul posto vedi [Proprietà del record](/it/sets/view/properties/).

## Esempio

:::example {id="smart-components/list-description/overview" label="Informazioni sul sito" preview=sandbox log_console=true log_open=false}
:::

## Markup

Passa le righe nella proprietà `items` o nel blocco JSON generato dal server:

```html
<sf-list-description label="Informazioni sul sito">
  <script type="application/json" data-sf-settings>
    {"items": [
      {"label": "Indirizzo", "value": "stoviglie.example", "href": "https://stoviglie.example/"},
      {"label": "Directory principale", "value": "/var/www/stoviglie/public", "mono": true, "copy": true},
      {"label": "Certificato", "value": "Valido fino al 12 dicembre", "status": "success",
       "hint": "Let's Encrypt, rinnovo automatico"}
    ]}
  </script>
</sf-list-description>
```

Campi di una riga:

| Campo | | Significato |
|:---|:---|:---|
| `label` | Obbligatorio | Etichetta. Le voci senza etichetta vengono ignorate. |
| `value` | | Valore testuale; i numeri sono mostrati come tali e gli elementi di un array sono separati da virgole. |
| `id` | | Identificatore incluso nell’evento del link. |
| `mono` | | Carattere monospaziato per percorsi, hash o chiavi. |
| `copy` | | Pulsante di copia dopo il valore. |
| `href` | | Visualizza il valore come link. |
| `status` | | Mostra un’icona di stato per `success`, `warning`, `error` o `info`. Con `neutral` o un valore vuoto non aggiunge un’icona. |
| `hint` | | Riga di spiegazione sotto il valore. |

Le etichette occupano una colonna larga quanto la più lunga, fino al limite di `--sf-list-description-label-width` (40%). I valori iniziano tutti alla stessa altezza orizzontale. In assenza di un titolo sopra l’elenco, assegna un nome per il lettore di schermo con `label`. Se non ci sono righe il componente resta vuoto.

## Varianti

### Disposizione

`layout` • predefinito: `auto` • [attributi](#attributi)

Con `columns` etichette e valori rimangono affiancati. Con `stacked` ogni etichetta sta sopra il proprio valore. Con `auto` la disposizione si adatta: su un telefono e nei pannelli laterali stretti le coppie diventano verticali.

:::example {id="smart-components/list-description/layout" label="Disposizione delle coppie" preview=sandbox}
:::

### Dimensioni

`size` • predefinito: `1` • [attributi](#attributi)

Usa `1/2` per una barra laterale, `1` per la dimensione normale e `2` per una visualizzazione grande. Il livello determina dimensione di etichette, valori, spiegazioni e altezza di riga. Una riga semplice è alta quanto un campo dello stesso livello.

:::example {id="smart-components/list-description/sizes" label="Dimensioni 1/2, 1 e 2" preview=sandbox}
:::

### Divisori

`dividers` • predefinito: disattivato • [attributi](#attributi)

Puoi aggiungere linee sottili fra le righe per separare le voci di un elenco lungo o di una tabella di impostazioni.

:::example {id="smart-components/list-description/dividers" label="Con e senza divisori" preview=sandbox}
:::

### Valori lunghi

`overflow` • predefinito: `wrap` • [attributi](#attributi)

Con `wrap` il testo va a capo, inclusi percorsi e hash, senza allargare la pagina. Con `truncate` il valore occupa una sola riga con puntini di sospensione. Il testo completo appare nel suggerimento e si espande sul posto finché mantiene il focus, dopo un clic o con Tab.

:::example {id="smart-components/list-description/overflow" label="Ritorno a capo e troncamento" preview=sandbox}
:::

## Stati

### Valore assente

`empty-text` • predefinito: «Non impostato» • [attributi](#attributi)

Se manca un valore compare la dicitura di `empty-text`, senza link né pulsante di copia.

:::example {id="smart-components/list-description/empty" label="Valori assenti" preview=sandbox}
:::

## Comportamento

### Navigazione e copia

Un clic su un valore collegato emette prima `sf-list-description-navigate` con `{id, href}`. La pagina può annullare la richiesta per delegare la navigazione al router. Altrimenti il browser apre `href`. I clic con modificatore o pulsante centrale seguono il comportamento del browser. Nell’esempio iniziale il gestore annulla la richiesta e la registra nel log.

Il [pulsante di copia](/it/smart/actions/copy-button/) ha una dimensione inferiore di un livello rispetto all’elenco. È centrato sulla prima riga del valore e non ne aumenta l’altezza.

```js
const facts = document.querySelector('sf-list-description');
facts.addEventListener('sf-list-description-navigate', (event) => {
  event.preventDefault();
  router.go(event.detail.href);
});
```

## Accessibilità

- Il componente genera un elenco di descrizioni `dl`: ogni etichetta è un `dt` e il suo valore un `dd`. Il lettore di schermo può annunciare il numero di coppie e associarle.
- Con `label` l’elenco diventa un gruppo con un nome.
- Il lettore annuncia lo stato prima del valore. L’icona è decorativa.
- Il pulsante di copia ha un nome come «Copia: Indirizzo».
- L’elenco stesso non riceve il focus. Tab raggiunge link, pulsanti di copia e valori troncati. Invio apre un link o attiva la copia.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `label` | stringa | vuoto | — | Nome dell’elenco per i lettori di schermo, se non è già identificato da un titolo. |
| `size` | stringa | `1` | `1/2`, `1`, `2` | Dimensione di etichetta, valore, spiegazione e altezza della riga. Per un pannello laterale usa `1/2`. |
| `layout` | stringa | `auto` | `auto`, `columns`, `stacked`, `grid` | Con `columns` etichette e valori sono affiancati. La colonna delle etichette si adatta al testo più lungo fino a `--sf-list-description-label-width`. Con `stacked` le coppie sono verticali. Con `auto` diventano verticali in una colonna di 20rem o meno e su telefono (sotto `md`), e tornano affiancate in un pannello da 24rem (C180 (3)). Con `grid` crei un riepilogo sotto il titolo del record: ogni etichetta sta sopra il valore e le colonne, larghe almeno 11rem, arrivano fino al numero impostato in `columns`. I valori occupano una sola riga e il testo completo è nel `title`. |
| `columns` | stringa | `4` | `1`, `2`, `3`, `4` | Numero massimo di colonne da almeno 11rem per `layout="grid"`. |
| `dividers` | booleano | falso | — | Aggiunge una linea sottile tra le righe. |
| `overflow` | stringa | `wrap` | `wrap`, `truncate` | Con `wrap` i valori lunghi vanno a capo anche all’interno di percorsi o hash. Con `truncate` vengono troncati con puntini di sospensione; il testo completo resta consultabile al passaggio del puntatore o con il focus. |
| `empty-text` | stringa | — | — | Testo di una voce priva di valore quando non ha una propria dicitura `empty`. Il predefinito italiano è «Non impostato». |
| `heading-level` | intero | `3` | da 2 a 6 | Livello semantico dei titoli di sezione. |
| `items` | elenco | `[]` | — | Voci nell’ordine di visualizzazione, in forma `{label, value, id?, hint?, mono?, numeric?, copy?, href?, status?, badge?, help?, empty?, action?, slot?}`. Inserisci sezioni con `{type: "section", label, id?, action?}`. Passa i dati nella proprietà o in un blocco JSON del server. In `value` puoi usare testo o numeri (con cifre tabulari); tramite proprietà puoi anche passare un nodo DOM o un risultato di rendering Lit, copiandone il testo. Il campo `slot` sostituisce il testo con un contenuto dell’applicazione: `value` rimane il testo da copiare e il suggerimento del valore troncato. Il contenuto personalizzato non crea un link da `href`; uno slot vuoto ripristina il testo. Una voce senza testo né badge usa `empty` o `empty-text`, senza link, copia o stato. `mono` usa un carattere monospaziato, `numeric` cifre tabulari, `copy` un pulsante sempre visibile e `href` un link. `status` imposta un’icona semantica: `success`, `warning`, `error`, `info`; con `neutral` o `none` non la aggiunge. Un badge può essere l’unico indicatore con `none`. `badge` inserisce `sf-badge` con testo, stato o schema ed eventuale icona. `hint` aggiunge una spiegazione, `help` un pulsante di aiuto accanto all’etichetta e `action` un’azione dopo il valore, anche per impostare un valore vuoto. L’azione ha la forma `{label, event?, href?}` ed emette `apply` o, con indirizzo, `navigate`. Il titolo della sezione ha il livello `heading-level` e l’azione si trova alla fine dell’intestazione. Le sezioni condividono una sola colonna delle etichette. Le voci senza etichetta vengono ignorate. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

Il componente non espone metodi pubblici.

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-list-description-navigate` | `{ id: string, href: string }` | Clic su un valore o un’azione con `href`. La pagina può annullare la richiesta per gestire il percorso con un router. In caso contrario il browser segue il link. I clic con modificatore o pulsante centrale mantengono il normale comportamento. |
| `sf-list-description-apply` | `{ action: string, scope: string, ids: array, id: string, kind: string }` | Clic sull’azione senza `href` di una voce o di una sezione. Il campo `action` indica l’evento richiesto (predefinito `edit`), `ids` e `id` identificano la voce o la sezione e `kind` vale `item` o `section`. La pagina può aprire un modulo o una finestra e riassegnare l’elenco. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-list-description>`, contratto `smart.list-description`, versione `1.4.1` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Gruppo identificato da un’etichetta o da `aria-label`. Tab segue l’ordine di lettura fra azioni delle sezioni, aiuti, link, copia, azioni delle voci e valori troncati. Invio attiva l’azione selezionata. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/list-description` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-list-description` |

## Vedi anche

- [Elenco](/it/smart/content/list/) — righe con selezione, azioni e rinomina.
- [Elementi da verificare](/it/smart/feedback/list-attention/) — problemi che richiedono un intervento.
- Ricette: [Scheda di un record](/it/recipes/edit/record-card/) e [Conclusione di un ordine](/it/recipes/edit/checkout/).
