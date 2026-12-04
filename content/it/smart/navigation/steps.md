---
title: "Indicatore dei passaggi"
description: "Rappresenta le tappe di un processo sequenziale indicando quelle completate, quella corrente ed eventuali errori."
---

# Indicatore dei passaggi

:badge[sf-steps]{variant=outline scheme=on-surface size=1/2} :badge[1.5.1]{variant=outline scheme=on-surface size=1/2}

I passaggi rappresentano una procedura da seguire in ordine, come un acquisto, il collegamento di un dominio o una configurazione guidata. La spunta indica le fasi completate e un indicatore evidenzia quella corrente. Per un lavoro eseguito dal server usa invece [Avanzamento](/it/smart/feedback/progress-run/). Le attività eseguibili in qualsiasi ordine possono essere presentate come un elenco.

Per il markup basato su classi vedi [Passaggi](/it/components/navigation/step/). Il componente smart genera il markup di ogni passaggio dagli elementi della sequenza.

## Esempio

:::example {id="smart-components/steps/overview" label="Esito" preview=sandbox log="sf-steps-change" log_console=true log_open=false}
:::

## Markup

Fornire le fasi come un array JSON e identificare lo stadio corrente per numero.

```html
<sf-steps aria-label="Stadi di elaborazione degli ordini" current="2"
  items='[{"label": "Carrello"}, {"label": "Consegna"}, {"label": "Pagamento"}, {"label": "Conferma"}]'></sf-steps>
```

Ogni passaggio è un `{label, text?, state?, disabled?}`. `label` contiene l’etichetta e `text` la seconda riga, ad esempio una data, un orario, la dicitura «facoltativo» o il motivo di un errore. `current` è l’indice del passaggio corrente, a partire da zero. I passaggi precedenti sono completati e quelli successivi devono ancora iniziare. Se `current` è pari al numero di passaggi, risultano tutti completati. Fornisci l’elenco con un attributo, tramite la proprietà `items` o in un blocco JSON generato dal server.

Una linea unisce i passaggi. È del colore primario fino alla fase corrente e diventa sottile e grigia per quelle successive.

## Varianti

### Disposizione

