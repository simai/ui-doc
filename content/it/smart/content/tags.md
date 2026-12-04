---
title: "Tag"
description: "Presenta una categoria, un filtro, un valore selezionato o uno stato come breve etichetta che può essere selezionata o rimossa."
---

# Tag

:badge[sf-tag]{variant=outline scheme=on-surface size=1/2} :badge[1.13.2]{variant=outline scheme=on-surface size=1/2}

Un tag identifica una categoria, un valore selezionato, un filtro o uno stato. Può essere statico o selezionabile e può offrire un pulsante di rimozione separato. Per una semplice indicazione accanto a un elemento puoi usare un [badge](/it/smart/feedback/badges/).

Per ottenere lo stesso aspetto con markup statico senza JavaScript, usa le [classi dei tag](/it/components/content/tags/) su cui si basa il componente.

## Esempio

:::example {id="smart-components/tags/overview" label="Filtri" preview=sandbox log="change sf-tag-close" log_console=true log_open=false}
:::

## Markup

Assegna un’etichetta al tag:

```html
<sf-tag text="Design"></sf-tag>
```

`text` è l’etichetta visibile. Gli slot `leading`, `text`, `count`, `avatar` e `close` consentono di sostituire le rispettive parti con markup personalizzato. Le decorazioni restano fuori dalla sequenza di Tab. Nello slot `close` inserisci un solo pulsante nativo con un nome accessibile.

## Varianti

### Contenuto

