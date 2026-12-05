---
title: "Intestazione della pagina"
description: "Riunisce il percorso, il titolo, il pulsante Indietro, i preferiti, le azioni e le schede di una pagina dell’applicazione."
---

# Intestazione della pagina

:badge[sf-header-page]{variant=outline scheme=on-surface size=1/2} :badge[1.12.0]{variant=outline scheme=on-surface size=1/2}

L’intestazione di una pagina di lavoro contiene percorso, titolo, stella dei preferiti, azioni e schede. In un’applicazione con menu laterale, come un pannello di amministrazione, SIMAI Pro o una casella di posta, ogni pagina inizia con questa intestazione nell’area di lavoro, accanto al [menu di amministrazione](/it/sets/admin/admin-menu/). Il menu indica la sezione corrente; l’intestazione identifica la pagina e le azioni disponibili. Per un sito usa l’[intestazione del sito](/it/smart/composite/site-header/).

## Esempio

:::example {id="smart-components/page-header/overview" label="Intestazione di un elenco di record"}
:::

## Markup

Assegna un titolo e inserisci il percorso e le azioni nei rispettivi slot:

```html
<sf-header-page heading="Catalogo delle soluzioni">
  <sf-breadcrumbs slot="path" aria-label="Percorso della pagina" items='[…]'></sf-breadcrumbs>
  <sf-button slot="actions" icon-start="add" text="Crea"></sf-button>
</sf-header-page>
```

`heading` è il nome della pagina. Il componente genera un `h1` con la quarta misura tipografica dei titoli (20/24, su telefono 16/18). I titoli lunghi rimangono su una riga e terminano con i puntini di sospensione.

Usa `count` per il numero di elementi in una pagina senza piè di tabella, per esempio una cartella o una sezione di impostazioni. In una pagina elenco il totale compare già nel piè di tabella («1–50 di 448»). Se il valore è vuoto il contatore non compare.

Slot disponibili:

- `path` — percorso sopra il titolo, normalmente un [percorso di navigazione](/it/smart/navigation/breadcrumbs/).
- `actions` — azioni alla fine della riga, distanziate di 8 px. Il componente colloca per ultima l’unica azione primaria con sfondo pieno. Le azioni secondarie mantengono l’ordine della pagina. I nodi vengono spostati: ordine di lettura, ordine di Tab e ordine visivo coincidono.
- `start` — elemento prima del titolo: un pulsante Indietro (`sf-button-icon` con icona `arrow_back` e aspetto ghost) per una pagina aperta da un elenco, oppure il menu ☰ su telefono.
- `tabs` — viste della pagina rese con `sf-tabs` e `type="underline"`. La linea delle schede chiude l’intestazione: inseriscile nello slot senza lasciare spazio tra le due parti.

La pagina sceglie lo stile dei pulsanti in `actions`; l’intestazione li dispone. Le diciture per la stella e per l’indicazione «per tutti i siti» provengono dal dizionario della lingua della pagina.

## Varianti

### Azioni che non entrano nella riga

