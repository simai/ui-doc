---
title: "Selettore segmentato"
description: "Permette di scegliere un solo valore, ad esempio periodo, vista, filtro o tema, tramite pulsanti o segmenti su una traccia."
---

# Selettore segmentato

:badge[sf-segmented]{variant=outline scheme=on-surface size=1/2} :badge[1.8.6]{variant=outline scheme=on-surface size=1/2}

Il selettore segmentato applica subito una sola scelta fra più valori, ad esempio il periodo di un rapporto, la vista di un elenco, un filtro o il tema. L’aspetto predefinito è una traccia con un indicatore sotto il segmento selezionato. L’altra variante affianca più pulsanti e riempie quello selezionato. Entrambe supportano gli stessi comandi da tastiera, gli stessi eventi e lo stesso comportamento nei moduli.

Per azioni indipendenti che ammettono qualsiasi combinazione usa i [pulsanti affiancati](/it/smart/actions/buttons/#gruppo-di-pulsanti). Per affiancare pulsanti senza selezione tramite classi CSS, consulta [Gruppo di pulsanti](/it/components/actions/button-group/).

## Esempio

:::example {id="smart-components/button-group/overview" label="Vista dell’elenco delle attività" preview=sandbox log_console=true log_open=false}
:::

:::example {id="smart-components/segmented/overview" label="Periodo del rapporto"}
:::

Assegna al selettore un nome, le opzioni e il valore selezionato. Senza `appearance` usa la traccia. Per i pulsanti affiancati imposta `appearance="buttons"`:

```html
<sf-segmented aria-label="Periodo del rapporto" value="week"
  items="day::Giorno|week::Settimana|month::Mese"></sf-segmented>

<sf-segmented appearance="buttons" aria-label="Periodo del rapporto" value="week"
  items="day::Giorno|week::Settimana|month::Mese"></sf-segmented>
```

Senza `value` nessuna opzione è selezionata.

## Quando usarlo

- **Un valore fra due e cinque opzioni.** Ad esempio il periodo di un rapporto, una vista, una modalità o un filtro. La scelta aggiorna subito la pagina.
- **Pulsanti o traccia.** I pulsanti danno risalto a una scelta centrale per la pagina. La traccia ha meno enfasi ed è adatta a una scelta secondaria accanto all’azione principale.
- **Etichette brevi.** Per etichette lunghe o molte opzioni usa un [elenco a discesa](/it/smart/navigation/dropdown/) o dei [pulsanti di opzione](/it/smart/forms/radio/).
- **Il cambio di opzione apre un pannello di contenuto.** Usa le [schede](/it/smart/navigation/tabs/), che gestiscono anche i pannelli associati.
- **Azioni indipendenti.** Usa [pulsanti affiancati](/it/smart/actions/buttons/#gruppo-di-pulsanti).
- **Spazio per un solo pulsante.** Se i valori si susseguono in modo ciclico (velocità, ordinamento, tema), usa un [pulsante ciclico](/it/smart/actions/buttons/#ciclo-di-valori): ogni pressione seleziona il valore successivo.

## Operazioni frequenti

### Selettore del tema

`theme-switch` • [riferimento](#attributi)

Il selettore del tema preconfigurato presenta tre icone: tema di sistema, chiaro e scuro.

:::example {id="smart-components/segmented/theme-switch" label="Selettore" preview=sandbox log_console=true log_open=false}
:::

Il sito della documentazione imposta il tema degli esempi: qui la selezione non cambia e `change` non viene emesso. Nella tua pagina la scelta cambia subito il tema.

Non occorre `items`. Le etichette e il nome «Tema» seguono la lingua della pagina. La scelta viene memorizzata e applicata subito. Quando viene emesso `change`, il tema è già cambiato. Il valore selezionato resta quello scelto dall’utente: «Di sistema» rimane tale anche se il sistema usa il tema scuro. Il selettore si aggiorna anche quando il tema cambia altrove nella pagina.

Se c’è spazio per un solo pulsante, usa `theme-cycle` su un [pulsante](/it/smart/actions/buttons/#ciclo-di-valori) o un [pulsante con icona](/it/smart/actions/icon-buttons/#scorrere-più-valori). Ogni clic passa al tema successivo.

### Due lingue nell’intestazione

Per due lingue è sufficiente mostrare entrambe le opzioni: basta un clic per cambiare lingua. Nell’esempio il selettore cambia la lingua del menu nell’intestazione.

:::example {id="smart-components/segmented/language" label="IT ed EN nell’intestazione" preview=sandbox log_console=true log_open=false}
:::

Le etichette sono i codici delle lingue (`IT`, `EN`), brevi e indipendenti dalla lingua della pagina. All’evento `change` la pagina chiama `SF.language.use(value)` e imposta `lang` sul documento.

### Conteggio accanto all’opzione

`items` • campo `count` • [riferimento](#attributi)

Il numero dopo l’etichetta indica quanti record corrispondono a ciascuna opzione del filtro.

:::example {id="smart-components/segmented/counts" label="Filtro con conteggi" preview=sandbox log_console=true log_open=false}
:::

Il conteggio fa parte del nome dell’opzione ed è disponibile in `event.detail.item`. Si imposta soltanto nel record `items` dell’array JSON.

## Aspetto

Aspetto, colore, dimensione e forma hanno attributi indipendenti, come nei [pulsanti](/it/smart/actions/buttons/#aspetto).

### Aspetto

`appearance` • valore predefinito `track` • [riferimento](#attributi)

L’aspetto cambia la presentazione del selettore. Selezione e comandi da tastiera rimangono uguali.

:::example {id="smart-components/button-group/appearance" label="Varianti" preview=inline}
:::

| Valore | Quando usarlo |
| :--- | :--- |
| `track` | Traccia con indicatore sotto l’opzione selezionata. È la variante predefinita, a bassa enfasi. |
| `buttons` | Pulsanti affiancati con bordo. Il selezionato è pieno, così la scelta rimane visibile accanto agli altri pulsanti. |

### Colore

`scheme` • valore predefinito `primary` • [riferimento](#attributi)

Colore di riempimento del pulsante selezionato o, nella traccia, dell’indicatore.

:::example {id="smart-components/button-group/scheme" label="Colori" preview=inline}
:::

| Valore | Quando usarlo |
| :--- | :--- |
| `primary` | Scelta in evidenza quando non c’è un’azione principale vicina. |
| `secondary` | Scelta discreta accanto all’azione principale. Si applica soltanto alla traccia (`appearance="track"`). |
| `on-surface` | Scelta neutra senza il colore del progetto. |

### Indicatore di selezione

`plate` • valore predefinito `raised` • solo per la traccia • [riferimento](#attributi)

L’indicatore distingue il segmento selezionato usando un colore o una superficie in rilievo.

:::example {id="smart-components/segmented/plate" label="Indicatore e colore" preview=inline}
:::

| Valore | Quando usarlo |
| :--- | :--- |
| `raised` | Indicatore neutro con ombra, predefinito. Lascia il colore d’accento all’azione principale. |
| `scheme` | Indicatore nel colore `scheme`. Per mettere in risalto un solo selettore nella schermata. |

### Dimensione

`size` • valore predefinito `1` • [riferimento](#attributi)

La scala dimensionale è la stessa dei pulsanti. Scegli la dimensione in base ai campi e ai pulsanti vicini.

:::example {id="smart-components/button-group/sizes" label="Dimensioni" preview=inline}
:::

La traccia si allinea naturalmente con un pulsante dello stesso livello perché ha la stessa altezza. I segmenti interni sono un livello più piccoli del pulsante. La spaziatura della traccia compensa la differenza.

:::example {id="smart-components/segmented/sizes" label="Traccia accanto ai pulsanti" preview=inline}
:::

### Altezza

`height` • valore predefinito `default` • [riferimento](#attributi)

`height` seleziona l’altezza dalla stessa scala del [pulsante](/it/smart/actions/buttons/): `low`, `default`, `high` o `highest`. Testo e icone mantengono la dimensione. Cambiano l’altezza e la spaziatura laterale. La traccia si allinea con i pulsanti della stessa dimensione e altezza.

:::example {id="smart-components/segmented/height" label="Quattro altezze" preview=inline}
:::

### Densità

`data-sf-density` • [densità](/it/guide/size-and-type/density/)

In un’area a densità compatta, con `data-sf-density="compact"` sulla radice della schermata o del pannello, il selettore scende di un livello insieme ai pulsanti e ai campi. Il selettore non ha un attributo di densità proprio.

:::example {id="smart-components/segmented/density" label="Densità normale e compatta" preview=inline}
:::

### Arrotondamento

`radius` • [riferimento](#attributi)

L’arrotondamento si applica agli angoli esterni. Senza l’attributo il selettore usa gli angoli degli altri controlli. `square` elimina l’arrotondamento, mentre `rounded` arrotonda completamente le estremità.

:::example {id="smart-components/button-group/radius" label="Angoli dei pulsanti" preview=inline}
:::

Nella traccia, gli angoli dell’indicatore e della traccia sono concentrici. `square` rende rettangolare l’indicatore. `rounded` arrotonda completamente le estremità di entrambi.

:::example {id="smart-components/segmented/radius" label="Angoli della traccia"}
:::

### Orientamento

`orientation` • valore predefinito `horizontal` • [riferimento](#attributi)

Le opzioni possono formare una riga o una colonna. I tasti freccia funzionano su entrambi gli assi in qualsiasi orientamento.

:::example {id="smart-components/button-group/options" label="Orientamento" preview=inline}
:::

:::example {id="smart-components/segmented/vertical" label="Traccia verticale" preview=inline}
:::

### Icone

`items` • campi `icon`, `icon-only` • [riferimento](#attributi)

L’icona precede l’etichetta o la sostituisce.

:::example {id="smart-components/segmented/icons" label="Icone" preview=inline}
:::

Con `icon-only` l’etichetta è nascosta alla vista. Specifica anche `aria-label` per dare un nome accessibile all’opzione. Usa soltanto icone facilmente riconoscibili, come elenco, griglia o tema.

### A tutta larghezza

`full-width` • solo per la traccia • [riferimento](#attributi)

La traccia occupa tutta la larghezza del contenitore e i segmenti la dividono in parti uguali. In questo modo puoi allineare il selettore sotto il titolo di una scheda.

:::example {id="smart-components/segmented/full-width" label="Tutta la larghezza della scheda" preview=inline}
:::

### Contenitore stretto

La traccia non va a capo e non allarga la pagina. Se manca spazio per i segmenti, il contenuto scorre al suo interno.

:::example {id="smart-components/segmented/narrow" label="Cinque opzioni in una colonna stretta" preview=inline}
:::

Lo scorrimento è una soluzione di riserva. Se le opzioni non entrano abitualmente, abbrevia le etichette, usa icone o scegli un elenco a discesa.

### Colori personalizzati

Per cambiare i colori della traccia, dei segmenti e dell’indicatore, imposta le variabili pubbliche su `<sf-segmented>` o su un suo antenato.

:::example {id="smart-components/segmented/variables" label="Variabili personalizzate"}
:::

| Variabile | Cosa imposta |
| :--- | :--- |
| `--sf-button-group-background-color` | Riempimento della traccia |
| `--sf-button-group-padding` | Spaziatura interna della traccia e distanza tra i segmenti |
| `--sf-button-group-radius` | Raggio degli angoli di segmento e indicatore. Per la traccia si aggiunge la spaziatura interna. |
| `--sf-button-group-color` | Etichetta e icona del segmento non selezionato |
| `--sf-button-group-plate-background-color` | Riempimento dell’indicatore |
| `--sf-button-group-plate-color` | Etichetta, icona e numero sull’indicatore |
| `--sf-button-group-count-color` | Numero del segmento non selezionato |

Usa i ruoli del tema (`--sf-secondary-container`, `--sf-on-secondary`) per mantenere la leggibilità nei temi chiaro e scuro. L’etichetta di un segmento non selezionato deve avere un contrasto di almeno 4.5:1 rispetto alla traccia. L’attributo `radius` ha la precedenza sulla variabile `--sf-button-group-radius`.

## Stati

Il selettore gestisce autonomamente il passaggio del puntatore, la pressione e il focus. L’attributo del gruppo e le proprietà delle opzioni controllano gli altri stati.

### Disabilitato

`disabled` • [riferimento](#attributi)

`disabled` disabilita l’intero selettore, mentre `disabled` in una singola opzione disabilita soltanto quell’opzione.

:::example {id="smart-components/button-group/state-disabled" label="Inaccessibili" preview=inline}
:::

Un’opzione disabilitata non può essere selezionata e i tasti freccia la saltano.

### Caricamento di un’opzione

`items` • campo `loading` • [riferimento](#attributi)

Durante la preparazione di un’opzione compare un indicatore di attività e l’opzione non può essere premuta.

:::example {id="smart-components/button-group/loading" label="Opzioni in caricamento" preview=inline}
:::

:::example {id="smart-components/segmented/disabled" label="Caricamento di un’opzione" preview=inline}
:::

L’indicatore sostituisce l’icona oppure, se manca, si sovrappone all’etichetta. La larghezza dell’opzione rimane invariata. Per terminare il caricamento passa nuovamente `items` senza il campo `loading`.

## Utilizzo dal codice

Il commutatore viene creato, ascoltato e modificato dal JavaScript, come un elemento normale.

### Varianti

`items` • [riferimento](#attributi)

I valori vengono trasmessi in `items` sotto forma di codifica breve o come array JSON.

:::example {id="smart-components/button-group/items" label="Record delle opzioni" preview=inline}
:::

Nella forma compatta, una stringa separa le opzioni con `|` e le parti di ciascuna opzione con `::`: valore, etichetta e flag separati da virgole, ad esempio `day::Giorno|year::Anno::disabled`. Il flag `icon=nome` aggiunge un’icona.

| Campo JSON | Cosa offre |
| :--- | :--- |
| `value`, `label` | Valore ed etichetta |
| `icon`, `icon-only` | Icona prima dell’etichetta o al suo posto |
| `count` | Numero dopo l’etichetta |
| `aria-label` | Nome dell’opzione con la sol’icona |
| `disabled`, `loading` | Opzione disabilitata o in caricamento |
| `lang` | Lingua dell’etichetta se diversa da quella della pagina: «Deutsch» viene pronunciato in tedesco. |

Ogni valore deve essere univoco. Il selettore ignora le opzioni con un valore già presente.

### Selezione

`value` • [riferimento](#eventi)

Un clic o un tasto freccia seleziona l’opzione e genera l’evento `change`, che risale nel DOM. I metodi `select({value})` e `clear()` cambiano la selezione dal codice e generano lo stesso evento.

:::example {id="smart-components/button-group/events" label="Selezione dal codice" preview=sandbox log_console=true log_open=false}
:::

| Campo `detail` | Contenuto |
| :--- | :--- |
| `previous` | Valore precedente, o stringa vuota se non c’era alcuna selezione |
| `value` | Nuovo valore, o stringa vuota dopo `clear()` |
| `item` | Dati dell’opzione selezionata, oppure `null` dopo `clear()` |

Selezionare di nuovo l’opzione corrente o tentare di selezionarne una disabilitata non produce effetti. È la pagina a memorizzare la scelta e ad applicare la vista.

```js
const group = await SF.createAsync('button-group', {
  ariaLabel: 'Periodo del rapporto',
  appearance: 'segmented',
  items: 'day::Giorno|week::Settimana|month::Mese',
  value: 'week',
});
document.querySelector('#report-toolbar').append(group);

group.addEventListener('change', (event) => {
  loadReport({period: event.detail.value});
});
```

### Uso in un modulo

`name` • [riferimento](#attributi)

Con l’attributo `name` il selettore invia il valore scelto insieme al modulo.

:::example {id="smart-components/button-group/form" label="Forma" preview=sandbox log_console=true log_open=false}
:::

Il modulo riceve `name=value` dell’opzione selezionata. Il ripristino riporta al valore iniziale dichiarato nel markup. Un selettore disabilitato è escluso dall’invio.

## Accessibilità

Assegna un nome al selettore con `aria-label`. Le etichette delle opzioni non sostituiscono il nome del gruppo. Il selettore del tema ha già il nome «Tema». Un’opzione con la sol’icona usa il testo dell’etichetta nascosta o il campo `aria-label` come nome accessibile.

Il selettore è un unico gruppo di pulsanti di opzione (`radiogroup`) con un solo punto di tabulazione sull’opzione selezionata. Le frecce, Home ed End spostano il focus fra le opzioni disponibili e selezionano subito la nuova opzione. La navigazione con le frecce è ciclica.

Oltre all’indicazione cromatica, il lettore di schermo annuncia `aria-checked="true"`. L’anello di focus viene disegnato all’interno del segmento senza coprire quelli vicini.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `name` | stringa | vuoto | — | Nome del campo. Il modulo invia il valore scelto, ripristina il valore iniziale al reset ed esclude il gruppo disabilitato dall’invio. |
| `theme-switch` | sì/no | no | — | Selettore del tema preconfigurato con tre pulsanti con icona (sistema, chiaro e scuro) ed etichette nella lingua della pagina. Mostra il tema corrente e consente di cambiarlo. Non occorre `items`. |
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Dimensione comune dei pulsanti del gruppo, da `1/3`, la più piccola, a `3`, la più grande. |
| `height` | stringa | `default` | `low`, `default`, `high`, `highest` | Altezza del controllo, come per `sf-button`. `size` imposta le dimensioni del testo, delle icone e la scala interna. `height` sceglie l’altezza fra `low`, `default`, `high` e `highest`. La traccia ha la stessa altezza di `sf-button` a parità di dimensione e altezza. L’aspetto a pulsanti usa `sf-button` con quell’altezza. Un valore non previsto viene interpretato come `default`, con un solo avviso nella console. |
| `scheme` | stringa | `primary` | `primary`, `secondary`, `on-surface` | Schema cromatico del pulsante selezionato nell’aspetto `buttons` e dell’indicatore nella traccia quando è impostato su `scheme`. Nell’aspetto `buttons`, `secondary` viene visualizzato come `on-surface`, con il nome sf-button (C116). |
| `appearance` | stringa | `track` | `track`, `buttons` | Aspetto del selettore (D11c). `track`, il valore predefinito, presenta una traccia semitrasparente con un indicatore sotto l’opzione selezionata. `buttons` mostra pulsanti affiancati con bordo e un riempimento sul pulsante selezionato, adatti a moduli e pannelli accanto ad altri pulsanti su uno sfondo normale. Selezione, tastiera ed eventi sono identici. `segmented` e `default` sono i nomi precedenti di `track` e `buttons`. |
| `plate` | stringa | `raised` | `raised`, `scheme` | Indicatore sotto l’opzione selezionata sulla traccia. `raised`, il valore predefinito, usa una superficie neutra in rilievo con ombra. Nel tema chiaro è bianca. Nel tema scuro usa il livello di pressione del riempimento per restare più chiara della traccia su ogni sfondo. `scheme` usa il colore dello schema per dare risalto a un singolo selettore nella schermata. |
| `backdrop` | stringa | `surface` | `surface`, `color`, `media` | Sfondo che ospita la traccia. `surface`, il valore predefinito, si usa per pagina, scheda o pannello. La traccia usa il riempimento del contenitore. Per una superficie colorata come una fascia o un’intestazione del marchio, `color` applica alla traccia e alle etichette il colore del testo del contesto. Per foto e video, `media` usa un vetro scuro (nero al 48% con sfocatura), etichette bianche e indicatore bianco in entrambi i temi. |
| `full-width` | sì/no | no | — | Con l’aspetto a traccia, il selettore occupa l’intera larghezza del contenitore e la divide equamente tra le opzioni. |
| `radius` | stringa | vuoto | vuoto, `default`, `square`, `rounded` | Angoli arrotondati come in `sf-button`. Se vuoto, usa il raggio predefinito dei controlli. L’indicatore usa lo stesso raggio del pulsante corrispondente. Il raggio della traccia aggiunge la spaziatura interna. Con `rounded` entrambi hanno estremità completamente arrotondate. |
| `orientation` | stringa | `horizontal` | `horizontal`, `vertical` | Orientamento: `horizontal` dispone i pulsanti in riga, `vertical` in colonna. I tasti freccia seguono l’orientamento. |
| `disabled` | sì/no | no | — | Disabilita l’intero gruppo. |
| `invalid` | sì/no | no | — | Visualizza lo stato di errore. Il contorno della traccia o il bordo dei pulsanti assume il colore di errore e il gruppo di pulsanti di opzione riceve `aria-invalid`. |
| `error-message` | stringa | vuoto | — | Durante un errore mostra sotto il controllo una spiegazione nel colore di errore, come gli altri campi della famiglia (`sf-input`, `sf-input-choice`). Il testo fornisce la descrizione accessibile del controllo nativo. Senza `invalid` il messaggio non compare. |
| `value` | stringa | vuoto | — | Valore del pulsante selezionato. |
| `aria-label` | stringa | vuoto | — | Nome del gruppo per il lettore di schermo. |
| `items` | elenco di oggetti | `[]` | ad esempio `[{"value":"list","label":"List","icon":"list"},{"value":"grid","label":"Grid","icon":"grid_view"}]`, `[{"value":"all","label":"Tutti","count":24},{"value":"light","label":"Chiari","count":17},{"value":"dark","label":"Scure","count":7}]` | Elenco dei pulsanti. Ogni voce contiene `value` e `label` e può includere `lang`, `icon`, `count`, `icon-only`, `disabled` e `loading`. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `template` | stringa | `default` | — | Nome del template di rendering. `default` è quello integrato. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per il gruppo. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento generato, ad esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento con lo stesso nome in camelCase. Ad esempio `icon-start` diventa `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Valore restituito | Effetto |
| :--- | :--- | :--- |
| `select(args: object)` | oggetto | Seleziona il pulsante corrispondente al valore, se disponibile. |
| `clear()` | oggetto | Cancella la selezione. |
| `focus()` | oggetto o vuoto | Porta il focus sul pulsante selezionato o, se la selezione è vuota, sul primo disponibile. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `change` | `{ previous: string, value: string, item: object\|null }` | La selezione è cambiata, anche tramite `select()` o `clear()`. Ascolta questo evento per reagire al cambiamento. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-segmented>`, contratto `smart.segmented` versione `1.8.6` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. Può cambiare nelle versioni successive. Funziona in Studio e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Non è previsto un segnaposto. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il lettore di schermo lo annuncia come gruppo di pulsanti di opzione. Fornisci un’etichetta o `aria-label`. Tasti supportati: `Tab`, `←`, `→`, `↑`, `↓`, `Home`, `End`. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/segmented` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-segmented` |

### Per lo sviluppatore

**Opzioni dal codice.** Passa `items` nell’attributo come stringa o array serializzato in JSON. Un array passato a `SF.create` viene convertito in valori separati da spazi.

**Tema.** Il selettore cambia il tema tramite il loader del Framework (`SF.Loader.setTheme`). In assenza del loader la selezione rimane invariata.

**Classi della traccia.** Il selettore costruisce la traccia sul blocco del [gruppo di pulsanti](/it/components/actions/button-group/) `sf-button-group`. Applica le classi per aspetto `sf-button-group--segmented`, segmenti `sf-button-group-segment`, indicatore `sf-button-group-plate`, conteggio `sf-button-group-count`, oltre a schemi cromatici, raggi degli angoli, dimensioni e stati della traccia (`--primary`, `--secondary`, `--on-surface`, `--backdrop-color`, `--backdrop-media`, `--plate-raised`, `--radius-*`, `--size-*`, `--full-width`, `--folded`, `sf-button-group-narrow`). Imposta questi valori tramite gli attributi `<sf-segmented>`.

**Nomi precedenti.** Fino al 2027-01-01 il tag `sf-button-group` è ancora disponibile e `appearance` accetta i valori precedenti `segmented` e `default`. Per il nuovo markup usa `sf-segmented`, `track` e `buttons`.

## Vedi anche

- [Pulsanti](/it/smart/actions/buttons/): i controlli che compongono il selettore e i pulsanti affiancati per azioni indipendenti.
- [Pulsante ciclico](/it/smart/actions/buttons/#ciclo-di-valori): un solo pulsante per passare al valore successivo.
- [Schede](/it/smart/navigation/tabs/): passare da un pannello di contenuto all’altro.
- [Gruppo di pulsanti con classi CSS](/it/components/actions/button-group/): azioni indipendenti dentro un contorno comune.
- [Tema](/it/components/tools/theme/): classi del tema e pulsanti `sf-theme-button`.
- Ricette: [«Aspetto: colore e tema»](/it/recipes/edit/brand-theme/), [«Barra sopra l’elenco»](/it/recipes/find/list-toolbar/), [«Periodo di un rapporto»](/it/recipes/find/report-period/), [«Barra di sistema»](/it/recipes/notify/system-bar/), [«Elenco dei record»](/it/recipes/find/resource-list/), [«Elenco delle notifiche»](/it/recipes/notify/notifications/)
