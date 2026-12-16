---
title: "Cronologia"
description: "Presenta su una linea verticale una breve serie di eventi raggruppati per giorno, per esempio le ultime attività, un registro di audit o la storia di un record."
---

# Cronologia

:badge[sf-list-timeline]{value=1.7.0 variant=outline scheme=on-surface size=1/2}

Usa una cronologia per una serie di eventi da leggere dall’alto: le ultime attività del server, un registro di audit, la storia di un record, le notifiche o l’esecuzione dei processi. Ogni evento si trova su una linea verticale con indicatore di stato, titolo, ora, autore e descrizione. Gli eventi dello stesso giorno condividono un’intestazione. In fondo può comparire il pulsante «Mostra altro».

Per conversazioni o registri di output in cui si legge a partire dalla voce più recente in fondo, usa un [feed](/it/smart/content/list-feed/).

## Esempio

:::example {id="smart-components/list-timeline/overview" label="Attività" preview=sandbox log_console=true log_open=false}
:::

## Markup

Fornisci gli eventi nell’ordine in cui devono apparire, come JSON generato sul server oppure tramite la proprietà `items`:

```html
<sf-list-timeline has-more>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "backup", "time": "2026-10-27T11:58:00+01:00", "status": "success",
       "title": "Backup del sito creato", "actor": "Pianificatore",
       "text": "1,2 GB, conservato per 30 giorni"},
      {"id": "update", "time": "2026-10-27T09:05:00+01:00", "icon": "system_update_alt",
       "title": "Pannello aggiornato", "href": "/updates/"}
    ]}
  </script>
</sf-list-timeline>
```

Campi di un evento:

