---
title: "Sommario"
description: "Collega le sezioni di una pagina e indica quella corrente durante lo scorrimento. Può apparire in colonna, in una riga compatta, come trattini o come schede con ancore."
---

# Sommario

:badge[sf-contents]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

Il sommario collega le sezioni di una singola pagina e segnala quella corrente mentre il lettore scorre. Le quattro disposizioni si adattano alla documentazione, alle pagine di aiuto, agli articoli lunghi e ai moduli di impostazioni. Per passare a una pagina adiacente usa [Navigazione tra pagine](/it/smart/navigation/pager/). Per le sezioni del sito usa il [Menu](/it/smart/navigation/menu/).

## Esempio

:::example {id="smart-components/contents/overview" label="Colonna" preview=sandbox}
:::

## Markup

Aggiungi un singolo elemento.

```html
<sf-contents target="#article"></sf-contents>
```

Per impostazione predefinita, il componente raccoglie `h2` e `h3` intestazioni dalla pagina `<main>` , o da `<body>` se non esiste un elemento principale. Impostare `target` a un selettore CSS per specificare un altro contenitore. Posizionare il contenuto accanto a un articolo in una cella di griglia. Vedere [ Assegnare una colonna appiccicosa abbastanza altezza ](#altezza-necessaria-per-una-colonna-fissa-durante-lo-scorrimento) per il layout.

- `levels` seleziona un livello di titolo ( `2`) o un intervallo ( `2-3` per impostazione predefinita). I livelli più profondi sono rientrati.
- Una voce senza `id` ne ricava una dal suo testo. Le intestazioni all'interno del `[hidden]` o del `[data-sf-contents-skip]` vengono saltate.
- `label` imposta l'intestazione dell'elenco e il nome di navigazione. È predefinito in "In questa pagina" nella lingua della pagina.

Fornire un elenco preparato attraverso la proprietà `items` o collegamenti all'interno dell'elemento. Vedere [ Fonti di sezione ](#origine-delle-sezioni).

## Varianti

`layout` Scegli la lista, la lista e il suo comportamento sono gli stessi.

| `layout` | Cos'e' questo? | Dove |
| :--- | :--- | :--- |
| `column` | Titolo e elenco della riga, nella sezione corrente · barra; incolla | Documentazione e background sullo schermo |
| `sheet` | Un pulsante con la sezione corrente e la riga sotto; apre l'elenco | Telefono, colonna stretta |
| `rail` | Una breve barra per sezione sul bordo, con ° più lungo attuale; i nomi sono visti nella direzione e nel fuoco | Articoli e lendings dove l'indice non dovrebbe distrarsi |
| `bar` | Una linea di ancore attaccata, che è segnata. | moduli e pagine di configurazione lunghe |
| `auto` | `column` della fase `collapse` e più, `sheet` ~ | pagina di documentazione su qualsiasi larghezza |

Vedere [esempio ](#esempio)  nella parte superiore per il layout della colonna.

### Riga compatta

`layout` • valore predefinito `auto` • [riferimento](#attributi)

Con `layout="sheet"`, un singolo pulsante mostra la sezione corrente con una riga di avanzamento di lettura sotto di essa. Attivarla per aprire l'elenco. Selezionando una sezione, premendo `Escape` o facendo clic all'esterno la chiude.

:::example {id="smart-components/contents/sheet" label="Pulsante"}
:::

### Tacche sul bordo

`layout` • valore predefinito `auto` • [riferimento](#attributi)

Con `layout="rail"`, ogni sezione ha un segno breve e la sezione corrente ne ha uno più lungo. I nomi appaiono sul hover e si concentrano e rimangono sempre disponibili come nomi di collegamento per i lettori di schermo.

:::example {id="smart-components/contents/rail" label="Tacche sul bordo"}
:::

### Schede con link alle sezioni

`layout` • valore predefinito `auto` • [riferimento](#attributi)

Utilizzare `layout="bar"` per una riga di ancoraggi sopra le sezioni. La sezione corrente è sottolineata. La riga si attacca in alto mentre scorre, che si adatta a un modulo lungo con tutte le sezioni su una pagina.

:::example {id="smart-components/contents/bar" label="Schede con link alle sezioni"}
:::

Sezioni che non si adattano al movimento, in ordine e senza divisione, in un menu “Altro (n)” finale. Come con [ Tabs ](/it/smart/navigation/tabs/), la sezione corrente rimane visibile. Impostare `overflow="scroll"` per scorrere orizzontalmente invece.

:::example {id="smart-components/contents/bar-narrow" label="Stretta fila con Altro"}
:::

### Disposizione in base alla larghezza

`layout`, `collapse` • [riferimento](#attributi)

`layout="auto"` (predefinito) disegna una colonna dal gradino `collapse` e la linea più ampia e disconnessa . `collapse` ° ° step dalla rete SIMAI Framework: `sm` (32rem), `md` (44rem), `lg` (60rem, predefinito), `xl` (72rem). La transizione è stata fatta con la regola `@media` negli stili del componente, quindi il primo disegno è corretto e senza script. Nell'esempio `collapse="sm"`, abbassare la finestra di visualizzazione e la colonna diventerà pulsante.

:::example {id="smart-components/contents/auto" label="Colonna" preview=sandbox}
:::

### Dimensione

`size` • valore predefinito `1/2` • [riferimento](#attributi)

L'impostazione `size` si applica al testo e al pulsante di riga pieghevole. Utilizzare `1/2` (default) o `1`.

:::example {id="smart-components/contents/sizes" label="Due taglie"}
:::

### Linea

`line` • valore predefinito `own` • [riferimento](#attributi)

Gli elementi della colonna si siedono lungo una linea sottile, con un segmento che segna la sezione corrente. Con `own`, il componente disegna la propria linea. Con `edge`, posizionalo a filo contro il divisore della colonna in modo che il marcatore lo sovrapponga. Con `none`, solo il colore segna la sezione corrente.

:::example {id="smart-components/contents/line" label="Linea componente, divisore di colonne o nessuna linea"}
:::

### Voci annidate

`expand` • valore predefinito `all` • [riferimento](#attributi)

Utilizzare `expand="all"` per mostrare tutti i livelli. Usare `expand="current"` per espandere solo il ramo in lettura e collasso altre sezioni alle loro voci di primo livello. Questo mantiene lunghi contorni a portata di mano. La barra e la rotaia mostrano sempre tutte le voci.

:::example {id="smart-components/contents/expand" label="Tutti i livelli o ramo corrente"}
:::

## Comportamento

### Altezza necessaria per una colonna fissa durante lo scorrimento

Un elemento appiccicoso si muove solo all'interno del suo genitore. Per mantenere visibile una colonna, una barra di ancoraggio o una rotaia, il suo contenitore deve estendersi fino all'altezza del contenuto adiacente. Una cella a griglia lo fa per impostazione predefinita. Usando `align-items: start` o `align-self: start` la cella si restringe all'altezza dell'elenco e la fa scorrere via.

```html
<style>
  .page { display: grid; grid-template-columns: minmax(0, 1fr) 14rem; gap: 1.5rem; }
  /* senza align-items: start: aside si estende fino all'altezza dell'articolo */
</style>
<div class="page">
  <article id="article">…</article>
  <aside><sf-contents target="#article"></sf-contents></aside>
</div>
```

In una riga `flex`, mantenere `align-self: stretch` sul `aside`. La colonna appiccicosa si ferma `--sf-contents-inset-block-start` sotto la finestra superiore (default `--sf-space-1`). Con un'intestazione appiccicosa, impostare questo all'altezza dell'intestazione. Disattiva attaccare con `sticky="false"` .

### Origine delle sezioni

La prima fonte disponibile vince.

1. Utilizzare `items` con `[{id, text, level?}]` se il server conosce già le sezioni, come Docara fa. Passare l'elenco come una proprietà o un'isola JSON all'interno dell'elemento. L'attributo non contiene elenchi. L'intestazione `level` è predefinita a `2`.
2. Riferimenti all'interno dell'elemento `<a href="#id">testo</a>`, c `data-level="3"` (o `aria-level`Si leggono una volta e si dipingono come una lista.
3. Altrimenti, raccoglie le intestazioni da  `target`  all'interno di  `levels` .

```html
<sf-contents layout="auto">
  <script type="application/json" data-sf-settings>{"items": [
    {"id": "intro", "text": "Introduzione", "level": 2},
    {"id": "cdn", "text": "Tra CDN", "level": 3}
  ]}</script>
</sf-contents>
```

L'elenco visualizzato utilizza collegamenti ordinari (`<a href="#intro">`), in modo che il browser possa navigare in una sezione senza JavaScript. Il server render l'elemento iniziale dalla sua istantanea ( `static/default/*.html`), incluso il tag, l'isola e l'elenco contrassegnato con `data-sf-static`.

### Sezione corrente

La sezione corrente è l'ultima la cui parte superiore ha raggiunto o superato la parte superiore della regione di scorrimento. Alla fine dello scorrimento, è l'ultima sezione visibile. La regione `scroll-padding-top` definisce tale bordo superiore. Una pagina con un'intestazione appiccicosa imposta `html { scroll-padding-top: … }` per allineare sia la navigazione che il marcatore attivo. Per le intestazioni all'interno di un blocco scorrevole, il componente traccia l'antenato di scorrimento più vicino, come in questi esempi.

- Il link attuale ha  `aria-current="location"` .
- La proprietà  `current`  contiene il suo  `id` .
- Scorrendo o selezionando un'altra sezione emette `sf-contents-change` con `detail: {id, previous}`. Identificare la sezione iniziale non emette alcun evento.

```js
const contents = document.querySelector('sf-contents');
contents.addEventListener('sf-contents-change', ({detail}) => {
  analytics.track('section', detail.id);
});
```

L'esempio scorre le sezioni all'interno del proprio contenitore e utilizza `sf-contents-change` per elencare le sezioni visitate sotto di esso, come potrebbe fare un ascoltatore di analisi.

:::example {id="smart-components/contents/change" label="Modifiche di sezione" preview=sandbox log="sf-contents-change" log_open=false}
:::

### Navigazione verso una sezione e indirizzo

Il riferimento selezionato sposta la pagina della sezione (senza che la persona richieda meno movimento) e traduce il fuoco htm senza `tabindex` a `tabindex="-1"`. L'indice di `hash` (predefinito) scrive `#id` all'indirizzo dopo `history.replaceState`, quindi la storia del browser non cresce; la sezione alla quale è stato fatto passare anche scrive la sua sezione `id`. `hash="false"` lascia l'indirizzo come indicato negli esempi di questa pagina. Il pulsante di tasti di navigazione lascia al browser il suo comportamento abituale.

### Azioni

-  `refresh()`  raccoglie nuovamente le intestazioni dopo che il contenuto della pagina è cambiato.
- `toggle()` ~ Apri e chiudi l'elenco delle linee disconnesse; altrimenti, risponde a un bug.

### Aspetto

| Variabile | Cosa cambia | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-contents-color` | colore di riferimento | `--sf-on-surface-variant` |
| `--sf-contents-current-color` | Il link corrente, la sua banda, la barra o la sottolineatura e la linea di lettura | `--sf-primary` |
| `--sf-contents-line-color` | riga di colonna, bordo della linea di ancoraggio, traccia di linea della linea di lettura | `--sf-outline-variant` |
| `--sf-contents-background-color` | riempimento linea di ancore e elenco aperto di riga collegato | `--sf-surface-page` / `--sf-surface-popup` |
| `--sf-contents-indent` | sanguinamenti più profondi | `--sf-space-1/2` |
| `--sf-contents-gap` | distanza tra i riferimenti | `0` (colonna), `--sf-space-1/2` (trix), `--sf-space-1/4` (farmaco) |
| `--sf-contents-inset-block-start` | dove le colonne appiccicose, le barre e le linee di ancoraggio sono fermate | `--sf-space-1` |
| `--sf-contents-z-index` | una linea di ancore e un elenco aperto sulla pagina | `--sf-z-index-5` |

## Accessibilità

- L'elemento disegna `<nav>` con nome di `label` - Non metterlo nella seconda. `<nav>`.
-  `Tab`  raggiunge ogni link. La sezione corrente ha  `aria-current="location"` .
- Nella linea di chiusura, il pulsante è chiamato " intestazione: sezione , e comunica `aria-expanded`. `Enter` oppure `Spazio` Apri la lista. `Escape` Chiudi e restituisce il fuoco al pulsante; premi fuori e la selezione della sezione viene chiusa.
- Le etichette delle rotaie rimangono visivamente nascoste fino a quando non si spostano o si concentrano, ma rimangono i nomi dei collegamenti.
- La linea di avanzamento della lettura è decorativa e nascosta dalla tecnologia assistiva.
- Dopo la navigazione, lo stato attivo si sposta nella sezione in modo che  `Tab`  continui attraverso il suo contenuto.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `layout` | stringa | `auto` | `auto`, `column`, `sheet`, `rail`, `bar` | Come è stato fatto con l'indice. column   ï elenco laterale con la barra della sezione corrente; sheet ï un pulsante con la sezione corrente e l'avanzamento della lettura che apre la lista; rail 4,7 tagli sul bordo, i nomi dell'indirizzo e fuoco e, quando non c'è indirizzo, la barra di contatto; bar ï serie di schede di ancore per moduli lunghi che non è stato inserito in SF.deprecations). |
| `collapse` | stringa | `lg` | `sm`, `md`, `lg`, `xl` | Con layout auto, indica il breakpoint del Framework sotto il quale la colonna diventa un pannello a scomparsa: sm 32rem, md 44rem, lg 60rem o xl 72rem. |
| `target` | stringa | vuoto | — | Selettore CSS del contenitore da cui ricavare i titoli quando `items` non è specificato. Senza selettore si usa `main` della pagina, oppure `body` se manca. Il componente assegna `id` ai titoli che ne sono privi. |
| `levels` | stringa | `2-3` | — | Livelli dei titoli da includere. Indica un unico livello (`2`) o un intervallo (`2-3`). Un rientro distingue i livelli inferiori. |
| `size` | stringa | `1/2` | `1/2`, `1` | Livello dimensionale del testo e dei controlli nella variante sheet. |
| `sticky` | sì/no | sì | — | Conserva l’indice in vista durante lo scorrimento in tutte le disposizioni tramite position: sticky, sotto --sf-contents-inset-block-start. Si applica alla colonna, alla barra laterale, alla barra orizzontale e al pulsante del pannello. Quest’ultimo usa lo sfondo della pagina per coprire il contenuto sottostante. |
| `line` | stringa | `own` | `own`, `edge`, `none` | Linea di riferimento nella colonna e nella barra. Con own (predefinito) il componente traccia una linea di 1 px. Con edge usa il separatore del contenitore: disponi il componente come primo figlio, a contatto con il bordo o l’ombra interna della colonna. L’indicatore della sezione corrente è largo 2 px e si sovrappone al separatore sul bordo iniziale, oppure su quello inferiore per la barra. Con none non vengono tracciati né linea né indicatore: colore e peso del testo distinguono la sezione corrente. --sf-contents-inset-inline regola la distanza tra testo e linea. |
| `expand` | stringa | `all` | `all`, `current` | Voci annidate visibili nella colonna e nel pannello. Con all (predefinito) compaiono tutti i livelli. Con current solo il ramo della sezione principale in lettura mostra le proprie voci annidate. Gli altri rami mostrano solo la voce principale, una disposizione utile per pagine di documentazione lunghe. Le barre continuano a mostrare tutte le voci. |
| `overflow` | stringa | `more` | `more`, `scroll` | Con layout bar, more (predefinito) sposta le voci che non entrano nel menu finale «Altro (n)», rispettandone l’ordine. La voce corrente rimane visibile, come in sf-tabs. Con scroll la riga scorre orizzontalmente senza mostrare una barra di scorrimento. |
| `hash` | stringa | `choose` | `choose`, `scroll`, `false` | Quando aggiornare l’indirizzo con history.replaceState, senza aggiungere una voce alla cronologia. choose (predefinito) scrive #id quando l’utente sceglie una sezione. scroll lo aggiorna anche durante lo scorrimento. false disattiva l’aggiornamento. true e un attributo vuoto equivalgono a choose. |
| `label` | stringa | — | — | Titolo dell’indice e nome accessibile della navigazione. Se manca, il componente usa la dicitura per «In questa pagina» nella lingua della pagina. |
| `heading-level` | intero | `2` | da 2; a 6 | Livello semantico del titolo dell’indice (ruolo heading e aria-level). Il titolo è visibile nella colonna e assegna un nome alla navigazione in tutte le disposizioni. |
| `items` | elenco | `[]` | ad esempio `[{"id":"intro","text":"Introduzione","level":2},{"id":"cdn","text":"Tra CDN","level":3,"count":2,"status":"error"}]` | Se il server conosce le sezioni, fornisci [{id, text, level?, count?, status?}]. Il componente segue direttamente gli elementi con questi ID. level è il livello del titolo e vale 2 per impostazione predefinita. count (maggiore di zero) e status (error, warning o success) aggiungono un badge proporzionato al testo della voce (sf-badge line="text"). Il nome accessibile include anche il conteggio, ad esempio «Contatti: 2 errori». Una sezione con errori porta al primo campo non valido. I titoli possono fornire gli stessi dati tramite data-count e data-status. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `template` | stringa | `default` | — | Nome del template di rendering. `default` è quello integrato. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento generato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento generato, ad esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento con lo stesso nome in camelCase. Ad esempio `icon-start` diventa `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Valore restituito | Effetto |
| :--- | :--- | :--- |
| `refresh()` | oggetto | Raccoglie nuovamente i titoli del contenitore. Chiamalo se la pagina ha cambiato contenuto dopo il rendering dell’indice. |
| `toggle()` | oggetto | Nella variante sheet apre la lista chiusa e chiude quella aperta. In altre disposizioni restituisce un rifiuto con il motivo not-compact, mantenuto per compatibilità. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `sf-contents-change` | `{ id: any, previous: any }` | Conferma il passaggio a una nuova sezione dopo lo scorrimento o una scelta esplicita. Viene emesso come `sf-contents-change`, salvo alla prima determinazione della sezione corrente. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-contents>`, contratto `smart.contents` versione `1.9.0` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Durante il caricamento compare un segnaposto a blocco. Il server imposta `data-sf-skeleton="block"`. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il componente imposta il nome accessibile dell’area di navigazione. `Tab` percorre in ordine i link delle sezioni. `Enter` su un link porta il focus alla sezione e la visualizza. Invio o Spazio sul pulsante aprono l’elenco. Esc lo chiude e riporta il focus sul pulsante. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/contents` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-contents` |

## Vedi anche

- [Pager ](/it/smart/navigation/pager/)  apre una pagina vicina.
- [Menu ](/it/smart/navigation/menu/) ] naviga nelle sezioni del sito.
- [Tabs ](/it/smart/navigation/tabs/)  commuta i pannelli in posizione sulla pagina.
