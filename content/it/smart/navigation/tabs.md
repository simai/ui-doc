---
title: "Schede"
description: "Alterna pannelli di contenuto correlati senza cambiare posizione nella pagina."
profile: reference
---

# Schede

:badge[sf-tabs]{value=1.7.3 variant=outline scheme=on-surface size=1/2}

Le schede mostrano nello stesso spazio diversi pannelli dello stesso livello. Puoi definire le voci con una stringa, elementi HTML o dati e navigarle con la tastiera e il lettore di schermo.

Per il markup statico vedi [Schede con classi CSS](/it/components/navigation/tabs/).

## Esempio

:::example {id="components/tabs/smart-overview" label="Schede di un progetto" preview=sandbox log="sf-tabs-change sf-tabs-settings-change sf-tabs-settings-reset" log_console=true log_open=false}
:::

## Markup

Assegna un nome al gruppo, dichiara le schede e inserisci i pannelli.

```html
<sf-tabs aria-label="Risorse del progetto" items="Panoramica|Team">
  <p slot="panel-0">Breve riepilogo del progetto.</p>
  <p slot="panel-1">Membri del team e relativi ruoli.</p>
</sf-tabs>
```

Passa le voci in `items` separate da `|` oppure usa `setData()`. Collega ogni pannello con lo slot `panel-0`, `panel-1` e così via. L’indice è quello dichiarato, anche quando l’utente riordina o nasconde le schede. Il componente gestisce `role`, `aria-selected`, `aria-controls`, una sola fermata di Tab e i tasti freccia. `active-index` si riferisce sempre all’ordine dichiarato.

Dopo `::` elenca gli attributi della voce separandoli con virgole. Usa `icon-start` e `icon-end` per le icone.

```html
<sf-tabs items="Panoramica::icon-start=home|Impostazioni::icon-start=settings"></sf-tabs>
```