`layout` • valore predefinito `auto` • [riferimento](#attributi)

-  `row`  organizza le fasi di fila con le etichette sotto i loro marcatori.
-  `column`  impila le fasi con un'etichetta e una seconda linea  `text`  per ciascuna.
- `count` visualizza una riga come "Passaggio 2 di 4  ⁇  Consegna" sopra una barra di avanzamento per carte strette o telefoni.
- `auto` (predefinito) visualizza una riga mentre le fasi si adattano a una riga, quindi a una colonna. Sotto 20rem visualizza il conteggio.

:::example {id="smart-components/steps/layout" label="Riga, colonna e conteggio"}
:::

### Indicatore del passaggio

`marker` • valore predefinito `number` • [riferimento](#attributi)

Utilizzare `marker="number"` (predefinito) per le fasi numerate, un segno di spunta per le fasi completate e un punto esclamativo per gli errori. Utilizzare `marker="dot"` per uno stato semplice o una scheda compatta. Entrambi usano un marcatore riempito per un passaggio completato, un marcatore riempito con un anello per il passaggio corrente e un marcatore vuoto per un passo successivo.

:::example {id="smart-components/steps/marker" label="Numeri e punti"}
:::

### Dimensione

`size` • valore predefinito `1` • [riferimento](#attributi)

Utilizzare `size` di `1` (predefinito) o `1/2` per carte e pannelli compatti. Il marcatore corrisponde all'altezza della linea di quella dimensione, rispettivamente 24 o 20 pixel.

:::example {id="smart-components/steps/sizes" label="Due taglie"}
:::

## Stati

### Posizione nella sequenza

`current` • valore predefinito `0` • [riferimento](#attributi)

Per impostazione predefinita, la posizione determina lo stato. Un passaggio prima che quello corrente sia completato, il passaggio corrente è contrassegnato come tale e i passaggi successivi sono imminenti.

:::example {id="smart-components/steps/current" label="Primo passo e tutti i passaggi completano"}
:::

### Stato esplicito del passaggio

`items` • [riferimento](#attributi)

Utilizzare `state` sull'elemento per ignorare lo stato posizionale. Scegliere `done`, `skipped`, `running`, `error` o `ahead` per un passaggio prima di quello corrente che rimane incompleto. Descrivere un errore sulla seconda riga con `text` .

:::example {id="smart-components/steps/error" label="Passaggi non riusciti, saltati e in esecuzione"}
:::

### Stato disabilitato

`items` • [riferimento](#attributi)

Impostare  `disabled: true`  per evitare di attivare un passaggio anche quando la navigazione è abilitata.

:::example {id="smart-components/steps/disabled" label="Passo disabilitato"}
:::

## Comportamento

### Navigazione tra i passaggi

`navigation` • valore predefinito vuoto • [riferimento](#attributi)

Senza `navigation`, i passaggi formano un elenco passivo. La pagina avanza il processo utilizzando i propri pulsanti Indietro e Avanti. Con `navigation="visited"` , ogni passaggio precedente diventa un pulsante, sia completato, saltato o fallito. Con `navigation="free"` , ogni passo disponibile può essere attivato. Il passaggio corrente non è mai un pulsante.

Quando l’utente attiva un passaggio, questo diventa quello corrente e l’evento `sf-steps-change` risale il DOM. Gli indici `detail.previous` e `detail.current` partono da zero. `detail.item` contiene il passaggio selezionato e `detail.items` li contiene tutti. Una chiamata a `goToStep(index)` da codice non genera questo evento. Se restituisce `outcome: "applied"`, mostra il pannello del passaggio corrente.

:::example {id="smart-components/steps/navigation" label="Torna a un passaggio precedente" log="sf-steps-change" log_open=false}
:::

```js
const steps = document.querySelector('sf-steps');
steps.addEventListener('sf-steps-change', (event) => showPanel(event.detail.current));

document.querySelector('#next').addEventListener('click', () => {
  if (!validateCurrentPanel()) return;
  const result = steps.goToStep(Number(steps.getAttribute('current')) + 1);
  if (result.outcome === 'applied') showPanel(steps.current);
});
```

## Accessibilità

- Assegna `<sf-steps>` a un nome di gruppo accessibile con `aria-label`. Per impostazione predefinita utilizza il nome localizzato "Passaggi".
- Il passaggio corrente ha `aria-current="step"`. I lettori di schermo annunciano ogni etichetta con il suo stato: completato, corrente, imminente, errore, saltato o in esecuzione. Questi termini seguono la lingua della pagina. Sovravolgili con `completed-label`, `current-label` e gli altri attributi nel riferimento.
- Con `navigation`, un passaggio a cui l'utente può tornare è un pulsante nativo. `Tab` lo concentra e `Enter` o `Space` lo attiva.
- I marcatori e le linee di collegamento sono nascosti dalla tecnologia assistiva. Il testo comunica lo stato indipendentemente dal colore.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `size` | stringa | `1` | `1`, `1/2` | Passo: 1 o 1/2 per carte e pannelli densi. |
| `marker` | stringa | `number` | `number`, `dot` | Il passo che segna è il numero (in cui è passato, !) o il punto  più alto per la posizione semplice e le schede ad alta densità. Tre forme sono le stesse: il grilletto Å è avvolto, l'anello attuale è vuoto e quello davanti. |
| `layout` | stringa | `auto` | `auto`, `row`, `column`, `count` | auto dispone i passaggi in una riga finché entrano nello spazio disponibile, poi li mostra in colonna con etichetta e seconda riga. Sotto 30rem la lista passa sempre in colonna, anche prima della misurazione JavaScript. Sotto 20rem mostra «Passaggio N di M · etichetta» sopra sf-progress-bar. row, column e count mantengono sempre la disposizione scelta. Una riga esplicita più larga del contenitore scorre al suo interno. |
| `navigation` | stringa | vuoto | bianco, `visited`, `free` | Se il valore è vuoto, i passaggi formano un elenco statico. Con visited sono pulsanti i passaggi precedenti al corrente e quelli completati, saltati o con un errore. Con free è selezionabile ogni passaggio abilitato. Come in sf-wizard, il passaggio corrente non diventa mai un pulsante. |
| `error-step` | intero | — | da 0 | Il modo precedente di fare un passo con errore è quello di leggere fino a 2027-01-01 e scrivere su SF.deprecations. ora il paragrafo dice "errore." |
| `completed-label` | stringa | — | — | La parola che il distributore di schermo ascolta dopo aver firmato il passaggio passato. |
| `current-label` | stringa | — | — | La parola che il direttore dello schermo sente dopo aver firmato il passaggio corrente. Il testo sulla pagina è vuoto. |
| `ahead-label` | stringa | — | — | La parola che il direttore dello schermo sente dopo aver firmato un passo non ancora iniziato. Il testo in inglese (WUpcoming) è vuoto. |
| `error-label` | stringa | — | — | La parola che il distributore di schermo sente dopo aver firmato un passo sbagliato. Il testo sulla pagina è vuoto. |
| `skipped-label` | stringa | — | — | La parola che il direttore dello schermo sente dopo aver firmato un passo perduto. |
| `running-label` | stringa | — | — | La parola che il distributore di schermo ascolta dopo aver firmato il passaggio che va. Il testo sulla pagina è vuoto. |
| `count-label` | stringa | — | — | Linea di conto con {n} e {count}. Testo vuoto sulla pagina. |
| `current` | intero | `0` | da 0 | Passo attuale, con 0. Il numero di passaggi ° tutti sono stati superati, non il presente. |
| `aria-label` | stringa | vuoto | — | Testo in bianco sulla pagina (in inglese: Commenteps) |
| `items` | elenco | `[]` | — | Passi d'ordine, in JSON: {label, text?, state?, disabled?}. text html la seconda riga che mostra la colonna (data, ora, non necessariamente causa dell'errore). state   suddetto il vostro proprio stato di passaggio: done, skipped, running o errore, o ahead per il passo corrente che non è stato fatto; senza di esso, decidete il posto (fino a Ådone attuale, nell'attuale Åcurrent, dopo Head). completed and default determinal parole precedenti per done and ahead, leggete fino a 2027-01-01. |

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
| `goToStep(args: object\|number)` | oggetto | Traduce il passaggio corrente ad un passo con l'indice index (all'interno della lista); il passaggio fuori o il passaggio corrente si devia. Sposta indipendentemente da ciò che una persona può premere. sf-steps-change non invia: è un evento di pressione umana. |
| `setState(nextState: object)` | oggetto | Scrive ogni chiave come attributo in kebab-case e serializza l’array items in JSON. false, null, undefined o un valore vuoto rimuovono l’attributo. true crea un attributo vuoto. |
| `onStepChange(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore di sf-steps-change, che riceve (current, detail, event). Ignora gli argomenti che non sono funzioni. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `sf-steps-change` | `{ previous: number, current: number, item: object, items: array }` | — |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-steps>`, contratto `smart.steps` versione `1.5.1` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Durante il caricamento compare un segnaposto a blocco. Il server imposta `data-sf-skeleton="block"`. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Si legge come elenco; è necessaria una firma o `aria-label`; dalla tastiera: `Tab`, `Enter`, `Spazio`. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/steps` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-steps` |

## Vedi anche

- [Sessioni basate su classi ](/it/components/navigation/step/)  visualizza le fasi in markup statico.
- [Breadcrumbs ](/it/smart/navigation/breadcrumbs/)  mostra un percorso attraverso la gerarchia di pagina.
- [Tabs ](/it/smart/navigation/tabs/)  visualizza i pannelli che possono essere visitati in qualsiasi ordine.
- Ricette: [Checkout ](/it/recipes/edit/checkout/) , [Ordina o richiedi lo stato ](/it/recipes/progress/order-status/) 
