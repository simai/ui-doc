---
title: "Percorso di navigazione"
description: "Mostra il percorso dalla radice del sito alla pagina corrente e comprime i percorsi lunghi."
---

# Percorso di navigazione

:badge[sf-breadcrumbs]{variant=outline scheme=on-surface size=1/2} :badge[1.2.11]{variant=outline scheme=on-surface size=1/2}

Il percorso di navigazione mostra la posizione della pagina nella gerarchia del sito. I link portano alle sezioni superiori e l’ultima voce identifica la pagina corrente. Un percorso lungo si contrae automaticamente. Puoi definirlo con una stringa o con dati strutturati. Usalo oltre il secondo livello per agevolare il ritorno alle sezioni superiori.

Per il markup statico senza JavaScript, utilizzare [class-based breadcrumbs ](/it/components/navigation/breadcrumbs/) .

## Esempio

:::example {id="smart-components/breadcrumbs/overview" label="Percorso del prodotto" preview=sandbox log="sf-breadcrumbs-press" log_console=true log_open=false}
:::

## Markup

Imposta il percorso con `items`.

```html
<sf-breadcrumbs aria-label="Percorso del prodotto" items="Catalogo::href=/catalog|Lampade"></sf-breadcrumbs>
```

Nella sintassi breve separa le voci con `|`. Dopo `::` elenca i campi separati da virgole, ad esempio `Catalogo::href=/catalog|Lampade`. Sono disponibili `href`, `icon`, `target`, `rel`, `aria-label` e il flag `disabled`. La sintassi completa usa un array JSON con gli stessi campi e l’etichetta in `label`. Puoi anche inserire le voci come elementi figli `<sf-breadcrumbs-item>` con gli stessi attributi.

L’ultima voce rappresenta la pagina corrente: compare come testo senza link e riceve `aria-current="page"`. Una voce con `href` è un link. Una voce priva di indirizzo è un pulsante, la cui attivazione viene gestita dall’applicazione tramite un evento.

## Varianti

### Icona