| Campo | Obbligatorio | Descrizione |
|:---|:---|:---|
| `id` | Sì | Identificatore dell’evento. I duplicati vengono ignorati. |
| `title` | Sì | Descrizione breve di quanto accaduto. |
| `time` | | Istante in formato ISO 8601 con offset (per esempio `2026-10-27T11:58:00+01:00`) o in millisecondi. In sua assenza l’evento si unisce al giorno del precedente. |
| `status` | | Stato: success, warning, error o info; il predefinito è neutral. |
| `icon` | | Icona al posto del punto, per esempio add_circle o system_update_alt. |
| `actor` | | Autore come nome o `{name, avatar, hue, system}`. Avatar e nome in grassetto precedono la riga. |
| `state` | | Con done, current o upcoming l’evento rappresenta una [fase](#fasi). |
| `text` | | Testo sotto il titolo. |
| `href` | | Trasforma il titolo in un link. |

L’applicazione stabilisce l’ordine. Gli eventi consecutivi dello stesso giorno condividono un’intestazione sia quando parti dai più recenti, come in uno storico, sia quando inizi dai più vecchi, come in un registro.

## Varianti

### Raggruppamento per giorno

`group` • predefinito: `day` • [attributi](#attributi)

Con `day` ogni giorno ha un’intestazione nel fuso orario selezionato: «Oggi», «Ieri», il giorno della settimana per i giorni recenti o una data. Con `none` ottieni un unico elenco, a cui puoi assegnare un nome accessibile con `label`. Il livello dei titoli giornalieri si imposta con `heading-level` (predefinito `3`). Per il markup personalizzato usa le classi dell’[intestazione di gruppo](/it/smart/content/list/#intestazione-di-gruppo).

:::example {id="smart-components/list-timeline/group" label="Eventi per giorno e in un unico elenco" preview=sandbox}
:::

### Ora

`time-format`, `now` • predefinito: `auto` • [attributi](#attributi)

Con `relative` compare un’indicazione come «2 minuti fa». Con `exact` compare l’ora («11:58»), insieme alla data se il raggruppamento per giorno è disattivato. In modalità automatica sotto il titolo del giorno appare l’ora. Il suggerimento mostra sempre data e ora esatte.

`now` è l’istante di riferimento per calcolare tempi relativi e giorni. In sua assenza vale l’orologio del lettore: i tempi relativi si aggiornano ogni minuto e i gruppi cambiano a mezzanotte. Negli esempi `now` è fisso per mantenere stabili le etichette.

:::example {id="smart-components/list-timeline/time-format" label="Ora relativa e ora esatta" preview=sandbox}
:::

### Fasi

Campo `state` dell’evento • [campi dell’evento](#markup)

La cronologia può mostrare le fasi di un ordine, della migrazione di un sito o della revisione di un documento. Assegna a ogni evento uno stato di avanzamento: `done` per le fasi completate, `current` per quella in corso, `upcoming` per quelle future. La forma identifica la fase e il colore ne segnala lo stato:

- Fase completata: punto pieno nel colore di accento.
- Fase corrente: punto pieno circondato da un anello, con un piccolo spazio tra i due.
- Fase futura: cerchio vuoto con bordo attenuato.

Con `icon` la stessa distinzione si applica al cerchio intorno all’icona. Gli stati `success`, `warning` ed `error` modificano il colore preservando la forma: per esempio una fase corrente con avviso ha un punto giallo circondato da un anello. Il lettore di schermo identifica la fase corrente attraverso `aria-current="step"`.

:::example {id="smart-components/list-timeline/steps" label="Fasi di un ordine e di una migrazione" preview=sandbox}
:::

### Densità

`density` • predefinito: `normal` • [attributi](#attributi)

Con `normal` il testo va a capo e gli eventi sono separati da uno spazio. Con `compact` ogni evento occupa una sola riga, alta quanto un campo della stessa misura, e il testo lungo termina con i puntini di sospensione.

:::example {id="smart-components/list-timeline/density" label="Densità normale e compatta" preview=sandbox}
:::

### Dimensioni

`size` • predefinito: `1` • [attributi](#attributi)

Usa `1/2` per una barra laterale, `1` per la misura normale e `2` per la versione grande. La misura si applica a titolo, ora, testo e indicatore.

:::example {id="smart-components/list-timeline/sizes" label="Misure 1/2, 1 e 2" preview=sandbox}
:::

## Stati

### Nessun evento

`empty-text` • predefinito: «Ancora nessun evento» • [attributi](#attributi)

Quando l’elenco è vuoto compare una sola riga di testo secondario.

:::example {id="smart-components/list-timeline/empty" label="Cronologia vuota" preview=sandbox}
:::

### Caricamento della pagina successiva

`has-more`, `loading` • [attributi](#attributi)

Con `has-more` compare «Mostra altro» dopo l’ultimo evento. Durante `loading` il pulsante mostra il caricamento e blocca ulteriori richieste.

:::example {id="smart-components/list-timeline/more" label="Pulsante Mostra altro" preview=sandbox}
:::

Nell’esempio a inizio pagina il pulsante aggiunge gli eventi successivi in fondo e poi scompare.

## Comportamento

### Pagina successiva

«Mostra altro» emette `sf-list-timeline-load-more` con `{direction: "after", after}`, dove `after` è l’identificatore dell’ultimo evento visualizzato. L’applicazione attiva `loading`, aggiunge gli eventi ricevuti a `items` e rimuove `has-more` quando raggiunge la fine.

```js
const timeline = document.querySelector('sf-list-timeline');
timeline.addEventListener('sf-list-timeline-load-more', async (event) => {
  timeline.loading = true;
  const page = await loadEvents({after: event.detail.after});
  timeline.items = [...timeline.items, ...page.items];
  timeline.hasMore = page.hasMore;
  timeline.loading = false;
});
```

### Link nel titolo

Attivando il titolo con un link viene emesso `sf-list-timeline-navigate` con `{id, href}`. Un’applicazione con un router può annullare l’evento e gestire la navigazione; altrimenti il browser segue `href`. Nell’esempio il link è nel titolo «Pannello aggiornato».

## Accessibilità

- Ogni giorno ha un titolo di livello `heading-level`. I suoi eventi formano un elenco ordinato identificato da quel titolo.
- Lo stato è espresso a parole. Il segno grafico è decorativo.
- L’elemento `time` contiene l’istante preciso.
- L’applicazione decide quali nuovi eventi annunciare al lettore di schermo.
- La cronologia lascia il focus ai suoi controlli. Tab percorre i link e il pulsante «Mostra altro». Invio segue un link; Invio o la barra spaziatrice attivano un pulsante.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `label` | stringa | vuoto | — | Nome accessibile dell’elenco quando non sono presenti gruppi giornalieri né un titolo che lo identifichi. |
| `group` | stringa | `day` | `day`, `none` | Con day raggruppa gli eventi consecutivi in base al giorno nel fuso time-zone o in quello del lettore. Le etichette usano «Oggi», «Ieri», il giorno della settimana o la data. Con none mostra un solo elenco. |
| `time-format` | stringa | `auto` | `auto`, `relative`, `exact` | auto segue sf-time: sotto un titolo giornaliero mostra l’ora («14:32») anche nella prima ora; senza gruppi può mostrare «5 minuti fa», «ieri, 19:40» o «5 novembre». relative mostra sempre il tempo relativo, exact mostra l’ora o data e ora senza gruppi. Il suggerimento al passaggio del puntatore o al focus mostra l’istante completo, espresso in ISO in datetime. |
| `time-zone` | stringa | vuoto | — | Fuso IANA del sito o dell’utente, per esempio Europe/Rome, applicato a tutti gli sf-time, alle intestazioni e al passaggio di giorno a mezzanotte. In assenza di valore o con un nome sconosciuto al browser vale il fuso del lettore. |
| `now` | stringa | vuoto | — | Istante di riferimento in ISO 8601 passato a ogni sf-time. Senza valore si usa l’orologio del lettore; le ore relative si aggiornano periodicamente e le intestazioni a mezzanotte. |
| `collapse` | intero | `5` | da 0 | Numero di eventi consecutivi dello stesso autore e tipo da mostrare prima di comprimere i successivi dello stesso giorno. Un solo evento rimanente resta visibile. Esclude gli eventi senza autore e le fasi. Il pulsante espande gli eventi sul posto, annuncia l’espansione e porta il focus sul primo elemento rivelato. Con 0 il raggruppamento è disattivato. |
| `sticky-headings` | booleano | falso | — | Durante lo scorrimento lascia visibili le intestazioni su uno sfondo opaco. |
| `size` | stringa | `1` | `1/2`, `1`, `2` | Misura della riga e del testo principale; metadati, indicatore .sf-featured-icon e avatar usano una misura inferiore. Per una barra laterale scegli 1/2. |
| `heading-level` | intero | `3` | da 2 a 6 | Livello semantico dei titoli dei giorni. |
| `has-more` | booleano | falso | — | Indica che esistono altri eventi. Dopo l’ultimo compare «Mostra altro» che emette sf-list-timeline-load-more. |
| `loading` | sì/no | no | — | Pagina successiva in arrivo: il pulsante mostra lo stato occupato e non richiede altro. Finché non ci sono eventi (prima pagina), l’elenco mostra tre righe segnaposto e viene annunciato «Caricamento…», non una riga vuota (1.7). |
| `empty-text` | stringa | — | — | Testo secondario per l’elenco vuoto. In italiano il predefinito è «Ancora nessun evento». |
| `items` | elenco | `[]` | — | Eventi nell’ordine di visualizzazione (prima i più recenti, come in una cronologia, o prima i più vecchi, come in un registro), ognuno `{id, title, time?, text?, note?, actor?, status?, icon?, href?, kind?, state?, change?, changes?, items?, summary?, slot?}`. `time` accetta data e ora ISO 8601 (con offset) o millisecondi ed è reso da sf-time. `actor` accetta il nome o `{name, avatar?, hue?, system?}`: una riga sf-avatar e il nome in grassetto all’inizio della frase (per un autore di sistema solo il nome). `status` (success, warning, error, info; neutro per impostazione predefinita) tinge l’indicatore: error, warning e success lo colorano, info è annunciato a parole. `icon` è il simbolo sull’indicatore (`.sf-featured-icon`), altrimenti il simbolo del tipo (comment usa chat_bubble, sms usa phone_iphone), altrimenti un punto. Il tipo `comment` mette `text` in un riquadro sotto la riga dei dettagli. `note` (1.7) sono parole dell’host per qualsiasi evento (il motivo della modifica di un campo) nello stesso riquadro sotto la riga dei dettagli. `state` (done, current, upcoming) disegna gli eventi come fasi, current riceve `aria-current=step`. `change {label, before, after}` (o l’elenco `changes`) viene reso con sf-change. `href` trasforma il titolo in un link. `items` sono eventi annidati (stessi campi; id univoci nell’intero elenco; fino a tre livelli): sono compressi sotto una riga di espansione discreta con `summary`, altrimenti «Altri N eventi», e al clic vengono disegnati sul posto un livello più piccoli: tappe di un percorso, spostamenti di un pacco, la parte centrale di un registro lungo. `slot` indica uno slot dell’elemento: contenuto dell’host sotto la riga dei dettagli dell’evento (scheda del corriere, pulsanti). Proprietà o isola JSON stampata dal server; l’host vi aggiunge la pagina successiva. Un evento senza id o titolo, o con un id già incontrato, viene ignorato. |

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
| `sf-list-timeline-navigate` | `{ id: string, href: string }` | All’attivazione di un titolo con link. Il router può annullare l’evento e gestire la navigazione. Altrimenti il browser segue href. Un clic con modificatore o con il pulsante centrale conserva il comportamento nativo senza emettere la richiesta. |
| `sf-list-timeline-load-more` | `{ direction: string, after: string }` | Quando viene attivato «Mostra altro». direction è after e after è l’id dell’ultimo evento. L’applicazione imposta loading, aggiunge gli eventi a items e rimuove has-more dopo l’ultima pagina. |
| `sf-list-timeline-expand` | `{ run: string, ids: string, count: number }` | All’espansione di una serie. Il focus si sposta sul primo evento rivelato. run indica il suo id, ids gli identificatori espansi e count il numero. L’applicazione può usare questo segnale per recuperare i dettagli in seguito. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-list-timeline>`, contratto `smart.list-timeline`, versione `1.7.0` |
| Distribuzione | Versione del Framework `ui-87018fb0417e` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Elenco identificato da un’etichetta o da aria-label. Tab percorre titoli con link, sf-time con suggerimenti, comandi di espansione e «Mostra altro». Invio segue un link, Invio o la barra spaziatrice attivano i pulsanti ed Escape chiude il suggerimento dell’orario. |
| Sorgente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list-timeline` |
| Regola delle classi | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list-timeline` |

## Vedi anche

- [Feed](/it/smart/content/list-feed/) — voci da leggere a partire dalla più recente in fondo.
- [Elenco](/it/smart/content/list/) — righe con cui si può interagire.
- Ricette: [Scheda di un record](/it/recipes/edit/record-card/), [Panoramica con riquadri](/it/recipes/notify/dashboard/) e [Stato di un ordine o di una richiesta](/it/recipes/progress/order-status/).
