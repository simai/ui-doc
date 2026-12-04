---
title: "Voce di elenco"
description: "Definisce un’opzione di un elenco a discesa o una riga con etichetta, testo secondario, selezione e riordino."
---

# Voce di elenco

:badge[sf-list-item]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

Una voce definisce valore, etichetta e aspetto di un’opzione di un [elenco a discesa](/it/smart/navigation/dropdown/): testo, icona, casella di controllo, avatar o indicatore colorato. Il menu gestisce il focus, la selezione e il valore del modulo. Nelle interfacce di amministrazione, nelle chat e negli editor puoi usare lo stesso elemento come [riga di un elenco](#riga-di-un-elenco), con testo secondario e riordino da tastiera in `sf-sortable`.

## Esempio

:::example {id="smart-components/list-item/overview" label="Voci con icone e indicatori di colore" preview=sandbox log="sf-list-item-open" log_console=true log_open=false}
:::

## Markup

Inserisci `<sf-list-item>` come figlio diretto di `<sf-dropdown>`. Usa `text` per l’etichetta e `value` per il valore inviato al modulo:

```html
<sf-dropdown name="owner" label="Responsabile" placeholder="Scegli un responsabile">
  <sf-list-item value="anna" kind="avatar" text="Anna Bianchi" avatar-image-url="/team/anna.jpg"></sf-list-item>
  <sf-list-item value="luca" kind="avatar" text="Luca Rossi" avatar-image-url="/team/luca.jpg"></sf-list-item>
</sf-dropdown>
```

L’elenco a discesa legge gli attributi delle voci prima del primo rendering e costruisce le opzioni. Il campo `value` viene inviato nel modulo e nell’evento `change`; se manca viene usato `text`. Il testo visibile dà all’opzione anche il suo nome accessibile. Usa `group` per riunire voci consecutive sotto la stessa intestazione.

Fuori da un elenco a discesa, in assenza di `interactive` e `sortable-item` la voce è statica. Non ha un ruolo interattivo, non riceve il focus e non risponde ai clic. Per un pulsante, un link o una casella di controllo autonoma usa il controllo appropriato.

## Varianti

### Aspetto della riga

`kind`, `text`, `icon` • [attributi](#attributi)

Scegli il contenuto della voce con `kind`:

- `text`: solo etichetta (predefinito).
- `icon`: icona indicata da `icon` prima dell’etichetta.
- `checkbox`: casella di controllo che rispecchia la selezione.
- `avatar`: immagine in `avatar-image-url` e nome in `avatar-title`, oppure `text` se il nome è assente.
- `color`: indicatore colorato. Specifica un’utilità di sfondo in `color-class`, per esempio `bg-error`.

L’attributo `kind` funziona sia nell’elenco a discesa sia su una riga autonoma.

:::example {id="smart-components/list-item/kinds" label="Cinque tipi di riga"}
:::

### Dimensioni

`size` • predefinito: `1` • [attributi](#attributi)

I livelli di `size` sono `1/3`, `1/2`, `1`, `2`, `3`. Se non lo imposti, la voce eredita la dimensione dell’elenco a discesa. Una voce su una riga ha la stessa altezza di un controllo del livello corrispondente.

:::example {id="smart-components/list-item/sizes" label="Dimensioni da 1/3 a 3"}
:::

### Testo secondario

`supporting`, `text`, `icon` • [attributi](#attributi)

Usa `supporting` o un figlio con `slot="supporting"` per aggiungere una riga sotto il titolo nei tipi `text`, `icon` e `checkbox`. Il testo secondario usa un livello inferiore: `1/3` nelle righe `1/3` e `1/2`, `1/2` nella riga `1`, `1` nella riga `2` e `2` nella riga `3`. La riga cresce per ospitarlo.

:::example {id="smart-components/list-item/supporting" label="Testo secondario"}
:::

## Stati

### Voce selezionata

`selected` • [attributi](#attributi)

L’attributo `selected` seleziona l’opzione al caricamento. Una riga autonoma selezionata espone `aria-current="true"`.

:::example {id="smart-components/list-item/state-selected" label="Voce selezionata"}
:::

### Voce disabilitata

`disabled` • [attributi](#attributi)

Con `disabled` l’opzione non si può selezionare e viene saltata dalla navigazione con le frecce.

:::example {id="smart-components/list-item/state-disabled" label="Voce disabilitata"}
:::

## Comportamento

### Riga di un elenco

Fuori da un elenco a discesa, `<sf-list-item>` può rappresentare email, conversazioni, blocchi di un editor o record. Gli slot `leading`, `text` e `trailing` sono gli stessi. Le funzionalità aggiuntive della riga autonoma sono disattivate quando il componente rappresenta un’opzione nel menu.

| Attributo | Funzione |
|:---|:---|
| `interactive` | Attiva passaggio del puntatore, focus, stato selezionato e cursore a mano. Un clic o Invio emettono `sf-list-item-open` con `{id, trigger}`, dove `id` è `value`. I clic sui controlli interni, per esempio nello slot `trailing`, appartengono al controllo e non aprono la riga. |
| `sortable-item="<id>"` | Contrassegna la riga come elemento del contenitore `sf-sortable`. Aggiunge una maniglia all’inizio e `data-sf-sortable-item` al blocco della riga. |
| `pinned` | Mantiene fissa la riga: non compare una maniglia e la riga è esclusa dal riordino. Lo spazio della maniglia rimane riservato per allineare il testo. |

:::example {id="smart-components/list-item/rows" label="Righe di elenco" preview=sandbox log="sf-list-item-open" log_console=true log_open=false}
:::

### Tastiera

**Una posizione di Tab per l’intero elenco.** Le righe interattive e riordinabili condividono una posizione nell’elenco più vicino: `sf-sortable`, `[role="listbox"]`, `[role="list"]` o `[data-sf-list]`; in mancanza di questi, il genitore della riga. Con Tab il focus torna all’ultima riga visitata, oppure a quella selezionata o alla prima disponibile. Le frecce verticali, Home ed End raggiungono le altre righe abilitate. Un controllo in `trailing` ha una sua posizione nella sequenza di Tab. Per mantenerne una sola puoi attribuirgli `tabindex="-1"` e offrire la stessa azione tramite il menu contestuale della riga.

### Riordinare le righe

Con la barra spaziatrice o Invio afferri una riga, con le frecce la sposti e con la barra spaziatrice o Invio la rilasci. Per questo Invio non apre una riga riordinabile; puoi aprirla con un clic. La maniglia compare al passaggio del puntatore e al focus e resta sempre visibile sui dispositivi touch. Lo spazio riservato evita spostamenti del testo. Se gestisci `sf-sortable-move` ridisegnando l’elenco, riordina gli elementi `sf-list-item` stessi.

## Accessibilità

- In un elenco a discesa ogni opzione espone `role="option"`, `aria-selected` e `aria-disabled`. Il nome proviene da `text`; usa `aria-label` se l’etichetta è abbreviata o ambigua.
- L’elenco a discesa gestisce la tastiera: le frecce percorrono le opzioni, Home ed End raggiungono la prima e l’ultima, Invio o la barra spaziatrice selezionano ed Esc chiude.
- Icona, avatar, indicatore di colore e casella di controllo sono decorativi. Non aggiungere link, pulsanti o campi a un’opzione: la sua azione è la selezione.
- Dai a ciascuna opzione un’etichetta comprensibile anche senza il colore dell’indicatore.
- Nell’elenco autonomo il ruolo appartiene al contenitore. La riga selezionata espone `aria-current="true"` e quella disabilitata `aria-disabled="true"`. La riga con focus da tastiera mostra un contorno interno.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `value` | stringa | vuoto | — | Identificatore della riga: valore letto da `sf-dropdown` e incluso nella richiesta di apertura. |
| `kind` | stringa | `text` | `text`, `icon`, `checkbox`, `avatar`, `color` | Contenuto: testo, icona, casella di controllo, avatar o indicatore di colore. |
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Livello che regola testo, immagine e altezza. Una riga semplice corrisponde all’altezza di un controllo dello stesso livello, una doppia al livello successivo. |
| `text` | stringa | vuoto | — | Titolo della riga. |
| `icon` | stringa | `person` | — | Simbolo Material Symbols all’inizio della voce con icona. |
| `disabled` | booleano | falso | — | Usa il colore dello stato disabilitato e ignora l’attivazione. |
| `color-class` | stringa | `bg-tertiary` | — | Utilità di sfondo per il marcatore di colore, per esempio `bg-success`. |
| `avatar-image-url` | stringa | vuoto | — | Immagine della voce con avatar. Se assente, viene mostrato un segnaposto. |
| `avatar-title` | stringa | vuoto | — | Titolo della voce con avatar; se vuoto usa `text`. |
| `supporting` | stringa | vuoto | — | Testo secondario sotto il titolo. |
| `interactive` | booleano | falso | — | Riga interattiva: partecipa al focus condiviso dell’elenco e si apre con un clic o Invio. |
| `sortable-item` | stringa | vuoto | — | Identificatore della riga nel contenitore `sf-sortable`. Mostra la maniglia per trascinarla. |
| `pinned` | booleano | falso | — | Riga fissa di un elenco riordinabile. Lo spazio destinato alla maniglia rimane vuoto. |
| `divided` | booleano | falso | — | Aggiunge sotto la riga un divisore che parte dal testo e arriva al bordo finale. Il divisore è omesso dopo l’ultima riga (C148 (4)). Senza l’attributo le righe non hanno divisori. |
| `lines` | stringa | `1` | `1`, `2` | Numero massimo di righe del titolo prima dei puntini di sospensione. Usa 2 per nomi di documenti o record che si distinguono nel finale (C148 (5)). Il testo secondario occupa sempre una sola riga. Il titolo troncato è disponibile nel suggerimento. |
| `checked` | booleano | falso | — | Spunta la casella di una riga o di un’opzione a selezione multipla. Anche `selected` spunta la casella. |
| `selected` | booleano | falso | — | Contrassegna la riga come selezionata. L’opzione espone `aria-selected`; la riga autonoma con focus condiviso usa `aria-current`. La casella appare selezionata. |
| `aria-label` | stringa | vuoto | — | Nome accessibile in sostituzione del testo per un’opzione o una riga con focus condiviso. Nell’opzione è usato anche come suggerimento. Se vuoto viene usato il testo. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

Ogni attributo ha una proprietà in camelCase, per esempio `iconStart` per `icon-start`. A `template` corrisponde `templateName` e a `value` corrisponde `itemValue`.

### Metodi

Il componente non espone metodi pubblici.

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-list-item-open` | `{ id: string, trigger: "pointer" \| "keyboard" }` | L’utente attiva la riga interattiva con il puntatore o con Invio. Il campo `id` corrisponde a `value`; `trigger` distingue puntatore e tastiera. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-list-item>`, contratto `smart.list-item`, versione `1.7.1` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Il server riserva una riga con `data-sf-skeleton="line"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Richiede un’etichetta o un nome con `aria-label`. I tasti disponibili dipendono dal contesto: frecce, Home, End, Invio, barra spaziatrice ed Esc. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/list-item` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-list-item` |

## Vedi anche

- [Elenco a discesa](/it/smart/navigation/dropdown/) — componente che gestisce le opzioni.
- [Elenco a discesa con classi CSS](/it/components/navigation/dropdown/) — classi delle righe.