`separator-icon`, `home-label`, `home-icon` • [riferimento](#attributi)

`icon` aggiunge un’icona alla voce. `separator-icon` cambia il separatore, che per impostazione predefinita è `chevron_right`. `home-label` e `home-icon` assegnano un’etichetta alla prima voce quando non ne ha una propria.

:::example {id="smart-components/breadcrumbs/icons" label="Icona"}
:::

### Percorsi lunghi

`max-items` • valore predefinito `0` • [riferimento](#attributi)

Quando il percorso non entra in una sola riga, il pulsante «…» sostituisce le voci intermedie. Restano visibili la prima voce e le ultime. L’evento di pressione del pulsante contiene le voci nascoste in `item.hiddenItems`. Con `max-items` pari almeno a 3 puoi imporre un limite anche quando c’è spazio. Il valore predefinito `0` non impone un limite.

:::example {id="smart-components/breadcrumbs/long-path" label="Percorsi lunghi"}
:::

### Pagina corrente

`current` • valore predefinito `last` • [riferimento](#attributi)

Con `current="last"` l’ultima voce rappresenta la pagina corrente: viene contrassegnata come tale e non è un link. Con `current="none"` il percorso sopra il titolo mostra soltanto le pagine superiori. Il titolo identifica la pagina corrente e ciascuna voce con indirizzo rimane un link. L’intestazione `sf-header-page` usa quest’ultima modalità per impostazione predefinita.

:::example {id="smart-components/breadcrumbs/current" label="Pagina corrente e collegamenti genitore sopra un titolo"}
:::

### Sezioni dello stesso livello

`siblings` • [riferimento](#attributi)

`siblings` aggiunge dopo la voce un pulsante con freccia. Il pulsante apre un menu di sezioni dello stesso livello: per esempio, da «Padelle» puoi passare a «Pentole» senza risalire al catalogo. Il campo `siblings` contiene un elenco di `{label, href}`. Se la voce non ha sezioni adiacenti il pulsante non compare.

:::example {id="smart-components/breadcrumbs/siblings" label="Menu sezione fratelli"}
:::

## Stati

### Voce disabilitata

Imposta `disabled` sulla voce per disattivarla.

:::example {id="smart-components/breadcrumbs/state-disabled" label="Voce disabilitata"}
:::

## Comportamento

### Attivazione di una voce

Attivando una voce viene emesso l’evento `sf-breadcrumbs-press`, che risale l’albero DOM ed è annullabile. In `event.detail`, `item` contiene i dati della voce (`label`, `href`, `value`, `ellipsis` e altri campi), `index` il suo indice tra le voci visibili e `items` tutte le voci visibili. Per il pulsante «…», `item` include `ellipsis: true` e `hiddenItems`. Il metodo `onItemClick(handler)` passa al gestore i dati della voce, `detail` e l’evento stesso: `(item, detail, event)`.

`event.preventDefault()` impedisce soltanto l’apertura del menu «…». Una voce con `href` rimane un link e conserva la navigazione standard.

In un’applicazione a pagina singola assegna alla voce `value` senza `href`. Il componente genera un pulsante e l’applicazione gestisce la navigazione.

```js
const crumbs = document.querySelector('sf-breadcrumbs');
crumbs.onItemClick((item) => {
  if (item.href || item.ellipsis) return;
  router.navigate(item.value);
});
```

Nell’esempio le voci usano `value` senza `href`. Il router locale mostra la sezione scelta senza ricaricare la pagina.

:::example {id="smart-components/breadcrumbs/router" label="Naviga senza ricaricare" preview=sandbox log="sf-breadcrumbs-press" log_open=false}
:::

## Accessibilità

- L’elemento radice identifica un’area `nav` con un nome accessibile nella lingua della pagina. Se sono presenti più percorsi, assegna a ciascuno un nome distinto con `aria-label`.
- Il nome accessibile del pulsante «…» segue la lingua della pagina e indica che vengono mostrate le voci nascoste. Personalizzalo con `expand-label`.
- Il focus raggiunge i link e il pulsante «…» con `Tab`. La pagina corrente non riceve il focus ed è contrassegnata con `aria-current="page"`.
- I separatori e le icone sono nascosti alle tecnologie assistive. Una voce costituita dalla sol’icona usa il campo `aria-label` come nome accessibile.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `current` | stringa | `last` | `last`, `none` | Indica quale voce rappresenta la pagina corrente. Con last viene scelta quella con current esplicito, altrimenti l’ultima, purché non abbia current: false. Con none il percorso mostra le pagine superiori e tutte le voci con indirizzo sono link. Nello slot path di sf-header-page il valore predefinito è none. |
| `siblings` | sì/no | no | — | Mostra le sezioni adiacenti della voce (items[].siblings) nel menu aperto dal pulsante che la segue. Disattivato per impostazione predefinita. |
| `separator-icon` | stringa | `chevron_right` | — | — |
| `home-icon` | stringa | `home` | — | — |
| `home-label` | stringa | vuoto | — | — |
| `item-class` | stringa | vuoto | — | — |
| `link-class` | stringa | vuoto | — | — |
| `current-class` | stringa | vuoto | — | — |
| `separator-class` | stringa | vuoto | — | — |
| `container-class` | stringa | vuoto | — | — |
| `expand-label` | stringa | — | — | Se il valore è vuoto, usa il testo nella lingua della pagina («Show hidden breadcrumbs» in inglese). |
| `expand-on-ellipsis` | sì/no | sì | — | Stabilisce se il pulsante «…» apre le voci nascoste in un menu adiacente. Con false la pagina gestisce sf-breadcrumbs-press direttamente. |
| `max-items` | intero | `0` | da 0 | Numero massimo di voci visibili, almeno 3: inizio, «…» e fine. Il valore predefinito 0 non impone limiti e contrae il percorso soltanto quando non entra in una riga. |
| `aria-label` | stringa | vuoto | — | Se il valore è vuoto, usa il nome nella lingua della pagina («Breadcrumb» in inglese). |
| `items` | elenco | `[]` | — | — |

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
| `getCapturedItems()` | elenco di oggetti | Legge gli elementi figli sf-breadcrumbs-item e restituisce oggetti con i dati delle voci (label, href, icon, current, active, disabled, ellipsis, target, rel, itemClass, containerClass, ariaLabel, value, hiddenItems). |
| `getDisplayItems(items?: array)` | elenco di oggetti | Restituisce le voci visibili. Finché «…» resta chiuso, le voci nascoste per il limite max-items o per lo spazio disponibile sono raggruppate in un’unica voce. Gli indici vengono ricalcolati e al massimo una voce risulta corrente. |
| `setState(nextState?: object)` | oggetto | Scrive ogni chiave come attributo dell’elemento (da camelCase a kebab-case). Serializza gli array in JSON e true come attributo vuoto. Con false, null o undefined rimuove l’attributo. Restituisce l’elemento. |
| `onItemClick(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore di sf-breadcrumbs-press che riceve (item, detail, event). Restituisce l’elemento. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `sf-breadcrumbs-press` | `{ item: object, index: number, items: array }` | — |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-breadcrumbs>`, contratto `smart.breadcrumbs` versione `1.2.11` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Durante il caricamento del codice il componente mostra un segnaposto a forma di riga. Il server genera `data-sf-skeleton="line"`. Vedi [Riservare lo spazio prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il componente espone un’area di navigazione. Specifica un’etichetta o `aria-label`. Da tastiera usa `Tab`, `Enter` sui link e `Enter` o `Spazio` sul pulsante «…». |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/breadcrumbs` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-breadcrumbs` |

## Vedi anche

- [Steps ](/it/smart/navigation/steps/)  mostra le fasi di un processo sequenziale.
- [Tree ](/it/smart/navigation/tree/)  mostra un'intera gerarchia in una sola volta.
- [Class-based breadcrumbs ](/it/components/navigation/breadcrumbs/)  rende lo stesso percorso con markup statico.
- Ricette: [Admin shell ](/it/recipes/navigate/admin-frame/) , [Carta di registrazione ](/it/recipes/edit/record-card/) , [Elenco di registrazione ](/it/recipes/find/resource-list/) 
