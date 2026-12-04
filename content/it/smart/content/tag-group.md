---
title: "Gruppo di tag"
description: "Raggruppa tag e filtri in una riga con navigazione da tastiera, selezione singola o multipla e indicatore per i tag nascosti."
---

# Gruppo di tag

:badge[sf-tag-group]{variant=outline scheme=on-surface size=1/2} :badge[1.2.1]{variant=outline scheme=on-surface size=1/2}

Un gruppo di [tag](/it/smart/content/tags/) può contenere valori selezionati rimovibili, filtri sopra un elenco o etichette di una cella, di una scheda o di un articolo. La pagina fornisce i tag. Il gruppo ne gestisce la spaziatura, la riga con «+N», la navigazione da tastiera e la semantica di elenco. Per scegliere fra due-cinque opzioni considera il [selettore a segmenti](/it/smart/actions/segmented/).

## Esempio

Rimuovi una città con la croce o il tasto `Canc`: il gruppo comunica l’azione e la pagina rimuove il tag. Puoi vedere il gestore nella scheda JavaScript.

:::example {id="smart-components/tag-group/overview" label="Città selezionate" log="sf-tag-close" log_console=true log_open=false}
:::

## Markup

Inserisci nel gruppo normali elementi `<sf-tag>`. Il gruppo assegna un nome alla riga e dispone i tag mantenendo i nodi forniti dalla pagina.

```html
<sf-tag-group aria-label="Città">
  <sf-tag kind="default" closable text="Milano" close-label="Rimuovi Milano"></sf-tag>
  <sf-tag kind="default" closable text="Torino" close-label="Rimuovi Torino"></sf-tag>
</sf-tag-group>
```

- Usa `aria-label` per descrivere il gruppo a chi usa un lettore di schermo.
- La croce e il tasto `Canc` fanno emettere al tag l’evento `sf-tag-close`. La pagina può quindi rimuovere l’elemento:

```js
group.addEventListener('sf-tag-close', (event) => event.target.remove());
```

## Varianti

### Disposizione

`layout` • predefinito: `row` • [attributi](#attributi)

| Valore | Quando usarlo |
|:---|:---|
| `row` | Per filtri, celle di tabella e schede. I tag mantengono la propria larghezza su una sola riga. Quelli che non entrano si aprono con «+N» all’estremità della riga; il primo resta sempre visibile. |
| `wrap` | Per i moduli. I tag vanno a capo e rimangono tutti visibili. |

Lo spazio fra i tag è di 4 px sia in orizzontale sia in verticale. «+N» apre un pannello con i tag nascosti. I rispettivi pulsanti di rimozione e le caselle di controllo funzionano come nella riga.

:::example {id="smart-components/tag-group/layout" label="Una riga oppure più righe"}
:::

### Selezione dei filtri

`selection` • predefinito: `none` • [attributi](#attributi)

Per i tag filtro con `kind="checkbox"` puoi affidare la selezione al gruppo:

| Valore | Comportamento |
|:---|:---|
| `none` | Ogni tag gestisce la propria selezione in modo indipendente. |
| `one` | Si può selezionare al massimo un filtro. Scegliendo un altro tag si deseleziona il precedente; premendo di nuovo il tag attivo si annulla la selezione. |
| `many` | Si può selezionare qualsiasi combinazione di filtri. |

Il gruppo identifica ogni tag tramite `key`, oppure tramite il testo se la chiave è assente. La proprietà `selected` contiene la chiave selezionata (la prima con `many`); `selectedIds` contiene tutte le chiavi selezionate nell’ordine dei tag. L’evento `sf-tag-group-select` comunica in `detail` i campi `{ids, id, selected}`: l’intera selezione, il tag premuto e il suo nuovo stato.

:::example {id="smart-components/tag-group/selection" label="Filtro singolo e filtri multipli" log="sf-tag-group-select" log_console=true log_open=false}
:::

## Comportamento

### Tastiera

L’intera riga occupa una sola posizione nella sequenza di `Tab`. Quando vi ritorni, il focus va all’ultimo tag visitato.

| Tasto | Azione |
|:---|:---|
| `←`, `→` | Passa al tag precedente o successivo, incluso «+N». L’ordine si inverte nelle pagine da destra a sinistra. |
| `Home`, `End` | Raggiunge il primo o l’ultimo tag. |
| `Canc`, `Backspace` | Richiede la rimozione del tag con focus, se rimovibile. Il focus passa al tag vicino. |
| `Invio`, barra spaziatrice | Attiva il tag, seleziona il filtro o apre «+N». |
| `Esc` | Chiude il pannello e riporta il focus su «+N». |

## Accessibilità

- Il gruppo ha `role="list"` e i tag ne sono le voci. Dai un nome con `aria-label`, per esempio «Città selezionate» o «Filtri degli ordini».
- Il nome predefinito del comando di rimozione non identifica il tag. Usa `close-label`, per esempio «Rimuovi Milano», per distinguere i comandi con un lettore di schermo.
- `Canc` e `Backspace` richiedono la rimozione del tag e portano il focus su quello adiacente.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `layout` | stringa | `row` | `row`, `wrap` | Con `row` disponi i tag in una sola riga, tipicamente in una cella o in una scheda. «+N» apre quelli che non entrano in un pannello a comparsa. Con `wrap` i tag vanno a capo restando tutti visibili, come nei moduli. |
| `selection` | stringa | `none` | `none`, `one`, `many` | Per tag con `kind="checkbox"`. Con `none` i tag sono indipendenti, con `one` è consentita una sola selezione annullabile, con `many` sono consentite selezioni multiple. Per `one` e `many` il gruppo emette `sf-tag-group-select`. |
| `selected` | stringa | vuoto | — | Chiave del tag selezionato, ricavata da `key` o dal testo; con `many` è quella del primo tag selezionato. Assegnando un valore si seleziona solo quel tag. |
| `aria-label` | stringa | vuoto | — | Nome accessibile dell’elenco, per esempio «Città» o «Filtri». Puoi anche usare `aria-labelledby` per riferirti a un titolo presente nella pagina. |
| `selected-ids` | elenco | `[]` | — | Chiavi selezionate nell’ordine dei tag. Assegnando un elenco vengono deselezionati tutti gli altri. Con `selection="one"` viene scelta solo la prima chiave. |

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
| `sf-tag-group-select` | `{ ids: array, id: any, selected: boolean }` | L’utente seleziona o deseleziona un tag filtro con `selection="one"` o `"many"`. Il campo `ids` contiene tutte le chiavi selezionate, `id` identifica il tag premuto e `selected` ne indica il nuovo stato. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-tag-group>`, contratto `smart.tag-group`, versione `1.2.1` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Elenco con nome da etichetta o `aria-label`. Tab raggiunge la riga una sola volta. Le frecce percorrono i tag e «+N», Home ed End raggiungono gli estremi. Canc o Backspace richiedono la rimozione del tag con focus e passano a quello vicino. Invio o la barra spaziatrice aprono «+N» ed Esc chiude il pannello. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/tag-group` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-tag-group` |

## Vedi anche

- [Tag](/it/smart/content/tags/) — tipi, dimensioni, caselle di controllo e rimozione del singolo tag.
- [Selettore a segmenti](/it/smart/actions/segmented/) — scelta con pulsanti fra due-cinque opzioni.
- [Pannello a comparsa](/it/smart/overlays/popover/) — superficie in cui «+N» mostra i tag nascosti.