`kind`, `count`, `icon` • [attributi](#attributi)

`kind` determina il contenuto e il comportamento del tag:

- `default` — etichetta con contatore `count` facoltativo. È il comportamento di un semplice `<sf-tag>`, come per la versione con classi.
- `checkbox` — pulsante di selezione con segno di spunta, da abilitare esplicitamente.
- `icon` — icona indicata in `icon` prima del testo.
- `color` — punto colorato tramite la classe di sfondo in `color-class`.
- `avatar` — immagine da `avatar-image-url` o iniziali da `avatar-text`.

:::example {id="smart-components/tags/kinds" label="Cinque tipi di tag"}
:::

### Stato

`status` • [attributi](#attributi)

Con `status` puoi indicare uno stato del vocabolario comune: `info`, `success`, `warning` oppure `error`. Senza questo attributo il tag resta neutro.

:::example {id="smart-components/tags/status" label="Stato"}
:::

### Aspetto

`appearance` • predefinito: `default` • [attributi](#attributi)

Usa `appearance` per adattare un tag neutro allo sfondo. Puoi usare `default`, scegliere `outline` (anche `surface`) per uno sfondo leggero con bordo oppure `ghost` per mostrare lo sfondo solo al passaggio del puntatore. Per un tag di stato il colore è determinato dallo stato.

:::example {id="smart-components/tags/appearance" label="Aspetti default, surface e ghost"}
:::

### Dimensioni

`size` • predefinito: `1/2` • [attributi](#attributi)

Le dimensioni disponibili sono `1/3`, `1/2`, `1`, `2` e `3`; la predefinita è `1/2`. Il pulsante di rimozione resta allineato al testo e non aumenta l’altezza del tag. L’area attiva misura sempre 24 × 24 px, mentre la croce cresce con il tag.

:::example {id="smart-components/tags/sizes" label="Dimensioni da 1/3 a 3"}
:::

### Densità

`spacing` • predefinito: `normal` • [attributi](#attributi)

Come nei pulsanti, `spacing` modifica la spaziatura verticale. I valori sono `compact`, `normal`, `comfortable` e `spacious`.

:::example {id="smart-components/tags/spacing" label="Quattro livelli di spaziatura"}
:::

### Contatore e rimozione

`count`, `closable`, `icon` • [attributi](#attributi)

Nel tag `default`, `count` aggiunge un numero dopo l’etichetta. Con `closable` compare un pulsante di rimozione separato. I tipi `icon`, `color` e `avatar` lo mostrano già: puoi nasconderlo con `closable="false"`. Per `checkbox` e `default` occorre attivarlo esplicitamente.

:::example {id="smart-components/tags/count-close" label="Contatore e rimozione"}
:::

### Allineamento alla riga

`inline`, `line` • [attributi](#attributi)

Con `inline` il tag si allinea al testo di un altro controllo senza spaziatura verticale. In una cella di tabella indica la dimensione del testo in `line` (`1/2`, `1` o `2`): il tag usa la misura inferiore e la riga mantiene la sua altezza.

:::example {id="smart-components/tags/inline" label="Tag in linea"}
:::

## Stati

### Selezionato

`active`, `kind` • [attributi](#attributi)

`active` seleziona il tag di tipo `checkbox`.

:::example {id="smart-components/tags/state-active" label="Tag di selezione con e senza active"}
:::

### Disabilitato

`disabled` • [attributi](#attributi)

`disabled` impedisce l’attivazione, la selezione e la rimozione del tag e la conseguente emissione degli eventi.

:::example {id="smart-components/tags/state-disabled" label="Tag disabilitati"}
:::

## Comportamento

### Selezione

Il tag `kind="checkbox"` è un pulsante di selezione. Quando lo attivi, cambia `active` e viene emesso l’evento `change`, che risale nel DOM. Il nuovo stato si legge in `event.detail.active` e il tag in `event.target`.

:::example {id="smart-components/tags/filter" label="Filtro degli articoli" preview=sandbox log="change" log_open=false}
:::

### Rimozione

Il pulsante di rimozione emette `sf-tag-close`: l’evento risale nel DOM con `event.detail` vuoto e il tag in `event.target`. L’applicazione rimuove il tag dopo aver accettato la richiesta.

```js
tags.addEventListener('sf-tag-close', (event) => {
  removeValue(event.target.getAttribute('text'));
  event.target.remove();
});
```

La seconda riga dell’[esempio](#esempio) illustra questo comportamento: attivando la croce si rimuove il tag e il focus passa al tag più vicino con un pulsante.

Da codice puoi usare `onToggle()` per cambiare la selezione o `onClose()` per emettere la richiesta di rimozione.

### Tag che apre un contenuto

Per i tipi diversi da `checkbox`, l’attributo `interactive` trasforma l’etichetta in un pulsante distinto dal pulsante di rimozione. Per esempio, in un filtro l’etichetta apre il menu delle condizioni mentre la croce elimina il filtro. Il gestore di `click` riceve l’attivazione dell’etichetta e quello di `sf-tag-close` la richiesta di rimozione.

## Accessibilità

- Un tag statico è semplice testo. Solo i pulsanti nativi entrano nella sequenza di Tab: il selettore, l’etichetta interattiva e il pulsante di rimozione.
- Il selettore comunica il suo stato con `aria-pressed`. Il nome è il testo visibile; usa `aria-label` per chiarire un’abbreviazione.
- Dai al pulsante di rimozione un nome specifico, per esempio «Rimuovi Milano». Il componente forma questo nome dall’etichetta del tag. Puoi sostituirlo con `close-label`. Senza testo né nome accessibile il pulsante si chiama «Rimuovi».
- Invio e la barra spaziatrice attivano il pulsante che ha il focus. L’indicatore di focus da tastiera mantiene le dimensioni del tag.
- Dopo la rimozione porta il focus sul tag adiacente o sul campo di selezione.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `kind` | stringa | `default` | `checkbox`, `icon`, `default`, `color`, `avatar` | Contenuto del tag: etichetta semplice (`default`, C280), selettore esplicito (`checkbox`), icona, colore o avatar. L’alias `quantity` equivale a `default`. Fino al 1º gennaio 2027 i tag senza `kind` usati come selettori (con gestore di `change` o in un `sf-tag-group` con selezione) continuano a funzionare e sono segnalati in `SF.deprecations`. |
| `status` | stringa | vuoto | vuoto, `info`, `success`, `warning`, `error` | Stato del tag. Un tag interattivo o rimovibile prende la tonalità del badge di pari stato. Un tag statico viene rappresentato come badge tonale. Lascia vuoto per un tag neutro. |
| `appearance` | stringa | `default` | `default`, `outline`, `ghost`, `surface` | Aspetto di un tag neutro, indipendente da `kind`. Con `outline` ha sfondo leggero e bordo sottile; con `ghost` lo sfondo compare al passaggio del puntatore. L’alias `surface` equivale a `outline` fino al 1º gennaio 2027. I tag di stato conservano il proprio colore. |
| `size` | stringa | `1/2` | `1/3`, `1/2`, `1`, `2`, `3` | Dimensione del testo e della spaziatura. |
| `line` | stringa | vuoto | vuoto, `1/2`, `1`, `2` | Altezza della riga di testo in cui inserire il tag. Il componente usa un tag di una misura inferiore così da non allargare la riga della tabella. Ha la precedenza su `size` e `inline`. |
| `height` | stringa | `default` | `low`, `default`, `high`, `highest` | Altezza del tag sulla stessa scala di sf-button. I livelli low, default, high e highest corrispondono alle classi sf-tag--height-&lt;height&gt;; il livello default non aggiunge una classe. I valori sconosciuti equivalgono a default. |
| `inline` | booleano | falso | — | Allinea il tag al testo di un altro campo senza spaziatura verticale. La rimozione usa un pulsante alto quanto la riga; la variabile `--sf-tag--line` imposta l’altezza. |
| `text` | stringa | vuoto | — | Etichetta visibile. |
| `href` | stringa | vuoto | — | Indirizzo del tag. Il tag diventa un unico link senza spunta né croce, con sottolineatura al passaggio del puntatore (C145 (6)). Accetta URL relativi e gli schemi `http`, `https`, `mailto` e `tel`. |
| `key` | stringa | vuoto | — | Identificatore per `selected` e `selected-ids` in sf-tag-group. In sua assenza viene usato il testo. |
| `count` | stringa | vuoto | — | Contatore dopo l’etichetta, per esempio 5 o 99+. |
| `icon` | stringa | vuoto | — | Nome dell’icona decorativa del Framework. |
| `color-class` | stringa | vuoto | — | Classe di sfondo per il punto colorato, per esempio `bg-primary`. |
| `color` | stringa | vuoto | — | Per `kind="color"`, nome di un colore della tavolozza statica come `red`, `teal` o `violet`, oppure colore esadecimale approssimato alla tinta più vicina. Il colore è rappresentato da un punto prima del testo (8 px alla dimensione predefinita `1/2`); il tag resta neutro (C145 (7)). |
| `avatar-image-url` | stringa | vuoto | — | URL dell’avatar. Il testo visibile rimane il nome accessibile. |
| `avatar-text` | stringa | vuoto | — | Iniziali da usare in assenza di immagine. |
| `avatar-status` | stringa | vuoto | — | Stato dell’avatar per i template personalizzati. Il template predefinito non lo visualizza. |
| `disabled` | booleano | falso | — | Disattiva selezione e rimozione. |
| `closable` | booleano | falso | — | In assenza dell’attributo, icon, color e avatar sono rimovibili mentre checkbox e default non lo sono. Impostalo per consentire la rimozione di qualsiasi tipo. |
| `interactive` | booleano | falso | — | Rende l’etichetta un pulsante distinto dalla rimozione, per esempio per aprire un menu di filtri. Ignorato nei tag checkbox. Un tag interattivo senza `kind` non diventa un selettore, neppure in sf-tag-group o con un gestore di change. |
| `close-label` | stringa | — | — | Nome accessibile del pulsante di rimozione. Per impostazione predefinita usa il nome del tag, per esempio «Rimuovi Milano»; per un tag senza testo né aria-label usa «Rimuovi». |
| `active` | booleano | falso | — | Stato del tag di selezione. Il componente aggiorna il valore e lo comunica con `change`. |
| `aria-label` | stringa | vuoto | — | Nome accessibile facoltativo del tag di selezione. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del template. |
| `root-class` | stringa | vuoto | — | Classi CSS da aggiungere all’elemento. |
| `root-style` | stringa | vuoto | — | Stili personalizzati, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Restituisce | Funzione |
|:---|:---|:---|
| `onToggle()` | — | Cambia lo stato di un tag di selezione abilitato e comunica il nuovo valore. |
| `onClose()` | — | Emette la richiesta di rimozione per un tag rimovibile e abilitato. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `change` | `{ active: boolean }` | Quando cambia lo stato di selezione. |
| `sf-tag-close` | oggetto vuoto | Quando viene richiesta la rimozione. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-tag>`, contratto `smart.tag`, versione `1.13.2` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Fornisci un’etichetta o un nome con `aria-label`. I pulsanti si raggiungono con Tab e si attivano con Invio o la barra spaziatrice. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/tag` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-tag` |

## Vedi anche

- [Tag con classi](/it/components/content/tags/) — versione statica.
- [Badge](/it/smart/feedback/badges/) — indicatore statico di uno stato o di un numero.
- Ricetta: [Filtri in un pannello laterale](/it/recipes/find/filter-drawer/).