Nella sintassi abbreviata di `items` puoi definire le icone e `disabled`. Per `key`, `count`, `href` e `pinned` usa `setItems()`. Vedi [Icona, contatore e collegamento](#icona-contatore-e-collegamento).

Prima del caricamento del componente, la riga di schede non è ancora presente e i pannelli negli slot sono normali elementi della pagina. Al primo avvio li copre la schermata del loader. Per le schede aggiunte in seguito, usa `sf-tabs:not(:defined) > [slot] { display: none; }` in `@layer project`. Il manifesto dichiara il segnaposto `block`: imposta `data-sf-skeleton="block"` sullo `<sf-tabs>` generato dal server. Puoi regolarne l’altezza con `--sf-skeleton-block-size`; per impostazione predefinita è quella di un controllo di taglia 1. Vedi [Spazio riservato prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice).

## Varianti

### Aspetto

`type` • predefinito: sottolineatura • [attributi](#attributi)

Sono disponibili due aspetti principali.

- **Sottolineatura** (predefinita): le etichette usano il colore del testo. Una linea di 2 px nel colore principale sottolinea quella selezionata. Lo spazio riservato al semigrassetto evita che le altre schede si spostino. L’intera altezza della riga è cliccabile.
- **Sfondo** (`type="pills"`): uno sfondo tenue distingue la scheda attiva. Le altre non hanno sfondo né bordo.

:::example {id="components/tabs/smart-appearance" label="Sottolineatura e sfondo"}
:::

### Dimensioni

`size`, `type` • [attributi](#attributi)

Usa `size="1/2"`, `"1"` (predefinita) o `"2"`. Con `type="underline"` le etichette non hanno spaziatura laterale. Fra le schede rimangono rispettivamente 20, 24 o 32 px. L’area cliccabile è alta 32, 40 o 48 px e la linea misura 2, 2 o 3 px.

:::example {id="smart-components/tabs/sizes" label="Taglie"}
:::

### Densità

`data-sf-density` • [densità](/it/guide/size-and-type/density/)

Nella densità compatta, con `data-sf-density="compact"` sulla radice della
schermata o del pannello, le schede scendono di un livello insieme a pulsanti e campi. Non
esiste un attributo di densità separato; un `size` esplicito prevale sulla
densità. Sul telefono i due esempi sono uguali: lì la densità non ha effetto.

:::example {id="smart-components/tabs/density" label="Normale e compatta" preview=inline}
:::

### Disposizione

`type` • [attributi](#attributi)

`type="vertical"` dispone le schede in una colonna simile a un menu. Le etichette sono allineate all’inizio e lo sfondo evidenzia quella attiva. Usa Freccia su e Freccia giù per spostarti. Su telefono la colonna diventa una riga con il menu delle schede in eccesso.

:::example {id="smart-components/tabs/vertical" label="Schede verticali"}
:::

### Solo icone

`variant`, `items` • [attributi](#attributi)

Con `variant="icons"` le schede mostrano solo le icone. L’etichetta in `items` resta il nome accessibile di ogni scheda.

:::example {id="smart-components/tabs/icons" label="Schede con sole icone"}
:::

## Stati

### Scheda selezionata

`active-index` • predefinito `0` • [attributi](#attributi)

Imposta `active-index` sull’indice iniziale nell’ordine dichiarato, contando da zero.

:::example {id="smart-components/tabs/active" label="Seconda scheda selezionata"}
:::

### Scheda disabilitata

Nella sintassi abbreviata aggiungi `disabled` alla voce per escluderla dalla navigazione.

:::example {id="smart-components/tabs/disabled" label="Scheda disabilitata"}
:::

## Comportamento

### Tastiera

Le frecce lungo l’asse del gruppo cambiano scheda e saltano quelle disabilitate. Nei gruppi verticali usa Freccia su e Freccia giù. La sezione Accessibilità descrive gli altri comandi.

:::example {id="components/tabs/smart-keyboard" label="Navigazione da tastiera"}
:::

### Scelta fra due opzioni

Se ogni opzione apre un proprio pannello, usa le schede. Per due o tre opzioni senza pannelli usa `<sf-segmented appearance="track">`.

```html
<sf-segmented appearance="track" aria-label="Vista" value="edit"
  items='[{"value":"edit","label":"Editor"},{"value":"code","label":"Codice"}]'></sf-segmented>
```

Il selettore ha ruolo `radiogroup`, una sola fermata di Tab e supporta frecce, Home ed End. Il binario è alto quanto un `sf-button` di pari `size`, quindi si allinea ai pulsanti sulla stessa riga. Le schede con sfondo seguono una scala di altezze diversa. Vedi [Selettore segmentato](/it/smart/actions/segmented/).

### Quando manca spazio

Con `overflow="more"` (predefinito), le schede che non entrano passano al menu «Altro (n)» in fondo alla riga. Scegliendone una, la rendi attiva. Le schede fissate e quella attiva restano visibili, anche affiancate su uno schermo stretto. La freccia avanti passa dall’ultima scheda visibile ad «Altro», poi alla prima. La freccia indietro torna da «Altro» all’ultima scheda. Per scorrere la riga usa `overflow="scroll"`; per andare a capo usa `overflow="wrap"`.

### Icona, contatore e collegamento

Ogni voce di `setItems` accetta `icon`, un contatore `count` dopo l’etichetta e un indirizzo `href`. Trova i nomi nell’[elenco delle icone](/it/components/content/icons/).

Se tutte le voci hanno `href`, la riga diventa un elemento `<nav>` di normali collegamenti con lo stesso aspetto, senza pannelli. È utile per sezioni di un record con URL distinti. Il collegamento corrente ha `aria-current="page"`. Cmd o Ctrl più clic apre una nuova scheda del browser. Per salvare preferenze usa un `key` stabile; se omesso, viene usato l’indice.

```js
tabs.setItems([
  {key: 'all', label: 'Tutte', count: 128},
  {key: 'mine', label: 'Le mie', count: 7, icon: 'person'},
  {key: 'archive', label: 'Archivio'},
]);
```

:::example {id="smart-components/tabs/links" label="Barra di collegamenti"}
:::

### Scheda nell’URL

`hash` • [attributi](#attributi)

Con `hash`, la selezione aggiunge all’URL un frammento con la chiave della voce e crea una voce nella cronologia. Indietro ripristina la scheda precedente, un collegamento diretto apre quella richiesta e il ricaricamento mantiene la selezione. Anche un collegamento a un elemento del pannello ne apre la scheda.

### Riga fissa e caricamento su richiesta

`sticky`, `lazy` • [attributi](#attributi)

Usa `sticky` per mantenere visibili le schede mentre scorri una scheda record o un pannello di impostazioni. Regola la distanza dall’alto con `--sf-tabs-sticky-top`. Con `lazy` ciascun pannello viene creato alla prima apertura e poi conserva lo stato. I pannelli più costosi vengono così caricati solo quando servono.

:::example {id="smart-components/tabs/sticky" label="Scheda nell’URL e riga fissa" preview=sandbox}
:::

### Configurare le schede

Con `configurable`, il pulsante a ingranaggio apre un elenco ordinabile con mouse, tocco o tastiera. Le caselle controllano la visibilità. Le schede fissate (`pinned: true`) hanno un’icona a puntina al posto della casella e della maniglia. Restano all’inizio nell’ordine dichiarato, non finiscono in «Altro» e nessuna scheda può precederle. Le loro chiavi aprono `order` in `sf-tabs-settings-change`. Anche `setSettings()` le riporta in testa. Le modifiche si applicano subito e nel piè di pagina compare solo il ripristino.

:::example {id="smart-components/tabs/configurable" label="Personalizzare le schede"}
:::

Il componente emette `sf-tabs-settings-change` con `{order, hidden}` e `sf-tabs-settings-reset`. Spetta all’applicazione salvare le preferenze e ripristinarle con `setSettings({order, hidden})`.

- Le chiavi sconosciute vengono ignorate.
- Una scheda assente dall’ordine salvato è visibile nella posizione dichiarata.
- Le schede nascoste non compaiono in «Altro». Puoi ripristinarle dalle impostazioni. Se un collegamento o il codice apre una scheda nascosta, riappare nella sua posizione finché è attiva.
- Dopo il ripristino si vede l’ordine dichiarato. L’host può lasciarlo invariato oppure chiamare `setSettings({order: [], hidden: []})`.
- Nell’evento, `reason` vale `order` per il riordino e `visibility` per le modifiche di visibilità.
- Quando arriva `sf-tabs-settings-change` la modifica è già visibile. Salvala senza chiamare nuovamente `setSettings()`.

Per rispettare l’ordine personale fin dal primo rendering, attendi `customElements.whenDefined('sf-tabs')`, poi chiama `setItems()` e subito dopo `setSettings()` nella stessa operazione. Per conservare una [vista personale](/it/guide/smart-components/view-preferences/), scrivi `{v: 1, order, hidden}` con `SF.Preferences.write('sf-tabs/<key>', …)` e leggi con `SF.Preferences.read()`.

### Schede annidate

Ogni `<sf-tabs>` gestisce solo le proprie voci dirette. Nei gruppi annidati selezione, focus e pannelli sono indipendenti.

:::example {id="components/tabs/smart-nested" label="Gruppi annidati"}
:::

### Dati e aspetto personalizzato delle voci

`setData({data})` accetta gli array `tabs` e `panels`. Per personalizzare una voce puoi passare un descrittore di componente Smart. Il contenitore della scheda gestisce il nome accessibile e il focus. Il contenuto personalizzato ha funzione decorativa.

:::example {id="components/tabs/smart-data" label="Voci da dati"}
:::

### Cambiare scheda da codice

`goTo(index)` apre la scheda indicata nell’ordine dichiarato, contando da zero, anche dopo un riordino. Una scheda disabilitata non può diventare attiva. Il risultato è `{outcome: "applied"}` o `{outcome: "refused", reason}`. La selezione dell’utente emette `sf-tabs-change`: `detail.previous` e `detail.current` sono gli indici dichiarati, `detail.item` contiene la voce completa, inclusi `key`, `label` e `count`, e `detail.items` contiene l’elenco. Il gestore registrato con `onTabChange(handler)` riceve il nuovo indice come primo argomento.

Nella demo il pulsante chiama `goTo(2)` e mostra il risultato. Con un clic sulla scheda si esegue il gestore `onTabChange`.

:::example {id="components/tabs/smart-go-to" label="Aprire una scheda da codice" preview=sandbox log="sf-tabs-change" log_open=true}
:::

Per conservare la selezione in un parametro di query, leggi e scrivi nell’URL la `key` della scheda. Usa `replaceState` per i tasti freccia, che cambiano scheda a ogni pressione, e `pushState` per i clic.

```js
const keys = tabs.getData().tabs.map((item) => item.key);
const fromAddress = () => Math.max(0, keys.indexOf(new URL(location.href).searchParams.get('tab')));
tabs.goTo(fromAddress());
let byKeyboard = false;
tabs.addEventListener('keydown', () => { byKeyboard = true; });
tabs.addEventListener('pointerdown', () => { byKeyboard = false; });
tabs.addEventListener('sf-tabs-change', ({detail}) => {
  const url = new URL(location.href);
  if (url.searchParams.get('tab') === detail.item.key) return;
  url.searchParams.set('tab', detail.item.key);
  history[byKeyboard ? 'replaceState' : 'pushState'](null, '', url);
});
window.addEventListener('popstate', () => tabs.goTo(fromAddress()));
```

Se il server conosce l’URL, può impostare `active-index` e mostrare il pannello corretto fin dal primo rendering.

## Accessibilità

- Assegna a ogni gruppo un nome con `aria-label` o `aria-labelledby` su `<sf-tabs>`.
- Tab raggiunge il gruppo con una sola fermata. Le frecce lungo il suo asse percorrono ciclicamente le schede visibili e abilitate, spostando il focus e aprendo il pannello. Dopo l’ultima scheda si raggiunge «Altro», se presente. «Altro» e l’ingranaggio hanno proprie fermate di Tab. In una pagina da destra a sinistra le frecce orizzontali si invertono. Home ed End raggiungono la prima e l’ultima scheda disponibili.
- In `variant="icons"` l’etichetta in `items` dà un nome accessibile all’icona.
- Il contatore `count` fa parte del nome accessibile: con etichetta «Dischi» e valore 3 viene annunciato «Dischi 3».

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `type` | stringa | vuoto | `underline`, `pills`, `full`, `vertical` | `underline` (predefinito) sottolinea la scheda attiva con una linea di 2 px nel colore principale e usa il testo on-surface. `pills` evidenzia la scheda con primary-container. `vertical` mostra una colonna simile a un menu e diventa una riga su telefono. Il vecchio `full` equivale a `underline` con `fit="always"`. È segnalato fino al 1º gennaio 2027 in `SF.deprecations` come `value-tabs-full-to-underline`. |
| `size` | stringa | `1` | `1/2`, `1`, `2` | Taglia delle schede. |
| `variant` | stringa | `buttons` | — | Presentazione standard o con sole icone. |
| `top-position` | stringa | `start` | — | Posizione della barra. |
| `active-index` | intero | `0` | da 0 | Indice dichiarato della scheda attiva, contando da zero. |
| `top-class` | stringa | vuoto | — | Classi CSS della barra. |
| `panel-class` | stringa | vuoto | — | Classi CSS dei pannelli. |
| `overflow` | stringa | `more` | `scroll`, `wrap`, `more` | Sposta le voci in eccesso in «Altro (n)», fa scorrere la riga o va a capo. La voce attiva resta nella riga. |
| `fit` | stringa | `auto` | `auto`, `always`, `never` | Divide equamente lo spazio quando le schede entrano senza scendere sotto la larghezza del contenuto. In `auto` vale per due-quattro schede in una riga più stretta di 44rem. Le eccedenze possono ancora finire in «Altro». Solo per schede orizzontali. |
| `fold` | stringa | `auto` | `auto`, `never` | Per le schede verticali, `auto` passa alla riga con «Altro» sotto i 44rem del contenitore. `never` mantiene la colonna a qualsiasi larghezza. |
| `configurable` | booleano | falso | — | Aggiunge l’ingranaggio, il riordino, le caselle per le schede non fissate e il ripristino. L’host salva e ripristina con gli eventi delle impostazioni e `setSettings({order, hidden})`. |
| `lazy` | booleano | falso | — | Crea il pannello alla prima selezione e ne conserva lo stato. Prima dell’apertura il pannello nascosto e vuoto resta destinazione di `aria-controls`. Il primo evento di cambio segue il rendering. Non modifica i pannelli `<div role="tabpanel">` definiti dalla pagina. |
| `hash` | booleano | falso | — | Aggiunge l’ID della voce al frammento URL con una voce nella cronologia. Conserva percorso e query. Caricamento iniziale, Indietro, Avanti e collegamenti a una voce o a un discendente selezionano la sua scheda. Assegna un ID a ogni voce; abilita questa opzione su un solo gruppo per pagina. Non riguarda le barre di collegamenti. |
| `sticky` | booleano | falso | — | Mantiene la riga visibile mentre si scorrono i pannelli, con `position: sticky` e distanza `--sf-tabs-sticky-top` (predefinita 0). |
| `selected` | stringa | vuoto | — | ID della voce selezionata: la chiave, altrimenti la posizione. |
| `aria-label` | stringa | vuoto | — | Nome accessibile del gruppo. |
| `items` | elenco | `[]` | — | Le voci accettano `key`, `icon`, `count`, `href` e `pinned`. Se tutte hanno un indirizzo, il componente crea normali collegamenti con `aria-current="page"`, Tab e Invio, senza tablist o frecce. Un singolo `href` cambia pagina da quella scheda. Una scheda fissata non si può nascondere. Le disabilitate espongono `aria-disabled` e non si selezionano. `hint` offre un suggerimento e una descrizione accessibile. `errors` aggiunge il numero di errori al nome, aggiornabile con `setErrors({id: n})`. L’attributo accetta una stringa abbreviata o un array JSON. Usa JSON se le etichette contengono una barra verticale o due punti doppi. |
| `settings` | oggetto | — | — | Preferenze di disposizione e visibilità. |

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
| `setData(args: object)` | oggetto | Unisce `data` ai dati correnti e aggiorna il rendering. Una funzione riceve i dati correnti e restituisce quelli nuovi. `tabs` o `items` diventano le schede, `panels` o `content` i pannelli. Un valore non oggetto viene ignorato. |
| `setPanels(args: object)` | oggetto | Sostituisce i pannelli e aggiorna il rendering. Una funzione riceve i pannelli correnti. |
| `goTo(args: object\|number)` | oggetto | Attiva la scheda all’indice dichiarato. Un indice fuori intervallo equivale a 0. Nessuna attivazione se la voce è disabilitata o già attiva. |
| `goToError()` | oggetto | Apre la prima scheda con errori nell’ordine visualizzato e sposta il focus sul primo campo che corrisponde a `[aria-invalid=true]`, `[invalid]` o `:invalid`. In assenza di errori restituisce `no-errors`. Non segnala un cambio della selezione utente. |
| `getData()` | oggetto | Restituisce i dati di `setData`, ad esempio `{tabs, panels, ...}`, o `{tabs: [], panels: []}` se assenti. |
| `setItems(items: array\|function, reason?: string)` | oggetto | Sostituisce le schede e aggiorna il rendering. Una funzione riceve le schede correnti. |
| `setState(nextState: object)` | oggetto | Scrive ogni chiave come attributo in kebab-case. Serializza le voci come etichette e opzioni separate dalla barra verticale. Un valore falso, nullo, indefinito o vuoto rimuove l’attributo. Il valore vero imposta un attributo vuoto. |
| `onTabChange(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `sf-tabs-change`, chiamato con `(current, detail, event)`. Ignora valori che non sono funzioni. |
| `setSettings(settings: object)` | oggetto | Applica `{order: [chiavi], hidden: [chiavi]}`. Le chiavi sconosciute vengono ignorate e le voci assenti dall’ordine restano visibili nella posizione dichiarata. Le voci fissate restano visibili; quella attiva appare al suo posto anche se nascosta. |
| `setErrors(errors: object)` | oggetto | Imposta gli errori per ID, ad esempio `{profile: 0, access: 2}`. Il conteggio è visibile ed è annunciato con il nome della scheda. Per gli ID omessi resta il conteggio della voce. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-tabs-change` | `{ selected: any, previous: number, current: number, item: object, items: array }` | L’utente cambia la scheda attiva. |
| `sf-tabs-settings-change` | `{ order: array, hidden: array, reason?: "order" \| "visibility" }` | L’utente riordina, mostra o nasconde una voce. La modifica è già applicata. L’host può conservarla e ripristinarla con `setSettings`. |
| `sf-tabs-settings-reset` | oggetto vuoto | L’utente richiede l’ordine dichiarato. Il componente lo mostra fino alla risposta dell’host con `setSettings`. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-tabs>`, contratto `smart.tabs`, versione `1.7.3` |
| Distribuzione | Versione del Framework `ui-87018fb0417e` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Il server riserva lo spazio con `data-sf-skeleton="block"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Gruppo di schede con un nome accessibile. Supporta Tab, frecce, Home, End, Invio e Spazio. |
| Sorgente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tabs` |
| Regola delle classi | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tabs` |

## Vedi anche

- [Schede con classi CSS](/it/components/navigation/tabs/) — markup statico.
- [Selettore segmentato](/it/smart/actions/segmented/) — due o tre opzioni senza pannelli.
- [Elenco a discesa](/it/smart/navigation/dropdown/) — elenco richiudibile per molte opzioni.
- [Salvataggio e gestione degli errori in un modulo](/it/recipes/edit/save-and-errors/) — ricetta in inglese.