`overflow`, `priority` • predefinito: `more` • [attributi](#attributi)

Le azioni che non entrano passano al menu ⋯ «Altro», aperto da un pulsante discreto con icona della stessa dimensione delle azioni. A parità di priorità escono per prime quelle in fondo. Con `priority` puoi stabilire l’ordine: `1` indica l’azione più importante; i numeri maggiori escono prima e le azioni senza priorità escono per prime. Con `priority="pin"` l’azione resta visibile. Anche l’azione primaria e un pulsante di selezione premuto restano visibili. Le azioni scendono su una riga propria solo quando quelle obbligatorie non entrano accanto al titolo. Sotto 32rem restano visibili solo l’azione primaria, i selettori premuti e le azioni fissate. Con `overflow="wrap"` le azioni vanno invece a capo.

:::example {id="smart-components/page-header/overflow" label="Intestazione larga e stretta"}
:::

### Pulsante Indietro e schede

`start`, `tabs`

Se la pagina proviene da un elenco, inserisci Indietro all’inizio della riga. Nello slot `tabs` colloca le viste della pagina: la linea sotto le schede coincide con il bordo inferiore dell’intestazione.

:::example {id="smart-components/page-header/back-tabs" label="Ordine con pulsante Indietro e schede"}
:::

### Intestazione di una conversazione

`start`, `media`, `description`, `heading-level`

In una conversazione, inserisci Indietro in `start`, l’avatar dell’interlocutore in `media`, il nome in `heading` e le azioni in `actions`. Con `description` mostra la presenza sotto il nome («in linea», «ultimo accesso ieri»). Senza `size` esplicita, l’avatar usa la misura `1` con descrizione e `1/2` con il solo titolo. In una pagina che ha già un `h1`, usa `heading-level="2"`: cambia il livello semantico e rimane lo stesso aspetto. Nello slot `heading` puoi anche inserire un controllo, per esempio il selettore dell’assistente in una conversazione con l’IA.

:::example {id="smart-components/page-header/conversation" label="Intestazione di una conversazione"}
:::

### Pagina valida per tutti i siti

Con `level="install"` compare «per tutti i siti» accanto al titolo. Usalo per le pagine che riguardano l’intera installazione, per esempio utenti, pacchetti e aggiornamenti. Il valore predefinito `site` lascia il titolo senza indicazione.

:::example {id="smart-components/page-header/install" label="Pagina comune a tutta l’installazione"}
:::

## Stati

### Preferiti

Senza `star` la stella è nascosta. Con `off` o `false` compare deselezionata; con `on` o `true` è selezionata. Mostrala sulle pagine che si possono effettivamente salvare tra i preferiti.

La stella è un pulsante di selezione (`sf-button-icon appearance="toggle"`). Deselezionata, non ha sfondo. Selezionata, ha uno sfondo tenue nel colore primario e un bordo interno di 1 px; l’icona rimane a contorno. Lo stato è disponibile tramite `aria-pressed`.

:::example {id="smart-components/page-header/state-star" label="Stella deselezionata e selezionata"}
:::

## Comportamento

### Intestazione fissa durante lo scorrimento

`sticky` • predefinito: disattivato • [attributi](#attributi)

Con `sticky` l’intestazione resta sul bordo superiore dell’area di lavoro che scorre, con mezzo livello di spaziatura sopra e sotto. Quando il contenuto passa sotto di essa, compare una superficie in rilievo con ombra e il percorso si contrae fino a lasciare la sola riga del titolo.

### Intestazione decorativa

`expressive` • [attributi](#attributi)

`expressive` aggiunge una leggera sfumatura del colore primario che svanisce verso il basso. Sotto 30rem l’intestazione conserva l’aspetto semplice. Usa `data-sf-style="expressive"` sulla radice o su un contenitore per abilitarlo in tutte le intestazioni al suo interno, o `data-sf-style="strict"` per disabilitarlo.

### Posizione nella pagina e dimensioni delle azioni

Assegna ai pulsanti di `actions` la stessa dimensione degli altri controlli. Accanto a campi `sf-input--size-1`, usa `size="1"` per un pulsante Smart o `sf-button--size-1` per la versione con classi. Per un pulsante con sola icona, usa l’attributo appropriato per il nome accessibile: `label` per `<sf-button-copy>`, `aria-label` per la versione con classi.

L’intestazione non ha spaziatura laterale propria. Inseriscila nello stesso contenitore con spaziatura del contenuto per allineare percorso, titolo e azioni al resto della pagina.

```html
<main class="p-4 flex flex-col gap-3">
  <sf-header-page heading="Impostazioni della soluzione">
    <sf-breadcrumbs slot="path">…</sf-breadcrumbs>
    <sf-button-copy slot="actions" value="https://larena.test/admin/solutions/42" icon="link" text="Copia link" label="Copia il link alla pagina" size="1"></sf-button-copy>
  </sf-header-page>
  <form>…</form>
</main>
```

### Preferiti

`star`, evento `sf-header-page-toggle` • [attributi](#attributi)

Attivando la stella viene emesso l’evento annullabile `sf-header-page-toggle`. Il campo `event.detail.on` indica lo stato richiesto. Se l’evento prosegue, il componente aggiorna `star`. Se salvi lo stato sul server, annulla l’evento e aggiorna `star` solo dopo aver ricevuto conferma del salvataggio.

:::example {id="smart-components/page-header/favourite" label="Preferiti salvati sul server" preview=sandbox log="sf-header-page-toggle" log_open=true}
:::

Se anche il menu di amministrazione mostra la pagina nei preferiti, dopo la risposta del server chiama `refresh()` su `<sf-admin-menu>` per ricaricare i preferiti.

## Accessibilità

- L’intestazione contiene il titolo principale `h1`. Assicurati che nella pagina ci sia un solo `h1`.
- La stella è un pulsante raggiungibile con Tab; `aria-pressed` ne indica lo stato. Si attiva con Invio o con la barra spaziatrice.
- Il focus segue il markup: prima il percorso, poi la stella, infine le azioni. Assegna `aria-label` ai pulsanti con sola icona.
- Assegna al percorso un nome accessibile, per esempio `aria-label="Percorso della pagina"`.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `heading` | stringa | vuoto | — | Titolo della pagina di lavoro. Usa la quarta misura dei titoli (20/24) come eccezione alla misura 6 di h1 prevista da C21 (C161 (2)). Le pagine del sito mantengono il proprio h1. |
| `heading-level` | intero | `1` | da 1 a 6 | Livello del titolo, da 1 a 6. Il valore predefinito produce un h1; usa 2 per un’intestazione interna, per esempio una conversazione incorporata in una pagina con h1. La quarta misura tipografica si applica a ogni livello. |
| `description` | stringa | vuoto | — | Riga secondaria sotto il titolo, con testo di misura 1/3 (12/16). Insieme al titolo occupa la misura 1. Può indicare la presenza di un interlocutore. Quando è vuota la riga viene omessa. |
| `count` | stringa | vuoto | — | Numero di record nel formato passato dall’applicazione, per esempio 448 o circa 1.200. Usalo per pagine senza piè di tabella; in un elenco il totale compare già in fondo alla tabella (C161 (6)). |
| `level` | stringa | `site` | `site`, `install` | Con `install` identifica una pagina valida per tutti i siti. |
| `expressive` | booleano | falso | — | Sfondo arrotondato con spaziatura e sfumatura primary 50 al 16% (24% nel tema scuro), che svanisce verso il basso. Sotto 30rem l’aspetto rimane semplice. Puoi ereditare la modalità expressive o strict da `data-sf-style` su un contenitore. |
| `overflow` | stringa | `more` | `more`, `wrap` | Con `more` le azioni che non entrano passano al menu finale ⋯ «Altro». La priorità 1 identifica la più importante; le azioni fissate con pin, l’azione primaria e i pulsanti premuti restano visibili. Con `wrap` le azioni proseguono su più righe (C155 (7), C161 (4)). |
| `sticky` | booleano | falso | — | Mantiene l’intestazione sul bordo superiore del contenitore scorrevole più vicino o della finestra. Lascia mezzo livello di spazio sopra e sotto la riga. Durante lo scorrimento aggiunge rilievo (C20), imposta `data-scrolled` e nasconde il percorso (C161 (7)). |
| `star` | booleano | falso | — | In assenza dell’attributo la stella è nascosta. Con false o off è visibile e deselezionata; con true o on è visibile e selezionata. |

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
| `sf-header-page-toggle` | `{ on: boolean }` | Alla richiesta di aggiungere (`on`) o rimuovere la pagina dai preferiti. Per gestire direttamente lo stato, l’applicazione annulla l’evento e imposta `star`. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-header-page>`, contratto `smart.header-page`, versione `1.12.0` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Il server riserva un blocco con `data-sf-skeleton="block"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | L’intestazione fornisce il titolo e lascia la semantica ai suoi elementi. Tab raggiunge la stella e le azioni; Invio o la barra spaziatrice attivano la stella. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/header-page` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-header-page` |

## Vedi anche

- [Menu di amministrazione](/it/sets/admin/admin-menu/) — navigazione accanto all’intestazione.
- [Percorso di navigazione](/it/smart/navigation/breadcrumbs/) — contenuto dello slot `path`.
- Ricette: [Struttura del pannello](/it/recipes/navigate/admin-frame/), [Scheda di un record](/it/recipes/edit/record-card/), [Panoramica con riquadri](/it/recipes/notify/dashboard/), [Sezione vuota e prima azione](/it/recipes/progress/empty-state/), [Elenco dei record](/it/recipes/find/resource-list/), [Modulo delle impostazioni](/it/recipes/edit/settings-form/).
